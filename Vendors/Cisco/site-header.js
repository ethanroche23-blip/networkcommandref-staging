(function () {
  const navMarkup = `
    <div class="nav-menu" data-subnet-tool-link>
      <button class="nav-trigger" type="button" aria-expanded="false" aria-haspopup="true">
        Calculators <span aria-hidden="true">⌄</span>
      </button>
      <div class="nav-dropdown" role="menu">
        <a href="https://subnet.networkcommandref.com/" role="menuitem"><strong>IPv4 & IPv6 Subnet Calculator</strong></a>
        <a href="https://subnet.networkcommandref.com/wildcard.html" role="menuitem"><strong>Wildcard Mask Calculator</strong></a>
        <a href="https://subnet.networkcommandref.com/cidr.html" role="menuitem"><strong>CIDR Range Calculator</strong></a>
        <a href="https://subnet.networkcommandref.com/vlsm.html" role="menuitem"><strong>VLSM Calculator</strong></a>
        <a href="https://subnet.networkcommandref.com/compare.html" role="menuitem"><strong>Subnet Comparison Tool</strong></a>
        <a href="https://subnet.networkcommandref.com/ipv6.html" role="menuitem"><strong>IPv6 Compressor / Expander</strong></a>
        <a href="https://subnet.networkcommandref.com/binary.html" role="menuitem"><strong>IPv4 Binary Calculator</strong></a>
        <a href="https://subnet.networkcommandref.com/vlan.html" role="menuitem"><strong>VLAN Calculator</strong></a>
        <a href="https://subnet.networkcommandref.com/bandwidth.html" role="menuitem"><strong>Bandwidth Calculator</strong></a>
        <a href="https://subnet.networkcommandref.com/ports.html" role="menuitem"><strong>TCP / UDP Port Reference</strong></a>
        <a href="https://subnet.networkcommandref.com/acl.html" role="menuitem"><strong>Cisco ACL Calculator</strong></a>
      </div>
    </div>
    <div class="nav-menu">
      <button class="nav-trigger" type="button" aria-expanded="false" aria-haspopup="true">
        Vendors <span aria-hidden="true">⌄</span>
      </button>
      <div class="nav-dropdown" role="menu">
        <a href="https://cisco.networkcommandref.com" role="menuitem"><strong>Cisco</strong></a>
        <span class="menu-disabled" role="menuitem" aria-disabled="true">Fortinet</span>
      </div>
    </div>

    <div class="nav-menu">
      <button class="nav-trigger" type="button" aria-expanded="false" aria-haspopup="true">
        Certifications <span aria-hidden="true">⌄</span>
      </button>
      <div class="nav-dropdown" role="menu">
        <span class="menu-disabled" role="menuitem" aria-disabled="true">Cisco Certifications</span>
        <a href="https://design.ethanhomelab.com/certifications/ccst/index.html" role="menuitem"><strong>CCST</strong></a>
        <a href="https://design.ethanhomelab.com/certifications/ccna/index.html" role="menuitem"><strong>CCNA</strong></a>
      </div>
    </div>

    <div class="nav-menu">
  <button class="nav-trigger" type="button">About <span>⌄</span></button>
  <div class="nav-dropdown">
    <a href="https://about.networkcommandref.com/">About Network Command Ref</a>
    <a href="https://about.networkcommandref.com/privacy.html">Privacy Policy</a>
    <a href="https://about.networkcommandref.com/terms.html">Terms &amp; Disclaimer</a>
    <a href="https://about.networkcommandref.com/contact.html">Contact</a>
  </div>
</div>
  `;

  function closeMenus() {
    document.querySelectorAll(".nav-menu.open").forEach(menu => {
      menu.classList.remove("open");
      menu.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
    });
  }

  document.querySelectorAll(".brand").forEach(brand => {
    brand.href = "https://networkcommandref.com/";
  });

  document.querySelectorAll(".topnav").forEach(nav => {
    nav.setAttribute("aria-label", "Primary navigation");
    nav.innerHTML = navMarkup;

    nav.querySelectorAll(".nav-trigger").forEach(button => {
      button.addEventListener("click", event => {
        event.stopPropagation();

        const menu = button.closest(".nav-menu");
        const isOpen = menu.classList.toggle("open");

        document.querySelectorAll(".nav-menu.open").forEach(other => {
          if (other !== menu) {
            other.classList.remove("open");
            other.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
          }
        });

        button.setAttribute("aria-expanded", String(isOpen));
      });
    });
  });

  document.addEventListener("click", event => {
    if (!event.target.closest(".nav-menu")) closeMenus();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenus();
  });
})();

(function () {
  const nav = document.querySelector(".topnav");
  if (!nav || nav.querySelector("[data-subnet-tool-link]")) return;

  const link = document.createElement("a");
  link.href = "https://subnet.networkcommandref.com/";
  link.textContent = "Calculators";
  link.dataset.subnetToolLink = "true";

  const first = nav.querySelector(".nav-menu, a");
  if (first) nav.insertBefore(link, first);
})();
