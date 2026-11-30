(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  const workGroup = document.querySelector(".nav-group");
  const workButton = document.querySelector(".nav-group-toggle");
  const headerEl = document.querySelector(".site-header");

  const setMenu = (open) => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    if (!open && workGroup && workButton) {
      workGroup.classList.remove("open");
      workButton.setAttribute("aria-expanded", "false");
    }
  };

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenu(false);
        if (menuButton) menuButton.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (nav.classList.contains("open") && !nav.contains(event.target) && !menuButton.contains(event.target)) {
        setMenu(false);
      }
    });
  }

  if (workButton && workGroup) {
    workButton.addEventListener("click", () => {
      const expanded = workButton.getAttribute("aria-expanded") === "true";
      workButton.setAttribute("aria-expanded", String(!expanded));
      workGroup.classList.toggle("open", !expanded);
    });
    document.addEventListener("click", (event) => {
      if (!workGroup.contains(event.target)) {
        workGroup.classList.remove("open");
        workButton.setAttribute("aria-expanded", "false");
      }
    });
  }


  // Compact mobile shortcuts remain fixed at the bottom edge while browsing.
  if (!document.querySelector(".mobile-quick-actions")) {
    const quickActions = document.createElement("nav");
    quickActions.className = "mobile-quick-actions";
    quickActions.setAttribute("aria-label", "Quick actions");
    quickActions.innerHTML = `
      <a class="mobile-quick-action mobile-quick-action-email" href="mailto:imassinnovation.org@gmail.com?subject=Enquiry%20to%20iMass%20Innovation" aria-label="Email iMass Innovation">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8" />
          <path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>Email</span>
      </a>
      <a class="mobile-quick-action mobile-quick-action-donate" href="/donate/" aria-label="Support the work of iMass Innovation">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.4 8.7c0 5.1-8.4 10.2-8.4 10.2S3.6 13.8 3.6 8.7A4.1 4.1 0 0 1 12 7.2a4.1 4.1 0 0 1 8.4 1.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>Donate</span>
      </a>`;
    document.body.appendChild(quickActions);
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const updateHeader = () => {
    if (headerEl) headerEl.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Reveal motion is progressive: all content remains available when JS is disabled.
  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealItems.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealItems.forEach((item) => item.classList.add("reveal-pending"));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          entry.target.classList.remove("reveal-pending");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("revealed"));
  }

  const copyButton = document.querySelector("[data-copy-account]");
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const account = document.querySelector("#accountNo")?.textContent?.trim() || "";
      const status = document.querySelector("#copyStatus");
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(account);
        } else {
          const field = document.createElement("textarea");
          field.value = account;
          field.setAttribute("readonly", "");
          field.style.position = "fixed";
          field.style.opacity = "0";
          document.body.appendChild(field);
          field.select();
          const copied = document.execCommand("copy");
          field.remove();
          if (!copied) throw new Error("Clipboard unavailable");
        }
        copyButton.textContent = "Account number copied";
        if (status) status.textContent = "Copied. Please verify the beneficiary name and account details directly with iMass Innovation before transferring.";
      } catch (error) {
        if (status) status.textContent = "Copy is unavailable in this browser. Select the account number and copy it manually, then verify all details directly with iMass Innovation.";
      }
    });
  }

  // Static GitHub Pages forms prepare an email; they do not transmit data to a server.
  document.querySelectorAll("[data-email-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = form.getAttribute("data-form-subject") || "Enquiry for iMass Innovation";
      const lines = [];
      for (const [key, value] of data.entries()) {
        lines.push(`${key.charAt(0).toUpperCase()}${key.slice(1)}: ${String(value).trim()}`);
      }
      const mailto = `mailto:imassinnovation.org@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n\n"))}`;
      window.location.href = mailto;
    });
  });
})();
