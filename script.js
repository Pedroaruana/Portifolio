// i18n
const translations = {
  en: {
    'nav.sobre': 'About',
    'nav.experiencia': 'Experience',
    'nav.formacao': 'Education',
    'nav.certificados': 'Certificates',
    'nav.projetos': 'Projects',
    'nav.contato': 'Contact',
    'hero.badge': 'Available for projects',
    'hero.greeting': "Hi, I'm",
    'hero.role-prefix': 'Developer',
    'hero.cta-projects': 'View Projects',
    'hero.cta-contact': 'Get in touch',
    'hero.scroll': 'Scroll',
    'about.label': '/ about me',
    'about.title': 'Turning complex ideas into<br> <span class="accent">scalable, automated solutions</span>.',
    'about.p1': 'Hi! My name is <strong>Pedro Aruanã</strong>, I\'m <strong>23 years old</strong> and I\'m from Salvador, Bahia. I\'ve been coding for <strong>2 years</strong> and I\'m a front-end developer with full stack experience too — I like taking an ordinary site or system and turning it into an experience people remember. I\'m always learning and testing new technologies hands-on, not just in theory. I\'m also C1-certified in English by EF SET, and I keep up daily practice and commits on GitHub.',
    'about.p2': "I turn manual processes into production systems with APIs, queues, AI agents, databases, logs and deployment. From input to useful output, with handled errors and infrastructure built to keep running. I understand the process, design the flow, implement the integrations and take care of the part that keeps the system alive. I'm proficient in React, automated testing with Vitest and Playwright, deployment with Docker, CI/CD and automation with n8n.",
    'about.stat1': 'Repos live',
    'about.stat2': 'Certificates',
    'about.stat3': 'Years of exp.',
    'about.journey1': 'First line of code',
    'about.journey2': 'First job',
    'about.journey3': 'Portfolio live',
    'about.journey4-year': 'Forecast 2026',
    'about.journey4': '<span class="hourglass">⏳</span> Graduated',
    'about.location': 'Salvador, BA — Brazil',
    'about.diff-title': 'What sets me apart',
    'about.diff1-title': 'Came from support, I understand the user',
    'about.diff1-desc': 'I worked in helpdesk before becoming a dev — that changes how I build interfaces. I know where users get stuck, where they give up, and I code with that in mind.',
    'about.diff2-title': 'I test before it breaks in production',
    'about.diff2-desc': 'Vitest, Jest, Playwright, pytest — my projects have automated tests and CI/CD running on every commit. It\'s not just "works on my machine".',
    'about.diff3-title': 'I fix the bug nobody wants to touch',
    'about.diff3-desc': "An error that only shows up in production, behavior that makes no sense at all — that's the kind of problem I won't let go until I find the root cause.",
    'skills.label': '/ skills',
    'skills.title': 'Full stack: interface, data and AI in production.',
    'skills.desc': "From the interface to the database, from backend to deploy — every layer tested, versioned and in production, not just on paper. Automated CI/CD, tests with Vitest and Playwright, and AI applied in real production, not just in theory.",
    'skills.hl1-title': 'Complete system',
    'skills.hl1-desc': 'Every project leaves my hands with front, back, database and deploy ready.',
    'skills.hl2-title': 'Automated testing',
    'skills.hl2-desc': "Vitest, Jest and Playwright running on every commit, not just when I remember.",
    'skills.hl3-title': 'Frictionless deploy',
    'skills.hl3-desc': 'CI/CD and Docker take the code from commit to live without a manual step.',
    'skills.hl4-title': 'Applied AI',
    'skills.hl4-desc': "I've used Claude and RAG to solve real problems, not just test in a chat.",
    'skills.cat1-desc': 'Interfaces with React and Angular, performance and user experience first.',
    'skills.cat2-desc': 'REST APIs in Node.js and Python, authentication and integration with external services.',
    'skills.cat3-title': 'Database',
    'skills.cat3-desc': 'Relational and non-relational modeling, from quick prototype to production.',
    'skills.cat4-title': 'Tools & Deploy',
    'skills.cat4-desc': 'Automated deploy, testing, agile methodology and applied AI in production.',
    'skills.step1-title': '01 · Open the laptop',
    'skills.step1-desc': 'Environment set up, repo initialized and first branch created.',
    'skills.step2-title': '02 · Screen turns on',
    'skills.step2-desc': 'Dev server running with hot reload.',
    'skills.step3-title': '03 · Frontend',
    'skills.step3-desc': "Components, routes and the store's responsive layout.",
    'skills.step4-title': '04 · Backend',
    'skills.step4-desc': 'REST API with authentication and business rules.',
    'skills.step5-title': '05 · Database',
    'skills.step5-desc': 'Modeling, migrations and optimized queries.',
    'skills.step6-title': '06 · Automated tests',
    'skills.step6-desc': 'Unit and end-to-end tests running on every commit.',
    'skills.step7-title': '07 · Docker',
    'skills.step7-desc': 'Same environment on any machine, no surprises.',
    'skills.step8-title': '08 · CI/CD',
    'skills.step8-desc': 'Build, test and publish without a single manual step.',
    'skills.step9-title': '09 · Automation',
    'skills.step9-desc': 'Order and notification flows running on their own.',
    'skills.step10-title': '10 · Deploy',
    'skills.step10-desc': 'Store live, versioned and monitored in production.',
    'skills.building-now': 'BUILDING NOW',
    'skills.check1': 'Interface built',
    'skills.check2': 'API connected',
    'skills.check3': 'Database active',
    'skills.check4': 'Tests passing',
    'skills.check5': 'Container published',
    'skills.check6': 'Pipeline green',
    'skills.check7': 'Automation active',
    'skills.check8': 'Store live',
    'skills.ready': 'Store ready',
    'exp.label': '/ experience',
    'exp.title': 'Professional Experience',
    'exp.role-label': 'ROLE',
    'exp.role': 'Apprentice · Marketing & IT Support',
    'exp.location': 'Salvador, BA · On-site',
    'exp.period': 'Jul 2024 – May 2025',
    'exp.duration': '11 months · Apprentice',
    'exp.subtitle': 'Professional experiences that strengthened my practice in development, collaboration, communication and problem solving.',
    'exp.bullet1': 'Technical support for internal users: remote assistance via <strong>AnyDesk</strong> and resolving hardware and software tickets',
    'exp.bullet2': 'CRM management with <strong>SAP</strong>, <strong>Salescloud</strong> and <strong>Salesforce</strong>: logging and tracking service requests',
    'exp.bullet3': 'Temporarily covered for a B.I analyst for 45 days: building <strong>management reports and spreadsheets</strong> in Excel',
    'exp.bullet4': 'Formatting, maintaining and reinstalling computer systems; setting up corporate phones and iPads',
    'exp.bullet5': 'Support with IT infrastructure: organizing, inventory and equipment support for the company',
    'exp.tag-support': 'IT Support',
    'exp.reference': 'Reference letter available',
    'exp-babushka.role': 'AI Solutions Engineer',
    'exp-babushka.period': 'Dec 2026 – present',
    'exp-babushka.duration': 'Full-time',
    'exp-babushka.location': 'Remote',
    'exp-babushka.bullet1': 'I build <strong>full stack</strong> features for Babushka\'s internal portal, used by the team every day, from architecture and prototype to production',
    'exp-babushka.bullet2': 'Created the portal\'s what\'s new area, which shows the team the improvements in each release',
    'exp-babushka.bullet3': 'Built the timesheet task search, with filters and an optimized server-side query',
    'exp-babushka.bullet4': 'I design architecture and interface prototypes with <strong>AI agents</strong>, focused on permissions, security and human confirmation of actions',
    'exp-babushka.bullet5': 'I use AI agents in development, with code review, <strong>automated tests</strong> and validation before every delivery',
    'tag.ai-agents': 'AI Agents',
    'tag.architecture': 'Architecture',
    'exp-taskflow.role': 'Tech Lead · TaskFlow (Open Source)',
    'exp-taskflow.period': 'Aug 2026 – Nov 2026',
    'exp-taskflow.duration': 'Open Source · Tech Lead',
    'exp-taskflow.location': 'Brazil · Remote',
    'exp-taskflow.bullet1': 'On the frontend (<strong>React/TypeScript</strong>), built the full password recovery flow (forgot password, OTP verification and password reset), reusing the project\'s existing components',
    'exp-taskflow.bullet2': 'On mobile (<strong>React Native/Expo</strong>), implemented the sign-up and login screens from scratch, creating reusable input, button and header components, plus the full password recovery flow reusing those components',
    'exp-taskflow.bullet3': 'On desktop (<strong>C#/WinForms</strong>), built the sign-up, login and password recovery screens, extracting a reusable brand panel and a password field component with a show/hide toggle, following the project\'s design system (Figma)',
    'exp-taskflow.bullet4': 'Reviewed and approved other contributors\' pull requests as the project\'s Tech Lead',
    'exp-taskflow.repo': 'View repository on GitHub',
    'exp-bomcv.role': 'Full Stack Developer · Open Source',
    'exp-bomcv.period': 'Jul 2026 – Nov 2026',
    'exp-bomcv.duration': '5 months · Part-time',
    'exp-bomcv.location': 'Brazil · Remote',
    'exp-bomcv.bullet1': 'Contributed to Bom Currículo, an open-source platform that generates ATS-optimized resumes, with PRs merged into the official repo, working across frontend, backend and the Python AI bot',
    'exp-bomcv.bullet2': 'On the frontend, built the resume data confirmation screen in <strong>React/TypeScript</strong>, with checkboxes pre-checked for each extracted experience, plus set up automated tests with <strong>Vitest</strong>',
    'exp-bomcv.bullet3': 'On the Python bot, implemented ingestion of CV, LinkedIn, GitHub and skills data to generate the resume with AI, set up the CI pipeline and built the test suite with <strong>pytest</strong>',
    'exp-bomcv.bullet4': 'On the backend, wrote the full Swagger documentation for the API, covering the 14 authentication, profile and resume endpoints',
    'exp-bomcv.repo': 'View repository on GitHub',
    'edu.label': '/ education',
    'edu.title': 'Academic Background',
    'edu.role-label': 'EDUCATION',
    'edu.period0': 'Sep 2026 – Mar 2027',
    'edu.role0': 'Full Stack JavaScript Program',
    'edu.upcoming': 'Starting soon',
    'edu.bullet0a': 'Intensive program in <strong>full stack JavaScript</strong>, from front-end to back-end',
    'edu.bullet0b': 'English classes included in the curriculum',
    'edu.bullet0c': '100% online course, with weekly hours and hands-on projects',
    'edu.tag-fullstack': 'Full Stack',
    'edu.tag-online': 'Online',
    'edu.period1': 'Aug 2023 – Dec 2026',
    'edu.role1': 'Associate Degree in Systems Analysis and Development',
    'edu.ongoing': 'Ongoing',
    'edu.bullet1': 'Program focused on <strong>software development</strong>, programming logic and systems engineering',
    'edu.bullet2': '<strong>Database</strong> courses, data modeling and systems design',
    'edu.bullet3': 'Development and hands-on application of <strong>web development</strong> and object-oriented programming knowledge',
    'edu.tag-swdev': 'Software Development',
    'edu.tag-db': 'Database',
    'edu.tag-syseng': 'Systems Engineering',
    'edu.course-label': 'COURSE',
    'edu.role2': 'English Course · English Language and Literature',
    'edu.completed': 'Completed',
    'edu.bullet4': '2-year course focused on <strong>conversation</strong>, grammar and writing',
    'edu.bullet5': 'Solid foundation for everyday communication',
    'edu.bullet6': 'Reading and understanding <strong>technical content in English</strong>, essential for documentation and study materials in tech',
    'edu.tag-english': 'English',
    'edu.tag-conversation': 'Conversation',
    'edu.tag-techreading': 'Technical Reading',
    'cert.label': '/ certificates',
    'cert.title': 'Certifications & Recognition',
    'cert.desc': 'Certifications issued by recognized institutions and work selected by open projects.',
    'hack.title': 'Hacktoon Hack Brasil finalist with SkunkScan',
    'hack.desc': 'Crypto Skunks team project, Cybersecurity track, selected for the in-person final at the University of São Paulo School of Medicine on December 12, 2026.',
    'hack.slots': 'spots per track',
    'hack.checks': 'checks',
    'hack.demo': 'Open SkunkScan ↗',
    'recog.tag': 'RECOGNITION · 2026',
    'recog.title': 'Commit selected for the XERJ Corpus Hub',
    'recog.desc': 'An open index of implementations that AI coding agents search before writing code. The Playwright end-to-end tests I added to SunHub were selected.',
    'recog.tests': 'tests',
    'recog.files': 'files',
    'recog.lines': 'lines of TS',
    'recog.hub': 'View hub profile ↗',
    'recog.repo': 'View repository ↗',
    'cert.view-btn': 'View certificate ↗',
    'cert.see-all-linkedin': 'See all certificates on LinkedIn',
    'tag.fundamentals': 'Fundamentals',
    'tag.ai': 'AI',
    'tag.algorithms': 'Algorithms',
    'tag.automation': 'Automation',
    'tag.agents': 'Agents',
    'tag.applied-ai': 'Applied AI',
    'tag.genai': 'Generative AI',
    'tag.agile': 'Agile Methodology',
    'proj.label': '/ projects',
    'proj.title': "Systems, not just repositories",
    'proj.lead': "Projects that show the full flow, from input to usable result.",
    'proj.desc': "Some of the projects I've developed. Click to see more.",
    'proj.see-more-github': 'See more projects on GitHub',
    'proj.view-project': 'View Project',
    'proj.cap1': 'GAMIFIED MANAGEMENT',
    'proj.cap-crypto': 'CLIENT-SIDE CRYPTOGRAPHY',
    'proj.cap-sunhub': 'ORBITAL SIMULATOR',
    'proj.cap-skunkscan': 'CYBERSECURITY',
    'proj.cap2': '3D VISUALIZATION',
    'proj.cap3': 'INTERACTIVE PUZZLE',
    'proj.cap4': 'DEV TOOL',
    'proj.cap5': 'ORBITAL TRACKING',
    'proj.cap6': 'AUTOMATION',
    'proj.cap7': '3D SIMULATOR',
    'proj.cap8': 'GAMING E-COMMERCE',
    'proj.cap9': 'AI / RECRUITMENT',
    'proj.cap10': '3D DENTAL TRIAGE',
    'proj.cap11': 'PRICE MONITORING',
    'proj.gurudasvendas-desc': 'Tracks electronics prices in stores like Kabum, Amazon and Mercado Livre and pings you on WhatsApp the moment a price drops in your favor.',
    'proj.wasteland-desc': 'Gamified pixel-art task manager set in 2056, in a world without air. Each task is a seed you water and harvest to generate oxygen. Guest mode via localStorage, JWT auth and automated tests with Vitest and Playwright.',
    'proj.sunhub-desc': 'Simulator for buying Sun light reflected by a satellite after sunset: spin the globe to your plot, watch the reflector pass and close a simulated quote.',
    'proj.skunkscan-desc': 'Passive security audit in a browser terminal: type /scan with a domain and get a grade from A to D, the issues by severity and a ready-made fix for each one.',
    'proj.cryptographer-desc': 'Browser-only cryptography tools: lock files with AES-256, a keyring with key exchange and signing, hide secrets in photos and audio, and classic cipher simulators.',
    'proj.scannerbuild-desc': "Pick any point on the map and ScannerBuild traces the building's real outline via OpenStreetMap, estimates height, floors and entrances, and builds a navigable 3D model — with caching, rate-limiting and parallel retry to handle the external service's instability.",
    'proj.cicada-desc': 'Interactive web puzzle inspired by the Cicada 3301 enigma. Five stages, each with a different cryptography and investigation technique — including LSB steganography implemented from scratch with Pillow. At the end, a personalized PDF certificate.',
    'proj.createlanguage-desc': 'A 7-step wizard about how you imagine your programming language, with a "building" animation in a simulated IDE — and at the end you download a real interpreter (lexer, parser and interpreter), runs with node cli.js run.',
    'proj.botgram-desc': "Visual builder for Telegram sales bots. Configure products, prices and messages on the site and get the bot's code ready to run — no coding needed. Real-time preview simulating a Telegram conversation.",
    'proj.cpumaster-desc': 'PC building simulator with real-time compatibility checking — socket, memory type, GPU size, cooler radiator — and 3D case visualization. FPS estimates and ready-made builds from budget to extreme.',
    'proj.gamehub-desc': 'Digital games platform inspired by Steam. Login with 3D animation in Three.js, catalog with search, cart, favorites and checkout with multiple payment methods. Deployed across 3 different services.',
    'proj.hiremind-desc': 'Upload a resume as a PDF and get a score from 0 to 100 in seconds, automatically extracted skills and improvement tips. Backend in FastAPI with JWT auth and a real PostgreSQL database.',
    'proj.emeudente-desc': 'Point to the tooth that\'s bothering you on a 3D model, answer 3 quick questions and find out what might be going on — then find a nearby clinic.',
    'proj.worldskunks-desc': 'Real-time satellite orbital tracking, with TLE sync, active satellite count and propulsion status in a space mission-control style interface.',
    'contact.label': '/ contact',
    'contact.status': 'Available for opportunities',
    'contact.title': 'Want to turn your idea into a real product?',
    'contact.highlight': "Let's talk.",
    'contact.role': 'Full Stack',
    'contact.response-time': 'Response within 24h',
    'contact.download-cv': 'Download Resume (PDF)',
    'footer.tagline': 'Full Stack focused on production systems: APIs, automation and applied AI.',
    'footer.built': 'Canvas, CSS 3D, scroll-driven animation and a custom i18n. All written from scratch, no libraries.',
    'footer.nav': 'NAVIGATION',
    'footer.social': 'SOCIAL',
    'footer.copy': '© 2026 SALVADOR - BA. ALL RIGHTS RESERVED.',
    'footer.powered-by': 'POWERED BY',
    'modal.view-github': 'View on GitHub',
    'modal.view-demo': 'View live demo',
    'common.see-more': 'See more',
    'common.see-less': 'See less'
  }
};

let currentLang = localStorage.getItem('lang') || 'pt';

function t(key) {
  if (currentLang === 'en' && translations.en[key]) return translations.en[key];
  const el = document.querySelector(`[data-i18n="${key}"], [data-i18n-html="${key}"]`);
  if (el) return el.dataset.pt || el.dataset.ptHtml || el.textContent;
  return key;
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (lang === 'en') {
      if (el.dataset.pt === undefined) el.dataset.pt = el.textContent;
      el.textContent = translations.en[key] || el.dataset.pt;
    } else if (el.dataset.pt !== undefined) {
      el.textContent = el.dataset.pt;
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (lang === 'en') {
      if (el.dataset.ptHtml === undefined) el.dataset.ptHtml = el.innerHTML;
      el.innerHTML = translations.en[key] || el.dataset.ptHtml;
    } else if (el.dataset.ptHtml !== undefined) {
      el.innerHTML = el.dataset.ptHtml;
    }
  });

  const FLAG_US = '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#B22234"/><rect y="1.23" width="24" height="1.23" fill="#fff"/><rect y="3.69" width="24" height="1.23" fill="#fff"/><rect y="6.15" width="24" height="1.23" fill="#fff"/><rect y="8.62" width="24" height="1.23" fill="#fff"/><rect y="11.08" width="24" height="1.23" fill="#fff"/><rect y="13.54" width="24" height="1.23" fill="#fff"/><rect width="10.3" height="8.62" fill="#3C3B6E"/></svg>';
  const FLAG_BR = '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#009739"/><polygon points="12,2 22,8 12,14 2,8" fill="#FEDD00"/><circle cx="12" cy="8" r="4" fill="#012169"/></svg>';
  document.querySelectorAll('.lang-flag').forEach(el => { el.innerHTML = lang === 'en' ? FLAG_US : FLAG_BR; });
  document.querySelectorAll('.lang-code').forEach(el => { el.textContent = lang === 'en' ? 'EN' : 'BR'; });

  // "ver mais/ver menos" e a legenda da cena não são data-i18n — atualizam sozinhos
  // só no clique, então precisam ser avisados aqui pra não ficar com texto preso
  // no idioma antigo quando o usuário troca de idioma sem clicar neles.
  if (typeof refreshToggleLabels === 'function') refreshToggleLabels();
  if (window.__refreshDsScene) window.__refreshDsScene();
  if (window.__refreshMotionLabel) window.__refreshMotionLabel();

  localStorage.setItem('lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
  const toggleFn = () => applyLanguage(currentLang === 'en' ? 'pt' : 'en');
  const langToggle = document.getElementById('langToggle');
  const langToggleMobile = document.getElementById('langToggleMobile');
  if (langToggle) langToggle.addEventListener('click', toggleFn);
  if (langToggleMobile) langToggleMobile.addEventListener('click', toggleFn);
});

// GitHub Heatmap — dados reais
(function () {
  const grid = document.getElementById('heatmapGrid');
  const tooltip = document.getElementById('hmTooltip');
  const monthsEl = document.getElementById('heatmapMonths');
  const countEl = document.getElementById('heatmapCount');
  if (!grid) return;

  const WEEKS = 32;
  const colors = ['var(--hm0)', 'var(--hm1)', 'var(--hm2)', 'var(--hm3)', 'var(--hm4)'];
  const monthNames = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

  function renderGrid(contributions) {
    grid.innerHTML = '';
    monthsEl.innerHTML = '';

    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - WEEKS * 7 + 1);

    const map = {};
    let total = 0;
    contributions.forEach(c => { map[c.date] = c; total += c.count; });
    countEl.textContent = total + ' contribuições (real)';

    const seenMonths = new Set();
    for (let w = 0; w < WEEKS; w++) {
      const weekDate = new Date(startDate);
      weekDate.setDate(startDate.getDate() + w * 7);
      const m = weekDate.getMonth();
      const span = document.createElement('span');
      span.textContent = (!seenMonths.has(m)) ? monthNames[m] : '';
      seenMonths.add(m);
      monthsEl.appendChild(span);
    }

    for (let w = 0; w < WEEKS; w++) {
      for (let d = 0; d < 7; d++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + w * 7 + d);
        const cell = document.createElement('div');
        cell.className = 'hm-cell';
        if (date > today) {
          cell.style.background = 'transparent';
        } else {
          const key = date.toISOString().split('T')[0];
          const entry = map[key];
          const count = entry ? entry.count : 0;
          const level = entry ? entry.level : 0;
          cell.style.background = colors[level];
          cell.addEventListener('mouseenter', () => {
            const rect = cell.getBoundingClientRect();
            const cardRect = grid.closest('.heatmap-card').getBoundingClientRect();
            const dateStr = date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
            tooltip.textContent = count === 0 ? `Sem contribuições — ${dateStr}` : `${count} contribuições — ${dateStr}`;
            tooltip.style.top = (rect.top - cardRect.top - 36) + 'px';
            tooltip.style.left = Math.max(0, rect.left - cardRect.left - 40) + 'px';
            tooltip.classList.add('show');
          });
          cell.addEventListener('mouseleave', () => tooltip.classList.remove('show'));
        }
        grid.appendChild(cell);
      }
    }
  }

  fetch('https://github-contributions-api.jogruber.de/v4/Pedroaruana?y=last')
    .then(r => r.json())
    .then(data => renderGrid(data.contributions))
    .catch(() => {
      countEl.textContent = 'github.com/Pedroaruana';
      renderGrid([]);
    });
})();

// Motion: Sistema (segue o SO) / Completo / Reduzido
const motion = (() => {
  const modes = ['auto', 'full', 'reduced']
  const labels = {
    pt: { auto: 'Sistema', full: 'Completo', reduced: 'Reduzido' },
    en: { auto: 'System', full: 'Full', reduced: 'Reduced' }
  }
  const tips = {
    pt: {
      auto: 'Segue a preferência de movimento do seu sistema. Clique para alternar.',
      full: 'Todas as animações ligadas, mesmo que o sistema peça redução. Clique para alternar.',
      reduced: 'Sem animações, só o conteúdo. Clique para alternar.'
    },
    en: {
      auto: 'Follows your system motion preference. Click to switch.',
      full: 'All animations on, even if your system asks for less. Click to switch.',
      reduced: 'No animations, content only. Click to switch.'
    }
  }
  const mq = matchMedia('(prefers-reduced-motion: reduce)')
  let mode = 'auto'
  try {
    const saved = localStorage.getItem('motion')
    if (modes.includes(saved)) mode = saved
  } catch (e) { /* sem storage: fica em auto */ }

  const isReduced = () => mode === 'reduced' || (mode === 'auto' && mq.matches)
  const btn = document.getElementById('motionToggle')
  const modeEl = document.getElementById('motionMode')

  const render = () => {
    const root = document.documentElement
    root.dataset.motion = mode
    root.dataset.motionEff = isReduced() ? 'reduced' : 'full'
    if (!btn || !modeEl) return
    const lang = currentLang === 'en' ? 'en' : 'pt'
    modeEl.textContent = labels[lang][mode]
    btn.dataset.mode = mode
    btn.title = tips[lang][mode]
    btn.setAttribute('aria-label', 'Motion: ' + labels[lang][mode])
  }

  if (btn) btn.addEventListener('click', () => {
    mode = modes[(modes.indexOf(mode) + 1) % modes.length]
    try { localStorage.setItem('motion', mode) } catch (e) { /* ignora */ }
    render()
  })
  mq.addEventListener('change', render)
  window.__refreshMotionLabel = render
  render()
  return { isReduced }
})();

// Matrix background
(function () {
  const canvas = document.getElementById('matrixCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()アイウエオカキクケコ';
  const fontSize = 13;
  let cols, drops;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    cols = Math.floor(canvas.width / fontSize);
    drops = Array(cols).fill(1);
  }

  resize();
  window.addEventListener('resize', resize);

  function draw() {
    if (motion.isReduced()) return;
    ctx.fillStyle = 'rgba(13,13,15,0.04)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#00ff41';
    ctx.font = fontSize + 'px Fira Code, monospace';
    drops.forEach((y, i) => {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * fontSize, y * fontSize);
      if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }

  setInterval(draw, 45);
})();

// Nav scroll effect + back to top
const nav = document.getElementById('nav');
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('visible', window.scrollY > 400);
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navMobile = document.getElementById('navMobile');

function closeMenu() {
  navMobile.classList.remove('open');
  menuToggle.classList.remove('open');
  nav.classList.remove('menu-open');
}

menuToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = navMobile.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  nav.classList.toggle('menu-open', isOpen);
});

navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('click', (e) => {
  if (!nav.contains(e.target)) closeMenu();
});

// Typed text
const words = ['Full Stack', 'React Dev', 'Angular Dev', 'UI Developer', 'JavaScript Dev'];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;
const typedEl = document.getElementById('typedText');

function type() {
  const word = words[wordIndex];
  if (!deleting) {
    typedEl.textContent = word.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typedEl.textContent = word.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }
  setTimeout(type, deleting ? 60 : 100);
}

type();

// Scroll reveal
const reveals = document.querySelectorAll(
  '.about-grid, .skills-categories, .project-card, .contact-card, .skill-category, .about-stats'
);

const observer = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

reveals.forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Hourglass animation
const hourglass = document.querySelector('.hourglass');
if (hourglass) {
  const frames = ['⏳', '⌛'];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % frames.length;
    hourglass.textContent = frames[i];
  }, 700);
}

// Dev story — MacBook 3D build on scroll
(function () {
  const wrap = document.getElementById('devStory');
  if (!wrap) return;

  const lid = document.getElementById('mbLid');
  const devices = document.querySelector('.ds-devices');
  const steps = Array.from(document.querySelectorAll('#dsList li'));
  const sceneEl = document.getElementById('dsScene');
  const counterEl = document.getElementById('dsCounter');
  const finalBlock = document.getElementById('dsFinal');
  const phone = document.getElementById('iphone');
  const ipCheckout = document.getElementById('ipCheckout');
  const storeParts = Array.from(document.querySelectorAll('.store [data-el]'));
  const pipes = Array.from(document.querySelectorAll('.pp'));

  const panels = {
    api: document.getElementById('ovApi'),
    db: document.getElementById('ovDb'),
    test: document.getElementById('ovTest'),
    docker: document.getElementById('ovDocker'),
    ci: document.getElementById('ovCi'),
    n8n: document.getElementById('ovN8n'),
    live: document.getElementById('ovLive')
  };

  // scene 0 is the closed / floating intro; steps below start at scene 1
  const SCENE_NAMES = {
    pt: ['Abrir notebook', 'Tela acende', 'Frontend', 'Backend', 'Banco de dados', 'Testes automatizados', 'Docker', 'CI/CD', 'Automação', 'Deploy'],
    en: ['Open the laptop', 'Screen turns on', 'Frontend', 'Backend', 'Database', 'Automated tests', 'Docker', 'CI/CD', 'Automation', 'Deploy']
  };
  const scenes = [
    { panel: null },
    { panel: null },
    { panel: null },
    { panel: 'api' },
    { panel: 'db' },
    { panel: 'test' },
    { panel: 'docker' },
    { panel: 'ci' },
    { panel: 'n8n' },
    { panel: 'live' }
  ];
  let currentScene = -1;
  function refreshSceneLabels() {
    if (currentScene < 0) return;
    const names = SCENE_NAMES[currentLang] || SCENE_NAMES.pt;
    sceneEl.textContent = names[currentScene];
    const prefix = currentLang === 'en' ? 'SCENE' : 'CENA';
    counterEl.textContent = `${prefix} ${String(currentScene + 1).padStart(2, '0')} / ${String(scenes.length).padStart(2, '0')}`;
  }
  window.__refreshDsScene = refreshSceneLabels;

  const LID_CLOSED = -90;
  const LID_OPEN = -8;
  const INTRO_HOLD = 0.10;   // portion of scroll spent on the floating closed laptop
  const OPEN_SPAN = 0.11;    // portion of scroll spent opening the lid
  const INTRO_LIFT = 21;     // vh the closed rig is raised so it is not stuck at the bottom
  const total = scenes.length;

  let last = -2;
  let ticking = false;

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function render() {
    const rect = wrap.getBoundingClientRect();
    const scrollable = wrap.offsetHeight - window.innerHeight;
    const p = clamp(scrollable > 0 ? -rect.top / scrollable : 0, 0, 1);

    // lid angle
    const openT = clamp((p - INTRO_HOLD) / OPEN_SPAN, 0, 1);
    const e = easeInOut(openT);
    lid.style.transform = `rotateX(${LID_CLOSED + (LID_OPEN - LID_CLOSED) * e}deg)`;

    // closed laptop sits low in its own box, so lift the whole rig while it is shut
    const rest = 1 - e;
    devices.style.transform = `translateY(${(-INTRO_LIFT * rest).toFixed(2)}vh) scale(${(1 + 0.05 * rest).toFixed(3)})`;

    const inView = rect.top <= 0 && rect.bottom > 0;
    const intro = inView && p < INTRO_HOLD;

    // scene index over the remaining scroll
    const after = clamp((p - INTRO_HOLD) / (1 - INTRO_HOLD), 0, 1);
    const scene = intro ? -1 : Math.min(total - 1, Math.floor(after * total));

    if (scene === last) return;
    last = scene;

    wrap.dataset.intro = intro ? '1' : '0';
    wrap.dataset.lit = scene >= 1 ? '1' : '0';

    if (intro) {
      steps.forEach(li => li.classList.remove('active', 'done'));
      storeParts.forEach(el => el.classList.remove('in'));
      Object.values(panels).forEach(el => el.classList.remove('in'));
      phone.classList.remove('show');
      ipCheckout.classList.remove('show');
      finalBlock.classList.remove('show');
      return;
    }

    currentScene = scene;
    refreshSceneLabels();

    steps.forEach((li, i) => {
      li.classList.toggle('active', i === scene);
      li.classList.toggle('done', i < scene);
    });

    // the store paints itself in during "tela acende" + "frontend"
    storeParts.forEach((el, i) => {
      el.classList.toggle('in', scene >= 2 || (scene === 1 && i === 0));
    });

    // one panel per scene keeps the screen readable
    const active = scenes[scene].panel;
    Object.entries(panels).forEach(([key, el]) => el.classList.toggle('in', key === active));

    pipes.forEach((pp, i) => {
      pp.classList.remove('done', 'run');
      if (scene === 7) pp.classList.add(i < 4 ? 'done' : 'run');
      else if (scene > 7) pp.classList.add('done');
    });

    phone.classList.toggle('show', scene >= 2);
    ipCheckout.classList.toggle('show', scene >= 8);
    finalBlock.classList.toggle('show', scene === total - 1);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { render(); ticking = false; });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  render();
})();

// Code tabs
(function () {
  const list = document.getElementById('codeTabList');
  if (!list) return;
  const filenameEl = document.getElementById('codeTabFilename');
  const contentEl = document.getElementById('codeTabContent');
  const metaEl = document.getElementById('codeTabMeta');

  const k = 'tok-kw', s = 'tok-str', t = 'tok-type', c = 'tok-com', f = 'tok-fn';

  const tabs = {
    react: {
      filename: 'useDebounce.ts',
      meta: 'Custom Hooks · useEffect · TypeScript',
      code:
`<span class="${k}">import</span> { useState, useEffect } <span class="${k}">from</span> <span class="${s}">'react'</span>;

<span class="${k}">export function</span> <span class="${f}">useDebounce</span>(value: <span class="${t}">string</span>, delay = <span class="tok-num">300</span>) {
  <span class="${k}">const</span> [debounced, setDebounced] = <span class="${f}">useState</span>(value);

  <span class="${f}">useEffect</span>(() =&gt; {
    <span class="${k}">const</span> timer = <span class="${f}">setTimeout</span>(() =&gt; {
      <span class="${f}">setDebounced</span>(value);
    }, delay);

    <span class="${k}">return</span> () =&gt; <span class="${f}">clearTimeout</span>(timer);
  }, [value, delay]);

  <span class="${k}">return</span> debounced;
}`
    },
    angular: {
      filename: 'wizard.component.ts',
      meta: 'Signals · Standalone · Angular 21',
      code:
`<span class="${k}">import</span> { Component, signal, computed } <span class="${k}">from</span> <span class="${s}">'@angular/core'</span>;

<span class="tok-dec">@Component</span>({ selector: <span class="${s}">'app-wizard'</span>, standalone: <span class="tok-num">true</span> })
<span class="${k}">export class</span> <span class="${t}">WizardComponent</span> {
  botName = <span class="${f}">signal</span>(<span class="${s}">''</span>);
  template = <span class="${f}">signal</span>&lt;<span class="${t}">Template</span> | null&gt;(null);

  preview = <span class="${f}">computed</span>(() =&gt;
    <span class="${f}">generatePreview</span>(<span class="${k}">this</span>.botName(), <span class="${k}">this</span>.template())
  );

  <span class="${f}">generateCode</span>() {
    <span class="${k}">return</span> <span class="${f}">buildBotFile</span>(<span class="${k}">this</span>.botName(), <span class="${k}">this</span>.template());
  }
}`
    },
    node: {
      filename: 'auth.middleware.ts',
      meta: 'Express · JWT · Middleware',
      code:
`<span class="${k}">import</span> jwt <span class="${k}">from</span> <span class="${s}">'jsonwebtoken'</span>;
<span class="${k}">import</span> { Request, Response, NextFunction } <span class="${k}">from</span> <span class="${s}">'express'</span>;

<span class="${k}">export function</span> <span class="${f}">authGuard</span>(req: <span class="${t}">Request</span>, res: <span class="${t}">Response</span>, next: <span class="${t}">NextFunction</span>) {
  <span class="${k}">const</span> token = req.headers.authorization?.split(<span class="${s}">' '</span>)[<span class="tok-num">1</span>];
  <span class="${k}">if</span> (!token) <span class="${k}">return</span> res.status(<span class="tok-num">401</span>).json({ error: <span class="${s}">'No token'</span> });

  <span class="${k}">try</span> {
    req.user = jwt.<span class="${f}">verify</span>(token, process.env.JWT_SECRET!);
    <span class="${f}">next</span>();
  } <span class="${k}">catch</span> {
    res.status(<span class="tok-num">401</span>).json({ error: <span class="${s}">'Invalid token'</span> });
  }
}`
    },
    python: {
      filename: 'main.py',
      meta: 'FastAPI · Pydantic · Uvicorn',
      code:
`<span class="${k}">from</span> fastapi <span class="${k}">import</span> FastAPI, UploadFile
<span class="${k}">from</span> app.services <span class="${k}">import</span> parse_resume, score_resume

app = <span class="${f}">FastAPI</span>()

<span class="tok-dec">@app.post</span>(<span class="${s}">"/analyze"</span>)
<span class="${k}">async def</span> <span class="${f}">analyze</span>(file: <span class="${t}">UploadFile</span>):
    text = <span class="${k}">await</span> <span class="${f}">parse_resume</span>(file)
    skills = <span class="${f}">extract_skills</span>(text)
    score = <span class="${f}">score_resume</span>(skills)
    <span class="${k}">return</span> {<span class="${s}">"score"</span>: score, <span class="${s}">"skills"</span>: skills}`
    },
    sql: {
      filename: 'query.sql',
      meta: 'PostgreSQL · Joins · Neon',
      code:
`<span class="${k}">SELECT</span> p.protocolo, p.status, <span class="${f}">COUNT</span>(pol.id) <span class="${k}">AS</span> policiais
<span class="${k}">FROM</span> ocorrencias p
<span class="${k}">LEFT JOIN</span> policiais pol <span class="${k}">ON</span> pol.ocorrencia_id = p.id
<span class="${k}">WHERE</span> p.status != <span class="${s}">'Concluida'</span>
<span class="${k}">GROUP BY</span> p.protocolo, p.status
<span class="${k}">ORDER BY</span> p.data_fato <span class="${k}">DESC</span>
<span class="${k}">LIMIT</span> <span class="tok-num">20</span>;`
    },
    docker: {
      filename: 'Dockerfile',
      meta: 'Multi-stage · Alpine · CI/CD',
      code:
`<span class="${k}">FROM</span> node:20-alpine

<span class="${k}">WORKDIR</span> /app
<span class="${k}">COPY</span> package*.json ./
<span class="${k}">RUN</span> npm ci --production

<span class="${k}">COPY</span> . .
<span class="${k}">EXPOSE</span> <span class="tok-num">3000</span>

<span class="${k}">CMD</span> [<span class="${s}">"node"</span>, <span class="${s}">"dist/server.js"</span>]`
    },
    n8n: {
      filename: 'order-notify.workflow.json',
      meta: 'Webhook · Function · HTTP Request',
      code:
`{
  <span class="${t}">"name"</span>: <span class="${s}">"Order Notification"</span>,
  <span class="${t}">"nodes"</span>: [
    { <span class="${t}">"type"</span>: <span class="${s}">"n8n-nodes-base.webhook"</span>, <span class="${t}">"name"</span>: <span class="${s}">"New Order"</span> },
    { <span class="${t}">"type"</span>: <span class="${s}">"n8n-nodes-base.function"</span>, <span class="${t}">"name"</span>: <span class="${s}">"Format Message"</span> },
    { <span class="${t}">"type"</span>: <span class="${s}">"n8n-nodes-base.httpRequest"</span>, <span class="${t}">"name"</span>: <span class="${s}">"Send WhatsApp"</span> }
  ],
  <span class="${t}">"connections"</span>: {
    <span class="${s}">"New Order"</span>: [[<span class="${s}">"Format Message"</span>]],
    <span class="${s}">"Format Message"</span>: [[<span class="${s}">"Send WhatsApp"</span>]]
  }
}`
    }
  };

  let typingToken = 0;

  function renderTab(id) {
    const tab = tabs[id];
    if (!tab) return;
    filenameEl.textContent = tab.filename;
    metaEl.textContent = tab.meta;

    const temp = document.createElement('div');
    temp.innerHTML = tab.code;
    const plainText = temp.textContent;

    const myToken = ++typingToken;
    contentEl.textContent = '';
    let i = 0;

    function typeChunk() {
      if (myToken !== typingToken) return;
      if (i < plainText.length) {
        i = Math.min(i + 3, plainText.length);
        contentEl.textContent = plainText.slice(0, i);
        setTimeout(typeChunk, 6);
      } else {
        contentEl.innerHTML = tab.code;
      }
    }
    typeChunk();
  }

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.code-tab');
    if (!btn) return;
    list.querySelectorAll('.code-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTab(btn.dataset.tab);
  });

  renderTab('react');
})();

// Project modal
const projectData = {
  emeudente: {
    title: 'E Meu Dente?',
    img: 'screenshots/e-meu-dente.png',
    desc: 'Ferramenta de triagem odontológica rápida: você aponta o dente que está incomodando num modelo 3D interativo, responde 3 perguntas sobre o que está sentindo — dor, sensibilidade, aparência ou mobilidade — e recebe um resultado sobre o que pode estar acontecendo, com clínicas perto de você. 100% gratuito, sem cadastro, resultado em 1 minuto. Não substitui uma avaliação odontológica de verdade.',
    descEn: 'Quick dental triage tool: you point to the tooth that\'s bothering you on an interactive 3D model, answer 3 questions about what you\'re feeling — pain, sensitivity, appearance or mobility — and get a result on what might be happening, plus nearby clinics. 100% free, no signup, result in 1 minute. Not a substitute for a real dental evaluation.',
    stack: ['React', 'Three.js', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/Pedroaruana/E-Meu-Dente',
    demo: 'https://e-meu-dente-web.vercel.app'
  },
  gurudasvendas: {
    title: 'Guru das Vendas',
    img: 'screenshots/guru-das-vendas.png',
    desc: 'O oráculo que vigia os preços de eletrônicos por você. Acompanha lojas como Kabum, Amazon e Mercado Livre e avisa por WhatsApp assim que alguém erra o preço a seu favor, com um painel pra consultar o histórico.',
    descEn: 'The oracle that watches electronics prices for you. Tracks stores like Kabum, Amazon and Mercado Livre and pings you on WhatsApp the moment a price drops in your favor, with a dashboard to check the history.',
    stack: ['Vue.js', 'Next.js', 'TypeScript', 'WhatsApp API', 'Web Scraping'],
    github: 'https://github.com/Pedroaruana/Guru-das-Vendas',
    demo: 'https://gurudasvendas.netlify.app/'
  },
  worldskunks: {
    title: 'World Skunks',
    img: 'screenshots/world-skunks.png',
    desc: 'Rastreamento orbital de satélites em tempo real, numa interface estilo painel de controle espacial. Sincronização de dados TLE (Two-Line Element), contagem de satélites ativos e status de propulsão, com um modelo 3D de foguete renderizado na cena.',
    descEn: 'Real-time satellite orbital tracking, in a space mission-control style interface. TLE (Two-Line Element) data sync, active satellite count and propulsion status, with a 3D rocket model rendered in the scene.',
    stack: ['Three.js', 'React', 'TypeScript'],
    github: 'https://github.com/Pedroaruana/World-Skunks',
    demo: 'https://worldskunks.netlify.app/'
  },
  scannerbuild: {
    title: 'ScannerBuild',
    img: 'screenshots/scannerbuild.png',
    desc: 'Sempre gostei da ideia de ver um lugar real virar um modelo 3D. Aqui você clica num prédio no mapa, o backend busca o contorno real dele no OpenStreetMap (via Overpass API), estima altura, andares e entradas, e o resultado vira um modelo 3D navegável, exportável em .glb, .png, .pdf ou .json. A parte que mais gostei de resolver foi deixar o app resiliente de verdade contra a instabilidade do Overpass: cache, timeout curto, retry em paralelo com espelho alternativo e rate-limit por IP.',
    descEn: 'I always liked the idea of turning a real place into a 3D model. Here you click a building on the map, the backend fetches its real outline from OpenStreetMap (via the Overpass API), estimates height, floors and entrances, and the result becomes a navigable 3D model, exportable as .glb, .png, .pdf or .json. The part I enjoyed solving the most was making the app genuinely resilient against Overpass instability: caching, short timeouts, parallel retry with a fallback mirror, and per-IP rate limiting.',
    stack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Leaflet', 'Zod'],
    github: 'https://github.com/Pedroaruana/Scanner-Build',
    demo: 'https://scanner-build.vercel.app/'
  },
  hiremind: {
    title: 'HireMind AI',
    img: 'screenshots/hiremind.png',
    desc: 'Comecei querendo entender como integrar IA com uma aplicação real. Você sobe um currículo em PDF, o sistema extrai as habilidades, classifica o nível (Júnior/Pleno/Sênior) e devolve um score de 0 a 100 com dicas personalizadas. O maior desafio foi o fluxo de autenticação — no início o usuário tinha que registrar a conta direto no Swagger da API. Refiz tudo do zero no frontend e entendi na prática como JWT funciona.',
    descEn: 'I started out wanting to understand how to integrate AI into a real application. You upload a resume as a PDF, the system extracts the skills, classifies the seniority level (Junior/Mid/Senior) and returns a score from 0 to 100 with personalized tips. The biggest challenge was the auth flow — at first the user had to register the account directly through the API\'s Swagger. I rebuilt it all from scratch on the frontend and learned how JWT works in practice.',
    stack: ['Python', 'FastAPI', 'React', 'Vite', 'PostgreSQL'],
    github: 'https://github.com/Pedroaruana/hiremind-ai',
    demo: 'https://hiremind-ai-fawn.vercel.app'
  },
  createlanguage: {
    title: 'Create Your Language',
    img: 'screenshots/create-your-language.png',
    desc: 'O plano era gerar só um markdown explicando como a linguagem inventada funcionaria. No meio do caminho achei bobo: a pessoa baixa, lê, e não roda nada. Mudei pra gerar um interpretador de verdade — a pessoa responde um wizard de 7 etapas (paradigma, tipagem, sintaxe, palavras-chave) e baixa um .zip com lexer, parser e interpretador reais, roda com node cli.js run. O parser tinha que aceitar 3 jeitos diferentes de fechar bloco dependendo do que a pessoa escolhe no wizard — testei gerando o zip de cada combinação e rodando de verdade pra conferir o output.',
    descEn: 'The original plan was to generate just a markdown file explaining how the invented language would work. Halfway through I thought that was pointless: the person downloads it, reads it, and nothing actually runs. So I changed it to generate a real interpreter instead — you answer a 7-step wizard (paradigm, typing, syntax, keywords) and download a .zip with a real lexer, parser and interpreter, runnable with node cli.js run. The parser had to accept 3 different ways of closing a block depending on what the person picks in the wizard — I tested it by generating the zip for every combination and actually running it to check the output.',
    stack: ['Next.js', 'React', 'TypeScript', 'Vitest', 'Docker'],
    github: 'https://github.com/Pedroaruana/Create-Your-Language-',
    demo: 'https://create-your-language.vercel.app/'
  },
  gamehub: {
    title: 'GameHub',
    img: 'screenshots/gamehub.png',
    desc: 'Quis entender como funciona uma loja digital de verdade por dentro — autenticação, carrinho, checkout, banco de dados, tudo junto. Fiz o frontend em HTML, CSS e JS puro, sem framework, pra realmente entender o DOM. Three.js na tela de login foi meu primeiro contato com 3D no browser. Backend em FastAPI com Supabase e Row Level Security em todas as tabelas.',
    descEn: 'I wanted to understand how a real digital store works under the hood — auth, cart, checkout, database, all together. I built the frontend in plain HTML, CSS and JS, no framework, to really understand the DOM. Three.js on the login screen was my first contact with 3D in the browser. Backend in FastAPI with Supabase and Row Level Security on every table.',
    stack: ['Python', 'FastAPI', 'Supabase', 'Three.js', 'JavaScript'],
    github: 'https://github.com/Pedroaruana/gamehub',
    demo: 'https://gamehub-omega-blond.vercel.app/'
  },
  botgram: {
    title: 'BotGram',
    img: 'screenshots/botgram.png',
    desc: 'Surgiu de uma observação simples: muita gente vende pelo Telegram mas não sabe criar um bot. O usuário escolhe um template, preenche as informações do negócio e vê em tempo real como o bot vai responder — tem um preview estilo Telegram na lateral. No final, baixa um bot.js pronto pra rodar. Usei Angular 21 com signals: todos os campos são signal() e o preview e o código gerado são computed() que derivam automaticamente.',
    descEn: 'It came from a simple observation: a lot of people sell on Telegram but don\'t know how to build a bot. The user picks a template, fills in the business info and sees in real time how the bot will respond — there\'s a Telegram-style preview on the side. At the end, they download a ready-to-run bot.js. I used Angular 21 with signals: every field is a signal() and the preview plus generated code are computed() values that derive automatically.',
    stack: ['Angular 21', 'TypeScript', 'Tailwind CSS v4', 'Signals', 'Fastify', 'Vercel'],
    github: 'https://github.com/Pedroaruana/BotGram',
    demo: 'https://botgram-henna.vercel.app/'
  },
  cpumaster: {
    title: 'CPU Master',
    img: 'screenshots/cpu-master.png',
    desc: 'Sempre gostei de montar PC e quis juntar isso com programação num projeto de verdade. Aproveitei também pra aprender React Three Fiber do zero e treinar animação controlada por scroll usando só CSS puro, sem lib de animação. A montagem 3D no scroll não usa three.js nem nada pra essa parte — só perspective, preserve-3d, rotateX/rotateY, acertando a ordem das camadas pra uma peça não atravessar a outra. O motor de compatibilidade avisa gargalo de CPU x GPU, dá margem de segurança na fonte e barra radiador grande demais pro gabinete.',
    descEn: 'I\'ve always liked building PCs and wanted to combine that with a real programming project. I also used it to learn React Three Fiber from scratch and to practice scroll-driven animation using pure CSS only, no animation library. The 3D build-up on scroll doesn\'t use three.js at all for that part — just perspective, preserve-3d, rotateX/rotateY, getting the layer order right so one part doesn\'t clip through another. The compatibility engine warns about CPU x GPU bottlenecks, adds a safety margin on the PSU, and blocks a cooler radiator that\'s too big for the case.',
    stack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Tailwind CSS'],
    github: 'https://github.com/Pedroaruana/CPU-MASTER',
    demo: 'https://cpu-master-steel.vercel.app/'
  },
  cicada: {
    title: 'Cicada 3301',
    img: 'screenshots/cicada.png',
    desc: 'Sempre fui fascinado pelo enigma Cicada 3301 de 2012. Criei minha própria versão: um puzzle web de 5 fases, cada uma exigindo uma técnica diferente pra achar o link da próxima — de criptografia a análise de imagem. A parte mais difícil foi a esteganografia LSB, implementada do zero com Pillow, escondendo dados nos bits menos significativos de cada pixel sem alterar a imagem visivelmente. No final, o jogador recebe um certificado personalizado em PDF. 24 testes automatizados com pytest e CI/CD via GitHub Actions.',
    descEn: 'I\'ve always been fascinated by the 2012 Cicada 3301 puzzle. I built my own version: a 5-stage web puzzle, each stage requiring a different technique to find the link to the next one — from cryptography to image analysis. The hardest part was LSB steganography, implemented from scratch with Pillow, hiding data in the least significant bits of each pixel without visibly altering the image. At the end, the player gets a personalized PDF certificate. 24 automated tests with pytest and CI/CD via GitHub Actions.',
    stack: ['Python', 'Flask', 'Pillow', 'Docker', 'pytest', 'CI/CD'],
    github: 'https://github.com/Pedroaruana/Cicada-3301',
    demo: 'https://pedroaruana.pythonanywhere.com/'
  },
  wasteland: {
    title: 'Wasteland Garden',
    img: 'screenshots/wasteland-garden.png',
    desc: 'Cansei dos gerenciadores de tarefa convencionais — Trello, Todoist, Notion funcionam, mas nenhum dá vontade de abrir. Criei um gerenciador gamificado ambientado em 2056: cada tarefa é uma semente que passa por 5 estágios ao longo de 7 dias, regada a cada 12h, e ao ser colhida gera oxigênio. Tem modo visitante via localStorage (sem precisar criar conta), autenticação JWT e aproveitei pra aprender testes automatizados a sério: Vitest, Testing Library e Playwright end-to-end.',
    descEn: 'I got tired of conventional task managers — Trello, Todoist, Notion all work, but none of them make you want to open them. I built a gamified manager set in 2056: each task is a seed that goes through 5 stages over 7 days, watered every 12h, and generates oxygen when harvested. It has a guest mode via localStorage (no account needed), JWT auth, and I used it to seriously learn automated testing: Vitest, Testing Library and end-to-end Playwright.',
    stack: ['React 18', 'TypeScript', 'Fastify', 'PostgreSQL', 'Prisma', 'Zustand'],
    github: 'https://github.com/Pedroaruana/Wasteland-Garden',
    demo: 'https://pipe-stonks-frontend.vercel.app/'
  },
  sunhub: {
    title: 'SunHub',
    img: 'screenshots/sunhub.png',
    desc: 'Simulador de compra de luz do Sol refletida por satélite depois do anoitecer. Você gira um globo com imagem de satélite de verdade até a propriedade, vê o Sol e a sombra ao longo de 24 horas naquele ponto, assiste à passagem de um refletor em órbita baixa (640 km) devolvendo luz durante 11 minutos e escolhe um pacote com a cadeia de cálculo aberta, do polígono desenhado até o preço. O fechamento gera um orçamento simulado, guardado no próprio aparelho, sem conta nem dados pessoais. Não existe empresa SunHub: é uma simulação sobre pesquisa real de refletores orbitais. Roda como site e como app Android (Capacitor), em PT e EN.',
    descEn: 'Simulator for buying Sun light reflected by a satellite after sunset. You spin a real satellite-imagery globe to your property, see the Sun and shadow over 24 hours at that exact spot, watch a low-orbit reflector (640 km) pass and return light for 11 minutes, and pick a package with the calculation chain laid open, from the drawn polygon to the price. Closing generates a simulated quote, stored on the device, with no account or personal data. There is no SunHub company: it is a simulation built on real orbital reflector research. Runs as a website and as an Android app (Capacitor), in PT and EN.',
    stack: ['React', 'TypeScript', 'Cesium', 'Capacitor', 'Tailwind CSS'],
    github: 'https://github.com/Pedroaruana/SunHub',
    demo: 'https://sunhub.aruanapedro.workers.dev/'
  },
  skunkscan: {
    title: 'SkunkScan',
    img: 'screenshots/skunk-scan.png',
    desc: 'Fiz para o dono de uma pequena empresa descobrir, em menos de um minuto e sem instalar nada, o quanto o site dele está exposto. Num terminal dentro do navegador ele digita /scan com o domínio e recebe uma nota de A a D, os problemas por gravidade e a correção pronta para copiar. A análise é 100% passiva: TLS e headers, e-mail (SPF, DKIM, DMARC), subdomínios, CVEs e domínios parecidos, sem varrer portas nem tentar login. O maior desafio foi o limite de 50 subrequests do Worker gratuito, que resolvi separando a busca de domínios parecidos numa segunda chamada. Projeto do time Crypto Skunks para o Hack Brasil 2026, trilha Cibersegurança.',
    descEn: 'I built it so a small business owner can find out, in under a minute and without installing anything, how exposed their website is. In a terminal inside the browser they type /scan with the domain and get a grade from A to D, the issues by severity and a fix ready to copy. The analysis is fully passive: TLS and headers, email (SPF, DKIM, DMARC), subdomains, CVEs and lookalike domains, with no port scanning or login attempts. The biggest challenge was the 50 subrequest limit on the free Worker, which I solved by moving the lookalike domain search to a second call. A Crypto Skunks team project for Hack Brasil 2026, Cybersecurity track.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Cloudflare Workers', 'D1'],
    github: 'https://github.com/Pedroaruana/Skunk-Scan',
    demo: 'https://pedroaruana.github.io/Skunk-Scan/'
  },
  cryptographer: {
    title: 'Cryptographer',
    img: 'screenshots/cryptographer.jpg',
    desc: 'Um cofre digital que roda 100% no navegador, sem upload nem conta — o arquivo nunca sai da máquina, bloqueado pela própria política de segurança do site. Lacra arquivos e mensagens com AES-256-GCM, tem um chaveiro pra trancar um arquivo pra alguém específico via troca de chaves ECDH sem combinar senha antes (com assinatura e repartição de segredo estilo Shamir), esconde dados dentro de PNGs e WAVs por esteganografia, lê e apaga metadados EXIF de fotos, gera impressão digital SHA-256/512 com assinatura e selo por senha, e traz 8 simuladores de cifras clássicas e modernas. Funciona offline como PWA depois da primeira visita, em PT/EN.',
    descEn: 'A digital vault that runs 100% in the browser, no upload, no account — the file never leaves the machine, enforced by the site\'s own security policy. Locks files and messages with AES-256-GCM, has a keyring to lock a file for a specific person via ECDH key exchange without agreeing on a password beforehand (with signing and Shamir-style secret splitting), hides data inside PNGs and WAVs via steganography, reads and strips EXIF metadata from photos, generates SHA-256/512 fingerprints with signing and password sealing, and ships 8 classic and modern cipher simulators. Works offline as a PWA after the first visit, in PT/EN.',
    stack: ['React', 'TypeScript', 'Vite', 'Web Crypto API', 'Tailwind CSS'],
    github: 'https://github.com/Pedroaruana/Cryptographer',
    demo: 'https://cryptographer-seven.vercel.app/'
  }
};

function openProject(id) {
  const p = projectData[id];
  if (!p) return;
  document.getElementById('projModalImg').src = p.img;
  document.getElementById('projModalImg').alt = p.title;
  document.getElementById('projModalTitle').textContent = p.title;
  document.getElementById('projModalDesc').textContent = (currentLang === 'en' && p.descEn) ? p.descEn : p.desc;
  document.getElementById('projModalStack').innerHTML = p.stack.map(t => `<span>${t}</span>`).join('');
  document.getElementById('projBtnGithub').href = p.github;
  document.getElementById('projBtnDemo').href = p.demo;
  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById('projectModal').classList.remove('open');
  document.body.style.overflow = '';
}

// Cert modal
function openCert(src) {
  document.getElementById('certModalImg').src = src;
  document.getElementById('certModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCert() {
  document.getElementById('certModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCert();
    document.getElementById('projectModal').classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Certs toggle
const certsToggle = document.getElementById('certsToggle');
const extraCerts = document.querySelectorAll('.cert-card.extra');
let certsOpen = false;
const seeMoreLabel = () => (currentLang === 'en' ? 'See more' : 'Ver mais');
const seeLessLabel = () => (currentLang === 'en' ? 'See less' : 'Ver menos');

certsToggle.addEventListener('click', () => {
  certsOpen = !certsOpen;
  extraCerts.forEach(card => card.classList.toggle('visible', certsOpen));
  certsToggle.classList.toggle('open', certsOpen);
  certsToggle.innerHTML = (certsOpen ? seeLessLabel() : seeMoreLabel()) + ' <span class="toggle-arrow">↓</span>';
});

// Projects toggle
const projectsToggle = document.getElementById('projectsToggle');
const extraProjects = document.querySelectorAll('.project-card.extra');
let projectsOpen = false;

if (projectsToggle) {
  projectsToggle.addEventListener('click', () => {
    projectsOpen = !projectsOpen;
    extraProjects.forEach(card => card.classList.toggle('visible', projectsOpen));
    projectsToggle.classList.toggle('open', projectsOpen);
    projectsToggle.innerHTML = (projectsOpen ? seeLessLabel() : seeMoreLabel()) + ' <span class="toggle-arrow">↓</span>';
  });
}

// esses botões só re-renderizam o próprio texto no clique — sem isso, trocar
// de idioma pelo botão de bandeira deixa o texto deles preso no idioma antigo
function refreshToggleLabels() {
  if (certsToggle) certsToggle.innerHTML = (certsOpen ? seeLessLabel() : seeMoreLabel()) + ' <span class="toggle-arrow">↓</span>';
  if (projectsToggle) projectsToggle.innerHTML = (projectsOpen ? seeLessLabel() : seeMoreLabel()) + ' <span class="toggle-arrow">↓</span>';
}

// Smooth active nav link highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${section.id}`) {
          link.style.color = 'var(--accent)';
        }
      });
    }
  });
});

// Projects horizontal rail — pinned na tela; o scroll da página vira scroll
// dos cards até acabar, só então libera o scroll vertical normal de novo.
(function () {
  const pinWrap = document.getElementById('projPinWrap');
  const rail = document.getElementById('projRail');
  const track = document.getElementById('projTrack');
  if (!pinWrap || !rail || !track) return;

  const isDesktop = () => window.matchMedia('(min-width: 861px)').matches;
  let maxScroll = 0;
  let ticking = false;

  function measure() {
    maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (isDesktop()) {
      // altura extra = distância horizontal a percorrer, é isso que faz o
      // sticky "segurar" a seção enquanto os cards passam
      pinWrap.style.height = (rail.offsetHeight + maxScroll) + 'px';
    } else {
      pinWrap.style.height = 'auto';
    }
  }

  function update() {
    ticking = false;
    if (!isDesktop() || maxScroll <= 0) return;
    const rect = pinWrap.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -rect.top / maxScroll));
    track.scrollLeft = progress * maxScroll;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); update(); });

  // imagens/vídeos ainda carregando mudam a altura da trilha
  window.addEventListener('load', () => { measure(); update(); });

  measure();
  update();
})();

// Portrait particle dissolve — live video rendered as green particles that scatter under the cursor
(function () {
  const wrap = document.getElementById('portraitFx');
  const canvas = document.getElementById('portraitCanvas');
  const video = document.getElementById('portraitSrc');
  if (!wrap || !canvas || !video) return;

  const ctx = canvas.getContext('2d');
  const GAP = 2;         // espaçamento da grade de partículas
  const GAMMA = 0.42;     // levanta as sombras — o vídeo é muito escuro
  const FLOOR = 0.20;     // abaixo disso é fundo: some de vez
  const GAIN = 1.5;       // contraste do que sobra
  const INV = 1 / (1 - FLOOR);

  let particles = [];
  let cols = 0, rows = 0;
  let dpr = 1, W = 0, H = 0;
  let off = null, octx = null;
  let running = false;
  const mouse = { x: -9999, y: -9999, active: false };

  // Camada de codigo: um editor digitando sozinho, feito das MESMAS particulas do retrato
  // (mesma grade, mesma fisica do mouse) e escondido atras do corpo.
  const CODE = [
    "const queue = new Queue('invoices')",
    'queue.process(async (job) => {',
    '  const data = schema.parse(job.data)',
    '  await db.invoice.create({ data })',
    "  logger.info('invoice saved', job.id)",
    '})',
    '',
    "app.post('/api/orders', auth, async (req, res) => {",
    '  try {',
    '    const order = await createOrder(req.body)',
    '    res.status(201).json(order)',
    '  } catch (err) {',
    '    logger.error(err)',
    "    res.status(500).json({ error: 'retry' })",
    '  }',
    '})'
  ];
  let LH = 16;
  let line = 0, ch = 0, acc = 0, buf = [''], bufStart = 0;
  let cursorOn = true, lastT = 0, clock = 0, prefilled = false;
  const glyphs = new Map(); // "linha:coluna" -> deslocamento da letra (mesma fisica do corpo)
  // silhueta do corpo (inclui a camisa preta, que tem brilho baixo mas acima do fundo puro)
  const MC = 4;                  // celulas da silhueta = 4x4 celulas da grade de particulas
  const SIL = 0.012;             // luminancia minima pra contar como corpo
  let mcols = 0, mrows = 0, mask = null, mtmp = null, mdist = null;

  function build() {
    const rect = wrap.getBoundingClientRect();
    if (!rect.width) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.floor(rect.width);
    H = Math.floor(rect.height);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    octx = off.getContext('2d', { willReadFrequently: true });

    cols = Math.ceil(W / GAP);
    rows = Math.ceil(H / GAP);
    particles = new Array(cols * rows);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * GAP, y = r * GAP;
        particles[r * cols + c] = { x, y, ox: x, oy: y, vx: 0, vy: 0, l: 0 };
      }
    }
    LH = Math.round(16 * W / 420);
    mcols = Math.ceil(cols / MC);
    mrows = Math.ceil(rows / MC);
    mask = new Uint8Array(mcols * mrows);
    mtmp = new Uint8Array(mcols * mrows);
    mdist = new Uint8Array(mcols * mrows);
  }

  // dilata (any) ou erode (all) a mascara com raio rad; fora da grade conta como "cheio" so na erosao
  function morph(src, dst, rad, dilate) {
    for (let r = 0; r < mrows; r++) {
      for (let c = 0; c < mcols; c++) {
        let v = dilate ? 0 : 1;
        for (let dr = -rad; dr <= rad && (dilate ? !v : v); dr++) {
          const rr = r + dr;
          for (let dc = -rad; dc <= rad; dc++) {
            const cc = c + dc;
            const inside = rr >= 0 && rr < mrows && cc >= 0 && cc < mcols;
            const m = inside ? src[rr * mcols + cc] : (dilate ? 0 : 1);
            if (dilate ? m : !m) { v = dilate ? 1 : 0; break; }
          }
        }
        dst[r * mcols + c] = v;
      }
    }
  }

  function stepTyping(dt) {
    const max = Math.floor((H * 0.78) / LH);
    if (motion.isReduced()) {
      if (!prefilled) { buf = CODE.slice(0, max); bufStart = 0; prefilled = true; glyphs.clear(); }
      return;
    }
    prefilled = false;
    acc += dt * 26;
    while (acc >= 1) {
      acc -= 1;
      const full = CODE[line];
      if (ch < full.length) { ch++; buf[buf.length - 1] = full.slice(0, ch); }
      else {
        line = (line + 1) % CODE.length; ch = 0; buf.push('');
        if (buf.length > max) {
          for (let c = 0; c < 80; c++) glyphs.delete(bufStart + ':' + c);
          buf.shift(); bufStart++;
        }
        if (line === 0) acc = -14;
      }
    }
    cursorOn = Math.floor(clock * 2) % 2 === 0;
  }

  // 1 fora do corpo, 0 dentro da silhueta: o codigo some so atras dele, sem apagar aos poucos
  function fadeAt(x, y) {
    if (!mdist) return 1;
    const c = Math.min(mcols - 1, Math.max(0, (x / (GAP * MC)) | 0));
    const r = Math.min(mrows - 1, Math.max(0, (y / (GAP * MC)) | 0));
    return mdist[r * mcols + c] > 0 ? 1 : 0;
  }

  function drawCode() {
    ctx.font = Math.round(12 * W / 420) + 'px "Fira Code", monospace';
    const cw = ctx.measureText('M').width;
    const x0 = W * 0.11, y0 = H * 0.14;
    for (let i = 0; i < buf.length; i++) {
      const ln = buf[i];
      const abs = bufStart + i;
      const cur = i === buf.length - 1;
      const oy = y0 + i * LH;
      for (let c = 0; c < ln.length; c++) {
        const chr = ln[c];
        if (chr === ' ') continue;
        const key = abs + ':' + c;
        let g = glyphs.get(key);
        if (!g) { g = { x: 0, y: 0, vx: 0, vy: 0 }; glyphs.set(key, g); }
        const ox = x0 + c * cw;
        if (mouse.active) {
          const dx = ox + g.x - mouse.x;
          const dy = oy - 4 + g.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 9000 && d2 > 0.01) {
            const f = (9000 - d2) / 9000;
            const d = Math.sqrt(d2);
            g.vx += (dx / d) * f * 2.6;
            g.vy += (dy / d) * f * 2.6;
          }
        }
        g.vx += -g.x * 0.05;
        g.vy += -g.y * 0.05;
        g.vx *= 0.85;
        g.vy *= 0.85;
        g.x += g.vx;
        g.y += g.vy;
        const a = (cur ? 0.5 : 0.32) * fadeAt(ox + cw / 2, oy - 4);
        if (a < 0.02) continue;
        ctx.fillStyle = 'rgba(74, 240, 132, ' + a.toFixed(2) + ')';
        ctx.fillText(chr, ox + g.x, oy + g.y);
      }
    }
    if (cursorOn && !motion.isReduced()) {
      const last = buf.length - 1;
      const cx = x0 + buf[last].length * cw + 1;
      const cy = y0 + last * LH - 10;
      const a = 0.5 * fadeAt(cx, cy);
      ctx.fillStyle = 'rgba(74, 240, 132, ' + a.toFixed(2) + ')';
      ctx.fillRect(cx, cy, 6, 12);
    }
  }

  function sampleFrame() {
    if (video.readyState < 2) return;
    const vw = video.videoWidth, vh = video.videoHeight;
    if (!vw || !vh) return;
    const scale = Math.max(W / vw, H / vh);
    const dw = vw * scale, dh = vh * scale;
    octx.drawImage(video, (W - dw) / 2, (H - dh) / 2, dw, dh);

    const data = octx.getImageData(0, 0, W, H).data;
    mask.fill(0);
    for (let r = 0; r < rows; r++) {
      const sy = Math.min(H - 1, r * GAP);
      for (let c = 0; c < cols; c++) {
        const sx = Math.min(W - 1, c * GAP);
        const i = (sy * W + sx) * 4;
        const lum = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114) / 255;
        // levanta sombras, corta o fundo e reespalha o resto em 0..1
        const g = Math.pow(lum, GAMMA);
        particles[r * cols + c].l = g <= FLOOR ? 0 : Math.min(1, (g - FLOOR) * INV * GAIN);
        if (lum > SIL) mask[(r / MC | 0) * mcols + (c / MC | 0)] = 1;
      }
    }
    // fecha buracos (roupa escura): dilata 2 e erode 1
    morph(mask, mtmp, 2, true);
    morph(mtmp, mask, 1, false);
    distField();
  }

  // distancia (em celulas) de cada ponto ate o corpo: 0 dentro da silhueta
  function distField() {
    const n = mcols * mrows;
    for (let i = 0; i < n; i++) mdist[i] = mask[i] ? 0 : 255;
    for (let r = 0; r < mrows; r++) {
      for (let c = 0; c < mcols; c++) {
        const i = r * mcols + c;
        let d = mdist[i];
        if (c > 0) d = Math.min(d, mdist[i - 1] + 1);
        if (r > 0) {
          d = Math.min(d, mdist[i - mcols] + 1);
          if (c > 0) d = Math.min(d, mdist[i - mcols - 1] + 1);
          if (c < mcols - 1) d = Math.min(d, mdist[i - mcols + 1] + 1);
        }
        mdist[i] = Math.min(255, d);
      }
    }
    for (let r = mrows - 1; r >= 0; r--) {
      for (let c = mcols - 1; c >= 0; c--) {
        const i = r * mcols + c;
        let d = mdist[i];
        if (c < mcols - 1) d = Math.min(d, mdist[i + 1] + 1);
        if (r < mrows - 1) {
          d = Math.min(d, mdist[i + mcols] + 1);
          if (c < mcols - 1) d = Math.min(d, mdist[i + mcols + 1] + 1);
          if (c > 0) d = Math.min(d, mdist[i + mcols - 1] + 1);
        }
        mdist[i] = Math.min(255, d);
      }
    }
  }

  function draw() {
    requestAnimationFrame(draw);
    if (!running || !W) return;
    sampleFrame();

    ctx.clearRect(0, 0, W, H);

    const now = performance.now();
    const dt = Math.min(0.25, (now - lastT) / 1000);
    lastT = now;
    clock += dt;
    stepTyping(dt);
    drawCode();

    for (let k = 0; k < particles.length; k++) {
      const p = particles[k];
      if (p.l <= 0) continue;

      if (mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 9000 && d2 > 0.01) {
          const f = (9000 - d2) / 9000;
          const d = Math.sqrt(d2);
          p.vx += (dx / d) * f * 2.6;
          p.vy += (dy / d) * f * 2.6;
        }
      }
      p.vx += (p.ox - p.x) * 0.05;
      p.vy += (p.oy - p.y) * 0.05;
      p.vx *= 0.85;
      p.vy *= 0.85;
      p.x += p.vx;
      p.y += p.vy;

      // opacidade proporcional ao brilho, SEM piso — senão o fundo vira um bloco verde
      ctx.fillStyle = 'rgba(74, 240, 132, ' + p.l.toFixed(2) + ')';
      ctx.fillRect(p.x, p.y, 1.8, 1.8);
    }
  }

  wrap.addEventListener('pointermove', (e) => {
    const r = wrap.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    mouse.active = true;
  });
  wrap.addEventListener('pointerleave', () => { mouse.active = false; });
  window.addEventListener('resize', build);

  // pausa o vídeo quando a seção sai da tela — economiza CPU
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      running = e.isIntersecting;
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }
  }, { threshold: 0.01 });

  function start() {
    build();
    io.observe(wrap);
    video.play().catch(() => {});
    requestAnimationFrame(draw);
  }

  if (video.readyState >= 2) start();
  else video.addEventListener('loadeddata', start, { once: true });
})();

// Stats "sobre mim" contam de 0 até o valor final quando a seção aparece
(function () {
  const wrap = document.getElementById('aboutStats');
  if (!wrap) return;
  const nums = wrap.querySelectorAll('.stat-num');
  const DURATION = 1400;
  let done = false;

  function animate() {
    if (done) return;
    done = true;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      nums.forEach(el => {
        const target = parseInt(el.dataset.countTo, 10);
        const suffix = el.dataset.suffix || '';
        el.textContent = Math.round(target * eased) + suffix;
      });
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const io = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)) animate();
  }, { threshold: 0.4 });
  io.observe(wrap);
})();

// Agent cursors building the experience and education sections
;(() => {
  if (motion.isReduced() || !('IntersectionObserver' in window)) return

  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
  const AGENTS = [
    { name: 'agent: layout', color: '#3ecf6e' },
    { name: 'agent: copy', color: '#00d4aa' },
    { name: 'agent: style', color: '#f5c542' }
  ]
  const ARROW = '<svg viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="currentColor" stroke="#0d0d0f" stroke-width="1.4" stroke-linejoin="round"/></svg>'
  const ITEM_TARGETS = '.timeline-marker, .timeline-card, .timeline-logo, .timeline-company, .timeline-period, .timeline-duration, .timeline-location, .timeline-eyebrow, .timeline-role, .timeline-bullets li, .timeline-tags, .timeline-reference'

  const setup = section => {
    const header = [...section.querySelectorAll('.section-label, .section-title')]
    const items = [...section.querySelectorAll('.timeline-item')]
    if (!header.length || !items.length) return

    const groups = [{ anchor: header[0], targets: header }, ...items.map(item => ({ anchor: item, targets: [...item.querySelectorAll(ITEM_TARGETS)] }))]
    groups.forEach(g => {
      g.targets.forEach(el => el.classList.add(el.classList.contains('timeline-card') ? 'ag-frame' : 'ag'))
      g.visible = new Promise(res => { g.show = res })
    })

    section.classList.add('agents-ready')

    const layer = document.createElement('div')
    layer.className = 'agents-layer'
    layer.setAttribute('aria-hidden', 'true')
    const cursors = AGENTS.map(a => {
      const cursor = document.createElement('div')
      cursor.className = 'ag-cursor'
      cursor.style.setProperty('--c', a.color)
      cursor.innerHTML = `${ARROW}<span class="ag-label">${a.name}</span>`
      const box = document.createElement('div')
      box.className = 'ag-box'
      box.style.setProperty('--c', a.color)
      layer.append(box, cursor)
      return { cursor, box, x: 0, y: 0 }
    })
    const en = document.documentElement.lang === 'en'
    const status = document.createElement('div')
    status.className = 'ag-status'
    status.innerHTML = `<i></i><span>${en ? 'agents building' : 'agentes em produção'}</span>`
    layer.append(status)
    section.append(layer)

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return
        const g = groups.find(x => x.anchor === e.target)
        g.show()
        io.unobserve(e.target)
      })
    }, { threshold: 0.1 })
    groups.forEach(g => io.observe(g.anchor))

    const rel = el => {
      const s = section.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      return { left: r.left - s.left, top: r.top - s.top, width: r.width, height: r.height, sw: s.width }
    }

    const fly = (c, x, y, ms) => {
      c.cursor.style.transitionDuration = `${ms}ms, 0.35s`
      c.cursor.style.transform = `translate(${x}px, ${y}px)`
      c.x = x
      c.y = y
      return sleep(ms)
    }

    const moveTo = async (c, el) => {
      const r = rel(el)
      const x = r.left + Math.min(r.width * 0.4, 160)
      const y = r.top + Math.min(r.height * 0.5, 40)
      Object.assign(c.box.style, { left: `${r.left - 4}px`, top: `${r.top - 4}px`, width: `${r.width + 8}px`, height: `${r.height + 8}px` })
      const dist = Math.hypot(x - c.x, y - c.y)
      await fly(c, x, y, clamp(120 + dist * 0.34, 150, 360))
      c.box.classList.add('on')
    }

    const work = async (c, queue, delay) => {
      await sleep(delay)
      while (queue.length) {
        const el = queue.shift()
        await moveTo(c, el)
        await sleep(30 + Math.random() * 45)
        el.classList.add('built')
        await sleep(60)
        c.box.classList.remove('on')
      }
    }

    const run = async () => {
      let started = false
      for (const g of groups) {
        await g.visible
        if (!started) {
          started = true
          status.classList.add('on')
          const first = rel(g.targets[0])
          cursors.forEach((c, i) => {
            c.x = i % 2 ? first.sw + 40 : -40
            c.y = first.top + 40 + i * 30
            c.cursor.style.transitionDuration = '0ms, 0.35s'
            c.cursor.style.transform = `translate(${c.x}px, ${c.y}px)`
            c.cursor.classList.add('on')
          })
          await sleep(60)
        }
        const queue = [...g.targets]
        await Promise.all(cursors.map((c, i) => work(c, queue, i * 70)))
      }
      const sw = section.getBoundingClientRect().width
      await Promise.all(cursors.map((c, i) => {
        c.cursor.classList.remove('on')
        return fly(c, i % 2 ? -60 : sw + 60, c.y - 80, 900)
      }))
      status.classList.add('done')
      status.querySelector('span').textContent = en ? 'build complete' : 'build concluído'
      await sleep(2200)
      status.classList.remove('on')
      await sleep(500)
      layer.remove()
    }
    run()
  }

  ;['experiencia', 'formacao'].forEach(id => {
    const section = document.getElementById(id)
    if (section) setup(section)
  })
})()

// Intro
;(() => {
  const intro = document.getElementById('intro')
  if (!intro) return
  const done = () => intro.remove()
  if (motion.isReduced()) return done()

  const run = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const W = Math.round(innerWidth * dpr)
    const H = Math.round(innerHeight * dpr)
    const cv = document.createElement('canvas')
    cv.width = W
    cv.height = H
    const ctx = cv.getContext('2d')
    if (!ctx) return done()
    const css = getComputedStyle(document.documentElement)
        const dark = css.getPropertyValue('--bg').trim() || '#0d0d0f'
    const devColor = css.getPropertyValue('--accent-hover').trim() || '#34b25f'

    const fs = Math.max(32, Math.min(88, innerWidth * 0.1)) * dpr
    const cx = W / 2
    const cy = H / 2
    const iconFont = `${fs * 0.82}px "Fira Code", monospace`
    const textFont = `800 ${fs}px Preahvihear, sans-serif`
    ctx.font = iconFont
    const iconW = ctx.measureText('</>').width
    ctx.font = textFont
    const pedroW = ctx.measureText('PEDRO').width
    const devW = ctx.measureText('.DEV').width
    const gap = fs * 0.35
    const total = iconW + gap + pedroW + devW
    const x0 = cx - total / 2

    // glifos: [texto, fonte, cor, x]
    const glyphs = []
    ;[...'</>'].forEach((ch, i) => {
      ctx.font = iconFont
      glyphs.push([ch, iconFont, dark, x0 + ctx.measureText('</>'.slice(0, i)).width])
    })
    const tx = x0 + iconW + gap
    ctx.font = textFont
    ;[...'PEDRO.DEV'].forEach((ch, i) => {
      const s = 'PEDRO.DEV'
      glyphs.push([ch, textFont, i < 5 ? dark : devColor, tx + ctx.measureText(s.slice(0, i)).width])
    })

    const drawLogo = (c, t) => {
      c.textBaseline = 'middle'
      glyphs.forEach(([ch, font, color, x], i) => {
        const p = Math.min(Math.max((t - i * 0.03) / 0.22, 0), 1)
        const e = 1 - Math.pow(1 - p, 3)
        c.globalAlpha = e
        c.font = font
        c.fillStyle = color
        c.fillText(ch, x, cy + (1 - e) * fs * 0.7)
      })
      c.globalAlpha = 1
    }

    const paintSheet = (c) => {
      c.fillStyle = '#f4f1ea'
      c.fillRect(0, 0, W, H)
      const g = c.createLinearGradient(0, 0, 0, H)
      g.addColorStop(0, 'rgba(255,255,255,0.35)')
      g.addColorStop(1, 'rgba(0,0,0,0.02)')
      c.fillStyle = g
      c.fillRect(0, 0, W, H)
    }

    const snap = document.createElement('canvas')
    snap.width = W
    snap.height = H
    const sc = snap.getContext('2d')
    paintSheet(sc)
    drawLogo(sc, 9)

    const cw = Math.ceil(3 * dpr)
    const n = Math.ceil(W / cw)
    const k1 = Array.from({ length: Math.ceil(W / (40 * dpr)) + 2 }, Math.random)
    const k2 = Array.from({ length: Math.ceil(W / (13 * dpr)) + 2 }, Math.random)
    const smooth = (arr, pos) => {
      const i = Math.floor(pos)
      const f = (1 - Math.cos((pos - i) * Math.PI)) / 2
      return arr[i] * (1 - f) + arr[i + 1] * f
    }
    const lx0 = x0 - fs * 0.15
    const lx1 = x0 + total + fs * 0.15
    const delay = new Float32Array(n)
    const inLogo = new Uint8Array(n)
    for (let i = 0; i < n; i++) {
      const x = i * cw
      const noise = Math.pow(smooth(k1, x / (40 * dpr)) * 0.65 + smooth(k2, x / (13 * dpr)) * 0.35, 1.4)
      inLogo[i] = x + cw >= lx0 && x <= lx1 ? 1 : 0
      delay[i] = noise * 0.4
    }

    const T_IN = 0.45
    const T_MELT = 0.55
    const DUR = 0.5
    const END = T_MELT + 0.4 + DUR

    cv.style.opacity = '1'
    intro.appendChild(cv)
    intro.classList.add('live')

    const t0 = performance.now()
    const frame = (now) => {
      const t = (now - t0) / 1000
      ctx.clearRect(0, 0, W, H)
      if (t < T_MELT) {
        paintSheet(ctx)
        drawLogo(ctx, t)
        return requestAnimationFrame(frame)
      }
      if (t >= END) return done()
      const m = t - T_MELT
      const edge = []
      for (let i = 0; i < n; i++) {
        const p = Math.min(Math.max((m - delay[i]) / DUR, 0), 1)
        const y = H * 1.2 * p * p
        const x = i * cw
        if (y >= H) {
          edge.push(null)
          continue
        }
        const dh = inLogo[i] ? H * (1 + 2.8 * p) : H * (1 + 0.5 * p)
        ctx.drawImage(snap, x, 0, cw, H, x, y, cw, dh)
        edge.push(y > 1 ? [x + cw / 2, y] : null)
      }
      const trace = (dy) => {
        ctx.beginPath()
        let open = false
        edge.forEach((pt) => {
          if (!pt) return void (open = false)
          if (open) ctx.lineTo(pt[0], pt[1] + dy)
          else ctx.moveTo(pt[0], pt[1] + dy)
          open = true
        })
        ctx.stroke()
      }
      ctx.save()
      ctx.shadowColor = 'rgba(0,0,0,0.55)'
      ctx.shadowBlur = 26 * dpr
      ctx.shadowOffsetY = -6 * dpr
      ctx.strokeStyle = 'rgba(0,0,0,0.35)'
      ctx.lineWidth = 8 * dpr
      trace(0)
      ctx.shadowBlur = 0
      ctx.shadowOffsetY = 0
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'
      ctx.lineWidth = 2 * dpr
      trace(5 * dpr)
      ctx.restore()
      requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  }

  const fonts = Promise.all([
    document.fonts.load('800 64px Preahvihear'),
    document.fonts.load('64px "Fira Code"'),
  ])
  Promise.race([fonts, new Promise((r) => setTimeout(r, 700))]).then(run, run)
})()
