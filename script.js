const menuButton=document.querySelector('.menu');
const nav=document.querySelector('.header nav');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');
  }));
}

const translations={
en:{
nav_profile:"About",nav_projects:"Projects",nav_capabilities:"Skills",nav_background:"Background",nav_contact:"Contact ↗",
hero_eyebrow:"PERSONAL PORTFOLIO · 2026",
hero_lead:'I am <strong>Santiago Bauer</strong>, an electromechanical technician focused on technology development, with a strong interest in electronics, instrumentation and embedded systems.',
hero_button:"Explore projects",hero_profile:"About me ↗",
manifesto_kicker:"01 / APPROACH",manifesto_text:'Good ideas take shape when they can be <em>built, measured and tested.</em>',
profile_kicker:"02 / ABOUT",profile_title:'Technical curiosity.<br><em>Practical work.</em>',
profile_big:"My work and projects sit at the intersection of hardware, software and experimentation: building tools, integrating devices, instrumenting systems and analyzing results.",
profile_p1:"I am interested in understanding how physical systems work and taking part in their full development cycle: from problem definition and modeling to implementation, testing and documentation.",
profile_p2:'I currently work in the technology development environment at <strong>Vialseg</strong>, a company involved in electronic equipment for road safety and traffic enforcement. My work includes technical tasks related to equipment, development and technology evaluation.',
interests_title:"AREAS OF INTEREST",interest_1:"Applied electronics",interest_2:"Instrumentation and data acquisition",interest_3:"Embedded systems",interest_4:"Power electronics",interest_5:"Telecommunications and RF",interest_6:"Satellite systems",
projects_kicker:"03 / SELECTED PROJECTS",projects_title:'Projects and<br><em>developments.</em>',projects_intro:"A selection of independent projects, technical work and areas of exploration. The scope and current status of each are described individually.",
project_title_1:"Flash Tester Suite",project_title_2:"MicroFTS_SD",project_title_3:"Power electronics",project_title_4:"Integration and communications",
project_text_1:"A test tool for SPI Flash memory, designed to run read, write and erase operations, apply data patterns and record block-level behavior.",
project_text_2:"It includes results processing and technical report generation. Audit and retention features are part of the project's ongoing development.",
project_text_3:"A tool for evaluating SD and microSD media through performance and integrity tests, metric logging and comparative reports.",
project_text_4:"Under development and validation: experimental results alone do not certify authenticity or compliance.",
project_text_5:"Ongoing analysis and redesign of a TPS56231-based buck converter stage, focusing on power-supply behavior under different load conditions.",
project_text_6:"This work combines calculations, simulation and electrical response evaluation under different operating scenarios.",
project_text_7:"Experience integrating solar-energy systems and devices over RS-485 links and Modbus, alongside work with microcontrollers and data-acquisition platforms.",
project_text_8:"Focused on device-to-device communication, variable acquisition and system diagnostics.",
capabilities_kicker:"04 / SKILLS & TOOLS",capabilities_title:'Knowledge across<br><em>multiple disciplines.</em>',
skill_title_1:"Electronics and hardware",skill_title_2:"Instrumentation",skill_title_3:"Embedded systems",skill_title_4:"Technical software",skill_title_5:"Communications",skill_title_6:"Modeling and simulation",
background_kicker:"05 / BACKGROUND",background_title:'Education and<br><em>experience.</em>',
exploration_kicker:"06 / CURIOSITY & EXPLORATION",exploration_title:'Look further.<br><em>Understand more.</em>',
exploration_p1:"Radio frequency, communications, signal reception, satellite systems and space technology are among my main areas of personal exploration.",
exploration_p2:"I am drawn to the connection between physical phenomena, the electronics that make them observable, and the systems that transmit, process and use that information.",
contact_kicker:"07 / CONTACT",contact_title:'Let’s connect and<br><em>exchange ideas.</em>',
contact_text:"I am interested in exchanging ideas, learning about projects and connecting with people working in technology, electronics and product development.",
github_button:"Visit GitHub ↗",back_top:"BACK TO TOP ↑",footer_text:"PORTFOLIO · SANTIAGO BAUER"
},
es:{}
};

document.querySelectorAll("[data-i18n]").forEach(el=>{el.dataset.originalHtml=el.innerHTML});
function setLanguage(lang){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(lang==="es") el.innerHTML=el.dataset.originalHtml;
    else if(translations[lang]&&translations[lang][key]) el.innerHTML=translations[lang][key];
  });
  document.querySelectorAll(".lang-btn").forEach(btn=>{
    const active=btn.dataset.lang===lang;
    btn.classList.toggle("active",active);
    btn.setAttribute("aria-pressed",String(active));
  });
  try{localStorage.setItem("portfolio-language",lang)}catch(e){}
}
document.querySelectorAll(".lang-btn").forEach(btn=>btn.addEventListener("click",()=>setLanguage(btn.dataset.lang)));

const themeButton=document.querySelector(".theme-toggle");
function setTheme(theme){
  document.body.dataset.theme=theme;
  const dark=theme==="dark";
  if(themeButton){
    themeButton.querySelector(".theme-icon").textContent=dark?"☀":"◐";
    themeButton.querySelector(".theme-label").textContent=dark?"OSCURO":"CLARO";
    themeButton.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
  }
  try{localStorage.setItem("portfolio-theme",theme)}catch(e){}
}
if(themeButton)themeButton.addEventListener("click",()=>setTheme(document.body.dataset.theme==="dark"?"light":"dark"));
try{
  const savedTheme=localStorage.getItem("portfolio-theme");
  if(savedTheme)setTheme(savedTheme);
  const savedLang=localStorage.getItem("portfolio-language");
  if(savedLang==="en")setLanguage("en");
}catch(e){}
const year=document.querySelector("#year");
if(year)year.textContent=new Date().getFullYear();
