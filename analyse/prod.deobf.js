var KEYBOARD = [],
  TYPEWRITER,
  TYPOMETER_DEFAULT_INTERVAL = 15000,
  PROGRESS_REPORT_DEFAULT_TRYS = 3,
  homeUrl = null,
  HIDE_GRADE = null,
  CHARS_UNTIL_GRADE_IS_SHOWN = null,
  CHARS_UNTIL_TIP_GETS_SHOWN = null,
  ASSETS_BASE = null,
  ABORTION_FEATURE_ACTIVE = null,
  save_error_dialog_button_texts = null,
  checking_connection = false,
  textInputId = "input_area";
function setFocusMobileText() {
  if (TYPEWRITER != undefined && !TYPEWRITER.CONNECTION_ERROR && !TYPEWRITER.isPaused()) {
    var _0x597f42 = document.getElementById(textInputId);
    _0x597f42 && document.activeElement !== _0x597f42 && _0x597f42.focus({
      preventScroll: true
    });
  }
}
function cjsdc(_0x276472, _0x2d800e) {
  var _0x40ebcb = JSON.parse(_0x2d800e);
  var _0x33a690 = _0x40ebcb.ct;
  var _0x2247b4 = CryptoJS.enc.Hex.parse(_0x40ebcb.salt);
  var _0x3ab381 = CryptoJS.enc.Hex.parse(_0x40ebcb.iv);
  var _0x18df30 = CryptoJS.PBKDF2(_0x276472, _0x2247b4, {
    hasher: CryptoJS.algo.SHA512,
    keySize: 64 / 8,
    iterations: 999
  });
  var _0x44d208 = CryptoJS.AES.decrypt(_0x33a690, _0x18df30, {
    iv: _0x3ab381
  });
  return _0x44d208.toString(CryptoJS.enc.Utf8);
}
function cjsenc(_0x1f3cca) {
  var _0xeea391 = document.getElementById("twsk") ? document.getElementById("twsk").value : "8fc374542b25f1f38327f8cad2985d05";
  var _0x3ee9ad = document.getElementById("twsi") ? document.getElementById("twsi").value : "9fb3cc3536134c624812c2c8891208ab";
  var _0x532f44 = CryptoJS.enc.Hex.parse(_0xeea391);
  var _0x286125 = CryptoJS.enc.Hex.parse(_0x3ee9ad);
  var _0x4de11b = CryptoJS.AES.encrypt(_0x1f3cca, _0x532f44, {
    iv: _0x286125,
    padding: CryptoJS.pad.ZeroPadding
  }).toString();
  return _0x4de11b;
}
$(document).ready(function () {
  TYPOMETER_DEFAULT_INTERVAL = $("#typeOMeterInterval").val();
  homeUrl = $("#homeUrl").val();
  HIDE_GRADE = $("#hideGrade").val();
  CHARS_UNTIL_GRADE_IS_SHOWN = $("#charsUntilGradeIsShown").val();
  CHARS_UNTIL_TIP_GETS_SHOWN = $("#charsUntilTipGetsShown").val();
  ASSETS_BASE = $("#assetsBase").val();
  ABORTION_FEATURE_ACTIVE = $("#lectionAbortionFeatureActive").val();
  save_error_dialog_button_texts = JSON.parse($("#saveErrorDialogButtonTexts").val());
  setFocusMobileText();
  setInterval(function () {
    setFocusMobileText();
  }, 500);
});
function isCapsLock(_0x561ee5) {
  _0x561ee5 = _0x561ee5 ? _0x561ee5 : window.event;
  var _0x9b8eb6 = _0x561ee5.getModifierState("CapsLock");
  return _0x9b8eb6;
}
function getRandomInt(_0x48885e, _0x5087dc) {
  return Math.floor(Math.random() * (_0x5087dc - _0x48885e + 1)) + _0x48885e;
}
function average(_0x4ca1d0) {
  var _0x3c9ac6 = _0x4ca1d0.reduce(function (_0x332494, _0xf883b1) {
      return _0x332494 + _0xf883b1;
    }, 0),
    _0x5ed03d = _0x3c9ac6 / _0x4ca1d0.length;
  return _0x5ed03d;
}
function standardDeviation(_0x4c69a0) {
  var _0x4f73d0 = average(_0x4c69a0);
  var _0x4ad58d = _0x4c69a0.map(function (_0x2f2b4e) {
    var _0x8c6780 = _0x2f2b4e - _0x4f73d0,
      _0x3ca3f5 = _0x8c6780 * _0x8c6780;
    return _0x3ca3f5;
  });
  var _0x6c9c96 = average(_0x4ad58d);
  var _0x162583 = Math.sqrt(_0x6c9c96);
  return _0x162583;
}
function typeWriter() {
  var _0x5c0ff3 = [],
    _0x4002b4 = [],
    _0x3debfd = [],
    _0x34b04f = 0,
    _0x413ac4 = 0,
    _0x3c325e = [],
    _0x459266,
    _0xed3932 = 0,
    _0xfb98c8 = 1,
    _0x8de0e2,
    _0x516075 = 0,
    _0x352af8,
    _0x406001 = 0,
    _0x480630 = new Date().getTime(),
    _0x108f19 = [],
    _0x23c20d,
    _0x2eb652 = false,
    _0xf6c77d = 0,
    _0x4b6cf3 = $("#lid").val(),
    _0xddf1ca = $("#user").val(),
    _0x561d4b = $("#isExercise").val(),
    _0x4e2072 = $("#egid").val(),
    _0x5ced76 = 0;
  if (_0x561d4b) var _0x19391f = $("#exerciseType").val();
  var _0x1d5d74 = al,
    _0x39098d = cjsdc("8fc374542b25f1f38327f8cad2985d05", lc),
    _0x5cae05 = _0x39098d.length + 1;
  _0x39098d.substring(0, 6) == "&nbsp;" && (_0x5cae05 = _0x5cae05 - 5);
  var _0x4dd945 = $("#" + cjsdc("8fc374542b25f1f38327f8cad2985d05", $("#alen").html())),
    _0x42122c = _0x4dd945[0],
    _0x15a816 = _0x42122c.getContext("2d"),
    _0x3950f3 = $(_0x42122c).parent().children("span[aria-hidden]").text(),
    _0x5b0ae3 = 0;
  function _0x24d72b(_0x4a11b2, _0x5e5e1e) {
    var _0x4a1298 = window.devicePixelRatio || 1;
    var _0xa3694a = 600,
      _0x473108 = 70;
    _0x42122c.width != Math.round(_0xa3694a * _0x4a1298) && (_0x42122c.width = Math.round(_0xa3694a * _0x4a1298), _0x42122c.height = Math.round(_0x473108 * _0x4a1298));
    if (_0x4a11b2 == "&nbsp;") _0x4a11b2 = " ";
    _0x5e5e1e = (_0x5e5e1e || "").replace(/&nbsp;/g, " ");
    _0x15a816.setTransform(_0x4a1298, 0, 0, _0x4a1298, 0, 0);
    _0x15a816.clearRect(0, 0, _0xa3694a, _0x473108);
    _0x15a816.font = "34px times new roman, serif";
    _0x15a816.textBaseline = "middle";
    var _0x11d225 = _0x15a816.measureText(_0x4a11b2 == " " ? "\xA0" : _0x4a11b2).width;
    _0x15a816.fillStyle = "rgba(84,84,84,0.2)";
    _0x15a816.fillRect(0, 0, _0x11d225, 65);
    _0x15a816.fillStyle = window.getComputedStyle(_0x42122c).color || "#000";
    _0x15a816.fillText(_0x4a11b2 + _0x5e5e1e, 0, 33);
  }
  _0x24d72b(_0x1d5d74, _0x39098d.substring(0, 55));
  var _0x180210 = $("#doneText"),
    _0x1e4837 = $("#numberIncorrect"),
    _0x489035 = $("#percentageIncorrect"),
    _0x37b3d6 = $("#characters10"),
    _0x79af38 = $("#percenctageGradeGreen"),
    _0x382fee = $("#percenctageGradeRed"),
    _0x332d1b = $("#gradeIHKDisplay"),
    _0x1a96f1 = $("#amountRight"),
    _0x4596ee = $("#amountWrong"),
    _0x525685 = $("#numberRemaining"),
    _0x87219d = $("#charsDone"),
    _0x38531 = $("#charsRemaining"),
    _0x2ea800 = $("#amountDone"),
    _0x2ff118 = $("#" + cjsdc("8fc374542b25f1f38327f8cad2985d05", $("#aren").html())),
    _0xea1de = $("#errorScale"),
    _0xeba3ec = _0xea1de.outerWidth(),
    _0x231454 = $("#isResume").val() == "1" ? true : false,
    _0x159a8b = null,
    _0x444d52 = $("#tip"),
    _0x26b600 = $("#strokes"),
    _0x1f1ee4 = $("#gradeDisplay"),
    _0x279e88 = $("#exerciseTime"),
    _0x226fae = $("#trafficLightGrading").val() == "true" ? true : false,
    _0x2da395 = $("#inst").val(),
    _0x566d1c = $("#showTrafficLightSmilie").val() == "true" ? true : false,
    _0x1a7094 = $("#showHint").val() == "1" ? true : false,
    _0x32fc4b = $("#perTwelveMinutes").val() == "true" ? true : false,
    _0x53db52 = false,
    _0x3b8d58 = false,
    _0x220ca5 = null;
  this.getStartTimeBackup = function () {
    return _0x480630;
  };
  this.getActualGradeId = function () {
    return _0x8de0e2;
  };
  this.getNumberOfCorrect = function () {
    return _0x413ac4;
  };
  this.getNumberOfInvalid = function () {
    return _0x3c325e.length;
  };
  this.getLid = function () {
    return _0x4b6cf3;
  };
  this.getIsExercise = function () {
    return _0x561d4b;
  };
  this.getExerciseType = function () {
    return _0x19391f;
  };
  this.isPaused = function () {
    return _0x2eb652;
  };
  this.CONNECTION_ERROR = false;
  var _0xe7e810 = function (_0xd76570) {
      _0x3b8d58 = _0xd76570;
      _0xd76570 ? $("#key_caps > div").addClass("capsLockActive") : $("#key_caps > div").removeClass("capsLockActive");
    },
    _0x283dce = function () {
      for (var _0x32e59f = 0; _0x32e59f < _0x4002b4.length - 1; _0x32e59f++) {
        var _0x38442a = _0x4002b4[_0x32e59f],
          _0x58b031 = _0x4002b4[_0x32e59f + 1],
          _0x5e6682 = Math.floor(_0x58b031 - _0x38442a);
        _0x3debfd.push(_0x5e6682);
      }
    };
  $("#saveErrorDialog").dialog({
    autoOpen: false,
    show: "blind",
    width: 600,
    hide: "blind",
    modal: "true",
    buttons: [{
      text: save_error_dialog_button_texts.cancel,
      click: function () {
        if (sentryActive) Sentry.captureException(new Error("save error dialog:" + JSON.stringify(_0x45e637(1000, 1000, true))));
        try {
          localStorage.removeItem("tw_save_backup");
        } catch (_0x4e4c8c) {}
        window.location.href = homeUrl;
      }
    }, {
      text: save_error_dialog_button_texts.retry,
      click: function () {
        if (sentryActive) Sentry.captureException(new Error("save error dialog:" + JSON.stringify(_0x45e637(1000, 1000, true))));
        _0xf6c77d = 0;
        $(this).dialog("close");
        _0x3c1267();
      }
    }]
  });
  var _0x6ab3d4 = function (_0x5678f0, _0x2d7a8c, _0x4a9c62) {
      if (TYPEWRITER.CONNECTION_ERROR) {
        return;
      }
      if (_0x2eb652) {
        $("#pauseDialog").dialog("close");
        return;
      }
      _0x4002b4.push(_0x4a9c62);
      _0x5c0ff3.push(_0x5678f0.charCodeAt(0));
      _0x3950f3 && _0x5678f0 == _0x3950f3 && _0x5b0ae3++;
      var _0x101d36 = _0x5678f0.charCodeAt(0),
        _0x192778 = _0x5678f0,
        _0xea60f5 = _0x1d5d74,
        _0x175049 = _0xea60f5.charCodeAt(0);
      if (_0xea60f5 == "&nbsp;" || _0xea60f5 == "") {
        _0x175049 = 32;
      }
      if (_0x192778 == _0xea60f5 || _0x101d36 == 32 && _0xea60f5 == "&nbsp;") {
        _0x180210.append(_0xea60f5);
        for (var _0x24ee86 = 0; _0x24ee86 < KEYBOARD.length; _0x24ee86++) {
          var _0x19ac53 = KEYBOARD[_0x24ee86];
          _0x19ac53.isHighlighted() && _0x19ac53.unhighlight();
          _0x19ac53.isPressed(_0x101d36) && _0x19ac53.hover();
        }
        _0x34b04f++;
        var _0x2bec81 = _0x39098d,
          _0x3df615 = "",
          _0x1ebd1c = "";
        _0x2bec81.substring(0, 6) == "&nbsp;" ? (_0x3df615 = "&nbsp;", _0x1ebd1c = _0x2bec81.substring(6, _0x2bec81.length)) : (_0x3df615 = _0x2bec81.substring(0, 1), _0x1ebd1c = _0x2bec81.substring(1, _0x2bec81.length));
        _0x1ebd1c.charAt(0) == " " && (_0x1ebd1c = "&nbsp;" + _0x1ebd1c.substring(1, _0x1ebd1c.length));
        _0x24d72b(_0x3df615, _0x1ebd1c.substring(0, 55));
        _0x1d5d74 = _0x3df615.trim();
        _0x39098d = _0x1ebd1c;
        _0x399633(true, false);
      } else {
        for (var _0x24ee86 = 0; _0x24ee86 < KEYBOARD.length; _0x24ee86++) {
          var _0x19ac53 = KEYBOARD[_0x24ee86];
          _0x19ac53.isHighlighted() && _0x19ac53.unhighlight();
          _0x19ac53.isPressed(_0x101d36) && (_0x19ac53.highlightRed(), _0x19ac53.hover());
          _0x19ac53.isPressed(_0x175049) && _0x19ac53.highlightGreen();
        }
        _0x399633(false, false);
        var _0x3b09c9 = _0xea60f5;
        (_0x3b09c9 == "&nbsp;" || _0x3b09c9 == " ") && (_0x3b09c9 = "SPACE");
        var _0x24e2b0 = JSON.stringify({
          index: String(_0x34b04f),
          char: _0x3b09c9
        });
        jQuery.inArray(_0x24e2b0, _0x108f19) == -1 && (_0x108f19.push(_0x24e2b0), ABORTION_FEATURE_ACTIVE === "true" && $("#reportEnabled").val() === "true" && _0x4ca1c8.getData(false, true));
      }
      _0x4b706e() == 1 && _0x406001 == 0 && (_0x3c1267(), _0x406001 = 1);
    },
    _0x4eb43f = function () {
      var _0x2367ef = false,
        _0x430bcc = 0,
        _0x18ed7d = 0,
        _0x4ad300 = document.getElementById(textInputId),
        _0x3be918 = {
          keyup: function (_0xa5e15d) {
            var _0x474ed9 = _0xa5e15d.keyCode ? _0xa5e15d.keyCode : _0xa5e15d.which;
            if (_0x474ed9 == 20) {
              _0xe7e810(false);
              return;
            }
            if (TYPEWRITER.CONNECTION_ERROR) {
              return;
            }
            if (_0x2eb652) return;
            _0x4b706e() !== 1 && _0xa5e15d.preventDefault();
            for (var _0x539d59 = 0; _0x539d59 < KEYBOARD.length; _0x539d59++) {
              var _0x5c256f = KEYBOARD[_0x539d59];
              _0x5c256f.isHovered && _0x5c256f.unhover();
            }
          },
          keydown: function (_0x152372) {
            var _0x1b595f = Date.now(),
              _0x4674b7 = _0x152372.keyCode ? _0x152372.keyCode : _0x152372.which;
            if (_0x4674b7 == 20 && _0x3b8d58) {
              return _0xe7e810(false), _0x152372.preventDefault(), false;
            } else {
              if (_0x4674b7 == 20) return _0xe7e810(true), _0x152372.preventDefault(), false;
            }
            isCapsLock(_0x152372) ? _0xe7e810(true) : _0xe7e810(false);
            if (_0x4674b7 == 16) return _0x152372.preventDefault(), false;
            if (TYPEWRITER.CONNECTION_ERROR) {
              return;
            }
            if (_0x4674b7 == 8 && !_0x152372.isComposing) return _0x152372.preventDefault(), false;
            _0x430bcc = _0x4674b7;
            _0x18ed7d = _0x1b595f;
            if (_0x152372.isComposing || _0x4674b7 === 229 || _0x2367ef) return;
            if (_0x4674b7 == 32) {
              _0x152372.preventDefault();
              _0x6ab3d4(" ", _0x4674b7, _0x1b595f);
              return;
            }
          },
          compositionstart: function () {
            _0x2367ef = true;
          },
          compositionend: function (_0x38e4d8) {
            _0x2367ef = false;
            var _0x3fefcd = _0x38e4d8.data || _0x4ad300.value;
            _0x4ad300.value = "";
            _0x3fefcd && _0x6ab3d4(_0x3fefcd, _0x430bcc, _0x18ed7d || Date.now());
          },
          input: function (_0x3d8291) {
            if (_0x2367ef) return;
            var _0x38a1b0 = _0x4ad300.value;
            _0x4ad300.value = "";
            if (_0x38a1b0) {
              var _0x553055 = _0x38a1b0 === " " ? 32 : _0x430bcc;
              _0x6ab3d4(_0x38a1b0, _0x553055, _0x18ed7d || Date.now());
            }
          },
          paste: function (_0x47bb64) {
            _0x47bb64.preventDefault();
          }
        };
      _0x4ad300.addEventListener("keyup", _0x3be918.keyup);
      _0x4ad300.addEventListener("keydown", _0x3be918.keydown);
      _0x4ad300.addEventListener("compositionstart", _0x3be918.compositionstart);
      _0x4ad300.addEventListener("compositionend", _0x3be918.compositionend);
      _0x4ad300.addEventListener("input", _0x3be918.input);
      _0x4ad300.addEventListener("paste", _0x3be918.paste);
      _0x220ca5 = _0x3be918;
    };
  $("#loginDialog").on("dialogclose", function () {
    _0x4eb43f();
    _0x4b706e() == 1 && _0x406001 == 1 && _0x3c1267();
  });
  var _0x979ca4 = function () {
    var _0x59db56 = document.getElementById(textInputId);
    if (_0x220ca5) {
      _0x59db56.removeEventListener("keyup", _0x220ca5.keyup);
      _0x59db56.removeEventListener("keydown", _0x220ca5.keydown);
      _0x59db56.removeEventListener("compositionstart", _0x220ca5.compositionstart);
      _0x59db56.removeEventListener("compositionend", _0x220ca5.compositionend);
      _0x59db56.removeEventListener("input", _0x220ca5.input);
      _0x59db56.removeEventListener("paste", _0x220ca5.paste);
      _0x220ca5 = null;
    }
  };
  function _0x81c2e1(_0x37d888) {
    if (_0x32fc4b) {
      var _0x6ec68b = 750;
    } else var _0x6ec68b = 600;
    return Math.round(_0x37d888 / _0xfb98c8 * _0x6ec68b);
  }
  function _0x399633(_0x3ad9b3, _0x266027) {
    if (!_0x266027) {
      if (_0x3ad9b3) {
        _0x413ac4++;
      } else {
        jQuery.inArray(_0x34b04f, _0x3c325e) == -1 && _0x3c325e.push(_0x34b04f);
        _0x1e4837.html(_0x3c325e.length);
      }
    }
    var _0x1f24c0 = _0x5cae05,
      _0x1b8039 = _0x413ac4,
      _0x4a4882 = _0x1f24c0 - _0x413ac4,
      _0x15c776 = _0x1b8039 > 0 ? _0x288d7e(100 / _0x1b8039 * _0x3c325e.length, 1) : "0.0";
    _0x489035.html("=" + _0x15c776 + "%");
    _0x352af8 = 100 - _0x15c776;
    _0x516075 = _0x15c776;
    _0x37b3d6.html(_0x81c2e1(_0x1b8039));
    var _0x258929 = 100 - _0x15c776,
      _0x559d1d = _0x15c776,
      _0x38dcd5 = _0x459266.length,
      _0x3e7b86 = _0x38dcd5 - 1;
    for (var _0x74ec26 = _0x38dcd5 - 1; _0x74ec26 >= 0; _0x74ec26--) {
      if (_0x459266[_0x74ec26].isNegative == 0) {
        _0x3e7b86 = _0x74ec26;
        break;
      }
    }
    var _0x21f24b = 100 - _0x459266[_0x3e7b86].value,
      _0x322879 = null,
      _0x195480 = null;
    if (_0x559d1d >= _0x21f24b) {
      _0x322879 = _0xeba3ec;
      _0x195480 = 0;
    } else {
      var _0x1482e7 = _0x21f24b * 100 / _0xeba3ec;
      _0x195480 = Math.round(150 - _0x559d1d * 100 / _0x1482e7);
      _0x322879 = _0xeba3ec - _0x195480;
      if (_0x195480 > _0xeba3ec) _0x195480 = _0xeba3ec;else _0x195480 < 0 && (_0x195480 = 0);
      if (_0x322879 > _0xeba3ec) _0x322879 = _0xeba3ec;else _0x322879 < 0 && (_0x322879 = 0);
    }
    _0x79af38.css("width", _0x195480);
    _0x382fee.css("left", _0x195480);
    _0x382fee.css("width", _0x322879);
    var _0xdd4ae3 = 0.08,
      _0x5b2971 = 0.19,
      _0x519be1 = 0.5,
      _0x34fa9b = 0.63;
    if (_0x15c776 <= _0xdd4ae3) {
      _0x332d1b.html(1);
      _0x332d1b.css("color", "#339900");
      _0xed3932 = 1;
    } else {
      if (_0x15c776 <= _0x5b2971) {
        _0x332d1b.html(2);
        _0x332d1b.css("color", "#66CC33");
        _0xed3932 = 2;
      } else {
        if (_0x15c776 <= _0x519be1) {
          _0x332d1b.html(3);
          _0x332d1b.css("color", "#FFD700");
          _0xed3932 = 3;
        } else _0x15c776 <= _0x34fa9b ? (_0x332d1b.html(4), _0x332d1b.css("color", "#FFCC00"), _0xed3932 = 4) : (_0x332d1b.html(5), _0x332d1b.css("color", "#FF0000"), _0xed3932 = 5);
      }
    }
    _0x1a96f1.html(_0x413ac4);
    _0x4596ee.html(_0x3c325e.length);
    _0x525685.html(_0x1f24c0 - _0x413ac4);
    var _0x38c5cf = 150 / _0x1f24c0;
    _0x38c5cf * _0x1b8039 > 1 && (_0x87219d.css("width", _0x288d7e(_0x38c5cf * _0x1b8039, 0)), _0x38531.css("width", 150 - _0x288d7e(_0x38c5cf * _0x1b8039, 0)));
    _0x2ea800.html(_0x1b8039);
    _0x2ff118.html(_0x4a4882);
    if (CHARS_UNTIL_TIP_GETS_SHOWN <= _0x1b8039 && _0x1a7094 == true) {
      _0x1a456e();
    }
  }
  function _0x53d448(_0x4b4d11) {
    _0x4b4d11 == null && (_0x4b4d11 = 0);
    var _0x197ac2 = _0x459266.length - 1;
    for (var _0x5931fb = 0; _0x5931fb <= _0x197ac2; _0x5931fb++) {
      var _0x2312a0 = _0x459266[_0x5931fb],
        _0x5cf757 = 100 - _0x459266[_0x5931fb].value;
      if (_0x4b4d11 <= _0x5cf757) return _0x2312a0;
    }
    return _0x459266[_0x197ac2];
  }
  function _0x1a456e() {
    var _0x5bf901 = _0x459266.length - 1,
      _0x1685ca = _0x459266[0].id,
      _0x544d12 = _0x459266[_0x5bf901].id,
      _0x30da9f = parseInt(_0x37b3d6.html()) < parseInt(_0x26b600.val()),
      _0x499678 = parseInt(_0x37b3d6.html()) > parseInt(_0x26b600.val()) * 2,
      _0x2aae4b;
    typeof _0x53d448(_0x516075) != "undefined" && (_0x2aae4b = _0x53d448(_0x516075).id);
    _0x444d52.html("");
    if (_0x2aae4b == _0x1685ca && !_0x30da9f) _0x444d52.html(messages.tips.good);else {
      if (_0x2aae4b != _0x1685ca && _0x2aae4b != _0x544d12 && _0x499678) _0x444d52.html(messages.tips.tooFast);else {
        if (_0x2aae4b != _0x1685ca && _0x2aae4b != _0x544d12 && !_0x30da9f) _0x444d52.html(messages.tips.slowDown);else {
          if (_0x2aae4b == _0x544d12 && !_0x30da9f) _0x444d52.html(messages.tips.slowDown);else {
            if (_0x2aae4b == _0x544d12 && _0x30da9f) _0x444d52.html(messages.tips.tooSlow);else {
              if (_0x2aae4b != _0x1685ca && _0x2aae4b != _0x544d12 && _0x30da9f) {
                _0x444d52.html(messages.tips.speedUp);
              } else _0x2aae4b == _0x1685ca && _0x30da9f && _0x444d52.html(messages.tips.speedUp);
            }
          }
        }
      }
    }
  }
  function _0x3b6161() {
    var _0x56d394 = parseInt(_0x37b3d6.html()) < parseInt(_0x26b600.val()),
      _0x1a871c = _0x459266.length - 1;
    if (_0x56d394) {
      if (_0x226fae == true) {
        if (_0x566d1c) {
          if (_0x2da395 == "fr") {
            _0x1f1ee4.html("<img class=\"gradingSmileyHUD\" src=\"" + ASSETS_BASE + "/images/grading_icons/akku_" + _0x459266[_0x1a871c].name + ".png\"></img>");
          } else _0x2da395 == "fl" ? _0x1f1ee4.html("<img class=\"gradingSmileyHUD\" src=\"" + ASSETS_BASE + "/images/grading_icons/cake_" + _0x459266[_0x1a871c].name + ".png\"></img>") : _0x1f1ee4.html("<img class=\"gradingSmileyHUD\" src=\"" + ASSETS_BASE + "/images/grading_icons/smiley_" + _0x459266[_0x1a871c].name + ".png\"></img>");
        } else _0x1f1ee4.html("<div style=\"background-color:" + _0x459266[_0x1a871c].color + "\" class=\"gradeColorCircleTypewriter\"></div>");
      } else {
        _0x1f1ee4.html(_0x459266[_0x1a871c].name);
        _0x1f1ee4.css("color", _0x459266[_0x1a871c].color);
        _0x1f1ee4.css("text-shadow", "#474544 1px 1px 1px");
      }
      _0x8de0e2 = _0x459266[_0x1a871c].id;
    } else {
      var _0x37e0ea = _0x53d448(_0x516075);
      sentryActive && _0x37e0ea == undefined && Sentry.captureException(new Error("percentinc:" + _0x516075 + " grade is null: " + JSON.stringify(_0x459266)));
      var _0x3b5504 = 100 - _0x37e0ea.value;
      if (_0x516075 <= _0x3b5504) {
        if (_0x226fae == true) {
          if (_0x566d1c) {
            if (_0x2da395 == "fr") _0x1f1ee4.html("<img class=\"gradingSmileyHUD\" src=\"" + ASSETS_BASE + "/images/grading_icons/akku_" + _0x37e0ea.name + ".png\"></img>");else _0x2da395 == "fl" ? _0x1f1ee4.html("<img style=\"width: 26px; height:26px;\" class=\"gradingSmileyHUD\" src=\"" + ASSETS_BASE + "/images/grading_icons/cake_" + _0x37e0ea.name + ".svg\"></img>") : _0x1f1ee4.html("<img class=\"gradingSmileyHUD\" src=\"" + ASSETS_BASE + "/images/grading_icons/smiley_" + _0x37e0ea.name + ".png\"></img>");
          } else _0x1f1ee4.html("<div style=\"background-color:" + _0x37e0ea.color + "\" class=\"gradeColorCircleTypewriter\"></div>");
        } else {
          _0x1f1ee4.html(_0x37e0ea.name);
          _0x1f1ee4.css("color", _0x37e0ea.color);
          _0x1f1ee4.css("text-shadow", "#474544 1px 1px 1px");
        }
        _0x8de0e2 = _0x37e0ea.id;
      }
    }
  }
  var _0x4ca1c8 = {
    failed: 0,
    interval: TYPOMETER_DEFAULT_INTERVAL,
    canceled: false,
    inited: false,
    firstCallTimeout: null,
    init: function () {
      var _0xe1e876 = this;
      if (!this.inited) {
        this.inited = true;
        var _0x4c04d2 = getRandomInt(3, 6) * 1000,
          _0x161f69 = setTimeout(function () {
            _0xe1e876.getData(false, false);
            _0xe1e876.init();
          }, _0x4c04d2);
      } else {
        this.canceled = false;
        setTimeout(function () {
          _0xe1e876.getData(true, false);
        }, _0xe1e876.interval);
      }
    },
    getData: function (_0x5e4985, _0x530038 = false) {
      if (TYPEWRITER.CONNECTION_ERROR == false && this.canceled == false && (_0x53db52 == false || _0x5e4985)) {
        var _0x6b6ad2 = this,
          _0x34d1e3 = new Date().getTime(),
          _0x308440 = Math.floor(_0x34d1e3 / 1000),
          _0x1b7995 = Math.round((_0x34d1e3 - _0x480630) / 1000),
          _0x2dacf8 = null;
        isNaN(parseInt(_0x8de0e2)) ? _0x2dacf8 = parseInt(_0x459266[_0x459266.length - 1].id) : _0x2dacf8 = parseInt(_0x8de0e2);
        var _0x4b8eb2 = "gradeId=" + _0x2dacf8;
        _0x4b8eb2 += "&elapsedTime=" + _0x1b7995;
        _0x4b8eb2 += "&charsDone=" + parseInt(_0x413ac4);
        _0x4b8eb2 += "&failCount=" + _0x3c325e.length;
        _0x4b8eb2 += "&char10=" + parseInt(_0x81c2e1(_0x413ac4));
        _0x4b8eb2 += "&reportTime=" + _0x308440;
        _0x4b8eb2 += "&ajax=true";
        _0x4e2072 != null && (_0x4b8eb2 += "&exerciseGroupId=" + _0x4e2072);
        if (_0x561d4b == "true") {
          _0x4b8eb2 += "&exerciseId=" + $("#level").val();
        } else _0x4b8eb2 += "&levelId=" + $("#level").val();
        $.ajax({
          url: $("#reportUrl").val(),
          type: "post",
          data: _0x4b8eb2,
          success: function (_0x38bd7e) {
            _0x38bd7e != "error" ? (TYPEWRITER.PROGRESS_REPORT_ATTEMPTS = 0, TYPEWRITER.CONNECTION_ERROR = false, _0x5e4985 === true ? (_0x6b6ad2.init(), _0x53db52 = false) : _0x53db52 = _0x530038) : _0x6b6ad2.errorHandler(_0x38bd7e);
          },
          error: $.proxy(_0x6b6ad2.errorHandler, _0x6b6ad2)
        });
      } else _0x53db52 = false;
    },
    errorHandler: function (_0x1904c9) {
      if (TYPEWRITER.PROGRESS_REPORT_ATTEMPTS <= PROGRESS_REPORT_DEFAULT_TRYS) {
        TYPEWRITER.PROGRESS_REPORT_ATTEMPTS = TYPEWRITER.PROGRESS_REPORT_ATTEMPTS + 1;
        return;
      }
      checking_connection = false;
      if (_0x1904c9.responseText === "Login Required") {
        _0x979ca4();
        $("#loginDialog").dialog("open");
        return;
      }
      _0x53db52 = false;
      var _0x5e19c1 = $("#showConnErrorDialog").val();
      _0x5e19c1 == "1" && (TYPEWRITER.CONNECTION_ERROR = true, $("#connectionAbortDialog").dialog("open"), $("#connectionAbortDialog").prev(".ui-dialog-titlebar").children("button").hide());
    },
    setCanceled: function () {
      this.canceled = true;
    }
  };
  this.reportProgress = _0x4ca1c8;
  var _0x2ae5fd = function () {
      $("#gradeContainer").show("slow");
    },
    _0x4382b3 = {
      time: 0,
      interval: 1000,
      canceled: false,
      init: function () {
        var _0x218823 = new Date().getTime() - _0x480630 - this.time;
        setTimeout($.proxy(this.refresh, this), this.interval - _0x218823);
      },
      refresh: function () {
        if (TYPEWRITER.CONNECTION_ERROR == false && this.canceled == false) {
          if (_0x2eb652 == false) {
            this.time += this.interval;
            var _0x185f0a = new Date().getTime(),
              _0x4ccae3 = Math.round((_0x185f0a - _0x480630) / 1000);
            const _0x5d82cc = Math.floor(_0x4ccae3 / 3600),
              _0x1d3c19 = Math.floor(_0x4ccae3 % 3600 / 60),
              _0x631f56 = _0x4ccae3 % 60;
            let _0x153ee5 = "";
            _0x5d82cc > 0 && (_0x153ee5 += String(_0x5d82cc).padStart(2, "0") + ":");
            _0x153ee5 += String(_0x1d3c19).padStart(2, "0") + ":";
            _0x153ee5 += String(_0x631f56).padStart(2, "0");
            _0x279e88.html(_0x153ee5);
            _0xfb98c8 = _0x4ccae3;
            var _0x28f1d6 = _0x413ac4;
            HIDE_GRADE == 0 && CHARS_UNTIL_GRADE_IS_SHOWN != 0 && _0x28f1d6 >= CHARS_UNTIL_GRADE_IS_SHOWN && _0x2ae5fd();
            _0x37b3d6.html(_0x81c2e1(_0x28f1d6));
            _0x3b6161();
            CHARS_UNTIL_TIP_GETS_SHOWN <= _0x28f1d6 && _0x1a7094 == true && _0x1a456e();
          } else {
            this.time = 0;
          }
          this.init();
        }
      },
      setCanceled: function () {
        this.canceled = true;
      }
    };
  this.refreshHud = _0x4382b3;
  var _0x5951c3 = function () {
    var _0x934dff = _0x459266.length,
      _0x1d568 = null;
    for (var _0x920504 = _0x934dff - 1; _0x920504 >= 0; _0x920504--) {
      if (_0x459266[_0x920504].isNegative == 0) {
        _0x1d568 = _0x920504;
        break;
      }
    }
    var _0x116cc1 = _0x1d568,
      _0x20cb5b = Math.round(_0xeba3ec / (100 - _0x459266[_0x1d568].value), 1),
      _0x1ad298 = "",
      _0x55aef0 = 0;
    for (var _0x920504 = 0; _0x920504 < _0x116cc1; _0x920504++) {
      var _0x5ac552 = 100 - _0x459266[_0x920504].value;
      var _0x2e6099 = _0x20cb5b * _0x5ac552 - 1;
      var _0x111d89 = Math.abs(_0x2e6099 - _0x55aef0);
      _0x55aef0 += _0x111d89;
      _0x1ad298 += "<div id=\"" + _0x920504 + "\" class=\"errorScaleEntries\" style=\"width:" + _0x111d89 + "px;\"></div>";
    }
    _0xea1de.html(_0x1ad298);
  };
  this.startExercise = function () {
    _0x4eb43f();
    if (_0x231454) {
      var _0x173101 = 0;
      _0x159a8b = $("#resumeReportId");
      _0x34b04f = $("#resumeCharsDone").val() - 1;
      _0x413ac4 = parseInt($("#resumeCharsDone").val());
      var _0x9d1b7b = parseInt($("#resumeFailCount").val());
      for (var _0x42c8ef = 0; _0x42c8ef < _0x9d1b7b; _0x42c8ef++) {
        _0x3c325e.push("resumePlaceholder");
      }
      _0xfb98c8 = $("#resumeElapsedTime").val();
      var _0x6276f6 = _0x39098d.charAt(_0x34b04f),
        _0x2d9f32 = _0x39098d.charAt(_0x34b04f - 1),
        _0x5e0b83 = _0x39098d.slice(_0x34b04f),
        _0x3f0e30 = _0x1d5d74 + _0x39098d.slice(0, _0x34b04f);
      _0x1d5d74 = _0x5e0b83.charAt(0);
      _0x5cae05 = _0x3f0e30.length + _0x5e0b83.length;
      if (_0x1d5d74 == " ") _0x1d5d74 = "&nbsp;";
      _0x2d9f32 == " " && (_0x3f0e30 = _0x3f0e30.slice(0, -1) + "&nbsp;");
      _0x5e0b83 = _0x5e0b83.slice(1);
      _0x24d72b(_0x1d5d74, _0x5e0b83.substring(0, 55));
      _0x39098d = _0x5e0b83;
      _0x180210.append(_0x3f0e30);
      _0x480630 = new Date().getTime() - _0xfb98c8 * 1000;
    }
    _0x459266 = JSON.parse($("#grades").val());
    if (_0x459266.length == 0) {
      if (sentryActive) Sentry.captureException(new Error("Gradesjson empty"));
      window.location.reload(true);
    }
    this.refreshHud.init();
    _0x5951c3();
    $("#reportEnabled").val() == "true" && _0x4ca1c8.init();
    if (_0x231454) _0x399633(false, true);
  };
  function _0x288d7e(_0x407e07, _0x33105d) {
    var _0x578173 = Math.round(_0x407e07 * Math.pow(10, _0x33105d)) / Math.pow(10, _0x33105d);
    return _0x578173.toFixed(_0x33105d);
  }
  function _0x4b706e() {
    if (_0x5cae05 - _0x413ac4 == 0) {
      return 1;
    } else return 0;
  }
  function _0x45e637(_0x294308, _0x5f09d6, _0x2f7a67) {
    var _0x2acf11 = {},
      _0x1c119b = "{\"mistakes\":[";
    $.each(_0x108f19, function (_0x225351, _0x2f4331) {
      var _0x2e2fc8 = _0x2f4331;
      _0x225351 != _0x108f19.length - 1 && (_0x2e2fc8 += ",");
      _0x1c119b += _0x2e2fc8;
    });
    _0x1c119b += "]}";
    if (!_0x2f7a67) {
      _0x283dce();
      var _0x529881 = "{\"keyEventTimeDiffs\":" + JSON.stringify(_0x3debfd) + ", \"keyEventKeyCodes\":" + JSON.stringify(_0x5c0ff3) + "}";
      _0x2acf11.keyStats = _0x529881;
    }
    var _0x5c97f0 = _0xed3932;
    _0x2acf11.ihk = _0x5c97f0;
    var _0x5c09a8 = _0xddf1ca;
    _0x2acf11.user = _0x5c09a8;
    var _0x391def = _0x8de0e2;
    _0x2acf11.grade = _0x391def;
    var _0x318cad = _0x5f09d6;
    _0x2acf11.char10 = _0x318cad;
    var _0x183838 = _0x294308;
    _0x2acf11.time = _0x183838;
    var _0x3d6f31 = 0;
    _0x3d6f31 = _0x3c325e.length;
    (_0x3d6f31 == undefined || _0x3d6f31 == null || _0x3d6f31 < 0) && (_0x3d6f31 = 0);
    _0x2acf11.incorrect = _0x3d6f31;
    var _0x3a5cc2 = 0;
    _0x3a5cc2 = _0x413ac4;
    (_0x3a5cc2 == undefined || _0x3a5cc2 == null || _0x3a5cc2 < 0) && (_0x3a5cc2 = 0);
    _0x2acf11.correct = _0x3a5cc2;
    var _0x15fb51 = _0x516075;
    _0x2acf11.ihkp = _0x15fb51;
    var _0x5ccb12 = _0x352af8;
    _0x2acf11.correctp = _0x5ccb12;
    if (!_0x2f7a67) {
      var _0xe2c368 = _0x1c119b;
      _0x2acf11.mistakes = _0xe2c368;
    }
    _0x2acf11.decoyHits = _0x5b0ae3;
    var _0x8c5860 = "true";
    _0x2acf11.ajax = _0x8c5860;
    var _0x48141d = _0x4b6cf3;
    _0x2acf11.id = _0x48141d;
    var _0x5309fb = _0x226fae;
    _0x2acf11.trafficLightGrading = _0x5309fb;
    if (_0x231454) {
      var _0x3c9599 = 1;
      _0x2acf11.isResumed = _0x3c9599;
      var _0x799b5f = $("#resumeCharsDone").val() - 1;
      _0x2acf11.resumedAtCharIndex = _0x799b5f;
      var _0x435fbc = $("#resumeFailCount").val();
      _0x2acf11.resumedNumberOfMistakes = _0x435fbc;
      var _0x3011dd = $("#resumeElapsedTime").val();
      _0x2acf11.resumedAtTime = _0x3011dd;
      var _0x51dcee = $("#resumeChar10").val();
      _0x2acf11.resumedChars10 = _0x51dcee;
    }
    if (_0x561d4b) {
      var _0x42e4c7 = _0x19391f;
      _0x2acf11.exerciseType = _0x19391f;
    }
    var _0x3ce4a7 = document.getElementById("saveToken");
    if (_0x3ce4a7) _0x2acf11.saveToken = _0x3ce4a7.value;
    return _0x2acf11;
  }
  function _0x185ed4(_0xe24dd5, _0x2df726, _0x591e99) {
    var _0x37e497 = JSON.stringify(_0x45e637(_0x2df726, _0x591e99, false)),
      _0x4ae333 = cjsenc(_0x37e497),
      _0x5b597e = $("#returnUrl").val(),
      _0x20e28f = document.getElementById("twst") ? document.getElementById("twst").value : "",
      _0x5339a9 = document.getElementById("twsk") ? document.getElementById("twsk").value : "",
      _0xaf75dd = document.getElementById("twsi") ? document.getElementById("twsi").value : "";
    try {
      localStorage.setItem("tw_save_backup", JSON.stringify({
        dataEnc: _0x4ae333,
        twst: _0x20e28f,
        twsk: _0x5339a9,
        twsi: _0xaf75dd,
        returnUrl: _0x5b597e,
        timestamp: Date.now()
      }));
    } catch (_0x210501) {}
    $.post(_0x5b597e, {
      data: _0x4ae333,
      twst: _0x20e28f,
      twsk: _0x5339a9,
      twsi: _0xaf75dd
    }, function (_0x292b49, _0x55fced) {
      if (_0x292b49 === "error") {
        $("#togglePauseTypewriter").dialog("close");
        if (sentryActive) Sentry.captureException(new Error("response error:" + JSON.stringify(_0x45e637(1000, 1000, true))));
        if (_0xf6c77d < 3) {
          _0xf6c77d++;
          setTimeout(_0x3c1267, 2000 * Math.pow(2, _0xf6c77d - 1));
        } else {
          $("#saveErrorDialog").dialog("open");
        }
      } else {
        try {
          localStorage.removeItem("tw_save_backup");
        } catch (_0x23abb2) {}
        window.location.href = _0x292b49;
      }
    }).fail(function (_0x5cb9f9, _0x31baff, _0x4bfc59) {
      if (_0x5cb9f9.responseText === "Login Required") {
        _0x979ca4();
        $("#loginDialog").dialog("open");
        return;
      }
      if (sentryActive) Sentry.captureException(new Error("fsc:" + _0x31baff + " " + _0x4bfc59 + " " + JSON.stringify(_0x5cb9f9.getAllResponseHeaders())));
      if (_0xf6c77d < 3) {
        _0xf6c77d++;
        setTimeout(_0x3c1267, 2000 * Math.pow(2, _0xf6c77d - 1));
      } else {
        $("#saveErrorDialog").dialog("open");
      }
    });
  }
  function _0x2c9a97(_0x4eed12, _0x51209e, _0x2c0c19) {
    var _0x5b6a25 = JSON.stringify(_0x45e637(_0x51209e, _0x2c0c19, false)),
      _0x277758 = cjsenc(_0x5b6a25),
      _0x5b13e0 = $("#returnUrl").val(),
      _0x286235 = new Object();
    _0x286235.ihk = _0xed3932;
    _0x286235.grade = _0x8de0e2;
    _0x286235.char10 = _0x2c0c19;
    _0x286235.time = _0x51209e;
    _0x286235.incorrect = _0x4596ee.html();
    _0x286235.correct = _0x1a96f1.html();
    _0x286235.action = $("#action").val() || "";
    _0x286235.ajax = "true";
    _0x286235.id = $("#level").val() || "";
    _0x286235.ihkp = _0x516075;
    _0x286235.correctp = _0x352af8;
    var _0x38c82f = $("#exerciseType").val();
    if (_0x38c82f !== undefined) _0x286235.exerciseType = _0x38c82f;
    var _0x9e078 = new URLSearchParams(_0x286235).toString(),
      _0x20f7cb = document.getElementById("twst") ? document.getElementById("twst").value : "",
      _0x5b7857 = document.getElementById("twsk") ? document.getElementById("twsk").value : "",
      _0x3a61fd = document.getElementById("twsi") ? document.getElementById("twsi").value : "";
    $.post(_0x5b13e0, {
      data: _0x277758,
      twst: _0x20f7cb,
      twsk: _0x5b7857,
      twsi: _0x3a61fd
    }, function (_0x372473, _0x35cd14) {
      window.location.href = _0x372473 + "&" + _0x9e078;
    }).fail(function (_0x52ffda, _0x31d9f5, _0x405915) {
      if (_0x52ffda.responseText === "Login Required") {
        _0x979ca4();
        $("#loginDialog").dialog("open");
        return;
      }
      if (sentryActive) Sentry.captureException(new Error("fsc:practise:" + _0x31d9f5 + " " + _0x405915 + " " + JSON.stringify(_0x52ffda.getAllResponseHeaders())));
      _0xf6c77d < 3 ? (_0xf6c77d++, setTimeout(_0x3c1267, 2000 * Math.pow(2, _0xf6c77d - 1))) : $("#saveErrorDialog").dialog("open");
    });
  }
  function _0x3c1267() {
    $("#endDialog").dialog("close");
    $("#endDialog").dialog("open");
    TYPEWRITER.reportProgress.setCanceled();
    TYPEWRITER.refreshHud.setCanceled();
    var _0x56d5cb = new Date().getTime(),
      _0x5eb3d1 = Math.round((_0x56d5cb - _0x480630) / 1000),
      _0x2f4269 = Math.round(parseInt(_0x1a96f1.html()) / _0x5eb3d1 * 600),
      _0x22630e = $("#action").val();
    _0x22630e != "startPractise" ? _0x185ed4(_0x56d5cb, _0x5eb3d1, _0x2f4269) : _0x2c9a97(_0x56d5cb, _0x5eb3d1, _0x2f4269);
  }
  this.togglePaused = function () {
    _0x2eb652 ? TYPEWRITER.endPause() : TYPEWRITER.pause();
  };
  this.pause = function () {
    _0x23c20d = new Date().getTime();
    _0x2eb652 = true;
    $("#pauseDialog").dialog("open");
  };
  this.endPause = function () {
    var _0xf2a5b5 = new Date().getTime() - _0x23c20d;
    _0x480630 += _0xf2a5b5;
    _0x2eb652 = false;
    $(".tPlay").attr("class", "tPause");
  };
}
function togglePauseTypewriter() {
  if (TYPEWRITER == undefined) return;
  TYPEWRITER.togglePaused();
}
$(document).ready(function () {
  modalWindow();
  $("#startDialog").on("dialogopen", function (_0x1721a6, _0x8cf048) {
    $("#startDialog").prev(".ui-dialog-titlebar").html(messages.dialog.start);
    if (messages.dialog.attachment != "") {
      var _0x2e1258 = $("#startDialog").siblings(".ui-dialog-buttonpane");
      _0x2e1258.append(messages.dialog.attachment);
      (adsbygoogle = window.adsbygoogle || []).push({});
      messages.dialog.attachment = "";
    }
  });
  var _0x583321 = 0;
  $("#startDialog").on("dialogclose", function (_0x39e459) {
    _0x583321 == 0 && (TYPEWRITER = new typeWriter(), TYPEWRITER.startExercise(), _0x583321++);
  });
  $("#pauseDialog").on("dialogclose", function (_0x1c000e) {
    TYPEWRITER.togglePaused();
  });
  $("#connectionAbortDialog").dialog({
    autoOpen: false,
    show: "blind",
    hide: "blind",
    modal: "true",
    width: "420px",
    draggable: false,
    resizable: false,
    buttons: [{
      id: "connectionAbortDialogRetryButton",
      text: messages.dialog.retry,
      click: function () {
        if (checking_connection) return;
        checking_connection = true;
        $("#connectionAbortDialogRetryButton > .ui-button-text").html(messages.dialog.reconnecting);
        var _0x2131db = new Date().getTime();
        var _0x282599 = Math.floor(_0x2131db / 1000);
        var _0x437828 = Math.round((_0x2131db - TYPEWRITER.getStartTimeBackup()) / 1000);
        var _0x1ffca4 = "gradeId=" + TYPEWRITER.getActualGradeId();
        _0x1ffca4 += "&elapsedTime=" + _0x437828;
        _0x1ffca4 += "&charsDone=" + TYPEWRITER.getNumberOfCorrect();
        _0x1ffca4 += "&failCount=" + TYPEWRITER.getNumberOfInvalid();
        _0x1ffca4 += "&char10=" + parseInt(Math.round(TYPEWRITER.getNumberOfCorrect() / _0x437828 * 600));
        _0x1ffca4 += "&reportTime=" + _0x282599;
        _0x1ffca4 += "&id=" + TYPEWRITER.getLid();
        _0x1ffca4 += "&ajax=true";
        if (TYPEWRITER.getIsExercise()) _0x1ffca4 += "&eType = " + TYPEWRITER.getExerciseType();
        $.ajax({
          url: $("#serverConnectionUrl").val(),
          type: "post",
          data: _0x1ffca4,
          success: function (_0x60ead5) {
            checking_connection = false;
            _0x60ead5 == "ok" && (TYPEWRITER.CONNECTION_ERROR = false, TYPEWRITER.reportProgress.getData(true), TYPEWRITER.refreshHud.init(), $("#connectionAbortDialog").dialog("close"));
          },
          error: function () {
            checking_connection = false;
          }
        });
        $("#connectionAbortDialogRetryButton > .ui-button-text").html(messages.dialog.retry);
      }
    }]
  });
});
function modalWindow() {
  $(document).on("keyup", function (_0x1dc4c7) {
    if (_0x1dc4c7.key === "Shift" || _0x1dc4c7.key === "Control" || _0x1dc4c7.key === "Alt" || _0x1dc4c7.key === "Meta" || _0x1dc4c7.key === "CapsLock") return;
    $("#startDialog").dialog("isOpen") && (_0x1dc4c7.preventDefault(), _0x1dc4c7.stopImmediatePropagation(), $("#startDialog").dialog("close"));
  });
}
function mistake() {
  this.count = 0;
}