
"use strict";

const academyPhone = "256741410986";

const packages = {
  group: {
    label: "Group Classes — WhatsApp, 5 days/week (UGX 40,000/month)",
    trial: false
  },
  private30: {
    label: "Private Classes — 30 min, 4 days/week (UGX 60,000/month)",
    trial: true
  },
  private45: {
    label: "Private Classes — 45 min, 4 days/week (UGX 90,000/month)",
    trial: true
  },
  private60: {
    label: "Private Classes — 60 min, 4 days/week (UGX 120,000/month)",
    trial: true
  },
  ijaaza: {
    label: "Ijaaza Programme — UGX 200,000/month; class arrangements confirmed by academy",
    trial: false
  },
  undecided: {
    label: "Help me choose",
    trial: false
  }
};

function packageLabel(id) {
  return packages[id]?.label || "Not selected";
}

function trialAvailable(id) {
  return packages[id]?.trial === true;
}

const monthlyFees = {
  group: 40000,
  private30: 60000,
  private45: 90000,
  private60: 120000,
  ijaaza: 200000
};

function monthlyFee(id) {
  return monthlyFees[id] ?? null;
}

function validContactNumber(value) {
  const raw = String(value || "").trim();
  const digits = raw.replace(/[^0-9]/g, "");
  return /^\+?[0-9 ()-]+$/.test(raw) &&
    digits.length >= 7 &&
    digits.length <= 15;
}

const nonWhatsAppCourses = new Set([
  "Ijaaza",
  "Qur’an Memorization",
  "Qur’an for Kids",
  "Tafseer",
  "Swalat (Salah)"
]);

function allowedPackages(course) {
  if (course === "Ijaaza") return ["ijaaza"];

  const standard = [
    "private30",
    "private45",
    "private60",
    "undecided"
  ];

  return nonWhatsAppCourses.has(course)
    ? standard
    : ["group", ...standard];
}

function validPackageSelection(course, id) {
  return allowedPackages(course).includes(id);
}

function normalisePackage(course, id) {
  return course === "Ijaaza"
    ? "ijaaza"
    : validPackageSelection(course, id)
    ? id
    : "";
}

function buildEnquiryMessage(data) {
  const get = key => String(data[key] || "").trim();

  const course = get("course");
  const selected = normalisePackage(course, get("package"));

  return [
    "Assalaamu alaykum. I would like to enquire about enrolment at Kamal Quran Academy.",
    "",
    "Learner: " + get("student"),
    ...(get("guardian")
      ? ["Parent/guardian: " + get("guardian")]
      : []),

    "WhatsApp: " + get("phone"),
    "Country: " + get("country"),
    "Age group: " + get("age"),
    "Programme: " + get("course"),

    ...(course === "Qur’an Memorization" && get("track")
      ? ["Learning track: " + get("track")]
      : []),

    "Package: " + packageLabel(selected),

    ...(nonWhatsAppCourses.has(course)
      ? ["Class format: Non-WhatsApp-based live learning"]
      : []),

    ...(trialAvailable(selected)
      ? [
          "Free trial: " +
          (get("trial") === "yes"
            ? "Requested"
            : "Not requested")
        ]
      : []),

    ...(get("notes")
      ? ["Level / class times: " + get("notes")]
      : []),

    "",
    "Consent to share with academy: " +
      (get("consent") ? "Yes" : "No"),

    "Kindly guide me on the next steps, inshallah."

  ].join("\n");
}

function whatsappUrl(message) {
  return "https://wa.me/" +
    academyPhone +
    "?text=" +
    encodeURIComponent(message);
}

function buildEnquiryUrl(data) {
  return whatsappUrl(buildEnquiryMessage(data));
}

function buildTestimonialMessage(data) {
  const get = key => String(data[key] || "").trim();

  return [
    "Assalaamu alaykum. I would like to share a testimonial with Kamal Quran Academy.",
    "",
    "Name: " + get("name"),
    "Role: " + get("role"),

    ...(get("course")
      ? ["Course: " + get("course")]
      : []),

    ...(get("phone")
      ? ["WhatsApp: " + get("phone")]
      : []),

    "Feedback: " + get("feedback"),

    "Permission to publish: " +
      (get("publish") === "yes" ? "Yes" : "No"),

    "Keep my name anonymous if published: " +
      (get("anonymous") === "yes" ? "Yes" : "No"),

    "Consent to share with academy: " +
      (get("consent") ? "Yes" : "No")

  ].join("\n");
}

function buildContactMessage(data) {
  const get = key => String(data[key] || "").trim();

  return [
    "Assalaamu alaykum. I have an enquiry for Kamal Quran Academy.",
    "",
    "Name: " + get("name"),
    "WhatsApp: " + get("phone"),

    ...(get("email")
      ? ["Email: " + get("email")]
      : []),

    "Subject: " + get("subject"),
    "Message: " + get("message"),

    "Consent to share with academy: " +
      (get("consent") ? "Yes" : "No")

  ].join("\n");
}

const catalogue = {
  courses: [
    "Yasarnal Qur’an",
    "Ijaaza",
    "Tafseer",
    "Qur’an Memorization",
    "New Converts Package",
    "Swalat (Salah)",
    "Du’a",
    "Arabic Language"
  ],

  teachers: [
    "Sheikh Abdallah Koire Nuuhu",
    "Sheikhat Khairat Nakyirij",
    "Sheikh Yusuf Issa Ssemujju",
    "Sheikh Musa Ssegujja"
  ]
};

const metrics = {
  courses: catalogue.courses.length,

  packages: Object.keys(packages).filter(
    key => key !== "undecided" && key !== "ijaaza"
  ).length,

  teachers: catalogue.teachers.length,
  online: 100
};

if (typeof module !== "undefined") {
  module.exports = {
    buildEnquiryMessage,
    buildEnquiryUrl,
    buildContactMessage,
    buildTestimonialMessage,
    whatsappUrl,
    packages,
    packageLabel,
    trialAvailable,
    monthlyFee,
    validContactNumber,
    allowedPackages,
    validPackageSelection,
    normalisePackage,
    nonWhatsAppCourses,
    catalogue,
    metrics
  };
}

if (typeof document !== "undefined") {

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));


  /* =========================================
     MOTION PREFERENCES
  ========================================= */

  const systemMotion = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const motionEvents = new EventTarget();

  let motionOptIn = false;

  const motion = {
    get matches() {
      return systemMotion.matches && !motionOptIn;
    },

    addEventListener(type, fn) {
      motionEvents.addEventListener(type, fn);
    }
  };

  const motionChoice = $(".motion-choice");

  function syncMotionChoice() {

    document.documentElement.classList.toggle(
      "motion-opt-in",
      motionOptIn
    );

    if (motionChoice) {

      motionChoice.hidden =
        !systemMotion.matches && !motionOptIn;

      motionChoice.textContent = motionOptIn
        ? "Disable animations"
        : "Enable animations";

      motionChoice.setAttribute(
        "aria-pressed",
        String(motionOptIn)
      );

    }
  }

  function announceMotion() {
    syncMotionChoice();
    motionEvents.dispatchEvent(new Event("change"));
  }

  function watchMedia(query, fn) {
    if (query.addEventListener) {
      query.addEventListener("change", fn);
    } else if (query.addListener) {
      query.addListener(fn);
    }
  }

  watchMedia(systemMotion, () => {
    motionOptIn = false;
    announceMotion();
  });

  if (motionChoice) {
    motionChoice.addEventListener("click", () => {
      motionOptIn = !motionOptIn;
      announceMotion();
    });
  }

  syncMotionChoice();

  const fine = matchMedia(
    "(hover: hover) and (pointer: fine) and (min-width: 768px)"
  );


  /* =========================================
     RESPONSIVE NAVIGATION
  ========================================= */

  const menu = $(".menu-btn");
  const nav = $("#navigation");
  const header = $(".site-header");

  function closeMenu() {
    nav.classList.remove("open");

    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
  }

  menu.addEventListener("click", () => {

    const open = nav.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(open));

    menu.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation"
    );

  });

  $$("a", nav).forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      closeMenu();
      menu.focus();
    }
  });

  document.addEventListener("pointerdown", e => {
    if (
      nav.classList.contains("open") &&
      !header.contains(e.target)
    ) {
      closeMenu();
    }
  });

  watchMedia(
    matchMedia("(min-width: 1181px)"),
    closeMenu
  );


  /* =========================================
     CINEMATIC HERO — V18 MOBILE OPTIMIZATION
  ========================================= */

  const bar = $(".scroll-line");

  const heroPrimary = $(".home-first");
  const heroCopy = $(".home-copy.hero-messages");

  const heroScene = $(".home-scene");
  const stage = $(".hero-stage");
  const opening = $(".hero-opening");
  const continuation = $(".hero-continuation");

  const heroChoreography =
    heroScene && stage && opening && continuation;

  const heroParts = heroChoreography
    ? [
        $(".hero-benefit-copy", continuation),
        ...$$(".hero-benefit", continuation)
      ]
    : [];

  let heroMode = "none";
  let heroTravel = 0;
  let heroTop = 0;
  let heroPhase = "";
  let heroProgress = -1;
  let heroLayoutKey = "";
  let heroResizeFrame = 0;

  const viewportProbe =
    heroChoreography &&
    window.CSS &&
    CSS.supports("height", "100svh")
      ? document.createElement("div")
      : null;

  if (viewportProbe) {
    viewportProbe.className = "viewport-measure";
    viewportProbe.setAttribute("aria-hidden", "true");
    document.body.append(viewportProbe);
  }

  function stableViewportHeight() {
    return Math.min(
      innerHeight,
      viewportProbe
        ? viewportProbe.offsetHeight
        : innerHeight
    );
  }

  const clamp = (n, min = 0, max = 1) =>
    Math.max(min, Math.min(max, n));

  function smoothstep(from, to, p) {
    const x = clamp((p - from) / (to - from));
    return x * x * (3 - 2 * x);
  }

  function setHeroPhase(phase) {

    if (phase === heroPhase) return;

    heroPhase = phase;

    heroScene.dataset.scrollPhase = phase;

    heroScene.dispatchEvent(
      new Event("hero-phase-change")
    );

  }

  function panelActive(panel, active) {

    panel.classList.toggle("is-active", active);

    panel.inert = !active;

    if (active) {
      panel.removeAttribute("aria-hidden");
    } else {
      panel.setAttribute("aria-hidden", "true");
    }

  }

  function heroPart(el, t, i) {

    el.style.setProperty(
      "--scene-opacity",
      String(t)
    );

    el.style.setProperty(
      "--scene-y",
      ((1 - t) * (i === 0 ? 78 : 92)) + "px"
    );

    el.style.setProperty(
      "--scene-x",
      (
        (1 - t) *
        (innerWidth > 767 ? (i === 0 ? -38 : 34) : 0)
      ) + "px"
    );

    el.style.setProperty(
      "--scene-scale",
      String(.95 + .05 * t)
    );

  }

  function introStyles(el, p) {

    const faded = smoothstep(.065, .46, p);

    el.style.setProperty(
      "--intro-opacity",
      String(1 - faded)
    );

    el.style.setProperty(
      "--intro-y",
      (-faded * 112) + "px"
    );

    el.style.setProperty(
      "--intro-scale",
      String(1 - faded * .075)
    );

    el.style.setProperty(
      "--intro-blur",
      (faded * 4) + "px"
    );

  }

  function updateHeroMotion() {

    if (!heroChoreography || heroMode === "none") return;

    if (heroMode === "pinned") {

      const p = clamp(
        (heroTop - heroScene.getBoundingClientRect().top) /
        Math.max(1, heroTravel)
      );

      if (
        Math.abs(p - heroProgress) < .0001 &&
        heroScene.dataset.scrollPhase
      ) return;

      heroProgress = p;

      introStyles(opening, p);

      const starts = [.24, .33, .43, .53];
      const ends = [.63, .73, .83, .94];

      heroParts.forEach((el, i) => {
        heroPart(
          el,
          smoothstep(starts[i], ends[i], p),
          i
        );
      });

      const introActive = p < .48;

      if (
        opening.classList.contains("is-active") !== introActive ||
        opening.inert === introActive
      ) {
        panelActive(opening, introActive);
      }

      if (
        continuation.classList.contains("is-active") === introActive ||
        continuation.inert !== introActive
      ) {
        panelActive(continuation, !introActive);
      }

      setHeroPhase(
        p > .08 ? "continuation" : "opening"
      );

    } else {

      const r = heroPrimary.getBoundingClientRect();

      const p = clamp(
        (header.getBoundingClientRect().bottom - r.top) /
        Math.max(1, r.height)
      );

      heroProgress = p;

      const e = smoothstep(.33, .98, p);

      heroCopy.style.setProperty(
        "--intro-opacity",
        String(1 - e * .85)
      );

      heroCopy.style.setProperty(
        "--intro-y",
        (-e * 78) + "px"
      );

      const progress = heroParts.map(el => {

        const rect = el.getBoundingClientRect();

        const realTop = rect.top -
          (
            parseFloat(
              el.style.getPropertyValue("--scene-y")
            ) || 0
          );

        return smoothstep(
          0,
          1,
          (innerHeight * .93 - realTop) /
          (innerHeight * .35)
        );

      });

      heroParts.forEach((el, i) => {
        heroPart(el, progress[i], i);
      });

      setHeroPhase(
        p > .12 ? "continuation" : "opening"
      );

    }
  }

  function configureHeroMotion(force = false) {

    if (!heroChoreography) return;

    const height = stableViewportHeight();
    const width = document.documentElement.clientWidth;

    const headerHeight = Math.round(
      header.getBoundingClientRect().height
    );

    const layoutKey = [
      width,
      height,
      headerHeight,
      motion.matches
    ].join(":");

    if (!force && layoutKey === heroLayoutKey) return;

    heroLayoutKey = layoutKey;
    heroProgress = -1;

    heroScene.classList.remove(
      "hero-motion",
      "hero-flow-motion",
      "hero-mobile-fill"
    );

    for (const panel of [opening, continuation]) {
      panel.inert = false;
      panel.removeAttribute("aria-hidden");
      panel.classList.remove("is-active");
    }

    if (motion.matches) {
      heroMode = "none";
      setHeroPhase("opening");
      return;
    }

    heroTop = headerHeight;

    const stageHeight = Math.max(
      0,
      height - heroTop
    );

    heroTravel = width <= 767
      ? Math.max(400, Math.round(height * .68))
      : Math.max(580, Math.round(height * .9));

    heroScene.style.setProperty(
      "--hero-top",
      heroTop + "px"
    );

    heroScene.style.setProperty(
      "--hero-stage-height",
      stageHeight + "px"
    );

    heroScene.style.setProperty(
      "--hero-travel",
      heroTravel + "px"
    );

    heroScene.classList.add("hero-motion");

    const fits =
      stageHeight >= 440 &&
      opening.offsetHeight <= stageHeight - 8 &&
      continuation.offsetHeight <= stageHeight - 8;

    if (fits) {

      heroMode = "pinned";

      if (width <= 767) {

        heroScene.classList.add("hero-mobile-fill");

        if (
          opening.scrollHeight >
          opening.clientHeight + 2
        ) {
          heroScene.classList.remove("hero-mobile-fill");
        }

      }

    } else {

      heroScene.classList.remove("hero-motion");
      heroScene.classList.add("hero-flow-motion");

      heroMode = "flow";

    }

    updateHeroMotion();

  }

  if (heroChoreography) {

    const cue = $(".hero-scroll", opening);

    if (cue) {

      cue.addEventListener("click", e => {

        if (heroMode !== "pinned") return;

        e.preventDefault();

        const target =
          scrollY +
          heroScene.getBoundingClientRect().top -
          heroTop +
          heroTravel * .96;

        window.scrollTo({
          top: target,
          behavior: "smooth"
        });

      });

    }

    configureHeroMotion();

    addEventListener("resize", () => {

      if (heroResizeFrame) return;

      heroResizeFrame = requestAnimationFrame(() => {

        heroResizeFrame = 0;

        configureHeroMotion();
        queueScroll();

      });

    }, { passive: true });

    motion.addEventListener("change", () => {
      configureHeroMotion(true);
      queueScroll();
    });

    if (document.fonts && document.fonts.ready) {

      document.fonts.ready.then(() => {
        configureHeroMotion(true);
        queueScroll();
      });

    }

  }


  /* =========================================
     SCROLL PROGRESS
  ========================================= */

  const navigationLinks = $$(
    'a[href^="#"]',
    nav
  ).filter(a => !a.classList.contains("button"));

  const sections = navigationLinks.map(
    link => $(link.getAttribute("href"))
  );

  let queued = false;

  function onScroll() {

    const range =
      document.documentElement.scrollHeight -
      innerHeight;

    bar.style.transform =
      "scaleX(" +
      Math.max(
        0,
        Math.min(1, range > 0 ? scrollY / range : 0)
      ) +
      ")";

    header.classList.toggle(
      "scrolled",
      scrollY > 20
    );

    updateHeroMotion();

    let active = -1;

    sections.forEach((section, i) => {
      if (
        section &&
        section.getBoundingClientRect().top < 180
      ) {
        active = i;
      }
    });

    navigationLinks.forEach((link, i) => {

      if (active === i) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

    });

    queued = false;

  }

  function queueScroll() {

    if (!queued) {
      queued = true;
      requestAnimationFrame(onScroll);
    }

  }

  addEventListener("scroll", queueScroll, {
    passive: true
  });

  addEventListener("resize", queueScroll, {
    passive: true
  });

  addEventListener("load", queueScroll, {
    once: true
  });

  motion.addEventListener("change", queueScroll);

  onScroll();


  /* =========================================
     SCROLL REVEAL ANIMATIONS
  ========================================= */

  const revealElements = $$(".reveal").filter(
    el => !el.closest(".hero-opening,.hero-continuation")
  );

  let observer;

  function armReveals() {

    if (observer) observer.disconnect();

    if (
      motion.matches ||
      !("IntersectionObserver" in window)
    ) {

      revealElements.forEach(el => {
        el.classList.remove("is-armed");
      });

      return;

    }

    observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: .12,
      rootMargin: "0px 0px -10% 0px"
    });

    revealElements.forEach((el, i) => {

      if (
        !el.classList.contains("visible") &&
        el.getBoundingClientRect().top > innerHeight * .80
      ) {

        el.classList.add("is-armed");

        el.style.setProperty(
          "--delay",
          (i % 3) * 125 + "ms"
        );

        observer.observe(el);

      }

    });

  }

  armReveals();

  motion.addEventListener("change", armReveals);


  /* =========================================
     3D TILT AND GLARE EFFECTS
  ========================================= */

  const resetters = [];

  $$(".tilt").forEach(card => {

    let rect = null;
    let frame = 0;

    const reset = () => {

      if (frame) cancelAnimationFrame(frame);

      frame = 0;
      rect = null;

      card.classList.remove("is-tilting");

      card.style.removeProperty("--tilt");

    };

    resetters.push(reset);

    card.addEventListener("pointerenter", e => {

      if (
        !fine.matches ||
        motion.matches ||
        e.pointerType !== "mouse"
      ) return;

      rect = card.getBoundingClientRect();

      card.classList.add("is-tilting");

    });

    card.addEventListener("pointermove", e => {

      if (
        !rect ||
        !fine.matches ||
        motion.matches
      ) return;

      const x = Math.max(
        0,
        Math.min(1, (e.clientX - rect.left) / rect.width)
      );

      const y = Math.max(
        0,
        Math.min(1, (e.clientY - rect.top) / rect.height)
      );

      if (frame) cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {

        card.style.setProperty(
          "--tilt",
          "perspective(1050px) rotateX(" +
          ((.5 - y) * 11).toFixed(2) +
          "deg) rotateY(" +
          ((x - .5) * 11).toFixed(2) +
          "deg) translateZ(8px)"
        );

        card.style.setProperty(
          "--glare-x",
          x * 100 + "%"
        );

        card.style.setProperty(
          "--glare-y",
          y * 100 + "%"
        );

      });

    });

    card.addEventListener("pointerleave", reset);

    card.addEventListener("pointercancel", reset);

  });

  const resetAll = () =>
    resetters.forEach(reset => reset());

  watchMedia(fine, resetAll);

  motion.addEventListener("change", resetAll);

  addEventListener("resize", resetAll, {
    passive: true
  });


  /* =========================================
     MAGNETIC BUTTONS
  ========================================= */

  $$(".magnetic").forEach(button => {

    button.addEventListener("pointermove", e => {

      if (
        !fine.matches ||
        motion.matches ||
        e.pointerType !== "mouse"
      ) return;

      const r = button.getBoundingClientRect();

      const x =
        (e.clientX - (r.left + r.width / 2)) * .09;

      const y =
        (e.clientY - (r.top + r.height / 2)) * .13;

      button.style.translate =
        Math.max(-8, Math.min(8, x)) +
        "px " +
        Math.max(-5, Math.min(5, y)) +
        "px";

    });

    const reset = () => {
      button.style.removeProperty("translate");
    };

    button.addEventListener("pointerleave", reset);

    button.addEventListener("pointercancel", reset);

    watchMedia(fine, reset);

    motion.addEventListener("change", reset);

  });


  /* =========================================
     COURSE FILTERING
  ========================================= */

  const filterRow = $(".filter-row");
  const filterButtons = $$("[data-filter]");
  const programmes = $$(".programme");

  if (filterRow) filterRow.hidden = false;

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const filter = button.dataset.filter;

      let visible = 0;

      filterButtons.forEach(b => {
        b.setAttribute(
          "aria-pressed",
          String(b === button)
        );
      });

      programmes.forEach(card => {

        const show =
          filter === "all" ||
          card.dataset.category === filter;

        card.hidden = !show;

        if (show) {
          visible++;
          card.classList.add("visible");
        }

      });

      resetAll();

      $("#filter-status").textContent =
        visible +
        (
          visible === 1
            ? " programme shown."
            : " programmes shown."
        );

      queueScroll();

    });

  });


  /* =========================================
     REGISTRATION WIZARD
  ========================================= */

  const form = $("#registration");

  if (form) {

    const stages = $$(".form-step", form);

    const back = $("#back-step");
    const next = $("#next-step");
    const send = $("#send-enquiry");

    const stepLabels = [
      "Learner details",
      "Learning preferences",
      "Review enquiry"
    ];

    let current = 0;

    const courseInput = form.elements.course;
    const packageInput = form.elements.package;
    const trialInput = form.elements.trial;

    const trialOption = $("#trial-option");
    const feePreview = $("#fee-preview");

    const params = new URLSearchParams(
      window.location.search
    );

    const trialIntent =
      params.get("trial") === "yes";

    let trialPreference = trialIntent;

    trialInput.addEventListener("change", () => {
      trialPreference = trialInput.checked;
    });

    if (trialIntent) {

      $("#learner-subtitle").textContent =
        "To request a free trial, enter the learner details and choose a standard private package in the next step.";

    }

    const trackInput = form.elements.track;
    const trackField = $("#track-field");

    function updateTrack() {

      const enabled =
        courseInput.value === "Qur’an Memorization";

      trackField.hidden = !enabled;

      trackInput.disabled = !enabled;

      trackInput.required = enabled;

      if (!enabled) trackInput.value = "";

    }

    function updateTrial() {

      const allowed =
        trialAvailable(packageInput.value);

      trialOption.hidden = !allowed;

      trialInput.disabled = !allowed;

      if (!allowed) {
        trialInput.checked = false;
      } else {
        trialInput.checked = trialPreference;
      }

      const fee = monthlyFee(packageInput.value);

      feePreview.hidden = fee === null;

      feePreview.textContent = fee === null
        ? ""
        : "Monthly fee: UGX " +
          fee.toLocaleString("en-UG");

    }

    const packageHint = $("#package-hint");

    function updatePackages() {

      const course = courseInput.value;

      updateTrack();

      const allowed = allowedPackages(course);

      Array.from(packageInput.options).forEach(option => {

        if (!option.value) {
          option.hidden = false;
          option.disabled = false;
          return;
        }

        const available =
          allowed.includes(option.value);

        option.hidden = !available;
        option.disabled = !available;

      });

      packageInput.value = normalisePackage(
        course,
        packageInput.value
      );

      packageInput.setCustomValidity("");

      if (course === "Ijaaza") {

        packageHint.textContent =
          "Ijaaza: UGX 200,000 per month. No WhatsApp-based classes. Schedule and trial arrangements confirmed by the academy.";

      } else if (nonWhatsAppCourses.has(course)) {

        packageHint.textContent =
          "This programme offers non-WhatsApp-based lessons only. Choose a private package.";

      } else {

        packageHint.textContent =
          "Choose a standard monthly group or private package, subject to availability.";

      }

      if (
        trialIntent &&
        !trialAvailable(packageInput.value) &&
        course !== "Ijaaza"
      ) {

        packageHint.textContent +=
          " To request a free trial, select a standard private package.";

      }

      updateTrial();

    }

    courseInput.addEventListener(
      "change",
      updatePackages
    );

    packageInput.addEventListener(
      "change",
      updateTrial
    );

    function readData() {
      return Object.fromEntries(
        new FormData(form).entries()
      );
    }

    function renderReview() {

      const data = readData();

      const review = $("#review");

      review.replaceChildren();

      const labels = [
        ["student", "Learner"],
        ["guardian", "Parent / guardian"],
        ["phone", "WhatsApp number"],
        ["country", "Country"],
        ["age", "Age group"],
        ["course", "Programme"],
        ["track", "Learning track"],
        ["package", "Package"],
        ["trial", "Free trial"],
        ["notes", "Level / class times"]
      ];

      labels.forEach(([key, label]) => {

        let val = String(data[key] || "").trim();

        if (key === "package") {
          val = packageLabel(data.package);
        }

        if (key === "trial") {

          val = trialAvailable(data.package)
            ? (
                data.trial === "yes"
                  ? "Requested"
                  : "Not requested"
              )
            : "";

        }

        if (!val) return;

        const wrap = document.createElement("div");

        const dt = document.createElement("dt");
        const dd = document.createElement("dd");

        dt.textContent = label;

        dd.textContent = val;

        wrap.append(dt, dd);

        review.append(wrap);

      });

    }

    function showStep(index, focus = true) {

      current = Math.max(
        0,
        Math.min(stages.length - 1, index)
      );

      updatePackages();

      stages.forEach((stage, i) => {
        stage.hidden = i !== current;
      });

      $("#step-count").textContent =
        "Step " + (current + 1) + " of 3";

      $("#step-label").textContent =
        stepLabels[current];

      $("#form-progress-bar").style.width =
        ((current + 1) * 100 / 3) + "%";

      const progress = $(".form-progress", form);

      progress.setAttribute(
        "aria-valuenow",
        String(current + 1)
      );

      progress.setAttribute(
        "aria-valuetext",
        "Step " +
        (current + 1) +
        " of 3: " +
        stepLabels[current]
      );

      back.hidden = current === 0;

      next.hidden = current === 2;

      send.hidden = current !== 2;

      if (current === 2) renderReview();

      if (focus) {

        const legend = $("legend", stages[current]);

        legend.tabIndex = -1;

        legend.focus({
          preventScroll: true
        });

        const r = legend.getBoundingClientRect();

        if (r.top < 90 || r.top > innerHeight - 100) {

          legend.scrollIntoView({
            block: "center",
            behavior: motion.matches
              ? "instant"
              : "smooth"
          });

        }

      }

      queueScroll();

    }

    function invalidControl(index) {

      const inputs = $$(
        "input, select, textarea",
        stages[index]
      );

      for (const input of inputs) {

        if (input.disabled) continue;

        input.setCustomValidity("");

        if (
          input.required &&
          input.type !== "checkbox" &&
          !input.value.trim()
        ) {

          input.setCustomValidity(
            "Please complete this field."
          );

        }

        if (
          input.name === "package" &&
          input.value &&
          !validPackageSelection(
            courseInput.value,
            input.value
          )
        ) {

          input.setCustomValidity(
            "Choose a package available for this programme."
          );

        }

        if (
          input.name === "phone" &&
          input.value.trim() &&
          !validContactNumber(input.value)
        ) {

          input.setCustomValidity(
            "Please enter a valid WhatsApp number, including country code."
          );

        }

        if (!input.checkValidity()) return input;

      }

      return null;

    }

    function validateStage(index) {

      const invalid = invalidControl(index);

      if (!invalid) return true;

      if (current !== index) {
        showStep(index, false);
      }

      invalid.reportValidity();

      invalid.focus();

      return false;

    }

    form.addEventListener("input", e => {

      if (
        typeof e.target.setCustomValidity === "function"
      ) {

        e.target.setCustomValidity("");

      }

    });

    next.addEventListener("click", () => {

      if (validateStage(current)) {
        showStep(current + 1);
      }

    });

    back.addEventListener("click", () => {
      showStep(current - 1);
    });

    const originalCourse = params.get("course");

    const courseParam =
      originalCourse === "Qur’an for Kids"
        ? "Qur’an Memorization"
        : originalCourse;

    const packageParam = params.get("package");

    if (
      courseParam &&
      Array.from(form.elements.course.options).some(
        o => o.value === courseParam
      )
    ) {

      form.elements.course.value = courseParam;

    }

    updateTrack();

    const trackParam =
      originalCourse === "Qur’an for Kids"
        ? "Qur’an for Kids"
        : params.get("track");

    if (
      !trackInput.disabled &&
      Array.from(trackInput.options).some(
        o => o.value === trackParam
      )
    ) {

      trackInput.value = trackParam;

    }

    if (
      packageParam &&
      validPackageSelection(
        courseInput.value,
        packageParam
      )
    ) {

      packageInput.value = packageParam;

    }

    updatePackages();

    form.addEventListener("submit", e => {

      e.preventDefault();

      if (current < 2) {

        if (validateStage(current)) {
          showStep(current + 1);
        }

        return;

      }

      for (let i = 0; i < stages.length; i++) {

        if (!validateStage(i)) return;

      }

      $("#form-note").textContent =
        "Your enquiry is ready. Review it in WhatsApp and press Send.";

      launchWhatsApp(
        form,
        buildEnquiryMessage(readData())
      );

    });

    showStep(0, false);

  }


  /* =========================================
     WHATSAPP HANDOFF AND BACKUP
  ========================================= */

  function launchWhatsApp(form, message) {

    const url = whatsappUrl(message);

    let panel = form.nextElementSibling;

    if (
      !panel ||
      !panel.classList.contains("wa-handoff")
    ) {

      panel = document.createElement("section");

      panel.className = "wa-handoff";

      panel.setAttribute(
        "aria-label",
        "WhatsApp message"
      );

      form.after(panel);

    }

    panel.replaceChildren();

    const heading = document.createElement("h3");

    heading.textContent = "Your message is ready";

    const info = document.createElement("p");

    info.textContent =
      "Review the message in WhatsApp and press Send. If it does not open, use the link or copy your message below.";

    const actions = document.createElement("div");

    actions.className = "form-buttons";

    const link = document.createElement("a");

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.className = "button dark";

    link.textContent = "Open WhatsApp ↗";

    const copy = document.createElement("button");

    copy.type = "button";

    copy.className = "button outline";

    copy.textContent = "Copy message";

    const label = document.createElement("label");

    label.className = "field";

    label.textContent = "Your complete message";

    const messageBox = document.createElement("textarea");

    messageBox.readOnly = true;

    messageBox.rows = 6;

    messageBox.value = message;

    const status = document.createElement("p");

    status.className = "form-note";

    status.setAttribute("role", "status");

    copy.addEventListener("click", async () => {

      try {

        if (
          !navigator.clipboard ||
          !navigator.clipboard.writeText
        ) {

          throw new Error("Clipboard unavailable");

        }

        await navigator.clipboard.writeText(message);

        status.textContent =
          "Copied. Paste into your WhatsApp chat with +256 741 410 986.";

      } catch {

        messageBox.focus();

        messageBox.select();

        let copied = false;

        try {
          copied = document.execCommand("copy");
        } catch {}

        status.textContent = copied
          ? "Copied. Paste into WhatsApp."
          : "Message selected. Copy it manually and open WhatsApp.";

      }

    });

    actions.append(link, copy);

    label.append(messageBox);

    panel.append(
      heading,
      info,
      actions,
      label,
      status
    );

    link.click();

    panel.scrollIntoView({
      block: "nearest",
      behavior: "auto"
    });

    const invalidate = () => {

      panel.remove();

      form.removeEventListener("input", invalidate);

      form.removeEventListener("change", invalidate);

    };

    form.addEventListener("input", invalidate, {
      once: true
    });

    form.addEventListener("change", invalidate, {
      once: true
    });

  }


  /* =========================================
     CONTACT AND TESTIMONIAL FORMS
  ========================================= */

  [
    ["#testimonial-form", buildTestimonialMessage],
    ["#contact-form", buildContactMessage]
  ].forEach(([selector, buildMessage]) => {

    const messageForm = $(selector);

    if (!messageForm) return;

    const submit = $(
      'button[type="submit"]',
      messageForm
    );

    submit.disabled = false;

    messageForm.addEventListener("input", e => {

      if (
        typeof e.target.setCustomValidity === "function"
      ) {

        e.target.setCustomValidity("");

      }

    });

    messageForm.addEventListener("submit", e => {

      e.preventDefault();

      const inputs = $$(
        "input, select, textarea",
        messageForm
      );

      for (const input of inputs) {

        input.setCustomValidity("");

        if (
          input.required &&
          input.type !== "checkbox" &&
          !input.value.trim()
        ) {

          input.setCustomValidity(
            "Please complete this field."
          );

        }

        if (
          input.name === "phone" &&
          input.value.trim() &&
          !validContactNumber(input.value)
        ) {

          input.setCustomValidity(
            "Please enter a valid WhatsApp number."
          );

        }

        if (!input.reportValidity()) {

          input.focus();

          return;

        }

      }

      const data = Object.fromEntries(
        new FormData(messageForm).entries()
      );

      $(".form-note", messageForm).textContent =
        "Your message is ready. Review it in WhatsApp and press Send.";

      launchWhatsApp(
        messageForm,
        buildMessage(data)
      );

    });

  });


  /* =========================================
     HERO BACKGROUND SLIDESHOW
  ========================================= */

  const slides = $$(".hero-slide");

  const heroControls = $(".hero-controls");

  if (slides.length > 1 && heroControls) {

    const dots = $$(
      "[data-hero-slide]",
      heroControls
    );

    const pauseButton = $(".hero-pause", heroControls);

    const messages = $$("[data-hero-message]");

    let activeSlide = 0;
    let timer = 0;
    let fadeTimer = 0;
    let paused = motion.matches;
    let visible = true;
    let intersecting = true;

    function stopTimer() {

      if (timer) clearTimeout(timer);

      timer = 0;

    }

    function showSlide(index) {

      const nextSlide =
        (index + slides.length) % slides.length;

      if (nextSlide === activeSlide) return;

      if (fadeTimer) clearTimeout(fadeTimer);

      slides.forEach(slide => {
        slide.classList.remove("leaving");
      });

      if (!motion.matches) {
        slides[activeSlide].classList.add("leaving");
      }

      activeSlide = nextSlide;

      slides.forEach((slide, i) => {
        slide.classList.toggle(
          "active",
          i === activeSlide
        );
      });

      dots.forEach((dot, i) => {

        dot.setAttribute(
          "aria-pressed",
          String(i === activeSlide)
        );

      });

      messages.forEach((message, i) => {

        const active = i === activeSlide;

        message.classList.toggle("active", active);

        message.setAttribute(
          "aria-hidden",
          String(!active)
        );

        message.inert = !active;

      });

      fadeTimer = setTimeout(() => {

        slides.forEach(slide => {
          slide.classList.remove("leaving");
        });

      }, 1850);

    }

    function schedule() {

      stopTimer();

      if (
        paused ||
        document.hidden ||
        !visible
      ) return;

      timer = setTimeout(() => {

        showSlide(activeSlide + 1);

        schedule();

      }, 7000);

    }

    function syncButton() {

      pauseButton.textContent = paused ? "▶" : "Ⅱ";

      pauseButton.setAttribute(
        "aria-label",
        paused ? "Play slideshow" : "Pause slideshow"
      );

    }

    heroControls.hidden = false;

    dots.forEach((dot, i) => {

      dot.addEventListener("click", () => {

        showSlide(i);

        schedule();

      });

    });

    pauseButton.addEventListener("click", () => {

      paused = !paused;

      syncButton();

      schedule();

    });

    document.addEventListener(
      "visibilitychange",
      schedule
    );

    motion.addEventListener("change", () => {

      paused = motion.matches;

      syncButton();

      schedule();

    });

    function syncHeroVisibility() {

      visible =
        intersecting &&
        (
          !heroScene ||
          heroScene.dataset.scrollPhase !== "continuation"
        );

      schedule();

    }

    if (heroScene) {

      heroScene.addEventListener(
        "hero-phase-change",
        syncHeroVisibility
      );

    }

    if ("IntersectionObserver" in window) {

      const heroObserver =
        new IntersectionObserver(entries => {

          intersecting =
            entries[0].isIntersecting &&
            entries[0].intersectionRatio >= .5;

          syncHeroVisibility();

        }, {
          threshold: [0, .5]
        });

      heroObserver.observe($(".home-first"));

    }

    addEventListener("pagehide", () => {

      stopTimer();

      if (fadeTimer) clearTimeout(fadeTimer);

    });

    syncButton();

    syncHeroVisibility();

  }


  /* =========================================
     SERVICE HIGHLIGHTS MARQUEE
  ========================================= */

  const marquee = $(".service-marquee");

  const marqueeToggle = $(".marquee-toggle");

  if (marquee && marqueeToggle) {

    let paused = motion.matches;

    function syncMarquee() {

      marquee.classList.toggle("paused", paused);

      marqueeToggle.textContent =
        paused ? "▶" : "Ⅱ";

      marqueeToggle.setAttribute(
        "aria-label",
        paused
          ? "Play scrolling highlights"
          : "Pause scrolling highlights"
      );

    }

    marqueeToggle.hidden = false;

    marquee.classList.add("marquee-ready");

    function syncStrip() {

      marquee.classList.toggle(
        "page-hidden",
        document.hidden
      );

    }

    document.addEventListener(
      "visibilitychange",
      syncStrip
    );

    syncStrip();

    if ("IntersectionObserver" in window) {

      new IntersectionObserver(entries => {

        marquee.classList.toggle(
          "offscreen",
          !entries[0].isIntersecting
        );

      }, {
        threshold: 0
      }).observe(marquee);

    }

    marqueeToggle.addEventListener("click", () => {

      paused = !paused;

      syncMarquee();

    });

    motion.addEventListener("change", () => {

      paused = motion.matches;

      syncMarquee();

    });

    syncMarquee();

  }


  /* =========================================
     AUTOMATIC NUMBER COUNTERS
  ========================================= */

  const counters = $$("[data-count]");

  function showCount(el, animate) {

    const value = metrics[el.dataset.count];

    if (!Number.isFinite(value)) return;

    if (!animate) {

      el.textContent = String(value);

      return;

    }

    const start = performance.now();

    function tick(now) {

      const t = Math.min(
        1,
        (now - start) / 1300
      );

      el.textContent = String(
        Math.round(
          value * (1 - Math.pow(1 - t, 3))
        )
      );

      if (t < 1) requestAnimationFrame(tick);

    }

    el.textContent = "0";

    requestAnimationFrame(tick);

  }

  if (
    counters.length &&
    !motion.matches &&
    "IntersectionObserver" in window
  ) {

    const countObserver =
      new IntersectionObserver(entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            showCount(entry.target, !motion.matches);

            countObserver.unobserve(entry.target);

          }

        });

      }, {
        threshold: .4
      });

    counters.forEach(el => {
      countObserver.observe(el);
    });

  } else {

    counters.forEach(el => {
      showCount(el, false);
    });

  }


  /* =========================================
     SOCIAL MEDIA CONFIGURATION
  ========================================= */

  const config = window.KAMAL_CONFIG || {};

  $$("[data-social]").forEach(el => {

    const value = config.socials?.[el.dataset.social];

    let url;

    try {

      url = new URL(value);

      if (url.protocol !== "https:") return;

    } catch {

      return;

    }

    const anchor = document.createElement("a");

    anchor.className = el.className;

    anchor.href = url.href;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    anchor.textContent =
      el.childNodes[0].textContent.trim();

    el.replaceWith(anchor);

  });


  /* =========================================
     PAYMENT DETAILS
  ========================================= */

  const paymentLabels = {

    number: "Mobile money number",

    accountName: "Registered name",

    bankName: "Bank name",

    accountNumber: "Account number",

    branch: "Branch"

  };

  $$("[data-payment]").forEach(el => {

    const details =
      config.paymentMethods?.[el.dataset.payment] || {};

    const entries = Object.entries(details).filter(
      ([key, val]) =>
        paymentLabels[key] &&
        typeof val === "string" &&
        val.trim()
    );

    if (!entries.length) return;

    const list = document.createElement("dl");

    entries.forEach(([key, val]) => {

      const dt = document.createElement("dt");

      const dd = document.createElement("dd");

      dt.textContent = paymentLabels[key];

      dd.textContent = val.trim();

      list.append(dt, dd);

    });

    el.replaceChildren(list);

  });


  /* =========================================
     TESTIMONIAL CONFIGURATION
  ========================================= */

  const validReviews = items =>
    Array.isArray(items)
      ? items.filter(item =>
          item &&
          typeof item.quote === "string" &&
          item.quote.trim() &&
          typeof item.name === "string" &&
          item.name.trim()
        )
      : [];

  const realReviews =
    validReviews(config.testimonials);

  const sampleReviews =
    realReviews.length === 0 &&
    config.showSampleTestimonials === true
      ? validReviews(config.sampleTestimonials)
      : [];

  const sample = sampleReviews.length > 0;

  const displayReviews = sample
    ? sampleReviews
    : realReviews;

  const approved = $("#approved-testimonials");

  if (approved && displayReviews.length) {

    approved.hidden = false;

    const note = $("#empty-reviews");

    note.hidden = !sample;

    if (sample) {

      note.textContent =
        "Sample testimonials — fictional examples, not actual student feedback. Verified reviews will replace these once received and approved.";

    }

    displayReviews.forEach(item => {

      const article = document.createElement("article");

      const quote = document.createElement("blockquote");

      const byline = document.createElement("p");

      if (sample) {

        article.classList.add("sample-review");

        const label = document.createElement("span");

        label.className = "sample-review-label";

        label.textContent =
          "Sample testimonial · Fictional";

        article.append(label);

      }

      quote.textContent = item.quote.trim();

      byline.textContent =
        item.name.trim() +
        (item.role ? " · " + item.role : "");

      article.append(quote, byline);

      approved.append(article);

    });

  }


  /* =========================================
     HOMEPAGE RANDOM TESTIMONIALS
  ========================================= */

  const homeReviews = $("#home-testimonial-grid");

  const homeReviewNote = $("#home-testimonial-note");

  if (homeReviews && homeReviewNote) {

    let selected = displayReviews.slice();

    for (let i = selected.length - 1; i > 0; i--) {

      const j = Math.floor(Math.random() * (i + 1));

      [selected[i], selected[j]] =
        [selected[j], selected[i]];

    }

    selected = selected.slice(0, 3);

    if (selected.length) {

      homeReviews.hidden = false;

      $("#review-carousel").hidden = false;

      homeReviewNote.hidden = !sample;

      if (sample) {

        homeReviewNote.textContent =
          "Sample testimonials — fictional examples, not actual student feedback.";

      }

      selected.forEach(item => {

        const card = document.createElement("article");

        const mark = document.createElement("span");

        const quote = document.createElement("blockquote");

        const name = document.createElement("p");

        card.className =
          "home-review" + (sample ? " sample" : "");

        if (sample) {

          const label = document.createElement("span");

          label.className = "sample-review-label";

          label.textContent =
            "Sample testimonial · Fictional";

          card.append(label);

        }

        mark.className = "review-mark";

        mark.setAttribute("aria-hidden", "true");

        mark.textContent = "“";

        quote.textContent = item.quote.trim();

        name.textContent =
          item.name.trim() +
          (item.role ? " · " + item.role : "");

        card.append(mark, quote, name);

        homeReviews.append(card);

      });

    }

  }


  /* =========================================
     SMOOTH TESTIMONIAL CAROUSEL
  ========================================= */

  const rail = $("#review-carousel");

  const viewport = $("#review-carousel-viewport");

  if (rail && viewport && !rail.hidden) {

    const cards = $$(".home-review", rail);

    const toolbar = $("#review-carousel-toolbar");

    const prev = $(".review-prev", rail);

    const next = $(".review-next", rail);

    const toggle = $(".review-pause", rail);

    const position = $("#review-position");

    let loop = 0;
    let offsets = [];
    let last = 0;
    let carry = 0;
    let manualUntil = 0;
    let paused = motion.matches;
    let visible = true;
    let dragging = false;
    let hovering = false;
    let focused = false;
    let animation = 0;
    let frame = 0;
    let initialized = false;
    let lastNativeScroll = -Infinity;
    let manual = false;

    if (cards.length === 1) {

      rail.classList.add("single");

      toolbar.hidden = true;

    } else if (cards.length > 1) {

      const track = $("#home-testimonial-grid");

      for (let copy = 0; copy < 4; copy++) {

        cards.forEach(card => {

          const clone = card.cloneNode(true);

          clone.setAttribute("aria-hidden", "true");

          clone.inert = true;

          track.append(clone);

        });

      }

      const firstClone = track.children[cards.length];

      toolbar.hidden = false;

      const mod = (x, n) => ((x % n) + n) % n;

      function setX(x) {
        viewport.scrollLeft = x;
      }

      function middle(x) {
        return 2 * loop + mod(x, loop);
      }

      function measure() {

        const old = loop;

        const previous = viewport.scrollLeft;

        const base = cards[0].offsetLeft;

        const nextLoop = firstClone.offsetLeft - base;

        if (nextLoop <= 0) return;

        loop = nextLoop;

        offsets = cards.map(
          card => card.offsetLeft - base
        );

        if (!initialized) {

          setX(2 * loop);

          initialized = true;

        } else if (
          old !== loop &&
          !dragging &&
          !animation
        ) {

          setX(
            middle(
              mod(previous, old) / old * loop
            )
          );

        }

        sync();

      }

      function current() {

        const x = mod(viewport.scrollLeft, loop);

        return offsets.reduce((best, offset, i) => {

          return Math.min(
            Math.abs(x - offset),
            loop - Math.abs(x - offset)
          ) < Math.min(
            Math.abs(x - offsets[best]),
            loop - Math.abs(x - offsets[best])
          )
            ? i
            : best;

        }, 0);

      }

      function sync() {

        if (loop > 0) {

          position.textContent =
            (current() + 1) +
            " / " +
            cards.length;

        }

      }

      function delay() {
        manualUntil = performance.now() + 8000;
      }

      function cancelManual() {

        if (animation) cancelAnimationFrame(animation);

        animation = 0;

      }

      function nudge(direction) {

        if (!loop) return;

        cancelManual();

        manual = false;

        delay();

        carry = 0;

        const x = middle(viewport.scrollLeft);

        setX(x);

        const candidates = [];

        for (let cycle = 1; cycle <= 3; cycle++) {

          offsets.forEach(offset => {

            candidates.push(
              cycle * loop + offset
            );

          });

        }

        const target = direction > 0
          ? candidates.find(v => v > x + 2)
          : candidates.slice().reverse().find(v => v < x - 2);

        if (target === undefined) return;

        if (motion.matches) {

          setX(target);

          sync();

          return;

        }

        const begin = performance.now();

        function slide(now) {

          const t = Math.min(
            1,
            (now - begin) / 650
          );

          const ease = 1 - Math.pow(1 - t, 3);

          setX(x + (target - x) * ease);

          if (t < 1) {

            animation = requestAnimationFrame(slide);

          } else {

            animation = 0;

            sync();

            delay();

          }

        }

        animation = requestAnimationFrame(slide);

      }

      function canRun() {

        return !paused && visible && !document.hidden;

      }

      function stopLoop() {

        if (frame) cancelAnimationFrame(frame);

        frame = 0;
        last = 0;
        carry = 0;

      }

      function syncLoop() {

        if (!canRun()) {

          stopLoop();

          return;

        }

        if (!frame) {

          frame = requestAnimationFrame(tick);

        }

      }

      function tick(now) {

        frame = 0;

        if (!canRun()) {

          last = 0;

          return;

        }

        const dt = Math.min(
          40,
          now - (last || now)
        );

        last = now;

        if (
          loop > 0 &&
          !dragging &&
          !hovering &&
          !focused &&
          !animation &&
          now > manualUntil &&
          now - lastNativeScroll > 250
        ) {

          if (manual) {

            manual = false;

            setX(middle(viewport.scrollLeft));

            carry = 0;

          }

          carry += dt * .010;

          if (carry >= 1) {

            const step = Math.floor(carry);

            carry -= step;

            const x = viewport.scrollLeft + step;

            setX(
              x >= 3 * loop ? x - loop : x
            );

          }

        }

        frame = requestAnimationFrame(tick);

      }

      function syncToggle() {

        toggle.textContent = paused ? "▶" : "Ⅱ";

        toggle.setAttribute(
          "aria-label",
          paused
            ? "Play testimonial marquee"
            : "Pause testimonial marquee"
        );

      }

      prev.addEventListener("click", () => {
        nudge(-1);
      });

      next.addEventListener("click", () => {
        nudge(1);
      });

      toggle.addEventListener("click", () => {

        paused = !paused;

        manualUntil = performance.now() + 300;

        syncToggle();

        syncLoop();

      });

      viewport.addEventListener("scroll", () => {

        sync();

        if (manual && !animation) {

          lastNativeScroll = performance.now();

          delay();

        }

      }, {
        passive: true
      });

      viewport.addEventListener("pointerenter", e => {

        if (e.pointerType === "mouse") {
          hovering = true;
        }

      });

      viewport.addEventListener("pointerleave", () => {
        hovering = false;
      });

      viewport.addEventListener("focusin", () => {
        focused = viewport.matches(":focus-visible");
      });

      viewport.addEventListener("focusout", () => {
        focused = false;
      });

      viewport.addEventListener("keydown", e => {

        if (
          e.key === "ArrowLeft" ||
          e.key === "ArrowRight"
        ) {

          e.preventDefault();

          nudge(
            e.key === "ArrowRight" ? 1 : -1
          );

        }

      });

      viewport.addEventListener("pointerdown", () => {

        cancelManual();

        manual = true;

        dragging = true;

        delay();

      }, {
        passive: true
      });

      ["pointerup", "pointercancel"].forEach(type => {

        addEventListener(type, () => {

          if (dragging) {

            dragging = false;

            delay();

          }

        }, {
          passive: true
        });

      });

      viewport.addEventListener("wheel", () => {

        cancelManual();

        manual = true;

        delay();

      }, {
        passive: true
      });

      motion.addEventListener("change", () => {

        paused = motion.matches;

        syncToggle();

        syncLoop();

      });

      if ("IntersectionObserver" in window) {

        new IntersectionObserver(entries => {

          visible = entries[0].isIntersecting;

          syncLoop();

        }, {
          threshold: 0
        }).observe(rail);

      }

      document.addEventListener(
        "visibilitychange",
        syncLoop
      );

      if ("ResizeObserver" in window) {

        new ResizeObserver(measure).observe(viewport);

      } else {

        addEventListener("resize", measure, {
          passive: true
        });

      }

      addEventListener("pagehide", () => {

        stopLoop();

        cancelManual();

      });

      addEventListener("pageshow", syncLoop);

      measure();

      syncToggle();

      syncLoop();

    }

  }


  /* =========================================
     AUTOMATIC COPYRIGHT YEAR
  ========================================= */

  $("#year").textContent =
    new Date().getFullYear();

}
