(function () {
  function removeFortinet() {
    document.querySelectorAll(".menu-disabled").forEach(function (item) {
      if (item.textContent.trim().toLowerCase() === "fortinet") {
        item.remove();
      }
    });
  }

  removeFortinet();
  document.addEventListener("DOMContentLoaded", removeFortinet);
  new MutationObserver(removeFortinet).observe(document.documentElement, {
    subtree: true,
    childList: true
  });
})();
