(function () {
  // Run previous instance's cleanup (restores any inline dark-mode styles etc.)
  if (window.__novaCleanup) {
    try { window.__novaCleanup(); } catch (e) {}
  }

  // Clean up any existing host or page-level styles
  ['novascriptin-host', 'nova-fdark', 'novascriptin-global'].forEach(function (i) {
    var e = document.getElementById(i);
    if (e) e.remove();
  });
  document.documentElement.classList.remove('n-inv');
  document.body.contentEditable = 'false';

  // Create isolated Shadow DOM host
  var host = document.createElement('div');
  host.id = 'novascriptin-host';
  host.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;z-index:2147483647;pointer-events:none;';
  document.documentElement.appendChild(host);
  var shadow = host.attachShadow({ mode: 'open' });

  // Global page styles (only for page-level effects like Reverse Contrast)
  var gCss = document.createElement('style');
  gCss.id = 'novascriptin-global';
  gCss.textContent = 'html.n-inv{filter:invert(1) hue-rotate(180deg);transition:filter .4s}html.n-inv img,html.n-inv video,html.n-inv canvas,html.n-inv #novascriptin-host{filter:invert(1) hue-rotate(180deg)}';
  document.head.appendChild(gCss);

  var fdark = document.createElement('style');
  fdark.id = 'nova-fdark';
  document.head.appendChild(fdark);

  var el = function (t, p, c) {
    var n = document.createElement(t);
    if (p)
      Object.keys(p).forEach(function (k) {
        if (k === 'c') n.className = p[k];
        else if (k === 't') n.textContent = p[k];
        else if (k.indexOf('data-') === 0) n.setAttribute(k, p[k]);
        else n[k] = p[k];
      });
    if (c)
      c.forEach(function (x) {
        if (x) n.appendChild(x);
      });
    return n;
  };

  var card = function (h, d, id, did, extraElements) {
    var controlGroup = [el('input', { type: 'checkbox', id: id }), el('span', { c: 'nova-sl' })];
    var topChildren = [
      el('div', 0, [el('h4', { t: h }), el('p', { id: did || '', t: d })]),
      el('label', { c: 'nova-sw' }, controlGroup)
    ];
    var innerCardChildren = [el('div', { c: 'nova-ctop' }, topChildren)];
    if (extraElements) {
      innerCardChildren.push(el('div', { c: 'nova-extra', style: 'margin-top:10px;' }, extraElements));
    }
    return el('div', { c: 'nova-card' }, innerCardChildren);
  };

  // Scoped Shadow DOM styles with safely escaped inner single quotes for SVGs
  var css = el('style', {
    id: 'novascriptin-css',
    t: ':host{all:initial;font-family:sans-serif}@keyframes nPop{0%{opacity:0}100%{opacity:1}}@keyframes nFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}@keyframes nSpin{to{transform:rotate(360deg)}}.nova-box{pointer-events:auto;--bg:#e0e5ec;--txt:#3182ce;--sub:#718096;--s1:rgba(163,177,198,.7);--s2:rgba(255,255,255,.85);--ac:#3182ce;background:var(--bg);color:var(--txt);font-family:sans-serif;user-select:none;box-sizing:border-box;transition:background .35s,color .35s,box-shadow .35s;line-height:normal;letter-spacing:normal;text-transform:none}.nova-box *{box-sizing:border-box;font-family:inherit}.nova-box.dark{--bg:#1e2229;--txt:#b794f4;--sub:#a0aec0;--s1:rgba(11,13,16,.85);--s2:rgba(46,52,64,.6);--ac:#b794f4}#nova-ldr{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;z-index:1000000;transition:opacity .4s}#nova-spin{width:46px;height:46px;border-radius:50%;border:4px solid var(--s1);border-top-color:var(--ac);animation:nSpin .8s linear infinite}#novascriptin-hub{position:fixed;width:50vw;height:50vh;min-width:260px;min-height:220px;border-radius:22px;box-shadow:9px 9px 18px var(--s1),-9px -9px 18px var(--s2);z-index:999999;padding:20px;display:none;flex-direction:column;animation:nPop .3s ease forwards}.nova-hdr{display:flex;justify-content:space-between;align-items:center;cursor:grab;padding-bottom:12px;margin-bottom:14px;border-bottom:1px solid rgba(150,150,150,.2);flex-shrink:0}.nova-hdr:active{cursor:grabbing}.nova-ttl{font-weight:800;font-size:17px}.nova-hbtns{display:flex;gap:8px;align-items:center}.nova-cls,.nova-min{width:26px;height:26px;border-radius:50%;border:none;background:var(--bg);box-shadow:4px 4px 8px var(--s1),-4px -4px 8px var(--s2);font-weight:700;cursor:pointer;transition:transform .2s;display:flex;align-items:center;justify-content:center;padding:0}.nova-cls{color:#e53e3e}.nova-min{color:var(--ac);font-size:16px;line-height:1}.nova-cls:hover,.nova-min:hover{transform:scale(1.1)}#nova-toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);padding:10px 18px;border-radius:14px;box-shadow:6px 6px 12px var(--s1),-6px -6px 12px var(--s2);font-size:13px;font-weight:700;z-index:1000001;opacity:0;pointer-events:none;transition:opacity .3s}.nova-tabs{display:flex;gap:8px;margin-bottom:18px;flex-shrink:0}.nova-tbtn{flex:1;padding:9px 6px;border:none;border-radius:12px;background:var(--bg);box-shadow:5px 5px 10px var(--s1),-5px -5px 10px var(--s2);font-weight:600;font-size:13px;color:var(--sub);cursor:pointer;transition:.25s}.nova-tbtn.active{box-shadow:inset 4px 4px 8px var(--s1),inset -4px -4px 8px var(--s2);color:var(--ac)}.nova-body{flex:1;overflow-y:auto;overflow-x:hidden;padding-right:2px}.nova-body::-webkit-scrollbar{width:4px}.nova-body::-webkit-scrollbar-thumb{background:var(--sub);border-radius:4px}.nova-sec{display:none}.nova-sec.active{display:block;animation:nFade .3s ease forwards}.nova-card{padding:14px 16px;margin-bottom:14px;border-radius:15px;background:var(--bg);box-shadow:5px 5px 10px var(--s1),-5px -5px 10px var(--s2);transition:transform .25s}.nova-card:hover{transform:translateY(-2px)}.nova-ctop{display:flex;justify-content:space-between;align-items:center;gap:10px}.nova-card h4{margin:0 0 3px;font-size:14.5px;font-weight:700}.nova-card p{margin:0;font-size:11.5px;color:var(--sub)}.nova-grid{display:flex;gap:10px}.nova-col{flex:1}.nova-col label{display:block;font-size:11px;font-weight:600;margin-bottom:5px;color:var(--sub)}.nova-sw{position:relative;display:inline-block;width:48px;height:26px;flex-shrink:0}.nova-sw input{opacity:0;width:0;height:0;margin:0}.nova-sl{position:absolute;cursor:pointer;inset:0;background:var(--bg);border-radius:26px;box-shadow:inset 3px 3px 6px var(--s1),inset -3px -3px 6px var(--s2);transition:.3s}.nova-sl:before{position:absolute;content:"";height:18px;width:18px;left:4px;bottom:4px;background:var(--sub);border-radius:50%;transition:.35s cubic-bezier(.68,-.55,.265,1.55)}input:checked+.nova-sl:before{transform:translateX(22px);background:var(--ac)}.nova-in,.nova-kbtn,.nova-select{width:100%;padding:8px 10px;border:none;border-radius:10px;background:var(--bg);box-shadow:inset 3px 3px 6px var(--s1),inset -3px -3px 6px var(--s2);color:var(--txt);font-size:12.5px;outline:none;box-sizing:border-box}.nova-kbtn{box-shadow:3px 3px 6px var(--s1),-3px -3px 6px var(--s2);cursor:pointer;font-weight:600;text-align:center;transition:background 0.2s, color 0.2s}.nova-kbtn:active{box-shadow:inset 2px 2px 4px var(--s1),inset -2px -2px 4px var(--s2)}.nova-kbtn.recording{background:var(--ac);color:var(--bg);box-shadow:inset 3px 3px 6px var(--s1),inset -3px -3px 6px var(--s2)}#nova-res{position:absolute;right:6px;bottom:6px;width:16px;height:16px;cursor:nwse-resize;border-right:3px solid var(--sub);border-bottom:3px solid var(--sub);border-bottom-right-radius:6px;opacity:.7;z-index:10}#nova-res:hover{opacity:1;border-color:var(--ac)}#nova-ovl{position:fixed;top:20px;right:20px;padding:10px 16px;border-radius:14px;box-shadow:6px 6px 12px var(--s1),-6px -6px 12px var(--s2);font-family:monospace;font-size:13px;font-weight:700;z-index:999998;display:none;align-items:center;gap:10px;cursor:grab;animation:nPop .3s ease forwards}#nova-ac-ovl{position:fixed;top:90px;right:20px;width:265px;padding:16px;border-radius:18px;box-shadow:7px 7px 14px var(--s1),-7px -7px 14px var(--s2);z-index:999999;display:none;animation:nPop .3s ease forwards}#nova-ai-ovl{position:fixed;bottom:20px;right:20px;width:320px;height:430px;border-radius:20px;box-shadow:8px 8px 16px var(--s1),-8px -8px 16px var(--s2);z-index:999999;display:none;flex-direction:column;padding:16px;animation:nPop .3s ease forwards}.ai-chat-area{flex:1;overflow-y:auto;margin-bottom:10px;padding-right:2px;display:flex;flex-direction:column;gap:8px}.ai-msg{max-width:85%;padding:8px 12px;border-radius:12px;font-size:12.5px;word-break:break-word;user-select:text}.ai-msg.user{align-self:flex-end;background:var(--ac);color:var(--bg)}.ai-msg.bot{align-self:flex-start;background:var(--s1);color:var(--txt);border:1px solid rgba(150,150,150,0.1)}.ai-msg.system{align-self:center;font-size:11px;color:var(--sub);background:transparent;text-align:center}.ai-controls{display:flex;flex-direction:column;gap:6px;margin-bottom:10px;flex-shrink:0}.ai-input-wrap{display:flex;gap:6px;flex-shrink:0}.ai-input-wrap input{flex:1}',
  });
  css.textContent +=
    '.nova-rng{width:100%;accent-color:var(--ac);margin:0;cursor:pointer}' +
    '.nova-ta{width:100%;padding:8px 10px;border:none;border-radius:10px;background:var(--bg);box-shadow:inset 3px 3px 6px var(--s1),inset -3px -3px 6px var(--s2);color:var(--txt);font-size:12px;font-family:monospace;outline:none;resize:vertical;box-sizing:border-box;user-select:text}' +
    '#nova-clk{position:fixed;top:70px;left:20px;padding:10px 16px;border-radius:14px;box-shadow:6px 6px 12px var(--s1),-6px -6px 12px var(--s2);font-family:monospace;font-size:15px;font-weight:700;z-index:999998;display:none;cursor:grab;animation:nPop .3s ease forwards}' +
    '#nova-note{position:fixed;bottom:20px;left:20px;width:260px;height:220px;border-radius:18px;box-shadow:7px 7px 14px var(--s1),-7px -7px 14px var(--s2);z-index:999999;display:none;flex-direction:column;padding:14px;animation:nPop .3s ease forwards}' +
    '#nova-note textarea{flex:1;resize:none;font-family:sans-serif}' +
    '#nova-xh{position:fixed;left:50%;top:50%;width:0;height:0;z-index:999990;display:none;pointer-events:none}' +
    '.nova-pop{position:fixed;width:250px;max-height:80vh;overflow-y:auto;padding:16px;border-radius:18px;box-shadow:7px 7px 14px var(--s1),-7px -7px 14px var(--s2);z-index:1000000;display:none;animation:nPop .3s ease forwards}' +
    '.nova-clr{width:100%;height:30px;border:none;border-radius:8px;background:transparent;padding:0;cursor:pointer}' +
    '.nova-chk{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:var(--sub);margin-bottom:10px;cursor:pointer}' +
    '.nova-chk input{accent-color:var(--ac);margin:0}.nova-hint{font-size:11px;color:var(--sub);margin:0 0 10px}' +
    '.nova-hdr,#nova-ovl,#nova-clk,#nova-res,.nova-fab,#nova-tgt{touch-action:none}.nova-sw{-webkit-touch-callout:none}' +
    '.nova-fab{position:fixed;width:48px;height:48px;border-radius:50%;box-shadow:5px 5px 10px var(--s1),-5px -5px 10px var(--s2);display:none;align-items:center;justify-content:center;font-size:11px;font-weight:800;z-index:999997;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.nova-fab.on{background:var(--ac);color:var(--bg)}' +
    '#nova-tgt{position:fixed;width:44px;height:44px;border-radius:50%;border:2px dashed #e53e3e;background:rgba(229,62,62,.15);z-index:999996;display:none;pointer-events:auto}' +
    '#nova-tgt:after{content:"";position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#e53e3e}' +
    '@media (pointer:coarse){#nova-res{width:30px;height:30px}.nova-in,.nova-ta,.nova-select{font-size:16px}.nova-cls,.nova-min{width:34px;height:34px}}' +
    '@media (max-width:640px){#novascriptin-hub{width:min(92vw,380px);height:62vh}#nova-ai-ovl{width:min(92vw,320px);height:min(60vh,430px)}#nova-ac-ovl{width:min(70vw,265px)}.nova-pop{width:min(86vw,260px)}}';
  // No text selection / touch callout anywhere in the UI except real input fields
  css.textContent +=
    '.nova-box *:not(input):not(textarea){-webkit-user-select:none !important;user-select:none !important;-webkit-touch-callout:none}' +
    '.nova-box input,.nova-box textarea,.nova-box select{-webkit-user-select:text !important;user-select:text !important;-webkit-touch-callout:default}';
  // AI chat messages: selectable, native context menu, copy button
  css.textContent +=
    '.nova-box .ai-msg{-webkit-user-select:text !important;user-select:text !important;-webkit-touch-callout:default;cursor:text}' +
    '.ai-msg.user,.ai-msg.bot{white-space:pre-wrap;flex-shrink:0}' +
    '.ai-msg.user::selection{background:var(--bg);color:var(--ac)}.ai-msg.bot::selection{background:var(--ac);color:var(--bg)}' +
    '.nova-box button.ai-copy{display:block;margin:6px 0 0 auto;padding:3px 10px;border:none;border-radius:8px;background:var(--bg);color:var(--ac);font-size:11px;font-weight:700;cursor:pointer;-webkit-user-select:none !important;user-select:none !important}';
  // The reply text lives in a child <span>, which the "no selection" rule above also hit
  css.textContent +=
    '.nova-box .ai-msg *:not(button){-webkit-user-select:text !important;user-select:text !important;-webkit-touch-callout:default;cursor:text}' +
    '#nova-ai-ovl{height:480px;max-height:85vh}.ai-chat-area{min-height:0}' +
    '.ai-bar{display:flex;gap:6px}.nova-box .ai-bar button{flex:1;width:auto;padding:5px 4px;font-size:11.5px}' +
    '.ai-hist{flex:1;min-height:0;overflow-y:auto;margin-bottom:10px;display:none;flex-direction:column;gap:6px;padding:2px}' +
    '.ai-hrow{display:flex;gap:4px;align-items:center;flex-shrink:0;padding:4px;border-radius:10px;border:1px solid rgba(150,150,150,.2)}.ai-hrow.on{border-color:var(--ac)}' +
    '.nova-box .ai-hrow button{border:none;background:transparent;color:var(--sub);font-size:11px;font-weight:700;cursor:pointer;padding:4px}' +
    '.nova-box .ai-hrow button.ai-hname{flex:1;min-width:0;text-align:left;color:var(--txt);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.ai-hrow input{flex:1;min-width:0}';
  shadow.appendChild(css);

  // Block right-click menu, text selection and dragging on all Nova UI
  ['contextmenu', 'selectstart', 'dragstart'].forEach(function (t) {
    shadow.addEventListener(t, function (e) {
      var node = e.target && e.target.nodeType === 3 ? e.target.parentNode : e.target;
      if (t !== 'dragstart' && node && node.closest && node.closest('.ai-msg')) return; // chat text: allow select + context menu
      var tag = e.target && e.target.tagName;
      if (t === 'selectstart' && (tag === 'INPUT' || tag === 'TEXTAREA')) return; // keep typing/selecting inside fields working
      e.preventDefault();
    });
  });

  var toast = el('div', { id: 'nova-toast', c: 'nova-box dark' });
  shadow.appendChild(toast);

  var ldr = el('div', { id: 'nova-ldr', c: 'nova-box dark' }, [
    el('div', { id: 'nova-spin' }),
    el('div', { style: 'font-weight:800;font-size:18px', t: 'Loading NovaScriptin...' }),
  ]);
  shadow.appendChild(ldr);

  var hdr = el('div', { c: 'nova-hdr' }, [
    el('span', { c: 'nova-ttl', t: 'NovaScriptin' }),
    el('div', { c: 'nova-hbtns' }, [
      el('button', { id: 'nova-min', c: 'nova-min', t: '-' }),
      el('button', { id: 'nova-cls', c: 'nova-cls', t: 'X' }),
    ]),
  ]);

  var tabs = el('div', { c: 'nova-tabs' }, [
    el('button', { c: 'nova-tbtn active', 'data-tab': 'scripts', t: 'Scripts' }),
    el('button', { c: 'nova-tbtn', 'data-tab': 'page', t: 'Page' }),
    el('button', { c: 'nova-tbtn', 'data-tab': 'settings', t: 'Settings' }),
  ]);

  // Click names, indexed by MouseEvent.button (0 = left, 1 = middle, 2 = right)
  var CLICK_NAMES = ['Left', 'Middle', 'Right'];
  var CLICK_BUTTONS = [1, 4, 2]; // MouseEvent.buttons bitmask for each button

  // Reactive state management tracking keys and assignments independently
  var st = {
    ac: 0,
    ms: 100,
    // AutoClicker key slots: each slot = one key + one click type. A click type can only be used by one slot.
    acSlots: [
      { key: 'Backquote', btn: 0 },
      { key: '', btn: 2 },
      { key: '', btn: 1 }
    ],
    acBtn: 0,              // click type the AutoClicker is currently using (0 left, 1 middle, 2 right)
    acHideKey: 'Digit3',   // Toggle visibility on AutoClicker macro options screen
    hubKey: 'Digit1',      // Toggle framework main control dashboard visibility
    aiKey: 'Digit2',       // Interactive dynamic panel chatbot assistant toggle keybind
    fb: false,             // Show floating buttons on computer (like mobile)
    tp: false,             // Tab close protection ("Leave site?" prompt) - off by default
    currentRecording: null, // Tracks which functional element is binding a key
    id: 0,
    x: 0,
    y: 0,
    st: 0,
    rid: 0,
    pid: 0,
    hid: 0,
    tid: 0,
    sid: 0,
    cid: 0,
    groqKey: '',
  };

  // ----- Saved settings (localStorage of the site Nova runs on) -----
  var SETKEY = 'novascriptin:settings';
  var KEY_NAMES = ['acHideKey', 'hubKey', 'aiKey'];
  var XS_K = ['color', 'style', 'size', 'thick', 'gap', 'op', 'outline'];
  var CC_K = ['style', 'color', 'size', 'op', 'smooth', 'press', 'hide', 'emoji'];
  var TS_K = ['text', 'speed', 'rate', 'notice', 'fix', 'enter'];
  var savedSet = (function () {
    try { return JSON.parse(window.localStorage.getItem(SETKEY)) || {}; } catch (e) { return {}; }
  })();
  var mergeSaved = function (target, src, keys) {
    if (!src || typeof src !== 'object') return;
    keys.forEach(function (k) { if (typeof src[k] === typeof target[k]) target[k] = src[k]; });
  };
  var pickKeys = function (src, keys) {
    var o = {};
    keys.forEach(function (k) { o[k] = src[k]; });
    return o;
  };
  if (savedSet.keys) KEY_NAMES.forEach(function (k) { if (typeof savedSet.keys[k] === 'string') st[k] = savedSet.keys[k]; });
  // Restore AutoClicker slots (or migrate the old single AutoClicker key into slot 1)
  (function () {
    var ok = false;
    if (Array.isArray(savedSet.acSlots) && savedSet.acSlots.length === 3) {
      var tmp = [], seen = {};
      ok = savedSet.acSlots.every(function (s) {
        if (!s || typeof s.key !== 'string' || (s.btn !== 0 && s.btn !== 1 && s.btn !== 2) || seen[s.btn]) return false;
        seen[s.btn] = 1;
        tmp.push({ key: s.key, btn: s.btn });
        return true;
      });
      if (ok) st.acSlots = tmp;
    }
    if (!ok && savedSet.keys && typeof savedSet.keys.acKey === 'string') st.acSlots[0].key = savedSet.keys.acKey;
  })();
  st.fb = savedSet.fb === true;
  st.tp = savedSet.tp === true;
  var saveT = 0;
  var saveNow = function () {
    clearTimeout(saveT);
    try {
      window.localStorage.setItem(SETKEY, JSON.stringify({
        keys: pickKeys(st, KEY_NAMES),
        acSlots: st.acSlots.map(function (s) { return { key: s.key, btn: s.btn }; }),
        fb: !!st.fb,
        tp: !!st.tp,
        dark: !!$('tg-dark').checked,
        tb: !!$('tg-tb').checked,
        xs: pickKeys(xs, XS_K),
        cc: pickKeys(cc, CC_K),
        ts: pickKeys(ts, TS_K),
        tog: {
          st: !!$('tg-st').checked,
          clk: !!$('tg-clk').checked,
          note: !!$('tg-note').checked,
          cur: !!$('tg-cur').checked,
          mac: !!$('tg-mac').checked
        },
        noteText: noteTa.value
      }));
    } catch (e) {}
  };
  var saveSettings = function () {
    clearTimeout(saveT);
    saveT = setTimeout(saveNow, 300);
  };

  // Readable names for stored key codes / mouse buttons
  var bindLabel = function (b) {
    if (!b) return 'DISABLED';
    var m = { ShiftLeft: 'LShift', ShiftRight: 'RShift', ControlLeft: 'LCtrl', ControlRight: 'RCtrl', AltLeft: 'LAlt', AltRight: 'RAlt', MetaLeft: 'LMeta', MetaRight: 'RMeta', Backquote: '`', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Mouse1: 'Mouse Middle', Mouse2: 'Mouse Right', Mouse3: 'Mouse Back', Mouse4: 'Mouse Forward' };
    if (m[b]) return m[b];
    var k = /^Key([A-Z])$/.exec(b) || /^Digit(\d)$/.exec(b);
    if (k) return k[1];
    var n = /^Numpad(.+)$/.exec(b);
    if (n) return 'Num ' + n[1];
    return b;
  };

  // Keybind buttons (shown in each script's settings popup)
  var btnAcHideKey = el('button', { c: 'nova-kbtn', t: bindLabel(st.acHideKey) });
  var btnHubKey = el('button', { c: 'nova-kbtn', t: bindLabel(st.hubKey) });
  var btnAiKey = el('button', { c: 'nova-kbtn', t: bindLabel(st.aiKey) });

  // AutoClicker key slots: [click type dropdown] + [keybind button]
  var mkClickSelect = function () {
    return el('select', { c: 'nova-select' }, [
      el('option', { value: '0', t: 'Left click' }),
      el('option', { value: '2', t: 'Right click' }),
      el('option', { value: '1', t: 'Middle click' }),
    ]);
  };
  var acSlotUi = [0, 1, 2].map(function (i) {
    var sel = mkClickSelect();
    sel.value = String(st.acSlots[i].btn);
    var btn = el('button', { c: 'nova-kbtn', t: bindLabel(st.acSlots[i].key) });
    return { sel: sel, btn: btn };
  });

  // Hub keybind has its own card in Settings (separate from the transparent buttons switch)
  var hubKeyCard = el('div', { c: 'nova-card' }, [
    el('div', { c: 'nova-ctop' }, [
      el('div', 0, [
        el('h4', { t: 'Hub Keybind' }),
        el('p', { t: 'Show / hide the hub window. Click the button, then press a key or mouse button. Click it again to disable. If off, a small "hub" button appears so you can still open it.' })
      ])
    ]),
    el('div', { c: 'nova-extra', style: 'margin-top:10px;' }, [btnHubKey])
  ]);

  var sTab = el('div', { id: 'tab-scripts', c: 'nova-sec active' }, [
    card('AutoClicker', 'Toggle overlay dashboard panel', 'tg-ac', 'ac-lbl'),
    card('Macros', 'Record & replay mouse, keyboard, text selection, Ctrl+A/C/X/V | Keybind per macro (gear in panel)', 'tg-mac'),
    card('Stats Overlay', 'Draggable FPS & Google Ping | Saved on this site', 'tg-st'),
    card('Groq Chatbot', 'AI Companion Overlay Panel', 'tg-ai'),
    card('Auto Scroller', 'Scrolls the page down for you (speed below)', 'tg-scroll', '', [
      el('input', { type: 'range', id: 'rg-scroll', c: 'nova-rng', min: '1', max: '30', value: '3' }),
    ]),
    card('Clock', 'Draggable live clock overlay | Saved on this site', 'tg-clk'),
    card('Scratchpad', 'Draggable notepad overlay | Saved on this site', 'tg-note'),
    card('Crosshair', 'Screen-center crosshair | Right-click switch for settings', 'tg-xh'),
    card('Fake Typer', 'Types text with human mistakes', 'tg-ty'),
    card('Custom Cursor', 'Replace your mouse cursor (computer only) | Right-click switch for settings | Saved on this site', 'tg-cur'),
    card('Timer', 'Countdown that beeps when done | Saved on this site', 'tg-tmr', 'tmr-lbl'),
    card('Screen Time', 'Tracks time spent on this site | Saved on this site', 'tg-scr', 'scr-lbl', [
      el('button', { id: 'btn-scrreset', c: 'nova-kbtn', t: 'Reset screen time' }),
    ]),
  ]);

  var pTab = el('div', { id: 'tab-page', c: 'nova-sec' }, [
    card('Edit Page', 'Click text on site to edit', 'tg-edit'),
    card('Smart Dark Mode', 'Only recolors elements that actually have a background', 'tg-fdark'),
    card('Reverse Contrast', 'Invert page colors', 'tg-inv'),
    card('Ad Blocker', 'Hides ads, blocks ad requests, skips YouTube ads', 'tg-ab', 'ab-lbl'),
    card('Block Popups', 'Stops pages opening new windows/tabs', 'tg-pop'),
    card('Unlock Copy & Right-Click', 'Re-enables selecting, copying, pasting, context menu', 'tg-unl'),
    card('Show Passwords', 'Reveal password fields as plain text', 'tg-pw'),
    card('Remove Elements', 'Tap/click anything to delete it (page is locked while on, scrolling still works)', 'tg-rm', '', [
      el('button', { id: 'btn-rmundo', c: 'nova-kbtn', t: 'Undo last remove' }),
    ]),
    card('Highlight Links', 'Outline every link on the page', 'tg-hl'),
    card('Page Zoom', 'Zoom the page content (slider below)', 'tg-zoom', '', [
      el('input', { type: 'range', id: 'rg-zoom', c: 'nova-rng', min: '50', max: '200', value: '100' }),
    ]),
    card('Custom CSS', 'Inject your own CSS into the page', 'tg-css', '', [
      el('textarea', { id: 'ta-css', c: 'nova-ta', rows: 4, placeholder: 'body { font-family: monospace; }' }),
    ]),
  ]);

  var stTab = el('div', { id: 'tab-settings', c: 'nova-sec' }, [
    card('Dark Mode', 'Switch neumorphic theme', 'tg-dark'),
    card('Transparent Buttons', 'Floating buttons are see-through (on) or solid (off)', 'tg-tb'),
    card('Show Floating Buttons', 'Show HUB / CLICK / PANEL / AI buttons on screen like mobile (computer only)', 'tg-fb'),
    card('Fullscreen Key Lock', 'Goes fullscreen so your bound keys (even Ctrl+W) go to Nova instead of the browser. Hold Esc 2s to exit. Chrome/Edge only', 'tg-kl'),
    card('Tab Close Protection', 'Shows a "Leave site?" prompt if the tab is about to close right after a bound Ctrl/Alt/Meta key (like Ctrl+W) | Saved on this site', 'tg-tp'),
    hubKeyCard,
  ]);

  var bodyWrap = el('div', { c: 'nova-body' }, [sTab, pTab, stTab]);
  var res = el('div', { id: 'nova-res' });
  var hub = el(
    'div',
    { id: 'novascriptin-hub', c: 'nova-box dark' },
    [hdr, el('div', { c: 'nova-main' }, [tabs, bodyWrap]), res]
  );
  shadow.appendChild(hub);

  // AutoClicker Panel Setup
  var acStatE = el('span', {
      id: 'ac-stat',
      style: 'font-size:11px;color:#e53e3e;font-weight:800',
      t: 'OFF',
    }),
    acMin = el('button', { c: 'nova-min', t: '-' }),
    acHdr = el('div', { c: 'nova-hdr' }, [
      el('span', { c: 'nova-ttl', style: 'font-size:14.5px', t: 'AutoClicker' }),
      el('div', { c: 'nova-hbtns' }, [acStatE, acMin]),
    ]);

  var acBtnSel = mkClickSelect();
  acBtnSel.value = String(st.acBtn);

  var acBody = el('div', { c: 'nova-grid' }, [
    el('div', { c: 'nova-col' }, [
      el('label', { t: 'Interval (ms)' }),
      el('input', { type: 'number', id: 'in-ms', c: 'nova-in', value: '100', min: '10' }),
    ]),
    el('div', { c: 'nova-col' }, [
      el('label', { t: 'Click' }),
      acBtnSel,
    ])
  ]);

  var acOvl = el('div', { id: 'nova-ac-ovl', c: 'nova-box dark' }, [
    acHdr,
    acBody,
    el('p', { style: 'margin:10px 0 0;font-size:11px;color:var(--sub)', t: "Note: doesn't work inside iframes from other sites." }),
  ]);
  shadow.appendChild(acOvl);

  // Performance Elements Setup
  var fpsE = el('span', { id: 'n-fps', t: 'FPS: --' }),
    pngE = el('span', { id: 'n-ping', t: 'Ping: -- ms' }),
    ovl = el('div', { id: 'nova-ovl', c: 'nova-box dark' }, [
      fpsE,
      el('span', { t: '|' }),
      pngE,
    ]);
  shadow.appendChild(ovl);

  // Chatbot Assistant Layout Setup
  var aiMin = el('button', { c: 'nova-min', t: '-' });
  var aiHdr = el('div', { c: 'nova-hdr' }, [
    el('span', { c: 'nova-ttl', style: 'font-size:14.5px', t: 'Groq Chatbot' }),
    el('div', { c: 'nova-hbtns' }, [aiMin])
  ]);
  var aiPageToggle = el('input', { type: 'checkbox', id: 'tg-ai-page' });
  var aiPageRow = el('div', { style: 'display:flex;justify-content:space-between;align-items:center;padding:2px 2px 4px;' }, [
    el('span', { style: 'font-size:12px;font-weight:700;color:var(--sub);', t: 'Read Page' }),
    el('label', { c: 'nova-sw' }, [
      aiPageToggle,
      
      el('span', { c: 'nova-sl' })
    ])
  ]);
  
  var aiModelSelect = el('select', { id: 'sel-ai-model', c: 'nova-select' }, [el('option', { value: 'loading', t: 'Fetching models...' })]);
  var aiChatArea = el('div', { c: 'ai-chat-area' });
  var aiInput = el('input', { type: 'text', c: 'nova-in', placeholder: 'Ask AI...' });
  var aiSendBtn = el('button', { c: 'nova-kbtn', style: 'width:65px', t: 'Send' });
  var aiControls = el('div', { c: 'ai-controls' }, [aiPageRow, aiModelSelect]);
    var aiLimitVal = 12000;
  var aiLimitLbl = el('span', { style: 'font-size:11px;color:var(--sub);', t: 'Max chars: 12000' });
  var aiLimitRng = el('input', {
    type: 'range',
    c: 'nova-rng',
    min: '2000',
    max: '30000',
    step: '1000',
    value: '12000'
  });
  aiLimitRng.oninput = function () {
    aiLimitVal = parseInt(aiLimitRng.value, 10);
    aiLimitLbl.textContent = 'Max chars: ' + aiLimitVal;
  };
  var aiLimitRow = el('div', { style: 'display:none;flex-direction:column;gap:4px;padding:2px;' }, [aiLimitLbl, aiLimitRng]);

  // Show the truncation slider only when "Read Page" is turned on
  aiPageToggle.onchange = function () {
    aiLimitRow.style.display = aiPageToggle.checked ? 'flex' : 'none';
    if (!aiPageToggle.checked) aiSpotToggle.checked = false;
  };

  var aiSpotToggle = el('input', { type: 'checkbox', id: 'tg-ai-spot' });
  var aiSpotRow = el('div', { style: 'display:flex;justify-content:space-between;align-items:center;padding:0 2px;' }, [
    el('span', { style: 'font-size:11px;font-weight:600;color:var(--sub);', t: 'Read at Spot (on screen only)' }),
    el('label', { c: 'nova-sw', style: 'zoom:.75' }, [aiSpotToggle, el('span', { c: 'nova-sl' })])
  ]);
  // Read at Spot needs Read Page, so keep the two in step
  aiSpotToggle.onchange = function () {
    if (aiSpotToggle.checked && !aiPageToggle.checked) {
      aiPageToggle.checked = true;
      aiPageToggle.onchange();
    }
  };

  var aiNewBtn = el('button', { c: 'nova-kbtn', t: 'New chat' });
  var aiRestartBtn = el('button', { c: 'nova-kbtn', t: 'Restart' });
  var aiHistBtn = el('button', { c: 'nova-kbtn', t: 'History' });
  var aiBar = el('div', { c: 'ai-bar' }, [aiNewBtn, aiRestartBtn, aiHistBtn]);
  var aiHist = el('div', { c: 'ai-hist' });

  var aiControls = el('div', { c: 'ai-controls' }, [aiBar, aiPageRow, aiSpotRow, aiLimitRow, aiModelSelect]);

  var aiInputWrap = el('div', { c: 'ai-input-wrap' }, [aiInput, aiSendBtn]);
  var aiOvl = el('div', { id: 'nova-ai-ovl', c: 'nova-box dark' }, [aiHdr, aiControls, aiChatArea, aiHist, aiInputWrap]);
  shadow.appendChild(aiOvl);

  // Clock / Scratchpad / Crosshair overlays
  var clk = el('div', { id: 'nova-clk', c: 'nova-box dark', t: '--:--:--' });
  shadow.appendChild(clk);

  var noteHdr = el('div', { c: 'nova-hdr' }, [el('span', { c: 'nova-ttl', style: 'font-size:14.5px', t: 'Scratchpad' })]);
  var noteTa = el('textarea', { c: 'nova-ta', placeholder: 'Type notes here...' });
  var noteOvl = el('div', { id: 'nova-note', c: 'nova-box dark' }, [noteHdr, noteTa]);
  shadow.appendChild(noteOvl);

  var xh = el('div', { id: 'nova-xh' });
  shadow.appendChild(xh);

  // Query helper inside Shadow DOM
  var $ = function (id) {
    return shadow.getElementById(id);
  };

  $('tg-dark').checked = true;
  $('tg-tb').checked = true;
  if (savedSet.tb === false) $('tg-tb').checked = false;

  setTimeout(function () {
    ldr.style.opacity = '0';
    hub.style.display = 'flex';
    hub.style.left = Math.max(10, (window.innerWidth - hub.offsetWidth) / 2) + 'px';
    hub.style.top = Math.max(10, (window.innerHeight - hub.offsetHeight) / 2) + 'px';
    setTimeout(function () {
      ldr.remove();
    }, 400);
  }, 750);

  // Every permanent document/window listener goes through gOn so destroying the UI can remove them all
  var destroyed = 0;
  var globalL = [];
  var early = {}; // Nova's window-capture key/mouse handlers, also attached inside iframes (see hookFrames)
  var EARLY_RE = /^(keydown|keyup|keypress|mousedown|mouseup|pointerdown|pointerup|auxclick|contextmenu)$/;
  var gOn = function (t, type, fn, o) {
    t.addEventListener(type, fn, o);
    globalL.push([t, type, fn, o]);
    if (t === window && (o === true || (o && o.capture)) && EARLY_RE.test(type)) (early[type] = early[type] || []).push(fn);
  };

  var isTouch = !!(window.matchMedia && window.matchMedia('(pointer:coarse)').matches);
  var tgt = null, acFab = null, syncFabs = null, syncHubGhost = null;

  gOn(document, 'mousemove', function (e) {
    if (!e.isTrusted) return; // ignore macro-generated mouse moves
    st.x = e.clientX;
    st.y = e.clientY;
    if (e.target !== host) { st.px = e.clientX; st.py = e.clientY; }
  });

  var showToast = function (msg) {
    clearTimeout(st.tid);
    toast.textContent = msg;
    toast.style.pointerEvents = 'none';
    toast.style.opacity = '1';
    st.tid = setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.pointerEvents = 'none';
    }, 3000);
  };
  // Compare the entire running script text against the GitHub file without changing line 1
  (function (mainFn) {
    var UPDATE_URL = 'https://starlightgg.github.io/NovaScriptin-Hub/scripts/main.js';
    var CHECK_UPDATES = true; // off: this edited copy would always differ from the GitHub file
    if (!CHECK_UPDATES) return;
    
    // Reconstruct the exact full text of the outer wrapper function
    var currentCode = '(' + mainFn.toString() + ')();';

    fetch(UPDATE_URL, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('Network error');
        return res.text();
      })
      .then(function (remoteCode) {
        var cleanLocal = currentCode.replace(/\r\n/g, '\n').trim();
        var cleanRemote = remoteCode.replace(/\r\n/g, '\n').trim();

        if (cleanLocal !== cleanRemote) {
          clearTimeout(st.tid);
          toast.innerHTML = 'Please update NovaScriptin: <a href="' + UPDATE_URL + '" target="_blank" style="color:var(--ac);text-decoration:underline;">' + UPDATE_URL + '</a>';
          toast.style.pointerEvents = 'auto';
          toast.style.opacity = '1';

          st.tid = setTimeout(function () {
            toast.style.opacity = '0';
            toast.style.pointerEvents = 'none';
          }, 10000);
        }
      })
      .catch(function () {});
  })(arguments.callee);

  // Message shown when a window is hidden with its "-" button
  var hideNote = function (fabLabel, key) {
    if (isTouch || st.fb) showToast('Tap the ' + fabLabel + ' button to reopen');
    else if (key) showToast('Press ' + bindLabel(key) + ' to unhide');
    else showToast('Switch the script off and on again to reopen');
  };

  var rz = 0, rx = 0, ry = 0, rw = 0, rh = 0;
  res.onpointerdown = function (e) {
    e.preventDefault();
    e.stopPropagation();
    rz = 1;
    rx = e.clientX;
    ry = e.clientY;
    rw = hub.offsetWidth;
    rh = hub.offsetHeight;
    hub.style.transition = 'none';
  };
  gOn(document, 'pointermove', function (e) {
    if (rz) {
      var hl = parseFloat(hub.style.left) || 0, ht = parseFloat(hub.style.top) || 0;
      hub.style.width = Math.max(340, Math.min(window.innerWidth - hl, rw + (e.clientX - rx))) + 'px';
      hub.style.height = Math.max(260, Math.min(window.innerHeight - ht, rh + (e.clientY - ry))) + 'px';
    }
  });
  gOn(document, 'pointerup', function () {
    if (rz) {
      rz = 0;
      hub.style.transition = '';
    }
  });

  var dragBoxes = [];
  var clampBox = function (box) {
    if (!box.style.left || box.offsetWidth === 0) return;
    var l = parseFloat(box.style.left) || 0, t = parseFloat(box.style.top) || 0;
    box.style.left = Math.max(0, Math.min(window.innerWidth - box.offsetWidth, l)) + 'px';
    box.style.top = Math.max(0, Math.min(window.innerHeight - box.offsetHeight, t)) + 'px';
  };
  var onResize = function () { dragBoxes.forEach(clampBox); };
  gOn(window, 'resize', onResize);

  var drag = function (box, h) {
    var d = 0, ox = 0, oy = 0;
    dragBoxes.push(box);
    h.onpointerdown = function (e) {
      if (e.target.closest('button,input,select,textarea,#nova-res,.ai-chat-area')) return;
      d = 1;
      var r = box.getBoundingClientRect();
      box.style.transition = 'none';
      box.style.right = 'auto';
      box.style.bottom = 'auto';
      box.style.left = r.left + 'px';
      box.style.top = r.top + 'px';
      ox = e.clientX - r.left;
      oy = e.clientY - r.top;
    };
    gOn(document, 'pointermove', function (e) {
      if (d) {
        // keep the whole box on screen
        box.style.left = Math.max(0, Math.min(window.innerWidth - box.offsetWidth, e.clientX - ox)) + 'px';
        box.style.top = Math.max(0, Math.min(window.innerHeight - box.offsetHeight, e.clientY - oy)) + 'px';
      }
    });
    gOn(document, 'pointerup', function () {
      if (d) {
        d = 0;
        box.style.transition = '';
      }
    });
  };
  drag(hub, hdr);
  drag(ovl, ovl);
  drag(acOvl, acHdr);
  drag(aiOvl, aiHdr);

  // Resize the AI window from its top-left or bottom-right corner (size is saved on this site)
  var AISIZEKEY = 'novascriptin:aisize';
  var aiSize = function (w, h) {
    aiOvl.style.maxHeight = 'none';
    aiOvl.style.width = w + 'px';
    aiOvl.style.height = h + 'px';
  };
  try {
    var sz = JSON.parse(window.localStorage.getItem(AISIZEKEY));
    if (sz.w && sz.h) aiSize(Math.min(sz.w, window.innerWidth), Math.min(sz.h, window.innerHeight));
  } catch (e) {}
  ['tl', 'br'].forEach(function (corner) {
    var tl = corner === 'tl';
    var grip = el('div', {
      style: 'position:absolute;width:' + (isTouch ? 28 : 16) + 'px;height:' + (isTouch ? 28 : 16) + 'px;touch-action:none;opacity:.7;z-index:10;' +
        (tl
          ? 'left:5px;top:5px;cursor:nwse-resize;border-left:3px solid var(--sub);border-top:3px solid var(--sub);border-top-left-radius:8px'
          : 'right:5px;bottom:5px;cursor:nwse-resize;border-right:3px solid var(--sub);border-bottom:3px solid var(--sub);border-bottom-right-radius:8px')
    });
    var start = null;
    grip.onpointerdown = function (e) {
      e.preventDefault();
      e.stopPropagation();
      var r = aiOvl.getBoundingClientRect();
      start = { x: e.clientX, y: e.clientY, r: r };
      // pin by left/top so the opposite corner stays put
      aiOvl.style.right = 'auto';
      aiOvl.style.bottom = 'auto';
      aiOvl.style.left = r.left + 'px';
      aiOvl.style.top = r.top + 'px';
      try { grip.setPointerCapture(e.pointerId); } catch (x) {}
    };
    grip.onpointermove = function (e) {
      if (!start) return;
      var r = start.r, dir = tl ? -1 : 1;
      var maxW = tl ? r.right : window.innerWidth - r.left;
      var maxH = tl ? r.bottom : window.innerHeight - r.top;
      var w = Math.min(maxW, Math.max(260, r.width + dir * (e.clientX - start.x)));
      var h = Math.min(maxH, Math.max(320, r.height + dir * (e.clientY - start.y)));
      aiSize(w, h);
      if (tl) {
        aiOvl.style.left = (r.right - w) + 'px';
        aiOvl.style.top = (r.bottom - h) + 'px';
      }
    };
    grip.onpointerup = grip.onpointercancel = function () {
      if (!start) return;
      start = null;
      try { window.localStorage.setItem(AISIZEKEY, JSON.stringify({ w: aiOvl.offsetWidth, h: aiOvl.offsetHeight })); } catch (e) {}
    };
    aiOvl.appendChild(grip);
  });
  drag(clk, clk);
  drag(noteOvl, noteHdr);

  hub.querySelectorAll('.nova-tbtn').forEach(function (b) {
    b.onclick = function () {
      hub.querySelectorAll('.nova-tbtn,.nova-sec').forEach(function (x) {
        x.classList.remove('active');
      });
      b.classList.add('active');
      $('tab-' + b.dataset.tab).classList.add('active');
    };
  });

  var tgAc = $('tg-ac'),
    inMs = $('in-ms'),
    lbl = $('ac-lbl');

  var upd = function () {
    var parts = st.acSlots.filter(function (s) { return s.key; }).map(function (s) {
      return CLICK_NAMES[s.btn] + ': ' + bindLabel(s.key);
    });
    lbl.textContent = 'Toggle overlay dashboard panel' + (isTouch ? ' | Drag the red target, tap CLICK' : ' | Keys: ' + (parts.length ? parts.join(', ') : 'NONE')) + ' | No iframe support';
    if (syncHubGhost) syncHubGhost();
  };
  upd();

  var stop = function () {
    clearInterval(st.id);
    st.id = 0;
  };

  var getDeepTargetData = function (x, y) {
    var currentDoc = document;
    var el = currentDoc.elementFromPoint(x, y);
    var targetWin = window;
    var cross = false;

    while (el && el.tagName === 'IFRAME') {
      var rect = el.getBoundingClientRect();
      var fsx = el.offsetWidth ? rect.width / el.offsetWidth : 1;
      var fsy = el.offsetHeight ? rect.height / el.offsetHeight : 1;
      var nx = (x - rect.left) / fsx - el.clientLeft;
      var ny = (y - rect.top) / fsy - el.clientTop;
      x = nx; // from here on x/y are relative to this iframe
      y = ny;

      var nextDoc = null, nextWin = null;
      try {
        nextDoc = el.contentDocument || el.contentWindow.document;
        nextWin = el.contentWindow;
      } catch (err) {
        nextDoc = null;
      }
      if (!nextDoc) { cross = true; break; } // other-site (or sandboxed) iframe: the browser hides its inside

      var innerEl = nextDoc.elementFromPoint(x, y);
      if (!innerEl || innerEl === el) break;

      el = innerEl;
      currentDoc = nextDoc;
      targetWin = nextWin;
    }
    return { element: el, doc: currentDoc, win: targetWin, cx: x, cy: y, frame: !!(el && el.tagName === 'IFRAME'), cross: cross };
  };

  // Other-site iframes can't be clicked into (browser security), so just say so
  var warnFrame = function () {
    var now = Date.now();
    if (now - (st.frameWarn || 0) < 6000) return;
    st.frameWarn = now;
    showToast("AutoClicker doesn't work inside iframes from other sites (browser limit).");
  };

  var start = function () {
    stop();
    st.id = setInterval(function () {
      var px = st.x, py = st.y;
      if (isTouch && tgt) {
        var tr = tgt.getBoundingClientRect();
        px = tr.left + tr.width / 2;
        py = tr.top + tr.height / 2;
        tgt.style.pointerEvents = 'none'; // so elementFromPoint sees the page under it
      }
      var rootEl = document.elementFromPoint(px, py);
      var blocked = rootEl === host || (rootEl && host.contains(rootEl));
      var data = blocked ? null : getDeepTargetData(px, py);
      if (isTouch && tgt) tgt.style.pointerEvents = 'auto';
      if (blocked) return;

      if (data && data.cross) {
        warnFrame();
        return;
      }
      if (data && data.element) {
        var bt = st.acBtn; // 0 left, 1 middle, 2 right
        try {
          var evtProps = {
            bubbles: true,
            cancelable: true,
            view: data.win,
            clientX: data.cx,
            clientY: data.cy,
            button: bt,
            buttons: CLICK_BUTTONS[bt],
          };

          var mDown = new data.win.MouseEvent('mousedown', evtProps);
          var mUp = new data.win.MouseEvent('mouseup', evtProps);

          if (isTouch && data.win.PointerEvent) {
            data.element.dispatchEvent(new data.win.PointerEvent('pointerdown', evtProps));
            data.element.dispatchEvent(new data.win.PointerEvent('pointerup', evtProps));
          }
          data.element.dispatchEvent(mDown);
          data.element.dispatchEvent(mUp);

          if (bt === 0) {
            data.element.dispatchEvent(new data.win.MouseEvent('click', evtProps));
            if (typeof data.element.click === 'function') data.element.click();
          } else if (bt === 1) {
            data.element.dispatchEvent(new data.win.MouseEvent('auxclick', evtProps));
          } else {
            data.element.dispatchEvent(new data.win.MouseEvent('contextmenu', evtProps));
          }


        } catch (e) {
          if (st.acBtn === 0) data.element.click();
        }
      }
    }, st.ms);
  };

  var setAc = function (v) {
    if (destroyed && v) return;
    st.ac = v;
    acStatE.textContent = v ? 'ON (' + CLICK_NAMES[st.acBtn] + ')' : 'OFF';
    acStatE.style.color = v ? '#48bb78' : '#e53e3e';
    if (acFab) acFab.classList.toggle('on', !!v);
    if (v) start();
    else stop();
    if (typeof syncThrough === 'function') syncThrough();
  };

  tgAc.onchange = function (e) {
    acOvl.style.display = e.target.checked ? 'block' : 'none';
    if (!e.target.checked && st.ac) {
      setAc(0);
    }
  };
  inMs.onchange = function (e) {
    st.ms = Math.max(10, parseInt(e.target.value, 10) || 100);
    e.target.value = st.ms;
    if (st.ac) start();
  };
  // Click type dropdown inside the AutoClicker panel (also used by the CLICK button)
  acBtnSel.onchange = function () {
    st.acBtn = parseInt(acBtnSel.value, 10) || 0;
    if (st.ac) setAc(1);
  };

  $('nova-min').onclick = function () {
    hub.style.display = 'none';
    if (isTouch || st.fb) {
      showToast('Tap the HUB button to reopen');
    } else if (st.hubKey) {
      showToast('Press ' + bindLabel(st.hubKey) + ' to unhide display dashboard');
    } else {
      showToast('Click the hub button to reopen');
    }
  };
  acMin.onclick = function () {
    acOvl.style.display = 'none';
    hideNote('PANEL', st.acHideKey);
  };
  aiMin.onclick = function () {
    aiOvl.style.display = 'none';
    hideNote('AI', st.aiKey);
  };

  var appendAiMsg = function (text, type) {
    var m = el('div', { c: 'ai-msg ' + type, t: text });
    aiChatArea.appendChild(m);
    aiChatArea.scrollTop = aiChatArea.scrollHeight;
  };

  // Copy: Clipboard API -> execCommand -> select the text so it can be copied by hand
  var legacyCopy = function (text) {
    var ta = el('textarea', { value: text, readOnly: true, style: 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0' });
    var ok = false;
    shadow.appendChild(ta);
    try {
      ta.focus({ preventScroll: true });
      ta.select();
      ta.setSelectionRange(0, text.length);
      ok = document.execCommand('copy');
    } catch (e) {}
    ta.remove();
    return ok;
  };

  var selectMsg = function (node) {
    try {
      var range = document.createRange();
      range.selectNodeContents(node);
      var sel = shadow.getSelection ? shadow.getSelection() : window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) {}
  };
  // ───────────────────────── Markdown + LaTeX math (built in, no CDN, no innerHTML) ─────────────────────────
  css.textContent +=
    '.nova-box .ai-md{white-space:normal;line-height:1.45}.ai-md>*{margin:0 0 7px}.ai-md>:last-child{margin-bottom:0}' +
    '.ai-md ul,.ai-md ol{padding-left:18px}.ai-md h4{font-size:13.5px}.ai-md hr{border:none;border-top:1px solid var(--sub)}' +
    '.ai-md blockquote{border-left:3px solid var(--ac);padding-left:8px;color:var(--sub)}.ai-md a{color:var(--ac)}' +
    '.nova-box .ai-md code,.nova-box .ai-md pre{font-family:monospace;font-size:11.5px}' +
    '.ai-md code{background:rgba(127,127,127,.2);padding:1px 4px;border-radius:4px}' +
    '.ai-code{background:#11141a;color:#e2e8f0;border-radius:9px;overflow:hidden}' +
    '.ai-chead{display:flex;justify-content:space-between;align-items:center;padding:3px 5px 3px 9px;font-size:10.5px;color:#a0aec0;background:#1b1f27}' +
    '.nova-box .ai-chead button.ai-copy{margin:0}' +
    '.ai-code pre{margin:0;padding:9px;overflow-x:auto;white-space:pre}.ai-md pre code{background:none;padding:0}' +
    '.ai-scroll{overflow-x:auto;overflow-y:hidden}.ai-md table{border-collapse:collapse;font-size:11.5px}' +
    '.ai-md th,.ai-md td{border:1px solid rgba(127,127,127,.5);padding:3px 7px}' +
    '.nova-box math{font-family:math}.ai-mathblock{overflow-x:auto;overflow-y:hidden;padding:4px 0;text-align:center}';

  var MATH_SYM = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
    Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
    times: '×', cdot: '⋅', div: '÷', pm: '±', mp: '∓', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', to: '→', rightarrow: '→', leftarrow: '←', Rightarrow: '⇒', Leftarrow: '⇐', implies: '⟹', iff: '⟺', leftrightarrow: '↔', mapsto: '↦',
    in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆', supset: '⊃', cup: '∪', cap: '∩', emptyset: '∅', forall: '∀', exists: '∃', neg: '¬', land: '∧', lor: '∨',
    ldots: '…', dots: '…', cdots: '⋯', vdots: '⋮', circ: '∘', degree: '°', angle: '∠', perp: '⊥', parallel: '∥', mid: '∣', setminus: '∖',
    langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', lbrace: '{', rbrace: '}'
  };
  var MATH_BIG = { sum: '∑', prod: '∏', int: '∫', iint: '∬', oint: '∮', bigcup: '⋃', bigcap: '⋂' };
  var MATH_FN = /^(sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|sinh|cosh|tanh|log|ln|exp|lim|max|min|sup|inf|det|gcd|deg|dim|ker|mod)$/;
  var MATH_ACC = { hat: '^', bar: '¯', overline: '¯', vec: '→', dot: '˙', ddot: '¨', tilde: '~' };
  var MATH_ENV = { pmatrix: ['(', ')'], bmatrix: ['[', ']'], Bmatrix: ['{', '}'], vmatrix: ['|', '|'], cases: ['{', ''] };

  var mEl = function (tag, kids, text) {
    var n = document.createElementNS('http://www.w3.org/1998/Math/MathML', tag);
    if (text != null) n.textContent = text;
    (kids || []).forEach(function (k) { n.appendChild(k); });
    return n;
  };

  var texToMath = function (src, block) {
    var tk = src.match(/\\[a-zA-Z]+|\\[\s\S]|\d+(?:\.\d+)?|\s+|[\s\S]/g) || [];
    var p = 0, depth = 0;
    var space = function () { while (p < tk.length && /^\s+$/.test(tk[p])) p++; };
    var raw = function () { // literal {...} contents, for \text and environment names
      space();
      if (tk[p] !== '{') return tk[p++] || '';
      var d = 0, out = '';
      while (p < tk.length) {
        var t = tk[p++];
        if (t === '{') { if (d++) out += t; }
        else if (t === '}') { if (!--d) break; out += t; }
        else out += t;
      }
      return out;
    };
    var row = function (stop) {
      var out = [];
      for (;;) {
        space();
        if (p >= tk.length || stop(tk[p])) break;
        out.push(scripted());
      }
      return mEl('mrow', out);
    };
    var arg = function () { space(); return p < tk.length ? atom() : mEl('mrow'); };
    var fence = function (c) { return mEl('mo', null, c); };
    var delim = function () {
      space();
      var t = tk[p++] || '';
      if (t === '.') return '';
      if (t[0] === '\\') return t === '\\|' ? '‖' : MATH_SYM[t.slice(1)] || t.slice(1);
      return t;
    };
    var atom = function () {
      if (++depth > 60) throw new Error('too deep');
      var n = one();
      depth--;
      return n;
    };
    var one = function () {
      var t = tk[p++];
      if (t === '{') { var g = row(function (x) { return x === '}'; }); p++; return g; }
      if (/^\d/.test(t)) return mEl('mn', null, t);
      if (/^[a-zA-Z]$/.test(t)) return mEl('mi', null, t);
      if (t[0] !== '\\') return mEl('mo', null, t === '-' ? '−' : t);
      var c = t.slice(1);
      if (/^[dt]?frac$/.test(c)) { var a = arg(); return mEl('mfrac', [a, arg()]); }
      if (c === 'binom') {
        var top = arg(), f = mEl('mfrac', [top, arg()]);
        f.setAttribute('linethickness', '0');
        return mEl('mrow', [fence('('), f, fence(')')]);
      }
      if (c === 'sqrt') {
        space();
        if (tk[p] === '[') {
          p++;
          var idx = row(function (x) { return x === ']'; });
          p++;
          return mEl('mroot', [arg(), idx]);
        }
        return mEl('msqrt', [arg()]);
      }
      if (/^(text|textbf|textit|mathrm|operatorname)$/.test(c)) return mEl('mtext', null, raw());
      if (c === 'mathbb') {
        var l = raw();
        return mEl('mi', null, { R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', C: 'ℂ' }[l] || l);
      }
      if (/^(mathbf|boldsymbol|mathit|mathcal|boxed)$/.test(c)) {
        var s = arg();
        if (c === 'boxed') s.setAttribute('style', 'border:1px solid;padding:2px 5px');
        if (c === 'mathbf' || c === 'boldsymbol') s.setAttribute('style', 'font-weight:bold');
        return s;
      }
      if (MATH_ACC[c]) return mEl('mover', [arg(), mEl('mo', null, MATH_ACC[c])]);
      if (c === 'left') {
        var open = delim();
        var inner = row(function (x) { return x === '\\right'; });
        p++;
        return mEl('mrow', [fence(open), inner, fence(delim())]);
      }
      if (c === 'begin') {
        var env = raw(), rows = [], cells = [];
        if (env === 'array') raw();
        for (;;) {
          var cell = row(function (x) { return x === '&' || x === '\\\\' || x === '\\end'; });
          var sep = tk[p++];
          if (cell.childNodes.length || sep === '&') cells.push(mEl('mtd', [cell]));
          if (sep !== '&') {
            if (cells.length) rows.push(mEl('mtr', cells));
            cells = [];
          }
          if (sep === undefined || sep === '\\end') break;
        }
        raw();
        var br = MATH_ENV[env] || ['', ''];
        return mEl('mrow', [fence(br[0]), mEl('mtable', rows), fence(br[1])]);
      }
      if (MATH_BIG[c]) return mEl('mo', null, MATH_BIG[c]);
      if (MATH_FN.test(c)) return mEl('mi', null, c);
      if (MATH_SYM[c]) return mEl(/^[α-ωϵϕφΑ-Ω]$/.test(MATH_SYM[c]) ? 'mi' : 'mo', null, MATH_SYM[c]);
      if (/^(,|;|:| |quad|qquad)$/.test(c)) {
        var sp = mEl('mspace');
        sp.setAttribute('width', c === 'qquad' ? '2em' : c === 'quad' ? '1em' : '0.25em');
        return sp;
      }
      if (/^(!|displaystyle|limits|big|Big|bigg|Bigg|\\)$/.test(c)) return mEl('mrow');
      if (c.length === 1) return mEl('mo', null, c);
      return mEl('mtext', null, t); // unknown command: show it as typed
    };
    var scripted = function () {
      var big = /^\\(sum|prod|bigcup|bigcap|lim|max|min)$/.test(tk[p]);
      var base = atom(), sub = null, sup = null;
      for (;;) {
        space();
        if (tk[p] === '_') { p++; sub = arg(); }
        else if (tk[p] === '^') { p++; sup = arg(); }
        else if (tk[p] === "'") { p++; sup = mEl('mo', null, '′'); }
        else break;
      }
      var uo = big && block;
      if (sub && sup) return mEl(uo ? 'munderover' : 'msubsup', [base, sub, sup]);
      if (sub) return mEl(uo ? 'munder' : 'msub', [base, sub]);
      if (sup) return mEl(uo ? 'mover' : 'msup', [base, sup]);
      return base;
    };
    try {
      var m = mEl('math', [row(function () { return false; })]);
      if (block) m.setAttribute('display', 'block');
      return m;
    } catch (e) {
      return document.createTextNode(src);
    }
  };

  var INLINE_RE = /`([^`\n]+)`|\\\(([\s\S]+?)\\\)|\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\$([^\s$](?:[^$\n]*[^\s$])?)\$(?!\d)|\*\*([^\n]+?)\*\*|\*([^\s*](?:[^*\n]*[^\s*])?)\*|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/;

  var mdInline = function (parent, text) {
    var m;
    while ((m = INLINE_RE.exec(text))) {
      if (m.index) parent.appendChild(document.createTextNode(text.slice(0, m.index)));
      var node;
      if (m[1] != null) node = el('code', { t: m[1] });
      else if (m[2] != null || m[5] != null) node = texToMath(m[2] != null ? m[2] : m[5], false);
      else if (m[3] != null || m[4] != null) node = texToMath(m[3] != null ? m[3] : m[4], true);
      else if (m[8] != null) node = el('a', { t: m[8], href: m[9], target: '_blank', rel: 'noopener noreferrer' });
      else {
        node = el(m[6] != null ? 'strong' : 'em');
        mdInline(node, m[6] != null ? m[6] : m[7]);
      }
      parent.appendChild(node);
      text = text.slice(m.index + m[0].length);
    }
    if (text) parent.appendChild(document.createTextNode(text));
  };

  var codeBlock = function (lang, code) {
    var btn = el('button', { c: 'ai-copy', t: 'Copy' });
    var pre = el('pre', 0, [el('code', { t: code })]);
    var done = function (ok) {
      btn.textContent = ok ? 'Copied' : 'Select & copy';
      if (!ok) selectMsg(pre);
      setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
    };
    btn.onclick = function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () { done(true); }, function () { done(legacyCopy(code)); });
      } else done(legacyCopy(code));
    };
    return el('div', { c: 'ai-code' }, [el('div', { c: 'ai-chead' }, [el('span', { t: lang || 'code' }), btn]), pre]);
  };

  var renderMd = function (src) {
    var root = el('div', { c: 'ai-md' });
    var lines = String(src).replace(/\r\n?/g, '\n').split('\n');
    var i = 0, m;
    var LIST = /^\s*([-*+]|\d+[.)])\s+(.*)$/;
    var START = /^\s*(```|\$\$|\\\[|#{1,6}\s|>|[-*+]\s|\d+[.)]\s)/;
    var cellsOf = function (l) { return l.trim().replace(/^\||\|$/g, '').split('|'); };
    var add = function (tag, text) {
      var n = el(tag);
      mdInline(n, text);
      root.appendChild(n);
    };
    while (i < lines.length) {
      var line = lines[i];
      if (!line.trim()) { i++; continue; }

      if ((m = /^\s*```\s*([^\s`]*)/.exec(line))) {
        var code = [];
        for (i++; i < lines.length && !/^\s*```\s*$/.test(lines[i]); i++) code.push(lines[i]);
        i++;
        root.appendChild(codeBlock(m[1], code.join('\n')));
        continue;
      }
      if ((m = /^\s*(\$\$|\\\[)(.*)$/.exec(line))) {
        var end = m[1] === '$$' ? '$$' : '\\]';
        var buf = [], rest = m[2], j = i;
        while (rest.indexOf(end) < 0 && j + 1 < lines.length) { buf.push(rest); rest = lines[++j]; }
        var at = rest.indexOf(end);
        if (at > -1) {
          buf.push(rest.slice(0, at));
          root.appendChild(el('div', { c: 'ai-mathblock' }, [texToMath(buf.join('\n'), true)]));
          var after = rest.slice(at + end.length);
          if (after.trim()) add('p', after);
          i = j + 1;
          continue;
        }
      }
      if ((m = /^\s*#{1,6}\s+(.*)$/.exec(line))) { add('h4', m[1]); i++; continue; }
      if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { root.appendChild(el('hr')); i++; continue; }

      if (line.indexOf('|') > -1 && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(lines[i + 1] || '') && (lines[i + 1] || '').indexOf('|') > -1) {
        var table = el('table');
        var addRow = function (l, tag) {
          var tr = el('tr');
          cellsOf(l).forEach(function (c) { var td = el(tag); mdInline(td, c.trim()); tr.appendChild(td); });
          table.appendChild(tr);
        };
        addRow(line, 'th');
        for (i += 2; i < lines.length && lines[i].indexOf('|') > -1; i++) addRow(lines[i], 'td');
        root.appendChild(el('div', { c: 'ai-scroll' }, [table]));
        continue;
      }
      if ((m = LIST.exec(line))) {
        var ordered = /\d/.test(m[1]);
        var list = el(ordered ? 'ol' : 'ul');
        if (ordered) list.start = parseInt(m[1], 10);
        while (i < lines.length && (m = LIST.exec(lines[i])) && /\d/.test(m[1]) === ordered) {
          var li = el('li');
          mdInline(li, m[2]);
          list.appendChild(li);
          i++;
        }
        root.appendChild(list);
        continue;
      }
      if (/^\s*>/.test(line)) {
        var q = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) q.push(lines[i++].replace(/^\s*>\s?/, ''));
        add('blockquote', q.join(' '));
        continue;
      }
      var para = el('p');
      mdInline(para, line);
      for (i++; i < lines.length && lines[i].trim() && !START.test(lines[i]); i++) {
        para.appendChild(el('br'));
        mdInline(para, lines[i]);
      }
      root.appendChild(para);
    }
    return root;
  };

  var addCopyBtn = function (msg, text) {
    var body = renderMd(text);
    var btn = el('button', { c: 'ai-copy', t: 'Copy' });
    var timer = 0;
    var done = function (ok) {
      btn.textContent = ok ? 'Copied' : 'Select & copy';
      if (!ok) {
        selectMsg(body);
        showToast(isTouch ? 'Copy blocked. Long-press the selected text to copy.' : 'Copy blocked. Press Ctrl+C or right-click the selected text.');
      }
      clearTimeout(timer);
      timer = setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
    };
    btn.onclick = function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { done(true); },
          function () { done(legacyCopy(text)); }
        );
      } else {
        done(legacyCopy(text));
      }
    };
    msg.textContent = '';
    msg.appendChild(body);
    msg.appendChild(btn);
  };

  // ----- Chat history (localStorage of the site Nova runs on) -----
  var CHATKEY = 'novascriptin:chats';
  var newChat = function () {
    return { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: 'New chat', msgs: [] };
  };
  var chats = (function () {
    try {
      var v = JSON.parse(window.localStorage.getItem(CHATKEY));
      var list = v.list.filter(function (c) { return c && c.id && Array.isArray(c.msgs); });
      if (list.length) return { cur: v.cur, list: list };
    } catch (e) {}
    return { cur: '', list: [] };
  })();
  var curChat = function () {
    var c = chats.list.filter(function (x) { return x.id === chats.cur; })[0];
    if (!c) {
      c = chats.list[0];
      if (!c) { c = newChat(); chats.list.push(c); }
      chats.cur = c.id;
    }
    return c;
  };
  var saveChats = function () {
    try { window.localStorage.setItem(CHATKEY, JSON.stringify(chats)); }
    catch (e) { showToast("Couldn't save chats (storage full or blocked on this site)."); }
  };

  // "openai/gpt-oss-120b" -> "GPT OSS 120B" (the real id is still what gets sent to the API)
  var prettyName = function (id) {
    var words = { gpt: 'GPT', oss: 'OSS', allam: 'ALLaM', deepseek: 'DeepSeek' };
    return id.split('/').pop().split(/[-_]+/)
      .filter(function (w) { return w && !/^(versatile|instruct|it|\d{4})$/i.test(w); })
      .map(function (w) {
        if (words[w.toLowerCase()]) return words[w.toLowerCase()];
        if (/^\d+(\.\d+)?[bkm]$/i.test(w) || /^\d+x\d+b$/i.test(w)) return w.slice(0, -1) + w.slice(-1).toUpperCase();
        return w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(' ') || id;
  };

  // Greeting shown in an empty chat
  var updateHello = function () {
    var hello = aiChatArea.querySelector('.ai-hello');
    if (!hello) return;
    var opt = aiModelSelect.options[aiModelSelect.selectedIndex];
    var name = opt && opt.value !== 'loading' ? opt.textContent : 'Chatbot';
    hello.replaceChildren(
      el('div', { t: name, style: 'font-size:16px;font-weight:800;color:var(--ac);margin-bottom:3px' }),
      el('div', { t: 'New chat with ' + name })
    );
  };
  aiModelSelect.onchange = updateHello;

  var renderChat = function () {
    aiChatArea.replaceChildren();
    curChat().msgs.forEach(function (m) {
      appendAiMsg(m.t, m.r);
      if (m.r === 'bot') addCopyBtn(aiChatArea.lastChild, m.t);
    });
    if (!curChat().msgs.length) {
      aiChatArea.appendChild(el('div', { c: 'ai-msg system ai-hello', style: 'margin:auto 0;flex-shrink:0' }));
      updateHello();
    }
    aiChatArea.scrollTop = aiChatArea.scrollHeight;
  };

  var showHist = function (on) {
    aiHist.style.display = on ? 'flex' : 'none';
    aiChatArea.style.display = on ? 'none' : 'flex';
    aiHistBtn.textContent = on ? 'Back' : 'History';
    if (on) renderHist();
    else aiChatArea.scrollTop = aiChatArea.scrollHeight;
  };

  var renderHist = function () {
    aiHist.replaceChildren();
    chats.list.forEach(function (c) {
      var name = el('button', { c: 'ai-hname', t: c.name, title: c.name });
      var ren = el('button', { t: 'Rename' });
      var del = el('button', { t: 'Delete', style: 'color:#e53e3e' });
      var row = el('div', { c: 'ai-hrow' + (c.id === chats.cur ? ' on' : '') }, [name, ren, del]);
      name.onclick = function () {
        chats.cur = c.id;
        saveChats();
        renderChat();
        showHist(false);
      };
      ren.onclick = function () {
        var inp = el('input', { type: 'text', c: 'nova-in', value: c.name, maxLength: 60 });
        var done = 0;
        var finish = function (keep) {
          if (done) return;
          done = 1;
          if (keep && inp.value.trim()) { c.name = inp.value.trim(); saveChats(); }
          renderHist();
        };
        inp.onkeydown = function (e) {
          e.stopPropagation();
          if (e.key === 'Enter') finish(true);
          if (e.key === 'Escape') finish(false);
        };
        inp.onkeyup = function (e) { e.stopPropagation(); };
        inp.onblur = function () { finish(true); };
        row.replaceChild(inp, name);
        ren.style.display = 'none';
        del.style.display = 'none';
        inp.focus();
        inp.select();
      };
      del.onclick = function () {
        askConfirm('Delete chat?', '"' + c.name + '" will be gone for good.', 'Delete', function () {
          chats.list = chats.list.filter(function (x) { return x !== c; });
          curChat();
          saveChats();
          renderChat();
          renderHist();
        });
      };
      aiHist.appendChild(row);
    });
  };

  aiNewBtn.onclick = function () {
    if (curChat().msgs.length) {
      var c = newChat();
      chats.list.unshift(c);
      chats.cur = c.id;
      saveChats();
    }
    renderChat();
    showHist(false);
  };
  aiRestartBtn.onclick = function () {
    var restart = function () {
      var c = curChat();
      c.msgs = [];
      saveChats();
      renderChat();
      showHist(false);
    };
    if (!curChat().msgs.length) return restart();
    askConfirm('Restart chat?', 'This clears all messages in the current chat.', 'Restart', restart);
  };
  aiHistBtn.onclick = function () { showHist(aiHist.style.display !== 'flex'); };
  renderChat();

  // Sites that block selecting/copying can't cancel it inside chat messages
  ['selectstart', 'mousedown', 'copy'].forEach(function (t) {
    gOn(window, t, function (e) {
      if (t === 'mousedown' && e.button !== 0) return;
      var inMsg = e.composedPath().some(function (n) { return n.classList && n.classList.contains('ai-msg'); });
      if (inMsg && e.composedPath()[0].tagName !== 'BUTTON') e.stopImmediatePropagation();
    }, true);
  });

  // ----- Read at Spot: only the text currently visible in the window -----
  var getScreenText = function () {
    var vw = document.documentElement.clientWidth || window.innerWidth;
    var vh = window.innerHeight;
    var out = [], clips = new Map(), range = document.createRange();

    // Visible area for an element: the window, cut down by any scrolling / clipping parents
    var clipOf = function (e) {
      if (!e || e === document.body || e === document.documentElement) return { l: 0, t: 0, r: vw, b: vh };
      var c = clips.get(e);
      if (c) return c;
      c = clipOf(e.parentElement || (e.getRootNode && e.getRootNode().host));
      var cs = getComputedStyle(e);
      if (cs.display !== 'contents' && (cs.overflowX !== 'visible' || cs.overflowY !== 'visible')) {
        var r = e.getBoundingClientRect();
        c = { l: Math.max(c.l, r.left), t: Math.max(c.t, r.top), r: Math.min(c.r, r.right), b: Math.min(c.b, r.bottom) };
      }
      clips.set(e, c);
      return c;
    };
    var onScreen = function (r, c) {
      var x = r.left + r.width / 2, y = r.top + r.height / 2;
      return r.width > 0 && r.height > 0 && x >= c.l && x <= c.r && y >= c.t && y <= c.b;
    };

    var readText = function (node, parent) {
      var text = node.nodeValue;
      if (!parent || !text.trim()) return;
      var box = parent;
      while (box.parentElement && getComputedStyle(box).display === 'contents') box = box.parentElement;
      if (box.checkVisibility ? !box.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : getComputedStyle(box).visibility === 'hidden') return;
      var c = clipOf(parent);
      range.selectNodeContents(node);
      var rects = Array.prototype.slice.call(range.getClientRects());
      var seen = rects.filter(function (r) { return onScreen(r, c); }).length;
      if (!seen) return;
      if (seen === rects.length) { out.push(text); return; }
      // Partly scrolled off: keep only the words that are in view
      var re = /\S+/g, m, words = [];
      while ((m = re.exec(text))) {
        range.setStart(node, m.index);
        range.setEnd(node, m.index + m[0].length);
        if (onScreen(range.getBoundingClientRect(), c)) words.push(m[0]);
      }
      if (words.length) out.push(words.join(' '));
    };

    var walk = function (node, parent) {
      if (node.nodeType === 3) { readText(node, parent); return; }
      if (node.nodeType !== 1 || node === host || /^(SCRIPT|STYLE|NOSCRIPT|SVG|IFRAME|TEXTAREA|SELECT)$/i.test(node.tagName)) return;
      if (node.shadowRoot) Array.prototype.forEach.call(node.shadowRoot.childNodes, function (n) { walk(n, node); });
      Array.prototype.forEach.call(node.childNodes, function (n) { walk(n, node); });
    };
    if (document.body) walk(document.body, null);

    var clean = out.join(' ').replace(/\s+/g, ' ').trim();
    return clean.length <= aiLimitVal ? clean : clean.slice(0, aiLimitVal) + '... [TRUNCATED]';
  };

  var populateModelsDropdown = function (modelsList) {
    aiModelSelect.innerHTML = '';
    var textModels = [];

    if (modelsList && modelsList.length > 0) {
      modelsList.forEach(function (model) {
        if (model.id) {
          var id = model.id.toLowerCase();
          // Precise Text Filter: pruning out speech-to-text, text-to-speech, audio or image models
          if (id.indexOf('whisper') === -1 &&
              id.indexOf('audio') === -1 &&
              id.indexOf('vision') === -1 &&
              id.indexOf('orpheus') === -1 &&
              id.indexOf('guard') === -1) {
            textModels.push(model.id);
          }
        }
      });
    }

    if (textModels.length === 0) {
      textModels.push('llama-3.3-70b-versatile');
    }

    var used = {};
    textModels.forEach(function (modelId) {
      var name = prettyName(modelId);
      if (used[name]) name += ' (' + modelId + ')'; // keep two similar models apart
      used[name] = 1;
      aiModelSelect.appendChild(el('option', { value: modelId, t: name }));
    });
    updateHello();
  };

  var fetchGroqModelsList = function () {
    fetch('https://api.groq.com/openai/v1/models', {
      method: 'GET',
      headers: {
        'Authorization': 'Bearer ' + st.groqKey,
        'Content-Type': 'application/json'
      }
    })
    .then(function (res) { return res.json(); })
    .then(function (data) {
      if (data && data.data) {
        populateModelsDropdown(data.data);
      } else {
        populateModelsDropdown([]);
      }
    })
    .catch(function () {
      populateModelsDropdown([]);
    });
  };

  var fetchGroqToken = function () {
    appendAiMsg('Fetching token from NovaGG...', 'system');
    fetch('https://starlightgg.github.io/NovaGG.github.io/txt/token.txt', { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (raw) {
        // Split by newline, strip whitespace, and keep only valid-length lines
        var validLines = raw
          .split(/[\r\n]+/)
          .map(function (line) { return line.replace(/\s+/g, ''); })
          .filter(function (entry) { return entry.length > 10; });

        if (validLines.length === 0) {
          throw new Error('No valid token lines found');
        }

        // Pick a random line from the valid entries
        var randomIndex = Math.floor(Math.random() * validLines.length);
        var chosenLine = validLines[randomIndex];

        var decoded = atob(chosenLine);
        st.groqKey = 'gsk_' + decoded;
        appendAiMsg('Groq token successfully decoded! (Key ' + (randomIndex + 1) + ' of ' + validLines.length + ')', 'system');
        fetchGroqModelsList();
      })
      .catch(function () {
        appendAiMsg('Error downloading or decoding token via server requests.', 'system');
      });
  };


  $('tg-ai').onchange = function (e) {
    if (e.target.checked) {
      aiOvl.style.display = 'flex';
      if (!st.groqKey) {
        fetchGroqToken();
      }
    } else {
      aiOvl.style.display = 'none';
    }
  };

  var getPageText = function () {
    if (!document.body) return '';
    var clone = document.body.cloneNode(true);

    // Strip noisy or non-content elements before extracting text
    var noisy = clone.querySelectorAll('script, style, noscript, iframe, svg, nav, footer, aside, [aria-hidden="true"], #novascriptin-host');
    noisy.forEach(function (node) { node.remove(); });

    var clean = (clone.innerText || clone.textContent || '')
      .replace(/\s+/g, ' ')
      .trim();

    var MAX_CHARS = 12000; // Adjust this limit based on the Groq model's context size
    if (clean.length <= MAX_CHARS) return clean;

    // Truncate at the last space before MAX_CHARS so words aren't cut in half
    var cut = clean.slice(0, MAX_CHARS);
    var lastSpace = cut.lastIndexOf(' ');
    if (lastSpace > MAX_CHARS * 0.8) {
      cut = cut.slice(0, lastSpace);
    }
    return cut + '... [TRUNCATED]';
  };

  var handleAiSend = function () {
    var query = aiInput.value.trim();
    if (!query) return;
    aiInput.value = '';

    showHist(false);
    var hello = aiChatArea.querySelector('.ai-hello');
    if (hello) hello.remove();
    appendAiMsg(query, 'user');

    if (!st.groqKey) {
      appendAiMsg('API Token error. Retrying load assignment...', 'system');
      fetchGroqToken();
      return;
    }

    var chosenModel = aiModelSelect.value;
    if (chosenModel === 'loading') {
      chosenModel = 'llama-3.3-70b-versatile';
    }

    var finalPrompt = !aiPageToggle.checked
      ? query
      : aiSpotToggle.checked
        ? 'TEXT CURRENTLY ON SCREEN: (' + getScreenText() + ') QUESTION: (' + query + ')'
        : 'PAGE: (' + getPageText() + ') QUESTION: (' + query + ')';

    var chat = curChat();
    if (!chat.msgs.length && chat.name === 'New chat') chat.name = query.slice(0, 40);
    chat.msgs.push({ r: 'user', t: query });
    saveChats();

    appendAiMsg('Thinking...', 'bot');
    var trackingBotMsg = aiChatArea.lastChild;

    fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + st.groqKey
      },
      body: JSON.stringify({
        model: chosenModel,
        messages: [{ role: 'user', content: finalPrompt }],
        temperature: 0.7
      })
    })
    .then(function (res) { return res.json(); })
    .then(function (data) {
      if (data.choices && data.choices[0] && data.choices[0].message) {
        var reply = data.choices[0].message.content || '';
        addCopyBtn(trackingBotMsg, reply);
        // Skip saving if that chat was restarted or deleted while waiting
        if (chats.list.indexOf(chat) > -1 && chat.msgs.some(function (m) { return m.t === query; })) {
          chat.msgs.push({ r: 'bot', t: reply });
          saveChats();
          // You left and came back to this chat while it was thinking
          if (chats.cur === chat.id && !trackingBotMsg.isConnected) renderChat();
        }
      } else if (data.error && data.error.message) {
        trackingBotMsg.textContent = 'Groq Error: ' + data.error.message;
      } else {
        trackingBotMsg.textContent = 'Malformed response pattern. Try checking key constraints.';
      }
      aiChatArea.scrollTop = aiChatArea.scrollHeight;
    })
    .catch(function () {
      trackingBotMsg.textContent = 'Network execution failure while connecting to Groq client.';
    });
  };

  aiSendBtn.onclick = handleAiSend;
  aiInput.onkeydown = function (e) {
    if (e.key === 'Enter') {
      e.stopPropagation();
      handleAiSend();
    }
  };
    // ───────────────────────── Keybinds ─────────────────────────
  // Each entry: a button, a label, get/set for its key code, and what it does when pressed.
  // Pressing a keybind whose script is switched off silently does nothing.
    var KEYS = [
    {
      btn: btnAcHideKey, label: 'AutoClicker panel',
      get: function () { return st.acHideKey; }, set: function (c) { st.acHideKey = c; },
      active: function () { return tgAc.checked; },
      act: function () {
        acOvl.style.display = acOvl.style.display === 'none' ? 'block' : 'none';
      }
    },
    {
      btn: btnHubKey, label: 'Hub window',
      get: function () { return st.hubKey; }, set: function (c) { st.hubKey = c; },
      active: function () { return true; },
      act: function () { hub.style.display = hub.style.display === 'none' ? 'flex' : 'none'; }
    },
    {
      btn: btnAiKey, label: 'Chatbot panel',
      get: function () { return st.aiKey; }, set: function (c) { st.aiKey = c; },
      active: function () { return $('tg-ai').checked; },
      act: function () {
        aiOvl.style.display = aiOvl.style.display === 'none' ? 'flex' : 'none';
      }
    }
  ];
  acSlotUi.forEach(function (u, i) {
    KEYS.push({
      btn: u.btn, label: 'AutoClicker slot ' + (i + 1),
      get: function () { return st.acSlots[i].key; }, set: function (c) { st.acSlots[i].key = c; },
      active: function () { return tgAc.checked; },
      act: function () {
        var b = st.acSlots[i].btn;
        if (st.ac && st.acBtn === b) {
          setAc(0);
        } else {
          st.acBtn = b;
          acBtnSel.value = String(b);
          setAc(1);
        }
      }
    });

    // Click type dropdown: a click type can only belong to one slot
    u.sel.onchange = function () {
      var v = parseInt(u.sel.value, 10);
      for (var j = 0; j < st.acSlots.length; j++) {
        if (j !== i && st.acSlots[j].btn === v) {
          u.sel.value = String(st.acSlots[i].btn);
          showToast(CLICK_NAMES[v] + ' click is already assigned to another slot.');
          return;
        }
      }
      st.acSlots[i].btn = v;
      upd();
      saveSettings();
    };
  });

  // Helper handling active record updates on elements
  var setupKeybindButton = function (item) {
    var btn = item.btn;
    btn.onclick = function (e) {
      e.stopPropagation();
      if (st.currentRecording === btn) {
        // Click the recording slot again to clear and completely disable it
        item.set('');
        btn.textContent = 'DISABLED';
        btn.classList.remove('recording');
        st.currentRecording = null;
        showToast(item.label + ' keybind unassigned and completely disabled.');
        upd();
        klSync();
        saveSettings();
        return;
      }
      if (st.currentRecording) {
        st.currentRecording.classList.remove('recording');
        // put the old button's label back
        var old = KEYS.filter(function (k) { return k.btn === st.currentRecording; })[0];
        if (old) st.currentRecording.textContent = bindLabel(old.get());
      }
      st.currentRecording = btn;
      btn.classList.add('recording');
      btn.textContent = 'PRESS KEY / MOUSE';
      showToast('Press any key (LShift, RShift too) or a mouse button (middle, right, back, forward). Click the button again to disable.');
    };
  };
  KEYS.forEach(setupKeybindButton);

  // Called when a key / mouse button is pressed while a keybind button is waiting
  var setBinding = function (code) {
    var rec = st.currentRecording;
    var item = KEYS.filter(function (i) { return i.btn === rec; })[0];
    if (!item) return;
    for (var i = 0; i < KEYS.length; i++) {
      if (KEYS[i] !== item && KEYS[i].get() === code) {
        showToast('Key conflict! That button is currently bound elsewhere.');
        return;
      }
    }
    item.set(code);
    item.btn.textContent = bindLabel(code);
    rec.classList.remove('recording');
    st.currentRecording = null;
    upd();
    klSync();
    showToast('Successfully bound action to ' + bindLabel(code));
    saveSettings();
  };

  // Which ACTIVE keybind does this key code / mouse button belong to?
  var bindHit = function (code) {
    if (!code || st.macRec) return null; // no binds fire while a macro is being recorded
    for (var i = 0; i < KEYS.length; i++) {
      if (KEYS[i].get() === code && (!KEYS[i].active || KEYS[i].active())) {
        return KEYS[i];
      }
    }
    return null;
  };


  var fireBind = function (item) {
      if (!item) return;
      var isAC = item.label.indexOf('AutoClicker slot ') === 0;
      if (isAC && !tgAc.checked) return;
    
      item.act();
    
      if (isAC) {
        var index = parseInt(item.label.replace('AutoClicker slot ', ''), 10) - 1;
        var slot = st.acSlots[index];
        if (slot) {
          var mouseName = CLICK_NAMES[slot.btn] + ' Click';
          var stateTxt = st.ac ? 'ON' : 'OFF';
          showToast('AutoClicker ' + stateTxt + ' (' + bindLabel(item.get()) + ' — ' + mouseName + ')');
        }
      }
    };

  var typingInPage = function () {
    var a = document.activeElement;
    for (var i = 0; i < 6 && a && a.tagName === 'IFRAME'; i++) { // typing inside an iframe counts too
      try { a = a.contentDocument && a.contentDocument.activeElement; } catch (e) { break; }
    }
    return !!(a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable));
  };

  // Swallow an event completely so the page and its shortcuts never see it
  var stopEv = function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();
  };

  var inNovaField = function () {
    var a = shadow.activeElement;
    return !!(a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName));
  };

  // Ctrl/Alt/Meta + key is a browser/OS shortcut (Ctrl+W, Ctrl+T...). Browsers don't let pages block
  // those, so a bind is ignored while one is held (a bind ON Ctrl/Alt/Meta itself still works).
  var modHeld = function (e) {
    return (e.ctrlKey && !/^Control/.test(e.code)) ||
           (e.altKey && !/^Alt/.test(e.code)) ||
           (e.metaKey && !/^Meta/.test(e.code));
  };

  // True while a Ctrl / Alt / Meta that you bound is held down (Shift excluded so typing isn't broken)
  var boundModHeld = function (e) {
    // Fullscreen lock on: ANY Ctrl / Shift / Alt / Meta (bound or not) is disabled, only your binds still fire
    if (st.kl && (e.ctrlKey || e.altKey || e.shiftKey || e.metaKey)) return true;
    var b = function (a) { return bindHit(a + 'Left') || bindHit(a + 'Right'); };
    return !!((e.ctrlKey && b('Control')) || (e.altKey && b('Alt')) || (e.metaKey && b('Meta')));
  };

  // Capture-phase shield: protects textboxes AND executes Nova keybinds before the website sees anything
  ['keydown', 'keyup', 'keypress'].forEach(function (type) {
    gOn(window, type, function (e) {
      if (destroyed) return;


      // Arm the tab-close warning BEFORE a bound modifier can swallow this event
      if (type === 'keydown' && e.isTrusted && /^(Control|Alt|Meta)/.test(e.code)) {
        st.modDown = 1;
      }

      // 1. If typing in a Nova textbox/select/textarea, block the site completely
      if (inNovaField()) {
        if (type === 'keydown' && e.key === 'Enter' && !e.shiftKey && shadow.activeElement === aiInput) {
          e.preventDefault();
          e.stopImmediatePropagation();
          handleAiSend();
          return;
        }
        e.stopImmediatePropagation();
        return;
      }


      // 2. Keybind recording mode: capture the physical key/button and block the site
      if (st.currentRecording && /^(keydown|keyup|keypress)$/.test(type)) {
        if (e.isTrusted) {
          stopEv(e);
          if (type === 'keydown') setBinding(e.code);
        }
        return;
      }

      // 3. Active keybinds (runs on keydown/keyup/keypress before website listeners)
      if (e.isTrusted && /^(keydown|keyup|keypress)$/.test(type)) {
        if (boundModHeld(e)) {
          stopEv(e);
          if (type === 'keydown') {
            var hit = bindHit(e.code);
            if (hit && !e.repeat) fireBind(hit);
          }
          return;
        }

        if (!typingInPage() && document.body.contentEditable !== 'true') {
          if (modHeld(e) && !st.kl) {
            if (type === 'keydown' && bindHit(e.code)) st.guardUntil = Date.now() + 1500;
            return;
          }
          var which = bindHit(e.code);
          if (which) {
            stopEv(e);
            if (type === 'keydown' && !e.repeat) fireBind(which);
            return;
          }
        }
      }

      // 4. Block any other events originating directly on Nova's Shadow DOM host
      if (e.target === host) {
        e.stopImmediatePropagation();
      }
    }, true);
  });

  // Prevent websites from stealing focus while typing in Nova fields
  gOn(window, 'focusin', function (e) {
    if (destroyed) return;
    if (inNovaField() && e.target !== host && !host.contains(e.target)) {
      e.stopImmediatePropagation();
      var active = shadow.activeElement;
      if (active) setTimeout(function () { active.focus(); }, 0);
    }
  }, true);

  // Swallow an event completely so the page and its shortcuts never see it
  var stopEv = function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();
  };

  var inNovaField = function () {
    var a = shadow.activeElement;
    return !!(a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName));
  };

  // Ctrl/Alt/Meta + key is a browser/OS shortcut (Ctrl+W, Ctrl+T...). Browsers don't let pages block
  // those, so a bind is ignored while one is held (a bind ON Ctrl/Alt/Meta itself still works).
  var modHeld = function (e) {
    return (e.ctrlKey && !/^Control/.test(e.code)) ||
           (e.altKey && !/^Alt/.test(e.code)) ||
           (e.metaKey && !/^Meta/.test(e.code));
  };

  // True while a Ctrl / Alt / Meta that you bound is held down (Shift excluded so typing isn't broken)
  var boundModHeld = function (e) {
    // Fullscreen lock on: ANY Ctrl / Shift / Alt / Meta (bound or not) is disabled, only your binds still fire
    if (st.kl && (e.ctrlKey || e.altKey || e.shiftKey || e.metaKey)) return true;
    var b = function (a) { return bindHit(a + 'Left') || bindHit(a + 'Right'); };
    return !!((e.ctrlKey && b('Control')) || (e.altKey && b('Alt')) || (e.metaKey && b('Meta')));
  };

  // Window + capture phase = runs before the website's own key handlers
  gOn(window, 'keydown', function (e) {
    if (destroyed || !e.isTrusted) return; // ignore fake typer's synthetic key events

    // Arm the tab-close warning BEFORE a bound modifier can swallow this event.
    // This keeps Ctrl/Alt/Meta keybinds compatible with the beforeunload guard.
    if (/^(Control|Alt|Meta)/.test(e.code)) st.modDown = 1;

    if (st.currentRecording) { // waiting to bind: uses the physical key (so LShift / RShift are different)
      stopEv(e);
      setBinding(e.code);
      return;
    }
    if (inNovaField()) return;
    if (boundModHeld(e)) { // a bound Ctrl/Alt/Meta is down: cancel everything else the browser/site would do with this key
      stopEv(e);
      var hit = bindHit(e.code);
      if (hit && !e.repeat) fireBind(hit);
      return;
    }
    if (typingInPage() || document.body.contentEditable === 'true') return;
    if (modHeld(e) && !st.kl) { // Ctrl+W etc: browser shortcut, don't fire the bind (unless keyboard is locked)
      if (bindHit(e.code)) st.guardUntil = Date.now() + 1500; // arm the "are you sure?" tab-close guard
      return;
    }
    var which = bindHit(e.code);
    if (!which) return;
    stopEv(e);              // site / other shortcuts never get this key
    if (!e.repeat) fireBind(which);
  }, true);

  // Keyboard Lock (Chrome/Edge, only while JS-fullscreen): sends bound keys, even Ctrl+W, to the page instead of the browser
  var klSync = function () {
    try {
      if (!(navigator.keyboard && navigator.keyboard.lock)) { st.kl = 0; return; }
      var codes = KEYS.map(function (k) { return k.get(); }).filter(function (c) { return c && c.indexOf('Mouse') !== 0; });
      if (document.fullscreenElement) {
        navigator.keyboard.lock().then(function () {
          st.kl = 1;
          showToast('Fullscreen lock ON: Ctrl, Shift, Alt, Meta combos are disabled. Hold Esc 2s to exit.');
        }).catch(function () {
          st.kl = 0;
          showToast('Key lock failed in this browser/page.');
        });
      } else {
        navigator.keyboard.unlock();
        st.kl = 0;
      }
    } catch (e) { st.kl = 0; }
  };
  gOn(document, 'fullscreenchange', function () {
    var cb = $('tg-kl');
    if (cb) cb.checked = !!document.fullscreenElement;
    klSync();
  });
  $('tg-kl').onchange = function (e) {
    if (e.target.checked) {
      if (!(navigator.keyboard && navigator.keyboard.lock)) {
        e.target.checked = false;
        showToast('Keyboard Lock needs Chrome or Edge.');
        return;
      }
      document.documentElement.requestFullscreen().catch(function () {
        e.target.checked = false;
        showToast('Fullscreen was blocked by this page.');
      });
    } else if (document.fullscreenElement) {
      document.exitFullscreen();
    }
  };

  // Closest thing to blocking Ctrl+W when not locked: if the tab is about to close right after a bound key + Ctrl/Alt/Meta,
  // the browser shows a "Leave site?" box so you can hit Cancel and stay.
  // Chrome never delivers the Ctrl+W keydown to the page, so we arm the guard while Ctrl/Alt/Meta itself is held
  // (the modifier keydown does arrive). Needs at least one click/keypress on the page first (browser rule).
  // Only active when the "Tab Close Protection" toggle (Settings tab) is on. Off by default.
  gOn(window, 'keydown', function (e) {
    if (e.isTrusted && /^(Control|Alt|Meta)/.test(e.code)) st.modDown = 1;
  }, true);
  gOn(window, 'keyup', function (e) {
    if (/^(Control|Alt|Meta)/.test(e.code)) st.modDown = 0;
  }, true);
  gOn(window, 'blur', function () { st.modDown = 0; });
  gOn(window, 'beforeunload', function (e) {
    if (destroyed || !st.tp || !st.modDown || st.kl) return;
    var hasBind = KEYS.some(function (k) { var c = k.get(); return c && c.indexOf('Mouse') !== 0; });
    if (!hasBind) return;
    e.preventDefault();
    e.returnValue = '';
  });

  // Also swallow keyup / keypress of a bound key so the site can't react to those either
  ['keyup', 'keypress'].forEach(function (t) {
    gOn(window, t, function (e) {
      if (destroyed || !e.isTrusted) return;
      if (st.currentRecording) { stopEv(e); return; }
      if (inNovaField()) return;
      if (boundModHeld(e)) { stopEv(e); return; }
      if (typingInPage() || document.body.contentEditable === 'true') return;
      if (modHeld(e) && !st.kl) return;
      if (bindHit(e.code)) stopEv(e);
    }, true);
  });

  // Ctrl+wheel (zoom), Ctrl+click etc. are cancelled too while a bound modifier is held
  ['wheel', 'click', 'auxclick', 'dblclick'].forEach(function (t) {
    gOn(window, t, function (e) {
      if (destroyed || !e.isTrusted || e.target === host) return;
      if (boundModHeld(e)) stopEv(e);
    }, { capture: true, passive: false });
  });

  // Mouse buttons (middle / right / back / forward; left click can't be bound)
  gOn(window, 'mousedown', function (e) {
    if (destroyed || !e.isTrusted) return;
    if (st.currentRecording) {
      if (e.button === 0) return; // left click is for pressing the UI
      stopEv(e);
      st.ctxUntil = Date.now() + 600;
      setBinding('Mouse' + e.button);
      return;
    }
    if (e.button === 0) return;
    var which = bindHit('Mouse' + e.button);
    if (which) {
      stopEv(e);
      fireBind(which);
    }
  }, true);


  // Mouse buttons — unified Pointer Events handling
  gOn(window, 'pointerdown', function (e) {
    if (destroyed || !e.isTrusted || e.pointerType !== 'mouse') return;

    // Left click is reserved for interacting with Nova's UI
    if (e.button === 0) return;

    var code = 'Mouse' + e.button;

    // Recording a new mouse bind
    if (st.currentRecording) {
      stopEv(e);
      st.ctxUntil = Date.now() + 700;
      setBinding(code);
      return;
    }

    // Activate an existing bind
    var which = bindHit(code);
    if (which) {
      stopEv(e);
      st.ctxUntil = Date.now() + 700;
      fireBind(which);
    }
  }, true);

  // Suppress the remaining events for a bound mouse button
  ['pointerup', 'mousedown', 'mouseup', 'click', 'auxclick'].forEach(function (type) {
    gOn(window, type, function (e) {
      if (destroyed || !e.isTrusted) return;
      if (e.button === 0) return;

      if (
        bindHit('Mouse' + e.button) ||
        Date.now() < (st.ctxUntil || 0)
      ) {
        stopEv(e);
      }
    }, true);
  });

  // Suppress right-click menus while recording or using a right-click bind
  gOn(window, 'contextmenu', function (e) {
    if (destroyed) return;

    if (
      st.currentRecording ||
      Date.now() < (st.ctxUntil || 0) ||
      bindHit('Mouse2')
    ) {
      stopEv(e);
    }
  }, true);

  var fc = 0, lt = performance.now();
  var loop = function (n) {
    if (!st.st) return;
    fc++;
    if (n - lt >= 1000) {
      fpsE.textContent = 'FPS: ' + fc;
      fc = 0;
      lt = n;
    }
    st.rid = requestAnimationFrame(loop);
  };

  var ping = function() {
    if (!st.st) return;
    var t = performance.now();
    fetch('https://google.com', { mode: 'no-cors', cache: 'no-store' })
      .then(function () {
        pngE.textContent = 'Ping: ' + Math.round(performance.now() - t) + ' ms';
      })
      .catch(function () {
        pngE.textContent = 'Ping: Err';
      });
  };

  $('tg-st').onchange = function (e) {
    st.st = e.target.checked;
    if (st.st) {
      ovl.style.display = 'flex';
      fc = 0;
      lt = performance.now();
      st.rid = requestAnimationFrame(loop);
      ping();
      st.pid = setInterval(ping, 2000);
    } else {
      ovl.style.display = 'none';
      cancelAnimationFrame(st.rid);
      clearInterval(st.pid);
    }
  };

  $('tg-edit').onchange = function (e) {
    document.body.contentEditable = e.target.checked ? 'true' : 'false';
  };
    // ───────────────────────── Smart Dark Mode ─────────────────────────
  // Reads each element's real computed colors. Only elements that actually
  // have a visible light background get darkened; transparent ones are left
  // alone (they show whatever is behind them). Dark text gets lightened,
  // light borders get darkened. Elements with background images/gradients
  // are left untouched. Every change is saved so it can be fully undone.
var dm = { on: 0, token: 0, saved: new Map(), obs: null, sweep: 0 };
var DM_SKIP = { SCRIPT:1, STYLE:1, LINK:1, META:1, HEAD:1, TITLE:1, NOSCRIPT:1, IMG:1, VIDEO:1, CANVAS:1, PICTURE:1, IFRAME:1, SOURCE:1, BR:1 };
var SVG_NS = 'http://www.w3.org/2000/svg';
var isApplying = false; // Prevents infinite freeze loops when modifying styles

// Force YouTube to use dark theme variables, including the new suggestion classes
var YT_SEARCH_CSS = 
  'ytd-search-suggestions-renderer, ytd-popup-container, tp-yt-iron-dropdown, ' +
  'tp-yt-iron-dropdown #contentWrapper, ytd-multi-page-menu-renderer, ytd-menu-popup-renderer, ' +
  'tp-yt-paper-listbox, .ytSuggestionComponentSuggestion, .ytSuggestionComponentLeftContainer ' +
  '{ background-color: #1e2229 !important; border-color: #333 !important; }' +
  'ytd-search-suggestions-renderer *, tp-yt-paper-item *, .ytSuggestionComponentSuggestion * ' +
  '{ color: #fff !important; fill: #fff !important; -webkit-text-fill-color: #fff !important; }' +
  '.ytSuggestionComponentHighlighted, tp-yt-paper-item:hover, ytd-suggestion-renderer:hover ' +
  '{ background-color: #2e3440 !important; }';

// Force Google Workspace (Docs, Slides, Classroom) UI to dark
var GOOGLE_CSS = 
  '[role="menu"], [role="dialog"], [role="listbox"], .gb_1a, .gb_2a, .gb_3a, .gb_4a, .gb_5a, .gb_6a, .gb_7a, .gb_8a, .gb_9a, .gb_10a ' +
  '{ background-color: #1e2229 !important; color: #fff !important; border-color: #333 !important; }' +
  '[role="menuitem"], [role="option"], .google-symbols { color: #fff !important; }' +
  '[role="menuitem"]:hover, [role="option"]:hover { background-color: #2e3440 !important; }' +
  '.docs-titlebar-buttons, .docs-title-input, .docs-titlebar-buttons * { background-color: transparent !important; color: #fff !important; }';

var parseC = function (s) {
  var m = /rgba?\(([^)]+)\)/.exec(s || '');
  if (!m) return null;
  var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
  if (p.length < 3 || p.some(isNaN)) return null;
  var a = p.length > 3 ? p[3] : 1;
  if (a > 1) a = a / 100;
  return { r: p[0], g: p[1], b: p[2], a: a };
};
var toHsl = function (c) {
  var r = c.r/255, g = c.g/255, b = c.b/255;
  var mx = Math.max(r,g,b), mn = Math.min(r,g,b), h = 0, s = 0, l = (mx+mn)/2, d = mx-mn;
  if (d) {
    s = l > 0.5 ? d/(2-mx-mn) : d/(mx+mn);
    h = mx===r ? (g-b)/d + (g<b?6:0) : mx===g ? (b-r)/d + 2 : (r-g)/d + 4;
    h /= 6;
  }
  return { h: h, s: s, l: l };
};
var hueCh = function (p, q, t) {
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1/6) return p + (q-p)*6*t;
  if (t < 1/2) return q;
  if (t < 2/3) return p + (q-p)*(2/3-t)*6;
  return p;
};
var fromHsl = function (h, s, l, a) {
  var r, g, b;
  if (!s) { r = g = b = l; }
  else {
    var q = l < 0.5 ? l*(1+s) : l+s-l*s, p = 2*l-q;
    r = hueCh(p,q,h+1/3); g = hueCh(p,q,h); b = hueCh(p,q,h-1/3);
  }
  return 'rgba(' + Math.round(r*255) + ',' + Math.round(g*255) + ',' + Math.round(b*255) + ',' + a + ')';
};

var dmBg = function (c) { var h = toHsl(c); return fromHsl(h.h, Math.min(h.s*0.8, 0.6), Math.min(h.l, 0.07 + (1-h.l)*0.2), c.a); };
var dmTx = function (c) { var h = toHsl(c); return fromHsl(h.h, Math.min(h.s, 0.9), Math.max(h.l, 0.62 + (1-h.l)*0.33), c.a); };
var dmBd = function (c) { var h = toHsl(c); return fromHsl(h.h, h.s*0.6, Math.min(h.l, 0.16 + (1-h.l)*0.2), c.a); };

var dmSkip = function (e) {
  return DM_SKIP[e.tagName] || e === host;
};

var collectAll = function (root) {
  var list = [];
  var walk = function (node) {
    if (!node || node.nodeType !== 1) return;
    if (node === host) return;
    
    if (node.shadowRoot) {
      if (!node.shadowRoot.querySelector('#nova-yt-css')) {
        var s = document.createElement('style');
        s.id = 'nova-yt-css';
        s.textContent = YT_SEARCH_CSS + GOOGLE_CSS;
        node.shadowRoot.appendChild(s);
      }
      var sc = node.shadowRoot.children;
      for (var i = 0; i < sc.length; i++) walk(sc[i]);
    }
    
    list.push(node);
    var ch = node.children;
    for (var i = 0; i < ch.length; i++) walk(ch[i]);
  };
  walk(root);
  return list;
};

var dmCompute = function (e) {
  var cs = getComputedStyle(e), out = [];
  var img = cs.backgroundImage !== 'none' && /url|gradient/.test(cs.backgroundImage);
  var isMask = (cs.webkitMaskImage && cs.webkitMaskImage !== 'none') || (cs.maskImage && cs.maskImage !== 'none');

  var bg = parseC(cs.backgroundColor) || parseC(cs.background);
  
  if (img && !isMask) {
    if (cs.backgroundImage.indexOf('linear-gradient(rgba(20,20,20') === -1) {
      out.push(['background-image', 'linear-gradient(rgba(20,20,20,0.75), rgba(20,20,20,0.75)), ' + cs.backgroundImage]);
    }
    if (bg && bg.a > 0.02) out.push(['background-color', dmBg(bg)]);
  } else if (bg && bg.a > 0.02) {
    // If it's transparent (alpha < 0.5), force it to be an opaque dark color
    if (bg.a < 0.5) {
      out.push(['background-color', '#1e2229']);
    } else {
      out.push(['background-color', isMask ? dmTx(bg) : dmBg(bg)]);
    }
  }

  var tc = parseC(cs.color);
  if (tc && tc.a > 0.02) {
    out.push(['color', dmTx(tc)]);
    var tf = parseC(cs.webkitTextFillColor);
    if (tf && tf.a > 0.02) out.push(['-webkit-text-fill-color', dmTx(tf)]);
  }

  var bw = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderRightWidth)
         + parseFloat(cs.borderBottomWidth) + parseFloat(cs.borderLeftWidth);
  if (bw > 0) {
    var bc = parseC(cs.borderTopColor);
    if (bc && bc.a > 0.02) out.push(['border-color', dmBd(bc)]);
  }

  if (e.namespaceURI === SVG_NS) {
    if (cs.fill && cs.fill !== 'none') {
      var sf = parseC(cs.fill);
      if (sf && sf.a > 0.02) out.push(['fill', dmTx(sf)]);
      else out.push(['fill', 'currentColor']);
    }
    if (cs.stroke && cs.stroke !== 'none') {
      var sc = parseC(cs.stroke);
      if (sc && sc.a > 0.02) out.push(['stroke', dmTx(sc)]);
      else out.push(['stroke', 'currentColor']);
    }
  }
  return out;
};

var dmApply = function (e, props) {
  if (!e || !e.style || typeof e.style.setProperty !== 'function') return;
  isApplying = true;
  var s = dm.saved.get(e);
  if (!s) { s = {}; dm.saved.set(e, s); }
  for (var i = 0; i < props.length; i++) {
    var p = props[i];
    if (!(p[0] in s)) {
      try { s[p[0]] = [e.style.getPropertyValue(p[0]), e.style.getPropertyPriority(p[0])]; }
      catch (err) { s[p[0]] = ['', '']; }
    }
    try { e.style.setProperty(p[0], p[1], 'important'); } catch (err) {}
  }
  setTimeout(function() { isApplying = false; }, 0);
};

var dmRevert = function (e) {
  if (!e || !e.style || typeof e.style.setProperty !== 'function') return;
  isApplying = true;
  var s = dm.saved.get(e);
  if (!s) { setTimeout(function() { isApplying = false; }, 0); return; }
  for (var k in s) {
    if (!Object.prototype.hasOwnProperty.call(s, k)) continue;
    var v = s[k];
    try {
      if (v[0]) e.style.setProperty(k, v[0], v[1]);
      else e.style.removeProperty(k);
    } catch (err) {}
  }
  dm.saved.delete(e);
  setTimeout(function() { isApplying = false; }, 0);
};

var dmRun = function (list) {
  var token = dm.token;
  var i = 0, jobs = [];
  var readStep = function () {
    if (!dm.on || token !== dm.token) return;
    var end = Math.min(i + 300, list.length);
    for (; i < end; i++) {
      var e = list[i];
      if (!e.isConnected || dmSkip(e) || dm.saved.has(e)) continue;
      var o = dmCompute(e);
      if (o.length) jobs.push([e, o]);
    }
    if (i < list.length) { setTimeout(readStep, 0); return; }
    var j = 0;
    var writeStep = function () {
      if (!dm.on || token !== dm.token) return;
      var endJ = Math.min(j + 300, jobs.length);
      for (; j < endJ; j++) dmApply(jobs[j][0], jobs[j][1]);
      if (j < jobs.length) setTimeout(writeStep, 0);
    };
    writeStep();
  };
  readStep();
};

var dmStart = function () {
  dmStop();
  dm.on = 1;
  dm.token++;
  
  fdark.textContent = 
    'html{color-scheme:dark !important}' +
    'option,optgroup{background-color:#1e2229 !important;color:#fff !important}' +
    '::-webkit-calendar-picker-indicator{filter:invert(1)}' +
    'input:-webkit-autofill,textarea:-webkit-autofill,select:-webkit-autofill{-webkit-text-fill-color:#fff !important; -webkit-box-shadow: 0 0 0px 1000px #1e2229 inset !important; transition: background-color 5000s ease-in-out 0s;}' +
    YT_SEARCH_CSS + GOOGLE_CSS; 

  var html = document.documentElement, body = document.body;
  var hb = parseC(getComputedStyle(html).backgroundColor);
  var bb = parseC(getComputedStyle(body).backgroundColor);
  if ((!hb || hb.a < 0.05) && (!bb || bb.a < 0.05)) dmApply(html, [['background-color', '#121418']]);

  dmRun(collectAll(html));

  dm.obs = new MutationObserver(function (ms) {
    if (isApplying) return; // Block the infinite loop!
    
    var add = [];
    ms.forEach(function (m) {
      if (m.type === 'childList') {
        m.addedNodes.forEach(function (n) {
          if (n.nodeType === 1 && n !== host) collectAll(n).forEach(function (c) { add.push(c); });
        });
      } else if (m.type === 'attributes') {
        // Catch YouTube changing its own inline styles for the search dropdown
        var isYT = m.target.className && typeof m.target.className === 'string' && m.target.className.indexOf('ytSuggestionComponent') > -1;
        if (m.attributeName === 'style' && !isYT) return; // Ignore general style changes to save CPU

        var tag = m.target.tagName || '';
        if (tag.indexOf('YTD-') !== 0 && tag.indexOf('TP-YT-') !== 0) {
          dmRevert(m.target);
        }
        add.push(m.target);
      }
    });
    if (add.length) dmRun(add);
  });
  
  // Watch both class and style, but filtered to prevent freezing
  dm.obs.observe(body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });

  dm.sweep = setInterval(function () {
    if (!dm.on) return;
    collectAll(document.documentElement);
  }, 1000);
};

var dmStop = function () {
  dm.on = 0;
  dm.token++;
  if (dm.obs) { dm.obs.disconnect(); dm.obs = null; }
  clearInterval(dm.sweep); dm.sweep = 0;
  Array.from(dm.saved.keys()).forEach(dmRevert);
  fdark.textContent = '';
};

$('tg-fdark').onchange = function (e) {
  if (e.target.checked) dmStart();
  else dmStop();
};
  $('tg-inv').onchange = function (e) {
    document.documentElement.classList.toggle('n-inv', e.target.checked);
  };

  // ───────────────────────── Extra page tools ─────────────────────────
  var feat = {};

  // Unlock Copy & Right-Click
  var unl = {
    ev: ['contextmenu', 'copy', 'cut', 'paste', 'selectstart', 'dragstart'],
    fn: function (e) { if (e.target === host) return; e.stopImmediatePropagation(); },
    style: null
  };
  feat.unl = function (on) {
    unl.ev.forEach(function (x) {
      document.removeEventListener(x, unl.fn, true);
      if (on) document.addEventListener(x, unl.fn, true);
    });
    if (unl.style) { unl.style.remove(); unl.style = null; }
    if (on) {
      unl.style = document.createElement('style');
      unl.style.textContent = '*{-webkit-user-select:text !important;user-select:text !important}';
      document.head.appendChild(unl.style);
    }
  };

  // Show Passwords
  var pw = { list: [], iv: 0 };
  var pwScan = function () {
    document.querySelectorAll('input[type="password"]').forEach(function (i) {
      pw.list.push(i);
      i.type = 'text';
    });
  };
  feat.pw = function (on) {
    clearInterval(pw.iv);
    if (on) {
      pwScan();
      pw.iv = setInterval(pwScan, 1500);
    } else {
      pw.list.forEach(function (i) { i.type = 'password'; });
      pw.list = [];
    }
  };

  // Remove Elements: a transparent overlay catches your taps, so it works on phones,
  // ignores the page's own touch handlers, and can hit iframes too.
  css.textContent +=
    '#nova-rmov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:999980;display:none;pointer-events:auto;touch-action:pan-x pan-y;background:transparent}' +
    '#nova-rmbox{position:fixed;display:none;border:2px solid #e53e3e;background:rgba(229,62,62,.18);z-index:999981;pointer-events:none;box-sizing:border-box}' +
    '#nova-cur{position:fixed;left:0;top:0;width:0;height:0;z-index:1000005;pointer-events:none;display:none}';
  var rmOv = el('div', { id: 'nova-rmov' });
  var rmBox = el('div', { id: 'nova-rmbox' });
  shadow.appendChild(rmOv);
  shadow.appendChild(rmBox);
  var rm = { t: null, isDown: 0, x: 0, y: 0, stack: [] };
  rm.look = function (x, y) {
    rmOv.style.pointerEvents = 'none'; // look through the overlay
    var t = document.elementFromPoint(x, y);
    rmOv.style.pointerEvents = '';
    if (!t || t === host || host.contains(t) || t === document.body || t === document.documentElement) return null;
    return t;
  };
  rm.show = function (t) {
    rm.t = t;
    if (!t) { rmBox.style.display = 'none'; return; }
    var r = t.getBoundingClientRect();
    rmBox.style.display = 'block';
    rmBox.style.left = r.left + 'px';
    rmBox.style.top = r.top + 'px';
    rmBox.style.width = r.width + 'px';
    rmBox.style.height = r.height + 'px';
  };
  rmOv.onpointerdown = function (e) {
    rm.isDown = 1;
    rm.x = e.clientX;
    rm.y = e.clientY;
    rm.show(rm.look(e.clientX, e.clientY));
  };
  rmOv.onpointermove = function (e) {
    if (rm.isDown) {
      if (Math.abs(e.clientX - rm.x) + Math.abs(e.clientY - rm.y) > 12) { rm.isDown = 0; rm.show(null); } // scrolling, not a tap
      return;
    }
    if (e.pointerType === 'mouse') rm.show(rm.look(e.clientX, e.clientY)); // desktop hover highlight
  };
  rmOv.onpointerup = function () {
    if (!rm.isDown) return;
    rm.isDown = 0;
    var t = rm.t;
    rm.show(null);
    if (t && t.isConnected) {
      rm.stack.push({ n: t, p: t.parentNode, s: t.nextSibling });
      t.remove();
      showToast('Removed. Use "Undo last remove" in its card to bring it back.');
    }
  };
  rmOv.onpointercancel = function () { rm.isDown = 0; rm.show(null); };
  rm.undo = function () {
    var s = rm.stack.pop();
    if (!s) { showToast('Nothing to undo.'); return; }
    try { s.p.insertBefore(s.n, s.s && s.s.parentNode === s.p ? s.s : null); } catch (e) { try { s.p.appendChild(s.n); } catch (e2) {} }
    showToast('Restored.');
  };
  $('btn-rmundo').onclick = rm.undo;
  feat.rm = function (on) {
    rmOv.style.display = on ? 'block' : 'none';
    if (!on) { rm.isDown = 0; rm.show(null); }
  };

  // ───────────────────────── Ad Blocker (Aggressive + YouTube JSON Stripper) ─────────────────────────
  var AD_DOM = [
    'doubleclick.net', 'googlesyndication.com', 'googleadservices.com', 'adservice.google.',
    'amazon-adsystem.com', 'adnxs.com', 'taboola.com', 'outbrain.com', 'criteo.com', 'criteo.net',
    'rubiconproject.com', 'pubmatic.com', 'openx.net', 'moatads.com', 'adsrvr.org', 'media.net',
    'popads.net', 'popcash.net', 'propellerads.com', 'exoclick.com', 'juicyads.com', 'adsterra.com',
    'revcontent.com', 'mgid.com', '2mdn.net', 'serving-sys.com', 'smartadserver.com', 'advertising.com',
    'adform.net', 'casalemedia.com', 'bidswitch.net', 'yieldmo.com', 'adcolony.com', 'zedo.com',
    'adroll.com', 'quantserve.com', 'scorecardresearch.com', 'hotjar.com', 'trafficjunky.net',
    'clickadu.com', 'hilltopads.net', 'onclickads.net', 'ad-maven.com', 'admaven.com', 'monetag.com',
    'richpush.co', 'pushwoosh.com', 'sharethrough.com', 'triplelift.com', 'indexexchange.com',
    'sovrn.com', 'spotxchange.com', 'teads.tv', 'unityads.unity3d.com', 'applovin.com', 'vungle.com',
    'inmobi.com', 'smaato.net', 'chartboost.com', 'flurry.com', 'branch.io', 'appsflyer.com',
    'mediavine.com', 'adthrive.com', 'cafemedia.com', 'ezoic.net', 'ezoic.com', 'freestar.com',
    'snigelweb.com', 'nitropay.com', 'playwire.com', 'primis.tech', 'connatix.com', 'jwpltx.com'
  ];

  var AD_PATH_RE = /(\/ads\/|\/adserver|\/pagead\/|\/ptracking|\/api\/stats\/ads|\/get_midroll_|ad_break|doubleclick|googlesyndication|banner[_-]?ad|popunder|prebid|amazon-adsystem)/i;

  var AD_SEL = [
    'ins.adsbygoogle', '.adsbygoogle', '[id^="google_ads_"]', '[id^="div-gpt-ad"]', '[id^="gpt-ad"]',
    'iframe[id^="google_ads_iframe"]', 'iframe[src*="doubleclick"]', 'iframe[src*="googlesyndication"]',
    'iframe[src*="adnxs"]', 'iframe[src*="amazon-adsystem"]', 'iframe[src*="taboola"]', 'iframe[src*="outbrain"]',
    'iframe[src*="criteo"]', 'iframe[src*="adsterra"]', 'iframe[src*="exoclick"]', 'iframe[src*="popads"]',
    'iframe[src*="mgid"]', 'iframe[src*="revcontent"]', 'iframe[src*="safeframe"]', 'iframe[name*="google_ads"]',
    'a[href*="doubleclick.net"]', 'a[href*="googleadservices.com"]', 'a[href*="adsterra"]', 'a[href*="/aclk?"]',
    '[data-ad-slot]', '[data-ad-client]', '[data-google-query-id]', '[data-ad-unit]', '[data-adunit]',
    '[data-ad-region]', '[data-ez-name]', '[data-ad-placeholder]', '[data-testid*="ad-"]', '[data-testid="placementTracking"]',
    '.ad-container', '.ad-banner', '.ad-slot', '.ad-wrapper', '.ad-box', '.ad-unit', '.ad-placeholder',
    '.ad_wrapper', '.advert', '.advertisement', '.advertising', '.banner-ad', '.top-ad', '.sidebar-ad',
    '.sticky-ad', '.adsbox', '.ad-leaderboard', '.ad-skyscraper', '.sponsored-content', '.sponsored-post',
    '[id*="advertisement"]', '[class*="advertisement"]', '[aria-label="Advertisement"]', '[aria-label="advertisement"]',
    '[aria-label="Sponsored"]', '.taboola', '[id^="taboola-"]', '.trc_rbox_container', '.OUTBRAIN',
    '[id^="outbrain"]', '.ob-widget', '.mgid', '[id^="mgid"]', 'amp-ad', 'amp-embed', 'amp-sticky-ad',
    '.ezoic-ad', '.mv-ad-box', '.adthrive-ad'
  ].join(',');

  var ab = { blocked: 0, pops: 0, style: null, iv: 0, yiv: 0, obs: null, undo: [] };
  var abLbl = $('ab-lbl');
  var abDefault = abLbl.textContent;
  var AD_LIST = AD_SEL.split(',');
  var isYT = /(^|\.)youtube\.com$/.test(location.hostname);

  var YT_LIST = [
    '#masthead-ad', '#player-ads', '.video-ads', '.ytp-ad-module', '.ytp-ad-overlay-container',
    '.ytp-ad-image-overlay', '.ytp-ad-text-overlay', '.ytp-ad-player-overlay', '.ytp-ad-progress-list',
    'ytd-ad-slot-renderer', 'ytd-in-feed-ad-layout-renderer', 'ytd-promoted-sparkles-web-renderer',
    'ytd-promoted-video-renderer', 'ytd-display-ad-renderer', 'ytd-banner-promo-renderer',
    'ytd-statement-banner-renderer', 'ytd-companion-slot-renderer', 'ytd-player-legacy-desktop-watch-ads-renderer',
    'ytd-action-companion-ad-renderer', 'ytd-ads-engagement-panel-content-renderer',
    'ytd-merch-shelf-renderer', 'ytd-brand-video-shelf-renderer', 'ytd-brand-video-singleton-renderer',
    'ytm-promoted-sparkles-web-renderer', 'ytm-promoted-video-renderer', 'ytm-companion-ad-renderer',
    'ytm-companion-slot', 'ytm-ad-slot-renderer', 'ad-slot-renderer', 'ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"]'
  ];

  var adHit = function (u) {
    try { u = String(u && u.url ? u.url : u); } catch (e) { return false; }
    if (!u || u.indexOf('data:') === 0 || u.indexOf('blob:') === 0) return false;
    if (isYT && (u.indexOf('/youtubei/v1/player') > -1 || u.indexOf('/youtubei/v1/next') > -1 || u.indexOf('/youtubei/v1/browse') > -1)) {
      return false;
    }
    for (var i = 0; i < AD_DOM.length; i++) {
      if (u.indexOf(AD_DOM[i]) > -1) return true;
    }
    if (AD_PATH_RE.test(u)) return true;
    return false;
  };

  var abList = function () { return AD_LIST.concat(isYT ? YT_LIST : []); };

  var stripYtJson = function (obj) {
    if (!obj || typeof obj !== 'object') return obj;
    var adKeys = [
      'adPlacements', 'playerAds', 'adSlots', 'adBreakHeartbeatParams',
      'instreamVideoAdRenderer', 'linearAdRenderer', 'actionCompanionAdRenderer',
      'promotedSparklesWebRenderer', 'promotedVideoRenderer', 'displayAdRenderer',
      'adPlacementRenderer', 'adSlotRenderer'
    ];
    for (var i = 0; i < adKeys.length; i++) {
      if (adKeys[i] in obj) {
        delete obj[adKeys[i]];
        ab.blocked++;
      }
    }
    if (Array.isArray(obj)) {
      for (var j = obj.length - 1; j >= 0; j--) {
        var item = obj[j];
        if (item && typeof item === 'object') {
          if (item.adSlotRenderer || item.promotedSparklesWebRenderer || item.displayAdRenderer || item.promotedVideoRenderer) {
            obj.splice(j, 1);
            ab.blocked++;
          } else {
            stripYtJson(item);
          }
        }
      }
    } else {
      for (var k in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, k)) {
          stripYtJson(obj[k]);
        }
      }
    }
    return obj;
  };

  var purgeAdNodes = function (root) {
    if (!root || !root.querySelectorAll) return;
    var sel = abList().join(',');
    try {
      var nodes = root.querySelectorAll(sel);
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n === host || host.contains(n)) continue;
        if (isYT && n.tagName && n.tagName.indexOf('YTD-') === 0) {
          var shelf = n.closest('ytd-rich-item-renderer');
          if (shelf) { shelf.remove(); ab.blocked++; continue; }
        }
        n.remove();
        ab.blocked++;
      }
    } catch (e) {}
  };

  var abStatus = function () {
    abLbl.textContent = 'ON' + (isYT ? ' (YouTube Ad-Stripper)' : '') + ' | Ads Removed/Blocked: ' + ab.blocked + ' | Popups: ' + ab.pops;
  };

  var ytAdState = { active: false, muted: false, rate: 1 };

  var ytClean = function () {
    try {
      // 1. Dismiss YouTube anti-adblock popup and resume video
      var enf = document.querySelectorAll('ytd-enforcement-message-view-model, tp-yt-paper-dialog:has(ytd-enforcement-message-view-model)');
      if (enf.length) {
        enf.forEach(function (n) { (n.closest('tp-yt-paper-dialog') || n).remove(); ab.blocked++; });
        var bd = document.querySelector('tp-yt-iron-overlay-backdrop');
        if (bd) bd.remove();
        var pv = document.querySelector('video');
        if (pv && pv.paused) pv.play();
      }

      // 2. Click any visible Skip or Overlay Close buttons immediately
      var skip = document.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-ad-skip-button-container button, .ytp-ad-overlay-close-button');
      if (skip) {
        skip.click();
        ab.blocked++;
      }

      // 3. If an ad was ALREADY playing when Ad Blocker turned on, force-finish it right away
      var pl = document.querySelector('.html5-video-player.ad-showing, #movie_player.ad-showing');
      var v = document.querySelector('video.html5-main-video') || document.querySelector('video');

      if (pl && v) {
        if (!ytAdState.active) {
          ytAdState.active = true;
          ytAdState.muted = v.muted;
          ytAdState.rate = v.playbackRate || 1;
          ab.blocked++;
        }
        v.muted = true;
        v.playbackRate = 16;
        if (isFinite(v.duration) && v.duration > 0 && v.currentTime < v.duration - 0.1) {
          v.currentTime = v.duration - 0.05;
        }
      } else if (ytAdState.active) {
        // Restore your original mute state & playback speed as soon as the main video returns
        ytAdState.active = false;
        if (v) {
          v.muted = ytAdState.muted;
          v.playbackRate = ytAdState.rate;
        }
      }
    } catch (e) {}
  };


  feat.ab = function (on) {
    ab.undo.forEach(function (f) { try { f(); } catch (e) {} });
    ab.undo = [];
    clearInterval(ab.iv);
    clearInterval(ab.yiv);
    if (ab.obs) { ab.obs.disconnect(); ab.obs = null; }
    ab.iv = 0;
    ab.yiv = 0;
    if (ab.style) { ab.style.remove(); ab.style = null; }
    abLbl.textContent = abDefault;
    if (!on) return;

    abLbl.textContent = 'ON' + (isYT ? ' (YouTube Ad-Stripper)' : '') + ' | starting...';

    try {
      ab.style = document.createElement('style');
      ab.style.id = 'nova-adblock';
      ab.style.textContent = abList().map(function (s) { return s + '{display:none !important;visibility:hidden !important;height:0 !important;pointer-events:none !important}'; }).join('');
      document.head.appendChild(ab.style);
    } catch (e) {}

    if (isYT) {
      try {
        if (window.ytInitialPlayerResponse) stripYtJson(window.ytInitialPlayerResponse);
        if (window.ytInitialData) stripYtJson(window.ytInitialData);
      } catch (e) {}
    }

    try {
      var of = window.fetch;
      window.fetch = function (input, init) {
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        if (adHit(url)) {
          ab.blocked++;
          return Promise.reject(new TypeError('Blocked by NovaScriptin'));
        }
        var p = of.apply(this, arguments);
        if (isYT && (url.indexOf('/youtubei/v1/player') > -1 || url.indexOf('/youtubei/v1/next') > -1 || url.indexOf('/youtubei/v1/browse') > -1)) {
          return p.then(function (res) {
            var clone = res.clone();
            return clone.json().then(function (data) {
              stripYtJson(data);
              return new Response(JSON.stringify(data), {
                status: res.status,
                statusText: res.statusText,
                headers: res.headers
              });
            }).catch(function () { return res; });
          });
        }
        return p;
      };
      ab.undo.push(function () { window.fetch = of; });
    } catch (e) {}

    try {
      var ox = XMLHttpRequest.prototype.open;
      XMLHttpRequest.prototype.open = function (m, u) {
        this._novaUrl = String(u || '');
        if (adHit(this._novaUrl)) {
          ab.blocked++;
          arguments[1] = 'data:application/json,{}';
        }
        return ox.apply(this, arguments);
      };
      ab.undo.push(function () { XMLHttpRequest.prototype.open = ox; });
    } catch (e) {}

    if (isYT) {
      try {
        var oParse = JSON.parse;
        JSON.parse = function () {
          var res = oParse.apply(this, arguments);
          if (res && typeof res === 'object' && (res.adPlacements || res.playerAds || res.adSlots)) {
            stripYtJson(res);
          }
          return res;
        };
        ab.undo.push(function () { JSON.parse = oParse; });
      } catch (e) {}
    }

    [HTMLScriptElement.prototype, HTMLIFrameElement.prototype, HTMLImageElement.prototype].forEach(function (proto) {
      try {
        var d = Object.getOwnPropertyDescriptor(proto, 'src');
        if (!d || !d.set) return;
        Object.defineProperty(proto, 'src', {
          configurable: true,
          enumerable: d.enumerable,
          get: d.get,
          set: function (v) {
            if (adHit(v)) { ab.blocked++; return; }
            d.set.call(this, v);
          }
        });
        ab.undo.push(function () { Object.defineProperty(proto, 'src', d); });
      } catch (e) {}
    });

    try {
      var osa = Element.prototype.setAttribute;
      Element.prototype.setAttribute = function (n, v) {
        if (n === 'src' && /^(SCRIPT|IFRAME|IMG)$/.test(this.tagName) && adHit(v)) { ab.blocked++; return; }
        return osa.apply(this, arguments);
      };
      ab.undo.push(function () { Element.prototype.setAttribute = osa; });
    } catch (e) {}

    try {
      window.canRunAds = true;
      window.isAdBlockActive = false;
    } catch (e) {}

    purgeAdNodes(document);
    ab.obs = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var node = added[j];
          if (node.nodeType === 1 && node !== host) {
            purgeAdNodes(node.parentNode || document);
          }
        }
      }
    });
    if (document.body) ab.obs.observe(document.body, { childList: true, subtree: true });

    abStatus();
    ab.iv = setInterval(function () {
      purgeAdNodes(document);
      abStatus();
    }, 1500);

    if (isYT) {
      ytClean();
      ab.yiv = setInterval(ytClean, 300);
    }
  };

  // Block Popups
  var oOpen = null;
  feat.pop = function (on) {
    if (oOpen) { window.open = oOpen; oOpen = null; }
    if (on) {
      oOpen = window.open;
      window.open = function () {
        ab.pops++;
        showToast('Blocked a popup');
        return null;
      };
    }
  };

  // Highlight Links
  var hlStyle = null;
  feat.hl = function (on) {
    if (hlStyle) { hlStyle.remove(); hlStyle = null; }
    if (on) {
      hlStyle = document.createElement('style');
      hlStyle.textContent = 'a{outline:2px dashed #f6ad55 !important;outline-offset:2px !important}';
      document.head.appendChild(hlStyle);
    }
  };

  // Page Zoom
  feat.zoom = function (on) {
    document.body.style.zoom = on ? $('rg-zoom').value / 100 : '';
  };

  // Custom CSS
  var ccss = null;
  feat.css = function (on) {
    if (ccss) { ccss.remove(); ccss = null; }
    if (on) {
      ccss = document.createElement('style');
      ccss.id = 'nova-custom-css';
      ccss.textContent = $('ta-css').value;
      document.head.appendChild(ccss);
    }
  };

  // Auto Scroller
  feat.scroll = function (on) {
    clearInterval(st.sid);
    st.sid = 0;
    if (on) {
      st.sid = setInterval(function () {
        window.scrollBy(0, parseInt($('rg-scroll').value, 10) || 3);
      }, 16);
    }
  };

  // Clock
  var tick = function () {
    clk.textContent = new Date().toLocaleTimeString();
  };
  feat.clk = function (on) {
    clearInterval(st.cid);
    st.cid = 0;
    clk.style.display = on ? 'block' : 'none';
    if (on) {
      tick();
      st.cid = setInterval(tick, 1000);
    }
  };

  // Scratchpad / Crosshair
  feat.note = function (on) { noteOvl.style.display = on ? 'flex' : 'none'; };
  // ───────────────────────── Crosshair (customizable) ─────────────────────────
  var xs = { color: '#48bb78', style: 'cross', size: 10, thick: 2, gap: 4, op: 100, outline: true };
  mergeSaved(xs, savedSet.xs, XS_K);

  var drawXh = function () {
      var s = xs.size, t = xs.thick, g = xs.gap, c = xs.color, stl = xs.style;
    
      xh.replaceChildren();
    
      var wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;opacity:' + (xs.op / 100) + ';';
      if (xs.outline) {
        wrap.style.filter = 'drop-shadow(0 0 1px #000) drop-shadow(0 0 1px #000)';
      }
    
      var addRect = function (x, y, w, h, rot) {
        var d = document.createElement('div');
        d.style.cssText = 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;background:' + c + ';box-sizing:content-box;';
        if (rot) d.style.transform = 'rotate(' + rot + 'deg)';
        wrap.appendChild(d);
      };
    
      if (stl === 'cross' || stl === 'crossdot' || stl === 'tshape') {
        addRect(-(g + s), -t / 2, s, t); // Left
        addRect(g, -t / 2, s, t);        // Right
        addRect(-t / 2, g, t, s);        // Bottom
        if (stl !== 'tshape') {
          addRect(-t / 2, -(g + s), t, s); // Top
        }
      }
    
      if (stl === 'x') {
        var dist = (g + s / 2) * 0.7071;
        addRect(dist - s / 2, dist - t / 2, s, t, 45);
        addRect(dist - s / 2, -dist - t / 2, s, t, -45);
        addRect(-dist - s / 2, dist - t / 2, s, t, -45);
        addRect(-dist - s / 2, -dist - t / 2, s, t, 45);
      }
    
      if (stl === 'circle' || stl === 'circledot') {
        var ring = document.createElement('div');
        ring.style.cssText = 'position:absolute;left:0;top:0;transform:translate(-50%,-50%);width:' + (s * 2) + 'px;height:' + (s * 2) + 'px;border:' + t + 'px solid ' + c + ';border-radius:50%;box-sizing:content-box;';
        wrap.appendChild(ring);
      }
    
      if (stl === 'dot' || stl === 'crossdot' || stl === 'circledot') {
        var dot = document.createElement('div');
        var d = (stl === 'dot' ? Math.max(s / 4, t) : Math.max(t, 1.5)) * 2;
        dot.style.cssText = 'position:absolute;left:0;top:0;transform:translate(-50%,-50%);width:' + d + 'px;height:' + d + 'px;background:' + c + ';border-radius:50%;box-sizing:content-box;';
        wrap.appendChild(dot);
      }
    
      xh.appendChild(wrap);
    };
  drawXh();

  feat.xh = function (on) {
    xh.style.display = on ? 'block' : 'none';
    if (on) drawXh();
  };
    // ───────────────────────── Fake Typer ─────────────────────────
  var ts = { text: 'Hello! This is a test of the fake typer.', speed: 120, rate: 6, notice: 2, fix: true, enter: false };
  mergeSaved(ts, savedSet.ts, TS_K);
  var ty = { run: 0, t: 0 };
  var lastEdit = null;

  // Google Docs / Slides take typing through a hidden iframe (docs-texteventtarget-iframe)
  var isGDoc = /(^|\.)docs\.google\.com$/.test(location.hostname);
  var docsTarget = function () {
    var fr = document.querySelector('iframe.docs-texteventtarget-iframe');
    if (!fr) return null;
    try {
      var fDoc = fr.contentDocument || fr.contentWindow.document;
      var a = fDoc && fDoc.activeElement;
      var b = a && a.isContentEditable ? a : fDoc && (fDoc.querySelector('[contenteditable="true"]') || fDoc.body);
      if (!b) return null;
      b._ownerWin = fr.contentWindow;
      b._ownerDoc = fDoc;
      b._frame = fr;
      return b;
    } catch (e) { return null; }
  };
  var resolveEditTarget = function (n) {
    if (!n || n === host || n.nodeType !== 1) return null;
    if (n.tagName === 'TEXTAREA') return (!n.disabled && !n.readOnly) ? n : null;
    if (n.tagName === 'INPUT') return (/^(text|search|email|url|tel|password|number)?$/i.test(n.type) && !n.disabled && !n.readOnly) ? n : null;
    if (isGDoc) return docsTarget();
    if (n.isContentEditable) return n;
    return null;
  };

  var isEdit = function (n) {
    return !!resolveEditTarget(n);
  };


  var onFocusIn = function (e) { var r = resolveEditTarget(e.target); if (r) lastEdit = r; };
  document.addEventListener('focusin', onFocusIn, true);
  var initEdit = resolveEditTarget(document.activeElement);
  if (initEdit) lastEdit = initEdit;
  feat._focus = function () { document.removeEventListener('focusin', onFocusIn, true); };

  var KB = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  var near = function (ch) {
    var lo = ch.toLowerCase(), r = -1, c = -1;
    KB.forEach(function (row, i) { var k = row.indexOf(lo); if (k > -1) { r = i; c = k; } });
    if (r < 0) return ch;
    var cand = [];
    for (var dr = -1; dr <= 1; dr++)
      for (var dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        var row = KB[r + dr];
        if (row && row[c + dc]) cand.push(row[c + dc]);
      }
    var n = cand[Math.floor(Math.random() * cand.length)];
    return ch === lo ? n : n.toUpperCase();
  };

  ty.fire = function (t, type, key, extra) {
    var win = t._ownerWin || window;
    try {
      var opts = Object.assign({ key: key, bubbles: true, cancelable: true, view: win }, extra || {});
      t.dispatchEvent(new win.KeyboardEvent(type, opts));
    } catch (e) {}
  };
  // Focus the Docs/Slides hidden iframe properly, then the editable inside it
  ty.focusT = function (t) {
    if (shadow.activeElement && shadow.activeElement.blur) {
      shadow.activeElement.blur();
    }
    if (t._frame) {
      try { t._frame.focus(); t._ownerWin.focus(); } catch (e) {}
    }
    if ((t._ownerDoc || document).activeElement !== t) t.focus();
  };

  ty.setVal = function (t, v) {
    var proto = t.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var d = Object.getOwnPropertyDescriptor(proto, 'value');
    if (d && d.set) d.set.call(t, v); else t.value = v;
    t.dispatchEvent(new Event('input', { bubbles: true }));
  };
  ty.put = function (t, ch) {
    var doc = t._ownerDoc || document;
    var win = t._ownerWin || window;
    ty.focusT(t);

    var isEnter = ch === '\n';

    // Google Docs / Slides draw on a canvas and only listen to key events in their hidden iframe.
    // Letters go in as a single 'keypress' (a keydown with a letter's char code would act as
    // Delete, arrow keys, etc). Enter is a single 'keydown'.
    if (t._ownerDoc) {
      if (isEnter) {
        ty.fire(t, 'keydown', 'Enter', { code: 'Enter', keyCode: 13, which: 13 });
        ty.fire(t, 'keyup', 'Enter', { code: 'Enter', keyCode: 13, which: 13 });
      } else {
        var cc_ = ch.charCodeAt(0);
        ty.fire(t, 'keypress', ch, { keyCode: cc_, which: cc_, charCode: cc_ });
      }
      return;
    }
    var code = isEnter ? 'Enter' : (ch === ' ' ? 'Space' : 'Key' + ch.toUpperCase());
    var keyCode = isEnter ? 13 : ch.charCodeAt(0);
    var keyVal = isEnter ? 'Enter' : ch;

    ty.fire(t, 'keydown', keyVal, { code: code, keyCode: keyCode, which: keyCode });

    ty.fire(t, 'keypress', keyVal, { code: code, keyCode: keyCode, which: keyCode, charCode: keyCode });

    var ok = false;
    try {
      if (isEnter) {
        ok = doc.execCommand('insertParagraph', false, null) || doc.execCommand('insertLineBreak', false, null);
      } else {
        ok = doc.execCommand('insertText', false, ch);
      }
    } catch (e) {}

    if (!ok) {
      try {
        t.dispatchEvent(new win.InputEvent('beforeinput', {
          data: isEnter ? null : ch,
          inputType: isEnter ? 'insertParagraph' : 'insertText',
          bubbles: true,
          cancelable: true
        }));
      } catch (e) {}
      if ('value' in t) ty.setVal(t, t.value + ch);
    }

    ty.fire(t, 'keyup', keyVal, { code: code, keyCode: keyCode, which: keyCode });
  };

  ty.back = function (t) {
    var doc = t._ownerDoc || document;
    ty.focusT(t);
    ty.fire(t, 'keydown', 'Backspace', { code: 'Backspace', keyCode: 8, which: 8 });
    if (!t._ownerDoc) {
      var ok = false;
      try { ok = doc.execCommand('delete', false, null); } catch (e) {}
      if (!ok && 'value' in t) ty.setVal(t, t.value.slice(0, -1));
    }
    ty.fire(t, 'keyup', 'Backspace', { code: 'Backspace', keyCode: 8, which: 8 });
  };


  ty.enter = function (t) {
    if (t._ownerDoc || t.tagName === 'TEXTAREA' || t.isContentEditable) {
      ty.put(t, '\n');
      return;
    }
    ['keydown', 'keypress', 'keyup'].forEach(function (type) {
      ty.fire(t, type, 'Enter', { code: 'Enter', keyCode: 13, which: 13 });
    });
  };
  ty.stop = function () {
    clearTimeout(ty.t);
    if (ty._cancelPick) {
      ty._cancelPick();
      ty._cancelPick = null;
    }
    ty.run = 0;
    if (tsRunBtn) {
      tsRunBtn.textContent = 'Run';
      tsRunBtn.style.color = '';
    }
  };

  ty.finish = function (msg) {
    ty.stop();
    if (tsRunBtn) {
      tsRunBtn.textContent = 'Run';
      tsRunBtn.style.color = '';
    }
    if (msg) showToast(msg);
  };

  ty.arm = function () {
    if (ty.run === 1) {
      ty.finish('Fake Typer stopped.');
      return;
    }
    if (ty.run === 2) {
      ty.finish('Fake Typer cancelled.');
      return;
    }
    if (!ts.text) {
      showToast('Set some text first.');
      return;
    }

    ty.run = 2; // 2 = Armed and waiting for you to click a text field
    if (tsRunBtn) {
      tsRunBtn.textContent = 'Stop';
      tsRunBtn.style.color = '#e53e3e';
    }
    showToast('Click any typing space on the page to start...');

    var onPick = function (e) {
      if (ty.run !== 2) return;
      // Ignore clicks inside NovaScriptin's own UI
      if (e.target === host || host.contains(e.target)) return;

      // Let the browser focus the clicked element first, then check if it's editable
      setTimeout(function () {
        if (ty.run !== 2) return;
        var t = resolveEditTarget(document.activeElement) || resolveEditTarget(e.target);
        if (t && t.isConnected) {
          document.removeEventListener('pointerdown', onPick, true);
          ty._cancelPick = null;
          ty.start(t);
        }
      }, isGDoc ? 450 : 30);
    };

    document.addEventListener('pointerdown', onPick, true);
    ty._cancelPick = function () {
      document.removeEventListener('pointerdown', onPick, true);
    };
  };


  ty.start = function (targetEl) {
    ty.stop();
    if (typeof tsText !== 'undefined' && tsText) ts.text = tsText.value;
    var t = targetEl || resolveEditTarget(document.activeElement) || lastEdit;

    if (!t || !t.isConnected) {
      showToast('Click a text field on the page first.');
      return;
    }
    var text = ts.text;
    if (!text) {
      showToast('Set some text first.');
      return;
    }

    if (tsRunBtn) {
      tsRunBtn.textContent = 'Stop';
      tsRunBtn.style.color = '#e53e3e';
    }

    ty.focusT(t);
    if (!t._ownerDoc) {
      try {
        if (t.isContentEditable && !('value' in t)) {
          var sel = window.getSelection(), rg = document.createRange();
          rg.selectNodeContents(t);
          rg.collapse(false);
          sel.removeAllRanges();
          sel.addRange(rg);
        } else if ('value' in t) {
          t.setSelectionRange(t.value.length, t.value.length);
        }
      } catch (e) {}
    }

    ty.run = 1;
    var i = 0, back = 0, rewind = 0, notice = 0, erasing = false, skip = false;
    var minDelay = t._ownerDoc ? 45 : 10;
    var jitter = function (ms) { return Math.max(minDelay, ms * (0.6 + Math.random() * 0.8)); };
    var next = function (ms) { ty.t = setTimeout(step, ms); };

    var step = function () {
      if (!ty.run) return;
      if (!t.isConnected) { ty.finish('Fake Typer: field disappeared.'); return; }

      // Erasing a mistake
      if (erasing) {
        if (back > 0) {
          ty.back(t);
          back--;
          next(jitter(ts.speed * 0.6));
        } else {
          i -= rewind;
          rewind = 0;
          erasing = false;
          skip = true;
          next(jitter(ts.speed * 2));
        }
        return;
      }

      // Reached the end
      if (i >= text.length) {
        if (back > 0) { erasing = true; next(jitter(ts.speed * 4)); return; }
        if (ts.enter) ty.enter(t);
        ty.finish('Fake Typer done.');
        return;
      }

      var ch = text[i];

      // Still typing before noticing the mistake
      if (back > 0) {
        ty.put(t, ch);
        i++; back++; rewind++; notice--;
        if (notice <= 0) { erasing = true; next(jitter(ts.speed * 3)); }
        else next(jitter(ts.speed));
        return;
      }

      // Roll for a new mistake
      if (!skip && ts.rate > 0 && /[a-z]/i.test(ch) && Math.random() * 100 < ts.rate) {
        var r = Math.random();
        var canSwap = i + 1 < text.length && /[a-z]/i.test(text[i + 1]) && text[i + 1] !== ch;
        var nb = 0, rw = 0;
        if (r < 0.65 || (r >= 0.85 && !canSwap)) {          // wrong neighbouring key
          ty.put(t, near(ch)); i++; nb = 1; rw = 1;
        } else if (r < 0.85) {                              // doubled letter
          ty.put(t, ch); ty.put(t, ch); i++; nb = 1; rw = 0;
        } else {                                            // swapped letters
          ty.put(t, text[i + 1]); ty.put(t, ch); i += 2; nb = 2; rw = 2;
        }
        if (ts.fix) {
          back = nb; rewind = rw;
          notice = Math.floor(Math.random() * (ts.notice + 1));
          if (notice <= 0) { erasing = true; next(jitter(ts.speed * 3)); }
          else next(jitter(ts.speed));
        } else {
          next(jitter(ts.speed));
        }
        return;
      }

      // Normal character
      ty.put(t, ch);
      i++;
      skip = false;
      var d = ts.speed;
      if (ch === ' ' || /[.,!?;:]/.test(ch)) d *= 1.5;
      if (Math.random() < 0.03) d += ts.speed * 4; // occasional human hesitation
      next(jitter(d));
    };

    next(250);
  };

  feat.ty = function (on) {
    if (on) ty.start();
    else ty.stop();
  };

// ───────────────────────── Right-click settings popups ─────────────────────────
  var mkPop = function (title) {
    var x = el('button', { c: 'nova-cls', t: 'X' });
    var h = el('div', { c: 'nova-hdr' }, [el('span', { c: 'nova-ttl', style: 'font-size:14.5px', t: title }), x]);
    var body = el('div');
    var p = el('div', { c: 'nova-box nova-pop dark' }, [h, body]);
    x.onclick = function () { p.style.display = 'none'; };
    shadow.appendChild(p);
    drag(p, h);
    return { p: p, body: body };
  };
  var openPop = function (o, e) {
    var p = o.p;
    p.style.display = 'block';
    p.style.right = 'auto';
    p.style.bottom = 'auto';
    p.style.left = Math.max(10, Math.min(e.clientX + 12, window.innerWidth - p.offsetWidth - 10)) + 'px';
    p.style.top = Math.max(10, Math.min(e.clientY - 10, window.innerHeight - p.offsetHeight - 10)) + 'px';
  };
  var pSlider = function (name, min, max, val, unit, cb) {
    var l = el('label', { t: name + ': ' + val + unit });
    var i = el('input', { type: 'range', c: 'nova-rng', min: String(min), max: String(max), value: String(val) });
    i.oninput = function () {
      var v = +i.value;
      l.textContent = name + ': ' + v + unit;
      cb(v);
      saveSettings();
    };
    return el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [l, i]);
  };
  var pCheck = function (name, val, cb) {
    var i = el('input', { type: 'checkbox' });
    i.checked = val;
    i.onchange = function () { cb(i.checked); saveSettings(); };
    return el('label', { c: 'nova-chk' }, [i, el('span', { t: name })]);
  };
  var stopKeys = function (n) {
    n.onkeydown = function (e) { e.stopPropagation(); };
    n.onkeyup = function (e) { e.stopPropagation(); };
  };

  // Crosshair settings
  var xsPop = mkPop('Crosshair Settings');
  var xsColor = el('input', { type: 'color', c: 'nova-clr', value: xs.color });
  xsColor.oninput = function () { xs.color = xsColor.value; drawXh(); saveSettings(); };
  var xsStyle = el('select', { c: 'nova-select' }, [
    el('option', { value: 'cross', t: 'Cross' }),
    el('option', { value: 'crossdot', t: 'Cross + Dot' }),
    el('option', { value: 'tshape', t: 'T-Shape' }),
    el('option', { value: 'x', t: 'X' }),
    el('option', { value: 'dot', t: 'Dot' }),
    el('option', { value: 'circle', t: 'Circle' }),
    el('option', { value: 'circledot', t: 'Circle + Dot' }),
  ]);
  xsStyle.value = xs.style;
  xsStyle.onchange = function () { xs.style = xsStyle.value; drawXh(); saveSettings(); };
  [
    el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [el('label', { t: 'Color' }), xsColor]),
    el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [el('label', { t: 'Style' }), xsStyle]),
    pSlider('Size', 2, 40, xs.size, 'px', function (v) { xs.size = v; drawXh(); }),
    pSlider('Thickness', 1, 8, xs.thick, 'px', function (v) { xs.thick = v; drawXh(); }),
    pSlider('Gap', 0, 20, xs.gap, 'px', function (v) { xs.gap = v; drawXh(); }),
    pSlider('Opacity', 20, 100, xs.op, '%', function (v) { xs.op = v; drawXh(); }),
    pCheck('Dark outline', xs.outline, function (v) { xs.outline = v; drawXh(); }),
  ].forEach(function (n) { xsPop.body.appendChild(n); });

  // Fake typer settings
  var tsPop = mkPop('Fake Typer Settings');
  var tsRunBtn = el('button', { c: 'nova-kbtn', style: 'width:auto;padding:4px 10px;font-size:11.5px', t: 'Run' });
  tsRunBtn.onclick = function (e) {
    e.stopPropagation();
    ts.text = tsText.value; // Always grab the latest text from the box
    if (ty.run) {
      ty.finish('Fake Typer stopped.');
      return;
    }
    if (!ts.text) {
      showToast('Set some text first.');
      return;
    }


    ty.run = 2;
    tsRunBtn.textContent = 'Stop';
    tsRunBtn.style.color = '#e53e3e';
    showToast(isGDoc ? 'Docs: click in the document. Slides: double-click inside the text box.' : 'Click any typing space, Doc, or Slide text box to start...');

    var onPick = function (ev) {
      if (ty.run !== 2) return;
      if (ev.target === host || host.contains(ev.target)) return;

      clearTimeout(ty.pickT);
      ty.pickT = setTimeout(function () {
        if (ty.run !== 2) return;
        var t = resolveEditTarget(document.activeElement) || resolveEditTarget(ev.target);
        if (t && t.isConnected) {
          document.removeEventListener('pointerdown', onPick, true);
          ty._cancelPick = null;
          ty.start(t);
        }
      }, isGDoc ? 700 : 30);
    };

    document.addEventListener('pointerdown', onPick, true);
    ty._cancelPick = function () {
      clearTimeout(ty.pickT);
      document.removeEventListener('pointerdown', onPick, true);
    };
  };


  // Place "Run" in the top-right header right before the "X" button
  var tsHdr = tsPop.p.querySelector('.nova-hdr');
  var tsClose = tsHdr.querySelector('.nova-cls');
  var tsBtnWrap = el('div', { c: 'nova-hbtns' }, [tsRunBtn, tsClose]);
  tsHdr.appendChild(tsBtnWrap);

  // Sync the card toggle if the user clicks the X button on the popup
  tsClose.onclick = function () {
    tsPop.p.style.display = 'none';
    $('tg-ty').checked = false;
    ty.stop();
  };

  var tsText = el('textarea', { c: 'nova-ta', rows: 4, value: ts.text, placeholder: 'Text to type...' });
  tsText.oninput = function () { ts.text = tsText.value; saveSettings(); };
  stopKeys(tsText);
  [
    el('p', { c: 'nova-hint', t: 'Click "Run" at the top right, then click any typing space on the page. In Slides, double-click inside the text box.' }),
    el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [el('label', { t: 'Text to type' }), tsText]),
    pSlider('Speed', 20, 400, ts.speed, ' ms/char', function (v) { ts.speed = v; }),
    pSlider('Mistakes', 0, 30, ts.rate, '%', function (v) { ts.rate = v; }),
    pSlider('Notice after up to', 0, 4, ts.notice, ' chars', function (v) { ts.notice = v; }),
    pCheck('Fix mistakes (backspace)', ts.fix, function (v) { ts.fix = v; }),
    pCheck('Press Enter when done', ts.enter, function (v) { ts.enter = v; }),
  ].forEach(function (n) { tsPop.body.appendChild(n); });

  // Open/close the Fake Typer overlay when the main switch is toggled
  feat.ty = function (on) {
    if (on) {
      tsPop.p.style.display = 'block';
      tsPop.p.style.right = '20px';
      tsPop.p.style.top = '90px';
      tsPop.p.style.left = 'auto';
      tsPop.p.style.bottom = 'auto';
    } else {
      tsPop.p.style.display = 'none';
      ty.stop();
    }
  };


  // ───────────────────────── Custom Cursor (computer only) ─────────────────────────
  var cc = { style: 'ringdot', color: '#ffffff', size: 26, op: 100, smooth: 25, press: true, hide: true, emoji: '🎯', x: 0, y: 0, down: 0, raf: 0, on: 0 };
  mergeSaved(cc, savedSet.cc, CC_K);
  var curEl = el('div', { id: 'nova-cur' });
  shadow.appendChild(curEl);
  var curPageStyle = null, curShadowStyle = null;
  var escT = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

  var drawCur = function () {
      var s = cc.size, c = cc.color, stl = cc.style;
    
      curEl.replaceChildren();
    
      var wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;opacity:' + (cc.op / 100) + ';filter:drop-shadow(0 0 1px rgba(0,0,0,.6));';
    
      var addCircle = function (d, fill, stroke) {
        var el = document.createElement('div');
        el.style.cssText = 'position:absolute;left:0;top:0;transform:translate(-50%,-50%);width:' + d + 'px;height:' + d + 'px;border-radius:50%;box-sizing:content-box;' +
          (fill ? 'background:' + fill + ';' : '') +
          (stroke ? 'border:' + stroke + ';' : '');
        wrap.appendChild(el);
      };
    
      if (stl === 'dot') {
        addCircle(Math.max(3, s / 4) * 2, c, null);
      } else if (stl === 'ring' || stl === 'ringdot') {
        addCircle(s, null, '2px solid ' + c);
        if (stl === 'ringdot') {
          addCircle(5, c, null);
        }
      } else if (stl === 'cross') {
        var hLine = document.createElement('div');
        hLine.style.cssText = 'position:absolute;left:0;top:0;transform:translate(-50%,-50%);width:' + s + 'px;height:2px;background:' + c + ';';
        var vLine = document.createElement('div');
        vLine.style.cssText = 'position:absolute;left:0;top:0;transform:translate(-50%,-50%);width:2px;height:' + s + 'px;background:' + c + ';';
        wrap.appendChild(hLine);
        wrap.appendChild(vLine);
      } else if (stl === 'arrow') {
        var arrow = document.createElement('div');
        arrow.style.cssText = 'position:absolute;left:0;top:0;width:' + s + 'px;height:' + s + 'px;background:' + c + ';clip-path:polygon(0% 0%, 0% 85%, 20% 66%, 34% 100%, 50% 93%, 36% 60%, 64% 60%);';
        wrap.appendChild(arrow);
      } else if (stl === 'emoji') {
        var txt = document.createElement('div');
        txt.style.cssText = 'position:absolute;left:0;top:0;transform:translate(-50%,-50%);font-size:' + s + 'px;line-height:1;user-select:none;';
        txt.textContent = cc.emoji || '🎯';
        wrap.appendChild(txt);
      }
    
      curEl.appendChild(wrap);
    };
  drawCur();

  var curHide = function (hide) {
    if (curPageStyle) { curPageStyle.remove(); curPageStyle = null; }
    if (curShadowStyle) { curShadowStyle.remove(); curShadowStyle = null; }
    if (!hide) return;
    curPageStyle = document.createElement('style');
    curPageStyle.textContent = 'html,html *{cursor:none !important}';
    document.head.appendChild(curPageStyle);
    curShadowStyle = document.createElement('style');
    curShadowStyle.textContent = '*{cursor:none !important}';
    shadow.appendChild(curShadowStyle);
  };

  var curLoop = function () {
    if (!cc.on) return;
    var k = 1 - (cc.smooth / 100) * 0.92;
    cc.x += (st.x - cc.x) * k;
    cc.y += (st.y - cc.y) * k;
    curEl.style.transform = 'translate(' + cc.x + 'px,' + cc.y + 'px) scale(' + (cc.down && cc.press ? 0.7 : 1) + ')';
    cc.raf = requestAnimationFrame(curLoop);
  };
  cc.dn = function () { cc.down = 1; };
  cc.upf = function () { cc.down = 0; };
  cc.lv = function () { curEl.style.display = 'none'; };
  cc.en = function () { if (cc.on) curEl.style.display = 'block'; };

  feat.cur = function (on) {
    cc.on = 0;
    cancelAnimationFrame(cc.raf);
    document.removeEventListener('mousedown', cc.dn, true);
    document.removeEventListener('mouseup', cc.upf, true);
    document.documentElement.removeEventListener('mouseleave', cc.lv);
    document.documentElement.removeEventListener('mouseenter', cc.en);
    curHide(false);
    curEl.style.display = 'none';
    if (!on) return;
    if (isTouch) {
      $('tg-cur').checked = false;
      showToast('Custom Cursor only works on computer.');
      return;
    }
    cc.on = 1;
    cc.x = st.x;
    cc.y = st.y;
    drawCur();
    curEl.style.display = 'block';
    document.addEventListener('mousedown', cc.dn, true);
    document.addEventListener('mouseup', cc.upf, true);
    document.documentElement.addEventListener('mouseleave', cc.lv);
    document.documentElement.addEventListener('mouseenter', cc.en);
    curHide(cc.hide);
    curLoop();
  };

  var curPop = mkPop('Cursor Settings');
  var curColor = el('input', { type: 'color', c: 'nova-clr', value: cc.color });
  curColor.oninput = function () { cc.color = curColor.value; drawCur(); saveSettings(); };
  var curStyle = el('select', { c: 'nova-select' }, [
    el('option', { value: 'ringdot', t: 'Ring + Dot' }),
    el('option', { value: 'ring', t: 'Ring' }),
    el('option', { value: 'dot', t: 'Dot' }),
    el('option', { value: 'cross', t: 'Cross' }),
    el('option', { value: 'arrow', t: 'Arrow' }),
    el('option', { value: 'emoji', t: 'Emoji' }),
  ]);
  curStyle.value = cc.style;
  curStyle.onchange = function () { cc.style = curStyle.value; drawCur(); saveSettings(); };
  var curEmoji = el('input', { type: 'text', c: 'nova-in', value: cc.emoji, maxLength: 8, placeholder: 'Emoji / character' });
  curEmoji.oninput = function () { cc.emoji = curEmoji.value; drawCur(); saveSettings(); };
  stopKeys(curEmoji);
  [
    el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [el('label', { t: 'Style' }), curStyle]),
    el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [el('label', { t: 'Color' }), curColor]),
    el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [el('label', { t: 'Emoji (for Emoji style)' }), curEmoji]),
    pSlider('Size', 8, 64, cc.size, 'px', function (v) { cc.size = v; drawCur(); }),
    pSlider('Opacity', 20, 100, cc.op, '%', function (v) { cc.op = v; drawCur(); }),
    pSlider('Smoothing', 0, 90, cc.smooth, '%', function (v) { cc.smooth = v; }),
    pCheck('Shrink when clicking', cc.press, function (v) { cc.press = v; }),
    pCheck('Hide system cursor', cc.hide, function (v) { cc.hide = v; if (cc.on) curHide(v); }),
  ].forEach(function (n) { curPop.body.appendChild(n); });

  $('tg-cur').parentNode.oncontextmenu = function (e) {
    e.preventDefault();
    if (isTouch) { showToast('Custom Cursor only works on computer.'); return; }
    openPop(curPop, e);
  };

  // Right-click the switches to open settings
  $('tg-xh').parentNode.oncontextmenu = function (e) { e.preventDefault(); openPop(xsPop, e); };

  // ───────────────────────── Destroy confirm, hub ghost button, Timer, Screen Time ─────────────────────────
  css.textContent +=
    '.nova-fab.ghost{background:transparent;box-shadow:none;border:1px dashed var(--sub);color:var(--sub);opacity:.4;transition:opacity .2s}.nova-fab.ghost:hover{opacity:1}' +
    '#nova-cfm{position:fixed;left:0;top:0;right:0;bottom:0;z-index:1000010;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.45);pointer-events:auto}' +
    '.nova-cfm-box{width:min(86vw,300px);padding:20px;border-radius:20px;box-shadow:8px 8px 16px var(--s1),-8px -8px 16px var(--s2);animation:nPop .25s ease forwards}' +
    '#nova-tmr{position:fixed;top:130px;left:20px;width:230px;padding:14px;border-radius:18px;box-shadow:7px 7px 14px var(--s1),-7px -7px 14px var(--s2);z-index:999999;display:none;animation:nPop .3s ease forwards}' +
    '.tmr-disp{font-family:monospace;font-size:30px;font-weight:800;text-align:center;margin:2px 0 12px}.tmr-row{display:flex;gap:6px;margin-bottom:10px}' +
    '#nova-scr{position:fixed;top:130px;right:20px;padding:10px 14px;border-radius:14px;box-shadow:6px 6px 12px var(--s1),-6px -6px 12px var(--s2);font-size:12px;font-weight:700;line-height:1.6;z-index:999998;display:none;cursor:grab;touch-action:none;animation:nPop .3s ease forwards}';

  // Confirm dialog
  var cfm = el('div', { id: 'nova-cfm' });
  var cfmTitle = el('div', { c: 'nova-ttl', style: 'margin-bottom:8px' });
  var cfmMsg = el('p', { style: 'margin:0 0 16px;font-size:12.5px;line-height:1.45;color:var(--sub)' });
  var cfmOk = el('button', { c: 'nova-kbtn', style: 'color:#e53e3e' });
  var cfmNo = el('button', { c: 'nova-kbtn', t: 'Cancel' });
  var cfmBox = el('div', { c: 'nova-box nova-cfm-box dark' }, [cfmTitle, cfmMsg, el('div', { style: 'display:flex;gap:10px' }, [cfmOk, cfmNo])]);
  cfm.appendChild(cfmBox);
  shadow.appendChild(cfm);
  var askConfirm = function (title, msg, okLabel, onOk) {
    cfmTitle.textContent = title;
    cfmMsg.textContent = msg;
    cfmOk.textContent = okLabel;
    cfm.style.display = 'flex';
    cfmOk.onclick = function () { cfm.style.display = 'none'; onOk(); };
    cfmNo.onclick = function () { cfm.style.display = 'none'; };
  };
  cfm.onclick = function (e) { if (e.target === cfm) cfm.style.display = 'none'; };

  // Transparent buttons toggle (Settings tab)
  var fabList = [];
  var tbOn = function () { var t = $('tg-tb'); return !t || t.checked; };
  var applyGhost = function () {
    var g = tbOn();
    fabList.forEach(function (b) { b.classList.toggle('ghost', g); });
  };
  $('tg-tb').addEventListener('change', applyGhost);
  $('tg-tb').addEventListener('change', saveSettings);

  // Floating button: drag to move, tap to trigger (used for the on-screen buttons and the hub ghost button)
  var mkFab = function (label, top, onTap) {
    var b = el('div', { c: 'nova-box nova-fab dark', t: label });
    b.style.left = Math.max(0, window.innerWidth - 60) + 'px';
    b.style.top = top + 'px';
    shadow.appendChild(b);
    dragBoxes.push(b);
    fabList.push(b);
    b.classList.toggle('ghost', tbOn());
    var sx = 0, sy = 0, mv = 0, dn = 0, ox = 0, oy = 0;
    b.onpointerdown = function (e) {
      dn = 1; mv = 0; sx = e.clientX; sy = e.clientY;
      var r = b.getBoundingClientRect();
      ox = e.clientX - r.left;
      oy = e.clientY - r.top;
      try { b.setPointerCapture(e.pointerId); } catch (x) {}
    };
    b.onpointermove = function (e) {
      if (!dn) return;
      if (!mv && Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 8) mv = 1;
      if (mv) {
        b.style.left = Math.max(0, Math.min(window.innerWidth - 48, e.clientX - ox)) + 'px';
        b.style.top = Math.max(0, Math.min(window.innerHeight - 48, e.clientY - oy)) + 'px';
      }
    };
    b.onpointerup = function () {
      if (dn && !mv) onTap();
      dn = 0;
    };
    b.onpointercancel = function () { dn = 0; };
    return b;
  };

  // Transparent "hub" button on desktop when the hub keybind is turned off (and floating buttons are off)
  var hubGhost = null;
  if (!isTouch) {
    hubGhost = mkFab('hub', 12, function () {
      hub.style.display = hub.style.display === 'none' ? 'flex' : 'none';
    });
    hubGhost.style.left = '12px';
  }
  syncHubGhost = function () {
    if (hubGhost) hubGhost.style.display = (!st.hubKey && !st.fb) ? 'flex' : 'none';
  };
  syncHubGhost();

  // ----- Saved data (localStorage of the site Nova is running on) -----
  var TKEY = 'novascriptin:timer', SKEY = 'novascriptin:screentime';
  var lsGet = function (k) {
    try { var v = window.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  };
  var lsSet = function (k, v) {
    try { window.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  };
  var lsOk = lsSet('novascriptin:test', 1);
  var warnedLs = 0;
  var checkLs = function () {
    if (!lsOk && !warnedLs) { warnedLs = 1; showToast("This site blocks storage, so timer/screen time won't be saved."); }
  };
  var pad2 = function (n) { return n < 10 ? '0' + n : '' + n; };
  var fmtT = function (s) {
    s = Math.max(0, Math.round(s));
    return pad2(Math.floor(s / 3600)) + ':' + pad2(Math.floor(s % 3600 / 60)) + ':' + pad2(s % 60);
  };
  var fmtD = function (s) {
    s = Math.floor(s);
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
    return (h ? h + 'h ' : '') + (h || m ? m + 'm ' : '') + (s % 60) + 's';
  };

  // ----- Beep -----
  var audioCtx = null;
  var unlockAudio = function () {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) {}
  };
  var beep = function (freq, dur) {
    try {
      unlockAudio();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.value = freq;
      g.gain.value = 0.2;
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  };

  // ----- Timer -----
  var tm = { state: 'idle', dur: 300, left: 300, endAt: 0, iv: 0, beepIv: 0, ringTo: 0, ringing: 0 };
  var tmrLbl = $('tmr-lbl');
  var tmrDefault = tmrLbl.textContent;
  var stopKeys2 = function (n) {
    n.onkeydown = function (e) { e.stopPropagation(); };
    n.onkeyup = function (e) { e.stopPropagation(); };
  };
  var tmrDisp = el('div', { c: 'tmr-disp', t: '00:05:00' });
  var inH = el('input', { type: 'number', c: 'nova-in', min: '0', max: '99', value: '0' });
  var inM = el('input', { type: 'number', c: 'nova-in', min: '0', max: '999', value: '5' });
  var inS = el('input', { type: 'number', c: 'nova-in', min: '0', max: '59', value: '0' });
  [inH, inM, inS].forEach(stopKeys2);
  var tCol = function (l, i) { return el('div', { c: 'nova-col' }, [el('label', { t: l }), i]); };
  var tmrMain = el('button', { c: 'nova-kbtn', t: 'Start' });
  var tmrReset = el('button', { c: 'nova-kbtn', t: 'Reset' });
  var tmrStopBtn = el('button', { c: 'nova-kbtn', style: 'display:none;margin-top:10px;color:#e53e3e', t: 'Stop beeping' });
  var tmrX = el('button', { c: 'nova-cls', t: 'X' });
  var tmrHdr = el('div', { c: 'nova-hdr' }, [el('span', { c: 'nova-ttl', style: 'font-size:14.5px', t: 'Timer' }), tmrX]);
  var tmrOvl = el('div', { id: 'nova-tmr', c: 'nova-box dark' }, [
    tmrHdr,
    tmrDisp,
    el('div', { c: 'tmr-row' }, [tCol('hr', inH), tCol('min', inM), tCol('sec', inS)]),
    el('div', { c: 'tmr-row' }, [tmrMain, tmrReset]),
    tmrStopBtn,
  ]);
  shadow.appendChild(tmrOvl);
  drag(tmrOvl, tmrHdr);

  var readIn = function () {
    var h = Math.min(99, Math.max(0, parseInt(inH.value, 10) || 0));
    var m = Math.min(999, Math.max(0, parseInt(inM.value, 10) || 0));
    var s = Math.min(59, Math.max(0, parseInt(inS.value, 10) || 0));
    return h * 3600 + m * 60 + s;
  };
  var tmrRemain = function () { return Math.max(0, (tm.endAt - Date.now()) / 1000); };
  var tmrSave = function () {
    lsSet(TKEY, { state: tm.state, dur: tm.dur, left: tm.left, endAt: tm.endAt, h: inH.value, m: inM.value, s: inS.value });
  };
  var tmrRender = function () {
    var shown = tm.state === 'running' ? tmrRemain() : tm.left;
    tmrDisp.textContent = fmtT(shown);
    tmrMain.textContent = tm.state === 'running' ? 'Pause' : tm.state === 'paused' ? 'Resume' : 'Start';
    tmrLbl.textContent = tm.state === 'idle' ? tmrDefault
      : tm.state === 'running' ? 'Running: ' + fmtT(shown) + ' left'
      : tm.state === 'paused' ? 'Paused: ' + fmtT(shown) + ' left'
      : 'Finished!';
  };
  var stopRing = function () {
    clearInterval(tm.beepIv);
    clearTimeout(tm.ringTo);
    tm.ringing = 0;
    tmrStopBtn.style.display = 'none';
  };
  var ring = function () {
    stopRing();
    tm.ringing = 1;
    tmrStopBtn.style.display = 'block';
    var pat = function () {
      beep(880, 0.18);
      setTimeout(function () { beep(880, 0.18); }, 250);
      setTimeout(function () { beep(1175, 0.35); }, 500);
      try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
    };
    pat();
    tm.beepIv = setInterval(pat, 1500);
    tm.ringTo = setTimeout(stopRing, 60000); // auto-stop after a minute
  };
  var tmrFinish = function () {
    clearInterval(tm.iv);
    tm.state = 'done';
    tm.left = 0;
    tm.endAt = 0;
    tmrSave();
    $('tg-tmr').checked = true; // pop the timer open so you can see/stop it
    tmrOvl.style.display = 'block';
    tmrRender();
    showToast('Timer finished!');
    ring();
  };
  var tmrTick = function () {
    if (tm.state !== 'running') return;
    if (tmrRemain() <= 0) tmrFinish();
    else tmrRender();
  };
  var tmrRun = function () {
    clearInterval(tm.iv);
    tm.iv = setInterval(tmrTick, 250);
  };

  tmrMain.onclick = function () {
    unlockAudio();
    checkLs();
    if (tm.state === 'running') {
      tm.left = tmrRemain();
      tm.state = 'paused';
      tm.endAt = 0;
      clearInterval(tm.iv);
    } else if (tm.state === 'paused') {
      tm.state = 'running';
      tm.endAt = Date.now() + tm.left * 1000;
      tmrRun();
    } else {
      stopRing();
      var d = readIn();
      if (d <= 0) { showToast('Set a time first.'); return; }
      tm.dur = d;
      tm.left = d;
      tm.state = 'running';
      tm.endAt = Date.now() + d * 1000;
      tmrRun();
    }
    tmrSave();
    tmrRender();
  };
  tmrReset.onclick = function () {
    stopRing();
    clearInterval(tm.iv);
    tm.state = 'idle';
    tm.dur = readIn();
    tm.left = tm.dur;
    tm.endAt = 0;
    tmrSave();
    tmrRender();
  };
  tmrStopBtn.onclick = stopRing;
  tmrX.onclick = function () { $('tg-tmr').checked = false; feat.tmr(0); };
  [inH, inM, inS].forEach(function (i) {
    i.oninput = function () {
      if (tm.state === 'idle' || tm.state === 'done') {
        tm.state = 'idle';
        tm.left = readIn();
        tm.dur = tm.left;
        tmrSave();
        tmrRender();
      }
    };
  });

  // restore a saved timer for this site
  (function () {
    var sv = lsGet(TKEY);
    if (!sv) { tm.left = readIn(); tmrRender(); return; }
    inH.value = sv.h || '0';
    inM.value = sv.m || '0';
    inS.value = sv.s || '0';
    tm.dur = sv.dur || readIn();
    if (sv.state === 'running' && sv.endAt) {
      tm.endAt = sv.endAt;
      if (sv.endAt > Date.now()) { tm.state = 'running'; tmrRun(); }
      else { tm.state = 'running'; setTimeout(tmrFinish, 900); } // finished while Nova wasn't open
    } else if (sv.state === 'paused') {
      tm.state = 'paused';
      tm.left = sv.left || 0;
    } else {
      tm.state = 'idle';
      tm.left = readIn();
    }
    tmrRender();
  })();

  feat.tmr = function (on) {
    tmrOvl.style.display = on ? 'block' : 'none';
    if (on) { checkLs(); tmrRender(); }
  };
  feat._tmrStop = function () { // used when Nova is destroyed: keep the saved state, stop the ticking
    tmrSave();
    clearInterval(tm.iv);
    stopRing();
  };

  // ----- Screen Time -----
  var sc = { iv: 0, last: 0, ticks: 0, data: { days: {}, total: 0 } };
  var scLbl = $('scr-lbl');
  var scDefault = scLbl.textContent;
  var scL1 = el('div'), scL2 = el('div'), scL3 = el('div');
  var scOvl = el('div', { id: 'nova-scr', c: 'nova-box dark' }, [scL1, scL2, scL3]);
  shadow.appendChild(scOvl);
  drag(scOvl, scOvl);
  var dayKey = function (t) {
    var d = new Date(t || Date.now());
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  };
  var scLoad = function () {
    var sv = lsGet(SKEY);
    if (sv && sv.days) sc.data = { days: sv.days, total: sv.total || 0 };
  };
  var scSave = function () {
    var keys = Object.keys(sc.data.days).sort();
    while (keys.length > 60) delete sc.data.days[keys.shift()]; // keep the last 60 days
    lsSet(SKEY, sc.data);
  };
  var scWeek = function () {
    var sum = 0;
    for (var i = 0; i < 7; i++) sum += sc.data.days[dayKey(Date.now() - i * 864e5)] || 0;
    return sum;
  };
  var scRender = function () {
    var today = sc.data.days[dayKey()] || 0;
    scL1.textContent = 'Today: ' + fmtD(today);
    scL2.textContent = 'Last 7 days: ' + fmtD(scWeek());
    scL3.textContent = 'Total: ' + fmtD(sc.data.total);
    scLbl.textContent = sc.iv ? 'Today ' + fmtD(today) + ' | Total ' + fmtD(sc.data.total) : scDefault;
  };
  var scTick = function () {
    var now = Date.now();
    var dt = Math.min(5, (now - sc.last) / 1000);
    sc.last = now;
    if (document.visibilityState === 'visible') {
      var k = dayKey();
      sc.data.days[k] = (sc.data.days[k] || 0) + dt;
      sc.data.total += dt;
    }
    sc.ticks++;
    if (sc.ticks % 5 === 0) scSave();
    scRender();
  };
  var scOnHide = function () { scSave(); };
  feat.scr = function (on) {
    clearInterval(sc.iv);
    sc.iv = 0;
    window.removeEventListener('pagehide', scOnHide);
    document.removeEventListener('visibilitychange', scOnHide);
    scOvl.style.display = on ? 'block' : 'none';
    if (on) {
      checkLs();
      scLoad();
      sc.last = Date.now();
      sc.iv = setInterval(scTick, 1000);
      window.addEventListener('pagehide', scOnHide);
      document.addEventListener('visibilitychange', scOnHide);
    } else {
      scSave();
    }
    scRender();
  };
  $('btn-scrreset').onclick = function () {
    askConfirm('Reset screen time?', 'This clears the saved screen time for this site.', 'Reset', function () {
      sc.data = { days: {}, total: 0 };
      scSave();
      scRender();
      showToast('Screen time reset.');
    });
  };
  scLoad();
  scRender();
  
    // ───────────────────────── Macros (record / replay mouse + keyboard) ─────────────────────────
  css.textContent +=
    '#nova-recbar{position:fixed;top:12px;right:12px;display:none;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;box-shadow:6px 6px 12px var(--s1),-6px -6px 12px var(--s2);z-index:1000020;animation:nPop .3s ease forwards}' +
    '#nova-mcur{position:fixed;left:0;top:0;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;border:2px solid #ed8936;background:rgba(237,137,54,.35);z-index:1000004;pointer-events:none;display:none}' +
    '.nova-mac-row{display:flex;gap:4px;align-items:center}' +
    '#nova-mac-ovl{position:fixed;top:90px;left:20px;width:265px;max-height:80vh;overflow-y:auto;padding:16px;border-radius:18px;box-shadow:7px 7px 14px var(--s1),-7px -7px 14px var(--s2);z-index:999999;display:none;animation:nPop .3s ease forwards}' +
    '@media (max-width:640px){#nova-mac-ovl{width:min(70vw,265px)}}';

  var MKEY = 'novascriptin:macros';
  var MB = [1, 4, 2, 8, 16]; // MouseEvent.buttons bit for button 0..4
  var macros = [];
  var mrun = {}; // running macros by id
  var mc = { rec: 0, ev: [], t0: 0, iv: 0, lm: 0, lx: -1, ly: -1, prev: null, ax: 0, ay: 0, at: 0 };

  var macSave = function () {
    try {
      window.localStorage.setItem(MKEY, JSON.stringify(macros.map(function (m) {
        return { id: m.id, name: m.name, ev: m.ev, key: m.key, loop: !!m.loop, speed: m.speed || 1, dur: m.dur };
      })));
    } catch (e) { showToast("Couldn't save macros (storage full or blocked on this site)."); }
  };
  try {
    var mvSaved = JSON.parse(window.localStorage.getItem(MKEY));
    if (Array.isArray(mvSaved)) mvSaved.forEach(function (m) {
      if (m && typeof m.name === 'string' && Array.isArray(m.ev)) {
        macros.push({
          id: String(m.id || Date.now().toString(36) + Math.random().toString(36).slice(2, 6)),
          name: m.name, ev: m.ev, key: typeof m.key === 'string' ? m.key : '', loop: !!m.loop, speed: +m.speed > 0 ? +m.speed : 1, dur: +m.dur || 0
        });
      }
    });
  } catch (e) {}

  // ----- UI: its own Macros panel (switched on from the Macros card in the Scripts tab) -----
  var mcur = el('div', { id: 'nova-mcur' });
  shadow.appendChild(mcur);
  var recTime = el('span', { style: 'font-family:monospace;font-size:13px;font-weight:800', t: '0:00' });
  var recEnd = el('button', { c: 'nova-kbtn', style: 'width:auto;padding:6px 14px;color:#e53e3e', t: 'End' });
  var recBar = el('div', { id: 'nova-recbar', c: 'nova-box dark' }, [
    el('span', { style: 'color:#e53e3e;font-size:13px;font-weight:800', t: '\u25CF REC' }), recTime, recEnd
  ]);
  shadow.appendChild(recBar);
  var macRecBtn = el('button', { c: 'nova-kbtn', t: '\u25CF Record macro' });
  var macList = el('div', { style: 'display:flex;flex-direction:column;gap:6px;max-height:170px;overflow-y:auto;margin-top:8px;padding:2px' });
  var macHdr = el('div', { c: 'nova-hdr' }, [el('span', { c: 'nova-ttl', style: 'font-size:14.5px', t: 'Macros' })]);
  var macOvl = el('div', { id: 'nova-mac-ovl', c: 'nova-box dark' }, [macHdr, macRecBtn, macList]);
  shadow.appendChild(macOvl);
  drag(macOvl, macHdr);
  var tgMac = $('tg-mac');

  // ----- Playback helpers -----
  var macTarget = function (x, y) {
    var lock = document.pointerLockElement; // while the mouse is locked, the browser sends everything to the locked element
    if (lock && lock !== host) return { element: lock, doc: document, win: window, cx: x, cy: y, frame: false, cross: false };
    var root = document.elementFromPoint(x, y);
    if (!root || root === host || host.contains(root)) return null;
    var d = getDeepTargetData(x, y);
    if (d.cross) { warnFrame(); return null; }
    return d.element ? d : null;
  };
  var macProps = function (d, b, buttons) {
    return { bubbles: true, cancelable: true, composed: true, view: d.win, clientX: d.cx, clientY: d.cy, button: b, buttons: buttons };
  };
  var macHeld = function (r) {
    var n = 0;
    Object.keys(r.held).forEach(function (b) { n |= MB[b] || 0; });
    return n;
  };
  var macPtr = function (d, type, p) {
    if (d.win.PointerEvent) d.element.dispatchEvent(new d.win.PointerEvent(type, Object.assign({ pointerId: 1, pointerType: 'mouse', isPrimary: true }, p)));
  };
  var macMouse = function (d, type, p) {
    return d.element.dispatchEvent(new d.win.MouseEvent(type, p));
  };
  var macCur = function (x, y) {
    mcur.style.display = 'block';
    mcur.style.transform = 'translate(' + x + 'px,' + y + 'px)';
  };
  var macMove = function (r, x, y) {
    r.x = x;
    r.y = y;
    macCur(x, y);
    var d = macTarget(x, y);
    if (!d) return null;
    if (d.element !== r.hover) {
      var prevEl = r.hover && r.hover.isConnected ? r.hover : null;
      if (prevEl) {
        try { prevEl.dispatchEvent(new d.win.MouseEvent('mouseout', { bubbles: true, cancelable: true, composed: true, view: d.win, relatedTarget: d.element })); } catch (e) {}
      }
      d.element.dispatchEvent(new d.win.MouseEvent('mouseover', { bubbles: true, cancelable: true, composed: true, view: d.win, clientX: d.cx, clientY: d.cy, relatedTarget: prevEl }));
      r.hover = d.element;
    }
    var p = macProps(d, 0, macHeld(r));
    macPtr(d, 'pointermove', p);
    macMouse(d, 'mousemove', p);
    return d;
  };
  // Relative movement for a locked mouse (what games read through movementX / movementY)
  var macMoveRel = function (r, dx, dy) {
    var lock = document.pointerLockElement;
    if (!lock || lock === host) {
      if (!r.warnLock) {
        r.warnLock = 1;
        showToast("This macro has locked-mouse movement but the pointer isn't locked. Click the game to lock it, then run the macro.");
      }
      return;
    }
    var d = { element: lock, doc: document, win: window, cx: r.x || Math.round(window.innerWidth / 2), cy: r.y || Math.round(window.innerHeight / 2) };
    var p = Object.assign(macProps(d, 0, macHeld(r)), { movementX: dx, movementY: dy });
    macPtr(d, 'pointermove', p);
    macMouse(d, 'mousemove', p);
  };
  var macScroll = function (node, dx, dy) {
    for (var n = node; n && n.nodeType === 1 && n !== document.body && n !== document.documentElement; n = n.parentElement) {
      var cs = getComputedStyle(n);
      var cy = /(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight;
      var cx = /(auto|scroll)/.test(cs.overflowX) && n.scrollWidth > n.clientWidth;
      if (cy || cx) { n.scrollBy(cx ? dx : 0, cy ? dy : 0); return; }
    }
  };
  var macDown = function (r, ev) {
    var d = macMove(r, ev.x, ev.y);
    if (!d) return;
    var b = ev.b || 0;
    r.held[b] = 1;
    r.downEl[b] = d.element;
    var p = macProps(d, b, macHeld(r));
    macPtr(d, 'pointerdown', p);
    var ok = macMouse(d, 'mousedown', p);
    if (ok && b === 0) {
      // like a real click: focus what was clicked (or drop focus)
      var f = d.element.closest ? d.element.closest('input,textarea,select,button,a[href],summary,[tabindex],[contenteditable=""],[contenteditable="true"]') : null;
      var cur = d.doc.activeElement;
      if (f && f.focus) {
        if (f !== cur) {
          f.focus();
          if (/^(INPUT|TEXTAREA)$/.test(f.tagName)) { try { f.setSelectionRange(f.value.length, f.value.length); } catch (e) {} }
        }
      } else if (cur && cur !== d.doc.body && cur !== host && cur.blur) {
        cur.blur();
      }
    }
  };
  var macUp = function (r, ev) {
    var d = macMove(r, ev.x, ev.y);
    var b = ev.b || 0;
    delete r.held[b];
    var down = r.downEl[b];
    if (!d) return;
    var p = macProps(d, b, macHeld(r));
    macPtr(d, 'pointerup', p);
    macMouse(d, 'mouseup', p);
    var same = down && (down === d.element || (down.contains && down.contains(d.element)) || (d.element.contains && d.element.contains(down)));
    if (!same || ev.nc) return;
    var cp = Object.assign({ detail: 1 }, p);
    if (b === 0) macMouse(d, 'click', cp);
    else if (b === 1) macMouse(d, 'auxclick', cp);
    else if (b === 2) macMouse(d, 'contextmenu', cp);
  };
  var macWheel = function (r, ev) {
    var d = macMove(r, ev.x, ev.y);
    if (!d) return;
    var ok = d.element.dispatchEvent(new d.win.WheelEvent('wheel', Object.assign(macProps(d, 0, macHeld(r)), { deltaX: ev.dx || 0, deltaY: ev.dy || 0, deltaMode: 0 })));
    if (ok) macScroll(d.element, ev.dx || 0, ev.dy || 0); // page scrolling itself is replayed by the recorded scroll positions
  };

  // Keyboard: goes to whatever is focused right now
  var macActive = function () {
    var a = document.activeElement;
    if (!a || a === host) return document.body;
    for (var i = 0; i < 6; i++) {
      if (a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
      else if (a.tagName === 'IFRAME') {
        try {
          var ia = a.contentDocument && a.contentDocument.activeElement;
          if (ia) a = ia; else break;
        } catch (e) { break; }
      } else break;
    }
    return a;
  };
  var macEditable = function (a) {
    if (!a || a.nodeType !== 1 || a.disabled || a.readOnly) return false;
    if (a.tagName === 'TEXTAREA') return true;
    if (a.tagName === 'INPUT') return /^(text|search|email|url|tel|password|number)?$/i.test(a.type);
    return !!a.isContentEditable;
  };
  var macInsert = function (a, ch) {
    if (!macEditable(a)) return;
    var ok = false;
    try { ok = a.ownerDocument.execCommand('insertText', false, ch); } catch (e) {}
    if (!ok && 'value' in a) {
      var s = a.selectionStart, n = a.selectionEnd;
      if (typeof s !== 'number') { ty.setVal(a, a.value + ch); return; }
      ty.setVal(a, a.value.slice(0, s) + ch + a.value.slice(n));
      try { a.setSelectionRange(s + ch.length, s + ch.length); } catch (e) {}
    }
  };
  var macDel = function (a, fwd) {
    if (!macEditable(a)) return;
    var ok = false;
    try { ok = a.ownerDocument.execCommand(fwd ? 'forwardDelete' : 'delete', false, null); } catch (e) {}
    if (!ok && 'value' in a) {
      var s = a.selectionStart, n = a.selectionEnd;
      if (typeof s !== 'number') { if (!fwd) ty.setVal(a, a.value.slice(0, -1)); return; }
      if (s === n) { if (fwd) n++; else if (s > 0) s--; }
      ty.setVal(a, a.value.slice(0, s) + a.value.slice(n));
      try { a.setSelectionRange(s, s); } catch (e) {}
    }
  };

  // Selection + clipboard (Ctrl+A / C / X / V, undo / redo)
  var macSelText = function (a) {
    try {
      if ('value' in a && typeof a.selectionStart === 'number') return a.value.slice(a.selectionStart, a.selectionEnd);
    } catch (e) {}
    var w = (a.ownerDocument && a.ownerDocument.defaultView) || window;
    return String(w.getSelection ? w.getSelection() : '');
  };
  var macSelectAll = function (a) {
    try {
      if ((a.tagName === 'INPUT' || a.tagName === 'TEXTAREA') && typeof a.select === 'function') { a.select(); return; }
    } catch (e) {}
    var d = a.ownerDocument || document, ok = false;
    try { ok = d.execCommand('selectAll'); } catch (e) {}
    if (!ok) { try { d.defaultView.getSelection().selectAllChildren(d.body); } catch (e) {} }
  };
  var macDelSel = function (a) {
    if (!macEditable(a)) return;
    if ('value' in a && typeof a.selectionStart === 'number') {
      var s = a.selectionStart, n = a.selectionEnd;
      if (s === n) return;
      ty.setVal(a, a.value.slice(0, s) + a.value.slice(n));
      try { a.setSelectionRange(s, s); } catch (e) {}
    } else {
      try { a.ownerDocument.execCommand('delete', false, null); } catch (e) {}
    }
  };
  var macClip = function (r, kind, txt) {
    var a = macActive();
    var d = a.ownerDocument || document;
    if (kind === 'paste') {
      var t = r.clip != null ? r.clip : txt; // what this run copied, else what was pasted while recording
      if (t) macInsert(a, t);
      return;
    }
    // Copy / cut only fill the macro's own memory. Your real clipboard is never touched.
    var s = macSelText(a);
    if (s) r.clip = s;
    if (kind === 'cut' && s) macDelSel(a);
  };
  var macPathNode = function (path) {
    var n = document.body;
    for (var i = 0; n && i < path.length; i++) n = n.childNodes[path[i]];
    return n || null;
  };
  var macSel = function (r, ev) {
    try {
      if (ev.k === 'i') {
        var a = macActive();
        if (a && 'value' in a && typeof a.selectionStart === 'number') a.setSelectionRange(ev.s, ev.n, ev.d || 'none');
      } else if (ev.k === 'x') {
        window.getSelection().removeAllRanges();
      } else if (ev.k === 'd') {
        var an = macPathNode(ev.a), fnode = macPathNode(ev.f);
        if (an && fnode) {
          var clampO = function (nd, o) { return Math.min(o, nd.nodeType === 3 ? nd.nodeValue.length : nd.childNodes.length); };
          window.getSelection().setBaseAndExtent(an, clampO(an, ev.ao), fnode, clampO(fnode, ev.fo));
        }
      }
    } catch (e) {}
  };
  var macKeyEv = function (r, ev, up) {
    var a = macActive();
    var win = (a.ownerDocument && a.ownerDocument.defaultView) || window;
    var f = ev.f || 0;
    var init = {
      key: ev.k, code: ev.c, keyCode: ev.kc || 0, which: ev.kc || 0, bubbles: true, cancelable: true, composed: true, view: win,
      shiftKey: !!(f & 1), ctrlKey: !!(f & 2), altKey: !!(f & 4), metaKey: !!(f & 8)
    };
    if (up) {
      delete r.keys[ev.c];
      a.dispatchEvent(new win.KeyboardEvent('keyup', init));
      return;
    }
    r.keys[ev.c] = ev;
    var ok = a.dispatchEvent(new win.KeyboardEvent('keydown', init));
    if (!ok) return;
    var k = ev.k || '';
    if ((f & 10) && !(f & 4)) { // Ctrl / Cmd shortcuts
      var lk = k.toLowerCase();
      if (lk === 'a') macSelectAll(a);
      else if (lk === 'c') macClip(r, 'copy');
      else if (lk === 'x') macClip(r, 'cut');
      else if (lk === 'v') macClip(r, 'paste', ev.txt);
      else if (lk === 'z') { try { a.ownerDocument.execCommand(f & 1 ? 'redo' : 'undo'); } catch (e) {} }
      else if (lk === 'y') { try { a.ownerDocument.execCommand('redo'); } catch (e) {} }
      return;
    }
    if (k.length === 1 && !(f & 14)) {
      var code1 = k.charCodeAt(0);
      var kp = a.dispatchEvent(new win.KeyboardEvent('keypress', Object.assign({}, init, { charCode: code1, keyCode: code1, which: code1 })));
      if (kp) macInsert(a, k);
    } else if (k === 'Enter' && !(f & 14)) {
      var kp2 = a.dispatchEvent(new win.KeyboardEvent('keypress', Object.assign({}, init, { charCode: 13, keyCode: 13, which: 13 })));
      if (kp2) {
        if (a.tagName === 'TEXTAREA') macInsert(a, '\n');
        else if (a.tagName !== 'INPUT' && a.isContentEditable) { try { a.ownerDocument.execCommand('insertParagraph', false, null); } catch (e) {} }
        else if (a.tagName === 'INPUT' && a.form) { try { a.form.requestSubmit(); } catch (e) {} }
      }
    } else if ((k === 'Backspace' || k === 'Delete') && !(f & 14)) {
      macDel(a, k === 'Delete');
    }
  };

  var macExec = function (r, ev) {
    switch (ev.e) {
      case 'm': macMove(r, ev.x, ev.y); break;
      case 'mm': macMoveRel(r, ev.dx, ev.dy); break;
      case 'd': macDown(r, ev); break;
      case 'u': macUp(r, ev); break;
      case 'w': macWheel(r, ev); break;
      case 's':
        try { window.scrollTo({ left: ev.x, top: ev.y, behavior: 'instant' }); } catch (e) { window.scrollTo(ev.x, ev.y); }
        break;
      case 'kd': macKeyEv(r, ev, 0); break;
      case 'ku': macKeyEv(r, ev, 1); break;
      case 'sel': macSel(r, ev); break;
      case 'copy': macClip(r, 'copy'); break;
      case 'cut': macClip(r, 'cut'); break;
      case 'paste': macClip(r, 'paste', ev.txt); break;
    }
  };

  // Let go of anything still held when a macro stops
  var macRelease = function (r) {
    try {
      Object.keys(r.held).forEach(function (b) { macUp(r, { x: r.x, y: r.y, b: +b, nc: 1 }); });
      Object.keys(r.keys).forEach(function (c) { macKeyEv(r, r.keys[c], 1); });
    } catch (e) {}
    r.held = {};
    r.keys = {};
  };

  // While a macro or the AutoClicker runs, Nova's windows let clicks pass through to the page underneath
  var thruStyle = null;
  var syncThrough = function () {
    var on = !!st.ac || Object.keys(mrun).length > 0;
    if (on && !thruStyle) {
      thruStyle = document.createElement('style');
      thruStyle.textContent = '.nova-box,.nova-fab,#nova-cfm{pointer-events:none !important}';
      shadow.appendChild(thruStyle);
    } else if (!on && thruStyle) {
      thruStyle.remove();
      thruStyle = null;
    }
  };
  var macStop = function (m, quiet) {
    var r = mrun[m.id];
    if (!r) return;
    r.on = 0;
    clearTimeout(r.tm);
    delete mrun[m.id];
    syncThrough();
    macRelease(r);
    if (!Object.keys(mrun).length) mcur.style.display = 'none';
    macRender();
    if (!quiet) showToast('Macro "' + m.name + '" stopped.');
  };
  var macStopAll = function () {
    macros.forEach(function (m) { macStop(m, true); });
    ['mc-anchor', 'mc-crystal'].forEach(function (id) { macStop({ id: id, name: id }, true); });
  };
  var macRun = function (m, r) {
    if (!r.on) return;
    while (r.i < m.ev.length) {
      var ev = m.ev[r.i];
      var wait = ev.t / (m.speed || 1) - (performance.now() - r.t0); // per-macro playback speed
      if (wait > 4) {
        r.tm = setTimeout(function () { macRun(m, r); }, wait);
        return;
      }
      r.i++;
      try { macExec(r, ev); } catch (e) {}
      if (!r.on) return;
    }
    if (m.loop) {
      macRelease(r);
      r.tm = setTimeout(function () {
        if (!r.on) return;
        r.i = 0;
        r.t0 = performance.now();
        macRun(m, r);
      }, 150);
    } else {
      macStop(m, true);
    }
  };
  var macPlay = function (m) {
    if (destroyed || mc.rec || mrun[m.id]) return;
    if (!m.ev.length) { showToast('This macro is empty.'); return; }
    macStopAll();
    if (st.ac) setAc(0);
    var r = { on: 1, i: 0, t0: performance.now(), tm: 0, held: {}, keys: {}, downEl: {}, x: 0, y: 0, hover: null };
    mrun[m.id] = r;
    syncThrough();
    macRender();
    macRun(m, r);
  };
  var macToggle = function (m) {
    if (mrun[m.id]) { macStop(m); return; }
    macPlay(m);
    if (mrun[m.id]) showToast('Running "' + m.name + '"' + (m.loop ? ' (loop). Press it again to stop.' : '.'));
  };

  // ----- Keybinds for macros (they join the normal keybind system) -----
  var macAddKey = function (m) {
    if (m.key && KEYS.some(function (k) { return k.get() === m.key; })) m.key = ''; // already used elsewhere
    var item = {
      btn: el('button', { c: 'nova-kbtn', t: bindLabel(m.key) }),
      label: 'Macro "' + m.name + '"',
      get: function () { return m.key; },
      set: function (c) { m.key = c; macSave(); },
      active: function () { return tgMac.checked && !mc.rec; },
      act: function () { macToggle(m); }
    };
    m.item = item;
    KEYS.push(item);
    setupKeybindButton(item);
  };
  var macDelete = function (m) {
    macStop(m, true);
    if (m.item) {
      var i = KEYS.indexOf(m.item);
      if (i > -1) KEYS.splice(i, 1);
      if (st.currentRecording === m.item.btn) st.currentRecording = null;
    }
    macros = macros.filter(function (x) { return x !== m; });
    macSave();
    macRender();
    showToast('Macro deleted.');
  };
  var macName = function () {
    for (var n = 1; ; n++) {
      var nm = 'Macro ' + n;
      if (!macros.some(function (m) { return m.name === nm; })) return nm;
    }
  };

  // ----- List + settings popup -----
  var macPop = mkPop('Macro Settings');
  var macOpenPop = function (m, pt) {
    var name = el('input', { type: 'text', c: 'nova-in', value: m.name, maxLength: 30 });
    stopKeys(name);
    name.onchange = function () {
      var v = name.value.trim();
      if (!v) { name.value = m.name; return; }
      m.name = v;
      if (m.item) m.item.label = 'Macro "' + v + '"';
      macSave();
      macRender();
    };
    var loop = el('button', { c: 'nova-kbtn' });
    var syncLoop = function () {
      loop.textContent = 'Loop: ' + (m.loop ? 'ON' : 'OFF');
      loop.classList.toggle('recording', !!m.loop);
    };
    syncLoop();
    loop.onclick = function () { m.loop = !m.loop; syncLoop(); macSave(); macRender(); };
    var del = el('button', { c: 'nova-kbtn', style: 'color:#e53e3e', t: 'Delete macro' });
    del.onclick = function () {
      askConfirm('Delete macro?', '"' + m.name + '" will be gone for good.', 'Delete', function () {
        macPop.p.style.display = 'none';
        macDelete(m);
      });
    };
    var row = function (label, node) {
      return el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [el('label', { t: label }), node]);
    };
    // Playback speed for this macro only (1 = as recorded)
    var spL = el('label', { t: 'Playback speed: ' + (m.speed || 1) + 'x' });
    var spR = el('input', { type: 'range', c: 'nova-rng', min: '0.1', max: '10', step: '0.1', value: String(m.speed || 1) });
    var spBtn = el('button', { c: 'nova-kbtn', style: 'width:auto;flex:0 0 44px', t: '1x' });
    var setSpeed = function (v) {
      m.speed = v;
      spL.textContent = 'Playback speed: ' + v + 'x';
      macSave();
      macRender();
    };
    spR.oninput = function () { setSpeed(+spR.value); };
    spBtn.onclick = function () { spR.value = '1'; setSpeed(1); };
    var spRow = el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [spL, el('div', { style: 'display:flex;gap:6px;align-items:center' }, [spR, spBtn])]);
    macPop.body.replaceChildren(
      el('p', { c: 'nova-hint', t: 'Keybind: click the button, then press a key (LShift, RShift, any key) or a mouse button (middle, right, back, forward). Click it again to disable. Works while Macros is switched on.' }),
      row('Name', name),
      row('Set keybind to run', m.item.btn),
      row('Repeat', loop),
      spRow,
      del
    );
    openPop(macPop, pt);
  };
  var macRender = function () {
    macList.replaceChildren();
    if (!macros.length) {
      macList.appendChild(el('p', { style: 'margin:0;font-size:11px;color:var(--sub)', t: 'No macros yet. Press Record macro.' }));
      return;
    }
    macros.forEach(function (m) {
      var run = !!mrun[m.id];
      var b = el('button', {
        c: 'nova-kbtn',
        style: 'flex:1;min-width:0;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',
        t: (run ? '\u25A0 ' : '\u25B6 ') + m.name + (m.loop ? ' \u21BB' : '') + ((m.speed || 1) !== 1 ? ' \u00D7' + m.speed : '') + '  ' + (m.dur / 1000 / (m.speed || 1)).toFixed(1) + 's'
      });
      if (run) b.classList.add('recording');
      var g = el('button', { c: 'nova-gear', t: '\u2699\uFE0E', title: 'Macro settings' });
      b.onclick = function () { macToggle(m); };
      g.onclick = function (e) {
        e.stopPropagation();
        var rc = g.getBoundingClientRect();
        macOpenPop(m, { clientX: rc.left - 270, clientY: rc.top });
      };
      macList.appendChild(el('div', { c: 'nova-mac-row' }, [b, g]));
    });
  };

  // ----- Recording -----
  var recPush = function (o, t) {
    if (o.e !== 'mm' && (mc.ax || mc.ay)) recFlushMove(); // keep locked-mouse movement in order with other events
    if (mc.ev.length >= 30000) return;
    o.t = t != null ? t : Math.round(performance.now() - mc.t0);
    mc.ev.push(o);
  };
  // Locked mouse: the cursor position never changes, so record how far it moved instead
  var recFlushMove = function () {
    var dx = mc.ax, dy = mc.ay;
    mc.ax = mc.ay = 0;
    if (dx || dy) recPush({ e: 'mm', dx: dx, dy: dy }, mc.at);
  };
  var recPL = function () {
    showToast(document.pointerLockElement ? 'Mouse lock detected. Recording how you move the mouse.' : 'Mouse lock released.');
  };
  var recNova = function (e) {
    return e.target === host || (e.composedPath && e.composedPath().indexOf(host) > -1);
  };
  var recFlags = function (e) {
    return (e.shiftKey ? 1 : 0) | (e.ctrlKey ? 2 : 0) | (e.altKey ? 4 : 0) | (e.metaKey ? 8 : 0);
  };
  // Selection snapshots (text selected by mouse / shift+arrows / Ctrl+A, caret position in inputs)
  var recPath = function (node) {
    var path = [];
    while (node && node !== document.body) {
      var par = node.parentNode;
      if (!par) return null;
      path.unshift(Array.prototype.indexOf.call(par.childNodes, node));
      node = par;
    }
    return node === document.body ? path : null;
  };
  var recSnap = function () {
    var a = document.activeElement;
    while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
    if (a === host) return null;
    try {
      if (a && 'value' in a && typeof a.selectionStart === 'number') {
        return { k: 'i', s: a.selectionStart, n: a.selectionEnd, d: a.selectionDirection || 'none' };
      }
    } catch (e) {}
    var sel = window.getSelection();
    if (!sel || !sel.rangeCount) return { k: 'x' };
    var pa = recPath(sel.anchorNode), pf = recPath(sel.focusNode);
    if (!pa || !pf) return null;
    return { k: 'd', a: pa, ao: sel.anchorOffset, f: pf, fo: sel.focusOffset };
  };
  var recSelLater = function () {
    var t = Math.round(performance.now() - mc.t0);
    setTimeout(function () {
      if (!mc.rec) return;
      var s = recSnap();
      if (!s) return;
      var j = JSON.stringify(s);
      if (j === mc.lastSnap) return;
      mc.lastSnap = j;
      s.e = 'sel';
      recPush(s, t);
    }, 0);
  };
  // Copy / cut / paste: keyboard ones are replayed from their keys; menu ones become their own events
  var CLIP_KEY = { copy: 'c', cut: 'x', paste: 'v' };
  var recClip = function (kind, txt) {
    var now = performance.now() - mc.t0;
    for (var i = mc.ev.length - 1; i >= 0 && now - mc.ev[i].t < 1500; i--) {
      var x = mc.ev[i];
      if (x.e === 'kd' && (x.f & 10) && !(x.f & 4) && String(x.k).toLowerCase() === CLIP_KEY[kind]) {
        if (kind === 'paste') x.txt = txt;
        return;
      }
    }
    var o = { e: kind };
    if (kind === 'paste') o.txt = txt;
    recPush(o);
  };

  var recH = {
    pointermove: function (e) {
      if (!e.isTrusted || recNova(e)) return;
      var n = performance.now();
      if (document.pointerLockElement) { // locked: add up movementX / movementY and save them in small steps
        if (!e.movementX && !e.movementY) return;
        if (!mc.ax && !mc.ay) mc.at = Math.round(n - mc.t0);
        mc.ax += e.movementX;
        mc.ay += e.movementY;
        if (n - mc.lm >= 8) { mc.lm = n; recFlushMove(); }
        return;
      }
      if (n - mc.lm < 25 || (e.clientX === mc.lx && e.clientY === mc.ly)) return;
      mc.lm = n;
      mc.lx = e.clientX;
      mc.ly = e.clientY;
      recPush({ e: 'm', x: Math.round(e.clientX), y: Math.round(e.clientY) });
    },
    pointerdown: function (e) {
      if (!e.isTrusted || recNova(e)) return;
      recPush({ e: 'd', x: Math.round(e.clientX), y: Math.round(e.clientY), b: e.button });
    },
    pointerup: function (e) {
      if (!e.isTrusted || recNova(e)) return;
      recPush({ e: 'u', x: Math.round(e.clientX), y: Math.round(e.clientY), b: e.button });
      recSelLater();
    },
    wheel: function (e) {
      if (!e.isTrusted || recNova(e)) return;
      var k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      recPush({ e: 'w', x: Math.round(e.clientX), y: Math.round(e.clientY), dx: Math.round(e.deltaX * k), dy: Math.round(e.deltaY * k) });
    },
    keydown: function (e) {
      if (!e.isTrusted || e.repeat || recNova(e)) return;
      recPush({ e: 'kd', c: e.code, k: e.key, kc: e.keyCode, f: recFlags(e) });
    },
    keyup: function (e) {
      if (!e.isTrusted || recNova(e)) return;
      recPush({ e: 'ku', c: e.code, k: e.key, kc: e.keyCode, f: recFlags(e) });
      if (String(e.key).length > 1 || e.ctrlKey || e.metaKey) recSelLater(); // plain typing needs no snapshot
    },
    paste: function (e) {
      if (!e.isTrusted || recNova(e)) return;
      var t = '';
      try { t = (e.clipboardData && e.clipboardData.getData('text/plain')) || ''; } catch (x) {}
      recClip('paste', t.slice(0, 20000));
    },
    copy: function (e) {
      if (!e.isTrusted || recNova(e)) return;
      recClip('copy');
    },
    cut: function (e) {
      if (!e.isTrusted || recNova(e)) return;
      recClip('cut');
    }
  };
  var recScroll = function () {
    recPush({ e: 's', x: Math.round(window.scrollX), y: Math.round(window.scrollY) });
  };

  var macRecStart = function () {
    if (mc.rec || destroyed) return;
    macStopAll();
    if (st.ac) setAc(0);
    if (st.currentRecording) { // cancel a keybind that was waiting for a key
      var rb = st.currentRecording;
      var old = KEYS.filter(function (k) { return k.btn === rb; })[0];
      rb.classList.remove('recording');
      if (old) rb.textContent = bindLabel(old.get());
      st.currentRecording = null;
    }
    mc.rec = 1;
    st.macRec = 1;
    mc.ev = [];
    mc.t0 = performance.now();
    mc.lm = 0;
    mc.lx = mc.ly = -1;
    mc.lastSnap = '';
    mc.ax = mc.ay = 0;
    mc.prev = { hub: hub.style.display, mac: macOvl.style.display, pop: macPop.p.style.display };
    hub.style.display = 'none';
    macOvl.style.display = 'none';
    macPop.p.style.display = 'none';
    Object.keys(recH).forEach(function (t) { window.addEventListener(t, recH[t], { capture: true, passive: true }); });
    window.addEventListener('scroll', recScroll, { passive: true });
    document.addEventListener('pointerlockchange', recPL);
    recBar.style.display = 'flex';
    recTime.textContent = '0:00';
    mc.iv = setInterval(function () {
      var s = Math.floor((performance.now() - mc.t0) / 1000);
      recTime.textContent = Math.floor(s / 60) + ':' + pad2(s % 60);
    }, 250);
    showToast('Recording. Do your moves, clicks and typing, then tap End (top right).');
  };

  var macRecEnd = function (save) {
    if (!mc.rec) return;
    recFlushMove();
    document.removeEventListener('pointerlockchange', recPL);
    mc.rec = 0;
    st.macRec = 0;
    clearInterval(mc.iv);
    Object.keys(recH).forEach(function (t) { window.removeEventListener(t, recH[t], true); });
    window.removeEventListener('scroll', recScroll);
    recBar.style.display = 'none';
    if (mc.prev) {
      hub.style.display = mc.prev.hub;
      macOvl.style.display = mc.prev.mac;
      macPop.p.style.display = mc.prev.pop;
      mc.prev = null;
    }
    if (!save) return;
    var evs = mc.ev;
    mc.ev = [];
    if (!evs.length) { showToast('Nothing was recorded.'); return; }
    var t0 = evs[0].t; // start the macro at its first action
    evs.forEach(function (x) { x.t -= t0; });
    var m = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: macName(), ev: evs, key: '', loop: false, speed: 1, dur: evs[evs.length - 1].t
    };
    macros.push(m);
    macAddKey(m);
    macSave();
    macRender();
    showToast('Saved "' + m.name + '". Tap it to run, or use its gear for keybind / loop / delete.');
  };

  macRecBtn.onclick = macRecStart;
  recEnd.onclick = function () { macRecEnd(1); };
  tgMac.onchange = function () {
    macOvl.style.display = tgMac.checked ? 'block' : 'none';
    if (!tgMac.checked) {
      macStopAll();
      if (mc.rec) macRecEnd(0);
    }
  };
  macros.forEach(macAddKey);
  macRender();
  feat._mac = function () {
    macStopAll();
    if (mc.rec) macRecEnd(0);
  };
  // Esc = emergency stop (the windows can't be clicked while a macro / the AutoClicker runs)
  gOn(window, 'keydown', function (e) {
    if (destroyed || !e.isTrusted || e.key !== 'Escape') return;
    if (st.ac || Object.keys(mrun).length) { setAc(0); macStopAll(); showToast('Stopped.'); }
  }, true);
    // ───────────────────────── Side tabs, whole-card toggles, gear buttons, keybind settings ─────────────────────────
  css.textContent +=
    '#novascriptin-hub{width:75vw;height:75vh;min-width:340px;min-height:260px}' +
    '.nova-main{display:flex;flex:1;min-height:0;gap:14px}' +
    '.nova-tabs{flex-direction:column;margin:0;width:112px;flex-shrink:0;overflow-y:auto}' +
    '.nova-tbtn{flex:none;text-align:left;padding:12px 12px}' +
    '.nova-body{min-width:0}' +
    '.nova-card.tgl{cursor:pointer}' +
    '.nova-ctop>div:first-child{flex:1;min-width:0}' +
    '.nova-gear{background:none;border:none;box-shadow:none;color:var(--sub);font-size:18px;line-height:1;padding:4px 6px;cursor:pointer;flex-shrink:0}.nova-gear:hover{color:var(--ac)}' +
    '.nova-fab.ghost.on{background:var(--ac);color:var(--bg);opacity:.8}.nova-fab.ghost:active{opacity:1}' +
    '@media (pointer:coarse){.nova-gear{font-size:22px;padding:6px 8px}}' +
    '@media (max-width:640px){#novascriptin-hub{width:min(94vw,420px);height:75vh}.nova-tabs{width:84px}.nova-tbtn{font-size:12px;padding:10px 8px}}';

  // Click anywhere on a card to flip its switch (buttons, sliders, text boxes and the gear still work normally)
  hub.querySelectorAll('.nova-card').forEach(function (c) {
    var cb = c.querySelector('.nova-sw input');
    if (!cb) return;
    c.classList.add('tgl');
    c.addEventListener('click', function (e) {
      if (e.target.closest('button,input,select,textarea,label,.nova-extra,.nova-gear')) return;
      cb.checked = !cb.checked;
      cb.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });

  // Keybind settings live in each script's settings popup (gear button or right-click the switch)
  var keyRow = function (label, btn) {
    return el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [el('label', { t: label }), btn]);
  };
  var keyHint = function (extra) {
    return el('p', { c: 'nova-hint', t: 'Click the button, then press a key (LShift, RShift, any key) or a mouse button (middle, right, back, forward). Click it again to disable.' + (extra || '') });
  };
  var acPop = mkPop('AutoClicker Settings');
  acPop.body.appendChild(keyHint(' Each slot is one click type + one key. A click type can only be used in one slot.'));
  acSlotUi.forEach(function (u, i) {
    u.sel.style.flex = '0 0 46%';
    u.sel.style.width = 'auto';
    u.btn.style.flex = '1';
    u.btn.style.width = 'auto';
    acPop.body.appendChild(el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [
      el('label', { t: 'Start / stop clicking (slot ' + (i + 1) + ')' }),
      el('div', { style: 'display:flex;gap:6px' }, [u.sel, u.btn])
    ]));
  });
  acPop.body.appendChild(keyRow('Show / hide AutoClicker panel', btnAcHideKey));
  var aiPop = mkPop('Chatbot Settings');
  [keyHint(), keyRow('Show / hide chatbot window', btnAiKey)].forEach(function (n) { aiPop.body.appendChild(n); });

  // Gear button on a card = same as right-clicking its switch
  var addGear = function (id, open) {
    var top = $(id).closest('.nova-card').querySelector('.nova-ctop');
    var g = el('button', { c: 'nova-gear', t: '\u2699\uFE0E', title: 'Settings' });
    g.onclick = function (e) {
      e.stopPropagation();
      var r = g.getBoundingClientRect();
      open({ clientX: r.left, clientY: r.bottom });
    };
    top.insertBefore(g, top.lastElementChild);
  };
  addGear('tg-xh', function (pt) { openPop(xsPop, pt); });
  addGear('tg-cur', function (pt) {
    if (isTouch) showToast('Custom Cursor only works on computer.');
    else openPop(curPop, pt);
  });
  if (!isTouch) { // keybinds only matter with a keyboard / mouse
    [['tg-ac', acPop], ['tg-ai', aiPop]].forEach(function (p) {
      addGear(p[0], function (pt) { openPop(p[1], pt); });
      $(p[0]).parentNode.oncontextmenu = function (e) { e.preventDefault(); openPop(p[1], e); };
    });
  }

  // ───────────────────────── Floating buttons (always on mobile, optional on computer) ─────────────────────────
  acFab = mkFab('CLICK', 120, function () {
      if (tgAc.checked) {
        setAc(!st.ac);
        showToast('AutoClicker ' + (st.ac ? 'ON' : 'OFF') + ' (' + CLICK_NAMES[st.acBtn] + ' Click)');
      } else {
        showToast('Turn on AutoClicker in Scripts first.');
      }
    });

  var acpFab = mkFab('PANEL', 176, function () {
    acOvl.style.display = acOvl.style.display === 'none' ? 'block' : 'none';
  });
  var hubFab = mkFab('HUB', 232, function () {
    hub.style.display = hub.style.display === 'none' ? 'flex' : 'none';
  });
  var aiFab = mkFab('AI', 288, function () {
    aiOvl.style.display = aiOvl.style.display === 'none' ? 'flex' : 'none';
  });

  // Buttons only show when their feature is on
  syncFabs = function () {
    var on = isTouch || st.fb;
    var acShow = on && tgAc.checked ? 'flex' : 'none';
    hubFab.style.display = on ? 'flex' : 'none';
    acFab.style.display = acShow;
    acpFab.style.display = acShow;
    aiFab.style.display = on && $('tg-ai').checked ? 'flex' : 'none';
    if (tgt) tgt.style.display = tgAc.checked ? 'block' : 'none'; // red target is touch-only
    syncHubGhost();
  };
  tgAc.addEventListener('change', syncFabs);
  $('tg-ai').addEventListener('change', syncFabs);

  // Settings toggle: show the floating buttons on computer too
  $('tg-fb').checked = !!st.fb;
  $('tg-fb').onchange = function (e) {
    st.fb = e.target.checked;
    syncFabs();
    saveSettings();
  };

  // Settings toggle: tab close protection ("Leave site?" prompt), default off, saved in localStorage
  $('tg-tp').checked = !!st.tp;
  $('tg-tp').onchange = function (e) {
    st.tp = e.target.checked;
    showToast(st.tp ? 'Tab close protection ON' : 'Tab close protection OFF');
    saveSettings();
  };

  if (isTouch) {
    // Keybind / on-screen-button settings don't apply on touch
    hubKeyCard.style.display = 'none';
    $('tg-fb').closest('.nova-card').style.display = 'none';

    // "Right-click" wording -> "Long-press"
    hub.querySelectorAll('.nova-card p').forEach(function (p) {
      p.textContent = p.textContent.replace('Right-click', 'Long-press');
    });

    // Draggable red target the AutoClicker clicks on
    tgt = el('div', { id: 'nova-tgt' });
    shadow.appendChild(tgt);
    tgt.style.left = Math.round(window.innerWidth / 2 - 22) + 'px';
    tgt.style.top = Math.round(window.innerHeight / 2 - 22) + 'px';
    drag(tgt, tgt);

    // Long-press a switch = right-click (opens its settings)
    var longPress = function (sw, pop) {
      var tm = 0, fired = 0, sx = 0, sy = 0;
      sw.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse') return;
        fired = 0;
        sx = e.clientX;
        sy = e.clientY;
        clearTimeout(tm);
        tm = setTimeout(function () {
          fired = 1;
          openPop(pop, { clientX: sx, clientY: sy });
        }, 500);
      });
      sw.addEventListener('pointermove', function (e) {
        if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 10) clearTimeout(tm);
      });
      ['pointerup', 'pointercancel'].forEach(function (t) {
        sw.addEventListener(t, function () { clearTimeout(tm); });
      });
      // swallow the click that follows a long-press so the switch doesn't flip
      sw.addEventListener('click', function (e) {
        if (fired) {
          e.preventDefault();
          e.stopPropagation();
          fired = 0;
        }
      }, true);
    };
    longPress($('tg-xh').parentNode, xsPop);
  }
  syncFabs();

  // Wire toggles to features
  ['unl', 'pw', 'rm', 'hl', 'zoom', 'css', 'scroll', 'clk', 'note', 'xh', 'ty', 'ab', 'pop', 'cur', 'tmr', 'scr'].forEach(function (k) {
    $('tg-' + k).onchange = function (e) { feat[k](e.target.checked); };
  });

  // ----- Persist & restore Stats / Clock / Scratchpad / Cursor / Macros state -----
  (function () {
    ['st', 'clk', 'note', 'cur', 'mac'].forEach(function (k) {
      $('tg-' + k).addEventListener('change', saveSettings);
    });
    noteTa.addEventListener('input', saveSettings);

    var sv = savedSet || {};
    var tog = sv.tog || {};

    // Flipping .checked then firing 'change' lets each feature's own
    // handler run, so nothing is duplicated here.
    var turnOn = function (k) {
      var cb = $('tg-' + k);
      if (!cb) return;
      cb.checked = true;
      cb.dispatchEvent(new Event('change', { bubbles: true }));
    };

    if (tog.st) turnOn('st');
    if (tog.clk) turnOn('clk');
    if (tog.note) turnOn('note');
    if (tog.cur && !isTouch) turnOn('cur'); // cursor is desktop-only
    if (tog.mac) turnOn('mac');

    if (typeof sv.noteText === 'string') noteTa.value = sv.noteText;
  })();

  $('rg-zoom').oninput = function () { if ($('tg-zoom').checked) feat.zoom(1); };
  $('ta-css').oninput = function () { if (ccss) ccss.textContent = $('ta-css').value; };
  // Don't let page key handlers eat typing in our textareas
  [noteTa, $('ta-css')].forEach(function (t) {
    t.onkeydown = function (e) { e.stopPropagation(); };
    t.onkeyup = function (e) { e.stopPropagation(); };
  });

  $('tg-dark').onchange = function (e) {
    [hub, ovl, acOvl, toast, aiOvl, clk, noteOvl, xsPop.p, tsPop.p, curPop.p, tmrOvl, scOvl, cfmBox, hubGhost, acPop.p, aiPop.p, acFab, acpFab, hubFab, aiFab, macPop.p, recBar, macOvl].forEach(function (x) {
      if (x) x.classList.toggle('dark', e.target.checked);
    });
    saveSettings();
  };
  if (savedSet.dark === false) { // restore saved light mode
    $('tg-dark').checked = false;
    $('tg-dark').dispatchEvent(new Event('change'));
  }

  // ───────────────────────── Secret Minecraft tab (Anchor + Crystal macros) ─────────────────────────
  // Hidden: click the faint dot at the very bottom of the left tab column to show / hide the "Minecraft" tab.
  css.textContent +=
    '.nova-secret{margin-top:auto;flex:none;text-align:center;padding:10px 0 2px;font-size:18px;line-height:1;color:var(--sub);opacity:.12;cursor:pointer;transition:opacity .25s}.nova-secret:hover{opacity:.6}' +
    '.nova-mc-row{display:flex;gap:10px;margin-bottom:10px}';

  var MCKEY = 'novascriptin:minecraft';
  var mcCfg = {
    shown: false,
    // click types: 0 = left, 1 = middle, 2 = right. Slots: 1-9 = hotbar number, 0 = don't switch.
    anchor: { on: false, key: '', anchorSlot: 1, place: 2, glowSlot: 2, count: 5, clickBtn: 2, endSlot: 0, delay: 50, placeWait: 0 },
    crystal: { on: false, key: '', obsSlot: 0, obsWait: 0, slot: 0, rightN: 1, leftN: 1, midWait: 0, cycles: 1, delay: 50 },
    totem: { on: false, slot: 1, delay: 50, switchWait: 100 }  
    };
    (function () {
    try {
      var sv = JSON.parse(window.localStorage.getItem(MCKEY));
      if (!sv) return;
      mcCfg.shown = sv.shown === true;
      ['anchor', 'crystal'].forEach(function (g) {
        if (sv[g] && typeof sv[g] === 'object') {
          Object.keys(mcCfg[g]).forEach(function (k) {
            if (typeof sv[g][k] === typeof mcCfg[g][k]) mcCfg[g][k] = sv[g][k];
          });
        }
      });
    } catch (e) {}
  })();
  var mcSave = function () {
    try { window.localStorage.setItem(MCKEY, JSON.stringify(mcCfg)); } catch (e) {}
  };

  // ----- Settings fields -----
  var mcClamp = function (v, lo, hi, d) {
    v = parseInt(v, 10);
    if (isNaN(v)) v = d;
    return Math.max(lo, Math.min(hi, v));
  };
  var mcNum = function (g, k, label, lo, hi) {
    var inp = el('input', { type: 'number', c: 'nova-in', min: String(lo), max: String(hi), value: String(mcCfg[g][k]) });
    inp.oninput = function () {
      if (inp.value === '') return;
      mcCfg[g][k] = mcClamp(inp.value, lo, hi, mcCfg[g][k]);
      mcSave();
    };
    inp.onchange = function () { inp.value = String(mcCfg[g][k]); };
    return el('div', { c: 'nova-col' }, [el('label', { t: label }), inp]);
  };
  var mcClickSel = function (g, k, label) {
    var sel = mkClickSelect();
    sel.value = String(mcCfg[g][k]);
    sel.onchange = function () { mcCfg[g][k] = parseInt(sel.value, 10) || 0; mcSave(); };
    return el('div', { c: 'nova-col' }, [el('label', { t: label }), sel]);
  };
  var mcRow = function () {
    return el('div', { c: 'nova-mc-row' }, Array.prototype.slice.call(arguments));
  };

  // ----- Step builder: every action = press, short hold, release, then wait `delay` ms -----
  var mcMake = function (delay) {
    var S = [], HOLD = 12;
    var x = Math.round(window.innerWidth / 2), y = Math.round(window.innerHeight / 2);
    return {
      list: S,
      key: function (n) { // hotbar number key 1-9
        if (!(n >= 1 && n <= 9)) return;
        var k = { k: String(n), c: 'Digit' + n, kc: 48 + n, f: 0 };
        S.push(Object.assign({ e: 'kd', w: HOLD }, k));
        S.push(Object.assign({ e: 'ku', w: delay }, k));
      },
      wait: function (ms) { // extra pause after the last action
        if (ms > 0 && S.length) S[S.length - 1].w += ms;
      },
      click: function (b) { // 0 left, 1 middle, 2 right
        S.push({ e: 'd', x: x, y: y, b: b, w: HOLD });
        S.push({ e: 'u', x: x, y: y, b: b, w: delay });
      }
    };
  };
  var mcBuild = {
    anchor: function () {
      var c = mcCfg.anchor, m = mcMake(c.delay), i;
      m.key(c.anchorSlot);          // 1. hold the anchor
      m.click(c.place);             // 2. place it
      m.wait(c.placeWait);          //    optional extra wait before the repeating part
      m.key(c.glowSlot);            // 3. switch to glowstone
      for (i = 0; i < c.count; i++) m.click(c.clickBtn); // 4. spam charge clicks
      if (c.endSlot) { m.key(c.endSlot); m.click(2); }   // 5. optional: switch away + right click to detonate
      return m.list;
    },
    crystal: function () {
      var c = mcCfg.crystal, m = mcMake(c.delay), i, n;
      if (c.obsSlot) { m.key(c.obsSlot); m.click(2); m.wait(c.obsWait); } // obsidian: switch to it and place it
      m.key(c.slot);                                    // then the crystal
      for (n = 0; n < c.cycles; n++) {
        for (i = 0; i < c.rightN; i++) m.click(2); // spam right click
        if (c.rightN) m.wait(c.midWait);           // pause between the right and left clicks
        for (i = 0; i < c.leftN; i++) m.click(0);  // then left click
      }
      return m.list;
    },
    totem: function () { // only switch to the totem slot
      var c = mcCfg.totem, m = mcMake(c.delay);
      m.key(c.slot);
      return m.list;
    },
    totemClose: function () { // only press E to close the inventory
      var c = mcCfg.totem, m = mcMake(c.delay);
      var e = { k: 'e', c: 'KeyE', kc: 69, f: 0 };
      m.list.push(Object.assign({ e: 'kd', w: 12 }, e));
      m.list.push(Object.assign({ e: 'ku', w: c.delay }, e));
      return m.list;
    }
  };

  // ----- Playback (shares the macro runner: Esc stops it, Nova's windows let clicks through while it runs) -----
  var mcExec = function (r, s) {
    if (s.e === 'kd' || s.e === 'ku') {
      var a = document.pointerLockElement || macActive();
      if (!a || a === host) a = document.body;
      var win = (a.ownerDocument && a.ownerDocument.defaultView) || window;
      var up = s.e === 'ku';
      if (up) delete r.keys[s.c]; else r.keys[s.c] = s;
      a.dispatchEvent(new win.KeyboardEvent(up ? 'keyup' : 'keydown', {
        key: s.k, code: s.c, keyCode: s.kc, which: s.kc, bubbles: true, cancelable: true, composed: true, view: win
      }));
      return;
    }
    r.x = s.x;
    r.y = s.y;
    if (s.e === 'd') r.held[s.b] = 1; else delete r.held[s.b];
    var d = macTarget(s.x, s.y); // uses the locked-mouse element when the game has the pointer locked
    if (!d) return;
    var p = macProps(d, s.b, macHeld(r));
    macPtr(d, s.e === 'd' ? 'pointerdown' : 'pointerup', p);
    macMouse(d, s.e === 'd' ? 'mousedown' : 'mouseup', p);
  };
  var mcStart = function (id, label, steps) {
    if (destroyed || mc.rec || mrun[id]) return;
    if (!steps.length) { showToast('Nothing to do. Check the slots and click counts.'); return; }
    macStopAll();
    if (st.ac) setAc(0);
    var r = { on: 1, i: 0, tm: 0, held: {}, keys: {}, downEl: {}, x: 0, y: 0, hover: null };
    var pm = { id: id, name: label };
    mrun[id] = r;
    syncThrough();
    var next = function () {
      if (!r.on) return;
      if (r.i >= steps.length) { macStop(pm, true); return; }
      var s = steps[r.i++];
      try { mcExec(r, s); } catch (e) {}
      r.tm = setTimeout(next, s.w);
    };
    next();
  };

  // ----- Cards -----
  var mcCb = {}, mcCancels = [];
  var mcCard = function (g, title, desc, extras) {
    var c = card(title, desc, 'tg-mc-' + g, '', extras);
    var cb = c.querySelector('.nova-sw input');
    cb.checked = !!mcCfg[g].on;
    cb.addEventListener('change', function () {
      mcCfg[g].on = cb.checked;
      mcSave();
      if (!cb.checked) macStop({ id: 'mc-' + g, name: title }, true);
    });
    mcCb[g] = cb;
    return c;
  };
  // Keybind: joins the normal keybind system (any key, LShift/RShift, or a mouse button). Press again to stop.
  var mcBind = function (g, label) {
    var id = 'mc-' + g;
    var item = {
      btn: el('button', { c: 'nova-kbtn', t: bindLabel(mcCfg[g].key) }),
      label: label,
      get: function () { return mcCfg[g].key; },
      set: function (code) { mcCfg[g].key = code; mcSave(); },
      active: function () { return !!(mcCb[g] && mcCb[g].checked) && !mc.rec; },
      act: function () {
        if (mrun[id]) macStop({ id: id, name: label });
        else mcStart(id, label, mcBuild[g]());
      }
    };
    if (item.get() && KEYS.some(function (k) { return k.get() === item.get(); })) { // already used elsewhere
      mcCfg[g].key = '';
      item.btn.textContent = bindLabel('');
    }
    KEYS.push(item);
    setupKeybindButton(item);
    if (isTouch) return null; // no keyboard on touch: use the Run button instead
    return el('div', { c: 'nova-col', style: 'margin-bottom:10px' }, [
      el('label', { t: 'Keybind (click, then press a key / mouse button. Click again to disable)' }),
      item.btn
    ]);
  };
  // Run button: starts after 3s so you can click into the game first
  var mcRunBtn = function (g, label) {
    var id = 'mc-' + g, t = 0;
    var b = el('button', { c: 'nova-kbtn', t: 'Run in 3s (then click into the game)' });
    var reset = function () { b.textContent = 'Run in 3s (then click into the game)'; };
    b.onclick = function () {
      if (mrun[id]) { macStop({ id: id, name: label }); return; }
      if (t) { clearTimeout(t); t = 0; reset(); return; }
      b.textContent = 'Starting in 3s... (click to cancel)';
      t = setTimeout(function () { t = 0; reset(); mcStart(id, label, mcBuild[g]()); }, 3000);
    };
    mcCancels.push(function () { clearTimeout(t); });
    return b;
  };

  var mcAnchorBind = mcBind('anchor', 'Minecraft Respawn Anchor');
  var mcCrystalBind = mcBind('crystal', 'Minecraft Crystal');
  var mcTotemBind = mcBind('totem', 'Minecraft Auto Totem');
  var mcTab = el('div', { id: 'tab-minecraft', c: 'nova-sec' }, [
    el('p', { c: 'nova-hint', t: 'Click into the game first. Slots are hotbar numbers 1-9 (0 = don\'t switch). Press the keybind again or Esc to stop a running macro. Turn a card\'s switch on to enable its keybind.' }),
    mcCard('anchor', 'Respawn Anchor', 'Hold anchor, place it, switch to glowstone, spam the charge clicks (optionally switch away and detonate).', [
      mcAnchorBind,
      mcRow(mcNum('anchor', 'anchorSlot', 'Anchor slot (0 = skip)', 0, 9), mcClickSel('anchor', 'place', 'Place with')),
      mcRow(mcNum('anchor', 'glowSlot', 'Glowstone slot', 0, 9), mcNum('anchor', 'count', 'Charge clicks', 1, 99)),
      mcRow(mcClickSel('anchor', 'clickBtn', 'Charge click'), mcNum('anchor', 'endSlot', 'Finish slot (0 = skip)', 0, 9)),
      mcRow(mcNum('anchor', 'delay', 'Delay between actions (ms)', 0, 2000), mcNum('anchor', 'placeWait', 'Wait after placing anchor (ms)', 0, 5000)),
      mcRunBtn('anchor', 'Minecraft Respawn Anchor')
    ].filter(Boolean)),
    mcCard('crystal', 'Crystal', 'Optionally places obsidian first, switches to crystals, then right click, a wait, then left click.', [
      mcCrystalBind,
      mcRow(mcNum('crystal', 'obsSlot', 'Obsidian slot (0 = skip)', 0, 9), mcNum('crystal', 'slot', 'Crystal slot (0 = skip)', 0, 9)),
      mcRow(mcNum('crystal', 'obsWait', 'Wait after placing obsidian (ms)', 0, 5000), mcNum('crystal', 'cycles', 'Cycles', 1, 99)),
      mcRow(mcNum('crystal', 'rightN', 'Right clicks', 0, 99), mcNum('crystal', 'leftN', 'Left clicks', 0, 99)),
      mcRow(mcNum('crystal', 'midWait', 'Wait between right and left (ms)', 0, 5000)),
      mcRow(mcNum('crystal', 'delay', 'Delay between actions (ms)', 0, 2000)),
      mcRunBtn('crystal', 'Minecraft Crystal')
    ].filter(Boolean)),
    mcCard('totem', 'Auto Totem', 'Press E: switches to your totem slot. Press E again: nothing. Repeats. Switch on to arm it.', [
      mcRow(mcNum('totem', 'slot', 'Totem slot (0 = skip)', 0, 9), mcNum('totem', 'switchWait', 'Wait after your E (ms)', 0, 5000)),
      mcRow(mcNum('totem', 'delay', 'Delay between actions (ms)', 0, 2000)),
      mcRunBtn('totem', 'Minecraft Auto Totem')
    ].filter(Boolean))
  ]);
  bodyWrap.appendChild(mcTab);
  var tt = { next: true }; // true = next E switches to totem, false = next E does nothing
  mcCb.totem.addEventListener('change', function () { tt.next = true; });
  gOn(window, 'keydown', function (e) {
    if (destroyed || !e.isTrusted || e.repeat || e.code !== 'KeyE') return;
    if (!mcCfg.totem.on || mc.rec || inNovaField() || typingInPage()) return;
    var doSwitch = tt.next;
    tt.next = !tt.next;
    if (!doSwitch) return;
    setTimeout(function () {
      if (destroyed || !mcCfg.totem.on) return;
      mcStart('mc-totem', 'Minecraft Auto Totem', mcBuild.totem());
    }, mcCfg.totem.switchWait);
  }, true);
  gOn(window, 'mousedown', function (e) {
    if (destroyed || !e.isTrusted || !mcCfg.totem.on || mc.rec) return;
    if (e.target === host || (e.composedPath && e.composedPath().indexOf(host) > -1)) return;
    var c = mcCfg.totem;
    if (e.button !== c.clickBtn) return;
    if (++tt.n >= (tt.open ? c.closeClicks : c.openClicks)) {
      tt.n = 0;
      tt.open = !tt.open;
      ttRun(tt.open ? 'totem' : 'totemClose');
    }
  }, true);
  // If you close the inventory yourself with E, go back to the start
  gOn(window, 'keydown', function (e) {
    if (destroyed || !e.isTrusted || e.repeat || !mcCfg.totem.on || mc.rec || inNovaField()) return;
    if (tt.open && e.code === 'KeyE') ttReset();
  }, true);
  // ----- The secret: faint dot at the bottom of the tab column reveals / hides the tab -----
  var mcTabBtn = el('button', { c: 'nova-tbtn', 'data-tab': 'minecraft', t: 'Minecraft' });
  var mcSecret = el('div', { c: 'nova-secret', t: '\u00B7' });
  tabs.appendChild(mcTabBtn);
  tabs.appendChild(mcSecret);
  mcTabBtn.onclick = function () {
    hub.querySelectorAll('.nova-tbtn,.nova-sec').forEach(function (x) { x.classList.remove('active'); });
    mcTabBtn.classList.add('active');
    mcTab.classList.add('active');
  };
  var mcApplyShown = function () {
    mcTabBtn.style.display = mcCfg.shown ? '' : 'none';
    if (!mcCfg.shown && mcTabBtn.classList.contains('active')) tabs.querySelector('.nova-tbtn').click();
  };
  mcSecret.onclick = function () {
    mcCfg.shown = !mcCfg.shown;
    mcSave();
    mcApplyShown();
    if (mcCfg.shown) { mcTabBtn.onclick(); showToast('Minecraft tab unlocked'); }
    else showToast('Minecraft tab hidden');
  };
  mcApplyShown();
  feat._mcx = function () { mcCancels.forEach(function (f) { f(); }); };

  // ───────────────────────── Keybinds inside iframes (reader sites) ─────────────────────────
  // Key presses inside an iframe never reach the top page, so a keybind pressed while the reader has focus
  // used to do nothing. Nova's own handlers are now attached inside every same-origin iframe too.
  // (Other-site iframes can't be reached: the browser hides their keyboard events from the page.)
  var frameWins = new WeakSet();
  var hookFrames = function (doc, depth) {
    if (destroyed || depth > 5) return;
    var list;
    try { list = doc.querySelectorAll('iframe,frame'); } catch (e) { return; }
    Array.prototype.forEach.call(list, function (fr) {
      var fw = null, fd = null;
      try { fw = fr.contentWindow; fd = fr.contentDocument; } catch (e) {}
      if (!fw || !fd) return; // cross-origin: not reachable
      if (!frameWins.has(fw)) {
        frameWins.add(fw);
        Object.keys(early).forEach(function (type) {
          early[type].forEach(function (fn) {
            try { fw.addEventListener(type, fn, true); globalL.push([fw, type, fn, true]); } catch (e) {}
          });
        });
      }
      hookFrames(fd, depth + 1);
    });
  };
  var frameIv = setInterval(function () { hookFrames(document, 0); }, 1200);
  var frameObs = null;
  try {
    frameObs = new MutationObserver(function () { hookFrames(document, 0); });
    frameObs.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  hookFrames(document, 0);
  feat._frames = function () { clearInterval(frameIv); if (frameObs) frameObs.disconnect(); };

  var cleanup = function () {
    saveNow();
    destroyed = 1;
    setAc(0);
    stop();
    clearTimeout(st.tid);
    globalL.forEach(function (l) { try { l[0].removeEventListener(l[1], l[2], l[3]); } catch (e) {} });
    globalL = [];
    try { if (navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock(); } catch (e) {}
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    st.kl = 0;
    st.st = 0;
    cancelAnimationFrame(st.rid);
    clearInterval(st.pid);
    dmStop();
    Object.keys(feat).forEach(function (k) {
      try { feat[k](0); } catch (e) {}
    });
    document.body.contentEditable = 'false';
    document.documentElement.classList.remove('n-inv');
    host.remove();
    gCss.remove();
    fdark.remove();
  };
  window.__novaCleanup = cleanup;

  $('nova-cls').onclick = function () {
    askConfirm(
      'Destroy UI?',
      'This closes NovaScriptin and turns off every script and effect. A running timer pauses its ticking (it picks up again if you reopen Nova).',
      'Destroy',
      function () {
        setAc(0);
        hub.style.opacity = '0';
        setTimeout(cleanup, 250);
      }
    );
  };
})();
