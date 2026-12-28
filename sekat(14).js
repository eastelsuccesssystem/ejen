/* ESS: ingat ejen (n, w, id) supaya app di home screen sentiasa buka page ejen yang betul */
(function () {
  try {
    var P = new URLSearchParams(location.search), K = "ess-ejen";
    if (P.get("n") || P.get("w") || P.get("id")) {
      localStorage.setItem(K, JSON.stringify({ n: P.get("n") || "", w: P.get("w") || "", id: P.get("id") || "" }));
    } else if (!P.get("sekat")) {
      var s = JSON.parse(localStorage.getItem(K) || "null");
      if (s && (s.w || s.id)) {
        var q = "?n=" + encodeURIComponent(s.n) + "&w=" + encodeURIComponent(s.w) + "&id=" + encodeURIComponent(s.id); if (P.get("lang")) q += "&lang=" + encodeURIComponent(P.get("lang"));
        location.replace(location.pathname + q + location.hash);
      }
    }
  } catch (e) {}
})();
/* ===== ESS: pilihan bahasa BM / EN / 中文. Teks terjemahan dalam bahasa.js (dimuat bila perlu sahaja) ===== */
(function () {
  if (window.__essLang) return; window.__essLang = true;
  var d = document, P = new URLSearchParams(location.search), K = "ess-lang", OK = { bm: 1, en: 1 };
  var L = (P.get("lang") || "").toLowerCase();
  if (!OK[L]) { try { L = localStorage.getItem(K) || "bm"; } catch (e) { L = "bm"; } }
  if (!OK[L]) L = "bm";
  try { localStorage.setItem(K, L); } catch (e) {}
  window.ESS_LANG = L;
  d.documentElement.lang = L === "zh" ? "zh-Hans" : L === "en" ? "en" : "ms";

  function tukar(x) {
    var q = new URLSearchParams(location.search);
    if (x === "bm") q.delete("lang"); else q.set("lang", x);
    try { localStorage.setItem(K, x); } catch (e) {}
    var s = q.toString(); location.href = location.pathname + (s ? "?" + s : "") + location.hash;
  }
  var css = "#ess-lg{display:flex;gap:2px;background:rgba(255,255,255,.1);border:1px solid rgba(242,182,50,.35);border-radius:999px;padding:2px;flex:none}" +
    "#ess-lg button{border:0;background:transparent;color:rgba(255,255,255,.8);font:700 11px/1 Inter,Arial,sans-serif;padding:6px 8px;border-radius:999px;cursor:pointer;min-width:30px}" +
    "#ess-lg button.on{background:#f2b632;color:#1b0430}" +
    "#ess-tabs .t-brand .t-badge{margin-left:auto}" +
    "@media(max-width:430px){#ess-tabs .t-badge.ess-ada-lg{display:none}}" +
    "html.ess-tunggu body{visibility:hidden}";
  var st = d.createElement("style"); st.textContent = css; (d.head || d.documentElement).appendChild(st);

  function pasangButang() {
    var br = d.querySelector("#ess-tabs .t-brand");
    if (!br) return false;
    if (d.getElementById("ess-lg")) return true;
    var w = d.createElement("div"); w.id = "ess-lg"; w.setAttribute("role", "group"); w.setAttribute("aria-label", "Bahasa / Language");
    [["bm", "BM"], ["en", "EN"]].forEach(function (a) {
      var b = d.createElement("button"); b.type = "button"; b.textContent = a[1]; b.setAttribute("data-nt", "1");
      if (a[0] === L) b.className = "on";
      b.onclick = function () { if (a[0] !== L) tukar(a[0]); };
      w.appendChild(b);
    });
    var TB = { en: [["Internet", "Plans"], ["Order", "SIM Card"], ["Business", "Opportunity"], ["Business", "Strategy"]], zh: [["上网", "配套"], ["订购", "SIM卡"], ["商业", "机会"], ["生意", "策略"]] }[L];
    if (TB) { var sp = d.querySelectorAll("#ess-tabs nav a span"); for (var i = 0; i < sp.length && i < 4; i++) { sp[i].setAttribute("data-nt", "1"); sp[i].innerHTML = TB[i][0] + "<br>" + TB[i][1]; } var nv = d.querySelector("#ess-tabs nav"); if (nv) nv.setAttribute("data-nt", "1"); }
    var bg = br.querySelector(".t-badge"); if (bg) bg.classList.add("ess-ada-lg");
    br.appendChild(w);
    return true;
  }
  (function cuba(n) { if (!pasangButang() && n < 80) setTimeout(function () { cuba(n + 1); }, 100); })(0);

  if (L === "bm") return;

  /* sembunyi sekejap supaya tak nampak BM berkelip */
  d.documentElement.classList.add("ess-tunggu");
  var buka = function () { d.documentElement.classList.remove("ess-tunggu"); };
  setTimeout(buka, 2500);

  var DIC = null;
  function nor(s) { return s.replace(/\s+/g, " ").trim(); }
  var PAT = { en: [[/^Simkad \((\d+) × RM10\)$/, "SIM card ($1 × RM10)"]], zh: [[/^Simkad \((\d+) × RM10\)$/, "SIM卡（$1 × RM10）"]] };
  function cari(s) {
    var k = nor(s); if (!k) return null; if (DIC[k] != null) return DIC[k];
    var p = PAT[L] || []; for (var i = 0; i < p.length; i++) if (p[i][0].test(k)) return k.replace(p[i][0], p[i][1]);
    return null;
  }
  var INLINE = /^(B|I|STRONG|EM|BR|SPAN|SMALL|U|SUP|SUB)$/;
  function bolehRata(el) { for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (!INLINE.test(c.tagName) || c.children.length) return false; return true; }
  function teks(n) {
    var v = n.nodeValue; if (!v || !/[A-Za-z]/.test(v)) return;
    var p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(p.nodeName) || (p.closest && p.closest("[data-nt]"))) return;
    var t = cari(v);
    if (t != null) { var a = v.match(/^\s*/)[0], z = v.match(/\s*$/)[0]; n.nodeValue = a + t + z; return; }
    if (p.nodeType === 1 && p.childNodes.length > 1 && bolehRata(p) && !p.__essT) {
      var t2 = cari(p.textContent); if (t2 != null) { p.__essT = 1; p.textContent = t2; }
    }
  }
  var ATR = ["placeholder", "title", "alt", "aria-label"];
  function atr(el) {
    for (var i = 0; i < ATR.length; i++) { var v = el.getAttribute && el.getAttribute(ATR[i]); if (v) { var t = cari(v); if (t != null) el.setAttribute(ATR[i], t); } }
  }
  function jalan(root) {
    if (!root) return;
    if (root.nodeType === 3) return teks(root);
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    var w = d.createTreeWalker(root, 5), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    if (root.nodeType === 1) list.unshift(root);
    for (var i = 0; i < list.length; i++) { if (list[i].nodeType === 3) teks(list[i]); else atr(list[i]); }
  }
  function mula() {
    var t = cari(d.title); if (t != null) d.title = t;
    jalan(d.body);
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === "characterData") teks(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) jalan(m.addedNodes[j]);
      }
    }).observe(d.body, { childList: true, subtree: true, characterData: true });
    buka();
  }
  function siap(data) {
    DIC = (data && data[L]) || {};
    window.ESS_T = function (s) { var t = cari(s); return t != null ? t : s; };
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", mula); else mula();
  }
  if (window.ESS_BAHASA) return siap(window.ESS_BAHASA);
  var src = "bahasa.js";
  try { var ss = d.currentScript && d.currentScript.src; if (ss) src = ss.replace(/[^\/]*$/, "") + "bahasa.js"; } catch (e) {}
  var s = d.createElement("script"); s.src = src + "?v=1";
  s.onload = function () { siap(window.ESS_BAHASA); };
  s.onerror = buka;
  (d.head || d.documentElement).appendChild(s);
})();
/* ===== ESS: skrin pembuka 3D bila buka App (mod standalone), sekali setiap sesi ===== */
(function () {
  var d = document, w = window;
  var app = (w.matchMedia && w.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true || /[?&]intro=1\b/.test(location.search);
  if (!app) return;
  try { if (sessionStorage.getItem("ess-intro") && !/[?&]intro=1\b/.test(location.search)) return; sessionStorage.setItem("ess-intro", "1"); } catch (e) {}
  var L = w.ESS_LANG || "bm";
  var sub = { bm: "Pengedar Sah Eastel · Berlesen SKMM", en: "Authorised Eastel Dealer · MCMC Licensed", zh: "Eastel授权经销商 · 持MCMC执照" }[L] || "Pengedar Sah Eastel · Berlesen SKMM";
  var logo = "ess-icon-512%20(1).png";
  try { var ss = d.currentScript && d.currentScript.src; if (ss) logo = ss.replace(/[^\/]*$/, "") + logo; } catch (e) {}
  var css = "#ess-intro{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(110% 70% at 50% 42%,#3a1380 0%,#1a0640 45%,#07021a 100%);transition:opacity .6s ease,visibility .6s;font-family:Inter,'Segoe UI',Arial,sans-serif;overflow:hidden;perspective:900px}" +
    "#ess-intro.out{opacity:0;visibility:hidden}" +
    "#ess-intro .ry{position:absolute;left:50%;top:42%;width:170vmax;height:170vmax;margin:-85vmax 0 0 -85vmax;background:repeating-conic-gradient(from 0deg,rgba(190,120,255,.16) 0deg 4deg,transparent 4deg 18deg);-webkit-mask:radial-gradient(circle,#000 0%,transparent 55%);mask:radial-gradient(circle,#000 0%,transparent 55%);opacity:0;animation:essFd 1s ease .2s forwards,essRo 14s linear infinite}" +
    "#ess-intro .hl{position:absolute;top:42%;left:50%;width:min(110vw,520px);aspect-ratio:1;margin:calc(min(110vw,520px)/-2) 0 0 calc(min(110vw,520px)/-2);border-radius:50%;background:radial-gradient(circle,rgba(170,100,255,.45) 0%,rgba(90,40,200,.18) 35%,transparent 65%);animation:essPu 2.6s ease-in-out infinite}" +
    "#ess-intro .st{position:relative;transform-style:preserve-3d;width:min(52vw,220px);aspect-ratio:1;opacity:0;transform:rotateY(-75deg) rotateX(18deg) scale(.6) translateZ(-120px);animation:essFl 1.15s cubic-bezier(.17,.85,.25,1.15) .15s forwards,essFt 3.2s ease-in-out 1.4s infinite}" +
    "#ess-intro .st img{position:absolute;inset:0;width:100%;height:100%;display:block;filter:drop-shadow(0 22px 26px rgba(0,0,0,.6)) drop-shadow(0 0 34px rgba(170,110,255,.55))}" +
    "#ess-intro .sh{position:absolute;inset:6%;border-radius:22%;overflow:hidden;pointer-events:none}" +
    "#ess-intro .sh:after{content:'';position:absolute;top:-20%;bottom:-20%;width:45%;left:-60%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,rgba(255,245,215,.55),transparent);animation:essSh 1.1s ease 1.15s forwards}" +
    "#ess-intro .fl{width:min(60vw,250px);height:26px;margin-top:6px;border-radius:50%;background:radial-gradient(closest-side,rgba(200,140,255,.75),rgba(120,60,230,.25) 60%,transparent);filter:blur(2px);opacity:0;transform:scaleX(.4);animation:essFr .9s ease .7s forwards}" +
    "#ess-intro .tt{margin-top:22px;font-weight:800;font-size:14px;letter-spacing:.34em;text-indent:.34em;background:linear-gradient(90deg,#b8862f,#fff1c4 45%,#e2b65a 70%,#b8862f);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;opacity:0;animation:essUp .7s ease .85s forwards,essGd 2.4s linear 1.5s infinite;white-space:nowrap;text-shadow:0 2px 14px rgba(240,200,110,.15)}" +
    "#ess-intro .ln{height:1px;width:0;margin:14px 0 12px;background:linear-gradient(90deg,transparent,#e9c97a,transparent);animation:essLn .9s ease 1s forwards}" +
    "#ess-intro .sb{font-size:11.5px;letter-spacing:.08em;color:rgba(235,225,255,.78);opacity:0;animation:essUp .7s ease 1.15s forwards}" +
    "#ess-intro .pt{position:absolute;width:4px;height:4px;border-radius:50%;background:#9ee7ff;box-shadow:0 0 8px #6fd6ff;opacity:0;animation:essPt 2.6s ease-in infinite}" +
    "#ess-intro .br{position:absolute;bottom:max(46px,env(safe-area-inset-bottom));width:120px;height:2px;border-radius:2px;background:rgba(255,255,255,.1);overflow:hidden}" +
    "#ess-intro .br i{display:block;height:100%;width:0;background:linear-gradient(90deg,#b8862f,#f7e3a6);animation:essBr 2.3s ease .2s forwards}" +
    "@keyframes essFl{60%{opacity:1;transform:rotateY(12deg) rotateX(-4deg) scale(1.04) translateZ(0)}100%{opacity:1;transform:rotateY(0) rotateX(0) scale(1) translateZ(0)}}" +
    "@keyframes essFt{0%,100%{transform:translateY(0) rotateY(0)}50%{transform:translateY(-6px) rotateY(6deg)}}" +
    "@keyframes essSh{to{left:120%}}@keyframes essFd{to{opacity:1}}@keyframes essRo{to{transform:rotate(360deg)}}" +
    "@keyframes essFr{to{opacity:1;transform:scaleX(1)}}@keyframes essGd{to{background-position:-200% 0}}" +
    "@keyframes essUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}" +
    "@keyframes essLn{to{width:min(62vw,240px)}}@keyframes essBr{to{width:100%}}@keyframes essPu{0%,100%{transform:scale(.9);opacity:.75}50%{transform:scale(1.05);opacity:1}}" +
    "@keyframes essPt{0%{opacity:0;transform:translateY(0) scale(.6)}20%{opacity:.9}100%{opacity:0;transform:translateY(-120px) scale(1)}}" +
    "@media (prefers-reduced-motion:reduce){#ess-intro *{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}}";
  var st = d.createElement("style"); st.textContent = css; (d.head || d.documentElement).appendChild(st);
  var o = d.createElement("div"); o.id = "ess-intro"; o.setAttribute("data-nt", "1"); o.setAttribute("aria-hidden", "true");
  var pt = "";
  for (var i = 0; i < 14; i++) pt += '<span class="pt" style="left:' + (8 + Math.random() * 84).toFixed(1) + '%;top:' + (40 + Math.random() * 45).toFixed(1) + '%;animation-delay:' + (Math.random() * 2.4).toFixed(2) + 's"></span>';
  o.innerHTML = '<div class="ry"></div><div class="hl"></div>' + pt + '<div class="st"><img alt="" src="' + logo + '"><div class="sh"></div></div><div class="fl"></div><div class="tt">EASTEL SUCCESS SYSTEM</div><div class="ln"></div><div class="sb">' + sub + '</div><div class="br"><i></i></div>';
  d.documentElement.appendChild(o);
  var hid = [];
  var done = false;
  function tutup() { if (done) return; done = true; o.classList.add("out"); setTimeout(function () { o.remove(); st.remove(); }, 700); }
  o.addEventListener("click", tutup);
  setTimeout(tutup, 3000);
})();
/* ESS: tab utama 4 page (Pelan Internet, Order Simkad, Peluang Bisnes, Strategi Bisnes). Butiran ejen (?n=&w=&id=) dibawa ke setiap tab. */
(function () {
  if (window.__essTabs) return; window.__essTabs = true;
  var q = location.search || "";
  var path = location.pathname.toLowerCase();
  var cur = /kedai\.html$/.test(path) ? "kedai" : /peluang\.html$/.test(path) ? "peluang" : /strategi\.html$/.test(path) ? "strategi" : "pelan";
  var tabs = [
    { k: "pelan", h: "./", a: "Pelan", b: "Internet", i: '<path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5 12a10.5 10.5 0 0 1 14 0"/><path d="M8.5 15.5a5.5 5.5 0 0 1 7 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/>' },
    { k: "kedai", h: "kedai.html", a: "Order", b: "Simkad", i: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M9 7.5h6v5H9z"/>' },
    { k: "peluang", h: "peluang.html", a: "Peluang", b: "Bisnes", i: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M3 13h18"/>' },
    { k: "strategi", h: "strategi.html", a: "Strategi", b: "Bisnes", i: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M2.5 20h19"/><path d="M14 7l3-3 3 3"/>' }
  ];
  var css =
    ":root{--ess-tabs-h:118px}" +
    "#ess-tabs{position:sticky;top:0;z-index:30;background:#140326;background:linear-gradient(180deg,#1b0430 0%,#140326 100%);color:#fff;font-family:Inter,'Helvetica Neue',Arial,sans-serif;box-shadow:0 6px 24px rgba(10,0,20,.35);padding-top:env(safe-area-inset-top,0px)}" +
    "#ess-tabs .t-in{max-width:1120px;margin:0 auto;padding:0 12px}" +
    "#ess-tabs .t-brand{display:flex;align-items:center;justify-content:space-between;gap:10px;height:46px;border-bottom:1px solid rgba(242,182,50,.18)}" +
    "#ess-tabs .t-logo{display:flex;align-items:center;gap:8px;min-width:0}" +
    "#ess-tabs .t-logo img{width:28px;height:28px;border-radius:50%;object-fit:cover;background:#fff;flex:none}" +
    "#ess-tabs .t-logo b{font-size:13px;font-weight:700;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    "#ess-tabs .t-badge{flex:none;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#1b0430;background:#f2b632;padding:4px 9px;border-radius:4px}" +
    "#ess-tabs nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;padding:6px 0 0}" +
    "#ess-tabs nav a{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:64px;padding:6px 2px 10px;color:rgba(255,255,255,.72);text-decoration:none;text-align:center;border-radius:8px 8px 0 0;-webkit-tap-highlight-color:rgba(242,182,50,.25);transition:background .15s,color .15s}" +
    "#ess-tabs nav a:hover{background:rgba(255,255,255,.06);color:#fff}" +
    "#ess-tabs nav svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}" +
    "#ess-tabs nav span{display:block;font-size:12px;line-height:1.2;font-weight:600;letter-spacing:.01em}" +
    "#ess-tabs nav a[aria-current=page]{color:#f2b632;background:rgba(242,182,50,.08)}" +
    "#ess-tabs nav a[aria-current=page]::after{content:'';position:absolute;left:18%;right:18%;bottom:0;height:3px;border-radius:3px 3px 0 0;background:#f2b632}" +
    "@media(min-width:720px){#ess-tabs nav a{flex-direction:row;gap:8px;min-height:56px}#ess-tabs nav span{font-size:13px}}" +
    ".page>.nav{top:calc(var(--ess-tabs-h) + 10px)!important}" +
    "section[id],[id]{scroll-margin-top:calc(var(--ess-tabs-h) + 80px)}";
  function draw() {
    if (document.getElementById("ess-tabs") || document.getElementById("ess-lock")) return;
    var s = document.createElement("style"); s.id = "ess-tabs-css"; s.textContent = css; document.head.appendChild(s);
    var h = '<div class="t-in"><div class="t-brand"><div class="t-logo"><img src="logo-eastel.png" alt="Eastel"><img src="logo-ess.png" alt="ESS"><b>Eastel Success System</b></div><span class="t-badge">Pengedar Sah</span></div><nav aria-label="Page utama">';
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i];
      h += '<a href="' + t.h + q + '"' + (t.k === cur ? ' aria-current="page"' : "") + '><svg viewBox="0 0 24 24" aria-hidden="true">' + t.i + "</svg><span>" + t.a + "<br>" + t.b + "</span></a>";
    }
    h += "</nav></div>";
    var bar = document.createElement("div"); bar.id = "ess-tabs"; bar.innerHTML = h;
    document.body.insertBefore(bar, document.body.firstChild);
    function fit() { document.documentElement.style.setProperty("--ess-tabs-h", bar.offsetHeight + "px"); }
    fit(); window.addEventListener("resize", fit);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw); else draw();
})();
/* ESS: kunci link ejen yang disekat. Senarai dari Google Sheet ESS (dan blocked.json) */
(function () {
  var P = new URLSearchParams(location.search);
  var root = document.documentElement;

  function lock() {
    var css =
      "html,body{margin:0;height:100%;background:#07060d}" +
      "#ess-lock{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;" +
      "background:radial-gradient(circle at 20% 10%,#3b1f7a 0,transparent 55%),radial-gradient(circle at 85% 90%,#0b5f86 0,transparent 55%),#07060d;" +
      "font-family:Poppins,Inter,Arial,sans-serif;color:#e9e7f2}" +
      "#ess-lock .c{max-width:440px;width:100%;background:rgba(20,18,34,.92);border:1px solid rgba(192,192,210,.35);border-radius:18px;padding:28px 24px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.6)}" +
      "#ess-lock .l{display:flex;justify-content:center;gap:14px;margin-bottom:18px}" +
      "#ess-lock .l img{width:56px;height:56px;border-radius:50%;object-fit:cover;background:#fff;border:2px solid #c0c0d2}" +
      "#ess-lock .b{display:inline-block;background:#B3261E;color:#fff;font-weight:700;font-size:12px;letter-spacing:.12em;padding:6px 14px;border-radius:999px;margin-bottom:14px}" +
      "#ess-lock h1{font-size:22px;margin:0 0 10px;color:#fff}" +
      "#ess-lock p{font-size:15px;line-height:1.55;margin:0 0 14px;color:#cfcde0}" +
      "#ess-lock .i{background:rgba(255,255,255,.05);border:1px solid rgba(192,192,210,.25);border-radius:12px;padding:14px;margin:16px 0;text-align:left;font-size:14px;line-height:1.8}" +
      "#ess-lock .i b{color:#fff}" +
      "#ess-lock a{display:block;background:linear-gradient(90deg,#6d3bd8,#1fa3d6);color:#fff;text-decoration:none;font-weight:700;padding:14px;border-radius:12px;font-size:15px}" +
      "#ess-lock small{display:block;margin-top:16px;font-size:11px;color:#8d8aa3;letter-spacing:.05em}";
    var msg = encodeURIComponent("Salam Team Leader Fikri, saya nak daftar di bawah Eastel Success System.");
    var html =
      '<div id="ess-lock" role="alertdialog" aria-live="assertive"><div class="c">' +
      '<div class="l"><img src="logo-eastel.png" alt="Eastel"><img src="logo-ess.png" alt="Eastel Success System"></div>' +
      '<span class="b">ID DISEKAT</span>' +
      "<h1>Akses Tidak Dibenarkan</h1>" +
      "<p>ID ini tidak berdaftar di bawah <b>Eastel Success System</b>. Link ini telah disekat dan tidak boleh digunakan.</p>" +
      '<div class="i">Untuk mendaftar, sila hubungi:<br><b>Team Leader Fikri</b><br>WhatsApp: <b>011-7606 9766</b><br>ID Eastel: <b>E-0080588</b></div>' +
      '<a href="https://wa.me/601176069766?text=' + msg + '" target="_blank" rel="noopener">Hubungi Team Leader Fikri</a>' +
      "<small>&copy; Eastel Success System</small>" +
      "</div></div>";
    function draw() {
      var s = document.createElement("style");
      s.textContent = css;
      document.head.appendChild(s);
      document.body.innerHTML = html;
      document.title = "Link Disekat | Eastel Success System";
      root.style.visibility = "visible";
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw);
    else draw();
  }

  if (P.get("sekat") === "1") { root.style.visibility = "hidden"; lock(); return; }

  var w = (P.get("w") || "").replace(/\D/g, "");
  if (w.charAt(0) === "0") w = "6" + w;
  var id = (P.get("id") || "").toUpperCase().replace(/\s/g, "");
  if (/^E\d/.test(id)) id = "E-" + id.slice(1);
  if (!w && !id) return;

  root.style.visibility = "hidden";
  var shown = false, done = false;
  function show() { if (!shown) { shown = true; root.style.visibility = "visible"; } }
  var t = setTimeout(show, 6000);
  function hit() { if (done) return; done = true; clearTimeout(t); shown = true; lock(); }

  var API = "https://script.google.com/macros/s/AKfycbxA-fx5-gnBwgMobghRuJbg-t53vGcjGmQ0iKnBqVXSxDkFb-wHJgZSotj6SzkHTsfQ/exec";
  var a = fetch(API + "?w=" + w + "&id=" + encodeURIComponent(id))
    .then(function (r) { return r.json(); })
    .then(function (d) { if (d && d.sekat) hit(); })
    .catch(function () {});

  var b = fetch("blocked.json?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : { sekat: [] }; })
    .then(function (d) {
      var list = (d && d.sekat) || [];
      for (var i = 0; i < list.length; i++) {
        var e = list[i] || {};
        var ew = String(e.w || "").replace(/\D/g, "");
        var eid = String(e.id || "").toUpperCase();
        if ((ew && ew === w) || (eid && eid === id)) { hit(); return; }
      }
    })
    .catch(function () {});

  Promise.all([a, b]).then(function () { if (!done) { clearTimeout(t); show(); } });
})();
/* ESS: Robot pembantu closing (berskrip). Sentuh robot untuk buka chat. */
(function () {
  if (window.__essBot) return; window.__essBot = true;
  var P = new URLSearchParams(location.search);
  var q = location.search || "";
  var NAMA = (P.get("n") || "Fikri").trim();
  var W = (P.get("w") || "601176069766").replace(/\D/g, "");
  if (W.charAt(0) === "0") W = "6" + W;
  function wa(t) { return "https://wa.me/" + W + "?text=" + encodeURIComponent(t); }
  var ORDER = "kedai.html" + q, PELUANG = "peluang.html" + q, STRATEGI = "strategi.html" + q;
  var WA_SIM = wa("Salam " + NAMA + ", saya dari page Eastel. Saya berminat pelan EZ35 dan nak order simkad.");
  var WA_BIZ = wa("Salam " + NAMA + ", saya dari page Eastel. Saya nak tahu cara mula bisnes Eastel.");
  var WA_JOIN = wa("Salam " + NAMA + ", saya dari page Eastel. Saya nak jadi Business User Eastel, modal RM53. Boleh bantu daftar?");
  var WA_LAIN = wa("Salam " + NAMA + ", saya dari page Eastel. Saya ada soalan.");

  var N = {
    mula: { m: ["Hai! 👋 Saya robot pembantu <b>Eastel Success System</b>.", "Abang/kakak nak yang mana?"],
      b: [["📱 Jimat bil telefon", "sim"], ["💼 Cari bisnes sampingan", "biz"], ["🤖 Nak Robot ESS sendiri", "robotku"], ["❓ Ada soalan lain", "lain"]] },

    sim: { m: ["Bagus! Sekarang bil telefon sebulan lebih kurang berapa?"],
      b: [["Bawah RM35", "simNilai"], ["RM35 – RM60", "simNilai"], ["Lebih RM60", "simNilai"]] },
    simNilai: { m: ["Dengan <b>EZ35</b>, RM35 sebulan dapat:", "✅ 200GB internet laju + 100GB hotspot<br>✅ Call tanpa had (FUP 1,000 minit)<br>✅ Data tak habis boleh <b>carry forward</b> sampai 1,000GB kalau reload sebelum due date", "Apa yang buat abang/kakak masih fikir?"],
      b: [["Nak kekal nombor lama", "simNombor"], ["Takut terikat kontrak", "simKontrak"], ["Line ok ke?", "simLine"], ["Susah nak daftar?", "simDaftar"], ["Dah yakin, nak order!", "t_order"]] },
    simNombor: { m: ["Boleh! Nombor kekal sama. Proses pindah lebih kurang <b>2 hari bekerja</b> je."], b: [["🛒 Order simkad sekarang", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simKontrak: { m: ["Tiada kontrak langsung. Reload RM35 sebulan je."], b: [["🛒 Order simkad RM10", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simLine: { m: ["Cuba 1 simkad dulu, <b>RM10</b> je. Kalau puas hati, baru pindah nombor utama."], b: [["🛒 Cuba 1 simkad", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simDaftar: { m: ["Senang! Lepas terima simkad, anda dapat <b>Panduan Ahli Baru</b> dengan video setiap step, dan upline bantu terus."], b: [["🛒 Order + dapat panduan", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simClose: { m: ["Mantap! 🎉 Nak order untuk diri sendiri je, atau keluarga sekali? (maksimum 5 simkad satu IC)"],
      b: [["1 simkad", ORDER, 1], ["2 – 5 simkad", ORDER, 1], ["💬 WhatsApp " + NAMA + " dulu", WA_SIM, 1]] },

    biz: { m: ["Best! Abang/kakak cari bisnes untuk apa?"],
      b: [["Duit poket tambahan", "bizNilai"], ["Bisnes serius", "bizNilai"], ["Nak tahu dulu", "bizNilai"]] },
    bizNilai: { m: ["Ringkasnya bisnes Eastel:", "✅ Modal permulaan <b>RM53</b> sekali bayar (RM10 simkad, RM8 pos, RM35 pelan bulan pertama), lepas tu reload <b>RM35</b> sebulan untuk line sendiri, tiada yuran tersembunyi<br>✅ Komisen reload 3 level: <b>13% + 3% + 8% = 24%</b><br>✅ Bonus setiap pendaftaran<br>✅ Berlesen SKMM (Anchor Communications), program keahlian patuh Syariah", "Apa yang abang/kakak nak tahu lagi?"],
      b: [["Ni MLM ke?", "bizMlm"], ["Saya tak pandai jual", "bizJual"], ["Berapa boleh dapat?", "s_kira"], ["Tak ada masa", "bizMasa"], ["Dah yakin, nak join!", "t_join"]] },
    bizMlm: { m: ["Ni dealer telco berdaftar. Pendapatan datang dari reload pelanggan sebenar, bukan yuran ahli."], b: [["Tengok cara ia berfungsi", PELUANG, 1], ["Ada soalan lagi", "bizNilai"]] },
    bizJual: { m: ["Jangan risau. Ada sistem, panduan dan strategi siap. Ramai mula dengan guna sendiri dulu."], b: [["📊 Lihat Strategi", STRATEGI, 1], ["Ada soalan lagi", "bizNilai"]] },
    bizBerapa: { m: ["Contoh kiraan: 100 pengguna Level 1 reload RM35 = <b>RM455 sebulan</b> (13%). Hasil sebenar bergantung usaha dan team.", "🎯 <b>Strategi:</b> Fokus diri sendiri: sebulan 30 hari, cukup <b>1 orang seminggu</b> yang nak Robot sendiri bantu closing untuk income kedua dia. Bila semua ahli sepakat buat sama setiap bulan, Level 2 & 3 besarkan pendapatan lebih cepat."], b: [["💬 Sembang dengan " + NAMA, WA_BIZ, 1], ["Ada soalan lagi", "bizNilai"]] },
    bizMasa: { m: ["Boleh buat ikut masa sendiri, semua dari telefon."], b: [["🚀 Nak mula sekarang", "bizClose"], ["Ada soalan lagi", "bizNilai"]] },
    bizClose: { m: ["Modal RM53 sekali je (RM10 simkad, RM8 pos, RM35 pelan), lepas tu RM35 sebulan untuk line sendiri. " + NAMA + " bantu setup dari hari pertama. Nak mula sekarang?"],
      b: [["✅ Ya, saya nak join", WA_JOIN, 1], ["💬 Tanya " + NAMA + " dulu", WA_BIZ, 1]] },

    lain: { m: ["Boleh tanya terus " + NAMA + " di WhatsApp. Biasanya dibalas cepat. 😊"], b: [["💬 WhatsApp " + NAMA, WA_LAIN, 1], ["⬅ Menu utama", "mula"]] }
  };

  var ID = (P.get("id") || "E-0080588").toUpperCase();
  var path = location.pathname.toLowerCase();
  var PG = /kedai\.html$/.test(path) ? "kedai" : /peluang\.html$/.test(path) ? "peluang" : /strategi\.html$/.test(path) ? "strategi" : "pelan";
  var NB = "<br>", DIS = "<i>*Contoh pengiraan, bukan jaminan pendapatan.</i>";
  function add(o) { for (var k in o) N[k] = o[k]; }
  var MENU = {
    pelan: { t: "page <b>Pelan Internet</b>", b: [["🎯 Cadang pelan sesuai untuk saya", "Q:1"], ["📋 Banding semua pelan", "p_pelan"], ["🧮 Kira jimat bil saya", "p_jimat"], ["🆕 Nombor baru, macam mana?", "p_baru"], ["🔁 Kekal nombor lama", "p_mnp"], ["❓ Soalan lazim", "p_faq"]] },
    kedai: { t: "page <b>Order Simkad</b>", b: [["💰 Harga & kos pos", "k_harga"], ["🚚 Berapa lama sampai?", "k_sampai"], ["💳 Cara bayar & order", "k_cara"], ["❓ Boleh COD? Tracking?", "k_faq"]] },
    peluang: { t: "page <b>Peluang Bisnes</b>", b: [["💵 Kos nak join", "b_kos"], ["🎁 Apa saya dapat", "b_dapat"], ["📈 Komisen & bonus", "b_komisen"], ["🎯 Sesuai ke saya?", "Z:1"], ["🛡️ Ni skim ke?", "b_skim"], ["🚀 Cara mula", "b_mula"]] },
    strategi: { t: "page <b>Strategi Bisnes</b>", b: [["💸 Cara dealer dibayar", "s_bayar"], ["🧮 Kiraan 5 business user", "s_kira"], ["🏆 Senario terbaik", "s_terbaik"], ["📅 Gerak kerja 4 minggu", "s_minggu"], ["✅ Sasaran & checklist harian", "s_harian"], ["🧰 Alat yang dapat", "s_alat"]] }
  }[PG];
  N.mula = { m: ["Hai! 👋 Saya Robot ESS, pembantu " + NAMA + ".", "Saya dah hafal semua info " + MENU.t + " ni. Nak tanya apa?"],
    b: [["🤖 Nak Robot ESS sendiri", "robotku"]].concat(MENU.b, [["📱 Nak jimat bil", "sim"], ["💼 Nak buat bisnes", "biz"], ["❓ Soalan lain", "lain"]]) };
  var JOIN = [["✅ Saya nak join", WA_JOIN, 1], ["📊 Lihat Strategi", STRATEGI, 1]];
  var BELI = [["🛒 Order simkad", ORDER, 1], ["💬 WhatsApp " + NAMA, WA_SIM, 1]];
  add({
    /* PELAN */
    p_pelan: { m: ["Semua pelan bulanan 30 hari, panggilan tanpa had (FUP 1,000 minit) dan data dibawa ke hadapan:", "• <b>EZ15</b> RM15: 30GB, 15 hari, tiada bawa ke hadapan" + NB + "• <b>EZ35</b> RM35: 200GB + 100GB hotspot ⭐ paling popular" + NB + "• <b>EZ50</b> RM50: 500GB, roaming 3GB" + NB + "• <b>EZ68</b> RM68: 700GB, roaming 5GB" + NB + "• <b>EZ98</b> RM98: 999GB, roaming 10GB", "Roaming data percuma Indonesia, Singapura, Thailand untuk EZ50 ke atas. Ada juga <b>EZYEARZ</b> RM78 sah 720 hari, dan tambahan EZPLUS RM10 (+30GB), EZDAY RM3, EZWEEK RM7, EZ365D RM240."], b: [["🎯 Bantu saya pilih", "Q:1"]].concat(BELI, [["🧮 Kira jimat bil saya", "p_jimat"]]) },
    p_jimat: { m: ["Bil sebulan sekarang lebih kurang berapa?"], b: [["RM50", "p_j50"], ["RM80", "p_j80"], ["RM100", "p_j100"], ["RM150", "p_j150"]] },
    p_j50: { m: ["Tukar ke EZ35, jimat <b>RM15 sebulan</b>, lebih kurang <b>RM180 setahun</b>. Simkad RM10 je.", "💡 Tahu tak? Line yang sama ni boleh <b>jana income</b> juga."], b: BELI.concat([["💡 Macam mana jana income?", "j_biz"]]) },
    p_j80: { m: ["Tukar ke EZ35, jimat <b>RM45 sebulan</b>, lebih kurang <b>RM540 setahun</b>. Simkad RM10 je.", "💡 Tahu tak? Line yang sama ni boleh <b>jana income</b> juga."], b: BELI.concat([["💡 Macam mana jana income?", "j_biz"]]) },
    p_j100: { m: ["Tukar ke EZ35, jimat <b>RM65 sebulan</b>, lebih kurang <b>RM780 setahun</b>. Simkad RM10 je.", "💡 Tahu tak? Line yang sama ni boleh <b>jana income</b> juga."], b: BELI.concat([["💡 Macam mana jana income?", "j_biz"]]) },
    p_j150: { m: ["Tukar ke EZ35, jimat <b>RM115 sebulan</b>, lebih kurang <b>RM1,380 setahun</b>. Simkad RM10 je.", "💡 Tahu tak? Line yang sama ni boleh <b>jana income</b> juga."], b: BELI.concat([["💡 Macam mana jana income?", "j_biz"]]) },
    p_baru: { m: ["Nombor baru, 4 langkah:", "1️⃣ Beli simkad RM10" + NB + "2️⃣ Masukkan SIM, muat turun Eastel App" + NB + "3️⃣ Tekan Activate SIM, imbas IC & wajah (eKYC)" + NB + "4️⃣ Pilih pelan, bayar, restart telefon"], b: BELI },
    p_mnp: { m: ["Kekal nombor lama (prabayar & pascabayar boleh pindah):", "1️⃣ Jelaskan bil tertunggak dengan telco lama" + NB + "2️⃣ Dapatkan simkad Eastel RM10" + NB + "3️⃣ Activate SIM, pilih <b>Port In</b>, lengkapkan eKYC & pilih pelan" + NB + "4️⃣ Guna SIM lama dulu sampai dapat SMS berjaya (biasanya 2 hari bekerja), baru masukkan SIM Eastel"], b: BELI },
    p_faq: { m: ["Soalan yang selalu orang tanya:"], b: [["Siapa Eastel?", "p_f1"], ["Dokumen apa perlu?", "p_f2"], ["Data tak habis hilang ke?", "p_f3"], ["Berapa SIM satu IC?", "p_f4"], ["Line ok kat kawasan saya?", "p_f5"]] },
    p_f1: { m: ["Eastel diurus <b>Anchor Communications Sdn. Bhd.</b>, berlesen SKMM. Operator maya (MVNO) dengan rangkaian 5G & 4G."], b: BELI.concat([["❓ Soalan lain", "p_faq"]]) },
    p_f2: { m: ["MyKad, MyPR, MyTentera atau MyKAS. Warga asing guna pasport. Umur minimum 12 tahun."], b: BELI.concat([["❓ Soalan lain", "p_faq"]]) },
    p_f3: { m: ["Tak hilang. Data dibawa ke hadapan bila pelan diperbaharui dalam tempoh (auto-renew hidup), terkumpul sampai 1,000GB."], b: BELI.concat([["❓ Soalan lain", "p_faq"]]) },
    p_f4: { m: ["Sehingga <b>5 SIM aktif</b> satu IC. Boleh order untuk keluarga sekali."], b: BELI.concat([["❓ Soalan lain", "p_faq"]]) },
    p_f5: { m: ["Eastel guna rangkaian 5G & 4G. Paling selamat, cuba 1 simkad RM10 dulu, kalau puas hati baru pindah nombor utama. Boleh juga tekan <b>Semak Liputan</b> di page ni."], b: BELI.concat([["❓ Soalan lain", "p_faq"]]) },
    /* KEDAI */
    k_harga: { m: ["Simkad <b>RM10</b> seunit. Pos flat setiap order, tak kira berapa unit:", "• Semenanjung <b>RM8</b>" + NB + "• Sabah, Sarawak & Labuan <b>RM16</b>", "Contoh: 1 simkad ke Semenanjung = <b>RM18</b>. 3 simkad = RM38."], b: [["🛒 Isi borang order", ORDER, 1], ["🚚 Berapa lama sampai?", "k_sampai"]] },
    k_sampai: { m: ["Dihantar guna <b>J&T Express</b> dengan nombor tracking.", "• Semenanjung: 1–3 hari bekerja" + NB + "• Sabah/Sarawak: sekitar 5–8 hari bekerja"], b: [["🛒 Order sekarang", ORDER, 1], ["💳 Cara bayar", "k_cara"]] },
    k_cara: { m: ["Order 4 langkah je:", "1️⃣ Isi borang, tekan butang WhatsApp" + NB + "2️⃣ Kami sahkan stok & bagi maklumat bayaran (DuitNow QR atau transfer bank)" + NB + "3️⃣ Hantar resit dalam chat yang sama" + NB + "4️⃣ Kami pos & bagi nombor tracking J&T"], b: [["🛒 Isi borang sekarang", ORDER, 1], ["💬 WhatsApp " + NAMA, WA_SIM, 1]] },
    k_faq: { m: ["Tiada COD, bayar dulu baru pos. Nombor tracking J&T dihantar melalui WhatsApp, dan tarikh pos dimaklumkan lepas bayaran disahkan."], b: [["🛒 Order sekarang", ORDER, 1], ["💰 Harga & pos", "k_harga"]] },
    /* PELUANG */
    b_kos: { m: ["Dua angka je:", "• Modal permulaan <b>RM53</b>, bayar sekali: RM10 simkad + RM8 pos + RM35 pelan bulan pertama" + NB + "• Bulan seterusnya: reload <b>RM35 sebulan</b> untuk line sendiri" + NB + "• Sabah, Sarawak & Labuan: pos RM16, jadi modal RM61" + NB + "• Yuran tersembunyi: <b>tiada</b>", "Kurang RM2 sehari untuk jalankan bisnes sendiri."], b: JOIN.concat([["📈 Komisen & bonus", "b_komisen"]]) },
    b_dapat: { m: ["Semua dah siap untuk mula:", "✅ Simkad & line Eastel sendiri" + NB + "✅ Sistem EastelCore Team (tak perlu langgan sendiri)" + NB + "✅ Landing page sendiri untuk kongsi" + NB + "✅ Bantuan setup step by step" + NB + "✅ Robot ESS 24 jam dalam page anda, jawab soalan prospek masa anda tidur"], b: JOIN.concat([["💵 Kos nak join", "b_kos"]]) },
    b_komisen: { m: ["Komisen reload 3 level: <b>13%</b> Level 1, <b>3%</b> Level 2, <b>8%</b> Level 3, jumlah <b>24%</b>.", "Contoh: 100 pengguna Level 1 reload RM35 = <b>RM455 sebulan</b>.", "Bonus setiap pendaftaran (reload RM35): RM8 nombor baru / RM13 MNP (tier 1–10), naik sampai RM13 / RM20 (101 pendaftaran ke atas).", DIS], b: JOIN.concat([["🧮 Tengok kiraan penuh", "s_kira"]]) },
    b_sesuai: { m: ["Kalau aktif di phone, dah separuh jalan:", "• Suri rumah, buat dari rumah ikut masa sendiri" + NB + "• Pekerja yang nak side income, lepas waktu kerja" + NB + "• Student, mula dengan circle sendiri" + NB + "• Sesiapa aktif WhatsApp, TikTok atau FB", "Tak perlu stok, tak wajib live, tak pandai teknologi pun " + NAMA + " bantu setup."], b: JOIN },
    b_skim: { m: ["Bukan skim. Eastel diurus <b>Anchor Communications Sdn. Bhd.</b>, berlesen SKMM (NSP & ASP), dan program keahlian disahkan <b>patuh Syariah</b>. Pendapatan datang daripada reload sebenar pelanggan."], b: JOIN.concat([["📈 Komisen & bonus", "b_komisen"]]) },
    b_mula: { m: ["Mula dalam 3 langkah:", "1️⃣ WhatsApp " + NAMA + ", dia terangkan semua dulu" + NB + "2️⃣ Daftar & aktifkan simkad. Di Referral Details tulis ID: <b>" + ID + "</b>" + NB + "3️⃣ Ikut gerak kerja 5 Business User sebulan bersama team"], b: JOIN },
    /* STRATEGI */
    s_bayar: { m: ["Dealer dibayar dari 2 sumber:", "💰 <b>Komisen reload setiap bulan</b>: 13% + 3% + 8% = 24%" + NB + "🎁 <b>Bonus onboarding</b> setiap pendaftaran (reload RM35):", "• 1–10: RM8 baru / RM13 MNP" + NB + "• 11–30: RM9 / RM14" + NB + "• 31–50: RM10 / RM15" + NB + "• 51–100: RM11 / RM17" + NB + "• 101+: RM13 / RM20"], b: JOIN.concat([["🧮 Kiraan 5 business user", "s_kira"]]) },
    s_kira: { m: ["Kiraan sistem 5 Business User sebulan:", "• Bulan 1: 5 pendaftaran × RM8–RM13 = <b>RM40–RM65</b>" + NB + "• Bulan 2: bonus RM40–RM65 + komisen 10 pengguna × RM35 × 13% (RM45.50) = <b>RM85.50–RM110.50</b>", "5 Business User sebulan dah tutup kos RM35 anda. Bila <b>setiap ahli sepakat</b> buat 5 sebulan juga: bulan 4 ≈ <b>RM1,653</b>, bulan 6 ≈ <b>RM7,535</b> sebulan.", "🎯 <b>Strategi:</b> Fokus diri sendiri: sebulan 30 hari, cukup <b>1 orang seminggu</b> yang nak Robot sendiri bantu closing untuk income kedua dia. Bila semua ahli sepakat buat sama setiap bulan, Level 2 & 3 besarkan pendapatan lebih cepat.", DIS], b: JOIN.concat([["🏆 Senario terbaik", "s_terbaik"]]) },
    s_terbaik: { m: ["Kalau anda DAN setiap ahli konsisten dapat 5 Business User setiap bulan, semua reload RM35:", "• Bulan 3: ≈ RM502 sebulan" + NB + "• Bulan 4: ≈ RM1,653" + NB + "• Bulan 6: ≈ <b>RM7,535</b> sebulan" + NB + "• Bulan 12: ≈ RM79,010 sebulan", "Ni bila semua ahli sepakat dan konsisten. Hasil sebenar bergantung usaha team.", DIS], b: JOIN.concat([["📅 Gerak kerja 4 minggu", "s_minggu"]]) },
    s_minggu: { m: ["Gerak kerja 4 minggu:", "1️⃣ <b>Mula</b>: beli SIM & aktifkan, tulis 30 nama kenalan, pasang skrip WhatsApp" + NB + "2️⃣ <b>Kongsi</b>: page pelanggan + 1 video/poster sehari, mulakan 5 perbualan" + NB + "3️⃣ <b>Tutup</b>: susulan hari 1, 3, 7, upline bantu tutup dalam group 3 orang (2–3 pendaftaran)" + NB + "4️⃣ <b>Duplikasi</b>: capai 5 Business User, bantu orang baru mula"], b: JOIN.concat([["✅ Checklist harian", "s_harian"]]) },
    s_harian: { m: ["Sasaran: <b>1 perbualan serius sehari</b> ≈ 25 sebulan ≈ 5 Business User (kadar tutup sekitar 20%).", "Checklist harian:" + NB + "✔ 1 status WhatsApp" + NB + "✔ 1 perbualan baru" + NB + "✔ Susulan prospek ikut skrip" + NB + "✔ Semak reload pelanggan yang hampir tamat"], b: JOIN.concat([["🧰 Alat yang dapat", "s_alat"]]) },
    s_alat: { m: ["Anda tak mula kosong:", "• Page pelanggan percuma (lepas daftar & aktifkan simkad)" + NB + "• Skrip WhatsApp automatik: greeting & quick replies" + NB + "• Kit video & poster baru setiap minggu"], b: JOIN }
  });

  /* ESS: Robot faham ayat (taip soalan sendiri). Tak guna AI luar, percuma, jalan 24 jam. */
  var SLANG = {
    nk:"nak", nak:"nak", extra:"tambah", lebihan:"tambah", mau:"nak", mo:"nak", ingin:"nak", hendak:"nak", x:"tak", tk:"tak", tak:"tak", tidak:"tak", tiada:"tak", xde:"takada", takde:"takada", xda:"takada", tade:"takada",
    brp:"berapa", berape:"berapa", brape:"berapa", bape:"berapa", bpe:"berapa", hrga:"harga", hrg:"harga", price:"harga", camne:"macamana", camana:"macamana", cmne:"macamana", cmna:"macamana", mcm:"macam", mcmna:"macamana", macammana:"macamana", gmn:"macamana", gimana:"macamana", how:"macamana",
    sy:"saya", sya:"saya", aku:"saya", i:"saya", sye:"saya", ko:"awak", kau:"awak", u:"awak", you:"awak", korang:"awak", anda:"awak",
    dgn:"dengan", dg:"dengan", utk:"untuk", tuk:"untuk", for:"untuk", yg:"yang", jd:"jadi", jdi:"jadi", dah:"sudah", dh:"sudah", da:"sudah", blh:"boleh", bleh:"boleh", leh:"boleh", bole:"boleh", can:"boleh",
    sim:"simkad", simcard:"simkad", kad:"simkad", line:"talian", talian:"talian", coverage:"liputan", signal:"liputan", siknal:"liputan", line_ok:"liputan",
    bsnes:"bisnes", bisnis:"bisnes", business:"bisnes", biz:"bisnes", busines:"bisnes", join:"sertai", joint:"sertai", daftar:"sertai", register:"sertai", sertai:"sertai",
    tq:"terimakasih", tqvm:"terimakasih", thanks:"terimakasih", thank:"terimakasih", tenkiu:"terimakasih", ty:"terimakasih", ok:"ok", okay:"ok", okey:"ok", oke:"ok", baik:"ok", noted:"ok",
    salam:"salam", assalamualaikum:"salam", askum:"salam", hai:"hai", hi:"hai", hello:"hai", helo:"hai", hye:"hai", hey:"hai",
    gb:"gb", giga:"gb", mb:"gb", internet:"data", data:"data", kuota:"data", quota:"data", unlimited:"tanpahad", unlimitid:"tanpahad",
    rm:"rm", ringgit:"rm", hringgit:"rm", byr:"bayar", bayaq:"bayar", pay:"bayar", transfer:"bayar", duitnow:"bayar", qr:"bayar", cod:"cod",
    pos:"pos", postage:"pos", shipping:"pos", delivery:"pos", hantar:"pos", sampai:"sampai", tracking:"tracking", track:"tracking", jnt:"tracking",
    nombor:"nombor", no:"nombor", number:"nombor", num:"nombor", port:"pindah", mnp:"pindah", portin:"pindah", pindah:"pindah", tukar:"pindah", kekal:"kekal", maintain:"kekal",
    mlm:"mlm", skim:"skim", scam:"skim", tipu:"skim", piramid:"skim", halal:"syariah", syariah:"syariah", shariah:"syariah", haram:"syariah",
    komisen:"komisen", commission:"komisen", untung:"komisen", income:"pendapatan", pendapatan:"pendapatan", gaji:"pendapatan", duit:"pendapatan", earning:"pendapatan",
    modal:"modal", yuran:"modal", fee:"modal", fees:"modal", kos:"kos", cost:"kos", mahal:"mahal", murah:"murah", sibuk:"sibuk", busy:"sibuk",
    nanti:"nanti", fikir:"fikir", think:"fikir", tgk:"tengok", tengok:"tengok", dulu:"dulu", dlu:"dulu", esok:"nanti", lain:"lain", kali:"kali",
    robot:"robot", bot:"robot", ai:"robot", manusia:"orang", human:"orang", admin:"orang", agent:"orang", ejen:"orang", owner:"orang",
    order:"order", oder:"order", beli:"order", buy:"order", tempah:"order", purchase:"order", dapatkan:"order", aktif:"aktif", activate:"aktif", aktifkan:"aktif", ekyc:"aktif",
    hotspot:"hotspot", tethering:"hotspot", roaming:"roaming", oversea:"roaming", luarnegara:"roaming", esim:"esim", "5g":"5g", "4g":"5g",
    ic:"ic", mykad:"ic", pasport:"ic", passport:"ic", dokumen:"ic", foreigner:"asing", asing:"asing", bangla:"asing", indon:"asing", umur:"umur", age:"umur", student:"pelajar", pelajar:"pelajar", budak:"pelajar",
    bil:"bil", bill:"bil", sebulan:"bulanan", bulan:"bulanan", monthly:"bulanan", month:"bulanan", reload:"reload", topup:"reload", top:"reload", renew:"reload",
    kontrak:"kontrak", contract:"kontrak", ikat:"kontrak", terikat:"kontrak", lock:"kontrak", pelan:"pelan", plan:"pelan", pakej:"pelan", package:"pelan", ez35:"ez35", ez15:"pelan", ez50:"pelan", ez68:"pelan", ez98:"pelan",
    carry:"bawa", forward:"bawa", hangus:"hangus", hilang:"hangus", burn:"hangus", lebih:"lebih", baki:"hangus",
    jual:"jual", sell:"jual", selling:"jual", pandai:"pandai", reti:"pandai", tahu:"tahu", tau:"tahu", tak_pandai:"tidakpandai",
    siapa:"siapa", who:"siapa", eastel:"eastel", anchor:"eastel", syarikat:"syarikat", company:"syarikat", lesen:"lesen", skmm:"lesen", mcmc:"lesen", sah:"lesen", legit:"lesen", berdaftar:"lesen",
    langkah:"langkah", step:"langkah", cara:"macamana", mula:"mula", start:"mula", panduan:"panduan", guide:"panduan", video:"panduan",
    strategi:"strategi", plan_bisnes:"strategi", team:"team", downline:"team", upline:"team", leader:"team",
    stok:"stok", stock:"stok", live:"live", tiktok:"live", kedai:"kedaifizikal", shop:"kedaifizikal", lokasi:"kedaifizikal", alamat:"kedaifizikal",
    family:"keluarga", famili:"keluarga", keluarga:"keluarga", anak:"keluarga", isteri:"keluarga", suami:"keluarga", mak:"keluarga", ayah:"keluarga"
  };
  function norm(t) {
    t = String(t || "").toLowerCase().replace(/rm\s*(\d)/g, "rm $1").replace(/(\d)\s*gb/g, "$1 gb").replace(/[^a-z0-9\s]/g, " ");
    return " " + t.split(/\s+/).filter(Boolean).map(function (w) { return SLANG[w] || w.replace(/(.)\1{2,}/g, "$1"); }).join(" ") + " ";
  }
  function has(s, w) { return s.indexOf(" " + w + " ") > -1 || (w.length > 5 && s.indexOf(w) > -1); }
  /* [nod jawapan, kata kunci, berat]. Ayat yang paling banyak padan menang. */
  var INTENT = [
    ["t_khabar", ["apa khabar", "khabar", "sihat", "macamana awak", "awak ok", "ok tak awak", "camne hari ni", "macamana hari ni", "awak sihat"], 3],
    ["t_nama", ["nama awak", "siapa nama", "nama robot", "awak nama"], 3],
    ["t_lucu", ["haha", "hehe", "huhu", "lol", "wkwk", "kahkah", "lawak"], 1.5],
    ["t_bye", ["bye", "selamat tinggal", "jumpa lagi", "gerak dulu", "chow", "nak tidur", "pergi dulu"], 2.5],
    ["t_maaf", ["maaf", "sorry", "sori", "mintak maaf"], 2],
    ["t_puji", ["pandai", "bijak", "terbaik", "mantap", "power", "hebat", "comel", "cun", "best robot", "robot best", "robot pandai", "pandai robot", "robot bijak"], 1.2],
    ["t_marah", ["bodoh", "bengong", "tak guna", "bangang", "robot lembap", "tak faham soalan", "tak jawab", "menyampah", "geram"], 2.5],
    ["t_bosan", ["bosan", "boring", "saja tanya", "saja je", "test", "testing", "cuba cuba"], 1.5],
    ["t_besar", ["5 angka", "lima angka", "6 angka", "enam angka", "4 angka", "empat angka", "10k", "5k", "20k", "100k", "puluh ribu", "ribu sebulan", "rm 10000", "rm 5000", "kaya", "jadi kaya", "jutawan", "pendapatan besar", "duit besar", "full time", "fulltime", "berhenti kerja", "pencen awal", "pendapatan tinggi", "paling tinggi", "maksimum", "top leader"], 3],
    ["t_income", ["tambah pendapatan", "cari pendapatan", "nak pendapatan", "ajar saya", "tolong ajar", "cari duit", "buat duit", "jana pendapatan", "tambah duit", "side pendapatan", "pendapatan tambahan", "duit lebih", "duit tambahan", "boleh bantu", "bantu saya", "berjaya ke", "boleh berjaya", "berjaya", "mampu ke", "boleh dapat ke", "betul ke boleh", "berbaloi", "worth", "ubah hidup", "bayar hutang", "pendapatan sampingan", "kerja sampingan"], 2.4],
    ["t_apa", ["bisnes apa", "apa bisnes", "bisnes", "produk", "jual apa", "apa ni", "macamana bisnes", "bisnes ni jalan", "konsep", "buat apa", "kerja apa", "eastel ni apa"], 1.5],
    ["t_hai", ["salam", "hai", "selamat pagi", "selamat petang", "selamat malam"], 1],
    ["t_tq", ["terimakasih", "terima kasih", "tq", "thanks", "thank you", "tenkiu", "makasih"], 2],
    ["robotku", ["nak robot", "robot sendiri", "dapat robot", "page sendiri", "nak page", "robot macam ni", "nak bot"], 2.6],
    ["t_robot", ["robot", "orang", "awak siapa", "siapa awak", "real ke", "nombor whatsapp", "contact", "hubungi", "cakap dengan"], 2],
    ["t_ok", ["ok", "faham", "baiklah", "set", "boleh juga", "okla"], 0.6],
    ["t_nanti", ["nanti", "fikir dulu", "fikir", "tengok dulu", "lain kali", "tak sekarang", "bincang", "tanya suami", "tanya isteri", "tanya wife", "tanya husband"], 2],
    ["t_mahal", ["mahal", "tak mampu", "takada duit", "takada bajet", "bajet"], 2],
    ["t_order", ["nak order", "order", "nak simkad", "nak cuba", "nak pakai", "macamana nak dapat", "nak tukar", "satu simkad", "nak sim", "beli sim"], 2],
    ["t_join", ["nak sertai", "sertai", "nak bisnes", "jadi dealer", "jadi ejen", "nak jadi", "business user", "jadi business", "berminat", "masuk bisnes", "nak masuk"], 2.2],
    ["Q:1", ["cadang", "cadangkan", "recommend", "pilih pelan", "pelan mana", "pelan terbaik", "mana satu", "wifi rumah", "ganti wifi", "wifi", "broadband"], 2.5],
    ["p_pelan", ["pelan", "pakej", "pelan lain", "senarai pelan", "semua pelan", "ez35", "berapa gb", "gb", "data", "tanpahad", "plans", "what plan", "ada plan", "call", "panggilan", "call free", "whatsapp call", "pelan dapat apa", "beza pelan"], 1],
    ["t_jimat", ["jimat", "bil", "bulanan bayar", "bayar bulanan", "bil saya", "bil telefon", "bil mahal", "jimat berapa", "kalau pindah", "save money"], 1.2],
    ["p_baru", ["nombor baru", "aktif", "macamana aktif", "langkah aktif", "nombor cantik", "pilih nombor", "dah sampai", "sim sampai dah"], 1.5],
    ["p_mnp", ["kekal", "pindah", "kekal nombor", "nombor lama", "nombor sama", "pindah in", "pindah telco", "dari celcom", "dari maxis", "dari digi", "dari umobile"], 2],
    ["p_f1", ["siapa eastel", "eastel", "syarikat", "lesen", "telco apa", "line apa", "rangkaian apa", "network apa", "celcom", "maxis", "digi", "umobile", "pakai line"], 1],
    ["p_f2", ["ic", "dokumen", "asing", "umur", "warga asing", "orang asing", "bukan warganegara"], 1.5],
    ["p_f3", ["bawa", "hangus", "data lebih", "tak habis"], 2],
    ["p_f4", ["berapa simkad", "berapa talian", "keluarga", "satu ic", "5 simkad", "untuk keluarga", "2 simkad", "dua simkad", "3 simkad", "banyak simkad", "lebih dari satu"], 1.5],
    ["p_f5", ["liputan", "talian ok", "laju", "5g", "kawasan saya", "lembap", "slow", "sabah", "sarawak", "kampung", "pedalaman", "ok tak"], 1.5],
    ["t_hotspot", ["hotspot", "share data", "kongsi data", "share internet", "kongsi internet"], 2], ["t_roaming", ["roaming", "luar negara", "singapore", "singapura", "thailand", "indonesia", "overseas", "abroad", "luar malaysia"], 2], ["t_kontrak", ["kontrak", "cancel", "batal", "berhenti", "komitmen", "commitment", "terminate"], 3],
    ["k_harga", ["harga simkad", "harga", "berapa simkad", "pos", "berapa ringgit", "rm", "sim berapa", "simkad berapa", "price"], 1],
    ["k_sampai", ["sampai", "berapa lama", "berapa hari", "bila dapat", "bila sampai"], 1.5],
    ["k_cara", ["bayar", "macamana order", "cara order", "cara bayar"], 1.5],
    ["k_faq", ["cod", "tracking"], 2],
    ["t_kedai", ["kedaifizikal", "ambil sendiri", "walk in"], 2],
    ["b_kos", ["modal", "kos", "kos join", "berapa nak sertai", "yuran"], 1.5],
    ["b_dapat", ["dapat apa", "apa saya dapat", "kelebihan", "faedah"], 1.5],
    ["b_komisen", ["komisen", "bonus", "pendapatan", "berapa boleh dapat", "berapa untung", "pasif"], 1.5],
    ["b_sesuai", ["sesuai", "suri rumah", "pelajar", "kerja", "pencen"], 1],
    ["b_skim", ["mlm", "skim", "syariah", "riba"], 2.2],
    ["b_mula", ["macamana mula", "mula", "cara sertai", "langkah sertai", "referral", "nak mula", "mula bisnes"], 1.3],
    ["t_jual", ["jual", "tidakpandai", "tak pandai", "malu", "takada kawan", "introvert"], 1.5],
    ["t_masa", ["sibuk", "takada masa", "masa"], 1.5],
    ["s_kira", ["kiraan", "contoh kiraan", "kira", "5 business"], 1.5],
    ["s_minggu", ["strategi", "gerak kerja", "4 minggu", "minggu"], 1.2],
    ["s_harian", ["sasaran", "checklist", "harian"], 1.5],
    ["s_alat", ["alat", "landing page", "skrip", "poster", "content"], 1.2],
    ["t_stok", ["stok", "live", "kena live"], 1.5],
    ["t_panduan", ["panduan", "tak reti", "susah", "tolong ajar", "training", "latihan", "bimbingan", "coaching", "kelas"], 1.2],
    ["s_bayar", ["komisen masuk", "bila bayar komisen", "komisen bayar", "withdraw", "bila dapat komisen", "pay day", "payday", "bayaran komisen", "dibayar", "cara dibayar"], 2],
    ["sim", ["pasal sim", "pasal simkad", "tanya sim", "tanya simkad"], 2.5],
    ["biz", ["pasal bisnes", "tanya bisnes", "pasal business"], 2.5]
  ];
  var DIA = { tanya: [], last: "" };
  function teka(raw) {
    var s = norm(raw), best = null, top = 0;
    INTENT.forEach(function (it) {
      var sc = 0;
      it[1].forEach(function (w) { if (has(s, norm(w).trim())) sc += it[2] * (w.indexOf(" ") > -1 ? 1.6 : 1); });
      if (sc > top) { top = sc; best = it[0]; }
    });
    var duit = s.match(/(?:rm )?\b(\d{2,3})\b(?: rm)?/);
    if (duit && (has(s, "bil") || has(s, "bulanan") || has(s, "bayar") || has(s, "rm")) && !has(s, "modal") && !has(s, "komisen")) {
      var v = +duit[1];
      if (v > 35 && v < 1000) return { k: "t_jimatN", v: v };
    }
    return top ? { k: best, sc: top } : null;
  }
  var KAD = [["🛒 Order simkad RM10", ORDER, 1], ["💬 WhatsApp " + NAMA, WA_SIM, 1]];
  var GABUNG = [["✅ Saya nak join", "t_join"], ["💬 Tanya " + NAMA, WA_BIZ, 1]];
  add({
    t_khabar: { m: ["Alhamdulillah, saya sihat dan sentiasa online 24 jam 😄 Terima kasih tanya!", "Awak pula macam mana hari ni? Kalau ada apa-apa saya boleh bantu, nak <b>jimat bil telefon</b> ke, atau nak tahu cara <b>tambah income</b>?"], b: [["📱 Nak jimat bil", "sim"], ["💼 Nak tambah income", "t_income"], ["😊 Saja sembang", "t_bosan"]] },
    t_nama: { m: ["Nama saya <b>Robot ESS</b> 🤖, pembantu " + NAMA + ". Saya jaga page ni siang malam supaya soalan awak terus berjawab.", "Boleh saya tahu nama awak? 😊 Atau terus tanya apa-apa pasal Eastel."], b: [["📱 Nak jimat bil", "sim"], ["💼 Nak buat bisnes", "biz"]] },
    t_lucu: { m: ["Hehe 😄 Seronok sembang dengan awak!", "Nak saya tunjuk satu benda yang lagi seronok? Berapa awak boleh jimat bil telefon sebulan. Taip je bil awak, contoh <i>RM70</i>."], b: [["🧮 Kira jimat bil", "t_jimat"], ["💼 Tambah income", "t_income"]] },
    t_bye: { m: ["Terima kasih singgah! 🙏 Semoga dimurahkan rezeki.", "Bila-bila nak sambung, saya ada kat sini 24 jam. Kalau nak terus sembang dengan " + NAMA + ", tekan WhatsApp ye."], b: [["💬 WhatsApp " + NAMA, WA_LAIN, 1], ["🛒 Cuba 1 simkad RM10", "t_order"]] },
    t_maaf: { m: ["Eh, takpe langsung 😊 Tanya je apa-apa, saya tak pernah penat jawab."], b: [["📱 Jimat bil", "sim"], ["💼 Buat bisnes", "biz"], ["⬅ Menu utama", "mula"]] },
    t_puji: { m: ["Aww, terima kasih! 😊🙏 " + NAMA + " yang ajar saya.", "Sebenarnya robot macam saya pun awak boleh dapat dalam landing page sendiri bila join bisnes ni, jaga prospek masa awak tidur. 😉"], b: [["✅ Nak robot sendiri", "t_join"], ["💼 Ni bisnes apa?", "t_apa"]] },
    t_marah: { m: ["Maaf sangat-sangat 🙏 Saya robot, kadang-kadang tak faham ayat tertentu. Saya tak nak awak rasa tak dilayan.", "Biar " + NAMA + " sendiri jawab ya, tekan butang di bawah. Atau cuba tanya dengan ayat lain, saya cuba lagi. 😊"], b: [["💬 Sembang dengan " + NAMA, WA_LAIN, 1], ["⬅ Menu utama", "mula"]] },
    t_bosan: { m: ["Boleh je sembang! 😄 Saya paling suka topik dua ni: cara <b>jimat bil telefon</b> dan cara <b>buat duit dari telefon</b>.", "Awak lagi minat yang mana?"], b: [["📱 Jimat bil", "sim"], ["💼 Buat duit", "t_income"], ["❓ Ni bisnes apa?", "t_apa"]] },
    t_besar: { m: ["Soalan bagus! 🔥 Income 5 angka (RM10,000+ sebulan) <b>tak datang dari jual sorang-sorang</b>. Ia datang dari <b>team yang buat benda sama</b>, sebab anda dapat komisen reload sampai 3 level (13% + 3% + 8%) tiap bulan.", "Kiraannya, kalau <b>anda DAN setiap ahli</b> konsisten dapat <b>5 Business User sebulan</b> (semua reload RM35):<br>• Bulan 3 ≈ RM502<br>• Bulan 4 ≈ RM1,653<br>• Bulan 5 ≈ RM3,881<br>• Bulan 6 ≈ RM7,535<br>• <b>Bulan 7 ≈ RM12,965</b> 🎯 mula 5 angka", "Maksudnya team kena konsisten <b>sekurang-kurangnya 7 bulan</b>. Masa tu team anda lebih kurang 35 orang Level 1, 525 Level 2 dan 4,375 Level 3. Kalau team lebih perlahan, masa jadi lebih panjang, sebab tu kuncinya <b>duplikasi</b>: setiap ahli dapat landing page, robot dan panduan yang sama.", DIS], b: [["✅ Saya nak mula", "t_join"], ["📅 Gerak kerja 4 minggu", "s_minggu"], ["✅ Sasaran harian", "s_harian"]] },
    t_income: { m: ["Boleh, kalau buat konsisten. 💪 Bisnes ni bagi <b>pendapatan berulang</b>: setiap pelanggan reload tiap bulan, anda dapat komisen tiap bulan, bukan sekali je.", "Cara nak mula, 3 langkah:<br>1️⃣ <b>Join</b> dengan modal <b>RM53</b> (RM10 simkad, RM8 pos, RM35 pelan) untuk aktifkan line sendiri<br>2️⃣ <b>Kongsi</b> landing page anda (macam page ni, siap dengan robot) kepada kawan dan keluarga yang nak jimat bil / nak tambah income<br>3️⃣ <b>Ikut gerak kerja</b>: 1 perbualan serius sehari ≈ 5 Business User setiap bulan, <b>konsisten</b>", NAMA + " bantu setup dan ajar dari hari pertama. Nak tahu angka? Tanya je, contoh <i>komisen 50 orang</i>, saya kirakan. 🧮", DIS], b: [["✅ Saya nak join", "t_join"], ["📅 Gerak kerja 4 minggu", "s_minggu"], ["🧮 Tengok kiraan penuh", "s_kira"]] },
    t_apa: { m: ["Ini bisnes <b>dealer telco Eastel</b> 📱. Eastel ialah talian prabayar di bawah Anchor Communications Sdn. Bhd., berlesen SKMM.", "Cara ia jalan:<br>1️⃣ Anda guna line Eastel sendiri (EZ35 RM35 sebulan, 200GB + 100GB hotspot)<br>2️⃣ Kongsi dengan orang yang nak jimat bil telefon<br>3️⃣ Setiap kali mereka reload bulanan, anda dapat komisen <b>13% + 3% + 8%</b> (3 level), tambah bonus setiap pendaftaran", "Modal <b>RM53</b> sekali je (RM10 simkad, RM8 pos, RM35 pelan bulan pertama), tak perlu stok. Barang yang orang guna tiap bulan, jadi pendapatan berulang. Nak tahu apa lagi?"], b: [["💵 Kos nak join", "b_kos"], ["📈 Komisen & bonus", "b_komisen"], ["🛡️ Ni skim ke?", "b_skim"], ["✅ Saya nak join", "t_join"]] },
    t_hai: { m: ["Waalaikumussalam / hai! 😊 Saya Robot ESS, pembantu " + NAMA + ". Taip je soalan, contoh: <i>berapa harga simkad</i>, <i>boleh kekal nombor?</i> atau <i>macam mana nak buat bisnes</i>."], b: [["📱 Nak jimat bil", "sim"], ["💼 Nak buat bisnes", "biz"]] },
    t_tq: { m: ["Sama-sama! 🙏 Sebelum pergi, nak saya bantu terus? Ramai mula dengan <b>1 simkad RM10</b> dulu untuk cuba."], b: [["🛒 Ya, order 1 simkad", "t_order"], ["💼 Nak tahu bisnes", "biz"]] },
    t_robot: { m: ["Saya robot 🤖, bukan orang. Tapi semua info Eastel saya dah hafal dan jawab 24 jam.", "Kalau nak sembang dengan " + NAMA + " sendiri, tekan WhatsApp. Dia akan balas secepat mungkin."], b: [["💬 WhatsApp " + NAMA, WA_LAIN, 1], ["⬅ Menu utama", "mula"]] },
    t_ok: { m: ["Baik! 👍 Nak saya terus bantu langkah seterusnya?"], b: [["🛒 Order simkad", "t_order"], ["✅ Join bisnes", "t_join"], ["❓ Tanya lagi", "mula"]] },
    t_nanti: { m: ["Tak apa, ambil masa. 😊 Satu tip: ramai <b>cuba 1 simkad RM10 dulu</b> sebagai nombor kedua. Tak ada kontrak, tak kacau nombor utama.", "Kalau masih ada yang buat ragu-ragu, taip je. Saya jawab sekarang juga."], b: [["🛒 Cuba 1 simkad RM10", "t_order"], ["💬 Tanya " + NAMA, WA_LAIN, 1]] },
    t_mahal: { m: ["Faham. Kita kira betul-betul: EZ35 <b>RM35 sebulan</b> dapat 200GB + 100GB hotspot dan call tanpa had (FUP 1,000 minit). Kebanyakan pelan biasa lebih mahal untuk kuota yang lebih kecil.", "Bil anda sekarang lebih kurang berapa? Taip nombor, contoh <i>RM70</i>, saya kira berapa jimat."], b: [["RM50", "p_j50"], ["RM80", "p_j80"], ["RM100", "p_j100"]] },
    t_jimat: { m: ["Taip bil telefon anda sebulan (contoh <i>RM70</i>), atau pilih:"], b: [["RM50", "p_j50"], ["RM80", "p_j80"], ["RM100", "p_j100"], ["RM150", "p_j150"]] },
    t_hotspot: { m: ["Ya, EZ35 datang dengan <b>100GB hotspot</b> berasingan, atas 200GB internet. Boleh kongsi ke laptop atau tablet."], b: KAD },
    t_roaming: { m: ["Roaming ada pada pelan lebih tinggi: <b>EZ50</b> 3GB, <b>EZ68</b> 5GB, <b>EZ98</b> 10GB. Untuk negara mana yang disokong, " + NAMA + " boleh sahkan."], b: [["📋 Banding semua pelan", "p_pelan"], ["💬 WhatsApp " + NAMA, WA_LAIN, 1]] },
    t_kontrak: { m: ["Tiada kontrak langsung. Prabayar, reload RM35 sebulan je. Nak berhenti, berhenti reload."], b: KAD },
    t_kedai: { m: ["Simkad dihantar terus ke rumah guna J&T, dengan nombor tracking. Pos RM8 Semenanjung, RM16 Sabah/Sarawak/Labuan."], b: [["🛒 Order sekarang", ORDER, 1], ["🚚 Berapa lama sampai?", "k_sampai"]] },
    t_jual: { m: ["Tak perlu pandai jual. Ramai mula dengan <b>guna sendiri</b> dulu, lepas tu kongsi pengalaman jimat bil dengan keluarga.", "Anda dapat landing page sendiri (macam page ni), skrip WhatsApp dan robot macam saya yang jawab prospek 24 jam. 😉"], b: GABUNG },
    t_masa: { m: ["Semua dari telefon, ikut masa sendiri. Sasaran cuma <b>1 perbualan serius sehari</b>. Robot macam saya jaga page anda masa anda tidur."], b: GABUNG },
    t_stok: { m: ["Tak perlu simpan stok dan tak wajib live. Kongsi link page anda, prospek order dan daftar sendiri."], b: GABUNG },
    t_panduan: { m: ["Jangan risau, setiap ahli baru dapat <b>Panduan Ahli Baru</b> step by step dengan video, dan " + NAMA + " bantu terus kalau tersangkut."], b: [["🛒 Order simkad", "t_order"], ["✅ Join bisnes", "t_join"]] },
    j_biz: { m: ["Kongsi line ni dengan kawan & keluarga, dan anda dapat <b>13% komisen</b> setiap kali mereka reload, tiap bulan. 💰", "Tambah lagi <b>bonus</b> setiap pendaftaran baru.", "Sasaran mudah: <b>5 business user setiap bulan</b>, konsisten bulan demi bulan. Sebulan 30 hari, cukup 1 orang seminggu. Robot macam saya jaga page anda 24 jam dan bantu closing prospek. Nak cuba?"], b: [["✅ Saya nak join", "t_join"], ["🧮 Kiraan 5 orang setiap bulan", "s_kira"], ["🛒 Order simkad je dulu", "t_order"]] },
    t_lead: { m: [] }, t_order: { m: [] }, t_join: { m: [] }, t_jimatN: { m: [] }, t_tahu: { m: [] }
  });
  var NEGERI = ["Johor", "Kedah", "Kelantan", "Melaka", "N. Sembilan", "Pahang", "Perak", "Perlis", "P. Pinang", "Sabah", "Sarawak", "Selangor", "Terengganu", "KL / Putrajaya", "Labuan"];

  var css =
    "#ess-bot{position:fixed;right:16px;bottom:26px;z-index:2147483000;font-family:Poppins,Inter,Arial,sans-serif}" +
    "#ess-bot .rb{touch-action:none;user-select:none;-webkit-user-select:none;position:relative;display:block;width:70px;height:70px;border:0;border-radius:50%;padding:4px;background:none;cursor:pointer;animation:essFloat 3s ease-in-out infinite;-webkit-tap-highlight-color:transparent;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6))}" +
    "#ess-bot .rb::before,#ess-bot .rb::after{content:'';position:absolute;inset:-6px;border-radius:50%;border:3px solid #f2b632;animation:essRing 2s ease-out infinite;pointer-events:none}" +
    "#ess-bot .rb::after{animation-delay:1s}" +
    "#ess-bot .rb svg{width:100%;height:100%;overflow:visible}" +
    "#ess-bot .lb{position:absolute;left:50%;bottom:-12px;transform:translateX(-50%);white-space:nowrap;background:#B3261E;color:#fff;font-size:11px;font-weight:800;letter-spacing:.04em;padding:3px 9px;border-radius:999px;border:2px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.4);pointer-events:none}" +
    "#ess-bot.open .lb,#ess-bot.open .rb::before,#ess-bot.open .rb::after{display:none}" +
    "#ess-bot .eye{animation:essBlink 4s infinite;transform-origin:center;transform-box:fill-box}" +
    "#ess-bot .arm{animation:essWave 2.4s ease-in-out infinite;transform-origin:8px 40px;transform-box:view-box}" +
    "#ess-bot .ant{animation:essGlow 1.6s ease-in-out infinite}" +
    "#ess-bot .tz{position:absolute;right:88px;bottom:22px;width:max-content;max-width:210px;background:#fff;color:#1b0430;font-size:13px;font-weight:600;line-height:1.4;padding:10px 12px;border-radius:14px 14px 4px 14px;box-shadow:0 8px 24px rgba(0,0,0,.3);opacity:0;transform:translateY(8px) scale(.9);transition:.35s;pointer-events:none}" +
    "#ess-bot.kiri .tz{right:auto;left:88px;border-radius:14px 14px 14px 4px}#ess-bot.drag .rb{animation:none;cursor:grabbing}" +
    "#ess-bot .tz.on{opacity:1;transform:none;pointer-events:auto;cursor:pointer}" +
    "#ess-bot .bx{position:fixed;right:12px;bottom:118px;width:min(360px,calc(100vw - 24px));height:min(520px,calc(100vh - 130px));display:none;flex-direction:column;background:#120a22;border:1px solid rgba(192,192,210,.3);border-radius:18px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.6);color:#e9e7f2}" +
    "#ess-bot.open .bx{display:flex;animation:essPop .25s ease-out}" +
    "#ess-bot .hd{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(90deg,#6d3bd8,#1fa3d6);color:#fff}" +
    "#ess-bot .hd b{font-size:14px;display:block}#ess-bot .hd small{font-size:11px;opacity:.85}" +
    "#ess-bot .hd .av{width:34px;height:34px;flex:none}" +
    "#ess-bot .x{margin-left:auto;background:rgba(255,255,255,.2);border:0;color:#fff;width:30px;height:30px;border-radius:50%;font-size:18px;line-height:1;cursor:pointer}" +
    "#ess-bot .ms{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;scroll-behavior:smooth}" +
    "#ess-bot .m{max-width:85%;padding:10px 12px;border-radius:14px;font-size:14px;line-height:1.5;animation:essIn .25s ease-out}" +
    "#ess-bot .m.b{background:#241640;border-top-left-radius:4px;align-self:flex-start}" +
    "#ess-bot .m.u{background:#f2b632;color:#1b0430;font-weight:600;border-top-right-radius:4px;align-self:flex-end}" +
    "#ess-bot .ty{align-self:flex-start;background:#241640;padding:12px 14px;border-radius:14px;display:flex;gap:4px}" +
    "#ess-bot .ty i{width:7px;height:7px;border-radius:50%;background:#bfb6dc;animation:essDot 1s infinite}" +
    "#ess-bot .ty i:nth-child(2){animation-delay:.15s}#ess-bot .ty i:nth-child(3){animation-delay:.3s}" +
    "#ess-bot .op{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px 14px;border-top:1px solid rgba(255,255,255,.08)}" +
    "#ess-bot .op a,#ess-bot .op button{font:inherit;font-size:13px;font-weight:600;padding:9px 12px;border-radius:999px;border:1px solid rgba(31,163,214,.6);background:rgba(31,163,214,.12);color:#fff;cursor:pointer;text-decoration:none}" +
    "#ess-bot .op .go{background:linear-gradient(90deg,#6d3bd8,#1fa3d6);border-color:transparent}" +
    "#ess-bot .in{display:flex;gap:8px;padding:10px 12px 12px;border-top:1px solid rgba(255,255,255,.08);background:#0e0719}" +
    "#ess-bot .in input{flex:1;min-width:0;font:inherit;font-size:16px;padding:10px 14px;border-radius:999px;border:1px solid rgba(192,192,210,.35);background:#1c1233;color:#fff;outline:none}" +
    "#ess-bot .in input:focus{border-color:#f2b632}" +
    "#ess-bot .in button{flex:none;width:42px;height:42px;border-radius:50%;border:0;background:linear-gradient(90deg,#6d3bd8,#1fa3d6);color:#fff;font-size:18px;cursor:pointer}" +
    "#ess-bot .op:empty{display:none}#ess-bot .op{max-height:38%;overflow-y:auto}" +
    "@keyframes essRing{0%{transform:scale(.95);opacity:.9}100%{transform:scale(1.45);opacity:0}}" +
    "@keyframes essFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}" +
    "@keyframes essBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}" +
    "@keyframes essWave{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(-28deg)}80%{transform:rotate(8deg)}90%{transform:rotate(-20deg)}}" +
    "@keyframes essGlow{0%,100%{fill:#1fa3d6}50%{fill:#f2b632}}" +
    "@keyframes essPop{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}" +
    "@keyframes essIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}" +
    "@keyframes essDot{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}" +
    "@media (prefers-reduced-motion:reduce){#ess-bot *{animation:none!important}}";

  var ROBOT = '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<defs><linearGradient id="essG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#1fa3d6"/></linearGradient></defs>' +
    '<line x1="32" y1="6" x2="32" y2="14" stroke="#c0c0d2" stroke-width="2.5"/><circle class="ant" cx="32" cy="5" r="3.5" fill="#1fa3d6"/>' +
    '<g class="arm"><rect x="2" y="36" width="10" height="5" rx="2.5" fill="#c0c0d2" transform="rotate(-50 8 40)"/></g>' +
    '<rect x="52" y="38" width="9" height="5" rx="2.5" fill="#c0c0d2"/>' +
    '<rect x="11" y="14" width="42" height="34" rx="12" fill="url(#essG)" stroke="#e9e7f2" stroke-width="2"/>' +
    '<rect x="17" y="21" width="30" height="17" rx="8" fill="#0b0618"/>' +
    '<ellipse class="eye" cx="25" cy="29.5" rx="3.2" ry="4" fill="#5ee7ff"/><ellipse class="eye" cx="39" cy="29.5" rx="3.2" ry="4" fill="#5ee7ff"/>' +
    '<path d="M27 42q5 3.5 10 0" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<rect x="22" y="48" width="20" height="9" rx="4" fill="#2b1a4d" stroke="#c0c0d2" stroke-width="1.5"/></svg>';

  function draw() {
    if (document.getElementById("ess-bot") || document.getElementById("ess-lock")) return;
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
    var el = document.createElement("div"); el.id = "ess-bot";
    el.innerHTML = '<div class="bx" role="dialog" aria-label="Robot pembantu ESS"><div class="hd"><span class="av">' + ROBOT + '</span><div><b>Robot ESS</b><small>Pembantu ' + NAMA + ' · Online</small></div><button class="x" type="button" aria-label="Tutup">×</button></div><div class="ms"></div><div class="op"></div><form class="in" autocomplete="off"><input type="text" maxlength="200" placeholder="Taip soalan anda..." aria-label="Taip soalan"><button type="submit" aria-label="Hantar">➤</button></form></div>' +
      '<div class="tz">Tanya apa je, saya jawab 24 jam 👋</div><button class="rb" type="button" aria-label="Buka robot pembantu">' + ROBOT + '</button>';
    document.body.appendChild(el);
    var ms = el.querySelector(".ms"), op = el.querySelector(".op"), tz = el.querySelector(".tz"), started = false; ms.setAttribute("data-nt", "1"); op.setAttribute("data-nt", "1");

    function scroll() { ms.scrollTop = ms.scrollHeight; }
    function RT(h) { /* ESS: terjemah jawapan robot ikut bahasa page */
      if (!h || !window.ESS_LANG || window.ESS_LANG === "bm") return h;
      var k = String(h); if (NAMA) k = k.split(NAMA).join("{N}"); if (ID) k = k.split(ID).join("{I}");
      if (window.__essRec) window.__essRec[k] = 1;
      var B = window.ESS_BAHASA && window.ESS_BAHASA[window.ESS_LANG], t = B && B[k.replace(/\s+/g, " ").trim()];
      if (t == null && window.ESS_RPAT) t = window.ESS_RPAT(k);
      return t == null ? h : String(t).split("{N}").join(NAMA || "").split("{I}").join(ID || "");
    }
    function add(cls, html) { var d = document.createElement("div"); d.className = "m " + cls; d.innerHTML = cls === "b" ? RT(html) : html; ms.appendChild(d); scroll(); }
    function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    var LEAD = null, nudged = false, idle;
    function ringkas() { var t = DIA.tanya.slice(-3); return t.length ? "\nSoalan saya tadi: " + t.join(" | ") : ""; }
    function siap() {
      var L = LEAD, msg, b;
      if (L.mode === "sim") {
        msg = "Salam " + NAMA + ", saya " + L.nama + " dari " + L.negeri + ". Saya nak order " + L.qty + " simkad Eastel (pelan EZ35). Boleh bagi maklumat bayaran?" + ringkas();
        b = [["✅ Hantar order ke " + NAMA, wa(msg), 1], ["🛒 Atau isi borang order", ORDER, 1]];
        LEAD = null;
        return { m: ["Siap, " + esc(L.nama) + "! 🎉 Order " + L.qty + " simkad ke " + esc(L.negeri) + ": " + "RM" + (L.qty * 10) + " + pos RM" + (/Sabah|Sarawak|Labuan/.test(L.negeri) ? 16 : 8) + ".", "Tekan butang ✅ di bawah, mesej dah siap ditulis. " + NAMA + " akan sahkan stok dan bagi maklumat bayaran."], b: b };
      }
      var EN = window.ESS_LANG === "en", jauh = /Sabah|Sarawak|Labuan/.test(L.negeri), modal = jauh ? 61 : 53, pos = jauh ? 16 : 8;
      msg = "Salam " + NAMA + ", saya " + L.nama + " dari " + L.negeri + ". Saya dah setuju join bisnes Eastel (" + L.jenis + "). Modal RM" + modal + ". Boleh hantar maklumat bayaran?" + ringkas();
      LEAD = null;
      return EN
        ? { m: ["Congratulations, " + esc(L.nama) + "! 🎉 Your registration is ready.", "<b>Summary</b><br>• " + esc(L.negeri) + ", " + (/kekal/.test(L.jenis) ? "keep current number" : "new number") + "<br>• Start-up RM" + modal + " one time: SIM RM10 + postage RM" + pos + " + first month EZ35 RM35<br>• " + NAMA + " guides your setup from day one", "Last step: tap the button below to make payment with " + NAMA + " on WhatsApp. The message is already written. When registering, put Referral ID <b>" + ID + "</b>."], b: [["💳 Pay with " + NAMA + " (WhatsApp)", wa(msg), 1]] }
        : { m: ["Tahniah, " + esc(L.nama) + "! 🎉 Pendaftaran anda dah siap disediakan.", "<b>Ringkasan</b><br>• " + esc(L.negeri) + ", " + esc(L.jenis) + "<br>• Modal RM" + modal + " sekali: simkad RM10 + pos RM" + pos + " + pelan EZ35 bulan pertama RM35<br>• " + NAMA + " bimbing setup dari hari pertama", "Langkah terakhir: tekan butang di bawah untuk buat bayaran dengan " + NAMA + " di WhatsApp. Mesej dah siap ditulis. Masa daftar nanti, Referral ID: <b>" + ID + "</b>."], b: [["💳 Bayar dengan " + NAMA + " (WhatsApp)", wa(msg), 1]] };
    }
    function terima(v) {
      var L = LEAD; if (!L) return go("mula");
      if (L.step === "nama") { L.nama = v.slice(0, 40); L.step = "negeri"; return go({ m: [window.ESS_LANG === "en" ? "Thank you, " + esc(L.nama) + "! 😊 Which state are you in?" : "Terima kasih, " + esc(L.nama) + "! 😊 Duduk negeri mana?"], b: NEGERI.map(function (x) { return [x, "L:" + x]; }) }); }
      if (L.step === "negeri") {
        L.negeri = v.slice(0, 40);
        if (L.mode === "sim") { L.step = "qty"; return go({ m: ["Berapa simkad nak order? (maksimum 5 satu IC)"], b: [1, 2, 3, 4, 5].map(function (x) { return [x + " simkad", "L:" + x]; }) }); }
        L.step = "jenis"; return go(window.ESS_LANG === "en" ? { m: ["Nice! For your own line, new number or keep your current number?"], b: [["🆕 New number", "L:nombor baru"], ["🔁 Keep my number", "L:kekal nombor lama"]] } : { m: ["Bagus! Untuk line anda sendiri, nak nombor baru atau kekal nombor lama?"], b: [["🆕 Nombor baru", "L:nombor baru"], ["🔁 Kekal nombor lama", "L:kekal nombor lama"]] });
      }
      if (L.step === "qty") { L.qty = Math.max(1, Math.min(5, parseInt(v, 10) || 1)); return go(siap()); }
      if (L.step === "jenis" || L.step === "masa") { L.jenis = v.slice(0, 30); return go(siap()); }
    }
    /* ===== ESS: Robot ajar STEP Panduan Ahli Baru (khas ahli team pemilik page) ===== */
    var AK = "ess-ahli", PANDUAN = "panduan.html" + q, CARE = "https://wa.me/601161601220", APEND = 0;
    var WA_STEP = function (n) { return wa("Salam " + NAMA + ", saya ahli team awak. Saya perlukan bantuan untuk STEP " + n + " Panduan Ahli Baru."); };
    function ahli() { try { return localStorage.getItem(AK) || ""; } catch (e) { return ""; } }
    function setAhli(v) { try { localStorage.setItem(AK, v); } catch (e) {} }
    function L_(a) { return a.map(function (x, i) { return (i + 1) + ". " + x; }).join("<br>"); }
    var JAGA = "🔒 Jangan kongsi PIN atau OTP dengan sesiapa, termasuk upline.";
    var ST = {
      1: ["Hantar Gambar Parcel Simkad kepada Upline", [L_(["Ambil gambar parcel simkad Eastel yang awak terima.", "Hantar gambar tu kepada <b>" + NAMA + "</b> di WhatsApp dengan mesej <i>\"Saya dah terima simkad Eastel\"</i>.", "Tunggu " + NAMA + " balas untuk bimbingan seterusnya."])], [["📸 WhatsApp " + NAMA, wa("Salam " + NAMA + ", saya dah terima simkad Eastel. (Gambar parcel saya lampirkan)"), 1]]],
      2: ["Download App MyDigital ID & App Eastel", [L_(["Download <b>MyDigital ID</b> (Play Store / App Store).", "Download <b>Eastel App</b> (pembangun: Anchor Communications).", "<b>Jangan</b> masukkan simkad Eastel lagi pada STEP ni."])], [["📲 Eastel (Android)", "https://play.google.com/store/apps/details?id=asia.eastel.app", 1], ["📲 MyDigital ID (Android)", "https://play.google.com/store/apps/details?id=my.mimos.signetclient", 1], ["🍎 Eastel (iPhone)", "https://apps.apple.com/my/app/eastel/id6751613599", 1], ["🍎 MyDigital ID (iPhone)", "https://apps.apple.com/my/app/mydigital-id/id1435289143", 1]]],
      "3a": ["Registration Nombor Baru", ["Sediakan simkad, IC asal, internet dan tempat terang.", "<b>A. Daftar MyDigital ID</b><br>" + L_(["Buka MyDigital ID, tekan <b>Daftar Online</b>.", "Masukkan e-mel, isi kod OTP dari e-mel (semak Spam).", "Isi nama penuh dan no IC <b>tanpa sempang</b>.", "Imbas depan MyKad, kemudian gambar wajah di tempat terang.", "Cipta kata laluan (min 8 aksara), tekan <b>Selesai</b>."]), "<b>B. Aktifkan SIM di Eastel App</b><br>" + L_(["Tekan <b>Activate New SIM Card</b> → <b>Proceed</b>.", "Imbas kod bar simkad (atau Manually Enter Code: Serial + PUK).", "Di <b>Upline Member ID</b> taip <b>" + ID + "</b>, tekan Confirm &amp; Next.", "Pilih <b>Choose a new number</b>, pilih nombor.", "Imbas MyKad → <b>EKYC</b> → Ya → imbas wajah sampai berjaya.", "Tanda persetujuan, tekan <b>Submit</b>. Siap! 🎉"])]],
      "3b": ["Registration Kekalkan Nombor Lama (Port-In)", ["Jelaskan dulu bil tertunggak dengan telco lama.", "<b>A.</b> Daftar MyDigital ID (Daftar Online → e-mel + OTP → IC tanpa sempang → imbas MyKad + wajah → kata laluan).", "<b>B. Di Eastel App</b><br>" + L_(["Activate New SIM Card → imbas simkad.", "Upline Member ID: <b>" + ID + "</b>.", "Pilih <b>Switch my current number to Eastel</b>, isi nombor sedia ada dan telco lama.", "Imbas MyKad → EKYC → imbas wajah → <b>Submit</b>."]), "<b>C. Pengesahan SMS</b><br>" + L_(["Tunggu SMS telco lama (dalam 12 jam). Guna SIM lama dulu.", "Balas SMS tu <b>dalam 2 jam</b> ikut format (contoh: PortOut Y).", "Bila talian lama mati (lebih kurang 2 hari bekerja), masukkan SIM Eastel. Siap! 🎉"])]],
      "3c": ["Registration Passport (Warga Asing)", ["Ini <b>Assisted Registration</b>: upline/ahli login App Eastel sendiri dan daftarkan pelanggan. Pelanggan mesti ada sekali untuk imbas wajah. Perlu e-passport dan telefon ada NFC.", L_(["Login App Eastel, tekan <b>ADD</b> → tanda persetujuan → PROCEED.", "Imbas kod bar simkad. Referral ID: <b>" + ID + "</b>.", "Choose a new number → pilih nombor.", "Pilih <b>Passport</b> → USE E-PASSPORT → MOBILE NFC.", "Ambil gambar passport (baris bawah MRZ mesti jelas), Confirm.", "Letak passport rapat di belakang telefon sampai NFC selesai.", "Imbas wajah pelanggan → SAVE &amp; NEXT.", "Tiada pas kerja? Tekan SKIP (Tourist SIM sah 90 hari) → <b>SUBMIT</b>. Siap! 🎉"])]],
      4: ["First Time Login App Eastel", ["Masukkan simkad Eastel dalam telefon sekarang.", L_(["Buka Eastel App → <b>START EXPLORING</b>.", "Tekan <b>FIRST TIME LOGIN?</b> (bukan LOGIN).", "Masukkan nombor Eastel → <b>SEND OTP</b>.", "Masukkan kod 6 digit dari SMS <b>22000</b> (sah 5 minit) → VERIFY &amp; SET PIN.", "Reka PIN 6 digit, ulang, tekan CONFIRM.", "Back to Sign-in: User ID = no IC tanpa sempang + PIN → LOGIN.", "Di Home tekan <b>ACTIVATE NOW</b>, isi maklumat bank untuk aktifkan <b>Eastel Wallet</b> (insentif masuk sini)."]), "💡 OTP tak sampai? Pastikan simkad dalam telefon dan ada liputan, tekan Resend Code. Lupa PIN? Tekan Forgot PIN?<br>" + JAGA]],
      5: ["Reload Duit ke Airtime Balance", ["Buat ni <b>sebelum</b> beli pelan.", L_(["Buka Eastel App. Skrin biometrik keluar? Tekan SKIP FOR NOW.", "Di Quick Actions tekan <b>Reload</b>.", "Taip jumlah, contoh <b>RM35</b> (minimum RM5) → NEXT.", "Pilih bayaran: kad, FPX atau e-wallet.", "Semak jumlah → <b>PROCEED PAY</b> → masukkan PIN.", "Kembali ke Home, semak <b>Airtime Balance</b>."]), "💡 Nak beli EZ35, baki Airtime mesti sekurang-kurangnya RM35.<br>" + JAGA]],
      6: ["Beli Pelan EZ35 (RM35)", ["EZ35: 200GB internet + 100GB hotspot, call tanpa had (FUP 1000 minit), 30 hari.", L_(["Buka Eastel App → Quick Actions → <b>Plan Details</b>.", "Skrol bawah, tekan <b>BROWSE PLANS</b>.", "Tab <b>Monthly Plans</b> → tekan <b>5G EZ35 (RM35.00)</b>.", "Hidupkan <b>Auto-renew</b> (disyorkan) → BUY NOW.", "Pastikan RM35.00 dan bayaran <b>Airtime Balance</b>.", "Tekan <b>SUBSCRIBE NOW</b>. Siap! 🎉"]), "💡 Jangan tersalah tekan EZ50/EZ68/EZ98. Baki tak cukup? Buat STEP 5 dulu."]],
      7: ["Simpan dalam Nota Telefon", ["Simpan 3 benda ni dalam Notes telefon:", L_(["Nombor telefon Eastel awak", "PIN login App Eastel", "ID Eastel awak (bermula E-)"]), "📌 Reload sebelum hujung bulan supaya komisen tak terjejas.<br>" + JAGA]],
      8: ["Dapatkan Referral ID & QR Sendiri", [L_(["Buka Eastel App, tekan menu 3 garis di kiri atas.", "Tekan ikon <b>INVITE</b> bawah kad profil.", "Nombor di <b>REFERRAL ID</b> ialah ID Eastel awak (bermula E-).", "<b>REFERRAL QR CODE</b> ialah QR awak.", "Screenshot halaman Invite dan kongsi dengan ahli baru masa mereka daftar."]), "💡 Kongsi ID dan QR sahaja. " + JAGA]],
      9: ["Kelayakan Carry Forward Data", [L_(["Data dibawa ke bulan depan hanya kalau pelan <b>auto-renew sebelum due date</b>.", "Semak tarikh expiry pelan di App Eastel, itulah due date.", "Pastikan Airtime Balance cukup, reload sebelum due date.", "Reload lepas due date: kena beli pelan baru dan baki data <b>tidak</b> dibawa.", "Semak auto-renew: My Plan → Plan Details. Butang ungu = dah set."]), "📌 Carry forward maksimum 1 bulan sahaja."]],
      10: ["Kelayakan Insentif Setiap Bulan", ["Kadar insentif reload: Level 1 <b>13%</b> · Level 2 <b>3%</b> · Level 3 <b>8%</b>.", L_(["Penuhi reload peribadi minimum bulanan (MMPR): Elite RM35 · Ambassador RM60 · Senior Ambassador RM80.", "Status akaun mesti <b>ACTIVE</b>.", "<b>Eastel Wallet</b> mesti aktif (STEP 4).", "Umur 18 tahun ke atas.", "Dibayar ke Eastel Wallet pada <b>18 hari bulan berikutnya</b>, caj proses RM2.", "Minimum bayaran RM30. Kurang dari tu, terkumpul dulu."]), "Rujukan: Memo Eastel EASTEL-ET-OM-001. Tertakluk terma Eastel."]],
      11: ["Lihat Insentif Setiap Hari", [L_(["Buka Eastel App, tekan tab <b>INCENTIVE</b> di bawah.", "Lihat <b>Network Size</b> dan <b>Monthly Incentive</b>.", "Di Monthly Incentive Breakdown, semak <b>Daily Registration &amp; Earnings</b> ikut Level 1, 2, 3.", "Semak <b>Payout Missions</b> (Personal Volume dan Group Volume).", "Nak butiran ahli? Guna Eastel User Portal (STEP 12)."])]],
      12: ["Lihat Ahli dalam Rangkaian", [L_(["App Eastel → tab <b>INCENTIVE</b> → skrol bawah, tekan <b>Eastel User Portal</b>.", "Login ID: no IC tanpa sempang, masukkan PIN.", "Tunggu keluar <b>Success</b>, tekan Sign In.", "Menu kiri atas → <b>Genealogy Tree</b>.", "Skrol ke <b>Downline Hierarchy</b>, tekan anak panah tepi nama untuk lihat rangkaian bawahnya."]), "💡 Guna kotak Search downlines untuk cari ahli cepat. Jangan kongsi screenshot senarai ahli tanpa blur."]],
      13: ["Hubungi Eastel Careline", ["Masalah line atau perkhidmatan? Hubungi Eastel terus:", "📞 Hotline <b>011-7033 7777</b><br>💬 WhatsApp <b>011-6160 1220</b><br>✉️ support@eastel.com.my<br>🕗 Setiap hari, 8 pagi hingga 10 malam.", "💡 Sediakan nombor Eastel dan screenshot masalah sebelum hubungi."], [["💬 WhatsApp Careline", CARE, 1], ["📞 Call Careline", "tel:+601170337777", 1]]],
      14: ["Jana Link Landing Page Sendiri", ["Lepas siap STEP 1 hingga 13, awak boleh dapat page macam ni sendiri, siap dengan robot macam saya 😉", L_(["Buka butang <b>Jana Link</b> dalam Panduan Ahli Baru.", "Isi Nama, Nombor WhatsApp dan ID Eastel awak.", "Tekan <b>Jana Link Saya</b>.", "Kongsi link tu dengan prospek. Mereka WhatsApp terus ke nombor awak."]), "⚠️ Kongsi link yang awak jana sendiri sahaja."]]
    };
    var TAJUK3 = { "3a": "Nombor baru", "3b": "Kekal nombor lama", "3c": "Passport" };
    var CUE = /ajar|cara|macam ?ma?na|mcm ?mana|mcmna|camne|camna|camana|guane|tunjuk|step|langkah|panduan|tutorial|guide|tak reti|x reti|tk reti|tak tahu|tak tau|x tau|xtau|tak pandai|how|tolong|stuck|tersekat|tersangkut|gagal|tak (boleh|dapat|lepas|masuk|sampai|jadi)|x (boleh|dapat|lepas|masuk|sampai|jadi)|tak faham|x faham|nak buat/i;
    var TOPIK = [
      ["3c", /passport|pasport|warga asing|foreigner|bangla|indon|myanmar|nepal/i],
      ["3b", /port ?in|kekal(kan)? (no|nombor)|nombor lama|no lama|switch number|pindah (no|nombor)|portout/i],
      [14, /jana link|landing page|link (saya|sendiri)|page sendiri/i],
      [12, /downline|ahli (bawah|saya)|genealogy|rangkaian|user portal|portal/i],
      [11, /(lihat|tengok|tgk|semak|check|cek) (insentif|komisen|incentive|pendapatan)|incentive|network size/i],
      [10, /insentif|mmpr|kelayakan (komisen|insentif)|bila (komisen|insentif) masuk|komisen (masuk|dibayar|bila)|payout/i],
      [9, /carry ?forward|bawa (data|ke bulan)|data (bawa|hangus|tak habis)/i],
      [8, /referral|id (eastel|saya)|qr|kod (jemputan|referral)|invite/i],
      [13, /careline|aduan|complain|line (rosak|takde|tiada|hilang)|no signal|takde line|support eastel/i],
      [6, /beli (pelan|plan)|langgan|subscribe|auto ?renew|buy plan|beli ez35|aktif(kan)? pelan|pilih pelan/i],
      [5, /reload|top ?up|tambah nilai|airtime/i],
      [4, /first ?time|log ?in|log masuk|otp|set pin|lupa pin|\bpin\b|wallet|activate now/i],
      [7, /simpan (nombor|pin|id)|nota (telefon|phone)|notes/i],
      [2, /download|muat turun|install|mydigital|my digital|app eastel|apps eastel|eastel app/i],
      ["3a", /registration|register|daftar (sim|simkad|line|nombor)|ekyc|e-kyc|imbas (ic|wajah|muka)|scan (ic|muka)|aktif(kan)? (sim|simkad|line|talian)|activate (sim|new sim)|nombor baru/i],
      [1, /parcel|(dah|baru) (terima|sampai|dapat) simkad|simkad (dah|baru) sampai/i]
    ];
    function ajarTeka(t) {
      var m = t.match(/\bstep\s*(\d{1,2})\b/i);
      if (m && +m[1] >= 1 && +m[1] <= 14) return +m[1] === 3 ? "3" : +m[1];
      if (!CUE.test(t)) return null;
      for (var i = 0; i < TOPIK.length; i++) if (TOPIK[i][1].test(t)) return TOPIK[i][0];
      if (/panduan ahli|ahli baru|semua step|senarai step|step step/i.test(t)) return "menu";
      return null;
    }
    function nodStep(n) {
      if (n === "3" || n === 3) return { m: ["STEP 3 ada 3 cara registration. Awak yang mana? 👇"], b: [["🆕 Nombor baru", "P:3a"], ["🔁 Kekal nombor lama", "P:3b"], ["🌏 Passport (warga asing)", "P:3c"]] };
      var s = ST[n]; if (!s) return null;
      var no = String(n).replace(/[abc]/, ""), nx = +no + 1, b = (s[2] || []).slice();
      if (nx <= 14) b.push(["▶ Ajar STEP " + nx, "P:" + (nx === 3 ? "3" : nx)]);
      b.push(["📋 Senarai STEP", "P:menu"], ["💬 Tanya " + NAMA + " (STEP " + no + ")", WA_STEP(no), 1]);
      return { m: ["📚 <b>STEP " + no + ": " + s[0] + "</b>"].concat(s[1]).concat(["Tersangkut? Tanya saya lagi atau WhatsApp " + NAMA + ". Video penuh ada dalam <b>Panduan Ahli Baru</b> (kod akses dari " + NAMA + ")."]), b: b };
    }
    function menuStep() {
      var b = [];
      for (var n = 1; n <= 14; n++) { var k = n === 3 ? "3" : n, t = n === 3 ? "Registration" : ST[n][0]; b.push([n + ". " + t.replace(/ \(.*\)/, "").slice(0, 26), "P:" + k]); }
      b.push(["🔗 Buka Panduan Ahli Baru", PANDUAN, 1]);
      return { m: ["📚 <b>14 STEP Panduan Ahli Baru</b>. Pilih STEP yang awak nak saya ajar 👇"], b: b };
    }
    /* ===== ESS: ajar ahli cara bantu orang lain daftar ===== */
    var DAFTAR_ORANG = /(daftar|daftarkan|register|registerkan|aktifkan|activate)\s*(kan\s*)?(orang|org|kawan|member|ahli|pelanggan|customer|client|prospek|downline|family|famili|keluarga|mak|ayah|abah|suami|isteri|wife|anak|adik|kakak|abang|saudara|jiran)|(tolong|bantu|ajar|guide|pandu)\s*(orang|org|kawan|pelanggan|customer|prospek|downline|member)\s*(daftar|register|aktif)|(orang|org|kawan|pelanggan|customer|prospek|downline)\s*(nak|tak reti|x reti|susah)?\s*(daftar|register)/i;
    function nodDaftarOrang() {
      return { m: [
        "Jangan risau, ramai rasa susah kali pertama 😊 Sebenarnya awak <b>tak perlu daftar untuk dia</b>. Dia daftar sendiri di telefon dia, awak cuma pandu. Yang penting, <b>ID Eastel awak</b> masuk sebagai upline dia.",
        "✅ <b>Sebelum mula, pastikan dia ada:</b><br>• Simkad Eastel (jangan masukkan dalam telefon lagi)<br>• IC asal (bukan fotostat)<br>• Telefon dia sendiri + internet<br>• E-mel yang aktif<br>• Tempat yang terang",
        "📲 <b>4 langkah mudah:</b><br>1. Suruh dia download <b>MyDigital ID</b> dan <b>Eastel App</b>.<br>2. Daftar <b>MyDigital ID</b> dulu sampai siap (e-mel + OTP, IC tanpa sempang, imbas IC + wajah).<br>3. Buka Eastel App → <b>Activate New SIM Card</b> → imbas simkad → di <b>Upline Member ID</b> taip <b>ID awak sendiri</b> (bermula E-, ada di Eastel App: Menu → Invite).<br>4. Pilih nombor baru atau kekal nombor lama → buat <b>eKYC</b> → <b>Submit</b>. Siap! 🎉",
        "💡 <b>Tips supaya lancar:</b><br>• Buat depan-depan, atau <b>video call WhatsApp</b> sambil dia ikut<br>• Hantar dia video STEP 3 dalam Panduan Ahli Baru dulu<br>• IC tak lepas imbas? Lap IC, elak silau lampu<br>• Wajah gagal? Buka cermin mata, cahaya dari depan<br>• OTP e-mel tak sampai? Semak folder Spam<br>• Kekal nombor? Jelaskan bil telco lama dulu, balas SMS PortOut dalam 2 jam<br>• Warga asing? <b>Awak</b> yang daftarkan guna butang <b>ADD</b> dalam Eastel App awak (perlu e-passport + telefon NFC)",
        "Masih tersangkut di langkah tertentu? Beritahu saya langkah mana, atau tanya " + NAMA + " terus. 💪"],
        b: [["🆕 Langkah penuh: nombor baru", "P:3a"], ["🔁 Langkah penuh: kekal nombor", "P:3b"], ["🌏 Warga asing (passport)", "P:3c"], ["📚 Link Panduan Ahli Baru", "P:linkpanduan"], ["💬 Tanya " + NAMA, wa("Salam " + NAMA + ", saya ada orang nak daftar Eastel tapi saya tersangkut. Boleh bantu?"), 1]] };
    }
    /* ===== ESS: coach ahli yang susah dapat prospek ===== */
    var SUSAH_PROSPEK = /(susah|payah|sukar|tak dapat|x dapat|tak jumpa|takde|tiada|kurang|cari|nak dapat|cara dapat|macam ?mana (nak )?dapat|mcm mana (nak )?dapat|camne (nak )?dapat).{0,25}(prospek|prospect|leads?|customer|pelanggan|downline|client|orang (nak )?(join|daftar|beli|sertai))|(prospek|prospect|leads?)\b.{0,20}(susah|takde|tiada|kurang|tak dapat|x dapat|tak ada)|(tak ?ada|takde|tiada) orang (nak |yang )?(join|daftar|beli|minat|sertai)|orang (tak|x) (nak|minat|mahu) (join|daftar|beli|sertai)|(semua|ramai) orang (tolak|reject)|kena tolak|asyik (kena )?reject/i;
    var CARA_APP = /cara|macam ?mana|mcm ?mana|camne|ajar|langkah|step|app|ic\b|ekyc|mydigital|imbas|scan|otp|sim/i;
    function nodProspek() {
      return { m: [
        "Saya faham, itu cabaran paling biasa 🙏 Semua orang yang berjaya pun pernah rasa macam ni. Kuncinya bukan cari orang nak <b>join bisnes</b>, tapi cari orang yang nak <b>jimat bil</b>.",
        "🎯 <b>5 cara dapat prospek:</b><br>1. <b>Tulis 30 nama</b>: keluarga, kawan, rakan kerja, jiran. Tanda yang bil telefon mahal.<br>2. <b>Tanya soalan, jangan jual</b>: \"Bil phone kau sebulan berapa?\" Lepas tu kira jimat dia.<br>3. <b>Status WhatsApp setiap hari</b>: screenshot 200GB, kiraan jimat, pengalaman sendiri.<br>4. <b>Kongsi link page sendiri</b>. Robot macam saya jawab soalan prospek 24 jam.<br>5. <b>Group komuniti</b> (FB, TikTok, group taman): tawar bantu kira jimat bil, bukan iklan bisnes.",
        "🔁 <b>Disiplin:</b> 1 perbualan serius sehari, susulan 3 kali (hari 1, 3, 7). Dari 10 orang, biasanya 2 hingga 3 setuju. Yang tolak hari ni, mungkin setuju bulan depan bila bil naik.",
        "Nak saya bagi skrip WhatsApp yang senang copy?"],
        b: [["📝 Bagi skrip WhatsApp", "P:skrip"], ["✅ Sasaran harian", "s_harian"], ["📅 Gerak kerja 4 minggu", "s_minggu"], ["🔗 Jana link page sendiri", "https://tinyurl.com/BuatLandingPageEastelSini", 1], ["💬 Bincang dengan " + NAMA, wa("Salam " + NAMA + ", saya susah nak dapat prospek. Boleh bimbing saya?"), 1]] };
    }
    function nodSkrip() {
      return { m: [
        "📝 <b>Skrip 1: buka perbualan</b><br><i>\"Salam [nama] 😊 Lama tak sembang. Nak tanya sikit, bil phone kau sebulan dalam berapa ye? Aku baru tukar, sekarang RM35 je dapat 200GB.\"</i>",
        "📝 <b>Skrip 2: bila dia jawab bil</b><br><i>\"Ohh RM[bil] sebulan. Kalau tukar Eastel RM35, kau jimat RM[beza] sebulan, dalam RM[beza×12] setahun. Boleh kekal nombor sama. Nak aku hantar info?\"</i>",
        "📝 <b>Skrip 3: susulan (hari 3 / 7)</b><br><i>\"Hai [nama], hari tu aku ada share pasal jimat bil. Ada apa-apa nak tanya? Kalau nak cuba dulu, 1 simkad RM10 je, pakai sebagai nombor kedua.\"</i>",
        "💡 Lepas dia berminat, hantar <b>link page awak sendiri</b>. Robot jawab soalan, dia boleh order terus. Tekan lama pada ayat untuk copy."],
        b: [["🎯 Tips dapat prospek", "P:prospek"], ["🔗 Jana link page sendiri", "https://tinyurl.com/BuatLandingPageEastelSini", 1], ["⬅ Menu utama", "mula"]] };
    }
    /* ===== ESS: unjuran setahun konsisten ===== */
    var ROBOTKU = /(robot|bot)\b(\s*ess)?.{0,40}(dapat(kan)?|miliki|beli|harga|berapa|brp|sendiri|free|percuma|price|cost)|(harga|berapa|brp|price|how much).{0,15}(robot|bot)\b|(nak|nk|mahu|mau|macam ?mana|mcm ?mana|camne|cara|boleh|beli|dapat(kan)?|dpt|miliki|ada|buat|teringin|minat|berminat|want|get|have).{0,30}(robot|bot|page|landing ?page|website|web)\b(\s*ess)?(\s+(sendiri|macam|cam|camni|ni|ini|tu|itu|awak|kamu|juga|jugak|jgk|jgak|gak|ke|tak|satu|1|untuk|utk|saya|aku|page|also|too|like|this|own|my|a|one|macam ?mana|mcm ?mana|camne|camana|cemana|caranya|cara|macamana|mcmana|gimana|how|ya|eh|lah|la))*\s*[?!.]*$|(nak|nk|mahu|ada|dapat|dpt|boleh|want|get).{0,20}(robot|bot)\b(\s*ess)?\s+(untuk|utk|yang|yg|jawab|bantu|for|to)\b/i;
    var ROBOTKU_X = /(robot|bot)\b.{0,15}(boleh buat apa|buat apa|siapa|nama|pandai|bodoh|lambat)|berapa (komisen|income|pendapatan)|(tanya|cakap|sembang|bual|chat|tanye) (dengan |dgn )?(robot|bot|page)|page (saya|aku)/i;
    function nodRobotKu() {
      if (window.ESS_LANG === "en") return { m: [
        "Yes you can! 🤖 A robot like me comes with <b>your own landing page</b> when you join as an <b>Eastel Business User</b>.",
        "1️⃣ Join with a one-time <b>RM53</b> start-up (RM10 SIM + RM8 postage + RM35 first month plan). Sabah/Sarawak/Labuan RM61." + NB + "2️⃣ " + NAMA + " gives you the New Member Guide link. Follow STEP 1 to 13." + NB + "3️⃣ Tap <b>Generate My Link</b>, fill in your name, WhatsApp number and Eastel ID." + NB + "4️⃣ Done! Your own page + robot. Prospects WhatsApp straight to your number.",
        "Your robot answers prospects 24 hours and helps you close, even while you sleep 😴. " + NAMA + " guides you from day one."],
        b: [["✅ I want my own robot", "t_join"], ["💼 What business is this?", "t_apa"], ["💬 WhatsApp " + NAMA, WA_BIZ, 1]] };
      return { m: [
        "Boleh! 🤖 Robot macam saya datang sekali dengan <b>landing page sendiri</b> bila anda join sebagai <b>Business User Eastel</b>.",
        "1️⃣ Join dengan modal <b>RM53</b> sekali (RM10 simkad + RM8 pos + RM35 pelan bulan pertama). Sabah/Sarawak/Labuan RM61." + NB + "2️⃣ " + NAMA + " bagi link <b>Panduan Ahli Baru</b>. Ikut STEP 1 hingga 13." + NB + "3️⃣ Tekan <b>Jana Link Saya</b>, isi nama, nombor WhatsApp dan ID Eastel." + NB + "4️⃣ Siap! Page + robot sendiri. Prospek WhatsApp terus ke nombor anda.",
        "Robot jawab soalan prospek 24 jam dan bantu closing, walaupun anda tidur 😴. " + NAMA + " bimbing dari hari pertama."],
        b: [["✅ Saya nak robot sendiri", "t_join"], ["💼 Ni bisnes apa?", "t_apa"], ["💬 WhatsApp " + NAMA, WA_BIZ, 1]] };
    }
    var KAYA = /(senang hidup|hidup senang|hidup mewah)|(nak|nk|mahu|macam ?mana|mcm ?mana|camne|cara|boleh ke|rahsia|tips|jalan).{0,25}(kaya|jutawan|senang hidup|bebas kewangan|financial freedom)|(kaya|jutawan|bebas kewangan).{0,20}(macam ?mana|mcm ?mana|camne|cara|caranya|boleh ke|\?)|(kaya|jutawan)\s*(ke|tak)\b|how (to|can i) (get|be|become) rich/i;
    function nodKaya() {
      return { m: [
        "Soalan yang saya suka! 😄 Dalam bisnes ni, kaya ikut <b>matematik</b>, bukan nasib. Ikut formula ni, <b>income kedua</b> anda membesar dari bulan ke bulan:",
        "1️⃣ <b>Income berulang</b>: pelanggan reload tiap bulan, komisen pun masuk tiap bulan." + NB + "2️⃣ <b>Team sepakat</b>: setiap orang yang join setuju buat <b>5 Business User setiap bulan</b>." + NB + "3️⃣ <b>Ajar ahli buat benda sama</b>: bila team buat, Level 2 dan Level 3 masuk sekali." + NB + "4️⃣ <b>Konsisten</b>: jangan berhenti, sikit-sikit lama-lama jadi bukit. 🚀",
        "🎯 <b>Strategi:</b> Fokus diri sendiri: sebulan 30 hari, cukup <b>1 orang seminggu</b> yang nak Robot sendiri bantu closing untuk income kedua dia.",
        "Kaya bukan kerja seorang. Bila semua dalam team sepakat, hasil datang lebih cepat. " + NAMA + " bantu dari mula, dan saya bantu closing 24 jam. 🤝"],
        b: [["🧮 Tunjuk kiraan komisen", "s_kira"], ["🏆 Senario terbaik", "s_terbaik"], ["✅ Saya nak mula", "t_join"]] };
    }
    var UNJURAN = /((setahun|se ?tahun|1 tahun|satu tahun|12 bulan|dua belas bulan|tahun depan|hujung tahun|6 bulan|enam bulan|setengah tahun|lama.?lama|jangka panjang|konsisten|istiqamah).{0,60}(dapat berapa|berapa (boleh )?dapat|boleh dapat|dapat brp|brp dapat|income|pendapatan|untung|hasil|gaji|duit|rm berapa|berapa rm|berapa ringgit|berapa))|((dapat berapa|berapa (boleh )?dapat|income|pendapatan|untung|hasil).{0,60}(setahun|1 tahun|satu tahun|12 bulan|6 bulan|konsisten))/i;
    function nodSetahun() {
      return { m: [
        "Soalan paling penting! 🔥 Ikut <b>strategi 5 Business User sebulan</b> (1 perbualan serius sehari, susulan hari 1, 3, 7), ni unjuran kalau <b>team sepakat</b> konsisten <b>12 bulan</b>:",
        "🤝 <b>Team sepakat</b> (setiap orang yang join setuju buat 5 Business User setiap bulan):<br>• Bulan 3: ≈ RM502<br>• Bulan 6: ≈ RM7,535<br>• Bulan 7: ≈ <b>RM12,965</b> (mula 5 angka 🎯)<br>• Bulan 12: ≈ <b>RM79,010 sebulan</b>",
        "Bezanya cuma satu: <b>duplikasi</b>. Bila setiap ahli dapat landing page, robot dan panduan yang sama, team bergerak sendiri walaupun awak tidur. Komisen reload 13% + 3% + 8% masuk <b>setiap bulan</b>, bukan sekali.",
        "Mula dengan modal RM53 je. Lagi awal mula, lagi awal sampai bulan 12. 💪", DIS],
        b: [["✅ Saya nak mula", "t_join"], ["📅 Gerak kerja 4 minggu", "s_minggu"], ["✅ Sasaran harian", "s_harian"], ["🧮 Kiraan bulan 1–2", "s_kira"], ["💬 Bincang dengan " + NAMA, wa("Salam " + NAMA + ", saya nak tahu lebih pasal unjuran setahun bisnes Eastel."), 1]] };
    }
    /* ===== ESS: robot pandai kira ===== */
    function rm(x) { return "RM" + (Math.round(x * 100) / 100).toLocaleString("en-MY", { minimumFractionDigits: x % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
    function nomb(x) { return (Math.round(x * 10000) / 10000).toLocaleString("en-MY", { maximumFractionDigits: 4 }); }
    function kiraKomisen(t) {
      var s = t.toLowerCase().replace(/,(?=\d{3})/g, "");
      var m = s.match(/(\d+)\s*(orang|pelanggan|ahli|user|business user|downline|customer|org|line|nombor)/);
      if (!m || !/komisen|dapat berapa|berapa (aku|saya|i|awak|kita)? ?dapat|untung|pendapatan|income|berapa (rm|ringgit|duit)|kira/.test(s)) return null;
      var n = +m[1]; if (!n || n > 100000) return null;
      var r = n <= 10 ? [8, 13] : n <= 30 ? [9, 14] : n <= 50 ? [10, 15] : n <= 100 ? [11, 17] : [13, 20];
      var k1 = n * 35 * 0.13;
      return { m: ["🧮 Kiraan untuk <b>" + n.toLocaleString("en-MY") + " pelanggan</b> Level 1 (reload RM35):",
        "💰 <b>Komisen reload sebulan</b>: " + n + " × RM35 × 13% = <b>" + rm(k1) + " sebulan</b>, setahun ≈ <b>" + rm(k1 * 12) + "</b>",
        "🎁 <b>Bonus pendaftaran</b> (sekali, tier " + (n <= 10 ? "1–10" : n <= 30 ? "11–30" : n <= 50 ? "31–50" : n <= 100 ? "51–100" : "101+") + "): " + n + " × RM" + r[0] + " = <b>" + rm(n * r[0]) + "</b> (nombor baru), atau " + n + " × RM" + r[1] + " = <b>" + rm(n * r[1]) + "</b> (kekal nombor)",
        "Ni baru Level 1. Bila team pun buat benda sama, Level 2 (3%) dan Level 3 (8%) masuk sekali. 🚀", "🎯 <b>Strategi:</b> Fokus diri sendiri: sebulan 30 hari, cukup <b>1 orang seminggu</b> yang nak Robot sendiri bantu closing untuk income kedua dia. Bila setiap ahli yang join sepakat buat sama, team membesar sendiri dan " + n.toLocaleString("en-MY") + " pelanggan cepat tercapai.", DIS],
        b: [["✅ Saya nak mula", "t_join"], ["🏆 Senario terbaik", "s_terbaik"], ["🧮 Kiraan 5 business user", "s_kira"]] };
    }
    function kiraSasaran(t) {
      var s = t.toLowerCase().replace(/,(?=\d{3})/g, "").replace(/(\d)\s*k\b/g, "$1000");
      var m = s.match(/(?:rm|ringgit)\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:rm|ringgit)/);
      if (!m || /bil|jimat|reload|topup|top up|pelan|plan|harga|bayar/.test(s) || !/(nak|mahu|target|sasaran|capai|dapat|income|pendapatan|gaji).{0,25}(sebulan|bulan|month)|berapa (orang|pelanggan|ahli|user)/.test(s)) return null;
      var rmT = +(m[1] || m[2]); if (!rmT || rmT < 10 || rmT > 1000000) return null;
      var n = Math.ceil(rmT / 4.55), bln = Math.ceil(n / 5), tb = 0, TS = [[3, 502], [4, 1653], [5, 3881], [6, 7535], [7, 12965], [12, 79010]];
      for (var q = 0; q < TS.length; q++) if (TS[q][1] >= rmT) { tb = TS[q][0]; break; }
      return { m: ["🧮 Sasaran <b>" + rm(rmT) + " sebulan</b>, boleh! Kuncinya <b>team yang sepakat</b>. 🤝",
        "Setiap orang yang join setuju buat <b>5 Business User setiap bulan</b>. Bila semua ahli buat benda sama, anda dapat komisen dari 3 level (13% + 3% + 8%) dan team membesar sendiri.",
        tb ? "📅 Dengan team sepakat macam tu, " + rm(rmT) + " sebulan boleh dicapai sekitar <b>bulan " + tb + "</b>." : "📅 Sasaran sebesar ni dicapai bila team terus sepakat 5 Business User setiap bulan melebihi setahun, team jadi besar dan pendapatan berulang setiap bulan.",
        "🎯 <b>Strategi:</b> Fokus diri sendiri: sebulan 30 hari, cukup <b>1 orang seminggu</b> yang nak Robot sendiri bantu closing untuk income kedua dia. Kongsi page setiap hari, dan ajar setiap ahli baru buat benda sama. " + NAMA + " bantu dari hari pertama.", DIS],
        b: [["✅ Saya nak mula", "t_join"], ["🏆 Senario terbaik", "s_terbaik"], ["📅 Gerak kerja 4 minggu", "s_minggu"]] };
    }
    function kiraMath(t) {
      var s = " " + t.toLowerCase() + " ";
      if (/\b0\d{1,2}[- ]?\d{3,4}[- ]?\d{3,4}\b|\d{4}-\d{2}-\d{2}|\b24\s*\/\s*7\b|e-\d|\b\d+-\d+\b|\b\d{1,2}\/\d{1,2}(\/\d{2,4})?\b(?!\s*[+\-*\/\d])|\b(step|langkah|level|tier)\s*\d/.test(s)) return null;
      s = s.replace(/rm\s*/g, "").replace(/(\d),(?=\d{3})/g, "$1").replace(/(\d)\s*k\b/g, "$1*1000");
      s = s.replace(/(\d+(?:\.\d+)?)\s*%\s*(dari|daripada|of|drp|x|×|\*|darab|kali)?\s*(\d+(?:\.\d+)?)/g, "($1/100*$3)").replace(/(\d+(?:\.\d+)?)\s*(peratus)\s*(dari|daripada)?\s*(\d+(?:\.\d+)?)/g, "($1/100*$4)").replace(/(\d+(?:\.\d+)?)\s*%/g, "($1/100)");
      s = s.replace(/\b(tambah|campur|plus|add)\b/g, "+").replace(/\b(tolak|minus|kurang)\b/g, "-").replace(/\b(darab|kali|times)\b/g, "*").replace(/\b(bahagi|divide|bagi)\b/g, "/").replace(/×/g, "*").replace(/÷/g, "/").replace(/(\d)\s*x\s*(?=[\d(])/g, "$1*").replace(/\^/g, "**");
      var c = s.match(/[\d.()\s]*\d[\d.()\s]*(?:(?:\*\*|[+\-*\/])[\d.()\s]*\d[\d.()\s]*)+/);
      if (!c) return null;
      var e = c[0].trim(); if (!/^[\d.()\s+\-*\/]+$/.test(e) || e.length > 80) return null;
      var v; try { v = Function('"use strict";return (' + e + ")")(); } catch (er) { return null; }
      if (typeof v !== "number" || !isFinite(v)) return { m: ["Hmm, yang tu tak boleh dikira 😅 (contoh: bahagi dengan kosong). Cuba tulis semula?"], b: [["⬅ Menu utama", "mula"]] };
      var tunjuk = e.replace(/\((\d+(?:\.\d+)?)\/100\*(\d+(?:\.\d+)?)\)/g, "$1% × $2").replace(/\((\d+(?:\.\d+)?)\/100\)/g, "$1%").replace(/\*\*/g, "^").replace(/\*/g, " × ").replace(/\//g, " ÷ ").replace(/\s+/g, " ");
      var duit = /rm|ringgit|bil|harga|duit/i.test(t);
      return { m: ["🧮 " + tunjuk + " = <b>" + (duit ? rm(v) : nomb(v)) + "</b>", "Nak kira apa lagi? Contoh: <i>bil RM120 tolak 35</i>, <i>13% dari 350</i>, atau <i>komisen 50 orang</i> 😉"], b: [["💰 Kira komisen saya", "P:kirakomisen"], ["⬅ Menu utama", "mula"]] };
    }
    /* ===== ESS: soalan nak jadi affiliate / ejen telco ===== */
    var AFFILIATE = /affiliat|afiliat|affliate|(jadi|jd|nak|cara|mcm ?mana|macam ?mana|camne|boleh|daftar|join|apply|mohon)\s*(jadi |jd |sebagai )?(agent|agen|ejen|dealer|reseller|stokis|wakil|partner|rakan niaga)\b|(agent|agen|ejen|dealer|reseller|bisnes|business|niaga) (telco|simkad|sim card|prepaid|prabayar|eastel)|jual (simkad|sim card|line|nombor) (eastel|telco)/i;
    function nodAffiliate() {
      return { m: [
        "Soalan yang tepat! 🔥 Jadi affiliate telco Eastel ni antara cara paling mudah nak ada <b>pendapatan berulang</b>. Sebab apa? Semua orang guna telefon, dan semua orang <b>reload setiap bulan</b>. Setiap kali pelanggan awak reload, awak dapat komisen. Bulan ni, bulan depan, tahun depan.",
        "💰 <b>Apa awak dapat:</b><br>• Komisen reload <b>3 level</b>: 13% + 3% + 8% = <b>24%</b>, masuk setiap bulan<br>• Bonus setiap pendaftaran, makin banyak makin tinggi<br>• Tiada stok, tiada kedai, tiada target paksa",
        "📈 Nak tahu berapa boleh dapat? Tanya je, contoh <i>komisen 30 orang</i> atau <i>nak RM1000 sebulan</i>, saya kira dan bagi strategi. 🧮",
        "🚀 <b>Cara jadi affiliate, 3 langkah:</b><br>1️⃣ Join dengan modal <b>RM53</b> sekali (RM10 simkad, RM8 pos, RM35 pelan bulan pertama). Sabah/Sarawak/Labuan RM61.<br>2️⃣ Dapat <b>landing page sendiri + robot macam saya</b> yang jawab soalan prospek 24 jam, walaupun awak tidur 😴<br>3️⃣ Ikut gerak kerja: 1 perbualan serius sehari. " + NAMA + " bimbing dari hari pertama.",
        "🛡️ Bukan skim: Eastel di bawah Anchor Communications Sdn. Bhd., berlesen SKMM, program patuh Syariah. Duit datang dari reload sebenar, bukan yuran ahli.",
        "Modal kecil, pendapatan berulang setiap bulan. Nak mula hari ni? 💪", DIS],
        b: [["✅ Saya nak jadi affiliate", "t_join"], ["🧮 Tengok kiraan penuh", "s_kira"], ["🏆 Senario terbaik", "s_terbaik"], ["🎯 Tips dapat pelanggan", "P:prospek"], ["💬 Tanya " + NAMA, wa("Salam " + NAMA + ", saya nak jadi affiliate telco Eastel. Boleh terangkan?"), 1]] };
    }
    function nodSusahMana() {
      return { m: ["Boleh saya tahu, susah yang mana satu? 🤔"], b: [["🎯 Susah cari orang nak daftar", "P:prospek"], ["📲 Susah proses daftar dalam app", "P:d"]] };
    }
    function pintuAhli(n) {
      var a = ahli(); APEND = n;
      if (a === "ya") return n === "d" ? nodDaftarOrang() : n === "menu" ? menuStep() : nodStep(n);
      if (a === "belum") return nodBelum();
      if (a === "lain") return nodLain();
      APEND = n;
      var tj = n === "d" ? "cara bantu orang daftar Eastel" : n === "menu" ? "Panduan Ahli Baru" : "STEP " + String(n).replace(/[abc]/, "") + (ST[n] ? ": " + ST[n][0] : n === "3" ? ": Registration" : "");
      return { m: ["Boleh! 😊 Saya boleh ajar <b>" + tj + "</b>.", "Panduan ni khas untuk ahli team <b>" + NAMA + "</b>. Awak dah daftar Eastel di bawah " + NAMA + " (ID " + ID + ") ke?"], b: [["✅ Ya, saya team " + NAMA, "A:ya"], ["🆕 Belum daftar lagi", "A:belum"], ["👥 Saya daftar bawah orang lain", "A:lain"]] };
    }
    function nodBelum() {
      return { m: ["Oh, awak belum daftar lagi 😊 Panduan STEP ni untuk ahli yang dah ada simkad dan berdaftar dalam team " + NAMA + ".", "Jom mula dulu: <b>order simkad dalam page ni</b> (RM10 + pos). Bila simkad sampai, saya dan " + NAMA + " bimbing awak setiap STEP sampai siap. Nak terus jadi Business User? Modal RM53 je."], b: [["🛒 Order simkad sekarang", "t_order"], ["✅ Join bisnes RM53", "t_join"], ["💬 WhatsApp " + NAMA, WA_LAIN, 1], ["🔄 Sebenarnya saya dah daftar", "A:ya"]] };
    }
    function nodLain() {
      return { m: ["Terima kasih sebab jujur 🙏 Untuk bimbingan STEP, paling baik rujuk <b>upline awak sendiri</b>, sebab mereka yang pantau akaun awak dalam rangkaian.", "Kalau masalah line atau perkhidmatan, Careline Eastel boleh bantu terus: 011-7033 7777 (8 pagi hingga 10 malam)."], b: [["💬 WhatsApp Careline", CARE, 1], ["🔄 Saya team " + NAMA + " sebenarnya", "A:ya"], ["⬅ Menu utama", "mula"]] };
    }
    function nodAjar(k) {
      if (k.indexOf("A:") === 0) {
        var v = k.slice(2); setAhli(v);
        if (v === "ya") { var p = APEND || "menu"; APEND = 0; var r = p === "d" ? nodDaftarOrang() : p === "menu" ? menuStep() : nodStep(p); r.m = ["Mantap, selamat datang ke team " + NAMA + "! 🤝"].concat(r.m); return r; }
        return v === "belum" ? nodBelum() : nodLain();
      }
      var n = k.slice(2); if (/^\d+$/.test(n)) n = +n;
      return pintuAhli(n);
    }
    if (N.mula && !N.mula._ajar) { N.mula._ajar = 1; N.mula.b = N.mula.b.concat([["📚 Ahli baru: ajar STEP", "P:menu"]]); }
    /* ===== tamat blok ajar STEP ===== */
    /* ===== ESS: Robot bantu pemilik page, bagi semula link Panduan / landing page ===== */
    function linkPenuh(f) { var u = new URL(f, location.href); u.search = "?n=" + encodeURIComponent(NAMA) + "&w=" + W + "&id=" + encodeURIComponent(ID); return u.href; }
    var LINKTEKA = /(link|lnk|pautan|url|alamat)\b.*(panduan|ahli baru)|(panduan|ahli baru).*(link|lnk|pautan|url)\b|lupa link|hilang link|link page saya|link landing|landing page saya|link (saya|aku)|page (saya|aku)/i;
    var SALIN = "";
    function nodLink(t) {
      var panduan = /panduan|ahli baru/i.test(t) || !/landing|page (saya|aku)|link (saya|aku)/i.test(t);
      var u = panduan ? linkPenuh("panduan.html") : linkPenuh("index.html"); SALIN = u;
      var tj = panduan ? "Panduan Ahli Baru" : "landing page " + NAMA;
      var nota = panduan ? "Link ni dah siap dengan nama, WhatsApp dan ID " + NAMA + ", jadi ahli baru yang buka akan nampak " + NAMA + " sebagai upline. Page ni masih perlukan <b>kod akses</b> untuk dibuka." : "Kongsi link ni dengan prospek. Butang WhatsApp dalam page terus ke nombor " + NAMA + ".";
      return { m: ["Boleh! 😊 Ni link <b>" + tj + "</b>:", '<span style="word-break:break-all">' + u + "</span>", nota], b: [["🔗 Buka link", u, 1], ["📤 Kongsi ke WhatsApp", "https://wa.me/?text=" + encodeURIComponent((panduan ? "Panduan Ahli Baru Eastel: " : "Jom tengok, jimat bil telefon dengan Eastel: ") + u), 1], ["📋 Salin link", "P:salin"], [panduan ? "🌐 Link landing page saya" : "📚 Link Panduan Ahli Baru", panduan ? "P:linklanding" : "P:linkpanduan"]] };
    }
    function salin() {
      var ok = false;
      try { navigator.clipboard.writeText(SALIN); ok = true; } catch (e) {}
      if (!ok) { try { var x = document.createElement("textarea"); x.value = SALIN; document.body.appendChild(x); x.select(); ok = document.execCommand("copy"); x.remove(); } catch (e) {} }
      return { m: [ok ? "✅ Link dah disalin. Tampal je di WhatsApp atau mana-mana." : "Maaf, telefon ni tak benarkan salin automatik. Tekan lama pada link tadi untuk salin ya."], b: [["⬅ Menu utama", "mula"]] };
    }
    /* ===== tamat blok link pemilik ===== */
    function nodBiz(k) { /* ESS: kenal prospek bisnes dulu, padankan cara mula, sebab, ajak join */
      var EN = window.ESS_LANG === "en", p = k.split(":");
      if (p[1] === "1") return EN
        ? { m: ["Great! Let me get to know you a little first, so I can show you the way that fits you best. Just 3 quick questions 😊", "1️⃣ What are you doing these days?"], b: [["💼 Working", "Z:2:0"], ["🏠 Homemaker", "Z:2:1"], ["🎓 Student", "Z:2:2"], ["🛵 Rider / self-employed", "Z:2:3"], ["🌿 Retired", "Z:2:4"]] }
        : { m: ["Best! Saya nak kenal anda sikit dulu, supaya saya boleh tunjuk cara yang paling sesuai. 3 soalan ringkas je 😊", "1️⃣ Sekarang anda sedang...?"], b: [["💼 Bekerja", "Z:2:0"], ["🏠 Suri rumah", "Z:2:1"], ["🎓 Pelajar", "Z:2:2"], ["🛵 Rider / kerja sendiri", "Z:2:3"], ["🌿 Pesara", "Z:2:4"]] };
      if (p[1] === "2") return EN
        ? { m: ["2️⃣ What's your main goal?"], b: [["💰 A second income", "Z:3:" + p[2] + "0"], ["📱 Cut my own phone bill first", "Z:3:" + p[2] + "1"], ["🏗️ Build a long-term business", "Z:3:" + p[2] + "2"], ["👀 Just want to know first", "Z:3:" + p[2] + "3"]] }
        : { m: ["2️⃣ Apa matlamat utama anda?"], b: [["💰 Nak pendapatan kedua", "Z:3:" + p[2] + "0"], ["📱 Nak jimat bil sendiri dulu", "Z:3:" + p[2] + "1"], ["🏗️ Nak bina bisnes jangka panjang", "Z:3:" + p[2] + "2"], ["👀 Sekadar nak tahu dulu", "Z:3:" + p[2] + "3"]] };
      if (p[1] === "3") return EN
        ? { m: ["3️⃣ How much time can you set aside a day?"], b: [["⏱️ About 30 minutes", "Z:R:" + p[2] + "0"], ["🕐 1 to 2 hours", "Z:R:" + p[2] + "1"], ["🕓 More than 2 hours", "Z:R:" + p[2] + "2"]] }
        : { m: ["3️⃣ Berapa masa boleh luangkan sehari?"], b: [["⏱️ Lebih kurang 30 minit", "Z:R:" + p[2] + "0"], ["🕐 1 hingga 2 jam", "Z:R:" + p[2] + "1"], ["🕓 Lebih 2 jam", "Z:R:" + p[2] + "2"]] };
      var a = String(p[2] || "000"), w = +a[0] || 0, g = +a[1] || 0, t = +a[2] || 0;
      var WHO = EN ? [
        "As someone working, you can do everything from your phone after work or on breaks, without disturbing your main job.",
        "As a homemaker, you can do it from home on your own time while caring for the family, starting with family and friends.",
        "As a student, you start small with your own circle and learn digital business basics along the way.",
        "As a rider or self-employed, you meet many people every day, and your own Eastel line keeps your work data costs low too.",
        "As a retiree, it's light, flexible work: share with friends and family, and the team guides you step by step."] : [
        "Sebagai orang bekerja, semua boleh buat dari telefon lepas waktu kerja atau masa rehat, tak ganggu kerja utama.",
        "Sebagai suri rumah, boleh buat dari rumah ikut masa sendiri sambil jaga keluarga, mula dengan keluarga dan kawan.",
        "Sebagai pelajar, mula kecil dengan circle sendiri dan belajar asas bisnes digital sambil belajar.",
        "Sebagai rider atau kerja sendiri, anda jumpa ramai orang setiap hari, dan line Eastel sendiri pun jimatkan kos data kerja.",
        "Sebagai pesara, ia aktiviti ringan dan fleksibel: kongsi dengan rakan dan keluarga, team bimbing langkah demi langkah."];
      var GOAL = EN ? [
        "For a second income: earnings come from real customers' monthly reloads, so they can recur every month while customers stay active.",
        "To cut your bill first: start by using your own line (EZ35 RM35), feel the difference, then share once you're confident.",
        "For a long-term business: you build a team doing the same thing, with EastelCore, your own landing page and Robot ESS as your tools.",
        "Just looking is fine: see how it works first, no commitment."] : [
        "Untuk pendapatan kedua: pendapatan datang dari reload bulanan pelanggan sebenar, jadi ia boleh berulang setiap bulan selagi pelanggan aktif.",
        "Untuk jimat bil dulu: mula dengan guna line sendiri (EZ35 RM35), rasa sendiri bezanya, kemudian kongsi bila dah yakin.",
        "Untuk bisnes jangka panjang: anda bina team yang buat benda sama, dengan sistem EastelCore, landing page sendiri dan Robot ESS sebagai alat.",
        "Nak tahu dulu pun takpe: tengok cara ia berfungsi dulu, tiada komitmen."];
      var PLAN = EN ? [
        "Your simple target: 1 serious conversation a day and share your page link.",
        "Your target: share 1 video or poster a day, start 5 conversations, follow up on day 1, 3 and 7.",
        "Your target: follow the full 4-week work plan with the team, then help newcomers start."] : [
        "Sasaran ringkas anda: 1 perbualan serius sehari dan kongsi link page anda.",
        "Sasaran anda: kongsi 1 video atau poster sehari, mulakan 5 perbualan, susulan hari 1, 3 dan 7.",
        "Sasaran anda: ikut gerak kerja 4 minggu penuh bersama team, kemudian bantu orang baru mula."];
      var m = [WHO[w], GOAL[g] + " " + PLAN[t],
        EN ? "Start-up cost is <b>RM53</b> one time (RM61 for Sabah/Sarawak), covering your SIM, postage and first month's plan. " + NAMA + " helps you set up from day one. Results depend on each person's effort."
           : "Modal mula <b>RM53</b> sekali (RM61 Sabah/Sarawak), termasuk simkad, pos dan pelan bulan pertama. " + NAMA + " bantu setup dari hari pertama. Hasil bergantung pada usaha masing-masing."];
      m.push(g === 3 ? (EN ? "Want to see how it works first?" : "Nak tengok dulu cara ia berfungsi?") : (EN ? "Ready to start? I'll prepare your message to " + NAMA + "." : "Sedia nak mula? Saya sediakan mesej untuk " + NAMA + "."));
      var cara = [EN ? "📊 See how it works" : "📊 Tengok cara ia berfungsi", PELUANG, 1], join = [EN ? "✅ I want to join" : "✅ Saya nak join", "t_join"], tny = [(EN ? "💬 Ask " : "💬 Tanya ") + NAMA, WA_BIZ, 1];
      return { m: m, b: (g === 3 ? [cara, join, tny] : [join, tny, cara]).concat([[EN ? "🔁 Answer again" : "🔁 Jawab semula", "Z:1"]]) };
    }
    function nodCadang(k) { /* ESS: cadang pelan ikut kesesuaian (tanya, faham, padan) */
      var EN = window.ESS_LANG === "en", p = k.split(":");
      if (p[1] === "1") return EN
        ? { m: ["Sure! 4 quick questions, then I'll suggest the plan that fits you best 😊", "1️⃣ What do you mostly use the internet for?"], b: [["💬 WhatsApp & social media", "Q:2:0"], ["▶️ Video, TikTok, YouTube daily", "Q:2:1"], ["🎮 HD streaming, gaming, work online", "Q:2:2"], ["🏠 Replace my home WiFi", "Q:2:3"]] }
        : { m: ["Boleh! Saya tanya 4 soalan ringkas, lepas tu saya cadangkan pelan paling sesuai untuk anda 😊", "1️⃣ Biasanya guna internet untuk apa?"], b: [["💬 WhatsApp & media sosial", "Q:2:0"], ["▶️ Video, TikTok, YouTube tiap hari", "Q:2:1"], ["🎮 Streaming HD, game, kerja online", "Q:2:2"], ["🏠 Nak ganti WiFi rumah", "Q:2:3"]] };
      if (p[1] === "2") return EN
        ? { m: ["2️⃣ Do you share hotspot to a laptop, tablet or family?"], b: [["No need", "Q:3:" + p[2] + "0"], ["Sometimes", "Q:3:" + p[2] + "1"], ["Every day", "Q:3:" + p[2] + "2"]] }
        : { m: ["2️⃣ Perlu kongsi hotspot ke laptop, tablet atau keluarga?"], b: [["Tak perlu", "Q:3:" + p[2] + "0"], ["Sekali-sekala", "Q:3:" + p[2] + "1"], ["Selalu, hari-hari", "Q:3:" + p[2] + "2"]] };
      if (p[1] === "3") return EN
        ? { m: ["3️⃣ Do you travel to Indonesia, Singapore or Thailand?"], b: [["No", "Q:4:" + p[2] + "0"], ["Sometimes", "Q:4:" + p[2] + "1"], ["Often", "Q:4:" + p[2] + "2"]] }
        : { m: ["3️⃣ Selalu ke Indonesia, Singapura atau Thailand?"], b: [["Tak", "Q:4:" + p[2] + "0"], ["Kadang-kadang", "Q:4:" + p[2] + "1"], ["Selalu", "Q:4:" + p[2] + "2"]] };
      if (p[1] === "4") { DIA.qb = p[2]; var BB = [30, 50, 80, 100, 150].map(function (x) { return ["RM" + x + (x === 150 ? (EN ? "+" : " ke atas") : ""), "Q:R:" + p[2] + ":" + x]; });
        return EN
        ? { m: ["4️⃣ Last one: roughly how much is your phone bill / reload now, per month?", "Tap one, or type the amount (e.g. 65)."], b: BB.concat([["Not sure", "Q:R:" + p[2] + ":0"]]) }
        : { m: ["4️⃣ Last sekali: bil telefon / topup anda sekarang lebih kurang berapa sebulan?", "Pilih satu, atau taip jumlahnya (contoh: 65)."], b: BB.concat([["Tak pasti", "Q:R:" + p[2] + ":0"]]) }; }
      DIA.qb = 0;
      var a = String(p[2] || "000"), u = +a[0] || 0, h = +a[1] || 0, r = +a[2] || 0, bil = Math.min(+p[3] || 0, 2000);
      var lv = Math.max([0, 0, 1, 2][u], h === 2 ? 1 : 0, r === 1 ? 1 : r === 2 ? 2 : 0);
      if (u === 3 && (h === 2 || r === 2)) lv = 3;
      var PL = EN ? [
        ["EZ35", "RM35 a month", "200GB internet + 100GB hotspot, unlimited calls (FUP 1,000 min), unused data carries forward"],
        ["EZ50", "RM50 a month", "500GB, full hotspot, 3GB free roaming data (ID/SG/TH), unused data carries forward"],
        ["EZ68", "RM68 a month", "700GB, full hotspot, 5GB free roaming data (ID/SG/TH), unused data carries forward"],
        ["EZ98", "RM98 a month", "999GB, full hotspot, 10GB free roaming data (ID/SG/TH), unused data carries forward"]] : [
        ["EZ35", "RM35 sebulan", "200GB internet + 100GB hotspot, call tanpa had (FUP 1,000 minit), data tak habis dibawa ke bulan depan"],
        ["EZ50", "RM50 sebulan", "500GB, hotspot penuh, roaming data 3GB percuma (ID/SG/TH), data dibawa ke bulan depan"],
        ["EZ68", "RM68 sebulan", "700GB, hotspot penuh, roaming data 5GB percuma (ID/SG/TH), data dibawa ke bulan depan"],
        ["EZ98", "RM98 sebulan", "999GB, hotspot penuh, roaming data 10GB percuma (ID/SG/TH), data dibawa ke bulan depan"]];
      var GU = EN ? ["using mostly WhatsApp & social media", "watching video every day", "into HD streaming, gaming or working online", "replacing your home WiFi"] : ["guna WhatsApp & media sosial", "tengok video tiap hari", "streaming HD, game atau kerja online", "nak ganti WiFi rumah"];
      var GH = EN ? ["", "share hotspot sometimes", "share hotspot every day"] : ["", "kongsi hotspot sekali-sekala", "kongsi hotspot hari-hari"];
      var GR = EN ? ["", "travel to ID/SG/TH sometimes", "travel to ID/SG/TH often"] : ["", "kadang-kadang ke ID/SG/TH", "selalu ke ID/SG/TH"];
      var why = [GU[u], GH[h], GR[r]].filter(Boolean), P = PL[lv];
      var sebab = why.length > 1 ? why.slice(0, -1).join(", ") + (EN ? " and " : " dan ") + why[why.length - 1] : why[0];
      var m = EN
        ? ["Since you're " + sebab + ", I suggest <b>" + P[0] + "</b> 🎯", "<b>" + P[0] + "</b> " + P[1] + ": " + P[2] + "."]
        : ["Sebab anda " + sebab + ", saya cadangkan <b>" + P[0] + "</b> 🎯", "<b>" + P[0] + "</b> " + P[1] + ": " + P[2] + "."];
      var HG = [35, 50, 68, 98];
      if (bil > 0) {
        var lepas = HG[lv], beza = bil - lepas, rm = function (x) { return "RM" + x.toLocaleString("en-MY"); };
        if (beza > 0) m.push(EN
          ? "💰 <b>Savings check</b>" + NB + "• Before (now): <b>" + rm(bil) + "</b> a month" + NB + "• After switching to " + P[0] + ": <b>" + rm(lepas) + "</b> a month" + NB + "• You save <b>" + rm(beza) + " a month</b>, about <b>" + rm(beza * 12) + " a year</b> 🎉"
          : "💰 <b>Semakan jimat</b>" + NB + "• Sebelum (sekarang): <b>" + rm(bil) + "</b> sebulan" + NB + "• Selepas tukar ke " + P[0] + ": <b>" + rm(lepas) + "</b> sebulan" + NB + "• Anda jimat <b>" + rm(beza) + " sebulan</b>, lebih kurang <b>" + rm(beza * 12) + " setahun</b> 🎉");
        else if (beza === 0) m.push(EN ? "💰 Same as what you pay now (" + rm(bil) + "), but with more data, hotspot and data carried forward." : "💰 Sama dengan bayaran sekarang (" + rm(bil) + "), tapi dapat lebih data, hotspot dan data dibawa ke bulan depan.");
        else {
          var alt = -1; for (var i = lv - 1; i >= 0; i--) if (HG[i] <= bil) { alt = i; break; } if (alt < 0 && lv > 0) alt = 0;
          m.push(EN
            ? "💰 <b>Savings check</b>" + NB + "• Before (now): <b>" + rm(bil) + "</b> a month" + NB + "• After " + P[0] + ": <b>" + rm(lepas) + "</b> a month (" + rm(-beza) + " more, for much more data" + (lv > 0 ? ", full hotspot and roaming data" : "") + ")"
            : "💰 <b>Semakan jimat</b>" + NB + "• Sebelum (sekarang): <b>" + rm(bil) + "</b> sebulan" + NB + "• Selepas " + P[0] + ": <b>" + rm(lepas) + "</b> sebulan (lebih " + rm(-beza) + ", tapi data jauh lebih banyak" + (lv > 0 ? ", hotspot penuh dan roaming data" : "") + ")");
          if (alt >= 0) m.push(EN ? (HG[alt] <= bil ? "Want to keep it at or below what you pay now? Take <b>" : "Want the closest to what you pay now? Take <b>") + PL[alt][0] + "</b> " + PL[alt][1] + ": " + PL[alt][2] + "." : (HG[alt] <= bil ? "Nak kekal bawah bayaran sekarang? Ambil <b>" : "Nak paling dekat dengan bayaran sekarang? Ambil <b>") + PL[alt][0] + "</b> " + PL[alt][1] + ": " + PL[alt][2] + ".");
          else if (bil < 35) m.push(EN ? "Tight budget? <b>EZ15</b> RM15 (30GB, 15 days) is the cheapest, but data doesn't carry forward." : "Bajet ketat? <b>EZ15</b> RM15 (30GB, 15 hari) paling murah, cuma data tak dibawa ke hadapan.");
        }
      }
      if (bil > 0 && bil < HG[lv]) {} else if (lv === 0 && u === 0 && h === 0 && r === 0) m.push(EN ? "Just want a second number to try first? <b>EZ15</b> RM15 (30GB, 15 days) also works, but data doesn't carry forward." : "Nak nombor kedua untuk cuba dulu? <b>EZ15</b> RM15 (30GB, 15 hari) pun boleh, cuma data tak dibawa ke hadapan.");
      else if (lv > 0 && r === 0 && h < 2) m.push(EN ? "Want to save more? <b>EZ35</b> RM35 (200GB + 100GB hotspot) is enough for most people." : "Nak lebih jimat? <b>EZ35</b> RM35 (200GB + 100GB hotspot) dah cukup untuk kebanyakan orang.");
      m.push(EN ? "Start with a SIM card for just RM10. Shall I help you order?" : "Mula dengan simkad RM10 je. Nak saya bantu order?");
      return { m: m, b: BELI.concat([[EN ? "🔁 Answer again" : "🔁 Jawab semula", "Q:1"], [EN ? "📋 Compare all plans" : "📋 Banding semua pelan", "p_pelan"]]) };
    }
    function bina(k) {
      if (k === "robotku") return nodRobotKu(); /* ESS: nak robot sendiri */
      if (/^Q:/.test(k)) return nodCadang(k); /* ESS: cadang pelan */
      if (k === "biz" || /^Z:/.test(k)) return nodBiz(k === "biz" ? "Z:1" : k); /* ESS: kenal prospek bisnes */
      if (k === "P:setahun") return nodSetahun(); /* ESS: unjuran */
      if (k === "P:kirakomisen") return { m: ["Taip berapa orang pelanggan, contoh: <b>komisen 20 orang</b> atau <b>kalau 100 pelanggan dapat berapa</b>. Saya kira terus 🧮"], b: [["⬅ Menu utama", "mula"]] }; /* ESS: kira */
      if (k === "P:affiliate") return nodAffiliate(); /* ESS: affiliate */
      if (k === "P:prospek") return nodProspek(); if (k === "P:skrip") return nodSkrip(); /* ESS: prospek */
      if (k === "P:salin") return salin(); if (k === "P:linkpanduan") return nodLink("panduan"); if (k === "P:linklanding") return nodLink("landing page saya"); /* ESS: link pemilik */
      if (/^[AP]:/.test(k)) return nodAjar(k); /* ESS: ajar STEP */
      if (k === "t_hai") {
        var h = new Date().getHours(), w = h < 12 ? "Selamat pagi" : h < 15 ? "Selamat tengah hari" : h < 19 ? "Selamat petang" : "Selamat malam";
        var sal = /salam|askum|assalam/i.test(DIA.raw || "") ? "Waalaikumussalam! " : "";
        return { m: [sal + w + " 😊 Terima kasih singgah. Saya Robot ESS, pembantu " + NAMA + ".", "Apa khabar? Taip je apa-apa soalan, contoh <i>berapa harga simkad</i>, <i>boleh kekal nombor?</i> atau <i>ni bisnes apa?</i>"], b: [["📱 Nak jimat bil", "sim"], ["💼 Nak buat bisnes", "biz"]] };
      }
      if (k === "t_order") { LEAD = { mode: "sim", step: "nama" }; return { m: ["Mantap! 🎉 Saya bantu sediakan order sekarang, ambil 30 saat je.", "Boleh saya tahu <b>nama</b> anda? Taip di bawah."], b: [["🛒 Isi borang terus", ORDER, 1]] }; }
      if (k === "t_join") { LEAD = { mode: "biz", step: "nama" }; return window.ESS_LANG === "en" ? { m: ["Great decision! 🙌 Let's get you registered now, it takes about 30 seconds.", "May I have your <b>name</b>? Type it below."], b: [] } : { m: ["Keputusan yang bagus! 🙌 Jom saya daftarkan anda sekarang, ambil 30 saat je.", "Boleh saya tahu <b>nama</b> anda? Taip di bawah."], b: [] }; }
      if (k === "t_jimatN") { var v = DIA.v, j = v - 35; return { m: ["Bil RM" + v + " sebulan → tukar ke <b>EZ35 RM35</b>, jimat <b>RM" + j + " sebulan</b>, lebih kurang <b>RM" + (j * 12).toLocaleString("en-MY") + " setahun</b>. 💰", "Dapat 200GB + 100GB hotspot, call tanpa had (FUP 1,000 minit). Nak order simkad RM10 sekarang?", "💡 Tahu tak? Line yang sama ni boleh <b>jana income</b> juga."], b: [["🛒 Ya, order sekarang", "t_order"], ["💡 Macam mana jana income?", "j_biz"], ["🔁 Boleh kekal nombor?", "p_mnp"]] }; }
      return null;
    }
    /* Soalan yang robot belum faham dihantar ke Google Sheet "Soalan Robot ESS" */
    var LOG = "https://script.google.com/macros/s/AKfycbzM7OoSEggXuazWn6m6PX0Y08fn2da41Ei5oL6PICgMHadF7KMv28M80tYZuxVroIXH/exec";
    function catat(t) {
      if (!LOG) return;
      var u = LOG + "?soalan=" + encodeURIComponent(t.slice(0, 300)) + "&page=" + PG + "&n=" + encodeURIComponent(NAMA) + "&id=" + encodeURIComponent(ID) + "&w=" + W;
      try { fetch(u, { mode: "no-cors" }); } catch (e) { new Image().src = u; }
    }
    function tanya(t) {
      t = t.trim(); if (!t) return; DIA.raw = t;
      add("u", esc(t));
      if (/kod ?akses|access ?code|kod (panduan|masuk|login panduan)|password panduan|pass(word)? (page|halaman) panduan|kata laluan panduan/i.test(t)) { LEAD = null; return go({ m: ["Maaf, kod akses Panduan Ahli Baru saya tak boleh bagi 🙏", "Kod akses kena minta terus dari pemilik page, <b>" + NAMA + "</b>. Tekan butang di bawah untuk WhatsApp " + NAMA + "."], b: [["💬 Minta kod dari " + NAMA, wa("Salam " + NAMA + ", saya nak minta kod akses Panduan Ahli Baru Eastel."), 1], ["⬅ Menu utama", "mula"]] }); } /* ESS: kod akses tak didedahkan */
      if (LINKTEKA.test(t) || /(page|halaman|laman|web|website)\s*panduan|linkpanduan/i.test(t) || (/panduan ahli|ahli baru/i.test(t) && !/ajar|step|langkah|cara|macam|tunjuk|tolong/i.test(t))) { LEAD = null; return go(nodLink(t)); } /* ESS: link pemilik */
      if (LEAD && LEAD.step === "nama" && t.length <= 30 && !/[?]/.test(t) && !teka(t)) return terima(t.replace(/^(saya|nama saya|aku|i am|im)\s+/i, ""));
      if (LEAD && LEAD.step === "negeri" && t.length <= 30 && !/[?]/.test(t) && !teka(t)) return terima(t);
      if (!LEAD && DIA.minta && t.length <= 25 && !/[?]/.test(t) && !teka(t)) { DIA.minta = 0; DIA.nama = t.replace(/^(saya|nama saya|aku|i am|im)\s+/i, "").slice(0, 25); return go({ m: ["Selamat berkenalan, " + esc(DIA.nama) + "! 😊🤝", "Apa yang boleh saya bantu hari ni?"], b: [["📱 Nak jimat bil", "sim"], ["💼 Nak tambah income", "t_income"], ["❓ Ni bisnes apa?", "t_apa"]] }); }
      DIA.minta = 0;
      if (DIA.qb && !(LEAD && LEAD.step)) { var qm = t.replace(/[, ]/g, "").match(/^(rm)?(\d{1,4})(\.\d+)?(rm|ringgit|sebulan|\/bulan|bulan|month)?$/i); if (qm) { var qa = DIA.qb; return go(nodCadang("Q:R:" + qa + ":" + Math.round(+qm[2]))); } DIA.qb = 0; } /* ESS: bil semasa (cadang pelan) */
      if (!(LEAD && LEAD.step) && /\b(mlm|skim|scam|tipu|penipuan|piramid|pyramid|haram)\b/i.test(t)) return go("b_skim"); /* ESS: skim */
      if (!(LEAD && LEAD.step) && /(berapa|brp|how much|harga|kos|modal|yuran|bayar|caj)\b.{0,25}\b(join|sertai|start|mula|daftar|masuk|jadi (ejen|dealer|business)|business user|bisnes)|\b(join|sertai|start ?up|daftar|masuk)\b.{0,20}(berapa|brp|how much|kos|modal)/i.test(t) && !/komisen|income|pendapatan|untung|dapat berapa|boleh dapat/i.test(t)) return go("b_kos"); /* ESS: modal join */
      if (!(LEAD && LEAD.step) && ROBOTKU.test(t) && !ROBOTKU_X.test(t)) return go(nodRobotKu()); /* ESS: nak robot sendiri */
      if (!(LEAD && LEAD.step) && KAYA.test(t) && !/\d/.test(t)) return go(nodKaya()); /* ESS: nak kaya */
      if (!(LEAD && LEAD.step) && UNJURAN.test(t) && !/\d+\s*(orang|pelanggan|ahli|user|downline|customer)/i.test(t)) return go(nodSetahun()); /* ESS: unjuran setahun */
      if (!(LEAD && LEAD.step)) { var kk = kiraKomisen(t) || kiraSasaran(t) || kiraMath(t); if (kk) return go(kk); } /* ESS: kira */
      if (!(LEAD && LEAD.step) && AFFILIATE.test(t) && !SUSAH_PROSPEK.test(t)) return go(nodAffiliate()); /* ESS: affiliate */
      if (!(LEAD && LEAD.step)) { if (SUSAH_PROSPEK.test(t)) return go(nodProspek()); if (/skrip (whatsapp|wa|ajak|prospek)/i.test(t)) return go(nodSkrip()); if (DAFTAR_ORANG.test(t) && /susah|payah|sukar|penat|letih|tak dapat|x dapat/i.test(t) && !CARA_APP.test(t)) return go(nodSusahMana()); } /* ESS: prospek */
      if (DAFTAR_ORANG.test(t) && !(LEAD && LEAD.step)) return go("P:d"); /* ESS: bantu orang daftar */
      var aj = ajarTeka(t); if (aj && !(LEAD && LEAD.step)) return go("P:" + aj); /* ESS: ajar STEP */
      if (LEAD && LEAD.step === "qty" && /^\s*[1-5]\b/.test(t)) return terima(t);
      if (!(LEAD && LEAD.step) && /(sesuai|layak|mampu|boleh ke saya|patut ke|suitable)/i.test(t) && /(bisnes|business|join|sertai|dealer|ejen|agent)/i.test(t)) return go("Z:1"); /* ESS: kenal prospek bisnes */
      if (!(LEAD && LEAD.step) && /(sesuai|cadang|recommend|syor|pilih|mana satu|terbaik|patut ambil|best|suitable|which plan)/i.test(t) && /(pelan|plan|pakej|package|internet|data|line|talian|simkad)/i.test(t) && !/(bisnes|business|join|sertai|dealer|ejen|agent)/i.test(t)) return go("Q:1"); /* ESS: cadang pelan */
      var r = teka(t);
      if (!r || !/^t_(order|join|hai|tq|ok)$/.test(r.k)) DIA.tanya.push(t.slice(0, 80));
      if (r) { if (r.v) DIA.v = r.v; if (r.k === "t_nama") DIA.minta = 1; if (r.sc < 2 && !/^t_(hai|tq|ok|khabar|nama|lucu|bye|maaf|puji|marah|bosan)$/.test(r.k)) catat(t + " [robot kurang pasti, jawab: " + r.k + "]"); return go(r.k); }
      catat(t);
      go({ m: ["Alamak, yang tu saya belum pandai jawab 😅 Saya robot, masih belajar.", "Takpe, saya boleh hantar soalan awak terus kepada " + NAMA + ", nanti dia balas sendiri. Atau pilih topik ni:"], b: [["💬 Hantar soalan ke " + NAMA, wa("Salam " + NAMA + ", saya dari page Eastel. Soalan saya: " + t), 1]].concat(MENU.b.slice(0, 3)) });
    }
    if (window.__essRec) window.__essDbg = function () { return { N: N, bina: bina, RT: RT, go: go }; };
    function go(k) {
      clearTimeout(idle);
      var n = typeof k === "object" ? k : (bina(k) || N[k] || N.mula), i = 0; op.innerHTML = "";
      if (typeof k === "object") k = "dyn";
      var extra = [];
      if (/^sim/.test(k)) extra.push(["💼 Tanya pasal bisnes", "biz"]);
      if (/^biz/.test(k)) extra.push(["📱 Tanya pasal simkad", "sim"]);
      if (/^[pkbs]_/.test(k)) { extra.push(["💬 WhatsApp " + NAMA, /^[bs]_/.test(k) ? WA_BIZ : WA_SIM, 1]); }
      if (k !== "mula") extra.push(["⬅ Menu utama", "mula"]);
      (function next() {
        if (i >= n.m.length) { if (!nudged && !LEAD) idle = setTimeout(function () { if (el.classList.contains("open") && !LEAD) { nudged = true; go({ m: ["Masih di sini? 😊 Kalau ada apa-apa yang buat ragu-ragu, taip je. Atau nak saya terus bantu order?"], b: [["🛒 Bantu saya order", "t_order"], ["✅ Nak join bisnes", "t_join"]] }); } }, 45000); var seen = {}; opts(n.b.concat(extra).filter(function (x) { var key = x[1]; if (seen[key]) return false; seen[key] = 1; return true; })); return; }
        var t = document.createElement("div"); t.className = "ty"; t.innerHTML = "<i></i><i></i><i></i>"; ms.appendChild(t); scroll();
        setTimeout(function () { t.remove(); add("b", n.m[i++]); next(); }, 550 + Math.min(n.m[i].length * 6, 700));
      })();
    }
    function opts(b) {
      op.innerHTML = "";
      b.forEach(function (x) {
        var e;
        if (x[2]) {
          e = document.createElement("a"); e.href = x[1]; e.className = "go";
          if (/^https?:/.test(x[1])) { e.target = "_blank"; e.rel = "noopener"; }
          e.addEventListener("click", function () { add("u", RT(x[0])); });
        } else {
          e = document.createElement("button"); e.type = "button";
          e.addEventListener("click", function () { add("u", RT(x[0])); if (/^L:/.test(x[1])) terima(x[1].slice(2)); else { if (/^(sim|biz)Close$/.test(x[1])) { } go(x[1]); } });
        }
        e.textContent = RT(x[0]); op.appendChild(e);
      });
      scroll();
    }
    function open() { el.classList.add("open"); tz.classList.remove("on"); if (!started) { started = true; go("mula"); } }
    window.essBukaRobot = open;
    function close() { el.classList.remove("open"); }
    var fm = el.querySelector(".in"), ip = fm.querySelector("input");
    fm.addEventListener("submit", function (e) { e.preventDefault(); var t = ip.value; ip.value = ""; tanya(t); });
    var rb = el.querySelector(".rb"), KP = "ess-bot-pos", moved = false, sx, sy, ox, oy, dragging = false;
    function place(x, y) {
      var w = rb.offsetWidth || 70, h = rb.offsetHeight || 70;
      x = Math.max(6, Math.min(window.innerWidth - w - 6, x));
      y = Math.max(6, Math.min(window.innerHeight - h - 6, y));
      el.style.left = x + "px"; el.style.top = y + "px"; el.style.right = "auto"; el.style.bottom = "auto";
      el.classList.toggle("kiri", x + w / 2 < window.innerWidth / 2);
      return [x, y];
    }
    try { var sv = JSON.parse(localStorage.getItem(KP)); if (sv) place(sv[0] * window.innerWidth, sv[1] * window.innerHeight); } catch (e) {}
    rb.addEventListener("pointerdown", function (e) {
      dragging = true; moved = false; sx = e.clientX; sy = e.clientY;
      var r = el.getBoundingClientRect(); ox = r.left; oy = r.top;
      try { rb.setPointerCapture(e.pointerId); } catch (er) {}
    });
    rb.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 8) return;
      moved = true; el.classList.add("drag"); tz.classList.remove("on");
      place(ox + dx, oy + dy); e.preventDefault();
    });
    function end() {
      if (!dragging) return; dragging = false; el.classList.remove("drag");
      if (moved) { var r = el.getBoundingClientRect(); try { localStorage.setItem(KP, JSON.stringify([r.left / window.innerWidth, r.top / window.innerHeight])); } catch (e) {} }
    }
    rb.addEventListener("pointerup", end); rb.addEventListener("pointercancel", end);
    window.addEventListener("resize", function () { if (el.style.left) { var r = el.getBoundingClientRect(); place(r.left, r.top); } });
    rb.addEventListener("click", function (e) { if (moved) { moved = false; e.preventDefault(); return; } el.classList.contains("open") ? close() : open(); });
    tz.addEventListener("click", open);
    el.querySelector(".x").addEventListener("click", close);
    setTimeout(function () { if (!el.classList.contains("open")) tz.classList.add("on"); }, 5000);
    setTimeout(function () { tz.classList.remove("on"); }, 15000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(draw, 300); });
  else setTimeout(draw, 300);
})();
/* ESS: jadikan page macam app (Pasang App) + butang Kongsi ke WhatsApp */
(function () {
  if (window.__essApp) return; window.__essApp = true;
  var d = document, P = new URLSearchParams(location.search);
  var base = location.href.replace(/[?#].*$/, "").replace(/[^\/]*$/, "");
  var n = P.get("n") || "", w = P.get("w") || "", id = (P.get("id") || "").toUpperCase();
  var full = base + (n || w || id ? "?n=" + encodeURIComponent(n) + "&w=" + encodeURIComponent(w) + "&id=" + encodeURIComponent(id) : "");
  var fullWa = full + (full.indexOf("?") < 0 ? "?" : "&") + "s=wa"; /* ESS: tanda sumber WhatsApp untuk Dashboard */
  var PENDEK = "https://script.google.com/macros/s/AKfycbzM7OoSEggXuazWn6m6PX0Y08fn2da41Ei5oL6PICgMHadF7KMv28M80tYZuxVroIXH/exec";
  function head() {
    if (!d.querySelector('link[rel="manifest"]')) { var l = d.createElement("link"); l.rel = "manifest"; l.href = "manifest.json"; d.head.appendChild(l); }
    if (!d.querySelector('meta[name="theme-color"]')) { var m = d.createElement("meta"); m.name = "theme-color"; m.content = "#4a148c"; d.head.appendChild(m); }
    if (!d.querySelector('link[rel="apple-touch-icon"]')) { var a = d.createElement("link"); a.rel = "apple-touch-icon"; a.href = "ess-apple-180%20(1).png"; d.head.appendChild(a); }
    var t = d.createElement("meta"); t.name = "apple-mobile-web-app-capable"; t.content = "yes"; d.head.appendChild(t);
  }
  head();
  if ("serviceWorker" in navigator) { try { navigator.serviceWorker.register("sw.js"); } catch (e) {} }
  var ask = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); ask = e; var b = d.getElementById("ess-pasang"); if (b) b.style.display = "flex"; });
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var css =
    "#ess-act{position:fixed;left:14px;bottom:96px;z-index:2147482990;display:flex;flex-direction:column;gap:10px;font-family:Poppins,Inter,Arial,sans-serif}" +
    "#ess-act button{display:flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:11px 16px 11px 12px;font:inherit;font-size:14px;font-weight:700;color:#fff;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45);-webkit-tap-highlight-color:transparent}" +
    "#ess-act svg{width:22px;height:22px;flex:none}" +
    "#ess-kongsi{background:linear-gradient(90deg,#4a148c,#7b2ff7);border:2px solid #f5c542 !important;padding:4px 16px 4px 4px !important}#ess-kongsi img{width:40px;height:40px;flex:none;border-radius:50%;display:block}#ess-act.kecil #ess-kongsi{background:none;border:0 !important;padding:0 !important;box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 14px rgba(245,197,66,.45)}#ess-act.kecil #ess-kongsi img{width:54px;height:54px}#ess-pasang{background:linear-gradient(90deg,#4a148c,#7b2ff7);border:2px solid #f5c542 !important;padding:4px 16px 4px 4px !important;display:none}#ess-pasang img{width:40px;height:40px;flex:none;border-radius:50%;display:block}#ess-act.kecil #ess-pasang{background:none;border:0 !important;padding:0 !important;box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 14px rgba(245,197,66,.45)}#ess-act.kecil #ess-pasang img{width:54px;height:54px}" +
    "#ess-act.kecil button span{display:none}#ess-act.kecil button{padding:12px}" +
    "#ess-act{gap:8px;align-items:flex-start}#ess-act>button{order:1}#ess-fab{order:9 !important;width:50px;height:50px;padding:0 !important;justify-content:center;background:radial-gradient(circle at 35% 30%,#9d4dff,#4a148c 70%) !important;border:2px solid #f5c542 !important}" +
    "#ess-fab{position:relative;overflow:visible;animation:essFabGlow 2s ease-in-out infinite}#ess-fab::before,#ess-fab::after{content:'';position:absolute;inset:-2px;border-radius:50%;border:2px solid rgba(190,120,255,.9);box-shadow:0 0 12px rgba(170,90,255,.8);animation:essFabRing 2.4s ease-out infinite;pointer-events:none}#ess-fab::after{animation-delay:1.2s}" +
    "@keyframes essFabRing{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.7);opacity:0}}" +
    "@keyframes essFabGlow{0%,100%{box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 8px rgba(180,100,255,.6)}50%{box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 22px rgba(200,120,255,1),0 0 34px rgba(150,70,255,.7)}}" +
    "#ess-act.seret #ess-fab{animation:none;transform:scale(1.08);cursor:grabbing}#ess-act.seret #ess-fab::before,#ess-act.seret #ess-fab::after{animation:none;opacity:0}" +
    "#ess-fab svg{width:24px;height:24px;transition:transform .25s}#ess-act.buka #ess-fab svg{transform:rotate(45deg)}" +
    "#ess-act:not(.buka)>button:not(#ess-fab){display:none !important}" +
    "#ess-act.buka>button:not(#ess-fab){padding:3px 14px 3px 3px !important;font-size:13px !important;animation:essMuncul .2s ease-out}#ess-act.buka>button:not(#ess-fab) img{width:34px !important;height:34px !important}" +
    "@keyframes essMuncul{from{opacity:0;transform:translateY(10px) scale(.9)}to{opacity:1;transform:none}}" +
    "#ess-tip{position:fixed;left:12px;right:12px;bottom:20px;z-index:2147483001;background:#fff;color:#1b0430;border-radius:16px;padding:16px;font:600 14px/1.5 Poppins,Inter,Arial,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5)}" +
    "#ess-tip b{color:#6a1fb8}#ess-tip button{margin-top:10px;width:100%;border:0;border-radius:999px;padding:10px;background:#6a1fb8;color:#fff;font:inherit;font-weight:700}";
  var WA = '<img alt="" src="data:image/webp;base64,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">';
  var DL = '<img alt="" src="data:image/webp;base64,UklGRj4gAABXRUJQVlA4WAoAAAAQAAAAjwAAjwAAQUxQSLoFAAABDkqzta2NHFktB2cXhq6uDM/sgg5Tb4fDWeMPSOUPDK+dNTMzM3N6GWbGYbRlVVmyLUvf94WT59X7va8iAoIkuXEbLKCFlxBE59D9ApSBxkSEFM3Z516+/vanPvzixyQDrT98ChWdO7uZmVYkDdiAUBkAppaufvD97UlOEB5cvXRqYJKGW0MEwGEr2u/uTlL0uqoxEWWNiKCq2VnU77ZXHBYAIg2T6wFMXfnQr0kf3U5/3bwLgnrlPqS6Mm1ranlaP+uie7dnxobX5i/NDG2vLpoVQMTALAQWbPw8VbTHhYE0FWTjAiA0LGEGzr5191ClYKH2ZwMhG5QJMP14wtyJuRTAM3M1HUBMSSKg9UTCNLy++HJi9i0gMkIFZl8XJ+hyyVAwrqMAoQGqXLM54UxWesJcyUTZYtjAKW8NZIYkVQ0KS1V1TTfp9NgYkGeVCFreQQmLXuZezEYBxOoDaZRVdunmpMPGwXOl5VQJpD2yp0Et2wIpIQ55Oun22EiQ8tOHFO4RFn84rMzEqg8VUcHR+i0Nk71uFerN4Pzt3GWjoUwezQJzHzPYcIDhAy0wADYeQGGuWBWjxxaAgFWFuKC1sxezFQD5ViAFxIJN3A9LnDfR2B42DvqovyFroCw1heNe1z2XdNgieFYRGq9Dm/cmVmFvoojGiouzuV3pxWN4iHlb455tRhANwvy3S17vd7AOyhLlrRGszmr2SashOePEru/ZaOQV+TzkmSRmKwGeCTkXX53V7JQqSI58cltMthqhnhydCm5MlK2FsowkwbEx2GIA1SgP8WzKNpNHOILPTPpsNXE9nEI8k7Ld9MxQEpyasu1Ew0hwV8q2kwyxEHP29BLrQXuqQSnChqRjv3neAAUANOiAbzi238B6AFGWL8iO2z98QZYED/Q6LjBPNSRTffSOhFxgxJWmxVHjqmy1C4qVonTxSDrihgHpK4SDNrnhMzMx6qCfLk/ZFeQRKa7Nru2GldGvphmXLGaIMLknHXHFwB4EWJKyO6gG1rJ3h3mugYfdsvBofsCxOwxcNY/JHDTdUVjV0+wY4DJWl5hyvcY1Jne6pJIZfOezrjH/AZNLjLj6wjVW/+gaU/7bC+5p5J79sHuOU+45jrvnPMc954HuOU92z3WEe66z3HMd6pzrdPfcx3DQfR733Adzz31C99xHdc99Zvfch3fMcwoXPcdxz3Mu5zwHdM9zUvc8R3bOc3b3vIfgnPc03PMei7ve84HgTNsJXKc8lJ61m5R9ysPp2NhqAqo+j/IbbSZlGRkIeXJbbO3Oj1BPhhxgJF1t78HBc5Xh0emMrQ3BM5k8B52o3kqJvKLP+Xy1nZLn1TkDDYlet7GhskQThHwIMW+rfQ0JokGIvIhwsX2S54uhwBjeTvbaZXsTHYy8NfKcXalnFSGMg5AO+simBspSU4jxMIEFm+zZHYM3USDA2N7a2bPEQb5VQAARVsV2bI+AVYEChfj5MSxIAfg0CnM23sEFBtAM/HbTt6NMHs2gOERo/Wb2/s9z3YIChfriD012zx9qwQEIDnk66Rq6RVJ++hAIULhLOzGzhTK3pYQAwgYu3WxiledKQSHKAAkWvZyYdowAsfpAGigJEXRNl006mSfPKtGw/uVUnfKWQS2VuaqHlJUnTlyz2ZBEmSuZQISyEQKzr4sTlJ4oGNdRgAG1bBGtJxLulbcXHJiyb2FQLV8UYPrxhLlT0v84PDNX0wEkhDFgBs6+dXfC3eLLSZW59mdn5m4UhIEFGz9PMkLBCsvGBZnfrXEQAWZddO/2VOjEBQwRfKpsry6alZmzkQgjAFNXPvRrkhnS/KUEzYyxVFdOBUAUwlg0JgTAYSva7+4e/EPQmGhgK0QEHfwzqt9trzgsAIZf15lazgAwtXT1g+9vz7sgPLh66dTgJG1AQxQpmrPPvXz97U99+MWPWdP6w6dQ0bmzm9n9ZTnrA1ZQOCBeGgAAEFcAnQEqkACQAD49FolDIiEhF0z+iCADxLYAZZUIP1Xn1qkdo/K72Hap/YP7L+l/7d+2fyq61opvbV/C/Nj/J/Bn/n+yD9E/9H3Bv1C/2H+M/wHtQesL9ufUf+yH/C/y3vO/6X9t/d1/j/UF/qP9u6zn0B/2u9NP9w/g3/rP+8/Z/2k/+v7AHoAapPx5/O/jf+y3rT+PfRf4z+3/uP6rebvri/w/Q3+Vfe/9b+Zn5efMnhb8ptQX8i/lv+g/Lf8t/cZ0avv3/P9Rr2q+qf63+/fux59erR4O/3fuAfqv/sfzQ9a/wvPTPYC/K/+p/wH7rf3b4zf+b/Jf6P9vPbR+hf4b/of434CP5P/SP9L/d/3X/x3///7n3R+wb9hPZN/XRzP6nCT2i0Kdq/7d1O4xpg+T0x5SexCfPfG5QR4lZvYrJOe/kU9yEOSfJ1g2D1LfdPoSoLbhszSUEFcUCWkTdFX2FuhsoocU+e7IC+ez1PCqNg4bli1EtzoGedaQupa3ThYOutscZLtyrcn5PKibCe0Ci3Ldukb848MbJHxyUxu4sjq3xsGkM6N43cRr8L//TxX4O19Jds76MsvaSQR+C9nHM6/GVPPa88lZiuwCwkiJLg7OxbGG9iJvnSJy6mme++HdaAT/9urkUXuttrLkFBkOckv8iYlnfTdXEAHwlfPxNRYtTViT6RLHk4uiUT7z0B+tXjnY66BMnOJb3FDonJFds5uZe2Nfr/g4tsTlFi303ivTF3E1YCHQEjBuHRF2LmE9SQyrnYNpEay4Cid3R3lnC+klOqtgmkiaPnLVtVwvvmKRcf++zPjAh4zsyKwKaXG8GsIlZvrXaWMNiciAjwcCRMgx9GMwQaK/7qpGLM787van3MjY4pEY+nZXmkD9W7cljHSQ5W2939/Xy9C44qhGqpkyjK3/gzYTyxfkPtIAAP7/YBiV8QvDICdf6tHQWOSkE0IqZMURi0wkXG3nXXpPf5sYVMiWHIawXdenWqc9RL6w3IWOjFeGOVAEiGz4WR5Ct/Y7xZZ5stb9+FB5vunENjx6wcajV3fnDkTCVgciW/ucx+qECw59P1kcFbTJyKt+1tAvhMFLhnUS5oyzgC1/VK0YMKiHQqp6QcARjDfa0FnAJ+bjDFiW1Dh8ofmZLJErmJVDcwOkPEXMtvyes2f2F+sbeVOM/cQkL9lBeCoyGK9zts8X9tHXDMNa59rNLJ+0z5IuztuM9B5qloCl2wzD+uC+H71Dx2BY1hnRyk8UUAh7J7VHuXZ0kucRSAWg1HnfL9Owvtb0UpDjZJDYvTWrbzAhN4cWqMbigV/AlMex6HzwyQzk1REZG9NrzrzVX2BphgzKyoVEkiBWDIst6cY5gw0Gzmi8a5dPzulF9JbbtqzufHkQ2Qp2Ca4mSFHDyBftDSfBn/xWyHzHzz2Sb8n/ypkHCB+cmV1ESnj/OnqzNz8S4BW5Cygr5f68nEbqg48P3MX5E1DHzAo8TaWeDv737UUu0fMmU00U9A6YMkAe0EV+GhfrrSObyQQB2qE/3n/d+ouJ3twTBD9KAp7g8L0hLlfAohuxO2RvMunovoRn3SX8jj46/pjqzshwpuw+1U7KKa6U5H8XLI6E9SQBEJL4fBXc65vuSr8KqGevvxcQml85o3y+b7oNqwFPABiCPJqrOVKDpxvXmiNHrVcghUvr4eDsAnUWwHkAQFZNDB3XJlfVOl/1ACGPxog0dwizdl4sFDhro0Z9Xybgp4c3PVKP6aaYPUTl6efToJ/gzQZYiGS7w8ZYBhHfsGsMquUjgDslm6D1ZoW4MJMTxYZ4sF+PuGbYUIquGV4iJeR2wRTUBlh+LjF9EFARp0p9oZsjQR+DenVZNTe0rjCkZ1VaILI1Xd+p3oG/J/6mYhndSObcpwEAFt9EunH8W72QKUNB63GtP6N1PaFKW5LzQxLSxcoMfgJ+74h/eL9BSssNEKXV83dPMXQ1nhJTFhTQ17fnXcyU+6ejygdNreFicTjMfvpHnaJCp8o+hpOA3CobrouA7189NXLUunq5LzNLGAUzWvtcAY61UPOsR2b7fv7VhYjSwpx0HASG6kq7Glb1HsdzIORhGHf0DevmLv3s0DTOgxWx07inywSyKeAxqMq4vGDONsEf0P2XFZYAX5oU6mMrx6kzxkbipq4cnzsKKKe/tc6u3Y6A9rwJewK1XrWIvixkAnXY2O2fEWamZ30ODpxdopxM221rYqf874hxAApkLWGVE2DV4qWxEw8LCaYbMreiQvhGBdDT91Jss/3AfvwGsgCamG5y2a6zHE6Fy8DfduiI4t9sR+ZMw0xrbCRKr7Xmco0Ufrv0u5LVQWxzYWVViIJMQNj+67bqDGfw4lnERpj8f7HED8oVFrcgcpnullrLtkSa85Emvnrqs1GIED/0PsETscpXp4Bzyw5BFm1LPisgVgzEkrOvycANUhOxsWoZ3Li6RTAfQ6dDs8FNmJZ0rdVyn+C5gX5DoxKR/eMFuasD7utBcLjKOBhR/cKOE1XOghgtKWoBgUsvUxet+QOdF93Ijex6Mk3KrhNaXIuLslEgv2X9vQYfBRuGNUuBSltm8zMaKg6VNU2ioB1oXUESnsL8pw4sZgfiNUl7uX5+2HUU3Mwrz7urE59+VcPE/bxS780czcjOneMXSRhPJwTLnjeN9Q7PA7sJ/z0GsR/Xv9lxyo09ezKCPAdydDNt1Y7v3RF18HMF30JXFV2UsyQSWMBlopRgyRDavXe0A+06e8f8MhLpmlU4c1xqC2AhMLakAkzIHr8qmO5a7oe0CYe+OYWDOiHgqz/YBhnfZajIxyGwtIJNYkzCxtRe+wz+BebnK7xGKT4a7+RsevN1rs+ZVd1vaHDqhFL/kaIoe+gStej7CVlBMc80G7wFY3Krw9g7G5GmsTLb3jgWfFWN1R22S7mvuOUJGcYTPk/aTtnnmL+Ynh6bz30fkZ7G2pGOJBpJbRnUODmW4Dv4UNtMpWqNJNysMbBPvR7iN6ufu+HujDkPA3cpDHhuL7sZwS9844NsHi/UtSAOn6Xl2yJM7ENF2ptVz3kfVvJPdnzafBENB8Q2uIJpcB+AGQUbT6iTO95PlCPXqNjOzODe0QsspPfqRmYopCeQ2M6IoWEVINVyyfNx6FNjA86VORPsIEACZISiVw2yVwz2FTK5Bzci+TJJzedzuTYrvAPT//sejSwCHUZ/nnF6zPGdN/g9K/81KzuzqNBJLTHpDHjetJDSTe098Oov37Ur9RQv8RfkhJeE2ZaMGl0Z3kyGaGkBGqwbTAqysg/C1QmytStl7IMzKitaw0Kr+4ScaXIHU5aj8HlFVlhcLpZyTM5zMVTWUhUNOJk06sQD7829uMLzOC0r3II2PJjOxcoxy/+KW/e8spuiiBvV7xO6fJfeielrCBsMmgEP2R5tNJVUGPVvKCvpNTnSHraEtN2zdEj4EX4rp6tnG1Cqlwdngm3HO/K2Vs2Z+krfKD0UMZfMrnSv1X9Vi9N/O9HmnlC5hRynXI7H+dDYRmJFOibqrGm69QbRMeErL77X8pXNH6Lw8miPbXI2riiEYyv+TWVqrJJrweGpIVB35FqgLfftpZAdf9DtrfSHLtLRmhR6mT4CIHnco5OQiElWHa/5cgEG9Xa5pvfjgi6V1WL9kagb6KYW6EkIKZkNFr4glKyXdMrx7TA68PvKMomlCGznJCNjZEuWymSIq1Gu0DYwTVNUDDd4PHwZF7tUG1M9Qpps9+7OXjnE+5YIF5jXuoBQ6oD1zhUazh+TTl4jlCL0V/3h82aXzjdE/3JZtLIUJ9RkpZ/6b02mBRUiH8b73rSuEnP4aLCRRlRg8zGklIlNcTCbcedsQ7eRixRXaw1Jbhcolagu+HcMASkaE27g+UiiWf1oQBl7UCi/rBAQajsEb1avqE+oPzR+qXZmfsXTDVHOMt3psRkoEQXg65mkeS8N4XernvKZqF6CSVrhX0IIkTUyAx6c87xeqPaEKwqFw/tniCUWllFuAd/MVqt81TAhfikp8tuSQHgaeMo0E9zNv+7WfgJlNNvKTkHYzMWHJ4129oNZf7wgLHIf38uO9bAbJofULEay/hLnXPwtAWrbFFmv813xZacbaMHGd8hUSnh+egU2H1cgeYLiXBM3xWuGAF46As/Z210emlCV2Wq44U5CfZJoRGLdK3Jiac4ZQmOossMxRFStYaHtfpEM5dS7P9snXm41lGBJdz5k5wmHpO+sHFu8VHmnavt2s90soGLqMpiLOPtPjzMArHSDRRtMRHZFgMWZNpUmz8AeDpD5qjMZuIFTJpH9Vsw+p+6nQVUdynQCRuh+mEuqyDeOpusryVNpQZuE0y/VCNZGCk0LHOhVT/NjiAquip28bEP2GP/Oc0LVXU68gw2Dmmm26ngs6HCD2+l0jxzaWuxYkhjcHnSxPaEXnNIhy8gu+dINOfuto+kMFQxTWuIE96cv/OnfhAfRbC5M/txbsJi3ps7B7PflqEoWR7qBMn4AbZVEdEL5dQLaC7bnVQu7INALVP40fanfdoIjjmXfJwtg2qmvdG22SwtWJp7lAfn1ltt5B3YJ748Gyd0gCmlxZflB4EWNH2TKT60ltS4LsGtDFze52wKD38e+65y48s/9pt6NZoosBpb8EHejKfHsFqBvxrP5LhD4osIuEv4MBsBEqEAnNFRlk9l0FkyV/sFyXivqnkghbv79GWyXv9CeG5opDmylls7dQZkNv3UV2Bj2m7Mao8ne+P36aC76KQsG6XHkZNMAIbiQ//amD7A8dbrp5xti1gMauWq+CFo6HDgw+JI6+pQ0oPqB2vXnbGp3a/uMgx5be7eImw8LWEQXd0n9eH6A2iqIkgn6AAYM2jcbEmOSPVLuo99FQRZ1VFaDg9S/oKZFmbFo2WmOKDP0qY/ryqZEldBQxfkRkm2BBG44C7w00Oa4eG5pdxD1s1AY0kP+7zDWsiLBBb+qSRCQd2CQfQultVn76SXxuVVB/OkL/i8yW4qxeqCiKPeu/VIV1XpOPKRDijr82OBVgUUWaywXWbrvyO2at7GBYxnWv4Y5ZKuJPvtar6F2vqiaqTcrxsEgU6zRZyTlOU7rj53JQ0fl6aj88qveDDwva+8PzOKsbyHDXfnxoS9v9EgGDhw7c74q0P4bq2jl5LNMXoK6fJaJxqN0RPuw3pf/VNd89UX70AAlbeQSBmmfROixXAfu5CFGtjTkHz0bCf42My3upHCArOxFushhmDnMK8pZNAtgPV4O+WWQED69G4jA85FrVMh9JFVa/arT9PWf317tc/GtngFf7rjV2GcLqLk/TP69jz9it1nvQojEDUYbfascZxJ0KuLDfibRXv4rJm4Nlm+wIG0sVWQFU9Zau5r6M7B05HXMkDy/arNkXOGUc0LVTk+bWWpzN0/CczPJE98L1Hm8X4ltTveoyHQvvRv/UAXh+TOb8tGmmXw2TYCKXuqvtLnZyP/Si9Y4cHQzmtjYmuWUeEAcVIjOH9r65CQ/J9EF3mbarIA70sDgStEmv/WMnIr/iZDAC705hJ64rGej/6yADKIEYBkr5RZjSOgeKePpqCMdWZHOZ33JhVP3T4g+6srX6q2GsnwVZL+RsGnfZkOLljLMru4Ymx/Yo8PHHb4XFgghHm+OO4xks/RufdqBSfLj+6ayiBrqxuGg7BVkpfPHCFKVxPuznV5tw+6/LLuNvRnlZQIenQ0By9SXPNy0+irW1cVK64JsbVoUKcx8czLEi6uRgzs72odNu5tQI9rVU0xTnrKjx5m+e4vTohAHOwKT7l3t/KWS8WLIuNSFN5eHOYN4Erbp6V/ZffL7/MTbFbff72+KL7/A/qsQj31TWS9IH4pzhSH5SwHJe/u//EbWpz3b+148Bn4T+yJO8qFUsq8H/cgZ0zqpCWrR+PvUGC5YxGcGFz3VhylnWzMZc9lOnQj+qdvqavVMn/zfIOu918fBNfQmfkuNleek/exFe2PTCByWLCWDlqWJYuepYP6oB+xtlZzhWAWiC/mQQz5xJY/9hnV/+j9KHDDSyYviWl1SmSvjRshvFerYXn/zjVQorD6mxFrLy2Oeh/ZZ9XXHS0sCPUF1a5Z7zOWdg7zfzxWixcqTRqUx+gAGCEF1SVgSK3ub8GIvhfePxg4lTxT0EFjBmLPACKmFEsr2prH83DPXPOCBGtJ8Oz5xy2J4vCOAXgx1gObLLVyl+WZb5ywTnGLzXdA+htwa3nBRwUvPopQLb88huFn1oRXtWp41e6LMXFJnbUDxs1VqNHc7MeYIZrwvPBVs+Z2QSv3yDDDxqmrEyGcNs+cMCc/cQ3AtrPtf9AfozE1UhVFyiEhpI9GUPzS41LRv7+14EDJ5ykbF1ipqy7EcoxDXh2EhOUjE164YuHQZIpYefGgDh4BZYjwRfOrqfoSrmnncBwJ6yUk28H78k2l0H/yq7lhGQhIWzCrKz0nd2sBhXt3qupk80mzsmieMytyCHRFxUnpQgtiJk7GinZV5oFU/CQnh/Bh+b5gJPKPYzF/qJrqR4X77jRQOfOq/U8VFzFltnfCF9qDUgfkNPF0cdS6j126vchCGmXuo9KZ3dkFmT77VlqY433scqEUF8WLt6x790mMTwkZAbKFJqcwEJiFePh28Nz6MpHuOeOvs6UnxlJ9LY4bAjWMpwEslPVqKvaJDOntgu5u3bj5IxDN68cN2KYzRKKvymQhx0yQsUvfZSKk24nVmyItoNDf6wdM2Wpi4ypHEqasSr79LwVfleaagStO0K9vpbqP0gYS8ifQfib159M926r7EjbSZU2dRWTfqzN0NZMlxXzqUVITQHkaeX7cqAtrqCBZD3xbkPsLkME1DJNUExZRly9A7kHr/2IBuP045lwdAxOzRwnCKggVQn3yISi90b28OqOzkWB8qUCab85hApJsaOdkN82tCNyqAY6PCS7YVoIGFCs87Bnt+oUyONud3+YhafpY7J7UvdAbNi3lLkamacXiWkZ/otv03OFoQ7eigksrOlbtcKS1B5IGRLKQ4h++c6XC43qqxnbF38au8KW8PZ1TnulKY7agShd4e2U77zy07IYrak4LmNzk+/f1NtugGtN0Hjd9BK/VVgLSFX7kxeopbkyIiJREyIY12UTgVjxZB/murasJeMUGoYfCbVdARQMnnjcFSmSFG7Vv9PUUDf2BUgjIDzJMmZ+6tUgGT/YTDzUgwbs75MNxhzAmZPNq7mAPORn9rDObRdvjIJ6sv6Wh3+SiEjeCLBbrW9G96Gh9N4n6FZOG0NFuyl9NcFz6sRAbPAjJigsJecrOKrcizWpeZf4pP2K67Tk7XJIe/6vmAcpfp85xFN+VNJNBHiZ8S1WkptCEDQIF/3T9cWaDBgtfSysCx+Q59xu42D9ioQMquK2jQc5jdg4fUyFC84DSvJ31jBnD87wC8H7L70gppB1AS3fTJYwq0wZdb7jXg6DQuEvNNLXM3v6wVgKzeTOdMvUSvwo4krYZB+VXtVWFx9yXHyHhLVgDj91ZEpvG9x3JVrNMFvM+zaX7t30FlfeLg1jWQ8QsuRkBjUazb8r3SoitnQQMRb7bdmQdUZrmtBIsN0xvPdZtEm+wZRC8y4RmKAWQTkfIHBjPaqlbj88W/IodP2l5zaMloUTbqZO6F2bc3jJyvbl0SYWdxLo9PGualVo352GsYdY764C4b8tNMJ+4woO2C6zMMxJpFXI2v9sTjCPYq63E7DjFK0JPu7TPoUA+LCXbrgbbWMQnlNASsxamKdTpy7bQw6eaV3P758feVRIaSraKHc2Q+EiowXZdXGKhn8aZ40xVM8rF18uvT6pK9y37zq0c8n01x0NSxq5q/lDNkruJf5uHPCXpfOfhojEN1U9M5eRVzq/tLhiaiW8x0pHdyXaZlu5OdMsE4IKvErvWUSj3lxo5WWHVB3VABrCPAVUkcbyRxqlydmYhHlWuOHLQoeVXJnK9v6uUk8pnssQ5kSyFESkrq2wLz0zoh//Mb+Ow8C1XuK339c7mtRchbtK6DMouuD7HXnkfneWj5gZD2F/0zs5wjDraRersTNZZLVNdoVYASIBqK20hgbFLZpypNyeQ7rF/cwUVBh8wz0mE1gkvAF3BBUcr2MospH+kxVfPj66LL9shCjWY8nG1E/oE8sFlnTZStj+f6xcTmnlGJmgDyqWpMcKwpDxwvNDHbI+4sK3umpz6GU4MKDrvQNsIG95sAlCHwWGxQUSOXRh3ZeY8PhC9bA/G/HYKlXxxOM3wcihkcsOY5yZGlBI3iaxi09TeN5Gx3OGZb2O57d5QCflDnFiC3+2tBjjyycPFfH1xJ2+isAsw2cihqtKPBiPPmycIIBXQj9mer79fYPh0jV/afL3KLPpK01LBDunS6SWdetXnSkSVcL2rwFhu6k+Uf+Smzp4cWb4M4sRR3MAyxgLTUXor7TAsZjOiMbaxoLcYLbYI3kY/Zj6XwOsFSP63+9fVpJM0rSAzLVDmfsZQN3Cate5KgL/kRouaheboAFndzNa7DE9IpTXhB5OzWZgJhncehmH8Bfrt7cDrCb+5nKaIxzs2Ftn7TtqO3UyG00cctYY6Uz6F+uaNeiBTMAZ6yZ+aVK1E/KRNVMRSn/UNlzOv7vnY76AoOz2CWZzbcmjDhs/cNA19ah3Wkt/O9Un4LRtYDDtx+P5XaX96wNvCAJ133nWdyeEkRhse8WOM7zW0bW1/aczQ2pivFKIxf5IVuDPgr/cqP6aMWr/uvf1HPqmfaNqNH82GwVCalIMe2USkmO5YV55JHzZ4mXkd6nLjgmuinaQDVQaQQng+tT4hxreg1crNUVbuKTTu+QCjpOvPmCeHfRiSqDRd2tH0z9YoljpicL0T33XuEp7Z+9R9iLPjrMbrmEMCZifwnuvgM6vDfkzk3hZtdJ9joahsS+Dvp+VNHHOFFniAalx8vD9pHGA7o7knIO27ednbXUFqLpmsoCYlYs+vzgNaVveBKiSykrcHkQMPGI0+D+m8oeu2ae3CcAAAAAAAA">';
  function tip(html) {
    var o = d.getElementById("ess-tip"); if (o) o.remove();
    var t = d.createElement("div"); t.id = "ess-tip"; t.innerHTML = html + '<button type="button">Faham</button>';
    t.querySelector("button").onclick = function () { t.remove(); }; d.body.appendChild(t);
  }
  var KP = "ess-pendek:" + fullWa, pendek = "";
  try { pendek = localStorage.getItem(KP) || ""; } catch (e) {}
  function ambilPendek() {
    if (pendek || !id) return;
    var alias = "eastelsuccesssystem-" + id.replace(/[^A-Za-z0-9]/g, "") + "wa";
    fetch(PENDEK + "?action=pendek&url=" + encodeURIComponent(fullWa) + "&alias=" + encodeURIComponent(alias))
      .then(function (r) { return r.json(); })
      .then(function (p) { if (p && p.ok && p.link) { pendek = p.link; try { localStorage.setItem(KP, pendek); } catch (e) {} } })
      .catch(function () {});
  }
  function kongsi() {
    var msg = "Salam! 😊 Nak jimat bil telefon atau cari side income dari telefon? Tengok page ni, semua info Eastel ada, siap ada robot boleh tanya 24 jam:\n" + (pendek || fullWa);
    location.href = "https://wa.me/?text=" + encodeURIComponent(msg);
  }
  function draw() {
    if (d.getElementById("ess-act") || d.getElementById("ess-lock")) return;
    var s = d.createElement("style"); s.textContent = css; d.head.appendChild(s);
    var box = d.createElement("div"); box.id = "ess-act";
    box.innerHTML = '<button type="button" id="ess-fab" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button><button type="button" id="ess-pasang" aria-label="Pasang App">' + DL + '<span>Pasang App</span></button>' +
      '<button type="button" id="ess-kongsi" aria-label="Kongsi ke WhatsApp">' + WA + '<span>Kongsi</span></button>';
    d.body.appendChild(box);
    var pb = d.getElementById("ess-pasang");
    if (!standalone) pb.style.display = "flex";
    pb.onclick = function () {
      if (ask) { ask.prompt(); ask.userChoice.then(function () { ask = null; pb.style.display = "none"; }); }
      else if (ios) tip("Untuk pasang app di iPhone: tekan butang <b>Share</b> (kotak anak panah) di bawah Safari, kemudian pilih <b>Add to Home Screen</b>.");
      else if (/FBAN|FBAV|Instagram|; wv\)|WhatsApp|Line\//i.test(navigator.userAgent)) tip("Page ni dibuka dalam browser WhatsApp/Facebook. Tekan <b>⋮</b> di atas kanan, pilih <b>Buka di Chrome</b>, kemudian tekan <b>Pasang App</b> sekali lagi.");
      else tip("Tekan <b>⋮</b> di atas kanan Chrome, kemudian pilih <b>Add to Home screen</b> atau <b>Install app</b>, lepas tu tekan <b>Install</b>.");
    };
    d.getElementById("ess-kongsi").onclick = kongsi;
    setTimeout(ambilPendek, 2500);
    var fab = d.getElementById("ess-fab"), seret = null, gerak = false;
    function letak(x, y) {
      var W = window.innerWidth, H = window.innerHeight;
      x = Math.max(6, Math.min(W - 56, x)); y = Math.max(6, Math.min(H - 56, y));
      box.style.left = x + "px"; box.style.top = "auto"; box.style.bottom = (H - y - 50) + "px";
      box.style.alignItems = x > W / 2 ? "flex-end" : "flex-start";
      if (x > W / 2) { box.style.left = "auto"; box.style.right = (W - x - 50) + "px"; } else box.style.right = "auto";
      return [x, y];
    }
    try { var sv = JSON.parse(localStorage.getItem("ess-fab-pos") || "null"); if (sv) letak(sv[0] * window.innerWidth, sv[1] * window.innerHeight); } catch (e) {}
    fab.style.touchAction = "none";
    fab.addEventListener("pointerdown", function (e) { var r = fab.getBoundingClientRect(); seret = { dx: e.clientX - r.left, dy: e.clientY - r.top, sx: e.clientX, sy: e.clientY }; gerak = false; try { fab.setPointerCapture(e.pointerId); } catch (x) {} });
    fab.addEventListener("pointermove", function (e) {
      if (!seret) return;
      if (!gerak && Math.abs(e.clientX - seret.sx) + Math.abs(e.clientY - seret.sy) < 8) return;
      gerak = true; box.classList.remove("buka"); box.classList.add("seret");
      var p = letak(e.clientX - seret.dx, e.clientY - seret.dy); seret.p = p;
    });
    function lepas(e) {
      if (!seret) return;
      if (gerak && seret.p) { try { localStorage.setItem("ess-fab-pos", JSON.stringify([seret.p[0] / window.innerWidth, seret.p[1] / window.innerHeight])); } catch (x) {} }
      box.classList.remove("seret"); seret = null;
    }
    fab.addEventListener("pointerup", lepas); fab.addEventListener("pointercancel", lepas);
    fab.onclick = function (e) { e.stopPropagation(); if (gerak) { gerak = false; return; } box.classList.toggle("buka"); };
    box.addEventListener("click", function (e) { var t = e.target.closest ? e.target.closest("button") : null; if (t && t.id !== "ess-fab") setTimeout(function () { box.classList.remove("buka"); }, 150); });
    d.addEventListener("click", function (e) { if (!box.contains(e.target)) box.classList.remove("buka"); });
    var last = window.scrollY;
    window.addEventListener("scroll", function () { var y = window.scrollY; if (Math.abs(y - last) > 60) { box.classList.remove("buka"); last = y; } }, { passive: true });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(draw, 400); }); else setTimeout(draw, 400);
})();
/* ESS: popup notifikasi (jujur, tiada nama pembeli palsu) untuk tarik pelawat order, join, kongsi & tanya robot */
(function () {
  if (window.__essPop) return; window.__essPop = true;
  var d = document, P = new URLSearchParams(location.search);
  var q = location.search || "", n = (P.get("n") || "").trim();
  var page = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  var K = "ess-pop-off", KC = "ess-pop-i";
  try { if (sessionStorage.getItem(K)) return; } catch (e) {}
  var L = [
    { k: "kedai", i: "📦", t: "Simkad Eastel RM10 je, pos terus ke rumah.", s: "Order hari ni, lagi cepat sampai, lagi cepat jimat.", b: "Order Sekarang", go: "kedai.html" + q },
    { k: "robot", i: "🤖", t: "Robot ESS online sekarang!", s: "Ada soalan pasal simkad atau bisnes? Tanya je, dijawab 24 jam.", b: "Tanya Robot", go: "robot" },
    { k: "strategi", i: "💼", t: "Modal mula bisnes Eastel cuma RM53.", s: "Tengok kiraan pendapatan bulan demi bulan.", b: "Lihat Kiraan", go: "strategi.html" + q },
    { k: "kongsi", i: "📤", t: "Ada kawan bil telefon mahal?", s: "Kongsi page ni ke WhatsApp dia, tolong dia jimat.", b: "Kongsi", go: "kongsi" },
    { k: "index", i: "⚡", t: "200GB + panggilan tanpa had, RM35 sebulan.", s: "Prabayar 5G, tiada kontrak, data tak habis dibawa ke bulan depan.", b: "Lihat Pelan", go: "index.html" + q },
    { k: "peluang", i: "🚀", t: n ? "Nak buat side income macam " + n + "?" : "Nak buat side income dari telefon?", s: "Join hari ni, dibimbing step by step sampai jadi.", b: "Saya Nak Join", go: "peluang.html" + q }
  ].filter(function (x) { return x.k !== page; });
  var css =
    "#ess-pop{position:fixed;left:12px;right:12px;top:calc(var(--ess-tabs-h,118px) + 10px);z-index:2147482995;max-width:420px;margin:0 auto;display:flex;gap:12px;align-items:center;background:#fff;color:#1b0430;border-radius:18px;padding:12px 12px 12px 14px;box-shadow:0 14px 40px rgba(20,0,40,.45);border-left:5px solid #f2b632;font-family:Poppins,Inter,Arial,sans-serif;transform:translateY(-140%);opacity:0;visibility:hidden;pointer-events:none;transition:transform .45s cubic-bezier(.2,.9,.3,1.2),opacity .3s,visibility 0s .45s}" +
    "#ess-pop.on{transform:none;opacity:1;visibility:visible;pointer-events:auto;transition:transform .45s cubic-bezier(.2,.9,.3,1.2),opacity .3s,visibility 0s}" +
    "#ess-pop .pi{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:24px;background:linear-gradient(135deg,#efe6ff,#fff4d6);animation:essPulse 1.4s ease-in-out infinite}" +
    "@keyframes essPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}" +
    "#ess-pop .pt{flex:1;min-width:0}#ess-pop .pt b{display:block;font-size:14px;line-height:1.3}#ess-pop .pt small{display:block;font-size:12px;line-height:1.35;color:#5b4a70;margin-top:2px}" +
    "#ess-pop .pb{flex:none;border:0;border-radius:999px;padding:9px 12px;background:#6a1fb8;color:#fff;font:700 12px Poppins,Inter,Arial,sans-serif;cursor:pointer;white-space:nowrap}" +
    "#ess-pop .px{position:absolute;top:-8px;right:-6px;width:24px;height:24px;border-radius:50%;border:0;background:#1b0430;color:#fff;font-size:14px;line-height:24px;cursor:pointer}" +
    "#ess-pop .live{display:inline-block;width:7px;height:7px;border-radius:50%;background:#25D366;margin-right:5px;vertical-align:middle;animation:essPulse 1s infinite}";
  var box, timer, shown = 0, MAX = 6, idx = 0;
  try { idx = parseInt(localStorage.getItem(KC) || "0", 10) % L.length; } catch (e) {}
  function act(x) {
    hide();
    if (x.go === "robot") { if (window.essBukaRobot) window.essBukaRobot(); return; }
    if (x.go === "kongsi") { var k = d.getElementById("ess-kongsi"); if (k) k.click(); return; }
    location.href = x.go;
  }
  function hide() { if (box) box.classList.remove("on"); }
  function show() {
    if (d.hidden || d.getElementById("ess-lock")) return next(15000);
    var bot = d.getElementById("ess-bot"); if (bot && bot.classList.contains("open")) return next(20000);
    var x = L[idx % L.length]; idx++; try { localStorage.setItem(KC, String(idx)); } catch (e) {}
    box.querySelector(".pi").textContent = x.i;
    box.querySelector(".pt").innerHTML = "<b>" + (x.go === "robot" ? '<span class="live"></span>' : "") + x.t + "</b><small>" + x.s + "</small>";
    var pb = box.querySelector(".pb"); pb.textContent = x.b; pb.onclick = function () { act(x); };
    box.classList.add("on"); shown++;
    setTimeout(hide, 7000);
    if (shown < MAX) next(22000);
  }
  function next(ms) { clearTimeout(timer); timer = setTimeout(show, ms); }
  function init() {
    if (!L.length || d.getElementById("ess-pop")) return;
    var s = d.createElement("style"); s.textContent = css; d.head.appendChild(s);
    box = d.createElement("div"); box.id = "ess-pop"; box.setAttribute("role", "status");
    box.innerHTML = '<div class="pi"></div><div class="pt"></div><button type="button" class="pb"></button><button type="button" class="px" aria-label="Tutup">×</button>';
    d.body.appendChild(box);
    box.querySelector(".px").onclick = function () { hide(); clearTimeout(timer); try { sessionStorage.setItem(K, "1"); } catch (e) {} };
    next(9000);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init); else init();
})();
/* ESS: Robot 3D terapung + sinaran ungu berdenyut + reaksi emosi (tambahan, kod robot lama kekal) */
(function () {
  var IMG = "data:image/webp;base64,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";
  var C = "#8ff3ff", P = "#ff6fd0";
  function eyeO(x) { return '<ellipse cx="' + x + '" cy="370" rx="34" ry="46" fill="' + C + '"/>'; }
  function arcUp(x) { return '<path d="M' + (x - 70) + ' 395 Q' + x + ' 315 ' + (x + 70) + ' 395" stroke="' + C + '" stroke-width="26" fill="none" stroke-linecap="round"/>'; }
  function heart(x) { return '<path transform="translate(' + x + ' 372) scale(4.2)" d="M0 10C-4-1-16-3-16 6c0 7 10 12 16 17C6 18 16 13 16 6c0-9-12-7-16 4z" fill="' + P + '"/>'; }
  function star(x) { return '<path transform="translate(' + x + ' 372) scale(5)" d="M0-12L3.5-4 12-3.6 5.5 2 7.5 10.5 0 6 -7.5 10.5 -5.5 2 -12-3.6 -3.5-4z" fill="#ffd34d"/>'; }
  var SMILE = '<path d="M545 425 Q605 478 665 425" stroke="' + C + '" stroke-width="24" fill="none" stroke-linecap="round"/>';
  var BIG = '<path d="M535 418 Q605 500 675 418 Z" fill="' + C + '"/>';
  var CHEEK = '<g class="ck" fill="' + P + '" opacity=".75"><rect x="395" y="440" width="12" height="30" rx="6" transform="rotate(25 401 455)"/><rect x="420" y="440" width="12" height="30" rx="6" transform="rotate(25 426 455)"/><rect x="760" y="440" width="12" height="30" rx="6" transform="rotate(25 766 455)"/><rect x="785" y="440" width="12" height="30" rx="6" transform="rotate(25 791 455)"/></g>';
  var F = {
    biasa: '<g class="bk">' + eyeO(475) + eyeO(725) + '</g>' + SMILE + CHEEK,
    gembira: arcUp(475) + arcUp(725) + BIG + CHEEK,
    kenyit: '<g class="bk">' + eyeO(475) + '</g>' + arcUp(725) + SMILE + CHEEK,
    sayang: '<g class="pl">' + heart(475) + heart(725) + '</g>' + BIG + CHEEK,
    terkejut: '<circle cx="475" cy="368" r="44" stroke="' + C + '" stroke-width="22" fill="none"/><circle cx="725" cy="368" r="44" stroke="' + C + '" stroke-width="22" fill="none"/><ellipse cx="605" cy="448" rx="22" ry="28" fill="' + C + '"/>' + CHEEK,
    sedih: '<path d="M420 318 L520 300" stroke="' + C + '" stroke-width="16" stroke-linecap="round"/><path d="M680 300 L780 318" stroke="' + C + '" stroke-width="16" stroke-linecap="round"/><ellipse cx="475" cy="378" rx="28" ry="34" fill="' + C + '"/><ellipse cx="725" cy="378" rx="28" ry="34" fill="' + C + '"/><path d="M555 465 Q605 420 655 465" stroke="' + C + '" stroke-width="22" fill="none" stroke-linecap="round"/><path class="tr" d="M470 420 q-14 26 0 34 q14 -8 0 -34z" fill="#5ec8ff"/>',
    fikir: '<g class="bk"><ellipse cx="490" cy="350" rx="30" ry="40" fill="' + C + '"/><ellipse cx="740" cy="350" rx="30" ry="40" fill="' + C + '"/></g><path d="M575 440 L645 432" stroke="' + C + '" stroke-width="22" stroke-linecap="round"/><g class="dt" fill="' + C + '"><circle cx="700" cy="285" r="10"/><circle cx="735" cy="278" r="10"/><circle cx="770" cy="271" r="10"/></g>',
    bintang: '<g class="pl">' + star(475) + star(725) + '</g>' + BIG + CHEEK
  };
  var css =
    "#ess-bot .rb{width:96px!important;height:96px!important;padding:0!important;filter:none!important;animation:essR3float 3.4s ease-in-out infinite!important}" +
    "#ess-bot.drag .rb{animation:none!important}" +
    "#ess-bot .rb::before,#ess-bot .rb::after{inset:8px!important;border:2px solid rgba(190,120,255,.85)!important;box-shadow:0 0 14px rgba(170,90,255,.8)!important;animation:essR3ring 2.4s ease-out infinite!important}" +
    "#ess-bot .rb::after{animation-delay:1.2s!important}" +
    "#ess-bot .r3{position:absolute;inset:0;pointer-events:none}" +
    "#ess-bot .r3 .au{position:absolute;inset:10%;border-radius:50%;background:radial-gradient(circle,rgba(190,110,255,.75) 0%,rgba(140,60,255,.35) 45%,rgba(120,40,255,0) 72%);animation:essR3aura 2s ease-in-out infinite}" +
    "#ess-bot .r3 .bd{position:absolute;inset:0;animation:essR3glow 2s ease-in-out infinite}" +
    "#ess-bot .r3 img,#ess-bot .r3 svg{position:absolute;inset:0;width:100%!important;height:100%!important;-webkit-user-drag:none;user-select:none}" +
    "#ess-bot .r3 svg{filter:drop-shadow(0 0 3px " + C + ")}" +
    "#ess-bot .r3 .bk{animation:essR3blink 4.2s infinite;transform-origin:center;transform-box:fill-box}" +
    "#ess-bot .r3 .pl{animation:essR3pulse .7s ease-in-out infinite;transform-origin:center;transform-box:fill-box}" +
    "#ess-bot .r3 .tr{animation:essR3tear 1.4s ease-in infinite}" +
    "#ess-bot .r3 .dt circle{animation:essDot 1s infinite}#ess-bot .r3 .dt circle:nth-child(2){animation-delay:.15s}#ess-bot .r3 .dt circle:nth-child(3){animation-delay:.3s}" +
    "#ess-bot .r3.lompat .bd{animation:essR3jump .6s ease-out,essR3glow 2s ease-in-out infinite}" +
    "#ess-bot .r3.goyang .bd{animation:essR3shake .5s ease-in-out 2,essR3glow 2s ease-in-out infinite}" +
    "#ess-bot .r3.senget .bd{animation:essR3tilt 1.2s ease-in-out,essR3glow 2s ease-in-out infinite}" +
    "#ess-bot .r3.pusing .bd{animation:essR3spin .8s ease-in-out,essR3glow 2s ease-in-out infinite}" +
    "#ess-bot .tz{right:104px!important;bottom:34px!important}#ess-bot.kiri .tz{left:104px!important}" +
    "#ess-bot .bx{bottom:132px!important}" +
    "#ess-bot .hd .av{width:38px!important;height:38px!important;position:relative;border-radius:50%;background:#2a1160;box-shadow:0 0 10px rgba(190,110,255,.9)}" +
    "#ess-bot .hd .av .r3 .au{display:none}" +
    "@keyframes essR3float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}" +
    "@keyframes essR3ring{0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.35);opacity:0}}" +
    "@keyframes essR3aura{0%,100%{transform:scale(.85);opacity:.55}50%{transform:scale(1.15);opacity:1}}" +
    "@keyframes essR3glow{0%,100%{filter:drop-shadow(0 0 4px rgba(180,100,255,.7))}50%{filter:drop-shadow(0 0 14px rgba(200,120,255,1)) drop-shadow(0 0 26px rgba(150,70,255,.8))}}" +
    "@keyframes essR3blink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}" +
    "@keyframes essR3pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}" +
    "@keyframes essR3tear{0%{transform:translateY(0);opacity:1}100%{transform:translateY(60px);opacity:0}}" +
    "@keyframes essR3jump{0%{transform:translateY(0) scale(1)}30%{transform:translateY(-22px) scale(1.06)}60%{transform:translateY(0) scale(.96,1.04)}100%{transform:none}}" +
    "@keyframes essR3shake{0%,100%{transform:rotate(0)}25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}" +
    "@keyframes essR3tilt{0%,100%{transform:rotate(0)}30%,70%{transform:rotate(-10deg) scale(1.05)}}" +
    "@keyframes essR3spin{0%{transform:rotate(0) scale(1)}50%{transform:rotate(180deg) scale(1.1)}100%{transform:rotate(360deg) scale(1)}}" +
    "@media (prefers-reduced-motion:reduce){#ess-bot .r3 *{animation:none!important}}";

  function bina(cls) {
    return '<span class="r3 ' + (cls || "") + '"><span class="au"></span><span class="bd"><img src="' + IMG + '" alt="" draggable="false"><svg viewBox="0 0 1120 1120" aria-hidden="true"><g transform="rotate(-7 600 380)"></g></svg></span></span>';
  }
  function pasang() {
    var el = document.getElementById("ess-bot"); if (!el) return false;
    if (el.getAttribute("data-r3")) return true; el.setAttribute("data-r3", "1");
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
    var rb = el.querySelector(".rb"), av = el.querySelector(".hd .av"), ms = el.querySelector(".ms"), tz = el.querySelector(".tz");
    if (rb) rb.innerHTML = bina();
    if (av) av.innerHTML = bina();
    var muka = el.querySelectorAll(".r3 g"), r3 = rb && rb.querySelector(".r3");
    var kini = "", balik, kunci = 0;
    function emo(e, lama, gerak, kuat) {
      var now = Date.now();
      if (!kuat && now < kunci) return;
      if (kuat) kunci = now + (lama || 2000);
      if (e !== kini) { kini = e; for (var i = 0; i < muka.length; i++) muka[i].innerHTML = F[e] || F.biasa; }
      if (gerak && r3) { r3.classList.remove("lompat", "goyang", "senget", "pusing"); void r3.offsetWidth; r3.classList.add(gerak); setTimeout(function () { r3.classList.remove(gerak); }, 1300); }
      clearTimeout(balik);
      if (lama) balik = setTimeout(function () { kunci = 0; emo("biasa"); }, lama);
    }
    window.essEmosi = emo;
    emo("biasa");
    /* sentuh: terkejut kejap, lepas tu gembira */
    if (rb) {
      var t0 = 0;
      rb.addEventListener("pointerdown", function () { t0 = Date.now(); emo("terkejut", 700); setTimeout(function () { if (kini === "terkejut") emo("gembira", 1500); }, 650); });
    }
    /* buka / tutup chat */
    new MutationObserver(function () {
      var o = el.classList.contains("open");
      if (o && !el._r3o) emo("gembira", 2000, "lompat", 1);
      if (!o && el._r3o) emo("kenyit", 1500, "senget", 1);
      el._r3o = o;
    }).observe(el, { attributes: true, attributeFilter: ["class"] });
    /* tooltip muncul: kenyit mata */
    if (tz) new MutationObserver(function () { if (tz.classList.contains("on")) emo("kenyit", 1600, "senget"); }).observe(tz, { attributes: true, attributeFilter: ["class"] });
    /* baca perbualan: emosi ikut mesej */
    var PUJI = /pandai|bijak|terbaik|mantap|power|hebat|comel|cun|best|terima kasih|thanks|tq\b/i,
        MARAH = /bodoh|bengong|tak guna|bangang|lembap|menyampah|geram/i;
    if (ms) new MutationObserver(function (list) {
      list.forEach(function (m) {
        [].forEach.call(m.addedNodes, function (n) {
          if (!n.classList) return;
          var t = n.textContent || "";
          if (n.classList.contains("ty")) return emo("fikir");
          if (n.classList.contains("u")) {
            if (MARAH.test(t)) emo("sedih", 3500, "goyang", 1);
            else if (PUJI.test(t)) emo("sayang", 3000, "senget", 1);
            else emo("terkejut", 600);
            return;
          }
          if (n.classList.contains("b")) {
            if (/Maaf sangat|Alamak/.test(t)) emo("sedih", 3000, "goyang", 1);
            else if (/Aww/.test(t)) emo("sayang", 3000, "senget", 1);
            else if (/^(Siap|Mantap|Bagus)[ ,!]|🎉|🚀|🔥/.test(t)) emo("bintang", 2800, "pusing", 1);
            else if (/Waalaikum|Selamat (pagi|petang|malam|tengah)|Hai!/.test(t)) emo("kenyit", 2200, "lompat", 1);
            else emo("gembira", 1800);
          }
        });
      });
    }).observe(ms, { childList: true });
    /* masa rehat: sesekali senyum / kenyit */
    setInterval(function () {
      if (document.hidden || el.classList.contains("open") || kini !== "biasa") return;
      var r = Math.random();
      if (r < .35) emo("gembira", 1600); else if (r < .55) emo("kenyit", 1200, "senget"); else if (r < .62) emo("sayang", 1500, "lompat");
    }, 6500);
    return true;
  }
  var cuba = 0, iv = setInterval(function () { if (pasang() || ++cuba > 60) clearInterval(iv); }, 250);
})();
/* ESS: Notifikasi untuk pemilik page (OneSignal). Prospect tak nampak apa-apa; hanya pemilik (dengan kod akses, dalam app) boleh hidupkan. */
(function () {
  if (window.__essNotif) return; window.__essNotif = true;
  var APP_ID = "afb07b5e-1c3f-456b-b649-abc32fa07915";
  var API = "https://script.google.com/macros/s/AKfycbzM7OoSEggXuazWn6m6PX0Y08fn2da41Ei5oL6PICgMHadF7KMv28M80tYZuxVroIXH/exec";
  var d = document, P = new URLSearchParams(location.search);
  var W = (P.get("w") || "601176069766").replace(/\D/g, "");
  if (W.charAt(0) === "0") W = "6" + W;
  if (!/^601\d{8,9}$/.test(W)) return;
  var K_OWN = "ess-notif-owner";
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
  var owner = ls(K_OWN) === W; /* peranti ini milik pemilik page ini */

  /* ---------- 1. Pemilik: hidupkan notifikasi ---------- */
  function loadOS(cb) {
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    if (!d.getElementById("ess-os")) {
      var s = d.createElement("script"); s.id = "ess-os"; s.defer = true;
      s.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"; d.head.appendChild(s);
      OneSignalDeferred.push(function (OS) {
        return OS.init({ appId: APP_ID, serviceWorkerPath: "ejen/sw.js", serviceWorkerParam: { scope: "/ejen/" }, notifyButton: { enable: false }, autoResubscribe: true });
      });
    }
    OneSignalDeferred.push(cb);
  }
  if (owner) loadOS(function (OS) { return OS.login("w" + W); });

  function toast(t) {
    var x = d.createElement("div");
    x.style.cssText = "position:fixed;left:12px;right:12px;bottom:20px;z-index:2147483002;background:#fff;color:#1b0430;border-radius:14px;padding:14px 16px;font:600 14px/1.5 Poppins,Inter,Arial,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5)";
    x.textContent = t; d.body.appendChild(x); setTimeout(function () { x.remove(); }, 5000);
  }
  function hidupkan(btn) {
    var kod = window.prompt("Untuk pemilik page sahaja.\nMasukkan kod akses:");
    if (!kod) return;
    btn.disabled = true;
    fetch(API + "?action=kod&kod=" + encodeURIComponent(kod.trim())).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) { btn.disabled = false; toast("Kod akses salah. Tanya upline anda."); return; }
      loadOS(function (OS) {
        return OS.login("w" + W).then(function () { return OS.Notifications.requestPermission(); }).then(function () {
          if (OS.Notifications.permission) {
            ls(K_OWN, W); owner = true; btn.remove();
            toast("🔔 Siap! Notifikasi prospect akan masuk ke phone ini.");
          } else { btn.disabled = false; toast("Notifikasi disekat. Benarkan di Settings → Apps → Chrome → Notifications."); }
        });
      });
    }).catch(function () { btn.disabled = false; toast("Tiada internet. Cuba lagi."); });
  }
  function butang() {
    if (owner || !standalone || !("Notification" in window) || d.getElementById("ess-loceng")) return;
    var b = d.createElement("button"); b.id = "ess-loceng"; b.type = "button";
    if (!d.getElementById("ess-loceng-css")) { var st = d.createElement("style"); st.id = "ess-loceng-css"; st.textContent = "#ess-loceng{background:linear-gradient(90deg,#4a148c,#7b2ff7) !important;color:#fff !important;border:2px solid #f5c542 !important;padding:4px 16px 4px 4px !important}#ess-loceng img{width:40px;height:40px;flex:none;border-radius:50%;display:block}#ess-act.kecil #ess-loceng{background:none !important;border:0 !important;padding:0 !important;box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 14px rgba(245,197,66,.45)}#ess-act.kecil #ess-loceng img{width:54px;height:54px}"; d.head.appendChild(st); }
    b.innerHTML = '<img alt="" src="data:image/webp;base64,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"><span>Notifikasi</span>';
    b.style.cssText = "";
    b.onclick = function () { hidupkan(b); };
    var act = d.getElementById("ess-act");
    if (act) act.appendChild(b);
    else { b.style.cssText += "position:fixed;left:14px;bottom:150px;z-index:2147482990;display:flex;align-items:center;gap:8px;border-radius:999px;font:700 14px Poppins,Inter,Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.45)"; d.body.appendChild(b); }
  }

  /* ---------- 2. Prospect: hantar isyarat (sekali satu sesi) ---------- */
  var path = location.pathname.toLowerCase();
  var PG = /kedai\.html$/.test(path) ? "kedai" : /peluang\.html$/.test(path) ? "peluang" : /strategi\.html$/.test(path) ? "strategi" : /panduan\.html$/.test(path) ? "panduan" : "pelan";
  var C = ss("ess-c") || (Math.random().toString(36).slice(2, 10)); ss("ess-c", C);
  var uji = P.get("uji") === "1";
  function isyarat(ev) {
    if ((owner && !uji) || ss("ess-ev-" + ev)) return;
    ss("ess-ev-" + ev, "1");
    var u = API + "?action=notify&w=" + W + "&ev=" + ev + "&pg=" + PG + "&v=" + C; /* jangan guna &c=: "c" ialah parameter simpanan Google, balas 400 */
    /* GET sahaja: POST ke Apps Script ditolak (400), GET terus ke doGet -> notify */
    try { fetch(u, { mode: "no-cors", keepalive: true, cache: "no-store" }); } catch (e) { try { new Image().src = u; } catch (e2) {} }
  }
  function jenis(url) {
    var s = String(url || ""); if (!/wa\.me|whatsapp/i.test(s)) return null;
    var t = ""; try { t = decodeURIComponent((s.split(/[?&]text=/)[1] || "").replace(/\+/g, " ")); } catch (e) {}
    if (/join|bisnes|business|daftar|ejen/i.test(t)) return "join";
    if (/order|simkad|beli/i.test(t)) return "order";
    return "wa";
  }
  d.addEventListener("click", function (e) {
    var el = e.target && e.target.closest ? e.target.closest("a,button") : null; if (!el) return;
    if (el.id === "send" && PG === "kedai") { isyarat("order"); return; }
    var j = jenis(el.getAttribute("href")); if (j) isyarat(j);
  }, true);
  var wo = window.open;
  window.open = function (u) { var j = jenis(u); if (j) isyarat(j); return wo.apply(window, arguments); };
  try {
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) for (var k = 0; k < ms[i].addedNodes.length; k++) {
        var n = ms[i].addedNodes[k];
        if (n.nodeType === 1 && n.classList && n.classList.contains("m") && n.classList.contains("u")) { isyarat("chat"); return; }
      }
    }).observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(butang, 800); });
  else setTimeout(butang, 800);
})();
/* ESS: Sambutan Pay Day Komisen — setiap 18hb (waktu Malaysia), robot raikan setiap 20 saat. Uji bila-bila: tambah ?payday=1 pada URL. */
(function () {
  if (window.__essPayday) return; window.__essPayday = true;
  function hari18() {
    if (/[?&]payday=1/.test(location.search)) return true;
    try { return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kuala_Lumpur", day: "numeric" }).format(new Date()) === "18"; }
    catch (e) { return new Date().getDate() === 18; }
  }
  var css =
    ".ess-pd{position:fixed;z-index:2147483001;pointer-events:none;left:0;top:0;will-change:transform,opacity;animation:essPdTerbang 1.6s cubic-bezier(.2,.7,.3,1) forwards}" +
    ".ess-pd.k{width:8px;height:12px;border-radius:2px}" +
    ".ess-pd.s{font-size:20px;line-height:1}" +
    ".ess-pdb{position:fixed;z-index:2147483001;pointer-events:none;background:linear-gradient(90deg,#4a148c,#7b2ff7);color:#fff;border:2px solid #f5c542;border-radius:999px;padding:6px 12px;font:800 13px Poppins,Inter,Arial,sans-serif;white-space:nowrap;box-shadow:0 0 16px rgba(200,120,255,.9);animation:essPdLencana 3s ease-out forwards}" +
    "@keyframes essPdTerbang{0%{opacity:1;transform:translate(var(--x0),var(--y0)) rotate(0) scale(.6)}70%{opacity:1}100%{opacity:0;transform:translate(var(--x1),var(--y1)) rotate(var(--r)) scale(1)}}" +
    "@keyframes essPdLencana{0%{opacity:0;transform:translate(-50%,10px) scale(.7)}15%{opacity:1;transform:translate(-50%,0) scale(1.08)}25%{transform:translate(-50%,0) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-14px)}}" +
    "@media (prefers-reduced-motion:reduce){.ess-pd,.ess-pdb{display:none}}";
  var WARNA = ["#f5c542", "#ffd34d", "#b46cff", "#7b2ff7", "#ff6fd0", "#8ff3ff"], SIMBOL = ["💰", "🎉", "✨", "💜", "⭐"];
  function sedia() {
    var el = document.getElementById("ess-bot");
    if (!el || document.hidden || el.classList.contains("open") || el.classList.contains("drag")) return null;
    var rb = el.querySelector(".rb"); if (!rb) return null;
    var r = rb.getBoundingClientRect(); if (!r.width) return null;
    return r;
  }
  function lencana(teks, r, lama) {
    var b = document.createElement("div"); b.className = "ess-pdb"; b.textContent = teks;
    b.style.animationDuration = (lama / 1000) + "s";
    b.style.left = Math.min(Math.max(r.left + r.width / 2, 100), innerWidth - 100) + "px"; b.style.top = Math.max(r.top - 44, 8) + "px";
    document.body.appendChild(b); setTimeout(function () { b.remove(); }, lama + 100);
  }
  var sibuk = 0;
  function raikan() {
    if (sibuk) return;
    var r = sedia(); if (!r) return;
    sibuk = 1;
    /* Scene 1: "Today 18hb guys!" + robot pusing gembira */
    if (window.essEmosi) window.essEmosi("gembira", 3300, "pusing", 1);
    lencana("Today 18hb guys!", r, 3000);
    /* Scene 2: 2 saat selepas pusingan siap (~1.3 s) -> confetti + "🎉 Pay Day Komisen!" */
    setTimeout(function () {
      sibuk = 0;
      var r2 = sedia(); if (!r2) return;
      var cx = r2.left + r2.width / 2, cy = r2.top + r2.height / 2;
      if (window.essEmosi) window.essEmosi("bintang", 3000, "pusing", 1);
      var frag = document.createDocumentFragment();
      for (var i = 0; i < 26; i++) {
        var p = document.createElement("span"), simbol = i % 4 === 0;
        p.className = "ess-pd " + (simbol ? "s" : "k");
        if (simbol) p.textContent = SIMBOL[(Math.random() * SIMBOL.length) | 0];
        else p.style.background = WARNA[(Math.random() * WARNA.length) | 0];
        var a = Math.random() * Math.PI * 2, jauh = 60 + Math.random() * 90;
        p.style.setProperty("--x0", cx + "px"); p.style.setProperty("--y0", cy + "px");
        p.style.setProperty("--x1", (cx + Math.cos(a) * jauh) + "px");
        p.style.setProperty("--y1", (cy + Math.sin(a) * jauh - 40) + "px");
        p.style.setProperty("--r", ((Math.random() * 720) - 360) + "deg");
        p.style.animationDelay = (Math.random() * .15) + "s";
        frag.appendChild(p);
      }
      document.body.appendChild(frag);
      setTimeout(function () { [].forEach.call(document.querySelectorAll(".ess-pd"), function (n) { n.remove(); }); }, 2000);
      lencana("🎉 Pay Day Komisen!", r2, 3000);
    }, 3300);
  }
  function mula() {
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
    setTimeout(raikan, 3000);
    setInterval(function () { if (hari18()) raikan(); }, 20000);
  }
  if (!hari18()) { /* semak semula sejam sekali, kalau app dibiar terbuka sampai 18hb */
    var iv = setInterval(function () { if (hari18()) { clearInterval(iv); mula(); } }, 3600000);
  } else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mula);
  else mula();
})();
/* ===== ESS: Dashboard Prestasi pemilik page. Kira pelawat, chat robot, kongsi, klik order & join (prestasi.html) ===== */
(function () {
  if (window.__essDash) return; window.__essDash = true;
  var DASH = "https://script.google.com/macros/s/AKfycbwdTCoxG9xfVhbpFB56h9MyzEbr8L_9CdEEjjDFDMDCiiJ5n2MhHg49izQnfdiVsSuawg/exec";
  var d = document, P = new URLSearchParams(location.search);
  var W = (P.get("w") || "601176069766").replace(/\D/g, "");
  if (W.charAt(0) === "0") W = "6" + W;
  if (!/^601\d{8,9}$/.test(W)) return;
  var ID = (P.get("id") || (P.get("w") ? "" : "E-0080588")).toUpperCase(), NAMA = (P.get("n") || "Fikri").trim();
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function tuan() { return ls("ess-notif-owner") === W || ls("ess-dash-owner") === W; }
  function hari() { try { return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kuala_Lumpur" }); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function hantar(e, x) {
    var u = DASH + "?act=ev&e=" + e + "&w=" + W + "&id=" + encodeURIComponent(ID) + "&n=" + encodeURIComponent(NAMA) + (x || "");
    try { fetch(u, { mode: "no-cors", keepalive: true, cache: "no-store" }); } catch (x) { try { new Image().src = u; } catch (x2) {} }
  }
  /* pelawat: sekali sehari satu telefon; pemilik tak dikira */
  /* sumber pelawat: tanda link (?s=wa/fb/tt/th), kemudian browser dalam app, kemudian referrer */
  function sumber() {
    var t = (P.get("s") || "").toLowerCase();
    if (/^(wa|fb|tt|th)$/.test(t)) return t;
    var ua = navigator.userAgent || "", r = (document.referrer || "").toLowerCase();
    if (/Barcelona/i.test(ua) || /threads\.(net|com)|com\.instagram\.barcelona/.test(r)) return "th";
    if (/musical_ly|Bytedance|TikTok|trill|ttwebview/i.test(ua) || /tiktok|musical\.ly|com\.zhiliaoapp|com\.ss\.android/.test(r) || P.get("ttclid")) return "tt";
    if (/FBAN|FBAV|FB_IAB|FBIOS|FB4A|Messenger|Instagram/i.test(ua) || /facebook\.com|fb\.com|fb\.me|messenger\.com|instagram\.com|com\.facebook|com\.instagram/.test(r) || P.get("fbclid")) return "fb";
    if (/WhatsApp/i.test(ua) || /whatsapp|wa\.me|com\.whatsapp/.test(r)) return "wa";
    return "lain";
  }
  if (!tuan() && !ls("ess-dl-" + W + "-" + hari())) { ls("ess-dl-" + W + "-" + hari(), "1"); hantar("lawat", "&s=" + sumber()); }
  /* chat, order, join, wa: sekali satu sesi; pemilik tak dikira */
  function sekali(e) { if (tuan() || ss("ess-de-" + e)) return; ss("ess-de-" + e, "1"); hantar(e); }
  /* kongsi: semua orang dikira (pemilik paling banyak kongsi), jarak minimum 8 saat */
  var lastK = 0;
  function kongsi() { var t = Date.now(); if (t - lastK < 8000) return; lastK = t; hantar("kongsi"); }
  function jenis(url) {
    var s = String(url || ""); if (!/wa\.me|whatsapp:/i.test(s)) return null;
    if (/wa\.me\/\?|wa\.me\/?$|send\?text=/i.test(s) && !/phone=/.test(s)) return "kongsi";
    var t = ""; try { t = decodeURIComponent((s.split(/[?&]text=/)[1] || "").replace(/\+/g, " ")); } catch (e) {}
    if (/join|bisnes|business|ejen|modal rm/i.test(t)) return "join";
    if (/order|simkad|beli|pelan|EZ\d/i.test(t)) return "order";
    return "wa";
  }
  function catat(j) { if (j === "kongsi") kongsi(); else if (j) sekali(j); }
  d.addEventListener("click", function (e) {
    var el = e.target && e.target.closest ? e.target.closest("a,button") : null; if (!el) return;
    if (el.id === "ess-kongsi") return kongsi();
    if (el.id === "send" && /kedai\.html$/i.test(location.pathname)) return sekali("order");
    catat(jenis(el.getAttribute("href")));
  }, true);
  var wo = window.open;
  window.open = function (u) { catat(jenis(u)); return wo.apply(window, arguments); };
  try {
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) for (var k = 0; k < ms[i].addedNodes.length; k++) {
        var n = ms[i].addedNodes[k];
        if (n.nodeType === 1 && n.classList && n.classList.contains("m") && n.classList.contains("u")) { sekali("chat"); return; }
      }
    }).observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.essDashLink = function () { return "prestasi.html?w=" + W + (ID ? "&id=" + encodeURIComponent(ID) : "") + "&n=" + encodeURIComponent(NAMA); };
})();
/* ===== ESS: kod versi (tukar setiap kali update sekat.js) ===== */
(function () {
  var VER = "v30", TARIKH = "27.12.2026";
  window.ESS_VER = VER;
  function pasang() {
    if (document.getElementById("ess-ver")) return;
    var m = document.querySelector('meta[name="ess-page-ver"]'), pv = m ? m.getAttribute("content") : "";
    var en = window.ESS_LANG === "en";
    var d = document.createElement("button");
    d.type = "button"; d.id = "ess-ver"; d.setAttribute("data-nt", "1");
    d.title = en ? "Tap to check for updates" : "Tekan untuk semak kemas kini";
    d.textContent = (en ? "Version " : "Versi ") + VER + (pv ? " · Page " + pv : "") + " · " + TARIKH;
    d.style.cssText = "display:block;margin:6px auto 0;padding:6px 12px;border:1px solid rgba(155,107,214,.35);border-radius:999px;background:transparent;color:inherit;opacity:.7;font:600 11px/1.2 Inter,Arial,sans-serif;letter-spacing:.02em;cursor:pointer";
    d.onclick = function () {
      d.textContent = en ? "Checking for updates..." : "Menyemak kemas kini...";
      var f = [location.pathname, "sekat.js", "bahasa.js"].map(function (u) { return fetch(u, { cache: "reload" }).catch(function () {}); });
      Promise.all(f).then(function () { location.reload(); });
    };
    var cr = document.querySelector(".xf-copyr");
    if (cr && cr.parentNode) cr.parentNode.insertBefore(d, cr.nextSibling);
    else { d.style.margin = "18px auto 90px"; document.body.appendChild(d); }
    if (window.essDashLink && !document.getElementById("ess-dash-link")) {
      var a = document.createElement("a"); a.id = "ess-dash-link"; a.href = window.essDashLink(); a.setAttribute("data-nt", "1");
      a.textContent = en ? "📊 Page Owner Dashboard" : "📊 Dashboard Pemilik Page";
      a.style.cssText = "display:table;margin:8px auto 0;padding:6px 12px;border-radius:999px;color:inherit;opacity:.75;font:600 11px/1.2 Inter,Arial,sans-serif;text-decoration:underline";
      d.parentNode.insertBefore(a, d.nextSibling);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pasang); else pasang();
})();
