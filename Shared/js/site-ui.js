/*
  FILE ORGANIZATION
  Shared interface script.
  Sections: menu controls, theme behavior, search interactions, and reusable UI events.
*/

(function () {
  function themeKey(email) {
    return "ncr_theme_user_" + email.toLowerCase();
  }

  function cookieKey(email) {
    return encodeURIComponent(email.toLowerCase())
      .replace(/%/g, "_")
      .replace(/[^a-zA-Z0-9_]/g, "_");
  }

  function getUserTheme(email) {
    const localTheme = localStorage.getItem(themeKey(email));

    const name = "ncr_theme_user_" + cookieKey(email);
    const cookie = document.cookie
      .split("; ")
      .find(item => item.startsWith(name + "="));

    const cookieTheme = cookie ? cookie.split("=")[1] : null;

    return localTheme || cookieTheme || "light";
  }

  function setUserTheme(email, theme) {
    localStorage.setItem(themeKey(email), theme);
    localStorage.setItem("ncr_theme", theme);

    document.cookie =
      "ncr_theme=" + theme +
      "; Domain=.networkcommandref.com; Path=/; Max-Age=31536000; SameSite=Lax; Secure";

    const name = "ncr_theme_user_" + cookieKey(email);
    document.cookie =
      name + "=" + theme +
      "; Domain=.networkcommandref.com; Path=/; Max-Age=31536000; SameSite=Lax; Secure";
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle(
      "dark-mode",
      theme === "dark"
    );
  }

  function getInitialTheme() {
    const cookie = document.cookie
      .split("; ")
      .find(item => item.startsWith("ncr_theme="));

    const cookieTheme = cookie ? cookie.split("=")[1] : "";

    const legacyCookie = document.cookie
      .split("; ")
      .find(item => item.startsWith("ncr_theme_user_"));

    const legacyTheme = legacyCookie
      ? legacyCookie.split("=")[1]
      : "";

    const localTheme = localStorage.getItem("ncr_theme");

    if (cookieTheme === "dark" || cookieTheme === "light") {
      return cookieTheme;
    }

    if (legacyTheme === "dark" || legacyTheme === "light") {
      return legacyTheme;
    }

    if (localTheme === "dark" || localTheme === "light") {
      return localTheme;
    }

    return "light";
  }

  applyTheme(getInitialTheme());

  function createAccountMenu() {
    const topbar = document.querySelector(".topbar");
    if (!topbar || document.querySelector(".site-account-menu")) return;

    const wrapper = document.createElement("div");
    wrapper.className = "site-account-menu";

    wrapper.innerHTML = `
      <button class="site-account-trigger" type="button" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="8" r="3"></circle>
          <path d="M5 20c.8-3.3 3.1-5 7-5s6.2 1.7 7 5"></path>
        </svg>
        <span>Account</span>
      </button>

      <div class="site-account-panel" hidden>
        <span class="site-account-email">Checking account...</span>
        <a class="account-link" href="https://login.networkcommandref.com/">Account</a>
        <button class="sign-out-button" type="button">Sign out</button>
        <button class="delete-account-button" type="button">Delete account</button>
        <span class="site-theme-title">Appearance</span>
        <button type="button" data-theme-choice="light">☀ Light mode</button>
        <button type="button" data-theme-choice="dark">☾ Dark mode</button>
      </div>
    `;

    topbar.appendChild(wrapper);

    const trigger = wrapper.querySelector(".site-account-trigger");
    const panel = wrapper.querySelector(".site-account-panel");
    const email = wrapper.querySelector(".site-account-email");
    const signOut = wrapper.querySelector(".sign-out-button");
    const deleteAccount = wrapper.querySelector(".delete-account-button");
    const footerSignIn = document.querySelector('footer a[href*="#signin"]');
    const footerCreate = document.querySelector('footer a[href*="#signup"]');
    let signedInEmail = null;
    const accountLink = wrapper.querySelector(".account-link");

    trigger.addEventListener("click", event => {
      event.stopPropagation();
      const open = panel.hidden;
      panel.hidden = !open;
      trigger.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", () => {
      panel.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    });

    wrapper.querySelectorAll("[data-theme-choice]").forEach(button => {
      button.addEventListener("click", () => {
        const theme = button.dataset.themeChoice;
        if (!signedInEmail) return;
        setUserTheme(signedInEmail, theme);
        applyTheme(theme);
      });
    });


  function forceLightModeForSignedOut() {
    const darkButton = wrapper.querySelector('[data-theme-choice="dark"]');

    applyTheme("light");

    if (darkButton) {
      darkButton.disabled = true;
      darkButton.textContent = "☾ Dark mode — Account required";
      darkButton.classList.add("theme-disabled");
      darkButton.style.display = "block";
    }
  }

    signOut.addEventListener("click", async () => {
      document.cookie = "ncr_guest=; Domain=.networkcommandref.com; Path=/; Max-Age=0; SameSite=Lax; Secure";
      localStorage.removeItem("ncr_guest");
      localStorage.removeItem("ncr_guest_mode");
      sessionStorage.removeItem("ncr_guest");
      sessionStorage.removeItem("ncr_guest_mode");
      localStorage.setItem("ncr_theme", "light");
      document.cookie =
        "ncr_theme=light; Domain=.networkcommandref.com; Path=/; Max-Age=31536000; SameSite=Lax; Secure";
      document.documentElement.dataset.theme = "light";

      if (window.NCRAuth) {
        await NCRAuth.logout().catch(() => {});
      }

      window.location.replace(
        "https://login.networkcommandref.com/?signedout=1"
      );
    });

    deleteAccount?.addEventListener("click", async () => {
      const confirmed = window.confirm(
        "Delete your account permanently? This will remove your progress and quiz history."
      );

      if (!confirmed) return;

      deleteAccount.disabled = true;
      deleteAccount.textContent = "Deleting...";

      try {
        await NCRAuth.request("/auth/account", {
          method: "DELETE"
        });

        document.cookie =
          "ncr_guest=; Domain=.networkcommandref.com; Path=/; Max-Age=0; SameSite=Lax; Secure";

        localStorage.clear();
        sessionStorage.clear();

        window.location.replace(
          "https://login.networkcommandref.com/?deleted=1"
        );
      } catch (error) {
        deleteAccount.disabled = false;
        deleteAccount.textContent = "Delete account";
        window.alert(error.message || "Unable to delete the account.");
      }
    });

    if (window.NCRAuth) {
      NCRAuth.me().then(result => {
        if (result.user) {
          signedInEmail = result.user.email;
          email.textContent = result.user.email;

          if (footerSignIn) {
            footerSignIn.textContent = result.user.email;
            footerSignIn.title = "Open account settings";
            footerSignIn.href = "https://networkcommandref.com/account.html";
          }

          if (footerCreate) {
            footerCreate.textContent = "Sign out";
            footerCreate.href = "#";
            footerCreate.addEventListener("click", event => {
              event.preventDefault();
              signOut.click();
            });
          }
          applyTheme(getUserTheme(signedInEmail));
          if (accountLink) {
            accountLink.href = "https://networkcommandref.com/account.html";
          }
          if (accountLink) {
            accountLink.href = "https://networkcommandref.com/account.html";
          }
        } else {
          localStorage.setItem("ncr_theme", "light");
          document.documentElement.dataset.theme = "light";
          email.textContent = "Not signed in";
          signOut.style.display = "none";
          forceLightModeForSignedOut();
          document.querySelector('[data-theme-choice="dark"]').disabled = true;
          document.documentElement.dataset.theme = "light";
          localStorage.setItem("ncr_theme", "light");
        }
      }).catch(() => {
        email.textContent = "Not signed in";
        signOut.style.display = "none";
          forceLightModeForSignedOut();
      });
    } else {
      email.textContent = "Not signed in";
      signOut.style.display = "none";
          forceLightModeForSignedOut();
      document.querySelector('[data-theme-choice="dark"]').disabled = true;
      document.documentElement.dataset.theme = "light";
      localStorage.setItem("ncr_theme", "light");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createAccountMenu);
  } else {
    createAccountMenu();
  }
})();

(function forceNavigationTheme() {
  function updateNavigationTheme() {
    const dark =
      document.documentElement.dataset.theme === "dark" ||
      document.documentElement.classList.contains("dark-mode");

    document.querySelectorAll(".nav-dropdown").forEach(menu => {
      menu.style.backgroundColor = dark ? "#131f31" : "";
      menu.style.borderColor = dark ? "#30445e" : "";
      menu.style.boxShadow = dark ? "0 14px 35px rgba(0,0,0,.45)" : "";
    });

    document.querySelectorAll(
      ".nav-dropdown a, .nav-dropdown .menu-disabled"
    ).forEach(item => {
      item.style.backgroundColor = dark ? "#131f31" : "";
      item.style.color = dark ? "#eef5ff" : "";
    });
  }

  updateNavigationTheme();

  document.addEventListener("click", () => {
    setTimeout(updateNavigationTheme, 50);
  });

  new MutationObserver(updateNavigationTheme).observe(
    document.documentElement,
    {attributes:true, attributeFilter:["class","data-theme"]}
  );
})();

/* Network Command Ref — guest-only AdSense */
(function () {
  const host = window.location.hostname;
  const path = window.location.pathname;

  if (host === "login.networkcommandref.com") return;
  if (path === "/login.html" || path === "/account.html") return;
  if (document.querySelector("script[data-ncr-guest-ads]")) return;

  if (!window.NCRAuth) return;

  NCRAuth.me()
    .then(function (result) {
      // Signed-in users do not load ads.
      if (result && result.user) return;

      const script = document.createElement("script");
      script.async = true;
      script.dataset.ncrGuestAds = "true";
      script.src =
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4312587790027405";
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    })
    .catch(function () {
      // Fail closed: do not show ads if login status cannot be checked.
    });
})();
