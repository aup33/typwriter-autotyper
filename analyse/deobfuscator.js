const fs = require('fs');
const vm = require('vm');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default || require('@babel/traverse');
const generate = require('@babel/generator').default || require('@babel/generator');
const t = require('@babel/types');

const inputFile = process.argv[2] || 'prod.js';
const outputFile = process.argv[3] || 'prod.deobf.js';

const code = fs.readFileSync(inputFile, 'utf8');
const ast = parser.parse(code, { sourceType: 'script' });

// ---------------------------------------------------------------------------
// 1. Identify & Execute String Array, Rotation IIFE, and Decoder Function
// ---------------------------------------------------------------------------
let stringArrayFuncName = null;
let decoderFuncName = null;
let setupCode = [];
let nodesToRemove = [];

traverse(ast, {
  FunctionDeclaration(path) {
    const { node } = path;
    if (!node.id) return;
    const body = node.body.body;
    if (
      body.length === 3 &&
      t.isVariableDeclaration(body[0]) &&
      t.isArrayExpression(body[0].declarations[0]?.init) &&
      body[0].declarations[0].init.elements.length > 50 &&
      t.isReturnStatement(body[2])
    ) {
      stringArrayFuncName = node.id.name;
      setupCode.push(generate(node).code);
      nodesToRemove.push(path);
    }
  }
});

traverse(ast, {
  FunctionDeclaration(path) {
    const { node } = path;
    if (!node.id || node.id.name === stringArrayFuncName) return;
    let callsStringArray = false;
    path.traverse({
      CallExpression(callPath) {
        if (t.isIdentifier(callPath.node.callee, { name: stringArrayFuncName })) {
          callsStringArray = true;
        }
      }
    });
    if (callsStringArray) {
      decoderFuncName = node.id.name;
      setupCode.push(generate(node).code);
      nodesToRemove.push(path);
    }
  }
});

traverse(ast, {
  Program(progPath) {
    for (const stmtPath of progPath.get('body')) {
      if (t.isExpressionStatement(stmtPath.node)) {
        const expr = stmtPath.node.expression;
        const call = t.isUnaryExpression(expr) ? expr.argument : expr;
        if (
          t.isCallExpression(call) &&
          t.isFunctionExpression(call.callee) &&
          call.arguments.some(arg => t.isIdentifier(arg, { name: stringArrayFuncName }))
        ) {
          setupCode.push(generate(stmtPath.node).code);
          nodesToRemove.push(stmtPath);
        }
      }
    }
  }
});

const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(setupCode.join('\n'), sandbox);
const decoderFn = sandbox[decoderFuncName];

for (const p of nodesToRemove) {
  p.remove();
}

// ---------------------------------------------------------------------------
// 2. Resolve Decoder Aliases & Decode All String Calls
// ---------------------------------------------------------------------------
let decoderAliases = new Set([decoderFuncName]);
let aliasChanged = true;
while (aliasChanged) {
  aliasChanged = false;
  traverse(ast, {
    VariableDeclarator(path) {
      const { id, init } = path.node;
      if (t.isIdentifier(id) && t.isIdentifier(init) && decoderAliases.has(init.name)) {
        if (!decoderAliases.has(id.name)) {
          decoderAliases.add(id.name);
          aliasChanged = true;
        }
        path.remove();
      }
    }
  });
}

traverse(ast, {
  CallExpression(path) {
    const { callee, arguments: args } = path.node;
    if (t.isIdentifier(callee) && decoderAliases.has(callee.name) && args.length >= 1) {
      if (t.isNumericLiteral(args[0])) {
        const val = decoderFn(args[0].value);
        if (typeof val === 'string') {
          path.replaceWith(t.stringLiteral(val));
        }
      }
    }
  }
});

// ---------------------------------------------------------------------------
// 3. Helper: Constant Folding & Expression Simplification
// ---------------------------------------------------------------------------
function foldConstants() {
  let folded = 0;
  traverse(ast, {
    UnaryExpression: {
      exit(path) {
        const { operator, argument } = path.node;
        if (operator === '!' && t.isArrayExpression(argument) && argument.elements.length === 0) {
          path.replaceWith(t.booleanLiteral(false));
          folded++;
        } else if (operator === '!' && t.isBooleanLiteral(argument)) {
          path.replaceWith(t.booleanLiteral(!argument.value));
          folded++;
        }
      }
    },
    BinaryExpression: {
      exit(path) {
        const { left, right, operator } = path.node;
        if (operator === '+' && t.isStringLiteral(left) && t.isStringLiteral(right)) {
          path.replaceWith(t.stringLiteral(left.value + right.value));
          folded++;
        } else if (t.isStringLiteral(left) && t.isStringLiteral(right)) {
          if (operator === '===' || operator === '==') {
            path.replaceWith(t.booleanLiteral(left.value === right.value));
            folded++;
          } else if (operator === '!==' || operator === '!=') {
            path.replaceWith(t.booleanLiteral(left.value !== right.value));
            folded++;
          }
        }
      }
    }
  });
  return folded;
}

while (foldConstants() > 0) {}

// ---------------------------------------------------------------------------
// 4. Inline Dispatcher / Proxy Objects
// ---------------------------------------------------------------------------
function isDispatcherObject(objExpr) {
  if (!t.isObjectExpression(objExpr) || objExpr.properties.length === 0) return false;
  for (const prop of objExpr.properties) {
    if (!t.isObjectProperty(prop)) return false;
    const keyName = t.isIdentifier(prop.key) ? prop.key.name : (t.isStringLiteral(prop.key) ? prop.key.value : null);
    if (!keyName || !/^[a-zA-Z]{5}$/.test(keyName)) return false;
    const val = prop.value;
    if (t.isStringLiteral(val)) continue;
    if (t.isFunctionExpression(val) && val.body.body.length === 1 && t.isReturnStatement(val.body.body[0])) {
      continue;
    }
    return false;
  }
  return true;
}

function inlineDispatchers() {
  let inlined = 0;

  // First collect all dispatcher objects by variable name
  const dispatchers = new Map();

  traverse(ast, {
    VariableDeclarator(path) {
      const { id, init } = path.node;
      if (t.isIdentifier(id) && isDispatcherObject(init)) {
        const map = new Map();
        for (const prop of init.properties) {
          const keyName = t.isIdentifier(prop.key) ? prop.key.name : prop.key.value;
          map.set(keyName, prop.value);
        }
        dispatchers.set(id.name, { path, map });
      }
    }
  });

  if (dispatchers.size === 0) return 0;

  // Replace member accesses and call expressions on dispatchers
  traverse(ast, {
    CallExpression: {
      exit(path) {
        const { callee, arguments: args } = path.node;
        if (!t.isMemberExpression(callee)) return;
        if (!t.isIdentifier(callee.object)) return;
        const disp = dispatchers.get(callee.object.name);
        if (!disp) return;

        let propName = null;
        if (!callee.computed && t.isIdentifier(callee.property)) {
          propName = callee.property.name;
        } else if (callee.computed && t.isStringLiteral(callee.property)) {
          propName = callee.property.value;
        }
        if (!propName || !disp.map.has(propName)) return;

        const targetVal = disp.map.get(propName);
        if (!t.isFunctionExpression(targetVal)) return;

        const params = targetVal.params;
        const retExpr = targetVal.body.body[0].argument;
        if (!retExpr) return;

        // Build parameter substitution map
        const paramMap = new Map();
        params.forEach((p, idx) => {
          if (t.isIdentifier(p)) {
            paramMap.set(p.name, args[idx] ? t.cloneNode(args[idx], true) : t.identifier('undefined'));
          }
        });

        // Clone return expression and substitute params
        const cloned = t.cloneNode(retExpr, true);
        if (t.isIdentifier(cloned) && paramMap.has(cloned.name)) {
          path.replaceWith(paramMap.get(cloned.name));
          inlined++;
          return;
        }

        // Wrap in a temporary file/program or traverse manually to substitute identifiers
        function subNode(node) {
          if (!node || typeof node !== 'object') return node;
          if (t.isIdentifier(node) && paramMap.has(node.name)) {
            return t.cloneNode(paramMap.get(node.name), true);
          }
          for (const key of Object.keys(node)) {
            if (key === 'type' || key === 'loc' || key === 'start' || key === 'end') continue;
            const child = node[key];
            if (Array.isArray(child)) {
              for (let i = 0; i < child.length; i++) {
                child[i] = subNode(child[i]);
              }
            } else if (child && typeof child === 'object' && child.type) {
              node[key] = subNode(child);
            }
          }
          return node;
        }

        path.replaceWith(subNode(cloned));
        inlined++;
      }
    },
    MemberExpression: {
      exit(path) {
        // Avoid replacing the callee of a CallExpression if it's a function property (handled above)
        const { object, property, computed } = path.node;
        if (!t.isIdentifier(object)) return;
        const disp = dispatchers.get(object.name);
        if (!disp) return;

        let propName = null;
        if (!computed && t.isIdentifier(property)) {
          propName = property.name;
        } else if (computed && t.isStringLiteral(property)) {
          propName = property.value;
        }
        if (!propName || !disp.map.has(propName)) return;

        const targetVal = disp.map.get(propName);
        if (t.isStringLiteral(targetVal)) {
          path.replaceWith(t.stringLiteral(targetVal.value));
          inlined++;
        }
      }
    }
  });

  return inlined;
}

let pass = 0;
while (true) {
  pass++;
  const inlined = inlineDispatchers();
  let folded = 0;
  while (true) {
    const f = foldConstants();
    if (f === 0) break;
    folded += f;
  }
  console.log(`Pass ${pass}: inlined=${inlined}, folded=${folded}`);
  if (inlined === 0 && folded === 0) break;
}

// Remove unused dispatcher VariableDeclarators
traverse(ast, {
  VariableDeclarator(path) {
    const { id, init } = path.node;
    if (t.isIdentifier(id) && isDispatcherObject(init)) {
      path.remove();
    }
  }
});

// ---------------------------------------------------------------------------
// 5. Control Flow Unflattening (switch-while state machines)
// ---------------------------------------------------------------------------
let unflattened = 0;
traverse(ast, {
  WhileStatement: {
    exit(path) {
      const { test, body } = path.node;
      if (!t.isBooleanLiteral(test, { value: true })) return;
      if (!t.isBlockStatement(body) || body.body.length < 1) return;
      const switchStmt = body.body[0];
      if (!t.isSwitchStatement(switchStmt)) return;

      // Expect discriminant like arr[idx++]
      const disc = switchStmt.discriminant;
      if (
        !t.isMemberExpression(disc, { computed: true }) ||
        !t.isIdentifier(disc.object) ||
        !t.isUpdateExpression(disc.property, { operator: '++' }) ||
        !t.isIdentifier(disc.property.argument)
      ) {
        return;
      }

      const arrName = disc.object.name;
      const idxName = disc.property.argument.name;

      // Find the variable declarations for arrName and idxName in the enclosing scope/block
      const arrBinding = path.scope.getBinding(arrName);
      const idxBinding = path.scope.getBinding(idxName);
      if (!arrBinding || !idxBinding) return;

      const arrInit = arrBinding.path.node.init;
      if (
        !t.isCallExpression(arrInit) ||
        !t.isMemberExpression(arrInit.callee) ||
        !t.isStringLiteral(arrInit.callee.object) ||
        arrInit.arguments.length !== 1 ||
        !t.isStringLiteral(arrInit.arguments[0], { value: '|' })
      ) {
        return;
      }

      const orderStr = arrInit.callee.object.value;
      const order = orderStr.split('|');

      // Map each case test value to its statements (excluding trailing `continue;`)
      const caseMap = new Map();
      for (const c of switchStmt.cases) {
        if (!t.isStringLiteral(c.test)) return;
        const stmts = c.consequent.filter(s => !t.isContinueStatement(s));
        caseMap.set(c.test.value, stmts);
      }

      const reconstructed = [];
      for (const step of order) {
        if (!caseMap.has(step)) return;
        for (const s of caseMap.get(step)) {
          reconstructed.push(t.cloneNode(s, true));
        }
      }

      path.replaceWithMultiple(reconstructed);
      arrBinding.path.remove();
      idxBinding.path.remove();
      unflattened++;
    }
  }
});
console.log('Unflattened control flow blocks:', unflattened);

// ---------------------------------------------------------------------------
// 6. Dead Branch Elimination (IfStatement & ConditionalExpression)
// ---------------------------------------------------------------------------
let deadBranchesRemoved = 0;
traverse(ast, {
  IfStatement: {
    exit(path) {
      const { test, consequent, alternate } = path.node;
      if (t.isBooleanLiteral(test)) {
        if (test.value) {
          if (t.isBlockStatement(consequent)) {
            path.replaceWithMultiple(consequent.body);
          } else {
            path.replaceWith(consequent);
          }
        } else {
          if (alternate) {
            if (t.isBlockStatement(alternate)) {
              path.replaceWithMultiple(alternate.body);
            } else {
              path.replaceWith(alternate);
            }
          } else {
            path.remove();
          }
        }
        deadBranchesRemoved++;
      }
    }
  },
  ConditionalExpression: {
    exit(path) {
      const { test, consequent, alternate } = path.node;
      if (t.isBooleanLiteral(test)) {
        path.replaceWith(test.value ? consequent : alternate);
        deadBranchesRemoved++;
      }
    }
  }
});
console.log('Dead branches removed:', deadBranchesRemoved);

// Clean up any remaining unused dispatcher objects after dead branch elimination
traverse(ast, {
  VariableDeclarator(path) {
    const { id, init } = path.node;
    if (t.isIdentifier(id) && isDispatcherObject(init)) {
      path.remove();
    }
  }
});

// ---------------------------------------------------------------------------
// 7. Beautify Member Expressions, Properties & Numeric Literals
// ---------------------------------------------------------------------------
const validIdentifierRegex = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
const reservedWords = new Set([
  'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default',
  'delete', 'do', 'else', 'enum', 'export', 'extends', 'false', 'finally', 'for',
  'function', 'if', 'import', 'in', 'instanceof', 'new', 'null', 'return', 'super',
  'switch', 'this', 'throw', 'true', 'try', 'typeof', 'var', 'void', 'while', 'with',
  'yield', 'let', 'static', 'implements', 'interface', 'package', 'private',
  'protected', 'public', 'await'
]);

function isValidPropIdentifier(name) {
  return validIdentifierRegex.test(name) && !reservedWords.has(name);
}

traverse(ast, {
  MemberExpression(path) {
    if (path.node.computed && t.isStringLiteral(path.node.property)) {
      const propName = path.node.property.value;
      if (isValidPropIdentifier(propName)) {
        path.node.computed = false;
        path.node.property = t.identifier(propName);
      }
    }
  },
  ObjectProperty(path) {
    if (!path.node.computed && t.isStringLiteral(path.node.key)) {
      const keyName = path.node.key.value;
      if (isValidPropIdentifier(keyName)) {
        path.node.key = t.identifier(keyName);
      }
    }
  },
  NumericLiteral(path) {
    if (path.node.extra && path.node.extra.raw) {
      delete path.node.extra;
    }
  },
  StringLiteral(path) {
    if (path.node.extra && path.node.extra.raw) {
      delete path.node.extra;
    }
  },
  SequenceExpression(path) {
    if (t.isExpressionStatement(path.parent)) {
      const stmts = path.node.expressions.map(expr => t.expressionStatement(expr));
      path.parentPath.replaceWithMultiple(stmts);
    }
  }
});

const output = generate(ast, { comments: false }).code;
fs.writeFileSync(outputFile, output);
console.log('Deobfuscation complete! Output written to', outputFile);
