import "./style.css";
import { servicesData } from "./servicesData.js";

document.addEventListener("DOMContentLoaded", () => {
  // --- Initialize Lenis Smooth Scrolling ---
  let lenis;
  if (typeof Lenis !== "undefined") {
    lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.9,
      gestureOrientation: "vertical",
      normalizeWheel: false,
      smoothTouch: false,
    });

    // Scroll RAF
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // --- Dynamic Year Update ---
  const currentYear = new Date().getFullYear();
  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = currentYear;
  });

  // --- Preloader Animation ---
  function initLoaderThreeSteps() {
    if (typeof gsap === "undefined") return;
    const tl = gsap.timeline();

    gsap.defaults({
      ease: "Expo.easeInOut",
      duration: 1.5,
    });

    const randomNumbers1 = gsap.utils.random([2, 3, 4]);
    const randomNumbers2 = gsap.utils.random([5, 6]);
    const randomNumbers3 = gsap.utils.random([1, 5]);
    const randomNumbers4 = gsap.utils.random([7, 8, 9]);

    tl.set(".home-preloader", { display: "block" });
    tl.set(".loading-screen", { display: "flex", opacity: 1 });

    tl.set(".loading-screen > *", {
      opacity: 0,
      y: "1.5rem",
    });

    tl.set(".loading__progress-inner", { scaleX: 0 });

    tl.set(
      ".loading__number-group.is--first .loading__number-wrap, .loading__percentage",
      { yPercent: 100 }
    );

    tl.set(
      ".loading__number-group.is--second .loading__number-wrap, .loading__number-group.is--third .loading__number-wrap",
      { yPercent: 10 }
    );

    // Fade IN Preloader Info
    tl.to(".loading-screen > *", {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.1,
    });

    // Step 1
    tl.to(".loading__progress-inner", {
      scaleX: (randomNumbers1 + "" + randomNumbers3) / 100,
    });

    tl.to(
      ".loading__percentage",
      {
        yPercent: 0,
      },
      "<"
    );

    tl.to(
      ".loading__number-group.is--second .loading__number-wrap",
      {
        yPercent: (randomNumbers1 - 1) * -10,
      },
      "<"
    );

    tl.to(
      ".loading__number-group.is--third .loading__number-wrap",
      {
        yPercent: (randomNumbers3 - 1) * -10,
      },
      "<"
    );

    // Step 2
    tl.to(".loading__progress-inner", {
      scaleX: (randomNumbers2 + "" + randomNumbers4) / 100,
    });

    tl.to(
      ".loading__number-group.is--second .loading__number-wrap",
      {
        yPercent: (randomNumbers2 - 1) * -10,
      },
      "<"
    );

    tl.to(
      ".loading__number-group.is--third .loading__number-wrap",
      {
        yPercent: (randomNumbers4 - 1) * -10,
      },
      "<"
    );

    // Step 3 (100%)
    tl.to(".loading__progress-inner", {
      scaleX: 1,
    });

    tl.to(
      ".loading__number-group.is--second .loading__number-wrap",
      {
        yPercent: -90,
      },
      "<"
    );

    tl.to(
      ".loading__number-group.is--third .loading__number-wrap",
      {
        yPercent: -90,
      },
      "<"
    );

    tl.to(
      ".loading__number-group.is--first .loading__number-wrap",
      {
        yPercent: 0,
      },
      "<"
    );

    // Fade OUT Preloader Contents
    tl.to(".loading-screen > *", {
      opacity: 0,
      y: "-1.5rem",
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.1,
    });

    // Fade out preloader overlay
    tl.to(".home-preloader", {
      opacity: 0,
      duration: 0.4,
    });

    tl.set(".home-preloader", {
      display: "none",
    });

    // Trigger hero animations click logic
    tl.add(() => {
      document.querySelector(".home-preloader")?.click();
    });
  }

  // Run preloader
  initLoaderThreeSteps();

  // --- Scramble and Reveal on Scroll ---
  function initScrambleOnScroll() {
    if (typeof gsap === "undefined" || typeof SplitText === "undefined" || typeof ScrambleTextPlugin === "undefined") {
      // If plugins are not loaded or registered yet, retry in a bit
      setTimeout(initScrambleOnScroll, 100);
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

    function createScramble(target, mode, delay = 0) {
      const split = new SplitText(target, {
        type: "words, chars",
        wordsClass: "word",
        charsClass: "char",
      });
      let elements, duration, stagger;
      if (mode === "words" || mode === "words-hero") {
        elements = split.words;
        duration = 1;
        stagger = 0.01;
      } else {
        elements = split.chars;
        duration = 1.5;
        stagger = 0.05;
      }
      const animConfig = {
        duration,
        stagger,
        delay,
        scrambleText: {
          text: "{original}",
          chars: "Λ Π Σ β",
          speed: 0.5,
          revealDelay: 0.5,
        },
        onComplete: () => split.revert(),
      };
      if (mode !== "words-hero") {
        animConfig.scrollTrigger = {
          trigger: target,
          start: "top bottom",
          once: true,
        };
      }
      if (mode === "words-hero") {
        gsap.to(target, {
          opacity: 0,
          duration: 1,
          delay: 7.5,
          ease: "power2.in",
        });
      }
      gsap.to(elements, animConfig);
    }

    // Chars mode
    document.querySelectorAll('[text-animate="scramble-chars"]').forEach((el) => {
      createScramble(el, "chars");
    });
    // Words mode
    document.querySelectorAll('[text-animate="scramble-words"]').forEach((el) => {
      createScramble(el, "words");
    });
    // Words Hero mode
    document.querySelectorAll('[text-animate="scramble-words-hero"]').forEach((el) => {
      createScramble(el, "words-hero", 6);
    });

    // Fade In Children
    if (window.$) {
      $("[fade-in]").each(function () {
        gsap.timeline({
          scrollTrigger: {
            trigger: this,
            start: "top bottom",
            end: "bottom bottom",
          },
        }).from($(this).children(), {
          opacity: 0,
          y: "1.5rem",
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.05,
          delay: 0.5,
        });
      });

      // Fade In Self
      $("[fade-in-self]").each(function () {
        gsap.timeline({
          scrollTrigger: {
            trigger: this,
            start: "top bottom",
            end: "bottom bottom",
          },
        }).from($(this), {
          opacity: 0,
          y: "1.5rem",
          duration: 0.8,
          ease: "power3.out",
          delay: 0.5,
        });
      });
    }

    // Avoid Flashing Content
    document.fonts.ready.then(() => {
      gsap.set(".page-wrapper", { opacity: 1 });
    });
  }

  // Trigger scroll reveals
  initScrambleOnScroll();


  // --- Scroll State for Navbar ---
  if (window.$ && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    let nav = $(".nav");
    $(nav).each(function () {
      gsap.timeline({
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "+=80",
          onEnterBack: () => {
            nav.removeClass("is-scrolled");
          },
          onLeave: () => {
            nav.addClass("is-scrolled");
          },
        },
      });
    });

    let navBg = $(".nav_bg");
    let navBgTrigger = $("[data-nav-bg-trigger]");
    $(navBg).each(function () {
      gsap.timeline({
        scrollTrigger: {
          trigger: navBgTrigger,
          start: "top top",
          end: "bottom top",
          onEnterBack: () => {
            navBg.removeClass("is-scrolled");
          },
          onLeave: () => {
            navBg.addClass("is-scrolled");
          },
        },
      });
    });
  }

  // --- Mobile Drawer Overlay Interaction ---
  function initMenuOpen() {
    const navLinks = document.querySelectorAll("[data-nav-link]");
    navLinks.forEach((item, index) => {
      item.style.transitionDelay = `${index * 0.05}s`;
    });

    const toggleBtns = document.querySelectorAll('[data-nav-button="toggle"]');
    const closeBtns = document.querySelectorAll('[data-nav-button="close"]');
    const navStatusEl = document.querySelector("[data-nav-status]");

    const keyHandler = (e) => {
      if (e.keyCode === 27 && navStatusEl?.getAttribute("data-nav-status") === "open") {
        navStatusEl.setAttribute("data-nav-status", "closed");
        lenis?.start();
      }
    };

    const toggleHandler = () => {
      if (!navStatusEl) return;
      const isClosed = navStatusEl.getAttribute("data-nav-status") === "closed";
      navStatusEl.setAttribute("data-nav-status", isClosed ? "open" : "closed");
      isClosed ? lenis?.stop() : lenis?.start();
    };

    const closeHandler = () => {
      if (!navStatusEl) return;
      navStatusEl.setAttribute("data-nav-status", "closed");
      lenis?.start();
    };

    toggleBtns.forEach((btn) => btn.addEventListener("click", toggleHandler));
    closeBtns.forEach((btn) => btn.addEventListener("click", closeHandler));
    navLinks.forEach((link) => link.addEventListener("click", closeHandler));
    document.addEventListener("keydown", keyHandler);

    return () => {
      toggleBtns.forEach((btn) => btn.removeEventListener("click", toggleHandler));
      closeBtns.forEach((btn) => btn.removeEventListener("click", closeHandler));
      navLinks.forEach((link) => link.removeEventListener("click", closeHandler));
      document.removeEventListener("keydown", keyHandler);
    };
  }

  let cleanupMenu = null;
  function handleResponsiveInit() {
    const isTabletDown = window.matchMedia("(max-width: 991px)").matches;
    if (isTabletDown && !cleanupMenu) {
      cleanupMenu = initMenuOpen();
    } else if (!isTabletDown && cleanupMenu) {
      cleanupMenu();
      cleanupMenu = null;
      const navStatusEl = document.querySelector("[data-nav-status]");
      if (navStatusEl) navStatusEl.setAttribute("data-nav-status", "closed");
      lenis?.start();
    }
  }

  handleResponsiveInit();
  window.addEventListener("resize", handleResponsiveInit);

  // --- Accordions Toggle Behavior ---
  function initAccordions() {
    const accordions = document.querySelectorAll('[data-accordion="component"]');
    accordions.forEach((acc) => {
      acc.addEventListener("click", () => {
        const parent = acc.parentElement;
        const isOpen = acc.getAttribute("data-accordion-state") === "open";

        parent.querySelectorAll('[data-accordion="component"]').forEach((sibling) => {
          sibling.setAttribute("data-accordion-state", "close");
        });

        acc.setAttribute("data-accordion-state", isOpen ? "close" : "open");
      });
    });
  }
  initAccordions();

  // --- Tooltips Click Behavior (Desktop) ---
  function initTooltipBehavior() {
    const desktopBreakpoint = 992;
    if (window.innerWidth < desktopBreakpoint) return;

    const tooltipSelector = "[data-tooltip-status]";
    const closeSelector = "[data-tooltip-close]";

    // Clean old listeners by cloning elements
    document.querySelectorAll(tooltipSelector).forEach((item) => {
      item.replaceWith(item.cloneNode(true));
    });
    document.querySelectorAll(closeSelector).forEach((btn) => {
      btn.replaceWith(btn.cloneNode(true));
    });

    const tooltips = document.querySelectorAll(tooltipSelector);
    const closeButtons = document.querySelectorAll(closeSelector);

    tooltips.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.stopPropagation();
        const parent = item.parentElement;

        if (parent) {
          parent.querySelectorAll(tooltipSelector).forEach((sibling) => {
            if (sibling !== item) {
              sibling.setAttribute("data-tooltip-status", "closed");
            }
          });
        }

        const current = item.getAttribute("data-tooltip-status");
        const newState = current === "open" ? "closed" : "open";
        item.setAttribute("data-tooltip-status", newState);
      });
    });

    closeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(tooltipSelector).forEach((tooltip) => {
          tooltip.setAttribute("data-tooltip-status", "closed");
        });
      });
    });
  }
  initTooltipBehavior();
  window.addEventListener("resize", initTooltipBehavior);

  // --- Service Detail Drawer & Form Handlers ---
  const drawerOverlay = document.getElementById("drawerOverlay");
  const serviceDrawer = document.getElementById("serviceDrawer");
  const drawerClose = document.getElementById("drawerClose");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerContent = document.getElementById("drawerContent");

  const closeDrawer = () => {
    drawerOverlay?.classList.remove("open");
    serviceDrawer?.classList.remove("open");
    serviceDrawer?.setAttribute("aria-hidden", "true");
    lenis?.start();
  };

  const openDrawer = (serviceId) => {
    const data = servicesData[serviceId];
    if (!data) return;

    if (drawerTitle) drawerTitle.textContent = data.title;

    let contentHtml = `
      <div class="drawer-tagline">${data.tagline}</div>
      <p class="drawer-desc">${data.description}</p>
      
      <div class="drawer-subtitle">Why This Matters</div>
      <ul class="drawer-importance-list" style="padding-left: 0;">
        ${data.importance ? data.importance.map(item => `
          <li>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 16px; height: 16px; margin-top: 4px; color: var(--base--bright-blue);"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span>${item}</span>
          </li>
        `).join('') : ''}
      </ul>

      <div class="drawer-subtitle">What We Offer</div>
      <div class="drawer-offerings-grid">
        ${data.offerings ? data.offerings.map(item => `
          <div class="drawer-offering-card">
            <h5>${item.title}</h5>
            <p>${item.desc}</p>
          </div>
        `).join('') : ''}
      </div>
    `;

    if (data.process) {
      contentHtml += `
        <div class="drawer-subtitle">Our Development Process</div>
        <div class="drawer-offerings-grid" style="grid-template-columns: 1fr; gap: 1rem; margin-bottom: 2.5rem;">
          ${data.process.map(item => `
            <div class="drawer-offering-card" style="border-left: 3px solid var(--base--bright-blue);">
              <h5 style="color: var(--base--bright-blue); font-weight:700;">${item.phase}</h5>
              <p>${item.desc}</p>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (data.plans) {
      contentHtml += `
        <div class="drawer-subtitle">Networq’s Plans</div>
        <div class="drawer-pricing-grid">
          ${data.plans.map(plan => `
            <div class="drawer-price-card ${plan.popular ? 'popular' : ''}">
              ${plan.popular ? '<div class="price-tag-pop">Best Value</div>' : ''}
              <h4>${plan.name}</h4>
              <ul class="price-features-list">
                ${plan.features.map(feat => `
                  <li>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 14px; height: 14px; color: var(--base--bright-blue);"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                    <span>${feat}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (data.whyChoose) {
      contentHtml += `
        <div class="drawer-whychoose-box">
          <h5 style="font-family: var(--font-family--headings); font-weight:700; font-size: 1.1rem; margin-bottom:0.8rem; color: var(--base--white);">Why Partner with Networq Global?</h5>
          <p>${data.whyChoose}</p>
        </div>
      `;
    } else if (data.whyChooseList) {
      contentHtml += `
        <div class="drawer-whychoose-box">
          <h5 style="font-family: var(--font-family--headings); font-weight:700; font-size: 1.1rem; margin-bottom:0.8rem; color: var(--base--white);">Why Partner with Networq Global?</h5>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem; padding-left:0;">
            ${data.whyChooseList.map(item => `
              <li style="display: flex; gap: 10px; font-size: 0.9rem; color:var(--neutral--navy-50);">
                <span style="color: var(--base--bright-blue);">✓</span> ${item}
              </li>
            `).join('')}
          </ul>
        </div>
      `;
    }

    if (data.faqs && data.faqs.length > 0) {
      contentHtml += `
        <div class="drawer-subtitle">Service FAQs</div>
        <div style="margin-bottom: 2.5rem; display:flex; flex-direction:column; gap:0.8rem;">
          ${data.faqs.map((faq, index) => `
            <div class="accordion_item" style="border: 1px solid var(--neutral--navy-800); border-radius: 8px; overflow: hidden; background-color: var(--base--navy);">
              <div data-accordion="component" data-accordion-state="close" class="accordion_toggle" style="cursor: pointer; padding: 1.2rem; display: flex; justify-content: space-between; align-items: center;">
                <div style="font-family: var(--font-family--headings); font-weight: 600; font-size: 1rem; color: var(--base--white);">${faq.q}</div>
                <div class="accordion_toggle-icon-wrap" style="width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; position: relative;">
                  <div class="accordion_toggle-icon-dash" style="width: 10px; height: 2px; background: var(--base--bright-blue); position: absolute;"></div>
                  <div class="accordion_toggle-icon-dash is-moving" style="width: 2px; height: 10px; background: var(--base--bright-blue); position: absolute;"></div>
                </div>
              </div>
              <div class="accordion_pane" style="display: grid; transition: grid-template-rows 0.5s ease;">
                <div class="accordion_pane-content" style="overflow: hidden;">
                  <div style="padding: 0 1.2rem 1.2rem; color: var(--neutral--navy-100); line-height: 1.5; border-top: 1px solid var(--neutral--navy-800); padding-top: 1rem; font-size: 0.9rem;">
                    ${faq.a}
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    contentHtml += `
      <button class="drawer-cta-btn" id="drawerConnectBtn">Connect Now</button>
    `;

    if (drawerContent) {
      drawerContent.innerHTML = contentHtml;
      
      // Bind accordion clicks in drawer content
      drawerContent.querySelectorAll('[data-accordion="component"]').forEach(acc => {
        acc.addEventListener("click", () => {
          const parent = acc.parentElement;
          const isOpen = acc.getAttribute("data-accordion-state") === "open";
          parent.parentElement.querySelectorAll('[data-accordion="component"]').forEach(sibling => {
            sibling.setAttribute("data-accordion-state", "close");
          });
          acc.setAttribute("data-accordion-state", isOpen ? "close" : "open");
        });
      });

      // Bind Connect button in drawer content
      document.getElementById("drawerConnectBtn")?.addEventListener("click", () => {
        closeDrawer();
        
        // Auto-select corresponding checkbox
        const mapping = {
          "brand-creative": "brandingCheck",
          "social-media": "socialCheck",
          "performance-marketing": "performanceCheck",
          "seo-services": "seoCheck",
          "website-services": "webCheck",
          "emerging-services": "emergingCheck"
        };
        const cbId = mapping[serviceId];
        
        // Reset all checkboxes first
        document.querySelectorAll('.service-checkbox-btn input[type="checkbox"]').forEach(cb => {
          cb.checked = false;
          cb.parentElement.classList.remove("selected");
        });

        if (cbId) {
          const cb = document.getElementById(cbId);
          if (cb) {
            cb.checked = true;
            cb.parentElement.classList.add("selected");
          }
        }

        // Scroll to contact form
        setTimeout(() => {
          const contactSec = document.getElementById("contact");
          if (contactSec) {
            if (lenis) {
              lenis.scrollTo(contactSec, { duration: 1.5, offset: -90 });
            } else {
              window.scrollTo({
                top: contactSec.offsetTop - 90,
                behavior: "smooth"
              });
            }
          }
        }, 350);
      });
    }

    drawerOverlay?.classList.add("open");
    serviceDrawer?.classList.add("open");
    serviceDrawer?.setAttribute("aria-hidden", "false");
    lenis?.stop();
  };

  // Bind all elements with [data-service-trigger] to open drawer
  document.querySelectorAll("[data-service-trigger]").forEach(el => {
    el.addEventListener("click", (e) => {
      // If it's a tooltip click on desktop, we also let the click propate or handle it
      const serviceId = el.getAttribute("data-service-trigger");
      if (serviceId) {
        openDrawer(serviceId);
      }
    });
  });

  drawerClose?.addEventListener("click", closeDrawer);
  drawerOverlay?.addEventListener("click", closeDrawer);

  // Budget Range Slider updates
  const budgetRange = document.getElementById("budgetRange");
  const budgetValue = document.getElementById("budgetValue");
  if (budgetRange && budgetValue) {
    budgetRange.addEventListener("input", (e) => {
      const val = parseInt(e.target.value);
      if (val === 150) {
        budgetValue.textContent = "$150k+";
      } else {
        budgetValue.textContent = `$${val}k`;
      }
    });
  }

  // Careers resume file drag/drop
  const careersResume = document.getElementById("careersResume");
  const fileWrapper = document.getElementById("fileWrapper");
  const uploadText = document.getElementById("uploadText");
  if (careersResume && fileWrapper && uploadText) {
    careersResume.addEventListener("change", (e) => {
      const filename = e.target.files[0]?.name;
      if (filename) {
        uploadText.innerHTML = `Selected: <span style="color:var(--base--bright-blue); font-weight:600;">${filename}</span>`;
        fileWrapper.style.borderColor = "var(--base--bright-blue)";
      }
    });

    ["dragenter", "dragover"].forEach(evtName => {
      fileWrapper.addEventListener(evtName, (e) => {
        e.preventDefault();
        fileWrapper.style.borderColor = "var(--base--bright-blue)";
        fileWrapper.style.background = "rgba(255, 255, 255, 0.03)";
      }, false);
    });

    ["dragleave", "drop"].forEach(evtName => {
      fileWrapper.addEventListener(evtName, (e) => {
        e.preventDefault();
        if (careersResume.files.length === 0) {
          fileWrapper.style.borderColor = "var(--neutral--navy-800)";
          fileWrapper.style.background = "rgba(255, 255, 255, 0.01)";
        }
      }, false);
    });
  }

  // Services Checkbox Toggles
  document.querySelectorAll(".service-checkbox-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const cb = btn.querySelector('input[type="checkbox"]');
      if (e.target !== cb) {
        cb.checked = !cb.checked;
      }
      if (cb.checked) {
        btn.classList.add("selected");
      } else {
        btn.classList.remove("selected");
      }
    });
  });

  // Contact Preferred Mode Radio Buttons
  const modeOptions = document.querySelectorAll(".mode-option");
  modeOptions.forEach(opt => {
    opt.addEventListener("click", () => {
      modeOptions.forEach(item => item.classList.remove("selected"));
      opt.classList.add("selected");
      const radio = opt.querySelector('input[type="radio"]');
      if (radio) {
        radio.checked = true;
      }
    });
  });

  // Native Client-Side Form Validations and Success Overlay Modals
  const successModalOverlay = document.getElementById("successModalOverlay");
  const successTitle = document.getElementById("successTitle");
  const successMessage = document.getElementById("successMessage");
  const successClose = document.getElementById("successClose");

  const showSuccessModal = (title, message) => {
    if (successTitle) successTitle.textContent = title;
    if (successMessage) successMessage.textContent = message;
    successModalOverlay?.classList.add("open");
    lenis?.stop();
  };

  successClose?.addEventListener("click", () => {
    successModalOverlay?.classList.remove("open");
    lenis?.start();
  });

  const validateField = (el, rules = {}) => {
    const val = el.value.trim();
    let valid = true;
    
    if (rules.required && !val) {
      valid = false;
    }
    if (rules.email && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      valid = false;
    }
    if (rules.url && val && !/^(https?://)?([\\da-z.-]+)\\.([a-z.]{2,6})([\\/\\w .-]*)*\\/?$/.test(val)) {
      valid = false;
    }

    if (valid) {
      el.style.borderColor = "var(--neutral--navy-800)";
      el.style.boxShadow = "none";
    } else {
      el.style.borderColor = "var(--base--bright-red)";
      el.style.boxShadow = "0 0 10px rgba(219, 77, 77, 0.2)";
    }
    return valid;
  };

  // Careers form submit handler
  const careersForm = document.getElementById("careersForm");
  if (careersForm) {
    careersForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("careersName");
      const email = document.getElementById("careersEmail");
      const phone = document.getElementById("careersPhone");
      const pos = document.getElementById("careersPosition");
      const port = document.getElementById("careersPortfolio");
      const stmt = document.getElementById("careersStatement");

      const isNameValid = validateField(name, { required: true });
      const isEmailValid = validateField(email, { required: true, email: true });
      const isPhoneValid = validateField(phone, { required: true });
      const isPosValid = validateField(pos, { required: true });
      const isPortValid = validateField(port, { url: true });
      const isStmtValid = validateField(stmt, { required: true });

      if (isNameValid && isEmailValid && isPhoneValid && isPosValid && isPortValid && isStmtValid) {
        const roleText = pos.options[pos.selectedIndex].text;
        showSuccessModal(
          "Application Submitted!",
          `Thank you for applying for the ${roleText} role, ${name.value.trim()}. Our team will review your application soon.`
        );
        careersForm.reset();
        if (uploadText) {
          uploadText.innerHTML = `Drag and drop PDF or <span style="color:var(--base--bright-blue); font-weight:600;">browse computer</span>`;
        }
        if (fileWrapper) {
          fileWrapper.style.borderColor = "var(--neutral--navy-800)";
          fileWrapper.style.background = "rgba(255,255,255,0.01)";
        }
      }
    });
  }

  // Contact form submit handler
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName");
      const email = document.getElementById("contactEmail");
      const phone = document.getElementById("contactPhone");
      const msg = document.getElementById("contactMessage");
      const mode = document.querySelector('input[name="contactMode"]:checked')?.value || "Email";

      const isNameValid = validateField(name, { required: true });
      const isEmailValid = validateField(email, { required: true, email: true });
      const isPhoneValid = validateField(phone, { required: true });
      const isMsgValid = validateField(msg, { required: true });

      if (isNameValid && isEmailValid && isPhoneValid && isMsgValid) {
        showSuccessModal(
          "Request Received",
          `Hi ${name.value.trim()}, thank you for reaching out. We will connect with you via ${mode} shortly to discuss your custom growth strategy.`
        );
        contactForm.reset();
        
        // Reset checkbox selections visually
        document.querySelectorAll(".service-checkbox-btn").forEach(btn => {
          btn.classList.remove("selected");
          const cb = btn.querySelector('input[type="checkbox"]');
          if (cb) cb.checked = false;
        });

        // Reset radio buttons layout
        modeOptions.forEach(opt => opt.classList.remove("selected"));
        const emailMode = document.getElementById("modeEmail");
        if (emailMode) {
          emailMode.classList.add("selected");
          const radio = emailMode.querySelector('input[type="radio"]');
          if (radio) radio.checked = true;
        }

        // Reset budget range
        if (budgetRange) budgetRange.value = 25;
        if (budgetValue) budgetValue.textContent = "$25k";
      }
    });
  }

});
