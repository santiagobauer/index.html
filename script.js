// Portfolio interactions: complete ES/EN localization, theme switching and motion.
const menuButton = document.querySelector('.menu');
const nav = document.querySelector('.header nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
  }));
}
const translations = {"en":{"nav_profile":"About","nav_projects":"Projects","nav_capabilities":"Skills","nav_background":"Background","nav_contact":"Contact ↗","hero_eyebrow":"PERSONAL PORTFOLIO · 2026","hero_lead":"I am <strong>Santiago Bauer</strong>, an electromechanical technician focused on technology development, with a strong interest in electronics, instrumentation and embedded systems.","hero_button":"Explore projects","hero_profile":"About me ↗","manifesto_kicker":"01 / APPROACH","manifesto_text":"Good ideas take shape when they can be <em>built, measured and tested.</em>","profile_kicker":"02 / ABOUT","profile_title":"Technical curiosity.<br><em>Practical work.</em>","profile_big":"My work and projects sit at the intersection of hardware, software and experimentation: building tools, integrating devices, instrumenting systems and analyzing results.","profile_p1":"I am interested in understanding how physical systems work and taking part in their full development cycle: from problem definition and modeling to implementation, testing and documentation.","profile_p2":"I currently work in the technology development environment at <strong>Vialseg</strong>, a company involved in electronic equipment for road safety and traffic enforcement. My work includes technical tasks related to equipment, development and technology evaluation.","interests_title":"AREAS OF INTEREST","interest_1":"Applied electronics","interest_2":"Instrumentation and data acquisition","interest_3":"Embedded systems","interest_4":"Power electronics","interest_5":"Telecommunications and RF","interest_6":"Satellite systems","projects_kicker":"03 / SELECTED PROJECTS","projects_title":"Projects and<br><em>developments.</em>","projects_intro":"A selection of independent projects, technical work and areas of exploration. The scope and current status of each are described individually.","project_title_1":"Flash Tester Suite","project_title_2":"MicroFTS_SD","project_title_3":"Power electronics","project_title_4":"Integration and communications","project_text_1":"A test tool for SPI Flash memory, designed to run read, write and erase operations, apply data patterns and record block-level behavior.","project_text_2":"It includes results processing and technical report generation. Audit and retention features are part of the project's ongoing development.","project_text_3":"A tool for evaluating SD and microSD media through performance and integrity tests, metric logging and comparative reports.","project_text_4":"Under development and validation: experimental results alone do not certify authenticity or compliance.","project_text_5":"Ongoing analysis and redesign of a TPS56231-based buck converter stage, focusing on power-supply behavior under different load conditions.","project_text_6":"This work combines calculations, simulation and electrical response evaluation under different operating scenarios.","project_text_7":"Experience integrating solar-energy systems and devices over RS-485 links and Modbus, alongside work with microcontrollers and data-acquisition platforms.","project_text_8":"Focused on device-to-device communication, variable acquisition and system diagnostics.","capabilities_kicker":"04 / SKILLS & TOOLS","capabilities_title":"Knowledge across<br><em>multiple disciplines.</em>","skill_title_1":"Electronics and hardware","skill_title_2":"Instrumentation","skill_title_3":"Embedded systems","skill_title_4":"Technical software","skill_title_5":"Communications","skill_title_6":"Modeling and simulation","background_kicker":"05 / BACKGROUND","background_title":"Education and<br><em>experience.</em>","exploration_kicker":"06 / CURIOSITY & EXPLORATION","exploration_title":"Look further.<br><em>Understand more.</em>","exploration_p1":"Radio frequency, communications, signal reception, satellite systems and space technology are among my main areas of personal exploration.","exploration_p2":"I am drawn to the connection between physical phenomena, the electronics that make them observable, and the systems that transmit, process and use that information.","contact_kicker":"07 / CONTACT","contact_title":"Let’s connect and<br><em>exchange ideas.</em>","contact_text":"I am interested in exchanging ideas, learning about projects and connecting with people working in technology, electronics and product development.","github_button":"Visit GitHub ↗","back_top":"BACK TO TOP ↑","footer_text":"PORTFOLIO · SANTIAGO BAUER","skip":"Skip to content","brand_subtitle":"ENGINEERING PORTFOLIO","theme_light":"LIGHT","theme_dark":"DARK","hero_title":"Design. Understand.<br><em>Measure.</em>","hero_field":"FIELD NOTES / 001","hero_caption":"ENGINEERING IN PRACTICE","hero_location":"34°36' S / 58°22' W","hero_scroll":"SCROLL TO EXPLORE ↓","hero_meta":"DEVELOPMENT · ELECTRONICS · SYSTEMS","hero_tag_1":"HARDWARE","hero_tag_2":"RESEARCH","hero_tag_3":"DEVELOPMENT","hero_tag_4":"ARGENTINA","manifesto_emphasis":"Practical work.","aside_note":"↗ Bringing scientific foundations, calculation and experimentation together with real physical systems.","project_meta_1":"SOFTWARE · TESTING · EMBEDDED","project_meta_2":"SOFTWARE · PERFORMANCE","project_meta_3":"ELECTRONICS · SIMULATION","project_meta_4":"INTEGRATION · TELEMETRY","project_note":"Projects are presented within the scope available for public disclosure. Developments involving third parties may be subject to publication restrictions.","note_label":"NOTE","tools_label":"WORKING ENVIRONMENT","skill_desc_1":"Prototyping, circuit analysis, applied electronics, interfaces and component evaluation.","skill_desc_2":"Measurement, data acquisition, diagnostics, experimental logging and results analysis.","skill_desc_3":"Work with dsPIC, Raspberry Pi, RP2040 and microcontroller-based platforms.","skill_desc_4":"Python, test automation, data processing and technical documentation.","skill_desc_5":"Serial interfaces, RS-485, Modbus and exploration of RF and SDR technologies.","skill_desc_6":"Use of calculation and simulation tools to analyze physical systems.","timeline_now":"CURRENT","timeline_role":"Technology development · Electronics and instrumentation","timeline_desc_1":"Working in the technical environment of a company developing electronic equipment for road safety and traffic enforcement. Experience in development, integration, evaluation and technical support tasks.","timeline_education":"EDUCATION","timeline_education_title":"Technical Electromechanics","timeline_education_desc":"Technical education foundation in electrical, mechanical and technological systems, with a practical orientation and a strong interest in electronics.","timeline_continuing":"CONTINUING LEARNING","timeline_cont_title":"Applied sciences and technology","timeline_cont_role":"Independent study and academic learning","timeline_cont_desc":"Interested in deepening mathematical, physical and engineering fundamentals and applying them to the design, modeling and validation of technological systems.","research_tag_1":"RADIO COMMUNICATIONS","research_tag_2":"TELEMETRY","research_tag_3":"SPACE SYSTEMS","contact_note":"A professional email address or other contact channels can be added here when you decide to publish them.","document_title":"Santiago Bauer — Applied Technology","document_description":"Santiago Bauer’s professional portfolio: electronics, instrumentation, embedded systems and applied technology.","theme_aria":"Switch to dark mode","visual_hardware":"HARDWARE","visual_research":"RESEARCH","visual_development":"DEVELOPMENT"},"es":{}};
const originalHTML = new WeakMap();
document.querySelectorAll('[data-i18n]').forEach(el => originalHTML.set(el, el.innerHTML));
const originalAttributes = new WeakMap();
document.querySelectorAll('[data-i18n-attr]').forEach(el => {
  const [attribute] = el.dataset.i18nAttr.split(':');
  originalAttributes.set(el, el.getAttribute(attribute));
});
function setLanguage(language) {
  const dictionary = translations[language] || {};
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (language === 'es') el.innerHTML = originalHTML.get(el) ?? el.innerHTML;
    else if (Object.prototype.hasOwnProperty.call(dictionary, key)) el.innerHTML = dictionary[key];
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const [attribute, key] = el.dataset.i18nAttr.split(':');
    if (language === 'es') el.setAttribute(attribute, originalAttributes.get(el));
    else if (dictionary[key]) el.setAttribute(attribute, dictionary[key]);
  });
  document.querySelectorAll('.lang-btn').forEach(button => {
    const active = button.dataset.lang === language;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  refreshThemeLabel();
  try { localStorage.setItem('portfolio-language', language); } catch (_) {}
}
document.querySelectorAll('.lang-btn').forEach(button =>
  button.addEventListener('click', () => setLanguage(button.dataset.lang)));
const themeButton = document.querySelector('.theme-toggle');
function refreshThemeLabel() {
  if (!themeButton) return;
  const dark = document.body.dataset.theme === 'dark';
  const english = document.documentElement.lang === 'en';
  themeButton.querySelector('.theme-icon').textContent = dark ? '☀' : '◐';
  themeButton.querySelector('.theme-label').textContent =
    english ? (dark ? 'DARK' : 'LIGHT') : (dark ? 'OSCURO' : 'CLARO');
  themeButton.setAttribute('aria-label', english
    ? (dark ? 'Switch to light mode' : 'Switch to dark mode')
    : (dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'));
}
function setTheme(theme) {
  document.body.dataset.theme = theme;
  refreshThemeLabel();
  try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
}
if (themeButton) themeButton.addEventListener('click', () =>
  setTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark'));

// Reveal motion as content enters the viewport; respects reduced-motion preferences.
const revealTargets = document.querySelectorAll(
  '.hero-copy, .hero-visual, .manifesto .wrap, .profile-grid, .heading, .project, .skills article, .timeline article, .research-grid > *, .contact-grid > *'
);
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach((el, index) => {
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 85}ms`);
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(el => observer.observe(el));
}
try {
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) setTheme(savedTheme);
  const savedLanguage = localStorage.getItem('portfolio-language');
  if (savedLanguage === 'en') setLanguage('en');
} catch (_) {}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
