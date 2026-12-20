(function () {
  function syncBrand() {
    var brand = document.querySelector("header .brand");
    if (!brand) return;
    brand.href = "https://design.ethanhomelab.com/";
    brand.setAttribute("aria-label", "Network Command Reference");
    brand.innerHTML =
      '<span class="brand-network-icon" aria-hidden="true">' +
      '<svg viewBox="0 0 48 42" role="img" focusable="false">' +
      '<path d="M24 7 8 34M24 7l16 27M8 34h32" />' +
      '<circle cx="24" cy="7" r="5" />' +
      '<circle cx="8" cy="34" r="5" />' +
      '<circle cx="40" cy="34" r="5" />' +
      '</svg></span>' +
      '<span class="brand-wordmark">Network Command <em>Reference</em></span>';
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", syncBrand);
  else syncBrand();
})();
