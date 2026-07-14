"use strict";
(() => {
  const cfg = window.BUSINESS_CONFIG || {};
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const $ = (selector, root = document) => root.querySelector(selector);
  const encode = (value) => encodeURIComponent(value || "");
  const waUrl = (message) => `https://wa.me/${cfg.whatsappNumber}?text=${encode(message || cfg.generalWhatsAppMessage)}`;

  const setText = (selector, value) => $$(selector).forEach((node) => { node.textContent = value; });
  const setHref = (selector, value) => $$(selector).forEach((node) => { node.href = value; });

  function applyConfig() {
    setText("[data-phone-display]", cfg.phoneDisplay);
    setText("[data-instagram-username]", cfg.instagramUsername);
    setText("[data-rating]", cfg.rating);
    setText("[data-review-count]", cfg.reviewCount);
    setText("[data-address]", cfg.address);
    setHref("[data-phone-link]", cfg.telephoneLink);
    setHref("[data-instagram-link]", cfg.instagramUrl);
    setHref("[data-maps-link]", cfg.mapsUrl);
    $$('[data-whatsapp-link]').forEach((link) => {
      const service = link.dataset.service;
      const message = link.dataset.message || (service
        ? `Hello Tuyo Unisex Salon, I would like to enquire about ${service}. Please share the available appointment timings and price details.`
        : cfg.generalWhatsAppMessage);
      link.href = waUrl(message);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  function initNavigation() {
    const toggle = $("[data-menu-toggle]");
    const nav = $("[data-mobile-nav]");
    const header = $("[data-site-header]");
    if (toggle && nav) {
      const close = () => { toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open navigation"); nav.classList.remove("is-open"); };
      const open = () => { toggle.setAttribute("aria-expanded", "true"); toggle.setAttribute("aria-label", "Close navigation"); nav.classList.add("is-open"); };
      toggle.addEventListener("click", () => toggle.getAttribute("aria-expanded") === "true" ? close() : open());
      $$('a', nav).forEach((link) => link.addEventListener("click", close));
      document.addEventListener("keydown", (event) => { if (event.key === "Escape") { close(); toggle.focus(); } });
      document.addEventListener("click", (event) => { if (!nav.contains(event.target) && !toggle.contains(event.target)) close(); });
    }
    const path = location.pathname.split("/").pop() || "index.html";
    $$('[data-nav-link]').forEach((link) => {
      if (link.getAttribute("href") === path) link.setAttribute("aria-current", "page");
    });
    const updateHeader = () => header && header.classList.toggle("is-scrolled", scrollY > 20);
    updateHeader(); addEventListener("scroll", updateHeader, { passive: true });
  }

  function initAccordion() {
    $$('[data-accordion-button]').forEach((button) => {
      button.addEventListener("click", () => {
        const expanded = button.getAttribute("aria-expanded") === "true";
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        button.setAttribute("aria-expanded", String(!expanded));
        if (panel) panel.hidden = expanded;
      });
    });
  }

  function initForms() {
    $$('[data-whatsapp-form]').forEach((form) => {
      const status = $('[data-form-status]', form);
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          if (status) status.textContent = "Please complete all required fields before continuing.";
          return;
        }
        const data = new FormData(form);
        const lines = [
          "Hello Tuyo Unisex Salon, I would like to make an appointment enquiry.",
          "",
          `Name: ${data.get("name") || ""}`,
          `Mobile: ${data.get("mobile") || ""}`,
          data.get("email") ? `Email: ${data.get("email")}` : null,
          `Preferred service: ${data.get("service") || ""}`,
          `Preferred date: ${data.get("date") || ""}`,
          `Preferred time: ${data.get("time") || ""}`,
          data.get("message") ? `Message: ${data.get("message")}` : null,
          "",
          "Please confirm service availability, current price and appointment timing. I understand this message does not confirm the appointment."
        ].filter(Boolean);
        if (status) status.textContent = "Your enquiry is ready. Please send the message through WhatsApp to contact the salon.";
        window.open(waUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
      });
    });
  }

  function initGallery() {
    const items = $$('[data-gallery-category]');
    const filters = $$('[data-filter]');
    filters.forEach((button) => button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filters.forEach((b) => b.classList.toggle("is-active", b === button));
      items.forEach((item) => { item.hidden = filter !== "all" && item.dataset.galleryCategory !== filter; });
    }));

    const lightbox = $('[data-lightbox]');
    if (!lightbox) return;
    const image = $('[data-lightbox-image]', lightbox);
    const caption = $('[data-lightbox-caption]', lightbox);
    const triggers = $$('[data-lightbox-src]');
    let current = 0; let lastFocused = null;
    const visibleTriggers = () => triggers.filter((el) => !el.closest('[data-gallery-category]')?.hidden);
    const show = (index) => {
      const list = visibleTriggers(); if (!list.length) return;
      current = (index + list.length) % list.length;
      const trigger = list[current];
      image.src = trigger.dataset.lightboxSrc;
      image.alt = trigger.dataset.lightboxCaption || "Gallery image";
      caption.textContent = trigger.dataset.lightboxCaption || "";
    };
    const open = (trigger) => {
      const list = visibleTriggers(); current = list.indexOf(trigger); lastFocused = trigger;
      show(current); lightbox.hidden = false; document.body.style.overflow = "hidden";
      $('[data-lightbox-close]', lightbox)?.focus();
    };
    const close = () => { lightbox.hidden = true; document.body.style.overflow = ""; lastFocused?.focus(); };
    triggers.forEach((trigger) => trigger.addEventListener("click", () => open(trigger)));
    $('[data-lightbox-close]', lightbox)?.addEventListener("click", close);
    $('[data-lightbox-prev]', lightbox)?.addEventListener("click", () => show(current - 1));
    $('[data-lightbox-next]', lightbox)?.addEventListener("click", () => show(current + 1));
    lightbox.addEventListener("click", (event) => { if (event.target === lightbox) close(); });
    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
      if (event.key === "Tab") {
        const controls = $$('button', lightbox).filter((el) => !el.disabled);
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
  }

  function initReveal() {
    const nodes = $$('.reveal');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.classList.add('is-visible')); return;
    }
    const observer = new IntersectionObserver((entries, obs) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
    }), { threshold: .12 });
    nodes.forEach((node) => observer.observe(node));
  }

  function initBackToTop() {
    const button = $('[data-back-to-top]'); if (!button) return;
    const update = () => button.classList.toggle('is-visible', scrollY > 700);
    update(); addEventListener('scroll', update, { passive: true });
    button.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  }

  function initDates() {
    setText('[data-current-year]', String(new Date().getFullYear()));
    const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    $$('input[type="date"]').forEach((input) => { input.min = today.toISOString().split('T')[0]; });
  }

  applyConfig(); initNavigation(); initAccordion(); initForms(); initGallery(); initReveal(); initBackToTop(); initDates();
})();
