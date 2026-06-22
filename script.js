// ===== Translation Data =====
const translations = {
  en: {
    navServices: "Services",
    navWhy: "Why Us",
    navCustomers: "Customers",
    navContact: "Contact",
    langBtn: "עברית",
    heroTagline: "automate it",
    heroTitle: "Managed Multi-Cloud Services",
    heroDesc: "We adapt optimal methodologies, modern technologies and solutions to fit your unique needs, helping you achieve your development, infrastructure, cloud environments and planning goals.",
    heroCta: "Contact Us",
    servicesTitle: "Our Services",
    servicesSubtitle: "Tailored solutions in DevOps, Cloud Architecture, and Automation",
    svc1Title: "DevOps as a Service",
    svc1Desc: "AWS, Azure, GCP, Digital Ocean Kubernetes, Tanzu, OpenShift. Technical system support, CI/CD and SRE services.",
    svc2Title: "Architecture as a Service",
    svc2Desc: "Solution architecture services, modern software architecture, performance and scalability, business automation development.",
    svc3Title: "Cloud Consultation",
    svc3Desc: "Large-scale architecture, microservices and micro-frontends, event-driven solutions, modernization.",
    svc4Title: "Automation Development",
    svc4Desc: "Automation framework development, CI/CD pipeline integrations, monitoring, automation tests — Selenium, Playwright, Appium and more.",
    whyTitle: "Why Choose Us",
    whySubtitle: "15+ years of experience delivering cloud and DevOps excellence",
    why1Title: "Deep Industry Experience",
    why1Desc: "We offer complete DevOps, web and software development teams for project work, dedicated to supporting and enhancing your product teams.",
    why2Title: "Consulting Expertise",
    why2Desc: "We provide innovative solutions and consulting services to top global companies utilizing leading-edge technologies for multi-discipline projects.",
    why3Title: "Rapid Value Creation",
    why3Desc: "More than 15 years experience in on and off-premise environments. Wayo provides staff augmentation services using highly experienced development staff.",
    custTitle: "Customers & Leading Projects",
    custSubtitle: "Trusted by startups, enterprises, and public sector organizations",
    tag1: "Cloud Native K8S",
    tag2: "IaC / GitOps",
    tag3: "Micro-services & Micro-frontends",
    tag4: "AWS / Azure / GCP CI/CD",
    tag5: "Event-driven Kafka",
    tag6: "Tanzu & OpenShift",
    tag7: "ArgoCD",
    tag8: "Playwright Automation",
    tag9: "GOV Sector Projects",
    tag10: "Enterprise Infrastructure",
    tag11: "AI-Powered Pipelines",
    tag12: "AIOps & Monitoring",
    tag13: "MLOps & LLM Infrastructure",
    stat1: "Years of Experience",
    stat2: "Enterprise Clients",
    stat3: "Projects Delivered",
    stat4: "Cloud Platforms",
    aiBadge: "New",
    svc5Title: "AI & MLOps Services",
    svc5Desc: "AI-powered CI/CD pipelines, AIOps monitoring & anomaly detection, LLM deployment infrastructure, MLOps workflows, and AI-assisted IaC generation — built for production at scale.",
    contactTitle: "Get In Touch",
    contactDesc: "Ready to supercharge your cloud infrastructure? Let's talk.",
    contactPhone: "+972-050-8230037",
    contactEmail: "alex@wayo.co.il",
    contactLinkedin: "Wayo LinkedIn",
    contactAlex: "Alex Rezzinskikh",
    footerText: "© 2026 Wayo. All rights reserved."
  },
  he: {
    navServices: "שירותים",
    navWhy: "למה לבחור בנו",
    navCustomers: "לקוחות",
    navContact: "צור קשר",
    langBtn: "English",
    heroTagline: "automate it",
    heroTitle: "שירותי ענן מנוהלים מרובי-ענן",
    heroDesc: "אנו מתאימים את המתודולוגיות, הטכנולוגיות והפתרונות המתקדמים ביותר לצרכים הייחודיים שלך.",
    heroCta: "צרו קשר",
    servicesTitle: "השירותים שלנו",
    servicesSubtitle: "פתרונות מותאמים אישית ב-DevOps, ארכיטקטורת ענן ואוטומציה",
    svc1Title: "DevOps כשירות",
    svc1Desc: "AWS, Azure, GCP, Digital Ocean Kubernetes, Tanzu, OpenShift. תמיכה טכנית, שירותי CI/CD ו-SRE.",
    svc2Title: "ארכיטקטורה כשירות",
    svc2Desc: "שירותי ארכיטקטורת פתרונות, ארכיטקטורת תוכנה מודרנית, ביצועים וסקלביליות.",
    svc3Title: "ייעוץ ענן",
    svc3Desc: "ארכיטקטורה בקנה מידה גדול, מיקרו-שירותים, פתרונות מונחי אירועים.",
    svc4Title: "פיתוח אוטומציה",
    svc4Desc: "פיתוח מסגרות אוטומציה, אינטגרציות CI/CD, ניטור, בדיקות — Selenium, Playwright, Appium ועוד.",
    whyTitle: "למה לבחור בנו",
    whySubtitle: "מעל 15 שנות ניסיון במתן מצוינות בענן ו-DevOps",
    why1Title: "ניסיון עמוק בתעשייה",
    why1Desc: "אנו מציעים צוותי DevOps, פיתוח ותוכנה לעבודת פרויקטים.",
    why2Title: "מומחיות ייעוצית",
    why2Desc: "אנו מספקים פתרונות חדשניים ושירותי ייעוץ לחברות מובילות בעולם.",
    why3Title: "יצירת ערך מהירה",
    why3Desc: "מעל 15 שנות ניסיון בסביבות On-Premise ו-Cloud. Wayo מספקת שירותי הגדלת צוות.",
    custTitle: "לקוחות ופרויקטים מובילים",
    custSubtitle: "מובילים על ידי סטארטאפים, ארגונים גדולים ומגזר ציבורי",
    tag1: "Cloud Native K8S", tag2: "IaC / GitOps", tag3: "Micro-services & Micro-frontends",
    tag4: "AWS / Azure / GCP CI/CD", tag5: "Event-driven Kafka", tag6: "Tanzu & OpenShift",
    tag7: "ArgoCD", tag8: "Playwright Automation",
    tag9: "פרויקטים במגזר הממשלתי",
    tag10: "תשתיות ארגוניות",
    tag11: "צינורות מונעי AI",
    tag12: "AIOps וניטור",
    tag13: "MLOps ותשתית LLM",
    stat1: "שנות ניסיון",
    stat2: "לקוחות ארגוניים",
    stat3: "פרויקטים שהושלמו",
    stat4: "פלטפורמות ענן",
    aiBadge: "חדש",
    svc5Title: "שירותי AI ו-MLOps",
    svc5Desc: "צינורות CI/CD מבוססי AI, ניטור AIOps, תשתית LLM, תהליכי MLOps.",
    contactTitle: "צרו קשר",
    contactDesc: "מוכנים לשדרג את תשתית הענן שלך? בואו נדבר.",
    contactPhone: "+972-050-8230037",
    contactEmail: "alex@wayo.co.il",
    contactLinkedin: "לינקדאין של וויו",
    contactAlex: "אלכס ריזינסקי",
    footerText: "© 2026 Wayo. כל הזכויות שמורות."
  }
};

// ===== State =====
let currentLang = "en";

// ===== DOM Helpers =====
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

// ===== Language Toggle =====
function setLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });
}

// ===== Mobile Nav =====
function initMobileNav() {
  const hamburger = $(".hamburger");
  const nav = $(".header__nav");
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    nav.classList.toggle("open");
  });
  $$(".header__links a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      nav.classList.remove("open");
    });
  });
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      const href = anchor.getAttribute("href");
      if (href === "#") return;
      const target = $(href);
      if (!target) return;
      e.preventDefault();
      const offset = 104; // sticky header height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

// ===== Scroll Reveal =====
function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  $$(".service-card, .why-card, .customer-logo, .contact-item, .stat").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(i % 5) * 70}ms`;
    observer.observe(el);
  });
}

// ===== Image Fallback =====
function initImageFallback() {
  $$(".customer-logo img").forEach(img => {
    img.addEventListener("error", function() {
      const name = this.alt || "Logo";
      const span = document.createElement("span");
      span.textContent = name;
      span.style.cssText = "font-weight:700;font-size:0.85rem;color:#2B4C7E;padding:8px;display:block;text-align:center;";
      this.parentNode.replaceChild(span, this);
    });
  });
}

// ===== Sticky Nav Shadow =====
function initNavShadow() {
  const header = $(".header");
  if (!header) return;
  window.addEventListener("scroll", () => {
    if (window.scrollY > 8) {
      header.style.boxShadow = "0 2px 16px rgba(0,0,0,.12)";
    } else {
      header.style.boxShadow = "0 1px 4px rgba(0,0,0,.06)";
    }
  }, { passive: true });
}

// ===== Init =====
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initSmoothScroll();
  initReveal();
  initImageFallback();
  initNavShadow();
  $(".lang-toggle").addEventListener("click", () => {
    setLanguage(currentLang === "en" ? "he" : "en");
  });
  setLanguage("en");
});
