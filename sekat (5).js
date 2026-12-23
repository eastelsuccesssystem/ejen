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
  var WA_LAIN = wa("Salam " + NAMA + ", saya dari page Eastel. Saya ada soalan.");

  var N = {
    mula: { m: ["Hai! 👋 Saya robot pembantu <b>Eastel Success System</b>.", "Abang/kakak nak yang mana?"],
      b: [["📱 Jimat bil telefon", "sim"], ["💼 Cari bisnes sampingan", "biz"], ["❓ Ada soalan lain", "lain"]] },

    sim: { m: ["Bagus! Sekarang bil telefon sebulan lebih kurang berapa?"],
      b: [["Bawah RM35", "simNilai"], ["RM35 – RM60", "simNilai"], ["Lebih RM60", "simNilai"]] },
    simNilai: { m: ["Dengan <b>EZ35</b>, RM35 sebulan dapat:", "✅ 200GB internet laju + 100GB hotspot<br>✅ Call tanpa had (FUP 1,000 minit)<br>✅ Data tak habis boleh <b>carry forward</b> sampai 1,000GB kalau reload sebelum due date", "Apa yang buat abang/kakak masih fikir?"],
      b: [["Nak kekal nombor lama", "simNombor"], ["Takut terikat kontrak", "simKontrak"], ["Line ok ke?", "simLine"], ["Susah nak daftar?", "simDaftar"], ["Dah yakin, nak order!", "simClose"]] },
    simNombor: { m: ["Boleh! Nombor kekal sama. Proses pindah lebih kurang <b>2 hari bekerja</b> je."], b: [["🛒 Order simkad sekarang", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simKontrak: { m: ["Tiada kontrak langsung. Reload RM35 sebulan je."], b: [["🛒 Order simkad RM10", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simLine: { m: ["Cuba 1 simkad dulu, <b>RM10</b> je. Kalau puas hati, baru pindah nombor utama."], b: [["🛒 Cuba 1 simkad", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simDaftar: { m: ["Senang! Lepas terima simkad, anda dapat <b>Panduan Ahli Baru</b> dengan video setiap step, dan upline bantu terus."], b: [["🛒 Order + dapat panduan", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simClose: { m: ["Mantap! 🎉 Nak order untuk diri sendiri je, atau keluarga sekali? (maksimum 5 simkad satu IC)"],
      b: [["1 simkad", ORDER, 1], ["2 – 5 simkad", ORDER, 1], ["💬 WhatsApp " + NAMA + " dulu", WA_SIM, 1]] },

    biz: { m: ["Best! Abang/kakak cari bisnes untuk apa?"],
      b: [["Duit poket tambahan", "bizNilai"], ["Bisnes serius", "bizNilai"], ["Nak tahu dulu", "bizNilai"]] },
    bizNilai: { m: ["Ringkasnya bisnes Eastel:", "✅ Mula dengan beli simkad <b>RM10</b>, sistem eastel.biz percuma<br>✅ Komisen <b>13% berulang</b> dari reload rangkaian<br>✅ Bonus aktivasi RM8 (baru) / RM13 (kekal nombor)<br>✅ Bayaran setiap 18hb, minimum RM30, umur 18+", "Apa yang abang/kakak nak tahu lagi?"],
      b: [["Ni MLM ke?", "bizMlm"], ["Saya tak pandai jual", "bizJual"], ["Berapa boleh dapat?", "bizBerapa"], ["Tak ada masa", "bizMasa"], ["Dah yakin, nak join!", "bizClose"]] },
    bizMlm: { m: ["Ni dealer telco berdaftar. Pendapatan datang dari reload pelanggan sebenar, bukan yuran ahli."], b: [["Tengok cara ia berfungsi", PELUANG, 1], ["Ada soalan lagi", "bizNilai"]] },
    bizJual: { m: ["Jangan risau. Ada sistem, panduan dan strategi siap. Ramai mula dengan guna sendiri dulu."], b: [["📊 Lihat Strategi", STRATEGI, 1], ["Ada soalan lagi", "bizNilai"]] },
    bizBerapa: { m: ["Bergantung pada usaha dan rangkaian anda. " + NAMA + " boleh tunjuk cara kira, sebagai contoh sahaja, bukan jaminan."], b: [["💬 Sembang dengan " + NAMA, WA_BIZ, 1], ["Ada soalan lagi", "bizNilai"]] },
    bizMasa: { m: ["Boleh buat ikut masa sendiri, semua dari telefon."], b: [["🚀 Nak mula sekarang", "bizClose"], ["Ada soalan lagi", "bizNilai"]] },
    bizClose: { m: ["Langkah pertama cuma beli 1 simkad <b>RM10</b> dan aktifkan. Nak mula sekarang?"],
      b: [["✅ Ya, order simkad", ORDER, 1], ["💬 WhatsApp " + NAMA + " dulu", WA_BIZ, 1]] },

    lain: { m: ["Boleh tanya terus " + NAMA + " di WhatsApp. Biasanya dibalas cepat. 😊"], b: [["💬 WhatsApp " + NAMA, WA_LAIN, 1], ["⬅ Menu utama", "mula"]] }
  };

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
    el.innerHTML = '<div class="bx" role="dialog" aria-label="Robot pembantu ESS"><div class="hd"><span class="av">' + ROBOT + '</span><div><b>Robot ESS</b><small>Pembantu ' + NAMA + ' · Online</small></div><button class="x" type="button" aria-label="Tutup">×</button></div><div class="ms"></div><div class="op"></div></div>' +
      '<div class="tz">Nak jimat bil atau cari bisnes? 👋</div><button class="rb" type="button" aria-label="Buka robot pembantu">' + ROBOT + '</button>';
    document.body.appendChild(el);
    var ms = el.querySelector(".ms"), op = el.querySelector(".op"), tz = el.querySelector(".tz"), started = false;

    function scroll() { ms.scrollTop = ms.scrollHeight; }
    function add(cls, html) { var d = document.createElement("div"); d.className = "m " + cls; d.innerHTML = html; ms.appendChild(d); scroll(); }
    function go(k) {
      var n = N[k] || N.mula, i = 0; op.innerHTML = "";
      var extra = [];
      if (/^sim/.test(k)) extra.push(["💼 Tanya pasal bisnes", "biz"]);
      if (/^biz/.test(k)) extra.push(["📱 Tanya pasal simkad", "sim"]);
      if (k !== "mula" && k !== "lain") extra.push(["⬅ Menu utama", "mula"]);
      (function next() {
        if (i >= n.m.length) { opts(n.b.concat(extra)); return; }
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
          e.addEventListener("click", function () { add("u", x[0]); });
        } else {
          e = document.createElement("button"); e.type = "button";
          e.addEventListener("click", function () { add("u", x[0]); go(x[1]); });
        }
        e.textContent = x[0]; op.appendChild(e);
      });
      scroll();
    }
    function open() { el.classList.add("open"); tz.classList.remove("on"); if (!started) { started = true; go("mula"); } }
    function close() { el.classList.remove("open"); }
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
