/* ESS: ingat ejen (n, w, id) supaya app di home screen sentiasa buka page ejen yang betul */
(function () {
  try {
    var P = new URLSearchParams(location.search), K = "ess-ejen";
    if (P.get("n") || P.get("w") || P.get("id")) {
      localStorage.setItem(K, JSON.stringify({ n: P.get("n") || "", w: P.get("w") || "", id: P.get("id") || "" }));
    } else if (!P.get("sekat")) {
      var s = JSON.parse(localStorage.getItem(K) || "null");
      if (s && (s.w || s.id)) {
        var q = "?n=" + encodeURIComponent(s.n) + "&w=" + encodeURIComponent(s.w) + "&id=" + encodeURIComponent(s.id);
        location.replace(location.pathname + q + location.hash);
      }
    }
  } catch (e) {}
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
      b: [["📱 Jimat bil telefon", "sim"], ["💼 Cari bisnes sampingan", "biz"], ["❓ Ada soalan lain", "lain"]] },

    sim: { m: ["Bagus! Sekarang bil telefon sebulan lebih kurang berapa?"],
      b: [["Bawah RM35", "simNilai"], ["RM35 – RM60", "simNilai"], ["Lebih RM60", "simNilai"]] },
    simNilai: { m: ["Dengan <b>EZ35</b>, RM35 sebulan dapat:", "✅ 200GB internet laju + 100GB hotspot<br>✅ Call tanpa had (FUP 1,000 minit)<br>✅ Data tak habis boleh <b>carry forward</b> sampai 1,000GB kalau reload sebelum due date", "Apa yang buat abang/kakak masih fikir?"],
      b: [["🎯 Cari pelan ikut penggunaan saya", "PK:mula"], ["Nak kekal nombor lama", "simNombor"], ["Takut terikat kontrak", "simKontrak"], ["Line ok ke?", "simLine"], ["Susah nak daftar?", "simDaftar"], ["Dah yakin, nak order!", "t_order"]] },
    simNombor: { m: ["Boleh! Nombor kekal sama. Proses pindah lebih kurang <b>2 hari bekerja</b> je."], b: [["🛒 Order simkad sekarang", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simKontrak: { m: ["Tiada kontrak langsung. Reload RM35 sebulan je."], b: [["🛒 Order simkad RM10", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simLine: { m: ["Cuba 1 simkad dulu, <b>RM10</b> je. Kalau puas hati, baru pindah nombor utama."], b: [["🛒 Cuba 1 simkad", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simDaftar: { m: ["Senang! Lepas terima simkad, anda dapat <b>Panduan Ahli Baru</b> dengan video setiap step, dan upline bantu terus."], b: [["🛒 Order + dapat panduan", ORDER, 1], ["Ada soalan lagi", "simNilai"]] },
    simClose: { m: ["Mantap! 🎉 Nak order untuk diri sendiri je, atau keluarga sekali? (maksimum 5 simkad satu IC)"],
      b: [["1 simkad", ORDER, 1], ["2 – 5 simkad", ORDER, 1], ["💬 WhatsApp " + NAMA + " dulu", WA_SIM, 1]] },

    biz: { m: ["Best! Abang/kakak cari bisnes untuk apa?"],
      b: [["Duit poket tambahan", "bizNilai"], ["Bisnes serius", "bizNilai"], ["Nak tahu dulu", "bizNilai"]] },
    bizNilai: { m: ["Ringkasnya bisnes Eastel:", "✅ Modal permulaan <b>RM53</b> sekali bayar (RM10 simkad, RM8 pos, RM35 pelan bulan pertama), lepas tu reload <b>RM35</b> sebulan untuk line sendiri, tiada yuran tersembunyi<br>✅ Komisen reload 3 level: <b>13% + 3% + 8% = 24%</b><br>✅ Bonus setiap pendaftaran RM8 (baru) / RM13 (kekal nombor)<br>✅ Berlesen SKMM (Anchor Communications), program keahlian patuh Syariah", "Apa yang abang/kakak nak tahu lagi?"],
      b: [["Ni MLM ke?", "bizMlm"], ["Saya tak pandai jual", "bizJual"], ["Berapa boleh dapat?", "s_kira"], ["Tak ada masa", "bizMasa"], ["Dah yakin, nak join!", "t_join"]] },
    bizMlm: { m: ["Ni dealer telco berdaftar. Pendapatan datang dari reload pelanggan sebenar, bukan yuran ahli."], b: [["Tengok cara ia berfungsi", PELUANG, 1], ["Ada soalan lagi", "bizNilai"]] },
    bizJual: { m: ["Jangan risau. Ada sistem, panduan dan strategi siap. Ramai mula dengan guna sendiri dulu."], b: [["📊 Lihat Strategi", STRATEGI, 1], ["Ada soalan lagi", "bizNilai"]] },
    bizBerapa: { m: ["Contoh kiraan: 100 pengguna Level 1 reload RM35 = <b>RM455 sebulan</b> (13%). Hasil sebenar bergantung usaha dan team."], b: [["💬 Sembang dengan " + NAMA, WA_BIZ, 1], ["Ada soalan lagi", "bizNilai"]] },
    bizMasa: { m: ["Boleh buat ikut masa sendiri, semua dari telefon."], b: [["🚀 Nak mula sekarang", "bizClose"], ["Ada soalan lagi", "bizNilai"]] },
    bizClose: { m: ["Modal RM53 sekali je (RM10 simkad, RM8 pos, RM35 pelan), lepas tu RM35 sebulan untuk line sendiri. " + NAMA + " bantu setup dari hari pertama. Nak mula sekarang?"],
      b: [["✅ Ya, saya nak join", WA_JOIN, 1], ["💬 Tanya " + NAMA + " dulu", WA_BIZ, 1]] },

    lain: { m: ["Boleh tanya terus " + NAMA + " di WhatsApp. Biasanya dibalas cepat. 😊"], b: [["💬 WhatsApp " + NAMA, WA_LAIN, 1], ["⬅ Menu utama", "mula"]] }
  };

  var ID = (P.get("id") || "E-0080588").toUpperCase();
  var path = location.pathname.toLowerCase();
  var PG = /kedai\.html$/.test(path) ? "kedai" : /peluang\.html$/.test(path) ? "peluang" : /strategi\.html$/.test(path) ? "strategi" : "pelan";
  /* ===== ESS: Statistik page (pelawat & mesej) untuk laporan pemilik page ===== */
  var STATAPI = "https://script.google.com/macros/s/AKfycbwdTCoxG9xfVhbpFB56h9MyzEbr8L_9CdEEjjDFDMDCiiJ5n2MhHg49izQnfdiVsSuawg/exec";
  var IDN = ID.replace(/\s/g, "").replace(/^E(\d)/, "E-$1");
  function hariKL() { try { return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kuala_Lumpur" }); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function tuanSaya() { try { return localStorage.getItem("ess-tuan") === IDN; } catch (e) { return false; } }
  function pingSekali(jenis) {
    if (!STATAPI || tuanSaya()) return;
    var k = "ess-" + jenis + "-" + IDN + "-" + hariKL();
    try { if (localStorage.getItem(k)) return; localStorage.setItem(k, "1"); } catch (e) {}
    var u = STATAPI + "?act=" + jenis + "&id=" + encodeURIComponent(IDN) + "&n=" + encodeURIComponent(NAMA);
    try { fetch(u, { mode: "no-cors", keepalive: true }); } catch (e) { new Image().src = u; }
  }
  pingSekali("lawat");
  var NB = "<br>", DIS = "<i>*Contoh pengiraan, bukan jaminan pendapatan.</i>";
  function add(o) { for (var k in o) N[k] = o[k]; }
  var MENU = {
    pelan: { t: "page <b>Pelan Internet</b>", b: [["📋 Banding semua pelan", "p_pelan"], ["🧮 Kira jimat bil saya", "p_jimat"], ["🆕 Nombor baru, macam mana?", "p_baru"], ["🔁 Kekal nombor lama", "p_mnp"], ["❓ Soalan lazim", "p_faq"]] },
    kedai: { t: "page <b>Order Simkad</b>", b: [["💰 Harga & kos pos", "k_harga"], ["🚚 Berapa lama sampai?", "k_sampai"], ["💳 Cara bayar & order", "k_cara"], ["❓ Boleh COD? Tracking?", "k_faq"]] },
    peluang: { t: "page <b>Peluang Bisnes</b>", b: [["💵 Kos nak join", "b_kos"], ["🎁 Apa saya dapat", "b_dapat"], ["📈 Komisen & bonus", "b_komisen"], ["👥 Siapa sesuai", "b_sesuai"], ["🛡️ Ni skim ke?", "b_skim"], ["🚀 Cara mula", "b_mula"]] },
    strategi: { t: "page <b>Strategi Bisnes</b>", b: [["💸 Cara dealer dibayar", "s_bayar"], ["🧮 Kiraan 5 business user", "s_kira"], ["🏆 Senario terbaik", "s_terbaik"], ["📅 Gerak kerja 4 minggu", "s_minggu"], ["✅ Sasaran & checklist harian", "s_harian"], ["🧰 Alat yang dapat", "s_alat"]] }
  }[PG];
  N.mula = { m: ["Hai! 👋 Saya Robot ESS, pembantu " + NAMA + ".", "Saya dah hafal semua info " + MENU.t + " ni. Nak tanya apa?"],
    b: MENU.b.concat([["📱 Nak jimat bil", "sim"], ["💼 Nak buat bisnes", "biz"], ["❓ Soalan lain", "lain"]]) };
  N.mula.b.unshift(["🎯 Cari pelan sesuai saya", "PK:mula"]); /* ESS: pakar pelan */
  var JOIN = [["✅ Saya nak join", WA_JOIN, 1], ["📊 Lihat Strategi", STRATEGI, 1]];
  var BELI = [["🛒 Order simkad", ORDER, 1], ["💬 WhatsApp " + NAMA, WA_SIM, 1]];
  add({
    /* PELAN */
    p_pelan: { m: ["Semua pelan bulanan 30 hari, panggilan tanpa had (FUP 1,000 minit) dan data dibawa ke hadapan:", "• <b>EZ15</b> RM15: 30GB, 15 hari, tiada bawa ke hadapan" + NB + "• <b>EZ35</b> RM35: 200GB + 100GB hotspot ⭐ paling popular" + NB + "• <b>EZ50</b> RM50: 500GB, roaming 3GB" + NB + "• <b>EZ68</b> RM68: 700GB, roaming 5GB" + NB + "• <b>EZ98</b> RM98: 999GB, roaming 10GB", "Roaming data percuma Indonesia, Singapura, Thailand untuk EZ50 ke atas. Ada juga <b>EZYEARZ</b> RM78 sah 720 hari, dan tambahan EZPLUS RM10 (+30GB), EZDAY RM3, EZWEEK RM7, EZ365D RM240."], b: [["🎯 Pelan mana sesuai saya?", "PK:mula"]].concat(BELI, [["🧮 Kira jimat bil saya", "p_jimat"]]) },
    p_jimat: { m: ["Bil sebulan sekarang lebih kurang berapa?"], b: [["RM50", "p_j50"], ["RM80", "p_j80"], ["RM100", "p_j100"], ["RM150", "p_j150"]] },
    p_j50: { m: ["Tukar ke EZ35, jimat <b>RM15 sebulan</b>, lebih kurang <b>RM180 setahun</b>. Simkad RM10 je."], b: BELI },
    p_j80: { m: ["Tukar ke EZ35, jimat <b>RM45 sebulan</b>, lebih kurang <b>RM540 setahun</b>. Simkad RM10 je."], b: BELI },
    p_j100: { m: ["Tukar ke EZ35, jimat <b>RM65 sebulan</b>, lebih kurang <b>RM780 setahun</b>. Simkad RM10 je."], b: BELI },
    p_j150: { m: ["Tukar ke EZ35, jimat <b>RM115 sebulan</b>, lebih kurang <b>RM1,380 setahun</b>. Simkad RM10 je."], b: BELI },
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
    s_kira: { m: ["Kiraan sistem 5 Business User sebulan:", "• Bulan 1: 5 pendaftaran × RM8–RM13 = <b>RM40–RM65</b>" + NB + "• Bulan 2: bonus RM40–RM65 + komisen 10 pengguna × RM35 × 13% (RM45.50) = <b>RM85.50–RM110.50</b>", "5 Business User sebulan dah tutup kos RM35 anda. Kalau team purata 1 pendaftaran seorang sebulan: bulan 6 ≈ <b>RM515</b>, bulan 12 ≈ <b>RM3,720</b>.", DIS], b: JOIN.concat([["🏆 Senario terbaik", "s_terbaik"]]) },
    s_terbaik: { m: ["Kalau anda DAN setiap ahli konsisten dapat 5 Business User setiap bulan, semua reload RM35:", "• Bulan 3: ≈ RM502 sebulan" + NB + "• Bulan 4: ≈ RM1,653" + NB + "• Bulan 6: ≈ <b>RM7,535</b> sebulan" + NB + "• Bulan 12: ≈ RM79,010 sebulan", "Ni senario 100% berjaya. Hasil sebenar bergantung usaha dan prestasi team.", DIS], b: JOIN.concat([["📅 Gerak kerja 4 minggu", "s_minggu"]]) },
    s_minggu: { m: ["Gerak kerja 4 minggu:", "1️⃣ <b>Mula</b>: beli SIM & aktifkan, tulis 30 nama kenalan, pasang skrip WhatsApp" + NB + "2️⃣ <b>Kongsi</b>: page pelanggan + 1 video/poster sehari, mulakan 5 perbualan" + NB + "3️⃣ <b>Tutup</b>: susulan hari 1, 3, 7, upline bantu tutup dalam group 3 orang (2–3 pendaftaran)" + NB + "4️⃣ <b>Duplikasi</b>: capai 5 Business User, bantu orang baru mula"], b: JOIN.concat([["✅ Checklist harian", "s_harian"]]) },
    s_harian: { m: ["Sasaran: <b>1 perbualan serius sehari</b> ≈ 25 sebulan ≈ 5 Business User (kadar tutup sekitar 20%).", "Checklist harian:" + NB + "✔ 1 status WhatsApp" + NB + "✔ 1 perbualan baru" + NB + "✔ Susulan prospek ikut skrip" + NB + "✔ Semak reload pelanggan yang hampir tamat"], b: JOIN.concat([["🧰 Alat yang dapat", "s_alat"]]) },
    s_alat: { m: ["Anda tak mula kosong:", "• Page pelanggan percuma (lepas daftar & aktifkan simkad)" + NB + "• Skrip WhatsApp automatik: greeting & quick replies" + NB + "• Kit video & poster baru setiap minggu"], b: JOIN }
  });


  /* ===== ESS: Pakar Pelan. Robot cadangkan pelan ikut penggunaan pelawat (data, hotspot, roaming). Harga dari eastel.com.my/mobile-plan, Dis 2026 ===== */
  var PLAN = {
    EZ15: { h: 15, gb: 30, hari: 15, hs: "penuh", rm: 0, sms: 5, cf: 0, ket: "pelan cuba-cuba / jangka pendek" },
    EZ35: { h: 35, gb: 200, hari: 30, hs: "100GB", rm: 0, sms: 10, cf: 1, ket: "paling popular, pelan line sendiri Business User" },
    EZ50: { h: 50, gb: 500, hari: 30, hs: "penuh", rm: 3, sms: 10, cf: 1, ket: "data banyak + hotspot penuh + roaming" },
    EZ68: { h: 68, gb: 700, hari: 30, hs: "penuh", rm: 5, sms: 10, cf: 1, ket: "pengguna berat & kerap travel" },
    EZ98: { h: 98, gb: 999, hari: 30, hs: "penuh", rm: 10, sms: 10, cf: 1, ket: "paling maksimum, internet rumah + travel" }
  };
  var SEKALI = {
    EZDAY: "<b>EZDAY RM3</b>: 5GB, hotspot penuh, 30 minit call, sah 1 hari",
    EZWEEK: "<b>EZWEEK RM7</b>: 10GB, hotspot penuh, 30 minit call, sah 7 hari",
    EZ365D: "<b>EZ365D RM240</b>: 240GB untuk 365 hari (≈RM20 sebulan), hotspot penuh, 30 minit call",
    EZPLUS: "<b>EZPLUS RM10</b>: tambah 30GB, ikut tarikh tamat pelan bulanan (untuk pelanggan pelan bulanan sahaja)",
    EZROAMPLUS: "<b>EZROAMPLUS RM35</b>: tambah 10GB data roaming, perlu Roaming Pass",
    EZYEARZ: "<b>EZYEARZ RM78</b>: pelan jangka panjang sah 720 hari. Butiran kuota tanya " + NAMA
  };
  function rmGB(k) { var p = PLAN[k]; return (p.h / p.gb).toFixed(2); }
  function infoPlan(k) {
    var p = PLAN[k];
    return "<b>" + k + " RM" + p.h + "</b> (" + p.ket + ")" + NB +
      "• " + p.gb + "GB internet laju" + (k === "EZ35" ? " + 100GB hotspot" : ", hotspot penuh") + NB +
      "• Call tanpa had (FUP 1,000 minit), " + p.sms + " SMS, sah " + p.hari + " hari" + NB +
      "• Roaming data " + (p.rm ? "<b>" + p.rm + "GB percuma</b> (Indonesia, Singapura, Thailand)" : "tiada") + NB +
      "• " + (p.cf ? "Data tak habis <b>dibawa ke bulan depan</b> (auto-renew)" : "Data <b>tak</b> dibawa ke hadapan") + NB +
      "• Kos sehari ≈ RM" + (p.h / p.hari).toFixed(2) + ", ≈ RM" + rmGB(k) + " se-GB";
  }
  function beliPlan(k) {
    return [["🛒 Order simkad (" + k + ")", ORDER, 1], ["💬 WhatsApp " + NAMA, wa("Salam " + NAMA + ", saya dari page Eastel. Robot ESS cadangkan pelan " + k + " untuk saya. Saya nak order simkad."), 1]];
  }
  var PK = {};
  var GUNA = { ringan: 30, berat: 150, hotspot: 300, tegar: 600 };
  function kiraPlan() {
    var d = PK.d || GUNA[PK.g] || 150, hs = PK.h || 0, r = PK.r || 0, k = "EZ35", sebab = [];
    if (d > 200 || hs > 100) k = "EZ50";
    if (r >= 2 && k === "EZ35") k = "EZ50";
    if (d > 500) k = "EZ68";
    if (d > 700) k = "EZ98";
    var p = PLAN[k];
    var LBL = { ringan: "WhatsApp & sosmed ringan", berat: "video & sosmed", hotspot: "hotspot & kerja/belajar", tegar: "gaming & streaming tegar" };
    sebab.push((PK.d ? "Guna sekitar <b>" + d + "GB</b> sebulan" : "Untuk " + (LBL[PK.g] || "kegunaan biasa") + ", anggaran sekitar <b>" + d + "GB</b> sebulan") + ", " + k + " bagi <b>" + p.gb + "GB</b>" + (p.gb - d >= 50 ? ", ada ruang lebih" : ""));
    if (hs > 100) sebab.push("Hotspot banyak, " + k + " ada <b>hotspot penuh</b> (EZ35 had 100GB)");
    else if (hs > 0) sebab.push("Hotspot sederhana, " + (k === "EZ35" ? "100GB hotspot EZ35 dah cukup" : "hotspot penuh pun ada"));
    if (r >= 2) sebab.push("Kerap ke Indonesia/Singapura/Thailand, " + k + " ada <b>" + p.rm + "GB roaming percuma</b>" + (k === "EZ50" ? ". Perlu lebih? EZ68 (5GB) atau tambah EZROAMPLUS" : ""));
    if (p.cf) sebab.push("Data tak habis dibawa ke bulan depan, jadi bulan guna lebih pun selamat");
    var alt = "";
    if (k === "EZ35" && d <= 50) alt = "Nak cuba dulu? <b>EZ15 RM15</b> (30GB, 15 hari). Tapi untuk sebulan penuh, EZ35 lebih berbaloi.";
    else if (k === "EZ35" && r === 1) alt = "Travel sesekali? Boleh tambah <b>EZROAMPLUS</b> bila perlu, atau tanya " + NAMA + " cara pilih EZ50 untuk bulan travel.";
    else if (k === "EZ35") alt = "Kalau data tak cukup satu bulan, tambah <b>EZPLUS RM10</b> (+30GB).";
    else if (k === "EZ50" && d <= 200 && hs <= 100 && r < 2) alt = "Nak jimat? <b>EZ35 RM35</b> pun okay kalau hotspot bawah 100GB dan tak travel.";
    else if (k === "EZ50") alt = "Perlu lebih ruang? <b>EZ68 RM68</b> bagi 700GB + 5GB roaming.";
    else if (k === "EZ68") alt = "Nak maksimum? <b>EZ98 RM98</b> bagi 999GB + 10GB roaming.";
    else alt = "Ni pelan paling besar. Kurang guna? <b>EZ68 RM68</b> (700GB) dah memadai.";
    PK.hasil = k; PK.step = ""; PK.sebab = sebab; PK.alt = alt;
    return nodPlay("PB:match:" + k);
  }
  function nodPakar(k) {
    var a = k.split(":"), t = a[1], v = a[2];
    PK.step = "";
    if (t === "mula") { PK = { step: "g" }; return { m: ["Jom saya cari pelan paling sesuai 🎯 Jawab 4 soalan ringkas je.", "1️⃣ Biasanya guna internet untuk apa?"], b: [["💬 WhatsApp & sosmed ringan", "PK:g:ringan"], ["🎬 Video, TikTok, YouTube", "PK:g:berat"], ["💻 Hotspot laptop/TV, kerja/belajar", "PK:g:hotspot"], ["🎮 Gaming & streaming tegar", "PK:g:tegar"], ["📞 Line kedua / backup", "PK:g:backup"], ["⏱ Nak guna sekejap je", "PK:g:sekejap"]] }; }
    if (t === "g") {
      PK.g = v;
      if (v === "backup") return { m: ["Untuk line kedua yang jarang guna, tak perlu bayar bulanan penuh:", SEKALI.EZ365D + NB + SEKALI.EZWEEK + NB + SEKALI.EZDAY, "Tapi kalau line kedua tu nak call tanpa had, ambil <b>EZ35 RM35</b>."], b: beliPlan("EZ35").concat([["🔄 Jawab semula", "PK:mula"]]) };
      if (v === "sekejap") return { m: ["Untuk guna sekejap:", SEKALI.EZDAY + NB + SEKALI.EZWEEK + NB + "<b>EZ15 RM15</b>: 30GB, hotspot penuh, call tanpa had, 15 hari", "Kalau nak guna lebih dari 2 minggu, EZ35 RM35 sebulan jauh lebih berbaloi."], b: beliPlan("EZ15").concat([["🔄 Jawab semula", "PK:mula"]]) };
      PK.step = "d";
      return { m: ["2️⃣ Sebulan biasa habis berapa GB? (Boleh semak di Settings telefon → Data usage)"], b: [["🤷 Tak pasti", "PK:d:0"], ["Bawah 50GB", "PK:d:40"], ["50 – 200GB", "PK:d:150"], ["200 – 500GB", "PK:d:400"], ["500 – 700GB", "PK:d:650"], ["Lebih 700GB", "PK:d:900"]] };
    }
    if (t === "d") { PK.d = +v || 0; PK.step = "h"; return { m: ["3️⃣ Selalu buka hotspot untuk laptop, TV atau orang lain?"], b: [["Tak / sikit je", "PK:h:0"], ["Sederhana (bawah 100GB)", "PK:h:60"], ["Banyak (lebih 100GB)", "PK:h:200"]] }; }
    if (t === "h") { PK.h = +v || 0; PK.step = "r"; return { m: ["4️⃣ Selalu ke Indonesia, Singapura atau Thailand?"], b: [["Tak pergi", "PK:r:0"], ["Sesekali setahun", "PK:r:1"], ["Kerap, tiap bulan", "PK:r:2"]] }; }
    if (t === "r") { PK.r = +v || 0; return kiraPlan(); }
    if (t === "why") {
      var hk = PK.hasil || "EZ35", alt2 = { EZ15: "EZ35", EZ35: "EZ50", EZ50: "EZ35", EZ68: "EZ50", EZ98: "EZ68" }[hk] || "EZ50";
      return { m: [(PK.sebab && PK.sebab.length ? PK.sebab : ["EZ35 cukup untuk kebanyakan pengguna: 200GB + 100GB hotspot", "Data tak habis dibawa ke bulan depan"]).map(function (x) { return "✅ " + x; }).join(NB) + (PK.alt ? NB + NB + PK.alt : ""), "Awak lebih selesa <b>" + hk + "</b> atau <b>" + alt2 + "</b>?"], b: [[hk, "PB:match:" + hk], [alt2, "PB:match:" + alt2], ["📄 Banding " + hk + " vs " + alt2, "PK:b:" + hk + "-" + alt2]] };
    }
    if (t === "x") {
      if (v === "data") { PK = { g: "berat", step: "d" }; return { m: ["Data cepat habis memang menyakitkan hati 😩 Dengan Eastel, data tak habis guna pun <b>dibawa ke bulan depan</b>, jadi tak membazir.", "Biasa sebulan habis berapa GB? Saya cadangkan pelan yang tak putus di tengah bulan."], b: [["🤷 Tak pasti", "PK:d:0"], ["Bawah 50GB", "PK:d:40"], ["50 – 200GB", "PK:d:150"], ["200 – 500GB", "PK:d:400"], ["Lebih 500GB", "PK:d:650"]] }; }
      if (v === "rumah") { PK.hasil = "EZ98"; return { m: ["Nak ganti WiFi rumah? 🏠 Pilihan terbaik:", "• <b>EZ98 RM98</b>: 999GB, hotspot penuh, 10GB roaming" + NB + "• <b>EZ68 RM68</b>: 700GB, hotspot penuh (cukup untuk 2–3 orang)", "Prabayar, tiada kontrak, dan internet ikut awak ke mana-mana.", "Tip: liputan bergantung kawasan. Cuba 1 simkad dulu kat rumah, baru putuskan WiFi lama."], b: beliPlan("EZ98").concat([["📄 Detail EZ68", "PK:i:EZ68"], ["📶 Line ok kat kawasan saya?", "p_f5"]]) }; }
      if (v === "live") { PK = { g: "hotspot", d: 300, h: 0, r: 0 }; var o = kiraPlan(); o.m.unshift("Untuk live TikTok/jual online, upload video makan data banyak dan perlu talian stabil. 📹"); return o; }
      if (v === "belajar") { PK = { g: "hotspot", d: 150, h: 60, r: 0 }; var o2 = kiraPlan(); o2.m.unshift("Untuk kelas online & assignment, Zoom/Meet makan sekitar 1GB sejam. 🎓"); return o2; }
    }
    if (t === "i") {
      if (PLAN[v]) return { m: [infoPlan(v)], b: beliPlan(v).concat([["🎯 Cadang pelan untuk saya", "PK:mula"], ["📋 Banding semua pelan", "p_pelan"]]) };
      return { m: [SEKALI[v] || "Pelan tu saya belum ada info."], b: [["🎯 Cadang pelan untuk saya", "PK:mula"], ["📋 Banding semua pelan", "p_pelan"]] };
    }
    if (t === "b") {
      var x = v.split("-"), p = PLAN[x[0]], q = PLAN[x[1]];
      if (p.h > q.h) { var tmp = x[0]; x[0] = x[1]; x[1] = tmp; p = PLAN[x[0]]; q = PLAN[x[1]]; }
      return { m: ["⚖️ <b>" + x[0] + "</b> vs <b>" + x[1] + "</b>", "• Harga: RM" + p.h + " vs RM" + q.h + " (beza RM" + (q.h - p.h) + ")" + NB + "• Data: " + p.gb + "GB vs " + q.gb + "GB" + NB + "• Hotspot: " + (x[0] === "EZ35" ? "100GB" : "penuh") + " vs penuh" + NB + "• Roaming: " + (p.rm ? p.rm + "GB" : "tiada") + " vs " + q.rm + "GB" + NB + "• Tempoh: " + p.hari + " vs " + q.hari + " hari" + NB + "• Se-GB: RM" + rmGB(x[0]) + " vs RM" + rmGB(x[1]),
        "Ambil <b>" + x[1] + "</b> kalau guna lebih " + p.gb + "GB, hotspot banyak atau travel. Selain tu <b>" + x[0] + "</b> dah cukup."], b: [["🎯 Cadang ikut penggunaan saya", "PK:mula"]].concat(beliPlan(x[0])) };
    }
    return null;
  }
  /* Faham ayat pasal pelan: "ez35 vs ez50", "pelan mana sesuai", "saya guna 300gb sebulan", "kerap ke singapore" */
  var PK_SESUAI = /(pelan|plan|pakej|package)\s*(apa|mana|yg|yang)?\s*(sesuai|bagus|terbaik|best|patut|ok|okay|berbaloi|murah)|sesuai (untuk|utk|bg|bagi) (saya|aku|sy|anak|mak|ayah|parents|keluarga|student|gaming|kerja)|cadang(kan)? pelan|recommend|nak pilih pelan|pilih pelan (apa|mana)|pelan untuk (saya|aku|anak|mak|ayah|gaming|kerja|student)|pelan (apa|mana) (nak|patut|perlu) (ambil|pilih|amik)/i;
  function pakarTeka(raw) {
    var s = raw.toLowerCase(), rmv = s.match(/rm\s*(\d{2,3})\b/); if (rmv && +rmv[1] > 35) DIA.v = +rmv[1];
    if (PK.step && s.length <= 40) {
      var st = PK.step;
      if (st === "g") { if (/game|gaming|stream|netflix/.test(s)) return "PK:g:tegar"; if (/hotspot|laptop|kerja|belajar|wfh/.test(s)) return "PK:g:hotspot"; if (/video|tiktok|youtube|fb|ig|instagram|facebook/.test(s)) return "PK:g:berat"; if (/whatsapp|wasap|wa\b|ringan|sikit|call|telefon je/.test(s)) return "PK:g:ringan"; if (/backup|kedua|jarang/.test(s)) return "PK:g:backup"; if (/sekejap|sehari|seminggu|sementara/.test(s)) return "PK:g:sekejap"; }
      if (st === "d") { var g2 = s.match(/(\d{1,4})/); if (g2) return "PK:d:" + Math.max(1, +g2[1]); if (/tak (tahu|tau|pasti)|x (tahu|tau|pasti)|xtau|entah|tak ingat/.test(s)) return "PK:d:0"; if (/sikit|tak banyak|kurang/.test(s)) return "PK:d:40"; if (/banyak|byk|gila|tegar/.test(s)) return "PK:d:400"; }
      if (st === "h") { if (/banyak|byk|selalu|kerap|hari.?hari|\bya\b|\byes\b|\bye\b|a'ah|aah/.test(s)) return "PK:h:200"; if (/sederhana|kadang|sesekali|sikit/.test(s)) return "PK:h:60"; if (/tak|tidak|x\b|no|jarang|tiada/.test(s)) return "PK:h:0"; }
      if (st === "r") { if (/kerap|selalu|tiap|setiap|\bya\b|\byes\b|\bye\b|a'ah|aah|sering/.test(s)) return "PK:r:2"; if (/sesekali|kadang|jarang|setahun/.test(s)) return "PK:r:1"; if (/tak|tidak|x\b|no|tiada|tak pernah/.test(s)) return "PK:r:0"; }
      PK.step = "";
    }
    var LK = DIA.lastK || "";
    var CADANG = /cadang|syor|recommend|suggest|nasihat|advice|mana (satu|1|yang|yg) (bagus|best|ok|sesuai|terbaik|berbaloi)|yang mana (satu|1)?\s*(bagus|best|ok|sesuai)?|yg mana|which one|mana (satu|1)\??$|patut (ambil|pilih|amik)|apa (yang|yg) (bagus|best|ok|sesuai)|bagi (idea|cadangan)/;
    var BIZ_CTX = /^(b_|s_|biz|t_join|t_income|t_apa)/.test(LK) && !/pelan|plan|data|gb|internet|simkad/.test(s);
    if (CADANG.test(s) && BIZ_CTX) return "bizClose";
    if (CADANG.test(s) && !BIZ_CTX && !/komisen|join|bisnes|business|downline|prospek/.test(s)) return PK.hasil && !/lain|semula|ulang/.test(s) ? "PK:r:" + (PK.r || 0) : "PK:mula";
    if (/(data|kuota|internet|line).{0,15}(cepat|selalu|asyik|selalu je|mudah) (habis|abis)|(habis|abis) data (cepat|awal)|data (tak|x) (cukup|cukop)|tak cukup data/.test(s)) return "PK:x:data";
    if (/ganti (wifi|unifi|time|maxis fibre|internet rumah|broadband)|(wifi|internet) rumah|broadband|tak nak (unifi|wifi)|tanpa wifi|modem/.test(s)) return "PK:x:rumah";
    if (/live (tiktok|fb|facebook|shopee)|tiktok live|buat live|jual online|bisnes online|upload video|content creator|buat content/.test(s) && !/eastel/.test(s)) return "PK:x:live";
    if (/kelas online|belajar online|online class|assignment|zoom|google meet|student|pelajar|universiti|kolej|sekolah/.test(s) && /pelan|plan|data|internet|sesuai|guna|cukup/.test(s)) return "PK:x:belajar";
    var m = s.match(/\bez\s?(15|35|50|68|98|365d?|day|week|plus|roamplus|roam plus|yearz?)\b/g);
    if (m) {
      var ks = m.map(function (x) { x = x.replace(/\s/g, "").toUpperCase(); return x === "EZ365" ? "EZ365D" : x === "EZYEAR" ? "EZYEARZ" : x; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
      if (ks.length >= 2 && PLAN[ks[0]] && PLAN[ks[1]]) return "PK:b:" + ks[0] + "-" + ks[1];
      if (ks.length === 1 && !/order|beli|nak ambil|daftar/.test(s)) return "PK:i:" + ks[0];
    }
    var gb = s.match(/(\d{1,4})\s*(gb|giga)/), trip = /singapura|singapore|\bsg\b|indonesia|indon|batam|bali|thailand|siam|hatyai|hat yai|bangkok|roaming|oversea|luar negara/.test(s);
    var pelan = PK_SESUAI.test(s) || /pelan|plan|pakej|cukup ke|cukup tak|sesuai/.test(s);
    if (gb && /guna|pakai|habis|perlu|nak|sebulan|bulan|cukup|sesuai|pelan|plan/.test(s) && !/komisen|bonus/.test(s)) {
      PK = { d: Math.max(1, +gb[1]), h: /hotspot|laptop|tv\b|tethering/.test(s) ? 200 : 0, r: trip ? 2 : 0 };
      if (PK.d <= 15 && /sehari|1 hari|harian/.test(s)) return "PK:i:EZDAY";
      return "PK:r:" + PK.r;
    }
    if (PK_SESUAI.test(s)) {
      if (/gaming|game|streaming|netflix|tegar/.test(s)) { PK = { g: "tegar", h: 0, r: trip ? 2 : 0 }; return "PK:r:" + PK.r; }
      if (/wfh|kerja dari rumah|hotspot|laptop|tv\b|ganti (wifi|unifi|internet rumah)/.test(s)) { PK = { g: "hotspot", h: 200, r: trip ? 2 : 0 }; return "PK:r:" + PK.r; }
      if (/mak|ayah|parents|warga emas|orang tua|atuk|nenek|anak|budak/.test(s)) { PK = { g: "ringan", h: 0, r: trip ? 2 : 0 }; return "PK:r:" + PK.r; }
      if (trip) { PK = { g: "berat", h: 0, r: 2 }; return "PK:r:2"; }
      return "PK:mula";
    }
    if (pelan && trip) { PK = { g: "berat", h: 0, r: 2 }; return "PK:r:2"; }
    return null;
  }
  /* ===== tamat Pakar Pelan ===== */

  /* ===== ESS: Sales Closing Playbook. ASK → UNDERSTAND → MATCH → CLOSE. Jangan menang hujah, bantu prospek buat keputusan. Ayat pendek, tak terdesak, ada hala tuju closing. ===== */
  var PB = { step: "", plan: "" };
  var PETA = "https://www.u.com.my/en/personal/support/coverage-map";
  function pbPlan() { return PB.plan || PK.hasil || "EZ35"; }
  function pbWA(t) { return wa("Salam " + NAMA + ", saya dari page Eastel. " + t); }
  var BIL_BTN = [["Bawah RM35", "PB:bil:30"], ["Dalam RM50", "PB:bil:50"], ["Dalam RM60", "PB:bil:60"], ["RM80 ke atas", "PB:bil:80"], ["🤷 Tak pasti", "PK:mula"]];
  var RINGKAS = { EZ15: "30GB untuk 15 hari", EZ35: "200GB + 100GB hotspot untuk 30 hari", EZ50: "500GB + hotspot penuh untuk 30 hari", EZ68: "700GB + hotspot penuh untuk 30 hari", EZ98: "999GB + hotspot penuh untuk 30 hari" };
  function nodPlay(k) {
    var a = k.split(":"), t = a[1], v = a[2] || "";
    PB.step = "";
    /* 1. Tanya harga sahaja: jawab ringkas, terus tanya keperluan */
    if (t === "harga") return { m: ["Simkad <b>RM10</b> + pos RM8 (Semenanjung) atau RM16 (Sabah & Sarawak). Pelan bulanan dari <b>RM35</b> (200GB, 30 hari).", "Untuk saya cadangkan pelan yang sesuai, sekarang biasa bayar berapa sebulan untuk telefon?"], b: BIL_BTN };
    /* Value closing ikut bil */
    if (t === "bil") {
      var bil = +v || 0; DIA.v = bil; PB.step = "guna";
      var m1 = bil > 35 ? "Kalau bil sekarang RM" + bil + ", <b>EZ35 RM35</b> boleh jimat <b>RM" + (bil - 35) + " sebulan</b>, jika keperluan penggunaan sama." : "Bil awak dah rendah 👍 Dengan harga hampir sama, <b>EZ35 RM35</b> bagi 200GB + call tanpa had, dan data tak habis dibawa ke bulan depan.";
      return { m: [m1, "Awak banyak guna data pada telefon sahaja, atau kongsi hotspot dengan laptop juga?"], b: [["📱 Telefon sahaja", "PB:match:EZ35"], ["💻 Hotspot kadang-kadang", "PB:match:EZ35:h"], ["🔥 Hotspot banyak", "PB:match:EZ50"]] };
    }
    if (t === "hs") {
      PB.step = "guna";
      return { m: ["Boleh. <b>EZ35</b> ada hotspot 100GB, <b>EZ50</b> ke atas hotspot penuh.", "Awak selalu guna hotspot untuk laptop juga?"], b: [["Kadang-kadang", "PB:match:EZ35:h"], ["Selalu, banyak", "PB:match:EZ50"], ["Tak guna", "PB:match:EZ35"]] };
    }
    /* MATCH: satu pelan terbaik, kemudian semak coverage + pilih nombor */
    if (t === "match") {
      PB.plan = v || pbPlan(); PK.hasil = PB.plan; PB.step = "nombor";
      var p = PLAN[PB.plan];
      return { m: ["Kalau begitu, <b>" + PB.plan + " RM" + p.h + "</b> paling sesuai: " + RINGKAS[PB.plan] + "." + (DIA.v && DIA.v - p.h >= 5 ? " Jimat RM" + (DIA.v - p.h) + " sebulan berbanding bil sekarang." : ""), "Kita semak coverage kawasan awak dahulu. Kalau sesuai, awak nak <b>kekalkan nombor lama</b> atau <b>ambil nombor baru</b>?"],
        b: [["🔁 Kekal nombor lama", "PB:mnp"], ["🆕 Nombor baru", "PB:baru"], ["📶 Semak coverage dulu", "PB:cov"], ["❓ Kenapa pelan ni?", "PK:why"]] };
    }
    /* 6. Takut tukar nombor / MNP */
    if (t === "takutno") return { m: ["Tak perlu buang nombor lama. Ada pilihan <b>MNP</b> untuk kekalkan nombor sedia ada, tertakluk kepada kelayakan dan syarat port-in.", "Awak nak kekalkan nombor sekarang? Kalau ya, saya boleh terangkan prosesnya."], b: [["✅ Ya, nak kekal nombor", "PB:mnp"], ["🆕 Nombor baru pun ok", "PB:baru"]] };
    if (t === "mnp") return { m: ["Boleh, kita guna proses <b>MNP</b> (port-in), tertakluk kepada kelayakan:", "1️⃣ Pastikan tiada bil tertunggak dengan telco lama" + NB + "2️⃣ Dapatkan simkad Eastel RM10" + NB + "3️⃣ Dalam Eastel App, pilih <b>Port In</b>, buat eKYC & pilih pelan" + NB + "4️⃣ Guna SIM lama dulu sampai dapat SMS berjaya, biasanya 2 hari bekerja", "Kalau dah bersedia, saya bantu uruskan pendaftaran. Nak mulakan sekarang?"],
      b: [["✅ Ya, bantu saya daftar", "t_order"], ["💬 WhatsApp " + NAMA, pbWA("Saya nak pelan " + pbPlan() + " dan kekalkan nombor lama (MNP). Boleh bantu?"), 1], ["❓ Ada soalan lagi", "PB:soalan"]] };
    if (t === "baru") return { m: ["Senang je untuk nombor baru: dapat simkad RM10, masukkan SIM, <b>Activate SIM</b> dalam Eastel App (imbas IC & wajah), pilih " + pbPlan() + ", restart telefon. Siap.", "Kalau dah bersedia, saya bantu uruskan pendaftaran. Nak mulakan sekarang?"],
      b: [["✅ Ya, bantu saya daftar", "t_order"], ["💬 WhatsApp " + NAMA, pbWA("Saya nak pelan " + pbPlan() + " dengan nombor baru. Boleh bantu?"), 1], ["❓ Ada soalan lagi", "PB:soalan"]] };
    /* 2. Kata mahal / minta kurang: turunkan pilihan, bukan diskaun */
    if (t === "mahal") {
      var cur = pbPlan();
      if (PLAN[cur] && PLAN[cur].h > 35) return { m: ["Faham. Kalau nak lebih jimat, <b>EZ35</b> pun ada 200GB untuk 30 hari. Tak perlu ambil RM" + PLAN[cur].h + " kalau penggunaan tak banyak.", "RM35 lebih selesa dengan bajet awak?"], b: [["👍 Ya, EZ35", "PB:match:EZ35"], ["Kekal " + cur, "PB:match:" + cur], ["Nak lagi rendah", "PB:rendah"]] };
      return { m: ["Faham. Harga pelan ditetapkan Eastel, tapi kita boleh pilih ikut bajet. <b>EZ35 RM35</b> tu lebih kurang <b>RM1.17 sehari</b> untuk 200GB + call tanpa had.", "Pilihan mana lebih selesa dengan bajet awak?"], b: [["👍 EZ35 RM35", "PB:match:EZ35"], ["Nak lagi rendah", "PB:rendah"]] };
    }
    if (t === "rendah") return { m: ["Pilihan lebih rendah:", "• <b>EZ15 RM15</b>: 30GB, call tanpa had, 15 hari" + NB + "• <b>EZWEEK RM7</b>: 10GB, 7 hari" + NB + "• <b>EZ365D RM240</b>: 240GB setahun (≈RM20 sebulan), 30 minit call", "Kita pilih ikut penggunaan awak, bukan ikut harga semata-mata. Awak guna data banyak atau sikit je?"], b: [["Sikit je", "PB:match:EZ15"], ["Sederhana", "PB:match:EZ35"], ["🎯 Bantu saya pilih", "PK:mula"]] };
    /* 3. Dah ada telco lain: jangan burukkan, cari ruang jimat */
    if (t === "telco") { PB.step = "bil"; return { m: ["Baguslah kalau servis sekarang memuaskan 👍", "Cuma boleh saya tahu, berapa yang awak bayar sebulan sekarang?"], b: BIL_BTN }; }
    /* 4. Takut coverage: semak, bukan janji kosong */
    if (t === "cov") { PB.step = "kawasan"; return { m: ["Coverage bergantung pada lokasi dan keadaan rangkaian.", "Boleh bagi nama taman atau kawasan? Saya bantu semak dahulu."], b: [["🗺️ Semak sendiri di peta liputan", PETA, 1]] }; }
    if (t === "kawasan") return { m: ["Terima kasih. Untuk <b>" + v + "</b>, awak boleh semak terus di peta liputan rangkaian, atau saya hantar kawasan ni kepada " + NAMA + " untuk disemakkan.", "Kalau hasil semakan sesuai dengan kawasan awak, kita boleh teruskan pendaftaran. Cara paling selamat: cuba 1 simkad RM10 dulu."],
      b: [["🗺️ Buka peta liputan", PETA, 1], ["💬 Minta " + NAMA + " semak", pbWA("Boleh tolong semak coverage Eastel di " + v + "?"), 1], ["🛒 Cuba 1 simkad RM10", ORDER, 1]] };
    /* 5. Nak fikir dulu: kenal pasti halangan sebenar */
    if (t === "fikir") return { m: ["Boleh 😊 Saya cuma nak pastikan, awak masih pertimbangkan dari segi <b>harga</b>, <b>coverage</b> atau <b>proses pertukaran</b>?", "Saya bantu selesaikan dulu perkara yang awak risaukan. Lepas itu awak boleh buat keputusan dengan lebih yakin."], b: [["💰 Harga", "PB:mahal"], ["📶 Coverage", "PB:cov"], ["🔁 Proses pertukaran", "PB:takutno"], ["Lain-lain", "PB:soalan"]] };
    /* 7. Kuat guna internet */
    if (t === "kuat") return { m: ["Kalau penggunaan tinggi, <b>EZ50</b> dengan 500GB dan hotspot penuh mungkin lebih sesuai.", "Awak banyak guna data pada telefon sahaja, atau kongsi hotspot dengan laptop juga?"], b: [["📱 Telefon sahaja", "PB:match:EZ50"], ["💻 Kongsi hotspot juga", "PB:match:EZ50:h"], ["🔥 Lebih 500GB sebulan", "PB:match:EZ68"]] };
    /* 8. Takut menyesal / takut tak laju */
    if (t === "risiko") return { m: ["Saya faham. Sebab itu saya lebih suka semak coverage dan keperluan penggunaan dahulu sebelum cadangkan pelan.", "Kita semak kawasan dahulu. Tak perlu buat keputusan sebelum awak betul-betul yakin."], b: [["📶 Semak kawasan saya", "PB:cov"], ["🛒 Cuba 1 simkad RM10 dulu", ORDER, 1]] };
    /* 10. Gaji belum masuk: hormati, jangan paksa */
    if (t === "gaji") return { m: ["Tak mengapa. Urusan keluarga dan komitmen lain perlu didahulukan. Nanti bila dah bersedia, kita tengok pelan yang sesuai dengan bajet.", "Awak nak " + NAMA + " follow-up semula selepas gaji masuk?"], b: [["✅ Ya, follow-up saya", pbWA("Boleh follow-up saya selepas gaji masuk untuk pelan Eastel?"), 1], ["Tak apa, nanti saya datang balik", "PB:tutup"]] };
    /* 9. Senyap / seen: follow-up tanpa mengejar */
    if (t === "senyap" && /^(b_|s_|biz|t_join|t_income|t_apa)/.test(DIA.lastK || "")) return { m: ["Hi, saya follow-up ringkas ya 😊 Masih berminat nak tahu pasal bisnes Eastel, atau saya tutup dulu pertanyaan ini?"], b: [["Masih berminat", "bizNilai"], ["Tutup dulu", "PB:tutup"]] };
    if (t === "senyap") return { m: ["Hi, saya follow-up ringkas ya 😊 Masih berminat nak bandingkan pelan internet, atau saya tutup dulu pertanyaan ini?"], b: [["Masih berminat", "PB:minat"], ["Tutup dulu", "PB:tutup"]] };
    if (t === "minat") return { m: ["Bagus! Saya bantu pilih ikut bajet.", "Sekarang biasa bayar berapa sebulan untuk telefon?"], b: BIL_BTN };
    if (t === "tutup") return { m: ["Baik, terima kasih sudi singgah 🙏 Bila-bila nak tanya, saya ada 24 jam."], b: [] };
    /* Question closing */
    if (t === "soalan") return { m: ["Apa lagi yang awak nak tahu sebelum kita teruskan? Taip je di bawah."], b: [["📶 Coverage", "PB:cov"], ["💰 Harga & pos", "k_harga"], ["⏱ Berapa lama sampai?", "k_sampai"], ["💬 WhatsApp " + NAMA, pbWA("Saya ada soalan sebelum daftar."), 1]] };
    return null;
  }
  var TELCO = /maxis|celcom|digi|hotlink|unifi|u ?mobile|\byes\b|tune ?talk|xox|redone|yoodo|ookyo|telco (lain|sekarang)|line lain/;
  function playTeka(raw) {
    var s = raw.toLowerCase().replace(/\s+/g, " ").trim(), LK = DIA.lastK || "";
    var bizCtx = /modal|join|sertai|bisnes|business|komisen|ahli|downline|upline/.test(s) || (/^(b_|s_|biz|t_join|t_income|t_apa|BZ:)/.test(LK) && !/harga|simkad|\bsim\b|pelan|plan|coverage|liputan|nombor|data|\bgb\b|hotspot|\bbil\b/.test(s));
    /* jawapan berkonteks */
    if (PB.step === "kawasan" && s.length <= 60 && !/\?/.test(s) && !/harga|order|bisnes|tak nak/.test(s)) return "PB:kawasan:" + raw.trim().slice(0, 50).replace(/:/g, " ");
    if ((PB.step === "bil" || /^PB:(harga|telco|minat)/.test(LK)) && /\d{2,3}/.test(s)) return "PB:bil:" + s.match(/(\d{2,3})/)[1];
    if (PB.step === "guna" && !/coverage|liputan|kawasan|nombor|mahal|harga|bisnes|modal/.test(s)) {
      if (/hotspot/.test(s) && /\?|boleh (ke|tak)|ada (ke|tak)/.test(s)) return "PB:hs";
      if (/banyak|selalu|kerap|byk|tiap hari/.test(s)) return "PB:match:EZ50";
      if (/hotspot|laptop|kadang|sesekali|sikit|\bya\b|\byes\b|\bye\b/.test(s)) return "PB:match:EZ35:h";
      if (/telefon|phone|\bhp\b|sahaja|\bje\b|\btak\b|tidak|^x$/.test(s)) return "PB:match:EZ35";
    }
    if (/^(PB:match|PK:r|PK:x)/.test(LK) && /^(kenapa|knp|why|sebab apa|apasal|kenape|asal)/.test(s)) return "PK:why";
    if (/^PB:(mnp|baru)/.test(LK) && /^(ya|ye|yes|ok|okay|boleh|jom|nak|set|baik|bersedia|sedia)\b/.test(s)) return "t_order";
    if (PB.step === "nombor") { if (/kekal|lama|sama|mnp|port/.test(s)) return "PB:mnp"; if (/baru|new/.test(s)) return "PB:baru"; }
    if (bizCtx) return null;
    /* 10 gaji */
    if (/gaji (belum|tak|x|blm) (masuk|msk)|tunggu gaji|lepas gaji|takde duit|tak ada duit|xde duit|tiada duit|duit (tak|x) cukup|bajet (tak|x) cukup|sesak/.test(s)) return "PB:gaji";
    /* 5 fikir dulu */
    if (/fikir dulu|fikir dahulu|nak fikir|tengok dulu|tgk dulu|nanti (dulu|saya|la)|bincang (dengan|dgn)|tanya (suami|isteri|wife|husband|mak|ayah)|later|lain kali|tak (sure|pasti) lagi/.test(s)) return "PB:fikir";
    /* 6 takut nombor hilang */
    if (/nombor (lama )?(hilang|kena tukar|bertukar|berubah)|(tak|x) nak tukar nombor|kekal(kan)? nombor|nombor (kekal|sama)|nombor lama (boleh|macam)/.test(s)) return "PB:takutno";
    /* 4 coverage */
    if (/coverage|liputan|line (ok|okay|bagus|kuat|laju)|signal|siknal|kawasan (rumah )?saya|rumah saya (ada|boleh|dapat)/.test(s)) return "PB:cov";
    /* 8 takut / risau */
    if (/takut|menyesal|risau|ragu|was.?was|tak yakin|x yakin|internet (tak|x) laju|lembap/.test(s)) return "PB:risiko";
    /* 2 mahal / kurang */
    if (/mahal|boleh kurang|kurang (lagi|sikit|harga)|diskaun|discount|potong harga|murah (lagi|sikit)|tak mampu/.test(s)) { var hp = s.match(/rm ?(\d{2})\b/); if (hp) { for (var pk2 in PLAN) if (PLAN[pk2].h === +hp[1]) PB.plan = pk2; } return "PB:mahal"; }
    /* 3 telco lain */
    if (/(dah|sudah|tengah|sedang) (ada|pakai|guna|pakai line|langgan)/.test(s) && TELCO.test(s) || /puas hati (dengan|dgn) (line|telco)|line (sekarang|saya) (dah )?(ok|bagus|okay)/.test(s)) return "PB:telco";
    /* 7 kuat guna */
    if (/kuat guna|guna (banyak|byk)|heavy user|(data|internet|kuota) (selalu|cepat|asyik) (habis|abis)/.test(s)) return "PB:kuat";
    /* 1 harga sahaja */
    if (/^(berapa |brp |hrg |harga )?(harga|price|brp|berapa)( dia| ya| eh)?\??$|(berapa|brp|brape) (harga|rm) ?(sim|simkad|internet|eastel|pelan|plan)?|harga (sim|simkad|internet|eastel|pelan)/.test(s) && !/pos|postage|hantar|ez\d/.test(s)) return "PB:harga";
    return null;
  }
  /* ===== tamat Playbook ===== */

  /* ===== ESS: Business User Direct Closing Playbook. Jual penyelesaian kepada masalah prospek, bukan terus jual pakej RM53. Jujur, tiada janji pendapatan. ===== */
  var BZ = { jenis: "" };
  var PELUANG_URL = (function () { try { return new URL(PELUANG, location.href).href; } catch (e) { return location.href; } })();
  var BZ_DAFTAR = [["✅ Ya, bantu saya daftar", "t_join"], ["📋 Terangkan setup dulu", "b_mula"]];
  function bzWA(t) { return wa("Salam " + NAMA + ", saya dari page Eastel. " + t); }
  function nodBiz(k) {
    var a = k.split(":"), t = a[1], v = a[2] || "";
    var LANJUT2 = [["🙈 Tak pandai menjual", "BZ:malu"], ["⏰ Takut tak sempat", "BZ:sibuk"]];
    /* 18. Kenal motivasi dulu, jangan guna skrip sama untuk semua */
    if (t === "profil") return { m: ["Bagus! Sebelum saya terangkan, boleh saya tahu awak sekarang bekerja, suri rumah, pelajar atau ada bisnes sendiri?", "Saya nak faham keadaan awak dahulu. 😊"],
      b: [["🏛️ Kerja kerajaan", "BZ:p:kerajaan"], ["🏢 Kerja swasta", "BZ:p:swasta"], ["🛵 Rider", "BZ:p:rider"], ["🏡 Ejen hartanah", "BZ:p:hartanah"], ["🤝 Ejen takaful", "BZ:p:takaful"], ["💧 Ejen Coway/Cuckoo", "BZ:p:coway"], ["🚗 Sales kereta baru", "BZ:p:keretabaru"], ["🚙 Kereta terpakai", "BZ:p:keretapakai"], ["🏠 Suri rumah", "BZ:p:suri"], ["🎓 Pelajar", "BZ:p:pelajar"], ["💼 Ada bisnes sendiri", "BZ:p:usahawan"], ["🙈 Saya introvert", "BZ:malu"], ["Nak tahu dulu", "bizNilai"]] };
    if (t === "p") {
      BZ.jenis = v;
      var LANJUT = [["Ya, tapi tak pandai menjual", "BZ:malu"], ["Ya, tapi takut tak sempat", "BZ:sibuk"], ["Ya, modal berapa?", "BZ:modal"]];
      var PJ = {
        rider: ["Kerja rider memang kena banyak bergerak untuk dapat pendapatan. 🛵 Pernah terfikir nak bina satu sumber pendapatan tambahan yang boleh diusahakan waktu lapang?", "Biasanya awak buat rider sepenuh masa atau part-time?", ["Sepenuh masa", "Part-time"]],
        suri: ["Urus rumah dan anak pun sebenarnya satu kerja besar. 🏠 Kalau ada peluang bisnes dari rumah secara fleksibel, awak berminat nak cuba?", "Awak lebih selesa buat semuanya melalui WhatsApp atau media sosial?", ["WhatsApp", "Media sosial"]],
        kerajaan: ["Kerja tetap memang satu kelebihan. 🏛️ Kalau ada peluang bina pendapatan sampingan di luar waktu kerja, pernah terfikir nak cuba?", "Awak cari pendapatan tambahan untuk simpanan, keluarga atau komitmen bulanan?", ["Simpanan", "Keluarga", "Komitmen bulanan"]],
        swasta: ["Kerja swasta kadang-kadang masa pun terhad. 🏢 Kalau ada bisnes yang boleh diusahakan lepas waktu kerja, itu ke yang awak cari?", "Awak biasanya ada masa lapang waktu malam atau hujung minggu?", ["Waktu malam", "Hujung minggu"]],
        hartanah: ["Awak dah biasa cari prospek dan follow-up pelanggan. 🏡 Menarik juga kalau kemahiran networking tu boleh bina satu lagi sumber pendapatan.", "Awak sekarang aktif buat hartanah sepenuh masa atau sambilan?", ["Sepenuh masa", "Sambilan"]],
        takaful: ["Sebagai ejen takaful, awak dah ada pengalaman bina hubungan dengan pelanggan. 🤝 Pernah terfikir nak tambah satu lagi produk keperluan harian dalam networking awak?", "Awak lebih banyak dapat pelanggan melalui referral atau media sosial?", ["Referral", "Media sosial"]],
        coway: ["Awak dah biasa berurusan dengan pelanggan dan buat follow-up. 💧 Kalau boleh kembangkan networking dengan satu lagi produk yang orang guna setiap bulan, menarik tak?", "Awak aktif cari pelanggan baru setiap bulan?", ["Ya, aktif", "Kadang-kadang"]],
        keretabaru: ["Sales kereta memang perlukan networking yang kuat. 🚗 Selain jual kereta, boleh bina satu lagi sumber pendapatan melalui pelanggan dan kenalan yang awak dah ada.", "Awak banyak dapat prospek daripada referral atau iklan?", ["Referral", "Iklan"]],
        keretapakai: ["Bisnes kereta terpakai memang kena sentiasa cari pembeli. 🚙 Kalau ada peluang tambah satu aktiviti bisnes yang boleh dibuat melalui WhatsApp, awak terbuka nak tengok?", "Awak urus jualan sendiri atau kerja dengan syarikat?", ["Urus sendiri", "Dengan syarikat"]],
        usahawan: ["Awak dah ada pengalaman berniaga. 💼 Mungkin menarik untuk tambah satu lagi cabang bisnes yang diurus guna sistem digital, sebab pelanggan awak pun perlukan internet setiap bulan.", "Awak sekarang lebih fokus kepada jualan produk atau servis?", ["Produk", "Servis"]]
      };
      if (PJ[v]) return { m: [PJ[v][0], PJ[v][1]], b: PJ[v][2].map(function (x) { return [x, "BZ:p2:" + v]; }) };
      if (v === "pelajar") return { m: ["Faham. Jadi awak nak pengalaman bisnes sebenar yang fleksibel dengan jadual kelas, betul? (Umur 18 tahun ke atas boleh daftar sebagai Eastelpreneur.)"], b: LANJUT };
    }
    /* 1. Bisnes apa ni */
    if (t === "apa") return { m: ["Ini bisnes membantu orang mendapatkan pelan internet yang sesuai, sambil membina rangkaian pengguna. Kita gunakan sistem untuk urus prospek, content dan follow-up, jadi bukan perlu buat semuanya sendiri.", "Kalau saya tunjukkan bagaimana sistem ini berfungsi, awak berminat nak mula sebagai Business User?"], b: [["✅ Ya, tunjuk", "bizNilai"], ["🙋 Sesuai ke dengan saya?", "BZ:profil"]] };
    /* 2. Sibuk kerja */
    if (t === "sibuk") return { m: ["Faham. Sebab itu kita gunakan sistem untuk bantu urus prospek, bahan promosi dan follow-up. Awak boleh susun aktiviti ikut masa lapang.", "Kalau boleh mulakan secara part-time tanpa tinggalkan kerja sekarang, awak nak saya bantu tunjuk cara bermula?"], b: [["✅ Ya, tunjuk cara", "BZ:setup"], ["Tapi saya tak pandai menjual", "BZ:malu"]] };
    /* 3. Introvert, malu menjual */
    if (t === "malu") return { m: ["Tak semua orang perlu pandai bercakap. Awak boleh bermula dengan content, WhatsApp dan sistem follow-up. Kita belajar satu demi satu.", "Awak lebih selesa bermula melalui WhatsApp berbanding bercakap depan orang?"], b: [["👍 Ya, WhatsApp lebih selesa", "BZ:setup"], ["Takut kena buat LIVE", "BZ:live"], ["💵 Modal berapa?", "BZ:modal"]] };
    /* 4. Tiada pengalaman */
    if (t === "baru") return { m: ["Tak mengapa. Kita tak jangkakan awak terus mahir. Ada panduan, skrip, bahan promosi dan sokongan team untuk bantu awak belajar.", "Kalau ada panduan langkah demi langkah, awak bersedia belajar dari asas?"], b: [["✅ Ya, bersedia", "BZ:setup"], ["💵 Modal berapa?", "BZ:modal"]] };
    /* 5. Modal: angka jelas, termasuk komitmen bulanan */
    if (t === "modal") return { m: ["Modal permulaan Business User ialah <b>RM53</b> sekali bayar (RM10 simkad, RM8 pos, RM35 pelan bulan pertama). Sabah & Sarawak RM61 sebab pos RM16.", "Selepas itu ada komitmen reload talian sendiri <b>RM35 sebulan</b>. Tiada yuran tersembunyi.", "Kalau struktur kos ini sesuai dengan bajet awak, nak saya bantu proses pendaftaran?"], b: [["✅ Ya, bantu saya daftar", "t_join"], ["🎁 Apa saya dapat?", "b_dapat"], ["RM53 rasa mahal", "BZ:mahal"]] };
    if (t === "mahal") return { m: ["Faham, bajet memang penting. RM53 tu sekali sahaja, dan RM35 di dalamnya ialah pelan internet untuk talian awak sendiri.", "Kalau awak jadikan Eastel talian utama, RM35 sebulan tu menggantikan bil telefon sedia ada, bukan kos tambahan.", "Bila dikira begitu, dah lebih jelas atau masih rasa berat?"], b: [["Dah jelas, nak daftar", "t_join"], ["Masih berat", "BZ:berat"]] };
    if (t === "berat") return { m: ["Tak mengapa, jangan paksa diri. Komitmen keluarga perlu didahulukan. Bila dah bersedia, saya dan " + NAMA + " ada di sini."], b: [["💬 Minta " + NAMA + " follow-up nanti", bzWA("Saya berminat jadi Business User tapi belum bersedia lagi. Boleh follow-up saya nanti?"), 1]] };
    /* 6. Income: jangan janji, terangkan faktor */
    if (t === "income") {
      var m6 = ["Pendapatan bergantung pada jumlah pelanggan aktif, reload yang layak dan perkembangan rangkaian. Ada insentif pendaftaran dan komisen reload ikut struktur program. <b>Tiada jumlah pendapatan yang dijamin.</b>", "Awak nak saya tunjuk simulasi berdasarkan sasaran 5 pelanggan sebulan, supaya nampak bagaimana pengiraan dibuat?"];
      if (v === "besar") m6.unshift("Sasaran besar macam tu perlukan rangkaian yang besar dan masa. Saya tak nak janji angka.");
      return { m: m6, b: [["🧮 Ya, tunjuk simulasi", "s_kira"], ["📈 Komisen & bonus", "b_komisen"]] };
    }
    /* 7. Takut kena cari pelanggan seorang diri */
    if (t === "sendiri" && v === "janji") return { m: ["Saya tak boleh janjikan jualan, tetapi awak akan ada panduan, bahan promosi dan sokongan untuk belajar mencari pelanggan. Kita bina secara konsisten."], b: [["👍 Boleh juga", "BZ:mula"], ["📅 Tunjuk aliran kerja", "s_minggu"], ["Saya tak ramai kawan", "BZ:kenalan"]] };
    if (t === "mula") return { m: ["Kalau begitu, saya cadangkan kita mulakan dengan setup Business User.", "Awak bersedia nak saya bantu proses pendaftaran?"], b: BZ_DAFTAR.concat([["🤔 Masih ada yang menghalang", "BZ:halang"]]) };
    if (t === "sendiri") return { m: ["Bisnes tetap perlukan usaha mencari pelanggan, tetapi awak tak perlu bermula seorang diri. Ada sistem, bahan promosi, skrip dan komuniti sokongan untuk bantu perjalanan awak.", "Awak nak saya tunjuk aliran kerja seorang Business User, dari mula sampai dapat pelanggan pertama?"], b: [["📅 Ya, tunjuk aliran kerja", "s_minggu"], ["Saya tak ramai kawan", "BZ:kenalan"]] };
    /* 8. Tak ramai kenalan */
    if (t === "kenalan") return { m: ["Kita tak bergantung pada kawan sahaja. Boleh bina prospek melalui Facebook, TikTok, WhatsApp dan content yang menarik perhatian orang.", "Kalau kita gunakan content untuk tarik orang yang memang perlukan internet, awak rasa lebih mudah untuk bermula?"], b: [["👍 Ya, lebih mudah", "BZ:setup"], ["Tapi saya tak pandai LIVE", "BZ:live"]] };
    /* 9. Takut LIVE */
    if (t === "live") return { m: ["Tak wajib bermula dengan LIVE. Kita boleh gunakan posting, video pendek, WhatsApp dan sistem follow-up dahulu.", "Kalau tak perlu LIVE pun boleh mula bina prospek, awak nak cuba?"], b: [["✅ Nak cuba", "BZ:setup"], ["🧰 Alat apa yang dapat?", "s_alat"]] };
    /* 10. Pernah gagal / kena scam */
    if (t === "gagal") {
      var m10 = ["Saya faham. Kali ini saya cadangkan awak tengok dahulu bagaimana sistem, produk dan sokongan team berfungsi. Jangan masuk hanya sebab tertarik dengan janji pendapatan."];
      if (v === "scam") m10.push("Untuk rekod, Eastel diurus <b>Anchor Communications Sdn. Bhd.</b>, berlesen SKMM, dan program keahliannya disahkan patuh Syariah. Pendapatan datang daripada reload pelanggan sebenar, bukan yuran ahli.");
      m10.push("Boleh saya tunjuk apa yang awak akan dapat sebelum awak buat keputusan?");
      return { m: m10, b: [["🎁 Ya, tunjuk", "b_dapat"], ["🛡️ Ni skim ke?", "b_skim"]] };
    }
    /* 11. Tak suka kacau orang */
    if (t === "kacau") return { m: ["Kita tak perlu paksa sesiapa membeli. Kita kongsi maklumat dan bantu orang yang memang sedang mencari pilihan internet yang lebih sesuai.", "Awak lebih selesa bina bisnes dengan cara berkongsi informasi berbanding hard selling?"], b: [["👍 Ya, lebih selesa", "BZ:setup"], ["🧰 Alat apa yang dapat?", "s_alat"]] };
    /* 12. Sistem buat apa */
    if (t === "sistem") return { m: ["<b>EastelCore</b> membantu urus prospek, pelanggan, content dan follow-up. <b>Robot ESS</b> (saya 🤖) pula membantu menjawab soalan dan memberi panduan berkaitan produk serta bisnes, 24 jam dalam page awak sendiri.", "Kalau ada sistem yang bantu susun kerja harian, awak nak tengok bagaimana ia digunakan?"], b: [["✅ Ya, nak tengok", "s_alat"], ["💬 Minta " + NAMA + " tunjuk", bzWA("Boleh tunjuk cara guna EastelCore dan Robot ESS?"), 1]] };
    /* 13. Bincang dengan pasangan */
    if (t === "pasangan") return { m: ["Bagus, memang elok bincang bersama. Saya boleh berikan ringkasan modal, komitmen bulanan dan cara bisnes ini berjalan supaya pasangan awak pun jelas.", "Awak nak saya sediakan penerangan ringkas untuk dikongsi dengan pasangan?"], b: [["📝 Ya, sediakan", "BZ:ringkas"]] };
    if (t === "ringkas") {
      var R = "Ringkasan Business User Eastel\n• Modal sekali RM53 (RM10 simkad, RM8 pos, RM35 pelan bulan pertama). Sabah & Sarawak RM61.\n• Selepas itu reload talian sendiri RM35 sebulan. Tiada yuran tersembunyi.\n• Pendapatan: insentif pendaftaran dan komisen reload 3 level (13% + 3% + 8%), bergantung usaha. Tiada jaminan pendapatan.\n• Eastel diurus Anchor Communications Sdn. Bhd., berlesen SKMM. Program keahlian patuh Syariah.\n• Sokongan: panduan langkah demi langkah, skrip, bahan promosi dan team.\nInfo lanjut: " + PELUANG_URL;
      return { m: [R.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, NB), "Tekan butang di bawah untuk kongsi terus ke WhatsApp pasangan. Kalau ada soalan dari dia, saya sedia bantu. 😊"], b: [["📤 Kongsi ke WhatsApp", "https://wa.me/?text=" + encodeURIComponent(R), 1], ["✅ Dah setuju, nak daftar", "t_join"]] };
    }
    /* 14. Nak bukti */
    if (t === "p2") {
      var KAIT = { rider: "Bagus. Eastel boleh diusahakan dari telefon masa rehat, tak perlu tambah jam atas jalan.", suri: "Bagus. Semua boleh dibuat dari telefon, ikut masa anak-anak tidur atau waktu lapang.", kerajaan: "Faham. Eastel boleh diusahakan luar waktu kerja. 📌 Pastikan semak peraturan jabatan dan dapatkan kelulusan yang perlu dulu ya.", swasta: "Sesuai. Aktiviti boleh disusun ikut masa lapang tu, sikit-sikit tapi konsisten.", hartanah: "Kemahiran follow-up awak memang aset besar. Semua orang ada telefon, jadi setiap klien pun prospek yang berpotensi jimat bil.", takaful: "Kepercayaan klien yang awak dah bina tu sangat bernilai. Pelan telefon tu keperluan harian, jadi senang dibawa berbual.", coway: "Awak dah faham konsep pelanggan bulanan. Eastel pun sama, pendapatan dari reload bulanan pelanggan.", keretabaru: "Setiap pembeli kereta pun guna telefon setiap hari. Satu perbualan tambahan lepas jualan boleh bantu mereka jimat bil.", keretapakai: "Awak dah biasa berunding melalui WhatsApp. Kemahiran tu terus boleh guna dalam Eastel.", usahawan: "Eastel boleh jadi cabang tambahan tanpa ganggu bisnes sekarang, sebab ia diurus melalui sistem digital." }[v] || "Faham.";
      return { m: [KAIT, "Kalau model bisnes ni sesuai dengan masa dan kemampuan awak, saya boleh tunjuk proses pendaftaran. Awak nak kita mulakan?"], b: [["✅ Ya, jom mula", "t_join"], ["💵 Modal berapa?", "BZ:modal"], ["🤔 Menjadi ke bisnes ni?", "BZ:menjadi"]].concat(LANJUT2) };
    }
    if (t === "auto") return { m: ["Ada fungsi sistem yang bantu automasikan sebahagian kerja, macam saya jawab soalan prospek dan urus follow-up. 🤖", "Tapi pendapatan <b>bukan automatik</b>. Pelanggan dan aktiviti bisnes tetap diperlukan. Awak bersedia luangkan sedikit masa setiap hari?"], b: [["✅ Ya, sanggup", "BZ:setup"], ["⏰ Masa saya terhad", "BZ:sibuk"]] };
    /* 23. "Menjadi ke bisnes ni?" — jujur, masuk akal, tanya balik */
    if (t === "menjadi" && !v) return { m: [
        "Soalan paling bijak sebelum masuk mana-mana bisnes. 👍 Jawapan jujur saya: <b>menjadi untuk yang buat</b>, tak menjadi untuk yang daftar lepas tu simpan.",
        "Kenapa model ni masuk akal:<br>✅ Kita tawarkan benda yang orang memang bayar tiap bulan: data telefon. Tak perlu ubah tabiat sesiapa.<br>✅ Orang tukar sebab jimat. Contoh, bil RM60 jadi RM35. Senang nak cerita.<br>✅ Pendapatan dari reload berulang, bukan sekali jual.<br>✅ Modal RM53, dan line tu awak guna sendiri. Kalau belum jual pun, awak tetap dapat pelan 200GB.",
        "Saya tak janji angka. Yang tentukan hasil ialah konsisten kongsi sikit-sikit setiap hari dan ikut sistem.",
        "Boleh saya tanya, <b>\"menjadi\"</b> bagi awak tu macam mana? Nak tambah duit poket bulanan, atau bina pendapatan serius?"],
      b: [["💵 Tambah duit poket", "BZ:menjadi:poket"], ["🚀 Pendapatan serius", "BZ:menjadi:serius"], ["🤔 Kenapa ada orang gagal?", "BZ:menjadi:gagal"], ["🧮 Contoh kiraan", "s_kira"]] };
    if (t === "menjadi" && v === "poket") return { m: [
        "Sesuai sangat untuk mula. 😊 Setiap pelanggan yang reload RM35, awak dapat 13% iaitu <b>RM4.55 sebulan</b>, berulang selagi dia guna.",
        "Cara paling senang: mula dengan keluarga dan kawan rapat yang bil telefon mahal. Bantu mereka jimat dulu, duit poket datang kemudian.",
        "Sasaran pertama yang realistik: <b>5 orang</b>. Nak " + NAMA + " bantu awak mula?"],
      b: [["✅ Ya, saya nak mula", "t_join"], ["📅 Gerak kerja 4 minggu", "s_minggu"], ["🙈 Tapi tak pandai jual", "BZ:malu"]] };
    if (t === "menjadi" && v === "serius") return { m: [
        "Kalau serius, fokusnya bukan jual simkad seorang demi seorang, tapi <b>bina team Business User</b>. Komisen datang dari reload 3 level (13% + 3% + 8%).",
        "Ni kerja bina orang. Ambil masa berbulan, bukan seminggu. Yang serius biasanya ada 3 benda: rutin harian, belajar dari upline, dan tak berhenti di bulan pertama.",
        "Awak bersedia luangkan 30 hingga 60 minit sehari untuk 90 hari pertama?"],
      b: [["✅ Ya, saya komited", "t_join"], ["🧮 Kiraan 5 business user", "s_kira"], ["💬 Sembang dengan " + NAMA, bzWA("Saya serius nak bina pendapatan dengan Eastel. Boleh kita sembang?"), 1]] };
    if (t === "menjadi" && v === "gagal") return { m: [
        "Jujur, orang gagal sebab 3 benda:<br>1. Daftar, lepas tu tunggu orang datang sendiri.<br>2. Berhenti bulan pertama sebab belum nampak hasil.<br>3. Jual macam paksa sampai kawan lari.",
        "Semua tu boleh dielak. Awak dapat panduan step demi step, skrip WhatsApp siap, page sendiri dengan robot macam saya jawab soalan prospek 24 jam, dan " + NAMA + " bimbing terus.",
        "Antara 3 tu, yang mana paling awak risau?"],
      b: [["⏰ Takut tak konsisten", "BZ:sibuk"], ["🙈 Takut nampak memaksa", "BZ:kacau"], ["👥 Takut tak dapat pelanggan", "BZ:sendiri"], ["✅ Tak risau, jom mula", "t_join"]] };
    if (t === "bukti") return { m: ["Ada perkongsian aktiviti dan pengalaman ahli team. Saya lebih suka tunjuk proses sebenar daripada sekadar tunjuk angka pendapatan.", "Awak nak tengok contoh perjalanan seorang ahli, daripada mula belajar sampai mula mendapatkan pelanggan?"], b: [["📅 Ya, tunjuk perjalanan", "s_minggu"], ["💬 Minta " + NAMA + " tunjuk testimoni", bzWA("Boleh tunjuk pengalaman sebenar ahli team?"), 1]] };
    /* 15. Yakin tapi bertangguh */
    if (t === "tangguh") return { m: ["Bagus. Daripada sekadar simpan niat, kita boleh mula dengan fahamkan setup dan langkah pertama dahulu.", "Kalau semua kos dan penerangan dah jelas, awak nak saya bantu daftarkan sekarang?"], b: BZ_DAFTAR.concat([["🤔 Masih ada yang menghalang", "BZ:halang"]]) };
    /* 16. Closing pilihan + keyakinan */
    if (t === "setup") return { m: ["Awak tak perlu tunggu sampai pandai semuanya. Yang penting faham proses dan bersedia belajar.", "Awak lebih suka saya terangkan setup dahulu, atau terus bantu proses pendaftaran?"], b: [["📋 Terangkan setup dulu", "b_mula"], ["✅ Terus bantu daftar", "t_join"], ["🤔 Masih ada yang menghalang", "BZ:halang"]] };
    if (t === "halang") return { m: ["Selepas semua yang kita bincangkan, apa yang masih menghalang awak daripada bermula?"], b: [["💵 Modal", "BZ:mahal"], ["⏰ Masa", "BZ:sibuk"], ["🙈 Tak pandai menjual", "BZ:malu"], ["👥 Takut tak dapat pelanggan", "BZ:sendiri"], ["💑 Nak bincang pasangan", "BZ:pasangan"], ["🛡️ Takut kena tipu", "BZ:gagal:scam"]] };
    return null;
  }
  function bizTeka(raw) {
    var s = raw.toLowerCase().replace(/\s+/g, " ").trim(), LK = DIA.lastK || "";
    var ctx = /^(b_|s_|biz|t_join|t_income|t_apa|BZ:)/.test(LK) || /bisnes|business|join|sertai|side income|income|pendapatan|eastelpreneur|downline|ahli/.test(s);
    if (/pelan|plan|gb\b|hotspot|coverage|liputan|simkad sahaja/.test(s) && !/bisnes|business|join|income/.test(s)) return null;
    if (/menjadi ke|(bisnes|business|benda|ni|ini) (ni |ini )?(menjadi|jadi|berhasil|jalan) ke|jadi ke (buat|join|bisnes|business)|berbaloi ke|worth (it )?ke|real ke (bisnes|business|ni)|(bisnes|business) (ni )?(real|betul) ke|betul ke (boleh )?(dapat duit|untung|berjaya)|boleh (ke )?berjaya ke|berjaya ke (buat|join)|ada (orang|yang) (betul.?betul )?(dapat|untung) ke|confirm (ke )?(dapat|jadi)|berpotensi ke/.test(s) && !/pelan|plan|coverage|liputan|line\b/.test(s)) return "BZ:menjadi";
    if (/(saya|aku|sy|i)\b.{0,15}(rider|grab|foodpanda|food ?panda|lalamove|shopee ?food|ejen hartanah|agent hartanah|property agent|hartanah|real estate|ejen takaful|takaful|insurans|ejen coway|coway|cuckoo|jual kereta|sales kereta|car sales|kereta terpakai|kereta 2nd|recond|car dealer)/.test(s) || /^(rider|ejen hartanah|ejen takaful|takaful|coway|cuckoo|sales kereta|jual kereta|kereta terpakai)$/.test(s)) {
      return "BZ:p:" + (/rider|grab|panda|lalamove|shopee/.test(s) ? "rider" : /hartanah|property|real estate/.test(s) ? "hartanah" : /takaful|insurans/.test(s) ? "takaful" : /coway|cuckoo/.test(s) ? "coway" : /terpakai|2nd|recond|dealer/.test(s) ? "keretapakai" : "keretabaru");
    }
    if (/(income|pendapatan|duit|untung|bisnes|business).{0,15}(auto|automatik|pasif|passive|sendiri masuk|tidur pun)|(auto|automatik|pasif|passive) (income|pendapatan)/.test(s)) return "BZ:auto";
    if (/eastelcore|eastel core|robot ess (ni )?(apa|buat apa)|sistem (apa|ni apa|buat apa|tu apa)|apa sistem/.test(s)) return "BZ:sistem";
    if (/^BZ:p:(rider|suri|kerajaan|swasta|hartanah|takaful|coway|keretabaru|keretapakai|usahawan)$/.test(LK) && s.length <= 40 && !/\?|berapa|modal|menjadi|mlm|skim|tipu/.test(s)) return "BZ:p2:" + LK.split(":")[2];
    var YA = /^(hmm+ ?|emm+ ?|ok ?)?(ya|ye|yes|ok|okay|boleh|boleh juga|jom|nak|setuju|bersedia|sedia|baik|menarik|betul|a'ah|aah|sure)\b/;
    if (/^BZ:/.test(LK) && YA.test(s) && s.length <= 40 && !/\?|berapa|brp|apa|macam|camne|kenapa|bila|siapa|nanti|lain kali|tapi|cuma|tak\b/.test(s)) {
      var YM = { apa: "bizNilai", sibuk: "BZ:setup", malu: "BZ:setup", baru: "BZ:setup", income: "s_kira", sendiri: "s_minggu", kenalan: "BZ:setup", live: "BZ:setup", gagal: "b_dapat", kacau: "BZ:setup", sistem: "s_alat", pasangan: "BZ:ringkas", bukti: "s_minggu", tangguh: "t_join", setup: "t_join", modal: "t_join", mahal: "t_join", ringkas: "t_join" };
      var key = LK.split(":")[1]; if (LK === "BZ:sendiri:janji") return "BZ:mula";
      if (key === "p") return /tak pandai|tak reti|malu/.test(s) ? "BZ:malu" : /masa|sempat|sibuk/.test(s) ? "BZ:sibuk" : /modal/.test(s) ? "BZ:modal" : "BZ:setup";
      return YM[key] || "BZ:mula";
    }
    if (/tak pernah (buat |berniaga|ada )?(bisnes|business|niaga)|tiada pengalaman|takde pengalaman|xde pengalaman|tak ada pengalaman|tak boleh buat bisnes|takut tak (boleh|mampu) (buat|jalan)/.test(s)) return "BZ:baru";
    if (/kalau (saya )?(tak|x) dapat (customer|pelanggan|orang)/.test(s)) return "BZ:sendiri:janji";
    if (/kena scam|pernah (di)?tipu|kena tipu|serik/.test(s)) return "BZ:gagal:scam";
    if (/pernah (join|masuk|buat|cuba) (bisnes|business|mlm|benda)|bisnes (lain )?(tak menjadi|gagal|tak jadi)|pernah gagal/.test(s)) return "BZ:gagal";
    if (/bisnes apa|business apa|apa (bisnes|business) (ni|ini|ni sebenarnya)|(bisnes|business) (ni|ini) (apa|macam mana|camne)|macam mana (bisnes|business) (ni|ini)/.test(s)) return "BZ:apa";
    if (/(berapa|brp|brape).{0,12}(income|pendapatan|dapat|untung|gaji)|(income|pendapatan|untung) berapa|boleh dapat berapa|dapat berapa/.test(s) && !/\d+\s*(orang|pelanggan|ahli|user|customer)/.test(s)) return "BZ:income";
    if (/rm ?[1-9],?\d{3,}|[1-9]\d? ?k sebulan|boleh kaya|jutawan/.test(s) && /income|pendapatan|dapat|sebulan|nak/.test(s)) return "BZ:income:besar";
    if (/rm ?53/.test(s) && /mahal|berat|tak mampu/.test(s) || /modal.{0,15}(mahal|berat|tinggi)/.test(s)) return "BZ:mahal";
    if (/modal|kos (nak )?(join|mula|sertai|daftar)|berapa (nak )?(join|mula|sertai)|yuran (join|ahli)/.test(s)) return "BZ:modal";
    if (/cari (orang|customer|pelanggan|downline) sendiri|kena cari (orang|customer|pelanggan)|tak dapat (customer|pelanggan)|takut (kena |nak )?cari (orang|customer|pelanggan)/.test(s)) return "BZ:sendiri";
    if (/tak ramai (kawan|kenalan|member|orang)|kawan (sikit|tak ramai|tak ada)|kurang kawan|takde kawan|tak ada kawan|xde kawan|circle kecil/.test(s)) return "BZ:kenalan";
    if (/\blive\b|tiktok/.test(s) && /tak pandai|takut|malu|tak reti|x reti|kena|wajib|segan|tak berani/.test(s)) return "BZ:live";
    if (/kacau (orang|kawan|family|keluarga|saudara)|tak suka (paksa|kacau|jual kat)|segan (nak )?(ajak|jual)|takut (kawan|orang) (lari|marah|menyampah|block)|hard ?sell/.test(s)) return "BZ:kacau";
    if (/malu|introvert|segan|tak pandai (cakap|bercakap|promote|promosi|jual|menjual)|tak reti (jual|promote|cakap)|x pandai (jual|promote)/.test(s)) return "BZ:malu";
    if (/tak pernah (buat |berniaga|ada )?(bisnes|business|niaga)|tiada pengalaman|takde pengalaman|xde pengalaman|tak ada pengalaman|tak boleh buat bisnes|takut tak (boleh|mampu) (buat|jalan)/.test(s)) return "BZ:baru";
    if (/bukti|testimoni|testimonial|(siapa|ada orang|ada yang) (dah |yang )?berjaya|proof/.test(s) && ctx) return "BZ:bukti";
    if (!ctx) return null;
    if (/cadang|syor|recommend|nasihat|patut (ambil|join|buat)/.test(s)) return "BZ:setup";
    if (/bincang|tanya (suami|isteri|wife|husband|hubby|pasangan|mak|ayah|parents)|minta izin|izin (suami|isteri)/.test(s)) return "BZ:pasangan";
    if (/nanti (saya )?(join|daftar|masuk)|lain kali|bulan depan|menarik (juga|jugak)|nanti dulu|fikir dulu/.test(s)) return "BZ:tangguh";
    if (/kerja (full.?time|office|ofis|kerajaan|swasta)|sibuk|tak (sempat|ada masa)|xde masa|takde masa|penat/.test(s)) return "BZ:sibuk";
    if (/side income|income (tambahan|sampingan)|pendapatan (tambahan|sampingan)|duit (lebih|tambahan)|nak (buat )?bisnes|kerja sampingan|part.?time|tak tahu nak buat apa/.test(s)) return "BZ:profil";
    if (/^(ya|ye|yes|ok|okay|boleh|jom|nak|setuju|bersedia|sedia|boleh juga)\b/.test(s) && /^BZ:(modal|setup|tangguh|mahal)/.test(LK)) return "t_join";
    return null;
  }
  /* ===== tamat Business Playbook ===== */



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
    ["t_tq", ["terimakasih"], 2],
    ["t_robot", ["robot", "orang", "awak siapa", "siapa awak", "real ke"], 2],
    ["t_ok", ["ok", "faham", "baiklah", "set", "boleh juga", "okla"], 0.6],
    ["t_nanti", ["nanti", "fikir dulu", "fikir", "tengok dulu", "lain kali", "tak sekarang", "bincang", "tanya suami", "tanya isteri", "tanya wife", "tanya husband"], 2],
    ["t_mahal", ["mahal", "tak mampu", "takada duit", "takada bajet", "bajet"], 2],
    ["t_order", ["nak order", "order", "nak simkad", "nak cuba", "nak pakai", "macamana nak dapat", "nak tukar"], 2],
    ["t_join", ["nak sertai", "sertai", "nak bisnes", "jadi dealer", "jadi ejen", "nak jadi", "business user", "jadi business"], 2.2],
    ["p_pelan", ["pelan", "pakej", "pelan lain", "senarai pelan", "semua pelan", "ez35", "berapa gb", "gb", "data", "tanpahad"], 1],
    ["t_jimat", ["jimat", "bil", "bulanan bayar", "bayar bulanan", "bil saya"], 1.2],
    ["p_baru", ["nombor baru", "aktif", "macamana aktif", "langkah aktif"], 1.5],
    ["p_mnp", ["kekal", "pindah", "kekal nombor", "nombor lama", "nombor sama"], 2],
    ["p_f1", ["siapa eastel", "eastel", "syarikat", "lesen", "telco apa"], 1],
    ["p_f2", ["ic", "dokumen", "asing", "umur"], 1.5],
    ["p_f3", ["bawa", "hangus", "data lebih", "tak habis"], 2],
    ["p_f4", ["berapa simkad", "berapa talian", "keluarga", "satu ic", "5 simkad"], 1.5],
    ["p_f5", ["liputan", "talian ok", "laju", "5g", "kawasan saya", "lembap", "slow", "sabah", "sarawak", "kampung", "pedalaman", "ok tak"], 1.5],
    ["t_hotspot", ["hotspot"], 2], ["t_roaming", ["roaming"], 2], ["t_kontrak", ["kontrak"], 3],
    ["k_harga", ["harga simkad", "harga", "berapa simkad", "pos", "berapa ringgit", "rm"], 1],
    ["k_sampai", ["sampai", "berapa lama", "berapa hari", "bila dapat", "bila sampai"], 1.5],
    ["k_cara", ["bayar", "macamana order", "cara order", "cara bayar"], 1.5],
    ["k_faq", ["cod", "tracking"], 2],
    ["t_kedai", ["kedaifizikal", "ambil sendiri", "walk in"], 2],
    ["b_kos", ["modal", "kos", "kos join", "berapa nak sertai", "yuran"], 1.5],
    ["b_dapat", ["dapat apa", "apa saya dapat", "kelebihan", "faedah"], 1.5],
    ["b_komisen", ["komisen", "bonus", "pendapatan", "berapa boleh dapat", "berapa untung", "pasif"], 1.5],
    ["b_sesuai", ["sesuai", "suri rumah", "pelajar", "kerja", "pencen"], 1],
    ["b_skim", ["mlm", "skim", "syariah", "riba"], 2.2],
    ["b_mula", ["macamana mula", "mula", "cara sertai", "langkah sertai", "referral"], 1.3],
    ["t_jual", ["jual", "tidakpandai", "tak pandai", "malu", "takada kawan", "introvert"], 1.5],
    ["t_masa", ["sibuk", "takada masa", "masa"], 1.5],
    ["s_kira", ["kiraan", "contoh kiraan", "kira", "5 business"], 1.5],
    ["s_minggu", ["strategi", "gerak kerja", "4 minggu", "minggu"], 1.2],
    ["s_harian", ["sasaran", "checklist", "harian"], 1.5],
    ["s_alat", ["alat", "landing page", "skrip", "poster", "content"], 1.2],
    ["t_stok", ["stok", "live", "kena live"], 1.5],
    ["t_panduan", ["panduan", "tak reti", "susah", "tolong ajar"], 1.2]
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
    t_income: { m: ["Boleh, kalau buat konsisten. 💪 Bisnes ni bagi <b>pendapatan berulang</b>: setiap pelanggan reload tiap bulan, anda dapat komisen tiap bulan, bukan sekali je.", "Cara nak mula, 3 langkah:<br>1️⃣ <b>Join</b> dengan modal <b>RM53</b> (RM10 simkad, RM8 pos, RM35 pelan) untuk aktifkan line sendiri<br>2️⃣ <b>Kongsi</b> landing page anda (macam page ni, siap dengan robot) kepada kawan dan keluarga yang nak jimat bil / nak tambah income<br>3️⃣ <b>Ikut gerak kerja</b>: 1 perbualan serius sehari ≈ 5 Business User setiap bulan, <b>konsisten</b>", "Contoh: 5 Business User sebulan dah tutup kos RM35 anda. Kalau team konsisten, bulan 6 boleh sekitar RM515 sebulan. " + NAMA + " bantu setup dan ajar dari hari pertama.", DIS], b: [["✅ Saya nak join", "t_join"], ["📅 Gerak kerja 4 minggu", "s_minggu"], ["🧮 Tengok kiraan penuh", "s_kira"]] },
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
    var ms = el.querySelector(".ms"), op = el.querySelector(".op"), tz = el.querySelector(".tz"), started = false;

    function scroll() { ms.scrollTop = ms.scrollHeight; }
    function add(cls, html) { if (cls === "u") pingSekali("mesej"); var d = document.createElement("div"); d.className = "m " + cls; d.innerHTML = html; ms.appendChild(d); scroll(); }
    function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    var LEAD = null, nudged = false, idle;
    /* ===== ESS: Rekod lead & closing Robot ESS ke Google Sheet "Closing Robot ESS" ===== */
    var CLOSE = "https://script.google.com/macros/s/AKfycbwdTCoxG9xfVhbpFB56h9MyzEbr8L_9CdEEjjDFDMDCiiJ5n2MhHg49izQnfdiVsSuawg/exec"; /* Tampal URL Web App Apps Script (berakhir /exec) di sini */
    function kodLead() { var c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = "R"; for (var i = 0; i < 5; i++) r += c.charAt(Math.floor(Math.random() * c.length)); return r; }
    function rekod(L, tahap) {
      if (!CLOSE || !L) return;
      var u = CLOSE + "?kod=" + L.kod + "&jenis=" + (L.mode === "sim" ? "Simkad" : "Bisnes") + "&tahap=" + tahap + "&id=" + encodeURIComponent(ID.replace(/\s/g, "").replace(/^E(\d)/, "E-$1")) + "&n=" + encodeURIComponent(NAMA) + "&w=" + W + "&page=" + PG + "&nama=" + encodeURIComponent(L.nama || "") + "&negeri=" + encodeURIComponent(L.negeri || "") + "&qty=" + (L.qty || "") + "&masa=" + encodeURIComponent(L.masa || "");
      try { fetch(u, { mode: "no-cors", keepalive: true }); } catch (e) { new Image().src = u; }
    }
    function ringkas() { var t = DIA.tanya.slice(-3); return t.length ? "\nSoalan saya tadi: " + t.join(" | ") : ""; }
    function siap() {
      var L = LEAD, msg, b;
      if (L.mode === "sim") {
        msg = "Salam " + NAMA + ", saya " + L.nama + " dari " + L.negeri + ". Saya nak order " + L.qty + " simkad Eastel (pelan EZ35). Boleh bagi maklumat bayaran?" + ringkas() + "\nKod: " + L.kod;
        rekod(L, "Borang siap");
        b = [["✅ Hantar order ke " + NAMA, wa(msg), 1, function () { rekod(L, "Hantar WhatsApp"); }], ["🛒 Atau isi borang order", ORDER, 1]];
        LEAD = null;
        return { m: ["Siap, " + esc(L.nama) + "! 🎉 Order " + L.qty + " simkad ke " + esc(L.negeri) + ": " + "RM" + (L.qty * 10) + " + pos RM" + (/Sabah|Sarawak|Labuan/.test(L.negeri) ? 16 : 8) + ".", "Tekan butang ✅ di bawah, mesej dah siap ditulis. " + NAMA + " akan sahkan stok dan bagi maklumat bayaran."], b: b };
      }
      msg = "Salam " + NAMA + ", saya " + L.nama + " dari " + L.negeri + ". Saya nak join bisnes Eastel (modal RM53). Masa sesuai dihubungi: " + L.masa + ". Boleh bantu daftar?" + ringkas() + "\nKod: " + L.kod;
      rekod(L, "Borang siap");
      LEAD = null;
      return { m: ["Mantap, " + esc(L.nama) + "! 🚀 Mesej untuk " + NAMA + " dah siap.", "Masa daftar nanti, di <b>Referral Details</b> tulis ID: <b>" + ID + "</b>. Tekan butang di bawah untuk hantar."], b: [["✅ Hantar ke " + NAMA, wa(msg), 1, function () { rekod(L, "Hantar WhatsApp"); }], ["📊 Lihat Strategi", STRATEGI, 1]] };
    }
    function terima(v) {
      var L = LEAD; if (!L) return go("mula");
      if (L.step === "nama") { L.nama = v.slice(0, 40); L.step = "negeri"; return go({ m: ["Terima kasih, " + esc(L.nama) + "! 😊 Duduk negeri mana?"], b: NEGERI.map(function (x) { return [x, "L:" + x]; }) }); }
      if (L.step === "negeri") {
        L.negeri = v.slice(0, 40);
        if (L.mode === "sim") { L.step = "qty"; return go({ m: ["Berapa simkad nak order? (maksimum 5 satu IC)"], b: [1, 2, 3, 4, 5].map(function (x) { return [x + " simkad", "L:" + x]; }) }); }
        L.step = "masa"; return go({ m: ["Bila masa sesuai " + NAMA + " hubungi anda?"], b: [["Bila-bila", "L:Bila-bila"], ["Pagi", "L:Pagi"], ["Petang", "L:Petang"], ["Malam", "L:Malam"]] });
      }
      if (L.step === "qty") { L.qty = Math.max(1, Math.min(5, parseInt(v, 10) || 1)); return go(siap()); }
      if (L.step === "masa") { L.masa = v.slice(0, 30); return go(siap()); }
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
    var UNJURAN = /((setahun|se ?tahun|1 tahun|satu tahun|12 bulan|dua belas bulan|tahun depan|hujung tahun|6 bulan|enam bulan|setengah tahun|lama.?lama|jangka panjang|konsisten|istiqamah).{0,60}(dapat berapa|berapa (boleh )?dapat|boleh dapat|dapat brp|brp dapat|income|pendapatan|untung|hasil|gaji|duit|rm berapa|berapa rm|berapa ringgit|berapa))|((dapat berapa|berapa (boleh )?dapat|income|pendapatan|untung|hasil).{0,60}(setahun|1 tahun|satu tahun|12 bulan|6 bulan|konsisten))/i;
    function nodSetahun() {
      return { m: [
        "Soalan paling penting! 🔥 Ikut <b>strategi 5 Business User sebulan</b> (1 perbualan serius sehari, susulan hari 1, 3, 7), ni unjuran kalau awak konsisten <b>12 bulan</b>:",
        "🟢 <b>Senario sederhana</b> (team purata 1 pendaftaran seorang sebulan):<br>• Bulan 1: RM40–RM65<br>• Bulan 2: RM85.50–RM110.50<br>• Bulan 6: ≈ <b>RM515 sebulan</b><br>• Bulan 12: ≈ <b>RM3,720 sebulan</b> 💰",
        "🚀 <b>Senario terbaik</b> (awak DAN setiap ahli konsisten 5 Business User sebulan):<br>• Bulan 3: ≈ RM502<br>• Bulan 6: ≈ RM7,535<br>• Bulan 7: ≈ <b>RM12,965</b> (mula 5 angka 🎯)<br>• Bulan 12: ≈ <b>RM79,010 sebulan</b>",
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
        "Ni belum kira Level 2 (3%) dan Level 3 (8%) dari team awak. Kalau team pun bawa pelanggan, komisen naik lagi. 🚀", DIS],
        b: [["✅ Saya nak mula", "t_join"], ["🏆 Senario terbaik", "s_terbaik"], ["🧮 Kiraan 5 business user", "s_kira"]] };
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
        "💰 <b>Apa awak dapat:</b><br>• Komisen reload <b>3 level</b>: 13% + 3% + 8% = <b>24%</b>, masuk setiap bulan<br>• Bonus setiap pendaftaran: <b>RM8</b> (nombor baru) / <b>RM13</b> (kekal nombor), naik sampai <b>RM13 / RM20</b> bila 101 pendaftaran ke atas<br>• Tiada stok, tiada kedai, tiada target paksa",
        "📈 <b>Bayangkan:</b><br>• 5 Business User sebulan dah <b>tutup kos line sendiri</b><br>• 100 pelanggan Level 1 reload RM35 = <b>RM455 sebulan</b>, berulang<br>• Kalau team konsisten 5 orang sebulan setiap ahli, bulan 7 boleh capai sekitar <b>RM12,965 sebulan</b> 🎯",
        "🚀 <b>Cara jadi affiliate, 3 langkah:</b><br>1️⃣ Join dengan modal <b>RM53</b> sekali (RM10 simkad, RM8 pos, RM35 pelan bulan pertama). Sabah/Sarawak/Labuan RM61.<br>2️⃣ Dapat <b>landing page sendiri + robot macam saya</b> yang jawab soalan prospek 24 jam, walaupun awak tidur 😴<br>3️⃣ Ikut gerak kerja: 1 perbualan serius sehari. " + NAMA + " bimbing dari hari pertama.",
        "🛡️ Bukan skim: Eastel di bawah Anchor Communications Sdn. Bhd., berlesen SKMM, program patuh Syariah. Duit datang dari reload sebenar, bukan yuran ahli.",
        "Modal kurang dari harga sekali makan berdua, potensi pendapatan setiap bulan. Nak mula hari ni? 💪", DIS],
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
    function bina(k) {
      if (/^PK:/.test(k)) return nodPakar(k); /* ESS: pakar pelan */
      if (/^PB:/.test(k)) return nodPlay(k); /* ESS: playbook closing */
      if (/^BZ:/.test(k)) return nodBiz(k); if (k === "biz") return nodBiz("BZ:profil"); /* ESS: business playbook */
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
      if (k === "t_order") { LEAD = { mode: "sim", step: "nama", kod: kodLead() }; rekod(LEAD, "Minat"); return { m: ["Mantap! 🎉 Saya bantu sediakan order sekarang, ambil 30 saat je.", "Boleh saya tahu <b>nama</b> anda? Taip di bawah."], b: [["🛒 Isi borang terus", ORDER, 1]] }; }
      if (k === "t_join") { LEAD = { mode: "biz", step: "nama", kod: kodLead() }; rekod(LEAD, "Minat"); return { m: ["Bagus! 🙌 Modal <b>RM53</b> sekali (RM10 simkad, RM8 pos, RM35 pelan), lepas tu <b>RM35</b> sebulan untuk line sendiri. " + NAMA + " bantu setup dari hari pertama.", "Saya sediakan mesej untuk " + NAMA + ". Boleh saya tahu <b>nama</b> anda?"], b: [] }; }
      if (k === "t_jimatN") { var v = DIA.v, j = v - 35; return { m: ["Bil RM" + v + " sebulan → tukar ke <b>EZ35 RM35</b>, jimat <b>RM" + j + " sebulan</b>, lebih kurang <b>RM" + (j * 12).toLocaleString("en-MY") + " setahun</b>. 💰", "Dapat 200GB + 100GB hotspot, call tanpa had (FUP 1,000 minit). Nak order simkad RM10 sekarang?"], b: [["🛒 Ya, order sekarang", "t_order"], ["🔁 Boleh kekal nombor?", "p_mnp"]] }; }
      return null;
    }
    /* Soalan yang robot belum faham dihantar ke Google Sheet "Soalan Robot ESS" */
    var LOG = "https://script.google.com/macros/s/AKfycbzM7OoSEggXuazWn6m6PX0Y08fn2da41Ei5oL6PICgMHadF7KMv28M80tYZuxVroIXH/exec";
    function catat(t) {
      if (!LOG) return;
      var u = LOG + "?soalan=" + encodeURIComponent(t.slice(0, 300)) + "&page=" + PG + "&n=" + encodeURIComponent(NAMA) + "&id=" + encodeURIComponent(ID) + "&w=" + W;
      try { fetch(u, { mode: "no-cors" }); } catch (e) { new Image().src = u; }
    }
    /* ===== ESS: Robot kenal tuan (pemilik page) & bagi laporan bulanan ===== */
    var NM1 = NAMA.split(/\s+/)[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var TUAN_RE = new RegExp("(^|\\s)(saya|sy|aku|ni|ini|i am|im|it'?s|this is)\\s+(bos\\s+|boss\\s+|tuan\\s+|puan\\s+|cik\\s+)?" + NM1 + "(\\s|$|[,.!?])", "i");
    var KERJA_RE = /kerja|prestasi|laporan|report|statistik|\bstats?\b|perform|result|hasil|pencapaian|berapa (visitor|pelawat|orang|order|lead|ramai)|macam mana (hari|bulan|page|robot)|ok ke|okay ke|update (bulan|hari|page)/i;
    var BULAN = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
    var SASAR = 5, cubaTuan = 0;
    function semangat(lbl, n) {
      if (n > SASAR) return "🏆 <b>" + lbl + ": " + n + "</b>, lepas sasaran " + SASAR + "! Fuhh Bos, ni bukan calang-calang, ni prestasi juara! 🔥👑";
      if (n === SASAR) return "🎯 <b>" + lbl + ": " + n + "</b>, sasaran " + SASAR + " dah capai! Tahniah Bos! 👏";
      return "💪 <b>" + lbl + ": " + n + "</b>, tinggal <b>" + (SASAR - n) + " orang lagi</b> nak cukup " + SASAR + ".";
    }
    function nodLaporan(d) {
      var now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" }));
      var akhir = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(), baki = akhir - now.getDate();
      var bln = BULAN[now.getMonth()] + " " + now.getFullYear();
      var s = +d.simkad || 0, b = +d.bisnes || 0, m = [];
      m.push("Saya sentiasa on duty 24 jam layan prospek Bos. 🤖💪 Ni laporan <b>" + bln + "</b>:");
      m.push("👀 Pelawat page: <b>" + (+d.lawat || 0) + "</b><br>💬 Orang mesej robot: <b>" + (+d.mesej || 0) + "</b><br>📱 Order simkad: <b>" + s + "</b> (closed: " + (+d.simkadClosed || 0) + ")<br>💼 Join bisnes: <b>" + b + "</b> (closed: " + (+d.bisnesClosed || 0) + ")");
      m.push(semangat("Simkad", s) + "<br>" + semangat("Bisnes", b));
      if (s > SASAR && b > SASAR) m.push("Bos, saya terus terang: Bos ni <b>legend</b>! 🌟 Dua-dua lepas sasaran. Team Eastel bertuah ada pemimpin macam Bos. Bos layak jadi contoh satu team. Teruskan momentum, langit pun bukan had! 🚀👑");
      else if (s >= SASAR && b >= SASAR) m.push("Mantap Bos! Dua-dua sasaran tercapai bulan ni. Bos memang power, saya bangga kerja dengan Bos! 🙌🔥");
      else if (s > SASAR || b > SASAR) m.push("Satu dah meletup, Bos memang hebat! 🔥 Yang satu lagi pun saya yakin Bos boleh kejar, masih ada <b>" + baki + " hari</b> bulan ni. 💪");
      else m.push("Jangan risau Bos, masih ada <b>" + baki + " hari</b> bulan ni. 🌱 Kongsi link page ke status WhatsApp dan 3 group hari ni, saya jaga prospek yang masuk. Sikit-sikit, lama-lama jadi bukit. Bos boleh! 💪");
      return { m: m, b: [["🔄 Semak semula", "TUAN:stat"], ["💡 Tips cari prospek", "TUAN:tips"], ["🔗 Link page Bos", "TUAN:link"]] };
    }
    function laporanTuan() {
      op.innerHTML = "";
      var ty = document.createElement("div"); ty.className = "ty"; ty.innerHTML = "<i></i><i></i><i></i>"; ms.appendChild(ty); scroll();
      var habis = false;
      function siapL(node) { if (habis) return; habis = true; ty.remove(); go(node); }
      setTimeout(function () { siapL({ m: ["Maaf Bos 🙏 Rekod lambat sampai. Cuba tekan semak semula sekejap lagi."], b: [["🔄 Semak semula", "TUAN:stat"]] }); }, 15000);
      fetch(STATAPI + "?act=stat&id=" + encodeURIComponent(IDN) + "&t=" + Date.now())
        .then(function (r) { return r.json(); })
        .then(function (d) { siapL(nodLaporan(d || {})); })
        .catch(function () { siapL({ m: ["Maaf Bos 🙏 Saya tak dapat buka rekod sekarang. Cuba sekejap lagi ya."], b: [["🔄 Semak semula", "TUAN:stat"]] }); });
    }
    function sambutTuan(t) {
      if (DIA.sahTuan && /^\s*\d{4}\s*$/.test(t)) {
        if (t.trim() === W.slice(-4)) { DIA.sahTuan = 0; try { localStorage.setItem("ess-tuan", IDN); } catch (e) {} add("b", "Sah! Selamat datang Bos <b>" + esc(NAMA) + "</b> 🙇✨ Telefon ni saya ingat sebagai telefon Bos."); laporanTuan(); return true; }
        cubaTuan++; if (cubaTuan >= 3) { DIA.sahTuan = 0; go({ m: ["Maaf, tak sepadan 🙏 Kalau betul pemilik page, cuba lagi kemudian."], b: [] }); return true; }
        go({ m: ["Hmm, tak sepadan. Cuba sekali lagi ya, 4 digit terakhir nombor WhatsApp page ni."], b: [] }); return true;
      }
      if (DIA.sahTuan) DIA.sahTuan = 0;
      if (LEAD && LEAD.step) return false;
      var kenal = TUAN_RE.test(t), kerja = KERJA_RE.test(t);
      if (tuanSaya() && (kenal || (kerja && /hari ni|bulan ni|page|robot|kau|awak|kamu|visitor|pelawat|laporan|report|statistik/i.test(t)))) {
        add("b", (kenal ? "Eh, Bos <b>" + esc(NAMA) + "</b>! 🙇 Sentiasa sedia berkhidmat." : "Baik Bos! 🫡") + " Sekejap, saya semak rekod bulan ni... 📊"); laporanTuan(); return true;
      }
      if (kenal && !tuanSaya()) {
        DIA.sahTuan = 1; cubaTuan = 0;
        go({ m: ["Eh, Bos <b>" + esc(NAMA) + "</b>! 🙇 Selamat datang ke page Bos sendiri.", "Sebelum saya buka laporan, nak pastikan betul-betul Bos: taip <b>4 digit terakhir</b> nombor WhatsApp page ni."], b: [] }); return true;
      }
      return false;
    }
    N["TUAN:tips"] = { m: ["Tips ringkas Bos 💡", "1. Kongsi link page di status WhatsApp setiap hari.<br>2. Hantar ke 3 group yang aktif, ayat pendek + link.<br>3. Bila ada yang mesej, balas cepat. Saya dah sediakan maklumat untuk mereka.<br>4. Tanya, faham, padankan pelan, baru close. Jangan menang hujah. 😉"], b: [["📊 Laporan bulan ni", "TUAN:stat"]] };
    /* ===== ESS: Robot sembang santai pasal diri sendiri ===== */
    var KAU = "(awak|kau|ko|kamu|anda|hang|u|you|robot|bot|ess)";
    function R_(a) { return new RegExp(a.replace(/KAU/g, KAU), "i"); }
    function pilih(a) { return a[Math.floor(Math.random() * a.length)]; }
    var BALIK = [["📱 Nak jimat bil", "sim"], ["💼 Nak buat bisnes", "biz"], ["🎯 Cari pelan sesuai", "PK:mula"]];
    var DIRI = [
      [R_("(line|internet|data|signal|siknal|network|rangkaian|coverage|liputan|5g|4g|eastel|connection|sambungan|speed)\\b.{0,20}(slow|lambat|perlahan|lembab|lembap|lemah|teruk|hilang|takde|tak ada|x ada|xde|putus|lag|loading|tak laju|x laju|tak stabil|sangkut|jem)|\\b(slow|lambat|lembab|lembap|lag|lemah|putus)\\b.{0,12}(line|internet|data|signal|network)"), function () { return { m: [
        "Alamak, maaf dengar tu 🙏 Line perlahan memang menyakitkan hati. Jom kita cari puncanya sama-sama.",
        "Selalunya sebab salah satu ni:<br>1️⃣ <b>Lokasi</b>: dalam bangunan tebal, basement atau kawasan pinggir, signal jadi lemah.<br>2️⃣ <b>Waktu puncak</b>: malam ramai guna serentak.<br>3️⃣ <b>Tetapan telefon</b>: mod rangkaian tak set ke 5G/4G.<br>4️⃣ <b>Kuota pelan</b>: semak baki data dalam Eastel App.",
        "Cuba ni dulu, ambil 1 minit:<br>✅ On dan off <b>Airplane mode</b><br>✅ Settings → Mobile network → pilih <b>5G/4G/LTE (Auto)</b><br>✅ Restart telefon<br>✅ Kalau masih sama, <b>Reset network settings</b>",
        "Boleh saya tahu awak duduk kawasan mana? Saya tunjuk peta liputan supaya kita tahu sama ada sebab lokasi."],
        b: [["📶 Semak liputan kawasan", "PB:cov"], ["💬 Masih slow, WhatsApp " + NAMA, wa("Salam " + NAMA + ", line Eastel saya perlahan. Saya dah cuba Airplane mode dan restart. Kawasan saya: "), 1], ["🎧 Hubungi Eastel Care", "https://wa.me/601161601220", 1]] }; }],
      [R_("^(terima ?kasih|trima ?kasih|tq+|tqvm|thanks?|thank you|tenkiu|tenkyu|ty|tima kasih)\\b"), function () { return { m: [pilih(["Sama-sama! 😊 Seronok dapat bantu.", "Sama-sama! 🙏 Itu memang kerja saya, dan saya suka buat.", "No hal! 😄 Bila-bila perlukan, saya ada."]) + (DIA.nama ? " Jaga diri, " + esc(DIA.nama) + "!" : ""), "Ada apa-apa lagi saya boleh bantu?"], b: BALIK }; }],
      [R_("^(bye|bai|selamat (malam|tinggal|tidur|jalan)|jumpa lagi|ok bye|chow|gtg|nak pergi dulu)"), function () { return { m: [pilih(["Jumpa lagi! 👋 Saya ada 24 jam, singgah bila-bila.", "Selamat jalan! 😊 Kalau teringat nak tanya, saya tunggu kat sini."])], b: [] }; }],
      [R_("siapa (yang )?(buat|cipta|reka|program|create|bina|develop)|who (made|created|built|programmed) (you|u)|(dicipta|dibuat|direka|dibina) (oleh )?siapa|(tuan|boss?|bos|majikan|owner) KAU\\b|KAU kerja (dengan|untuk) siapa"), function () { return { m: ["Saya dibina khas untuk team <b>Eastel Success System</b>. 🛠️", "Kat page ni, saya bertugas untuk <b>" + NAMA + "</b>, pemilik page. Tugas saya: jawab soalan awak, bantu pilih pelan, dan sambungkan awak dengan " + NAMA + " bila perlu. 😊"], b: BALIK.concat([["💬 WhatsApp " + NAMA, WA_LAIN, 1]]) }; }],
      [R_("(nama|name)\\s*(KAU|robot ni|bot ni)\\b|\\bKAU\\b.{0,12}\\b(nama|name)\\b|siapa nama|sape nama|sapa nama|what('?s| is) (your|ur|u) name|ur name|nama (apa|ape)\\??$|^nama\\??$"), function () { var kenal = DIA.nama ? " Kita dah kenal kan, " + esc(DIA.nama) + "? 😄" : ""; if (!DIA.nama) DIA.minta = 1; return { m: [pilih(["Nama saya <b>Robot ESS</b> 🤖. ESS tu singkatan <b>Eastel Success System</b>. Kawan-kawan panggil saya ESS je.", "Saya <b>Robot ESS</b> 🤖, pembantu peribadi " + NAMA + " kat page ni. Panggil ESS pun boleh!"]) + kenal, DIA.nama ? "Apa yang saya boleh bantu hari ni?" : "Awak pula, nama apa? 😊 Taip je kat bawah."], b: DIA.nama ? BALIK : [] }; }],
      [R_("^(KAU|ni|ini) (ni |ini )?(siapa|sape|sapa|sapo|apa)\\b|who are (you|u)|kenalkan diri|perkenal(kan)? diri|cerita(kan)? (sikit )?(pasal|tentang) (diri )?KAU|intro(duce)? (yourself|diri)"), function () { if (!DIA.nama) DIA.minta = 1; return { m: ["Hai! Saya <b>Robot ESS</b> 🤖, pembantu " + NAMA + ".", "Saya jaga page ni 24 jam, tak tidur, tak cuti, tak merajuk 😄 Saya dah hafal semua pelan Eastel, cara order simkad, dan cara mula bisnes.", DIA.nama ? "Apa yang boleh saya bantu, " + esc(DIA.nama) + "?" : "Boleh saya kenal awak? Nama apa? 😊"], b: DIA.nama ? BALIK : [] }; }],
      [R_("\\bKAU\\b.{0,12}\\b(robot|manusia|orang betul|human|ai|bot|chatgpt|real|betul.?betul|orang ke)\\b|are (you|u) (a )?(human|real|bot|robot|ai)|\\b(ai|bot|chatgpt) ke\\b|manusia ke|orang ke robot|robot ke orang"), function () { return { m: ["Saya robot 🤖, bukan manusia. Jujur saya cakap! 😄", "Tapi saya dah dilatih dengan info rasmi Eastel dan cara " + NAMA + " layan pelanggan. Kalau nak sembang dengan orang sebenar, " + NAMA + " ada di WhatsApp."], b: BALIK.concat([["💬 WhatsApp " + NAMA, WA_LAIN, 1]]) }; }],
      [R_("(umur|usia|berapa tahun|how old|lahir bila|bila lahir|birthday|hari jadi|besday).{0,12}(KAU)?|\\bKAU\\b.{0,10}(umur|usia|berapa tahun|lahir)"), function () { return { m: ["Saya baru je \"lahir\" tahun 2026 🍼😄 Masih muda, tapi dah hafal semua pelan Eastel.", "Setiap hari " + NAMA + " ajar saya benda baru, jadi makin hari makin bijak. 💡"], b: BALIK }; }],
      [R_("\\bKAU\\b.{0,10}(tinggal|duduk|asal|rumah).{0,10}(mana|mane|kat mana|di mana)|(tinggal|duduk|asal) (mana|mane|kat mana|di mana)\\s*\\??\\s*$|where (do )?(you|u) live"), function () { return { m: ["Saya tinggal dalam page ni je ☁️ Tak bayar sewa, tak ada bil api air. Cuma perlukan line laju. 😄", "Cakap pasal line laju, awak duduk mana? Saya boleh tunjuk peta liputan kawasan awak."], b: [["📶 Semak liputan", "PB:cov"]].concat(BALIK) }; }],
      [R_("\\b(lelaki|perempuan|laki|pompuan|ppuan|jantan|betina|boy|girl|male|female)\\b.{0,6}\\bke\\b|jantina|\\bKAU\\b.{0,6}(lelaki|perempuan|boy|girl)"), function () { return { m: ["Saya robot, tak ada jantina 😄 Panggil saya <b>ESS</b> je, mesra sikit.", "Yang penting saya rajin dan setia layan awak. 😉"], b: BALIK }; }],
      [R_("\\bKAU\\b.{0,12}(kahwin|single|bujang|couple|ada (gf|bf|awek|pakwe|makwe|girlfriend|boyfriend|isteri|suami|bini|laki))|dah kahwin ke|single ke|ada (awek|pakwe|makwe|gf|bf) ke"), function () { return { m: [pilih(["Hehe, saya \"berkahwin\" dengan kerja 😄 Setia layan prospek 24 jam.", "Status saya: single dan fokus kerja 😎 Pasangan saya cuma pelan EZ35."]), "Awak pula, ada apa-apa saya boleh bantu hari ni?"], b: BALIK }; }],
      [R_("\\bKAU\\b.{0,12}(makan|tidur|penat|letih|rehat|lapar|bosan|mengantuk|sihat)|dah makan|tak tidur ke|tak penat ke"), function () { return { m: [pilih(["Saya tak makan, tak tidur, tak penat 😄 Makanan saya data dan soalan awak!", "Robot tak kenal penat 💪 Tapi kalau saya boleh makan, mesti saya pilih nasi lemak. 😋"]), "Awak dah makan? Jangan lupa jaga diri ya. 😊"], b: BALIK }; }],
      [R_("hobi|\\bKAU\\b.{0,8}suka (apa|buat apa)|minat (apa|ape)|favourite|kegemaran|fav (KAU)?"), function () { return { m: ["Hobi saya kira berapa banyak orang boleh jimat bil telefon 🧮😄", "Pelan kegemaran saya <b>EZ35</b>: 200GB + 100GB hotspot, call tanpa had (FUP 1,000 minit), RM35 sebulan. Nak saya kira berapa awak boleh jimat?"], b: [["🧮 Kira jimat saya", "p_jimat"]].concat(BALIK) }; }],
      [R_("\\bKAU\\b.{0,8}(boleh|pandai|reti|leh) (buat|tolong|bantu) apa|apa (yang )?\\bKAU\\b (boleh|pandai|reti) (buat|bantu|tolong)|what can (you|u) do|fungsi \\bKAU\\b|\\bKAU\\b (buat|kerja) apa"), function () { return { m: ["Banyak! 😄 Saya boleh:", "✅ Cadangkan pelan ikut penggunaan awak<br>✅ Kira berapa awak boleh jimat bil<br>✅ Terangkan cara order simkad dan kekal nombor<br>✅ Terangkan bisnes Eastel dengan jujur<br>✅ Sediakan mesej WhatsApp untuk " + NAMA, "Nak mula dengan yang mana?"], b: BALIK }; }],
      [R_("\\b(KAU|robot|bot)\\b.{0,6}(bodoh|bengap|lembap|lembab|tak guna|bebal|sengal|noob|bangang|teruk|tak pandai)|stupid|useless|dumb"), function () { return { m: ["Maaf kalau saya tak faham tadi 🙏 Saya masih belajar setiap hari.", "Cuba tanya dengan ayat lain, atau saya sambungkan terus dengan " + NAMA + ". Dia lagi pandai dari saya. 😅"], b: [["💬 WhatsApp " + NAMA, WA_LAIN, 1]].concat(BALIK) }; }],
      [R_("\\b(KAU|robot|bot)\\b.{0,6}(pandai|bijak|hebat|best|power|cerdik|comel|kelakar|lawak|cute|terbaik|mantap|bagus)|good bot|smart bot|bijak (nya|betul)|pandai (nya|betul)"), function () { return { m: [pilih(["Aww, terima kasih! 🥰 Ayat macam ni buat saya makin rajin.", "Terima kasih! 😊 Semua tu sebab " + NAMA + " rajin ajar saya."]), "Ada apa lagi yang saya boleh bantu?"], b: BALIK }; }],
      [R_("(buat|cerita|bagi|ada) (satu )?(lawak|joke|jenaka)|\\bjoke\\b|cerita (lucu|kelakar)|lawak sikit"), function () { return { m: [pilih(["Kenapa telefon pergi gym? Sebab nak kuatkan <i>signal</i> 😂💪", "Apa beza saya dengan bil telefon lama awak? Saya tak buat awak sakit kepala hujung bulan 😂", "Telefon saya tanya: \"Kenapa data cepat habis?\" Saya jawab: \"Sebab awak belum tukar EZ35\" 😂"]), "Okay, serius sikit 😄 Ada apa saya boleh bantu?"], b: BALIK }; }]
    ];
    function diriTeka(t) {
      if ((LEAD && LEAD.step) || DIA.sahTuan) return null;
      var s = t.toLowerCase().replace(/\s+/g, " ").trim();
      if (s.length > 80) return null;
      for (var i = 0; i < DIRI.length; i++) if (DIRI[i][0].test(s)) return DIRI[i][1]();
      return null;
    }
    function tanya(t) {
      t = t.trim(); if (!t) return; DIA.raw = t;
      add("u", esc(t));
      if (sambutTuan(t)) return; /* ESS: kenal tuan */
      if (!(DIA.minta && t.length <= 25 && !/[?]/.test(t))) { var dr = diriTeka(t); if (dr) return go(dr); } /* ESS: sembang pasal diri */
      if (/kod ?akses|access ?code|kod (panduan|masuk|login panduan)|password panduan|pass(word)? (page|halaman) panduan|kata laluan panduan/i.test(t)) { LEAD = null; return go({ m: ["Maaf, kod akses Panduan Ahli Baru saya tak boleh bagi 🙏", "Kod akses kena minta terus dari pemilik page, <b>" + NAMA + "</b>. Tekan butang di bawah untuk WhatsApp " + NAMA + "."], b: [["💬 Minta kod dari " + NAMA, wa("Salam " + NAMA + ", saya nak minta kod akses Panduan Ahli Baru Eastel."), 1], ["⬅ Menu utama", "mula"]] }); } /* ESS: kod akses tak didedahkan */
      if (LINKTEKA.test(t) || /(page|halaman|laman|web|website)\s*panduan|linkpanduan/i.test(t) || (/panduan ahli|ahli baru/i.test(t) && !/ajar|step|langkah|cara|macam|tunjuk|tolong/i.test(t))) { LEAD = null; return go(nodLink(t)); } /* ESS: link pemilik */
      if (LEAD && LEAD.step === "nama" && t.length <= 30 && !/[?]/.test(t) && !teka(t)) return terima(t.replace(/^(saya|nama saya|aku|i am|im)\s+/i, ""));
      if (LEAD && LEAD.step === "negeri" && t.length <= 30 && !/[?]/.test(t) && !teka(t)) return terima(t);
      if (!LEAD && DIA.minta && t.length <= 25 && !/[?]/.test(t) && !teka(t)) { DIA.minta = 0; DIA.nama = t.replace(/^(saya|nama saya|aku|i am|im)\s+/i, "").slice(0, 25); return go({ m: ["Selamat berkenalan, " + esc(DIA.nama) + "! 😊🤝", "Apa yang boleh saya bantu hari ni?"], b: [["📱 Nak jimat bil", "sim"], ["💼 Nak tambah income", "t_income"], ["❓ Ni bisnes apa?", "t_apa"]] }); }
      DIA.minta = 0;
      if (!(LEAD && LEAD.step) && (/^BZ:/.test(DIA.lastK || "") || /kalau (saya )?(tak|x) dapat (customer|pelanggan|orang)|takut (tak dapat|kena cari)|tak ramai (kawan|kenalan)|kawan (sikit|tak ramai)/i.test(t))) { var bz0 = bizTeka(t); if (bz0) return go(bz0); } /* ESS: business playbook (awal) */
      if (!(LEAD && LEAD.step) && UNJURAN.test(t) && !/\d+\s*(orang|pelanggan|ahli|user|downline|customer)/i.test(t)) return go(nodSetahun()); /* ESS: unjuran setahun */
      if (!(LEAD && LEAD.step)) { var kk = kiraKomisen(t) || kiraMath(t); if (kk) return go(kk); } /* ESS: kira */
      if (!(LEAD && LEAD.step) && AFFILIATE.test(t) && !SUSAH_PROSPEK.test(t)) return go(nodAffiliate()); /* ESS: affiliate */
      if (!(LEAD && LEAD.step)) { if (SUSAH_PROSPEK.test(t)) return go(nodProspek()); if (/skrip (whatsapp|wa|ajak|prospek)/i.test(t)) return go(nodSkrip()); if (DAFTAR_ORANG.test(t) && /susah|payah|sukar|penat|letih|tak dapat|x dapat/i.test(t) && !CARA_APP.test(t)) return go(nodSusahMana()); } /* ESS: prospek */
      if (DAFTAR_ORANG.test(t) && !(LEAD && LEAD.step)) return go("P:d"); /* ESS: bantu orang daftar */
      var aj = ajarTeka(t); if (aj && !(LEAD && LEAD.step)) return go("P:" + aj); /* ESS: ajar STEP */
      if (LEAD && LEAD.step === "qty" && /^\s*[1-5]\b/.test(t)) return terima(t);
      if (!(LEAD && LEAD.step)) { var bz = bizTeka(t); if (bz) return go(bz); var pb = playTeka(t); if (pb) return go(pb); var pk = pakarTeka(t); if (pk) return go(pk); } /* ESS: playbook + pakar pelan */
      var r = teka(t);
      if (!r || !/^t_(order|join|hai|tq|ok)$/.test(r.k)) DIA.tanya.push(t.slice(0, 80));
      if (r) { if (r.v) DIA.v = r.v; if (r.k === "t_nama") DIA.minta = 1; if (r.sc < 2 && !/^t_(hai|tq|ok|khabar|nama|lucu|bye|maaf|puji|marah|bosan)$/.test(r.k)) catat(t + " [robot kurang pasti, jawab: " + r.k + "]"); return go(r.k); }
      catat(t);
      go({ m: ["Hmm, saya kurang pasti maksud awak 🤔", "Awak nak tahu pasal <b>pelan yang sesuai</b>, <b>order simkad</b>, atau <b>bisnes Eastel</b>? Pilih satu, atau saya hantar soalan ni terus kepada " + NAMA + "."], b: [["🎯 Cari pelan sesuai saya", "PK:mula"], ["🛒 Bantu saya order", "t_order"], ["💼 Bisnes Eastel", "biz"], ["💬 Hantar soalan ke " + NAMA, wa("Salam " + NAMA + ", saya dari page Eastel. Soalan saya: " + t), 1]] });
    }
    function go(k) {
      if (k === "TUAN:stat") return laporanTuan();
      if (k === "TUAN:link") k = { m: ["Ni link page Bos 🔗<br><b>" + esc(location.href) + "</b>", "Salin dan kongsi ke status WhatsApp ya Bos. 🚀"], b: [["📲 Kongsi ke WhatsApp", "https://wa.me/?text=" + encodeURIComponent("Nak jimat bil telefon atau cari bisnes sampingan? Tengok sini: " + location.href), 1], ["📊 Laporan bulan ni", "TUAN:stat"]] };
      if (typeof k === "string" && k !== "PB:senyap") DIA.lastK = k; /* ESS: ingat konteks */
      clearTimeout(idle);
      var n = typeof k === "object" ? k : (bina(k) || N[k] || N.mula), i = 0; op.innerHTML = "";
      if (typeof k === "object") k = "dyn";
      var extra = [];
      if (/^sim/.test(k)) extra.push(["💼 Tanya pasal bisnes", "biz"]);
      if (/^biz/.test(k)) extra.push(["📱 Tanya pasal simkad", "sim"]);
      if (/^[pkbs]_/.test(k)) { extra.push(["💬 WhatsApp " + NAMA, /^[bs]_/.test(k) ? WA_BIZ : WA_SIM, 1]); }
      if (k !== "mula") extra.push(["⬅ Menu utama", "mula"]);
      (function next() {
        if (i >= n.m.length) { if (!nudged && !LEAD) idle = setTimeout(function () { if (el.classList.contains("open") && !LEAD) { nudged = true; go("PB:senyap"); } }, 45000); var seen = {}; opts(n.b.concat(extra).filter(function (x) { var key = x[1]; if (seen[key]) return false; seen[key] = 1; return true; })); return; }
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
          e.addEventListener("click", function () { add("u", x[0]); if (typeof x[3] === "function") try { x[3](); } catch (er) {} });
        } else {
          e = document.createElement("button"); e.type = "button";
          e.addEventListener("click", function () { add("u", x[0]); if (/^L:/.test(x[1])) terima(x[1].slice(2)); else { if (/^(sim|biz)Close$/.test(x[1])) { } go(x[1]); } });
        }
        e.textContent = x[0]; op.appendChild(e);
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
  var PENDEK = "https://script.google.com/macros/s/AKfycbzM7OoSEggXuazWn6m6PX0Y08fn2da41Ei5oL6PICgMHadF7KMv28M80tYZuxVroIXH/exec";
  function head() {
    if (!d.querySelector('link[rel="manifest"]')) { var l = d.createElement("link"); l.rel = "manifest"; l.href = "manifest.json"; d.head.appendChild(l); }
    if (!d.querySelector('meta[name="theme-color"]')) { var m = d.createElement("meta"); m.name = "theme-color"; m.content = "#4a148c"; d.head.appendChild(m); }
    if (!d.querySelector('link[rel="apple-touch-icon"]')) { var a = d.createElement("link"); a.rel = "apple-touch-icon"; a.href = "icon-192.png"; d.head.appendChild(a); }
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
    "#ess-kongsi{background:#25D366}#ess-pasang{background:linear-gradient(90deg,#6d3bd8,#1fa3d6);display:none}" +
    "#ess-act.kecil button span{display:none}#ess-act.kecil button{padding:12px}" +
    "#ess-tip{position:fixed;left:12px;right:12px;bottom:20px;z-index:2147483001;background:#fff;color:#1b0430;border-radius:16px;padding:16px;font:600 14px/1.5 Poppins,Inter,Arial,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5)}" +
    "#ess-tip b{color:#6a1fb8}#ess-tip button{margin-top:10px;width:100%;border:0;border-radius:999px;padding:10px;background:#6a1fb8;color:#fff;font:inherit;font-weight:700}";
  var WA = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>';
  var DL = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>';
  function tip(html) {
    var o = d.getElementById("ess-tip"); if (o) o.remove();
    var t = d.createElement("div"); t.id = "ess-tip"; t.innerHTML = html + '<button type="button">Faham</button>';
    t.querySelector("button").onclick = function () { t.remove(); }; d.body.appendChild(t);
  }
  var KP = "ess-pendek:" + full, pendek = "";
  try { pendek = localStorage.getItem(KP) || ""; } catch (e) {}
  function ambilPendek() {
    if (pendek || !id) return;
    var alias = "eastelsuccesssystem-" + id.replace(/[^A-Za-z0-9]/g, "");
    fetch(PENDEK + "?action=pendek&url=" + encodeURIComponent(full) + "&alias=" + encodeURIComponent(alias))
      .then(function (r) { return r.json(); })
      .then(function (p) { if (p && p.ok && p.link) { pendek = p.link; try { localStorage.setItem(KP, pendek); } catch (e) {} } })
      .catch(function () {});
  }
  function kongsi() {
    var msg = "Salam! 😊 Nak jimat bil telefon atau cari side income dari telefon? Tengok page ni, semua info Eastel ada, siap ada robot boleh tanya 24 jam:\n" + (pendek || full);
    location.href = "https://wa.me/?text=" + encodeURIComponent(msg);
  }
  function draw() {
    if (d.getElementById("ess-act") || d.getElementById("ess-lock")) return;
    var s = d.createElement("style"); s.textContent = css; d.head.appendChild(s);
    var box = d.createElement("div"); box.id = "ess-act";
    box.innerHTML = '<button type="button" id="ess-pasang" aria-label="Pasang App">' + DL + '<span>Pasang App</span></button>' +
      '<button type="button" id="ess-kongsi" aria-label="Kongsi ke WhatsApp">' + WA + '<span>Kongsi ke WhatsApp</span></button>';
    d.body.appendChild(box);
    var pb = d.getElementById("ess-pasang");
    if (!standalone && (ask || ios)) pb.style.display = "flex";
    pb.onclick = function () {
      if (ask) { ask.prompt(); ask.userChoice.then(function () { ask = null; pb.style.display = "none"; }); }
      else if (ios) tip("Untuk pasang app di iPhone: tekan butang <b>Share</b> (kotak anak panah) di bawah Safari, kemudian pilih <b>Add to Home Screen</b>.");
      else tip("Tekan <b>⋮</b> di atas kanan Chrome, kemudian pilih <b>Add to Home screen</b> atau <b>Install app</b>.");
    };
    d.getElementById("ess-kongsi").onclick = kongsi;
    setTimeout(ambilPendek, 2500);
    setTimeout(function () { box.classList.add("kecil"); }, 8000);
    var last = 0;
    window.addEventListener("scroll", function () { var y = window.scrollY; if (Math.abs(y - last) > 40) { box.classList.add("kecil"); last = y; } }, { passive: true });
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
