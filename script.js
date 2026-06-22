// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));

// Close nav when link clicked
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Hebrew / English toggle
const langBtn = document.getElementById('langBtn');
const body = document.body;

const translations = {
  en: {
    lang: 'עברית',
    navServices: 'Services', navWhy: 'Why Us', navCustomers: 'Customers', navContact: 'Contact',
    navCta: 'Get Started',
    heroBadge: 'Managed Multi-Cloud Services',
    heroH1: 'We <em>Automate</em> Your Cloud Infrastructure',
    heroTagline: 'automate it',
    stat1: '15+ Years', stat1l: 'of Experience',
    stat2: '50+', stat2l: 'Enterprise Clients',
    stat3: '100+', stat3l: 'Projects Delivered',
    stat4: '3', stat4l: 'Cloud Platforms',
    ctaPrimary: 'Get Started', ctaSecondary: 'Learn More',
    servLabel: 'What We Do', servH2: 'Our Services', servP: 'End-to-end cloud and DevOps solutions tailored for enterprises.',
    whyLabel: 'Why Choose Us', whyH2: 'The Wayo Advantage', whyP: 'Trusted by Israel\'s leading enterprises for a decade.',
    custLabel: 'Clients', custH2: 'Our Customers', custP: 'Trusted by leading Israeli organizations across finance, health, and tech.',
    contLabel: 'Reach Out', contH2: 'Contact Us', contP: 'Ready to modernize your infrastructure? Let\'s talk.',
    footer: '© 2026 Wayo. All rights reserved.'
  },
  he: {
    lang: 'English',
    navServices: 'שירותים', navWhy: 'למה אנחנו', navCustomers: 'לקוחות', navContact: 'צור קשר',
    navCta: 'התחל עכשיו',
    heroBadge: 'שירותי ענן מנוהלים',
    heroH1: 'אנחנו <em>מאוטמטים</em> את תשתית הענן שלך',
    heroTagline: 'לאוטמט את זה',
    stat1: '+15 שנים', stat1l: 'ניסיון',
    stat2: '+50', stat2l: 'לקוחות ארגוניים',
    stat3: '+100', stat3l: 'פרויקטים שנמסרו',
    stat4: '3', stat4l: 'פלטפורמות ענן',
    ctaPrimary: 'התחל עכשיו', ctaSecondary: 'קרא עוד',
    servLabel: 'מה אנחנו עושים', servH2: 'השירותים שלנו', servP: 'פתרונות ענן ו-DevOps מקצה לקצה לארגונים.',
    whyLabel: 'למה לבחור בנו', whyH2: 'היתרון של Wayo', whyP: 'מהימן על ידי ארגוני האליטה של ישראל למעלה מעשור.',
    custLabel: 'לקוחות', custH2: 'הלקוחות שלנו', custP: 'אמון על ידי ארגונים ישראליים מובילים.',
    contLabel: 'צור קשר', contH2: 'צור קשר', contP: 'מוכן לשדרג את התשתית שלך? בוא נדבר.',
    footer: '© 2026 Wayo. כל הזכויות שמורות.'
  }
};

let currentLang = 'en';

langBtn.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'he' : 'en';
  applyTranslation(currentLang);
});

function applyTranslation(lang) {
  const t = translations[lang];
  body.setAttribute('dir', lang === 'he' ? 'rtl' : 'ltr');
  langBtn.textContent = t.lang;

  document.getElementById('navServices').textContent = t.navServices;
  document.getElementById('navWhy').textContent = t.navWhy;
  document.getElementById('navCustomers').textContent = t.navCustomers;
  document.getElementById('navContact').textContent = t.navContact;
  document.getElementById('navCta').textContent = t.navCta;

  document.getElementById('heroBadge').textContent = t.heroBadge;
  document.getElementById('heroH1').innerHTML = t.heroH1;
  document.getElementById('heroTagline').textContent = t.heroTagline;

  document.getElementById('stat1').textContent = t.stat1;
  document.getElementById('stat1l').textContent = t.stat1l;
  document.getElementById('stat2').textContent = t.stat2;
  document.getElementById('stat2l').textContent = t.stat2l;
  document.getElementById('stat3').textContent = t.stat3;
  document.getElementById('stat3l').textContent = t.stat3l;
  document.getElementById('stat4').textContent = t.stat4;
  document.getElementById('stat4l').textContent = t.stat4l;

  document.getElementById('ctaPrimary').textContent = t.ctaPrimary;
  document.getElementById('ctaSecondary').textContent = t.ctaSecondary;

  document.getElementById('servLabel').textContent = t.servLabel;
  document.getElementById('servH2').textContent = t.servH2;
  document.getElementById('servP').textContent = t.servP;
  document.getElementById('whyLabel').textContent = t.whyLabel;
  document.getElementById('whyH2').textContent = t.whyH2;
  document.getElementById('whyP').textContent = t.whyP;
  document.getElementById('custLabel').textContent = t.custLabel;
  document.getElementById('custH2').textContent = t.custH2;
  document.getElementById('custP').textContent = t.custP;
  document.getElementById('contLabel').textContent = t.contLabel;
  document.getElementById('contH2').textContent = t.contH2;
  document.getElementById('contP').textContent = t.contP;

  document.getElementById('footerText').textContent = t.footer;
}

// Smooth scroll offset for fixed nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Scroll-reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .why-card, .customer-logo').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Add reveal CSS
const style = document.createElement('style');
style.textContent = `.reveal{opacity:0;transform:translateY(24px);transition:opacity 0.5s,transform 0.5s}.reveal.visible{opacity:1;transform:none}`;
document.head.appendChild(style);
