/**
 * THIRANEX EduTech LLP — Landing Page Interactions
 * Pure Vanilla JavaScript (no external dependencies)
 */

(function () {
  "use strict";

  // =========================================================================
  // CONFIGURATION: Official Student Registration URL
  // =========================================================================
  const THIRANEX_APPLY_URL = "https://www.thiranex.in/register.html";

  // Sync general apply CTA links to the configured URL (preserving ?domain= params)
  const applyLinks = document.querySelectorAll(".js-apply-cta");
  applyLinks.forEach((link) => {
    const currentHref = link.getAttribute("href") || "";
    if (!currentHref.startsWith(THIRANEX_APPLY_URL)) {
      link.setAttribute("href", THIRANEX_APPLY_URL);
    }
  });

  // Update copyright year automatically
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // =========================================================================
  // 1. Sticky Header & Back-to-Top Visibility
  // =========================================================================
  const siteHeader = document.getElementById("top");
  const backToTopBtn = document.getElementById("backToTop");

  function handleScrollState() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollY > 12);
    }

    if (backToTopBtn) {
      if (scrollY > 450) {
        backToTopBtn.hidden = false;
      } else {
        backToTopBtn.hidden = true;
      }
    }
  }

  window.addEventListener("scroll", handleScrollState, { passive: true });
  handleScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // =========================================================================
  // 2. Responsive Mobile Navigation
  // =========================================================================
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navMenu.classList.toggle("is-open", isOpen);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // =========================================================================
  // 3. Smooth Scrolling with Sticky Header Offset & Active Nav Highlight
  // =========================================================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerHeight = siteHeader ? siteHeader.offsetHeight : 76;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight + 2;

      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  const sections = document.querySelectorAll("main section[id], footer[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const href = link.getAttribute("href");
              link.classList.toggle("active", href === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  // =========================================================================
  // 4. Scroll Reveal Animations (IntersectionObserver)
  // =========================================================================
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // =========================================================================
  // 5. Interactive Internship Domain Filtering & Quick-Explore Modal
  // =========================================================================
  const filterButtons = document.querySelectorAll(".filter-btn");
  const domainCards = document.querySelectorAll(".domain-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFilter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      domainCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = selectedFilter === "all" || category === selectedFilter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  const domainModal = document.getElementById("domainModal");
  const closeDomainModalBtn = document.getElementById("closeDomainModal");
  const domainModalTitle = document.getElementById("domainModalTitle");
  const domainModalDesc = document.getElementById("domainModalDesc");
  const modalApplyBtn = document.getElementById("modalApplyBtn");
  let lastFocusedElement = null;

  function openModal(modalEl, triggerEl) {
    if (!modalEl) return;
    lastFocusedElement = triggerEl || document.activeElement;
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modalEl.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".js-domain-select").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".domain-card");
      const domainName = button.getAttribute("data-domain-name") || "Internship Domain";
      const desc = card ? card.querySelector(".domain-desc")?.textContent?.trim() : "";

      if (domainModalTitle) domainModalTitle.textContent = domainName;
      if (domainModalDesc) domainModalDesc.textContent = desc || "";
      if (modalApplyBtn) {
        const url = new URL(THIRANEX_APPLY_URL);
        url.searchParams.set("domain", domainName);
        modalApplyBtn.setAttribute("href", url.toString());
      }

      openModal(domainModal, button);
    });
  });

  if (closeDomainModalBtn) {
    closeDomainModalBtn.addEventListener("click", () => closeModal(domainModal));
  }

  if (domainModal) {
    domainModal.addEventListener("click", (event) => {
      if (event.target === domainModal) closeModal(domainModal);
    });
  }

  // =========================================================================
  // 6. FAQ Accordion
  // =========================================================================
  const faqTriggers = document.querySelectorAll(".faq-trigger");

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const targetId = trigger.getAttribute("aria-controls");
      const targetPanel = targetId ? document.getElementById(targetId) : null;

      // Collapse other open items for clean readability
      faqTriggers.forEach((otherTrigger) => {
        if (otherTrigger !== trigger) {
          otherTrigger.setAttribute("aria-expanded", "false");
          const otherId = otherTrigger.getAttribute("aria-controls");
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      if (targetPanel) {
        targetPanel.hidden = isExpanded;
      }
    });
  });

  // =========================================================================
  // 7. Legal Information Modal (Privacy Policy, Terms, Disclaimer)
  // =========================================================================
  const legalModal = document.getElementById("legalModal");
  const closeLegalModalBtn = document.getElementById("closeLegalModal");
  const legalModalTitle = document.getElementById("legalModalTitle");
  const legalModalBody = document.getElementById("legalModalBody");

  const legalContent = {
    privacy: {
      title: "Privacy Policy",
      html: `
        <p>THIRANEX EduTech LLP ("Thiranex", "we", "our") respects the privacy of students, applicants, and website visitors.</p>
        <h4>Information Collection</h4>
        <p>This informational website does not store personal form submissions locally. When you choose to proceed to our official application portal or external AICTE portal, any information you submit is governed by the respective portal's application workflow.</p>
        <h4>Contact &amp; Inquiries</h4>
        <p>If you contact us directly via <a href="mailto:info@thiranex.in">info@thiranex.in</a>, your email address and inquiry details are used solely to respond to your request.</p>
      `,
    },
    terms: {
      title: "Terms & Conditions",
      html: `
        <p>By accessing <strong>https://thiranex.org</strong>, you agree to use this website for lawful educational and career exploration purposes.</p>
        <h4>Programme &amp; Portal Terms</h4>
        <p>Internship opportunities listed through the AICTE National Internship Portal are subject to the terms, eligibility rules, and schedules published on that portal. Independent Thiranex skill development and internship programmes are governed by THIRANEX EduTech LLP programme guidelines.</p>
        <h4>Certification</h4>
        <p>Completion certificates are issued only upon fulfilling project deliverables and programme completion criteria.</p>
      `,
    },
    disclaimer: {
      title: "Disclaimer",
      html: `
        <p><strong>AICTE Employer Registration Notice:</strong> THIRANEX EduTech LLP is registered as an employer on the AICTE National Internship Portal (<a href="https://internship.aicte-india.org/" target="_blank" rel="noopener noreferrer">internship.aicte-india.org</a>).</p>
        <p>Thiranex is not an AICTE-approved academic institution, and not all independent Thiranex programmes are AICTE-approved. Opportunities listed through the AICTE National Internship Portal are clearly distinguished from independent Thiranex skill development programmes.</p>
        <p>For official clarification, write to <a href="mailto:info@thiranex.in">info@thiranex.in</a>.</p>
      `,
    },
  };

  document.querySelectorAll(".js-open-legal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-legal");
      const doc = key ? legalContent[key] : null;
      if (!doc) return;

      if (legalModalTitle) legalModalTitle.textContent = doc.title;
      if (legalModalBody) legalModalBody.innerHTML = doc.html;
      openModal(legalModal, btn);
    });
  });

  if (closeLegalModalBtn) {
    closeLegalModalBtn.addEventListener("click", () => closeModal(legalModal));
  }

  if (legalModal) {
    legalModal.addEventListener("click", (event) => {
      if (event.target === legalModal) closeModal(legalModal);
    });
  }

  // =========================================================================
  // 8. Registration Urgency Popup with Live Countdown Timer
  // =========================================================================
  const regPopup = document.getElementById("registrationPopup");
  const closeRegPopupBtn = document.getElementById("closeRegPopup");
  const dismissRegPopupBtn = document.getElementById("dismissRegPopup");
  const regHoursEl = document.getElementById("regHours");
  const regMinutesEl = document.getElementById("regMinutes");
  const regSecondsEl = document.getElementById("regSeconds");

  const TIMER_DURATION_SEC = 15 * 60; // 15-minute urgency window
  const STORAGE_KEY_END = "thiranex_reg_timer_end";
  const STORAGE_KEY_SHOWN = "thiranex_reg_popup_shown";

  function getRemainingSeconds() {
    let endTime = Number(sessionStorage.getItem(STORAGE_KEY_END));
    const now = Date.now();
    if (!endTime || Number.isNaN(endTime) || endTime <= now) {
      endTime = now + TIMER_DURATION_SEC * 1000;
      sessionStorage.setItem(STORAGE_KEY_END, String(endTime));
    }
    return Math.max(0, Math.floor((endTime - now) / 1000));
  }

  function updateCountdownDisplay() {
    const remaining = getRemainingSeconds();
    const hrs = Math.floor(remaining / 3600);
    const mins = Math.floor((remaining % 3600) / 60);
    const secs = remaining % 60;

    if (regHoursEl) regHoursEl.textContent = String(hrs).padStart(2, "0");
    if (regMinutesEl) regMinutesEl.textContent = String(mins).padStart(2, "0");
    if (regSecondsEl) regSecondsEl.textContent = String(secs).padStart(2, "0");
  }

  if (regPopup) {
    updateCountdownDisplay();
    setInterval(updateCountdownDisplay, 1000);

    // Show automatically after 3.5 seconds once per session
    if (!sessionStorage.getItem(STORAGE_KEY_SHOWN)) {
      setTimeout(() => {
        if (
          (!domainModal || domainModal.hidden) &&
          (!legalModal || legalModal.hidden)
        ) {
          sessionStorage.setItem(STORAGE_KEY_SHOWN, "1");
          openModal(regPopup);
        }
      }, 3500);
    }

    if (closeRegPopupBtn) {
      closeRegPopupBtn.addEventListener("click", () => closeModal(regPopup));
    }

    if (dismissRegPopupBtn) {
      dismissRegPopupBtn.addEventListener("click", () => closeModal(regPopup));
    }

    regPopup.addEventListener("click", (event) => {
      if (event.target === regPopup) closeModal(regPopup);
    });
  }

  // Global Escape handler for open modals
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal(domainModal);
      closeModal(legalModal);
      closeModal(regPopup);
    }
  });
})();
