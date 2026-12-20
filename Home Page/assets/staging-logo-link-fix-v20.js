(function () {
  const stagingHome = "https://design.ethanhomelab.com";

  function keepLogoOnStaging() {
    const logo = document.querySelector("header .brand");
    if (logo && logo.href !== stagingHome + "/") {
      logo.href = stagingHome + "/";
    }
  }

  keepLogoOnStaging();
  document.addEventListener("DOMContentLoaded", keepLogoOnStaging);

  new MutationObserver(keepLogoOnStaging).observe(document.documentElement, {
    subtree: true,
    attributes: true,
    attributeFilter: ["href"]
  });
})();
