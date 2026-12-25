(function () {
  const destinations = {
    Calculators: "https://design.ethanhomelab.com/calculators.html",
    Vendors: "https://design.ethanhomelab.com/cisco/vendors.html",
    Certifications: "https://design.ethanhomelab.com/certifications.html",
    About: "https://design.ethanhomelab.com/about.html"
  };

  document.addEventListener("click", function (event) {
    const trigger = event.target.closest && event.target.closest(".nav-trigger");
    if (!trigger) return;

    const label = trigger.textContent.replace("⌄", "").trim();
    if (!destinations[label]) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    window.location.href = destinations[label];
  }, true);
})();
