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
