# How i did this

### at first look this code looks unreadable but it's more easy than you think
![alt text](image.png)

### since it's a weak obfuscation the code is recovered very easily using an ast deobfuscation script
### once you run the deobfuscation script you will notice that there is no way to read the text out as easily as before
### so you might think we can just use the logic in cjsdc to just decrypt the entire blob of encrypted text from the section
![alt text](image-1.png)

### but for our case we can just hook the canvas fillText function and just get each next letter so we can just get a letter and press it
### the hook could look like this — here it's very important that you hook it before the canvas initializes the first time so you can catch the first letter too
```js
document.nextLetter = "not"

const origFillText = CanvasRenderingContext2D.prototype.fillText;
CanvasRenderingContext2D.prototype.fillText = function(text, x, y, ...rest) {
    nextLetter = text.charAt(0); // just char at position 0
    document.nextLetter = nextLetter // we add it to document to access it from everywhere
    return origFillText.call(this, text, x, y, ...rest); // we call the original function that we backuped before
}
```

### for the first prototype i programmed it by myself but this fancy ui is obviously ai generated on top of my program