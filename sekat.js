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
      b: [["Nak kekal nombor lama", "simNombor"], ["Takut terikat kontrak", "simKontrak"], ["Line ok ke?", "simLine"], ["Susah nak daftar?", "simDaftar"], ["Dah yakin, nak order!", "t_order"]] },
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
  var JOIN = [["✅ Saya nak join", WA_JOIN, 1], ["📊 Lihat Strategi", STRATEGI, 1]];
  var BELI = [["🛒 Order simkad", ORDER, 1], ["💬 WhatsApp " + NAMA, WA_SIM, 1]];
  add({
    /* PELAN */
    p_pelan: { m: ["Semua pelan bulanan 30 hari, panggilan tanpa had (FUP 1,000 minit) dan data dibawa ke hadapan:", "• <b>EZ15</b> RM15: 30GB, 15 hari, tiada bawa ke hadapan" + NB + "• <b>EZ35</b> RM35: 200GB + 100GB hotspot ⭐ paling popular" + NB + "• <b>EZ50</b> RM50: 500GB, roaming 3GB" + NB + "• <b>EZ68</b> RM68: 700GB, roaming 5GB" + NB + "• <b>EZ98</b> RM98: 999GB, roaming 10GB", "Roaming data percuma Indonesia, Singapura, Thailand untuk EZ50 ke atas. Ada juga <b>EZYEARZ</b> RM78 sah 720 hari, dan tambahan EZPLUS RM10 (+30GB), EZDAY RM3, EZWEEK RM7, EZ365D RM240."], b: BELI.concat([["🧮 Kira jimat bil saya", "p_jimat"]]) },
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
    function add(cls, html) { var d = document.createElement("div"); d.className = "m " + cls; d.innerHTML = html; ms.appendChild(d); scroll(); }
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
      msg = "Salam " + NAMA + ", saya " + L.nama + " dari " + L.negeri + ". Saya nak join bisnes Eastel (modal RM53). Masa sesuai dihubungi: " + L.masa + ". Boleh bantu daftar?" + ringkas();
      LEAD = null;
      return { m: ["Mantap, " + esc(L.nama) + "! 🚀 Mesej untuk " + NAMA + " dah siap.", "Masa daftar nanti, di <b>Referral Details</b> tulis ID: <b>" + ID + "</b>. Tekan butang di bawah untuk hantar."], b: [["✅ Hantar ke " + NAMA, wa(msg), 1], ["📊 Lihat Strategi", STRATEGI, 1]] };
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
    function bina(k) {
      if (k === "t_hai") {
        var h = new Date().getHours(), w = h < 12 ? "Selamat pagi" : h < 15 ? "Selamat tengah hari" : h < 19 ? "Selamat petang" : "Selamat malam";
        var sal = /salam|askum|assalam/i.test(DIA.raw || "") ? "Waalaikumussalam! " : "";
        return { m: [sal + w + " 😊 Terima kasih singgah. Saya Robot ESS, pembantu " + NAMA + ".", "Apa khabar? Taip je apa-apa soalan, contoh <i>berapa harga simkad</i>, <i>boleh kekal nombor?</i> atau <i>ni bisnes apa?</i>"], b: [["📱 Nak jimat bil", "sim"], ["💼 Nak buat bisnes", "biz"]] };
      }
      if (k === "t_order") { LEAD = { mode: "sim", step: "nama" }; return { m: ["Mantap! 🎉 Saya bantu sediakan order sekarang, ambil 30 saat je.", "Boleh saya tahu <b>nama</b> anda? Taip di bawah."], b: [["🛒 Isi borang terus", ORDER, 1]] }; }
      if (k === "t_join") { LEAD = { mode: "biz", step: "nama" }; return { m: ["Bagus! 🙌 Modal <b>RM53</b> sekali (RM10 simkad, RM8 pos, RM35 pelan), lepas tu <b>RM35</b> sebulan untuk line sendiri. " + NAMA + " bantu setup dari hari pertama.", "Saya sediakan mesej untuk " + NAMA + ". Boleh saya tahu <b>nama</b> anda?"], b: [] }; }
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
    function tanya(t) {
      t = t.trim(); if (!t) return; DIA.raw = t;
      add("u", esc(t));
      if (LEAD && LEAD.step === "nama" && t.length <= 30 && !/[?]/.test(t) && !teka(t)) return terima(t.replace(/^(saya|nama saya|aku|i am|im)\s+/i, ""));
      if (LEAD && LEAD.step === "negeri" && t.length <= 30 && !/[?]/.test(t) && !teka(t)) return terima(t);
      if (!LEAD && DIA.minta && t.length <= 25 && !/[?]/.test(t) && !teka(t)) { DIA.minta = 0; DIA.nama = t.replace(/^(saya|nama saya|aku|i am|im)\s+/i, "").slice(0, 25); return go({ m: ["Selamat berkenalan, " + esc(DIA.nama) + "! 😊🤝", "Apa yang boleh saya bantu hari ni?"], b: [["📱 Nak jimat bil", "sim"], ["💼 Nak tambah income", "t_income"], ["❓ Ni bisnes apa?", "t_apa"]] }); }
      DIA.minta = 0;
      if (LEAD && LEAD.step === "qty" && /^\s*[1-5]\b/.test(t)) return terima(t);
      var r = teka(t);
      if (!r || !/^t_(order|join|hai|tq|ok)$/.test(r.k)) DIA.tanya.push(t.slice(0, 80));
      if (r) { if (r.v) DIA.v = r.v; if (r.k === "t_nama") DIA.minta = 1; if (r.sc < 2 && !/^t_(hai|tq|ok|khabar|nama|lucu|bye|maaf|puji|marah|bosan)$/.test(r.k)) catat(t + " [robot kurang pasti, jawab: " + r.k + "]"); return go(r.k); }
      catat(t);
      go({ m: ["Alamak, yang tu saya belum pandai jawab 😅 Saya robot, masih belajar.", "Takpe, saya boleh hantar soalan awak terus kepada " + NAMA + ", nanti dia balas sendiri. Atau pilih topik ni:"], b: [["💬 Hantar soalan ke " + NAMA, wa("Salam " + NAMA + ", saya dari page Eastel. Soalan saya: " + t), 1]].concat(MENU.b.slice(0, 3)) });
    }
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
          e.addEventListener("click", function () { add("u", x[0]); });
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
