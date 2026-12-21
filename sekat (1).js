/* ESS: semak link ejen yang disekat. Senarai dalam blocked.json */
(function () {
  var P = new URLSearchParams(location.search);
  function banner() {
    var b = document.createElement("div");
    b.textContent = "Link ini tidak aktif lagi. Sila hubungi Fikri, Eastel Success System.";
    b.style.cssText = "position:sticky;top:0;z-index:9999;background:#B3261E;color:#fff;font:600 14px Inter,sans-serif;text-align:center;padding:10px 14px";
    document.body.insertBefore(b, document.body.firstChild);
  }
  if (P.get("sekat") === "1") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", banner); else banner();
    return;
  }
  var w = (P.get("w") || "").replace(/\D/g, "");
  if (w.charAt(0) === "0") w = "6" + w;
  var id = (P.get("id") || "").toUpperCase().replace(/\s/g, "");
  if (/^E\d/.test(id)) id = "E-" + id.slice(1);
  if (!w && !id) return;
  fetch("blocked.json?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : { sekat: [] }; })
    .then(function (d) {
      var list = (d && d.sekat) || [];
      for (var i = 0; i < list.length; i++) {
        var e = list[i] || {};
        var ew = String(e.w || "").replace(/\D/g, "");
        if ((ew && ew === w) || (!ew && e.id && String(e.id).toUpperCase() === id)) {
          location.replace(location.pathname + "?sekat=1");
          return;
        }
      }
    })
    .catch(function () {});
})();
