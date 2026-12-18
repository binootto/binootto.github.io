import React from 'react';
import type { Language, LocaleContent, ViewId } from '../types/resume';

export const SPEED_STEPS = [0.3, 0.6, 1.0, 1.5, 2.0, 3.0, 4.5, 6.0, 8.0, 10.0, 12.5, 15.0, 17.5, 20.0, 22.5, 25.0];

export const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'experience',
  'stack',
  'education',
  'architectures',
  'utilitytools',
  'utility-tools',
  'woodworking3d',
  'marcenaria3d',
  'docs',
  'packettracer',
  'gamedev',
  'game-dev',
  'topography',
  'topo3d',
  'contact',
  'goto home',
  'goto experience',
  'goto stack',
  'goto architectures',
  'goto utilitytools',
  'goto woodworking3d',
  'goto docs',
  'goto packettracer',
  'goto gamedev',
  'goto topography',
  'goto contact',
  'clear',
  'exit',
  'sudo hire-me',
  'coffee',
  'matrix',
  'python',
  'sudo rm -rf /',
  'destroy',
];

export const SECTION_ALIASES: Record<string, ViewId> = {
  home: 'home',
  inicio: 'home',
  início: 'home',
  experience: 'experience',
  experiencia: 'experience',
  experiência: 'experience',
  stack: 'stack',
  education: 'stack',
  educacao: 'stack',
  educação: 'stack',
  formacao: 'stack',
  formação: 'stack',
  architectures: 'architectures',
  arquiteturas: 'architectures',
  infra: 'architectures',
  infrastructures: 'architectures',
  automations: 'architectures',
  microprojects: 'microprojects',
  'micro-projects': 'microprojects',
  microprojetos: 'microprojects',
  'micro-projetos': 'microprojects',
  projects: 'microprojects',
  utilitytools: 'microprojects',
  'utility-tools': 'microprojects',
  'utility tools': 'microprojects',
  ferramentas: 'microprojects',
  gamedev: 'playground',
  'game-dev': 'playground',
  'game dev': 'playground',
  topography: 'topo3d',
  docs: 'techdocs',
  techdocs: 'techdocs',
  'tech-docs': 'techdocs',
  documentos: 'techdocs',
  'documentos-tecnicos': 'techdocs',
  packettracer: 'packettracer',
  'packet-tracer': 'packettracer',
  topologies: 'packettracer',
  topologias: 'packettracer',
  playground: 'playground',
  jogos: 'playground',
  topo3d: 'topo3d',
  topografia: 'topo3d',
  'modelos-3d': 'topo3d',
  contact: 'contact',
  contato: 'contact',
};

export const CONTENT: Record<Language, LocaleContent> = {
  en: {
    resumePill: 'Interactive Resume',
    navHome: 'Home',
    navExperience: 'Experience',
    navStack: 'Stack & Education',
    navArchitectures: 'Architectures | Infrastructures | Automations',
    navPlayground: 'GAME DEV',
    navContact: 'Contact',
    heroLocation: 'Luiz Matheus Binotto • Ponta Grossa, PR, Brazil',
    heroLine1: 'You are now,',
    heroLine2: 'curious.',
    heroLine3: 'feel free to continue',
    btnExploreText: 'Explore Experience',
    btnStackText: 'Stack & Education',
    btnCliText: 'Terminal',
    expTag: '01 // Career Timeline',
    experienceHeading: 'Professional Experience',
    expSubtitle:
      'Complete trajectory spanning connected cloud healthcare ecosystems (Medcloud), B2B financial & insurance brokerage platforms (Quiver / Dimensa TOTVS), As-Is/To-Be business process analysis, full-stack web development, and industrial IT operations.',
    stackTag: '02 // Capabilities & Credentials',
    stackHeading: 'Stack & Education',
    stackSubtitle:
      'Multidisciplinary academic background in Software Development, Management Processes, and Computer Networks paired with data, governance, and full-stack capabilities.',
    microTag: '02b // Applied Engineering, Tools & Case Studies',
    microHeading: 'Vibe Coding',
    microSubtitle:
      'Focused tools, Desktop Apps, interactive 3D/2D viewers, and lightweight browser apps built for rapid iteration and clear utility.',
    woodwork3dTag: '02b-2 // Interactive 3D Joinery & Industrial Furniture',
    woodwork3dHeading: '3D Woodworking',
    woodwork3dSubtitle: 'Interactive 3D joinery and custom furniture models combining hardwoods, galvanized steelon, and workshop dimensions.',
    woodwork3dItems: [
      {
        title: 'Industrial Workstation (Standing Desk 3D)',
        badge: '2.30m × 0.60m × 1.03m // 3D WEB',
        summary: 'Robust standing desk / side-workstation combining solid Garapeira Amarela (yellow hardwood) and Cedrilho Vermelho (reddish hardwood) timber (4.2 cm top), 30x30 mm galvanized steelon tubing with 6 legs and 12.5 cm base clearance, and automotive matte-black + satin industrial red finishes.',
        specs: [
          { label: 'Dimensions', value: '2.30 m × 0.60 m × 1.03 m' },
          { label: 'Clearance & Feet', value: '12.5 cm • 6 feet (4 corners + 2 center)' },
          { label: 'Solid Top', value: '4.2 cm perimeter overhang' },
          { label: 'Steel Frame', value: '30×30 mm galvanized steelon + sheet metal' },
        ],
        modules: [
          'Upper tier: 3 wide drawers aligned under the top with matte-black tubular steelon pulls.',
          'Lower left: double expanded-metal diamond-mesh showcase doors with top latch, inner vertical pulls, and wood shelf.',
          'Lower center: 2 vertically stacked drawers with matching timber fronts and black tubular pulls.',
          'Lower right: double corrugated shipping-container doors in satin red automotive paint with 4 external hinges, 2 vertical locking rods, and galvanized latch.',
          'Hybrid sides: upper hardwood band aligned with drawers + recessed matte-black lower sheet metal divided by 2 vertical steelon bars into 3 raised bays.',
        ],
        materials: ['Garapeira Amarela (Yellow Hardwood)', 'Cedrilho Vermelho (Red Hardwood)', 'Galvanized Steelon 30×30', 'Matte Black & Satin Red'],
        siteUrl: 'https://binootto.github.io/standingdesk3d/',
        siteCta: 'Open 3D Site',
        url: 'https://github.com/binootto/standingdesk3d',
        cta: 'View Repository',
        variant: '',
      },
      {
        title: 'Jatobá & Roxinho Bench (Banco Jatobá & Roxinho 3D)',
        badge: '1.32m × 1.00m × 0.82m // 3D WEB',
        summary: 'Low bench / lounge sofa on casters combining high-density Jatobá solid structure (14.5 cm × 4.2 cm sides, 3 stringers, angled backrest frame) with deep purple Roxinho slats (6 seat slats + 4 backrest planks with black washered bolts), 4 matte-black swivel casters with 52 mm orange polyurethane wheels (7.8 cm base clearance, 22.3 cm structural seat height), and optional 1.23 m custom upholstery in Acquablock Karsten Palmares Bege with fendi linen piping and 2 olive-moss lumbar cushions.',
        specs: [
          { label: 'Dimensions', value: '1.32 m × 1.00 m × 0.82 m' },
          { label: 'Clearance & Seat', value: '7.8 cm base • 22.3 cm seat height' },
          { label: 'Casters (4×)', value: '52 mm orange PU + black core' },
          { label: 'Upholstery (Opt.)', value: '1.23 m • 13 cm seat + 11.5 cm back (~10°)' },
        ],
        modules: [
          'Jatobá frame: perimeter base (14.5 cm tall × 4.2 cm thick sides, front/rear rails), 3 internal stringers, angled backrest frame (~10°), and rear support rails.',
          'Roxinho slats & planks: 6 spaced seat slats and 4 wide horizontal backrest planks in natural purple/violet wood with organic tone variation and black washered bolts.',
          'Industrial casters: 4 matte-black steel swivel assemblies bolted at corners with articulated forks and 52 mm orange polyurethane wheels with black cores.',
          'Optional custom upholstery: 1.23 m inner width with 13 cm seat cushion, 11.5 cm angled backrest cushion, Acquablock Karsten Palmares Bege waterproof botanical fabric, fendi linen piping, 3 vertical channel seams, and 2 olive-moss lumbar cushions.',
        ],
        materials: ['Jatobá Hardwood', 'Roxinho (Purpleheart)', '52mm Orange PU Casters', 'Acquablock Karsten Palmares Bege'],
        siteUrl: 'https://binootto.github.io/BancoJatobaRoxinho/',
        siteCta: 'Open 3D Site',
        url: 'https://github.com/binootto/BancoJatobaRoxinho',
        cta: 'View Repository',
        variant: 'green',
      },    ],
    docsTag: '02c // Governance, Runbooks & Operational Templates',
    docsHeading: 'Technical Docs',
    docsSubtitle:
      'Standardized engineering dossiers, diagnostic checklists, and rollout playbooks organized by Infrastructure Analyst, Technical Support Analyst, and Deployment/Integrations Analyst.',
    docsAllTracksLabel: 'All Tracks (8)',
    playgroundTag: '03 // Interactive Experiments & Games',
    playgroundHeading: 'Playground',
    playgroundSubtitle:
      'Browser mini-games, 3D WebGL terrain & arcane labs, and interactive signal analyzers hosted on GitHub Pages.',
    contactTag: '04 // Direct Channels',
    contactHeading: 'Contact & Connect',
    contactSubtitle:
      'Based in Ponta Grossa, PR, Brazil — Dual Citizenship (German / European & Brazilian). Open to opportunities in Systems Analysis, Process Optimization, IT Governance, and Creative Visual Production.',
    pauseLabel: 'Pause',
    playLabel: 'Play',
    focusLabel: 'BG Focus',
    toastPhone: 'Phone copied to clipboard: ',
    toastWhatsapp: 'Opening WhatsApp Web (+55 42 99909-5468)...',
    toastVcf: 'Downloaded Luiz_Matheus_Binotto.vcf',
    toastFocus: 'BG Focus active — drag the unit circle point directly',
    toastAlien: '🛸 Beam activated — opening Contact!',
    toastJupiter: '🪐💥 JUPITER SHATTERED!',
    toastBigBang: '💥 25.0x SINGULARITY REACHED — BIG BANG!',
    experiences: [
{
        title: 'Support Analyst II',
        period: 'Aug 2020 — May 2026',
        company: 'Dimensa / TOTVS • Remote (São Paulo, SP)',
        accent: 'var(--accent-cos)',
        highlight: true,
        periodStyle: {
          color: 'var(--accent-cos)',
          background: 'rgba(0, 255, 136, 0.12)',
          borderColor: 'rgba(0, 255, 136, 0.3)',
        },
        bullets: [
          <>Delivered specialized technical and consultative support for mission-critical B2B financial and insurance platforms across N1/N2 tiers, with deep functional and technical ownership of the <strong>Quiver Plus</strong>, <strong>Quiver MAX</strong>, <strong>Quiver IN</strong>, and <strong>Quiver Virtual</strong> ecosystems.</>,
          <>Diagnosed and stabilized end-to-end brokerage workflows across <strong>Quiver Plus / MAX / IN / Virtual</strong>—covering policy and proposal lifecycles, automated carrier file ingestion (<em>baixa automática</em>), commission reconciliation and splits, claims management, CRM, broker portals, and multi-insurer quoting (<em>Multicálculo</em>) integrations—reducing operational rework.</>,
          <>Led <strong>As-Is / To-Be</strong> process mapping, functional requirements scoping, and bottleneck elimination to align system behavior with brokerage operations.</>,
          <>Authored complex <strong>SQL</strong> queries to isolate production root causes, audit commission and policy rules, generate operational reports, and execute safe data remediation.</>,
          <>Coordinated system rollout milestones and assisted <em>Go-Live</em> transitions, safeguarding post-cutover stability and training system users and key users on daily workflows.</>,
          <>Structured technical playbooks, data dictionaries, and knowledge base articles under <strong>ITSM / ITIL</strong> governance to accelerate ticket resolution and SLA compliance.</>,
        ],
        tags: [
          'Quiver Plus / MAX / IN / Virtual',
          'Insurance Brokerage & Multicálculo',
          'As-Is / To-Be Process Mapping',
          'SQL Production Diagnostics',
          'ERP Go-Live & User Training',
          'ITSM / ITIL Governance',
        ],
      },
{
        title: 'Junior Systems Developer',
        period: 'Jul 2019 — Oct 2019',
        company: 'Minhas Audiências • Ponta Grossa, PR',
        accent: 'var(--accent-sin)',
        highlight: false,
        periodStyle: {},
        bullets: [
          <>Engineered full-stack features and resolved production defects on a legal SaaS web platform using <strong>Node.js</strong> on the back-end and <strong>AngularJS</strong> on the front-end.</>,
          <>Modeled document schemas, optimized queries, and safeguarded data consistency across <strong>MongoDB</strong> (NoSQL) collections.</>,
          <>Built, integrated, and maintained <strong>RESTful APIs</strong>, managing end-to-end delivery and diagnostics across staging and production environments.</>,
        ],
        tags: ['Node.js', 'AngularJS', 'MongoDB', 'REST APIs'],
      },
{
        title: 'Junior Technical Support Analyst',
        period: 'Sep 2018 — Apr 2019',
        company: 'Medcloud • Ponta Grossa, PR',
        accent: 'var(--accent-tan)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-tan)',
          background: 'rgba(255, 0, 127, 0.1)',
          borderColor: 'rgba(255, 0, 127, 0.25)',
        },
        bullets: [
          <>Supported <strong>PACS deployments</strong> and structured/troubleshot <strong>DICOM workflows on local networks (LAN)</strong>, including <em>AE Title</em>, IP/port configuration, communication checks between imaging modalities and PACS nodes, and reducing image transfer bottlenecks.</>,
          <>Delivered frontline cloud SaaS technical support and <strong>N1/N2 incident triage</strong> for healthcare clinics and hospitals operating in high-availability environments.</>,
          <>Investigated network connectivity issues, patient/exam registration inconsistencies, and web integration monitoring to prevent clinical and operational workflow disruptions.</>,
          <>Led onboarding and hands-on training for clinical and administrative system users, improving platform adoption and reducing recurring support tickets.</>,
        ],
        tags: ['PACS Deployment', 'DICOM & LAN Workflows', 'Cloud SaaS & N1/N2 Triage', 'User Training'],
      },
{
        title: 'Junior IT Support',
        period: 'Apr 2018 — Sep 2018',
        company: 'Grupo Marista • Ponta Grossa, PR',
        accent: 'var(--accent-gold)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-gold)',
          background: 'rgba(255, 209, 102, 0.1)',
          borderColor: 'rgba(255, 209, 102, 0.26)',
        },
        bullets: [
          <>Executed preventive and corrective maintenance across IT infrastructure, local and wide area networks (<strong>LAN/WAN</strong>), servers, and switching equipment to ensure institutional uptime.</>,
          <>Administered user accounts, directory permissions, and network access controls in alignment with information security and governance policies.</>,
          <>Delivered N1/N2 workstation, hardware, and enterprise software support across academic and administrative units, standardizing equipment readiness and asset tracking.</>,
          <>Provided cross-functional <strong>operational, logistical, and IT support for large-scale institutional and student events</strong>, coordinating infrastructure readiness, audiovisual/network setup, and on-site execution.</>,
        ],
        tags: ['LAN / WAN Networks', 'Access Management', 'IT Asset Lifecycle', 'Event Operations & IT'],
      },
{
        title: 'IT Support Assistant (Intern)',
        period: 'Feb 2016 — Dec 2017',
        company: 'Continental • Ponta Grossa, PR',
        accent: 'var(--accent-sin)',
        highlight: false,
        periodStyle: {},
        bullets: [
          <>Provided frontline N1/N2 technical support for manufacturing plant operations and corporate offices, covering desktops, notebooks, industrial data collectors, and OS deployment.</>,
          <>Assisted with shop-floor network monitoring, structured cabling, and terminal connectivity under strict global IT governance, security, and audit compliance.</>,
          <>Created and structured <strong>social impact projects for computer donation</strong>, managing hardware refurbishment, secure data sanitization, OS imaging, and asset readiness for local community institutions.</>,
        ],
        tags: ['Industrial & Corporate Support', 'Network & Cabling', 'Global Compliance & Audit', 'Social Tech Inclusion'],
      },
{
        title: 'IT Support Assistant (Intern)',
        period: 'Jan 2015 — Dec 2015',
        company: 'Prefeitura Municipal de Carambeí • Carambeí, PR',
        accent: 'var(--accent-cos)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-cos)',
          background: 'rgba(0, 255, 136, 0.1)',
          borderColor: 'rgba(0, 255, 136, 0.25)',
        },
        bullets: [
          <>Supported integrated public management systems, local network infrastructure (routers, switches, and structured cabling), access permissions, and daily backup routines to protect municipal data continuity.</>,
          <>Delivered frontline N1/N2 hardware, operating system, and office software support for civil servants across administrative departments.</>,
        ],
        tags: ['Public Systems Support', 'Routers & Switches', 'Backup & Access Routines'],
      }
    ],
    stackSection: {
      skillsTitle: 'Technical Stack & Skills',
      skillsBadge: 'Core Competencies',
      skillGroups: [
        {
          label: 'Data, Databases & Business Intelligence',
          chips: ['SQL', 'PostgreSQL', 'NoSQL', 'MongoDB', 'Power BI', 'Advanced Excel'],
        },
        {
          label: 'Business Process Management (BPM), Governance & ERP',
          chips: ['As-Is / To-Be Process Modeling', 'Process Optimization', 'ITSM / ITIL', 'SLA / KPI Management', 'SAP MM'],
        },
        {
          label: 'Infrastructure, Networks & Web Development',
          chips: [
            'Windows & Linux Network Administration',
            'Server Virtualization',
            'Network Security',
            'Internet of Things (IoT)',
            'TCP/IP & Cloud Infrastructure',
            'JavaScript',
            'Python',
            'Node.js',
            'Angular',
            'React',
            'REST APIs',
          ],
        },
      ],
      eduTitle: 'Academic Education',
      eduBadge: 'Degrees',
      degrees: [
        {
          degree: 'B.Tech in Management Processes',
          period: '2022 – Present',
          status: 'In Progress',
          ongoing: true,
          focusLabel: 'Academic Focus:',
          focusText: 'Business Analytical Intelligence, Process Modeling & Optimization, Governance, and Compliance.',
          highlightLabel: 'Highlight:',
          highlightText: 'Practical application of Data Analysis for decision-making and operational performance improvement.',
        },
        {
          degree: 'Postgraduate Specialization in Computer Networks',
          period: '2022 – 2024',
          status: 'Completed',
          ongoing: false,
          focusLabel: 'Academic Focus:',
          focusText: 'Corporate Network Architecture, Network Security, Communication Protocols, and IT Infrastructure Management.',
          highlightLabel: 'Highlight:',
          highlightText: 'Advanced connectivity diagnostics, network fault mitigation, and system availability assurance in high-criticality environments.',
        },
        {
          degree: 'B.Tech in Systems Analysis & Development',
          period: '2015 – 2017',
          status: 'Completed',
          ongoing: false,
          focusLabel: 'Academic Focus:',
          focusText: 'Software Engineering, Web Systems Architecture, Databases (SQL), and Information Security.',
          highlightLabel: 'Highlight:',
          highlightText: 'Troubleshooting complex systems, application integration, and programming logic tailored for cloud and web environments.',
        },
      ],
      addTitle: 'Additional Education',
      addBadge: 'Certifications',
      additional: [
        {
          title: 'English Language Studies',
          meta: 'CCAA • Paraná, Brazil',
          status: 'In Progress',
          ongoing: true,
        },
        {
          title: 'Excellence in Customer Service (7 Hours)',
          meta: '7h • 02/2021 • V2 Consulting',
          status: 'Certified',
          ongoing: false,
        },
        {
          title: 'Socio-Environmental Development Agent (200 Hours)',
          meta: '200h • Federal Institute of Education, Science and Technology of Rio Grande do Sul (IFRS)',
          status: 'Certified',
          ongoing: false,
        },
        {
          title: 'Time Management and Productivity (20 Hours)',
          meta: '20h • Pontifical Catholic University of Paraná (PUCPR)',
          status: 'Certified',
          ongoing: false,
        },
        {
          title: 'H5P: Interactive Content Creation (45 Hours)',
          meta: '45h • Federal University of Paraná (UFPR)',
          status: 'Certified',
          ongoing: false,
        },
        {
          title: 'Hackathon Vida (48 Hours)',
          meta: '48h • State University of Ponta Grossa (UEPG)',
          status: 'Certified',
          ongoing: false,
        },
      ],
    },
    archTag: '03A // Architectures, Infrastructures & Automations',
  archHeading: 'Architectures | Infrastructures | Automations',
  archSubtitle: 'Practical infrastructure architectures, IaC labs, automation workflows, and interactive technical simulations.',
  archProjects: [
      {
        title: 'DICOM Gateway Simulation Architecture',
        badge: 'DICOM / PACS / DOCKER',
        summary: 'Containerized medical imaging gateway simulation in Linux/WSL2 using Docker, Docker Compose, Python (pydicom), DCMTK (storescu/storescp), and Orthanc PACS.',
        stack: ['Docker', 'Python / pydicom', 'DCMTK & Orthanc', 'WSL2'],
        url: 'https://github.com/binootto/DICOM-GATEWAY-SIMULATION-ARCHITECTURE-WSL2',
        cta: 'View Repository',
        siteUrl: 'https://binootto.github.io/DICOM-GATEWAY-SIMULATION-ARCHITECTURE-WSL2/',
        siteCta: 'Open Site',
        variant: '',
      },
      {
        title: 'Agroindustrial Network Segmentation & IaC Lab',
        badge: 'TERRAFORM / ANSIBLE / IAC',
        summary: 'End-to-end lab combining declarative provisioning (Terraform), baseline/hardening (Ansible), Bash validation and smoke tests, and zone segmentation (HQ, Operational Unit, and isolated OT zone with internal = true), including operational handling of OT WAN blocking (ignored=1) and baseline.conf quoting.',
        stack: ['Terraform', 'Ansible', 'Docker', 'Bash / Smoke Test'],
        url: 'https://github.com/binootto/infra-agro-iac',
        cta: 'View Repository',
        siteUrl: 'https://binootto.github.io/infra-agro-iac/',
        siteCta: 'Open Site',
        variant: 'green',
      },
      {
        title: 'Web Scraper Binotto',
        badge: 'PYTHON / FASTAPI / PLAYWRIGHT',
        summary: 'Web scraper and local app (e.g. 127.0.0.1:8000 in WSL2) built with Python (.venv, pip), FastAPI, Uvicorn, Pydantic, async httpx, Playwright (headless Chromium with optional media blocking), BeautifulSoup4 with lxml, CSV (UTF-8 BOM)/XLSX (openpyxl)/raw HTML exports, HTML5, CSS3, JavaScript, Jinja2, and public URL validation.',
        stack: ['Python / FastAPI', 'Playwright & httpx', 'BeautifulSoup4 / lxml', 'CSV / XLSX / Jinja2'],
        url: 'https://github.com/binootto/webscrapperbinotto',
        cta: 'View Repository',
        siteUrl: 'https://binootto.github.io/webscrapperbinotto/',
        siteCta: 'Open Site',
        variant: 'magenta',
      },
  ],
  microProjects: [

      {
        title: 'GLB Asset Inspector',
        badge: 'THREE.JS / GLTF',
        summary: 'Browser 3D viewer for loading, orbiting, and lighting GLTF/GLB models with Three.js and WebGL, hosted on GitHub Pages.',
        stack: ['Three.js', 'WebGL / GLB', 'TypeScript', 'GitHub Pages'],
        url: 'https://github.com/binootto/glbviewer3d',
        cta: 'View Repository',
        siteUrl: 'https://binootto.github.io/glbviewer3d/',
        siteCta: 'Open Demo',
        variant: 'green',
      },
      {
        title: 'Interactive CLI Portfolio',
        badge: 'TERMINAL / SHELL',
        summary: 'macOS-style dark terminal built with React, TypeScript, HTML5, and CSS3, featuring arrow/Tab/Esc shortcuts, section navigation, and a mini Python evaluator.',
        stack: ['React', 'TypeScript', 'HTML5 / CSS3', 'Mini-Python'],
        url: 'https://github.com/binootto/binootto.github.io',
        cta: 'View Repository',
        siteUrl: 'https://binootto.github.io/',
        siteCta: 'Launch App',
        variant: 'magenta',
      },
      {
        title: 'Ibitiraquire 3D Terrain & Trail Lab',
        badge: '3D / STL / WEB',
        summary: 'Interactive 3D viewer of Pico Paraná and Serra do Ibitiraquire STL terrain meshes and trail stages built with React, TypeScript, Three.js, and WebGL on GitHub Pages.',
        stack: ['React & TypeScript', 'Three.js / STL', '3D Terrain', 'GitHub Pages'],
        url: 'https://binootto.github.io/ibitiraquire-3d-viewer/',
        cta: 'Open Demo',
        siteUrl: 'https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl',
        siteCta: 'Download STL',
        variant: '',
      },
      {
        title: 'MacCleanOrganizer',
        badge: 'PYTHON / DESKTOP UI',
        summary: 'Dark macOS Terminal-inspired desktop file organizer built with Python and CustomTkinter that scans root folders, sorts by extension, prevents overwrites, and supports safe undo.',
        stack: ['Python', 'CustomTkinter', 'File System', 'Undo Stack'],
        url: 'https://github.com/binootto/MacCleanOrganizer',
        cta: 'View Repository',
        siteUrl: 'https://binootto.github.io/MacCleanOrganizer/',
        siteCta: 'Open Site',
        variant: 'green',
      },
      {
        title: 'Real-Time Chat App',
        badge: 'NODE.JS / WEBSOCKETS / FRONTEND',
        summary: 'Real-time chat app (commits May 13 to June 1, 2019; chat-app-master.zip, 20 entries, ~133 KB) with backend in src/index.js, src/utils/users.js, and src/utils/messages.js, and static frontend in public/ (index.html, chat.html, css/styles.css, css/styles.min.css, img/chat.png, js/chat.js) covering rooms, user lists, timestamps, geolocation sharing, form/button states, auto-scroll, and a visual index.html study guide.',
        stack: ['Node.js / WebSockets', 'JavaScript (src & public)', 'HTML5 / CSS3', 'GitHub Pages'],
        url: 'https://github.com/Binotto/chat-app',
        cta: 'View Repository',
        siteUrl: 'https://binootto.github.io/chat-app/',
        siteCta: 'Open Site',
        variant: '',
      },
      {
        title: 'Task Manager API',
        badge: 'NODE.JS / EXPRESS / REST API',
        summary: 'Multi-user task manager backend API (first commit Apr 27, 2019; main activity through May 2019; README updates in 2019 and 2021) separating app.js and index.js with db, emails, middleware, models, and routers folders, tests, fixtures, and SendGrid mock; useful for backend CRUD fundamentals and updated with an index.html and README.md architecture context.',
        stack: ['Node.js / Express', 'REST API & Tests', 'db / models / routers', 'GitHub Pages'],
        url: 'https://github.com/Binotto/task-manager-api',
        cta: 'View Repository',
        siteUrl: 'https://binootto.github.io/taskmngapi/',
        siteCta: 'Open Site',
        variant: 'green',
      },
      {
        title: 'Choices App',
        badge: 'REACT / WEBPACK / EXPRESS',
        summary: 'Legacy study decision/indecision app (May 16–31, 2019; 128 commits) with modular React components (Header, Action, Options, Option, AddOption, Footer), react-modal, persistence, SCSS/normalize.css, Babel/Webpack (mini-css-extract-plugin), Node/Express server, Heroku deploy history, ES6+/React study prototypes, and modernization plan.',
        stack: ['React & react-modal', 'SCSS & Webpack / Babel', 'Node.js / Express', 'GitHub Pages'],
        url: 'https://github.com/Binotto/choices-app',
        cta: 'View Repository',
        siteUrl: 'https://binootto.github.io/choicesapp/',
        siteCta: 'Open Site',
        variant: '',
      },
      {
        title: 'Steam Deals Monitor Bot — Interactive HUD',
        badge: 'AUTOMATION / STEAM DEALS / HUD',
        summary: 'Interactive HUD and monitoring interface for tracking Steam game deals, discounts, and alerts with a telemetry-style dashboard.',
        stack: ['Steam Deals', 'Monitoring Bot', 'Interactive HUD', 'GitHub Pages'],
        url: 'https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD',
        cta: 'View Repository',
        siteUrl: 'https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/',
        siteCta: 'Open Site',
        variant: 'magenta',
      },
    ],
    techDocTracks: [
      {
        id: 'infra',
        roleTitle: 'Infrastructure Analyst',
        roleBadge: 'INFRA / NETWORKS / SECURITY',
        roleSummary:
          'Network connectivity diagnostics, operational flow & architecture mapping, and baseline hardening & audit playbooks.',
        docs: [
          {
            title: 'Network & Connectivity Diagnostic Checklist',
            badge: '04 // TI / NETWORKS',
            summary:
              'Practical checklist for validating DNS resolution, routing, firewall ports, packet loss/latency, and network connectivity.',
            deliverables: ['TCP/IP & DNS', 'Firewall & Ports', 'Latency Checks', 'Diagnostic Checklist'],
            url: 'https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade',
            cta: 'Open Repository',
            variant: '',
          },
          {
            title: 'Operational Flow & Architecture Document',
            badge: '05 // TI / ARCHITECTURE',
            summary:
              'Structured overview of component communication, operational flows, dependencies, and failure/contingency points.',
            deliverables: ['Operational Flow', 'System Architecture', 'Dependencies', 'Contingency'],
            url: 'https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional',
            cta: 'Open Repository',
            variant: '',
          },
          {
            title: 'Baseline Hardening & Audit Playbook',
            badge: '06 // TI / HARDENING',
            summary:
              'Verification guide for operational auditing, access hardening, service exposure, backups, and configuration hygiene.',
            deliverables: ['Operational Audit', 'Hardening', 'Backups & Hygiene', 'Security Baseline'],
            url: 'https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico',
            cta: 'Open Repository',
            variant: '',
          },
        ],
      },
      {
        id: 'support',
        roleTitle: 'Support Analyst',
        roleBadge: 'SUSTAINMENT / N2-N3 / ITSM',
        roleSummary:
          'Sustainment pre-analysis, N2/N3 triage & diagnostics, escalation/handover matrix, and known error database (KEDB).',
        docs: [
          {
            title: 'Sustainment Pre-Analysis Document',
            badge: 'SUSTAINMENT / PRE-ANALYSIS',
            summary:
              'Pre-analysis document used in the sustainment department to structure ticket triage, root-cause investigation, impact scope, and resolution handover.',
            deliverables: ['Ticket Triage', 'Root Cause (RCA)', 'Impact Scope', 'N2/N3 Handover'],
            url: 'https://github.com/binootto/DocPreAnalise',
            cta: 'Download Document',
            variant: 'green',
          },
          {
            title: 'N2 / N3 Triage & Diagnostic Playbook',
            badge: '01 // SUPPORT / N2-N3',
            summary:
              'Step-by-step triage and diagnostic workflow for N2/N3 support covering symptom isolation, reproduction, logs/queries, and impact scope.',
            deliverables: ['N2/N3 Triage', 'Root-Cause Isolation', 'Logs & Diagnostics', 'Escalation Criteria'],
            url: 'https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3',
            cta: 'Open Repository',
            variant: '',
          },
          {
            title: 'Escalation Matrix & Handover Guide',
            badge: '02 // SUPPORT / HANDOVER',
            summary:
              'Standardized handover and escalation matrix to transfer incidents across shifts or support tiers without losing diagnostic context.',
            deliverables: ['Escalation Matrix', 'Shift Handover', 'Evidence Log', 'Next Actions'],
            url: 'https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover',
            cta: 'Open Repository',
            variant: '',
          },
          {
            title: 'Known Error Database (KEDB)',
            badge: '03 // SUPPORT / KEDB',
            summary:
              'Structured known-error record template documenting symptoms, root cause, workarounds, permanent fixes, and recurrence prevention.',
            deliverables: ['Known Errors (KEDB)', 'Workarounds', 'Permanent Fix', 'Prevention'],
            url: 'https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB',
            cta: 'Open Repository',
            variant: '',
          },
        ],
      },
      {
        id: 'deployment',
        roleTitle: 'Deployment / Integrations Analyst',
        roleBadge: 'GO-LIVE / INTEGRATIONS / UAT',
        roleSummary:
          'Deployment planning, rollout schedules, integration checkpoints, and Go-Live execution.',
        docs: [
          {
            title: 'Deployment Plan, Schedule & Go-Live',
            badge: '07 // DEPLOYMENT / GO-LIVE',
            summary:
              'Structured deployment plan, phase schedule, integration checkpoints, UAT criteria, and Go-Live cutover guidance.',
            deliverables: ['Deployment Plan', 'Rollout Schedule', 'Integrations', 'Go-Live'],
            url: 'https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive',
            cta: 'Open Repository',
            variant: 'magenta',
          },
        ],
      },
    ],
    packetTracerTag: "05 // Network Topologies (Cisco Packet Tracer)",
    packetTracerHeading: "Cisco Packet Tracer Simulations",
    packetTracerSubtitle: "Resolved network topologies modeled in Cisco Packet Tracer during postgraduate studies in Computer Networks & Cloud Computing — organized across Routers, Switching & Routing (5 labs), Wireless Networks (7 labs), and IoT — Internet of Things (2 labs).",
    packetTracerFilterAll: "All Topologies",
    packetTracerFilterRouting: "Routers, Switching & Routing",
    packetTracerFilterWireless: "Wireless Networks",
    packetTracerFilterIot: "IoT — Internet of Things",
    packetTracerCableIot: "IoT Custom Cable (D0/D1/D2)",
    packetTracerCableWireless: "802.11 Wireless Link",
    packetTracerInspectorTitle: "Selected Node",
    packetTracerInspectorHint: "Click any router, switch, or host in the topology canvas to inspect its IP, VLAN, and connected interfaces.",
    packetTracerCableStraight: "Copper Straight-Through",
    packetTracerCableCrossover: "Copper Crossover",
    packetTracerCableTrunk: "802.1Q Trunk Link",
    packetTracerTopologies: [
      {
            "id": "stp-challenge",
            "discipline": "routing",
            "code": "STP-CHALLENGE",
            "title": "Spanning Tree Protocol (STP) — S3 Root Bridge Election",
            "badge": "STP Convergence • L2 Loop Prevention",
            "summary": "Prevents Layer 2 loops in a three-switch ring (S1, S2, S3) where S2 was initially the Root Bridge. Lowering S3's STP priority to 4096 elects S3 as Root Bridge ('This bridge is the root'), activates link S1–S3 (FWD), and places S1's port toward S2 into Alternate Blocking (Altn BLK / amber LED).",
            "equipment": [
                  "3x Switch L2 2960",
                  "STP Priority 4096",
                  "Root Bridge S3",
                  "Altn BLK Port (S1)"
            ],
            "subnets": [
                  "VLAN 1 (IEEE 802.1D STP)"
            ],
            "zones": [
                  {
                        "label": "STP Converged Ring • Root Bridge: S3 (Priority 4096)",
                        "sublabel": "S1–S3 Forwarding (FWD) • S1–S2 Blocked at S1 (Altn BLK)",
                        "x": 120,
                        "y": 35,
                        "w": 680,
                        "h": 455,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "BID 32769:00E0.F947.5563",
                        "kind": "switch-l2",
                        "x": 260,
                        "y": 125,
                        "vlan": "Non-Root Bridge"
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "BID 32769:0001.42AC.AA64",
                        "kind": "switch-l2",
                        "x": 660,
                        "y": 125,
                        "vlan": "Non-Root Bridge"
                  },
                  {
                        "id": "s3",
                        "label": "S3 (Root)",
                        "sublabel": "ROOT • BID 4096:000A.F3C0.8A77",
                        "kind": "switch-l2",
                        "x": 460,
                        "y": 365,
                        "vlan": "Root Bridge (Priority 4096)"
                  }
            ],
            "links": [
                  {
                        "id": "s1-s2",
                        "from": "s1",
                        "to": "s2",
                        "fromPort": "BLK",
                        "toPort": "FWD",
                        "cable": "blocked",
                        "subnet": "Altn BLK @ S1"
                  },
                  {
                        "id": "s1-s3",
                        "from": "s1",
                        "to": "s3",
                        "fromPort": "Root FWD",
                        "toPort": "Desg FWD",
                        "cable": "straight",
                        "subnet": "Forwarding (FWD)"
                  },
                  {
                        "id": "s2-s3",
                        "from": "s2",
                        "to": "s3",
                        "fromPort": "Root FWD",
                        "toPort": "Desg FWD",
                        "cable": "straight",
                        "subnet": "Forwarding (FWD)"
                  }
            ],
            "cliOutput": "S3> enable\nS3# configure terminal\nS3(config)# spanning-tree vlan 1 priority 4096\nS3(config)# end\nS3# show spanning-tree\nVLAN0001\n  Spanning tree enabled protocol ieee\n  Root ID    Priority    4097\n             Address     000a.f3c0.8a77\n             This bridge is the root\n  Bridge ID  Priority    4097  (priority 4096 sys-id-ext 1)\n             Address     000a.f3c0.8a77",
            "verificationNotes": [
                  "S3: This bridge is the root",
                  "Link S1–S3: Forwarding (FWD)",
                  "Link S1–S2: Blocked on S1 (Amber LED)"
            ]
      },
      {
            "id": "rot-lab-02",
            "discipline": "routing",
            "code": "ROT-LAB-02",
            "title": "Multi-Router Dynamic OSPF & Inter-VLAN L3 Topology",
            "badge": "OSPF Dynamic Routing",
            "summary": "Expands the campus topology with 1941 routers R2 and R3 and replaces static routes with dynamic OSPF between the L3 switch (3560-24PS) and routers (172.16.0.0/16, 10.0.0.0/8, and 192.168.40.0/24). Validates automatic route exchange and end-to-end reachability across VLANs 10, 20, and 30 and remote subnets.",
            "equipment": [
                  "Switch L3 3560-24PS",
                  "3x Router 1941",
                  "9x Desktop PCs",
                  "OSPF"
            ],
            "subnets": [
                  "192.168.10.0/24",
                  "192.168.20.0/24",
                  "192.168.30.0/24",
                  "172.16.0.0/16",
                  "10.0.0.0/8",
                  "192.168.40.0/24"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 • Ports F0/1–F0/8",
                        "sublabel": "SVI 192.168.10.1 • 192.168.10.0/24",
                        "x": 18,
                        "y": 235,
                        "w": 248,
                        "h": 250,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 • Ports F0/9–F0/16",
                        "sublabel": "SVI 192.168.20.1 • 192.168.20.0/24",
                        "x": 278,
                        "y": 275,
                        "w": 248,
                        "h": 225,
                        "accent": "cos"
                  },
                  {
                        "label": "VLAN 30 • Ports F0/17–F0/24",
                        "sublabel": "SVI 192.168.30.1 • 192.168.30.0/24",
                        "x": 538,
                        "y": 235,
                        "w": 248,
                        "h": 250,
                        "accent": "tan"
                  }
            ],
            "nodes": [
                  {
                        "id": "l3",
                        "label": "L3",
                        "ip": "172.16.0.1",
                        "sublabel": "3560-24PS • Routed G0/1",
                        "kind": "switch-l3",
                        "x": 360,
                        "y": 75,
                        "vlan": "SVI 10 / 20 / 30"
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.2 / 10.0.0.1",
                        "sublabel": "1941 • OSPF Area 0",
                        "kind": "router",
                        "x": 610,
                        "y": 75
                  },
                  {
                        "id": "r2",
                        "label": "R2",
                        "ip": "10.0.0.2 / 192.168.40.1",
                        "sublabel": "1941 • OSPF Area 0",
                        "kind": "router",
                        "x": 835,
                        "y": 75
                  },
                  {
                        "id": "r3",
                        "label": "R3",
                        "ip": "192.168.40.2",
                        "sublabel": "1941 • OSPF Area 0",
                        "kind": "router",
                        "x": 845,
                        "y": 295
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.10.10",
                        "kind": "pc",
                        "x": 60,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.10.20",
                        "kind": "pc",
                        "x": 142,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.10.30",
                        "kind": "pc",
                        "x": 224,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.20.10",
                        "kind": "pc",
                        "x": 320,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc5",
                        "label": "PC5",
                        "ip": "192.168.20.20",
                        "kind": "pc",
                        "x": 402,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc6",
                        "label": "PC6",
                        "ip": "192.168.20.30",
                        "kind": "pc",
                        "x": 484,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc7",
                        "label": "PC7",
                        "ip": "192.168.30.10",
                        "kind": "pc",
                        "x": 580,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc8",
                        "label": "PC8",
                        "ip": "192.168.30.20",
                        "kind": "pc",
                        "x": 662,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc9",
                        "label": "PC9",
                        "ip": "192.168.30.30",
                        "kind": "pc",
                        "x": 744,
                        "y": 315,
                        "vlan": "VLAN 30"
                  }
            ],
            "links": [
                  {
                        "id": "l3-r1",
                        "from": "l3",
                        "to": "r1",
                        "fromPort": "G0/1",
                        "toPort": "G0/0",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "r1-r2",
                        "from": "r1",
                        "to": "r2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "crossover",
                        "subnet": "10.0.0.0/8"
                  },
                  {
                        "id": "r2-r3",
                        "from": "r2",
                        "to": "r3",
                        "fromPort": "G0/0",
                        "toPort": "G0/0",
                        "cable": "crossover",
                        "subnet": "192.168.40.0/24"
                  },
                  {
                        "id": "l3-pc1",
                        "from": "l3",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc2",
                        "from": "l3",
                        "to": "pc2",
                        "fromPort": "F0/2",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc3",
                        "from": "l3",
                        "to": "pc3",
                        "fromPort": "F0/3",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc4",
                        "from": "l3",
                        "to": "pc4",
                        "fromPort": "F0/9",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc5",
                        "from": "l3",
                        "to": "pc5",
                        "fromPort": "F0/10",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc6",
                        "from": "l3",
                        "to": "pc6",
                        "fromPort": "F0/11",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc7",
                        "from": "l3",
                        "to": "pc7",
                        "fromPort": "F0/17",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc8",
                        "from": "l3",
                        "to": "pc8",
                        "fromPort": "F0/18",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc9",
                        "from": "l3",
                        "to": "pc9",
                        "fromPort": "F0/19",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "rot-lab-01",
            "discipline": "routing",
            "code": "ROT-LAB-01",
            "title": "Inter-VLAN Switching & Point-to-Point Routed Uplink",
            "badge": "L3 Switching & Routing",
            "summary": "Centralizes inter-VLAN routing (VLANs 10, 20, and 30) on the Cisco 3560-24PS multilayer switch via SVIs (192.168.10.1, 192.168.20.1, and 192.168.30.1) and connects routed port G0/1 (172.16.0.1) to gateway router 1941 (172.16.0.2). Validates internal subnet routing and upstream gateway forwarding.",
            "equipment": [
                  "Switch L3 3560-24PS",
                  "Router 1941",
                  "9x Desktop PCs",
                  "SVI Inter-VLAN"
            ],
            "subnets": [
                  "192.168.10.0/24",
                  "192.168.20.0/24",
                  "192.168.30.0/24",
                  "172.16.0.0/16"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 • Ports F0/1–F0/8",
                        "sublabel": "SVI 192.168.10.1 • 192.168.10.0/24",
                        "x": 25,
                        "y": 235,
                        "w": 275,
                        "h": 250,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 • Ports F0/9–F0/16",
                        "sublabel": "SVI 192.168.20.1 • 192.168.20.0/24",
                        "x": 322,
                        "y": 275,
                        "w": 275,
                        "h": 225,
                        "accent": "cos"
                  },
                  {
                        "label": "VLAN 30 • Ports F0/17–F0/24",
                        "sublabel": "SVI 192.168.30.1 • 192.168.30.0/24",
                        "x": 620,
                        "y": 235,
                        "w": 275,
                        "h": 250,
                        "accent": "tan"
                  }
            ],
            "nodes": [
                  {
                        "id": "l3",
                        "label": "L3",
                        "ip": "172.16.0.1",
                        "sublabel": "3560-24PS • Routed G0/1",
                        "kind": "switch-l3",
                        "x": 455,
                        "y": 75,
                        "vlan": "SVI 10 / 20 / 30"
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.2",
                        "sublabel": "1941 • Gateway Router",
                        "kind": "router",
                        "x": 790,
                        "y": 75
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.10.10",
                        "kind": "pc",
                        "x": 72,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.10.20",
                        "kind": "pc",
                        "x": 162,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.10.30",
                        "kind": "pc",
                        "x": 252,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.20.10",
                        "kind": "pc",
                        "x": 370,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc5",
                        "label": "PC5",
                        "ip": "192.168.20.20",
                        "kind": "pc",
                        "x": 460,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc6",
                        "label": "PC6",
                        "ip": "192.168.20.30",
                        "kind": "pc",
                        "x": 550,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc7",
                        "label": "PC7",
                        "ip": "192.168.30.10",
                        "kind": "pc",
                        "x": 668,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc8",
                        "label": "PC8",
                        "ip": "192.168.30.20",
                        "kind": "pc",
                        "x": 758,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc9",
                        "label": "PC9",
                        "ip": "192.168.30.30",
                        "kind": "pc",
                        "x": 848,
                        "y": 315,
                        "vlan": "VLAN 30"
                  }
            ],
            "links": [
                  {
                        "id": "l3-r1",
                        "from": "l3",
                        "to": "r1",
                        "fromPort": "G0/1",
                        "toPort": "G0/0",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "l3-pc1",
                        "from": "l3",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc2",
                        "from": "l3",
                        "to": "pc2",
                        "fromPort": "F0/2",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc3",
                        "from": "l3",
                        "to": "pc3",
                        "fromPort": "F0/3",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc4",
                        "from": "l3",
                        "to": "pc4",
                        "fromPort": "F0/9",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc5",
                        "from": "l3",
                        "to": "pc5",
                        "fromPort": "F0/10",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc6",
                        "from": "l3",
                        "to": "pc6",
                        "fromPort": "F0/11",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc7",
                        "from": "l3",
                        "to": "pc7",
                        "fromPort": "F0/17",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc8",
                        "from": "l3",
                        "to": "pc8",
                        "fromPort": "F0/18",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc9",
                        "from": "l3",
                        "to": "pc9",
                        "fromPort": "F0/19",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "vlan-l2-lab",
            "discipline": "routing",
            "code": "VLAN-L2-LAB",
            "title": "Dual-Switch Layer 2 VLAN Segmentation & 802.1Q Trunk",
            "badge": "L2 VLAN & Trunking",
            "summary": "Isolates Layer 2 broadcast domains across two Catalyst 2960 switches (S1 and S2), assigning PC1 and PC3 to VLAN10 (192.168.0.x) and PC2 and PC4 to VLAN20 (172.16.0.x). An 802.1Q trunk on crossover link G0/1 carries both VLANs between switches while keeping subnets strictly separated.",
            "equipment": [
                  "2x Switch L2 2960",
                  "4x Desktop PCs",
                  "802.1Q Trunk G0/1"
            ],
            "subnets": [
                  "VLAN 10 (192.168.0.0/24)",
                  "VLAN 20 (172.16.0.0/16)"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 (VLAN10)",
                        "sublabel": "192.168.0.1 ↔ 192.168.0.2",
                        "x": 55,
                        "y": 24,
                        "w": 810,
                        "h": 175,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 (VLAN20)",
                        "sublabel": "172.16.0.1 ↔ 172.16.0.2",
                        "x": 55,
                        "y": 305,
                        "w": 810,
                        "h": 190,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 325,
                        "y": 250,
                        "vlan": "VLAN 10 & 20"
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 595,
                        "y": 250,
                        "vlan": "VLAN 10 & 20"
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.0.1",
                        "kind": "pc",
                        "x": 145,
                        "y": 92,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "172.16.0.1",
                        "kind": "pc",
                        "x": 145,
                        "y": 378,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.0.2",
                        "kind": "pc",
                        "x": 775,
                        "y": 92,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "172.16.0.2",
                        "kind": "pc",
                        "x": 775,
                        "y": 378,
                        "vlan": "VLAN 20"
                  }
            ],
            "links": [
                  {
                        "id": "s1-s2",
                        "from": "s1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "trunk",
                        "subnet": "802.1Q Trunk (Crossover)"
                  },
                  {
                        "id": "s1-pc1",
                        "from": "s1",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc2",
                        "from": "s1",
                        "to": "pc2",
                        "fromPort": "F0/23",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc3",
                        "from": "s2",
                        "to": "pc3",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc4",
                        "from": "s2",
                        "to": "pc4",
                        "fromPort": "F0/23",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "switching-lab",
            "discipline": "routing",
            "code": "LAB-SWITCHING",
            "title": "L2/L3 Frame Forwarding & ARP/ICMP PDU Path Topology",
            "badge": "PDU & ARP Inspection",
            "summary": "Traces an ICMP ping from PC1 (192.168.1.1/24) to PC3 (192.168.2.1/24) in Simulation Mode across capture points A, B, and C through S1, R1, and S2. Demonstrates ARP MAC-to-IP resolution, Layer 2 switching to gateway R1, and Ethernet frame MAC rewriting across routed subnets.",
            "equipment": [
                  "2x Switch L2",
                  "1x Router R1",
                  "4x Desktop PCs",
                  "ARP / ICMP PDU"
            ],
            "subnets": [
                  "192.168.1.0/24",
                  "192.168.2.0/24"
            ],
            "zones": [
                  {
                        "label": "LAN Segment A • 192.168.1.0/24",
                        "sublabel": "Gateway 192.168.1.254/24",
                        "x": 30,
                        "y": 24,
                        "w": 345,
                        "h": 472,
                        "accent": "sin"
                  },
                  {
                        "label": "LAN Segment B • 192.168.2.0/24",
                        "sublabel": "Gateway 192.168.2.254/24",
                        "x": 545,
                        "y": 24,
                        "w": 345,
                        "h": 472,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.1.1/24",
                        "kind": "pc",
                        "x": 120,
                        "y": 185
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.1.2/24",
                        "kind": "pc",
                        "x": 120,
                        "y": 385
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2",
                        "kind": "switch-l2",
                        "x": 290,
                        "y": 265
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "192.168.1.254 | .2.254",
                        "sublabel": "Inter-LAN Gateway",
                        "kind": "router",
                        "x": 460,
                        "y": 265
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2",
                        "kind": "switch-l2",
                        "x": 630,
                        "y": 265
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.2.1/24",
                        "kind": "pc",
                        "x": 800,
                        "y": 185
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.2.2/24",
                        "kind": "pc",
                        "x": 800,
                        "y": 385
                  },
                  {
                        "id": "pdu-a",
                        "label": "PDU [A]",
                        "sublabel": "Capture Point A (Origin)",
                        "kind": "packet",
                        "x": 120,
                        "y": 62
                  },
                  {
                        "id": "pdu-b",
                        "label": "PDU [B]",
                        "sublabel": "Capture Point B (S1 Transit)",
                        "kind": "packet",
                        "x": 290,
                        "y": 118
                  },
                  {
                        "id": "pdu-c",
                        "label": "PDU [C]",
                        "sublabel": "Capture Point C (S2 Transit)",
                        "kind": "packet",
                        "x": 630,
                        "y": 118
                  }
            ],
            "links": [
                  {
                        "id": "pc1-s1",
                        "from": "pc1",
                        "to": "s1",
                        "cable": "straight"
                  },
                  {
                        "id": "pc2-s1",
                        "from": "pc2",
                        "to": "s1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-r1",
                        "from": "s1",
                        "to": "r1",
                        "cable": "straight",
                        "subnet": "192.168.1.254/24"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "cable": "straight",
                        "subnet": "192.168.2.254/24"
                  },
                  {
                        "id": "s2-pc3",
                        "from": "s2",
                        "to": "pc3",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc4",
                        "from": "s2",
                        "to": "pc4",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "rsf-lab-07",
            "discipline": "wireless",
            "code": "RSF-LAB-07",
            "title": "Enterprise WLC 3504, Lightweight AP, RADIUS AAA & Control-Plane Isolation ACL",
            "badge": "WLC • CAPWAP • RADIUS • ACL",
            "summary": "End-to-end enterprise wireless architecture: Catalyst 3560-24PS PoE L3 switch with 802.1Q trunks (F0/22–F0/24) segmenting VLAN 005 (Data 192.168.5.0/24) and VLAN 200 (Management 192.168.200.0/24), 1941 router (R1) with sub-interfaces G0/1.5 and G0/1.200, DHCP scope for wireless clients, AAA authentication on RADIUS server (172.16.0.2/24, secret controladora1234), WLC 3504 managing the LAP via CAPWAP, and an ACL blocking wireless clients from reaching the control network.",
            "equipment": [
                  "WLC 3504",
                  "LAP-PT (PoE)",
                  "Switch L3 3560-24PS",
                  "Router 1941",
                  "Server RADIUS",
                  "2x Laptop"
            ],
            "subnets": [
                  "VLAN 005: 192.168.5.0/24",
                  "VLAN 200: 192.168.200.0/24",
                  "AAA: 172.16.0.0/24"
            ],
            "zones": [
                  {
                        "label": "VLAN 200 • Management / Control Plane (192.168.200.0/24)",
                        "sublabel": "SVI 192.168.200.100 • ADMIN .200 • WLC .254",
                        "x": 270,
                        "y": 14,
                        "w": 630,
                        "h": 232,
                        "accent": "gold"
                  },
                  {
                        "label": "VLAN 005 • Wireless Data Plane (192.168.5.0/24)",
                        "sublabel": "Gateway R1 G0/1.5 (192.168.5.1) • R1 DHCP • Isolation ACL",
                        "x": 270,
                        "y": 256,
                        "w": 630,
                        "h": 252,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "radius",
                        "label": "RADIUS",
                        "ip": "172.16.0.2/24",
                        "sublabel": "AAA Server • Secret: controladora1234",
                        "kind": "server",
                        "x": 125,
                        "y": 65
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.1/24",
                        "sublabel": "G0/0 .0.1 | G0/1.5 .5.1 | G0/1.200 .200.1",
                        "kind": "router",
                        "x": 125,
                        "y": 255,
                        "vlan": "Sub G0/1.5 & G0/1.200"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "ip": "SVI 192.168.200.100/24",
                        "sublabel": "3560-24PS PoE • SVI .200.100 • Trunks F0/22-24",
                        "kind": "switch-l3",
                        "x": 535,
                        "y": 118,
                        "vlan": "VLAN 005 & 200"
                  },
                  {
                        "id": "admin",
                        "label": "ADMIN",
                        "ip": "192.168.200.200/24",
                        "sublabel": "Admin Workstation • VLAN 200 (F0/1)",
                        "kind": "pc",
                        "x": 360,
                        "y": 42,
                        "vlan": "VLAN 200"
                  },
                  {
                        "id": "wlc",
                        "label": "WLC",
                        "ip": "192.168.200.254/24",
                        "sublabel": "WLC 3504 • LAP DHCP Scope",
                        "kind": "wlc",
                        "x": 775,
                        "y": 118,
                        "vlan": "VLAN 200"
                  },
                  {
                        "id": "lap",
                        "label": "LAP",
                        "ip": "DHCP WLC (.200.x)",
                        "sublabel": "LAP-PT • PoE Powered (F0/24)",
                        "kind": "ap",
                        "x": 405,
                        "y": 315,
                        "vlan": "CAPWAP Tunnel"
                  },
                  {
                        "id": "client1",
                        "label": "CLIENT",
                        "ip": "DHCP R1 (192.168.5.x)",
                        "sublabel": "R1 DHCP (192.168.5.x) • WPA2-Enterprise",
                        "kind": "pc",
                        "x": 650,
                        "y": 285,
                        "vlan": "VLAN 005"
                  },
                  {
                        "id": "client2",
                        "label": "CLIENT2",
                        "ip": "DHCP R1 (192.168.5.x)",
                        "sublabel": "R1 DHCP (192.168.5.x) • WPA2-Enterprise",
                        "kind": "pc",
                        "x": 785,
                        "y": 365,
                        "vlan": "VLAN 005"
                  }
            ],
            "links": [
                  {
                        "id": "rad-r1",
                        "from": "radius",
                        "to": "r1",
                        "fromPort": "Fa0",
                        "toPort": "G0/0",
                        "cable": "crossover",
                        "subnet": "172.16.0.0/24"
                  },
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/1",
                        "toPort": "F0/22",
                        "cable": "trunk",
                        "subnet": "802.1Q (.5 & .200)"
                  },
                  {
                        "id": "s1-adm",
                        "from": "s1",
                        "to": "admin",
                        "fromPort": "F0/1",
                        "toPort": "Fa0",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-wlc",
                        "from": "s1",
                        "to": "wlc",
                        "fromPort": "F0/23",
                        "toPort": "Gi1",
                        "cable": "crossover",
                        "subnet": "Trunk 802.1Q"
                  },
                  {
                        "id": "s1-lap",
                        "from": "s1",
                        "to": "lap",
                        "fromPort": "F0/24",
                        "toPort": "Gi0",
                        "cable": "trunk",
                        "subnet": "PoE + Trunk"
                  },
                  {
                        "id": "lap-c1",
                        "from": "lap",
                        "to": "client1",
                        "cable": "wireless",
                        "subnet": "WPA2-Enterprise"
                  },
                  {
                        "id": "lap-c2",
                        "from": "lap",
                        "to": "client2",
                        "cable": "wireless",
                        "subnet": "802.1X / RADIUS"
                  }
            ],
            "cliOutput": "R1(config)# interface g0/1.5\nR1(config-subif)# encapsulation dot1Q 5\nR1(config-subif)# ip address 192.168.5.1 255.255.255.0\nR1(config-subif)# ip access-group BLOQUEIA_CONTROLE in\nR1(config)# interface g0/1.200\nR1(config-subif)# encapsulation dot1Q 200\nR1(config-subif)# ip address 192.168.200.1 255.255.255.0\nR1(config)# access-list 101 deny ip 192.168.5.0 0.0.0.255 192.168.200.0 0.0.0.255\nR1(config)# access-list 101 permit ip any any",
            "verificationNotes": [
                  "WLC 3504 (192.168.200.254) bound to LAP over CAPWAP",
                  "WPA2-Enterprise authentication backed by RADIUS (172.16.0.2)",
                  "Inbound ACL on G0/1.5 isolates CLIENT/CLIENT2 from VLAN 200 (ADMIN/WLC)"
            ]
      },
      {
            "id": "rsf-lab-radius",
            "discipline": "wireless",
            "code": "RSF-LAB-RADIUS",
            "title": "Enterprise WLAN with WPA2-Enterprise Authentication & RADIUS Server",
            "badge": "WPA2-Enterprise • 802.1X / AES",
            "summary": "Centralized AAA wireless deployment: Wireless Router WR (10.1.1.1/24) configured exclusively on 2.4 GHz (5 GHz bands disabled), SSID 'UTFPR' secured with WPA2-Enterprise (AES), DHCP pool starting at 10.1.1.11 (100 hosts), and GigabitEthernet uplink through switch 2960 to RADIUS server (10.1.1.10/24, shared secret 'classe') authenticating SM1, SM2, and TB1.",
            "equipment": [
                  "Home Router (WR)",
                  "Switch 2960",
                  "Server RADIUS",
                  "2x Smartphone",
                  "1x Tablet"
            ],
            "subnets": [
                  "10.1.1.0/24 (DHCP .11–.110)",
                  "SSID: UTFPR (2.4 GHz • WPA2-Enterprise AES)"
            ],
            "zones": [
                  {
                        "label": "2.4 GHz WLAN • SSID: UTFPR • WPA2-Enterprise (AES)",
                        "sublabel": "802.1X Auth via RADIUS (Secret: classe) • DHCP 10.1.1.11+",
                        "x": 30,
                        "y": 28,
                        "w": 465,
                        "h": 465,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "sm1",
                        "label": "SM1",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 92,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "sm2",
                        "label": "SM2",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 240,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "tb1",
                        "label": "TB1",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 388,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "wr",
                        "label": "WR",
                        "ip": "10.1.1.1/24",
                        "sublabel": "Home Router • LAN 10.1.1.1/24 • Gi",
                        "kind": "wireless-router",
                        "x": 375,
                        "y": 240,
                        "vlan": "SSID: UTFPR (2.4 GHz)"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960 • GigabitEthernet Uplink",
                        "kind": "switch-l2",
                        "x": 595,
                        "y": 240
                  },
                  {
                        "id": "radius",
                        "label": "RADIUS",
                        "ip": "10.1.1.10/24",
                        "sublabel": "RADIUS • Secret: classe",
                        "kind": "server",
                        "x": 765,
                        "y": 240
                  }
            ],
            "links": [
                  {
                        "id": "sm1-wr",
                        "from": "sm1",
                        "to": "wr",
                        "cable": "wireless",
                        "subnet": "WPA2-Enterprise"
                  },
                  {
                        "id": "sm2-wr",
                        "from": "sm2",
                        "to": "wr",
                        "cable": "wireless",
                        "subnet": "802.1X AES"
                  },
                  {
                        "id": "tb1-wr",
                        "from": "tb1",
                        "to": "wr",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-s1",
                        "from": "wr",
                        "to": "s1",
                        "fromPort": "Gi",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "10.1.1.0/24"
                  },
                  {
                        "id": "s1-rad",
                        "from": "s1",
                        "to": "radius",
                        "fromPort": "G0/2",
                        "toPort": "Fa0",
                        "cable": "straight"
                  }
            ],
            "verificationNotes": [
                  "2.4 GHz radio active with SSID UTFPR; 5 GHz bands disabled",
                  "RADIUS (10.1.1.10) validating individual credentials for SM1, SM2, and TB1",
                  "GigabitEthernet uplink between WR and S1 + DHCP 10.1.1.11/24 verified"
            ]
      },
      {
            "id": "rsf-lab-05",
            "discipline": "wireless",
            "code": "RSF-LAB-05",
            "title": "Hybrid Wired/Wireless SOHO-Campus Network with DHCP & Saved Profiles",
            "badge": "WPA2-Personal AES • Hybrid LAN/WLAN",
            "summary": "Unified wired and wireless network on 192.168.0.0/24: Home Router WR (192.168.0.1/24) broadcasting SSID 'UTFPR' on 2.4 GHz with WPA2-Personal (AES, passphrase Classe2500), DHCP starting at 192.168.0.100 (50 hosts), GigabitEthernet uplink to switch 2960 (S1), administrative PC1 with static IP (192.168.0.5/24), and PC2, L1, L2, CEL1, and TBL1 connected via DHCP and saved wireless profiles.",
            "equipment": [
                  "Home Router (WR)",
                  "Switch 2960",
                  "2x Desktop PC",
                  "2x Laptop",
                  "Smartphone & Tablet"
            ],
            "subnets": [
                  "192.168.0.0/24 (DHCP .100–.149)",
                  "SSID: UTFPR (2.4 GHz • WPA2-PSK AES)"
            ],
            "zones": [
                  {
                        "label": "Wired Segment • Switch 2960 (Gigabit Uplink)",
                        "sublabel": "PC1 Static 192.168.0.5/24 • PC2 via DHCP",
                        "x": 25,
                        "y": 175,
                        "w": 415,
                        "h": 325,
                        "accent": "sin"
                  },
                  {
                        "label": "2.4 GHz WLAN • SSID: UTFPR • WPA2-Personal (AES)",
                        "sublabel": "Gateway 192.168.0.1/24 • DHCP 192.168.0.100 (50 hosts)",
                        "x": 460,
                        "y": 24,
                        "w": 435,
                        "h": 476,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "wr",
                        "label": "WR",
                        "ip": "192.168.0.1/24",
                        "sublabel": "Home Router • Gateway 192.168.0.1/24",
                        "kind": "wireless-router",
                        "x": 555,
                        "y": 92,
                        "vlan": "SSID: UTFPR (2.4 GHz)"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960 • GigabitEthernet Port",
                        "kind": "switch-l2",
                        "x": 335,
                        "y": 250
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.0.5/24",
                        "sublabel": "Admin PC • Static IP",
                        "kind": "pc",
                        "x": 125,
                        "y": 235
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wired DHCP Client",
                        "kind": "pc",
                        "x": 125,
                        "y": 385
                  },
                  {
                        "id": "cel1",
                        "label": "CEL1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "mobile",
                        "x": 785,
                        "y": 82
                  },
                  {
                        "id": "l1",
                        "label": "L1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "pc",
                        "x": 785,
                        "y": 185
                  },
                  {
                        "id": "l2",
                        "label": "L2",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "pc",
                        "x": 785,
                        "y": 290
                  },
                  {
                        "id": "tbl1",
                        "label": "TBL1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "mobile",
                        "x": 785,
                        "y": 395
                  }
            ],
            "links": [
                  {
                        "id": "wr-s1",
                        "from": "wr",
                        "to": "s1",
                        "fromPort": "Gi",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc1",
                        "from": "s1",
                        "to": "pc1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc2",
                        "from": "s1",
                        "to": "pc2",
                        "cable": "straight"
                  },
                  {
                        "id": "wr-cel1",
                        "from": "wr",
                        "to": "cel1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK AES"
                  },
                  {
                        "id": "wr-l1",
                        "from": "wr",
                        "to": "l1",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-l2",
                        "from": "wr",
                        "to": "l2",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-tbl1",
                        "from": "wr",
                        "to": "tbl1",
                        "cable": "wireless"
                  }
            ],
            "verificationNotes": [
                  "Administrative PC1 configured with static IP 192.168.0.5/24 on S1 (Gi)",
                  "L1 and L2 with saved wireless profiles; PC2, CEL1, and TBL1 via DHCP (.100+)",
                  "End-to-end reachability verified across wired and wireless clients"
            ]
      },
      {
            "id": "rsf-lab-04",
            "discipline": "wireless",
            "code": "RSF-LAB-04",
            "title": "Inter-BSS Routing (UTFPR & POSREDES) with Dual Router DHCP Pools",
            "badge": "Multi-BSS • DHCP Pools • Inter-BSS",
            "summary": "Multi-BSS routed wireless deployment: 1941 router (R1) configured with two distinct subnets (10.0.0.1/8 on G0/0 and 172.16.0.1/16 on G0/1) and two DHCP pools with excluded gateway addresses. AP1 broadcasts SSID 'UTFPR' (WPA2-PSK: classersf) for PC1 and PC2 (profile BSS-1), while AP2 broadcasts 'POSREDES' (WPA2-PSK: redes1414) for PC3 and PC4 (profile BSS-2), enabling routed inter-BSS communication.",
            "equipment": [
                  "Router 1941 (R1)",
                  "2x Switch 2960",
                  "2x AP-PT",
                  "4x Laptop (WPC300N)"
            ],
            "subnets": [
                  "BSS-1 (UTFPR): 10.0.0.0/8",
                  "BSS-2 (POSREDES): 172.16.0.0/16"
            ],
            "zones": [
                  {
                        "label": "BSS-1 • SSID: UTFPR (WPA2-PSK: classersf)",
                        "sublabel": "Subnet 10.0.0.0/8 • Gateway R1 G0/0 (10.0.0.1)",
                        "x": 30,
                        "y": 212,
                        "w": 415,
                        "h": 290,
                        "accent": "tan"
                  },
                  {
                        "label": "BSS-2 • SSID: POSREDES (WPA2-PSK: redes1414)",
                        "sublabel": "Subnet 172.16.0.0/16 • Gateway R1 G0/1 (172.16.0.1)",
                        "x": 475,
                        "y": 212,
                        "w": 415,
                        "h": 290,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "10.0.0.1 | 172.16.0.1",
                        "sublabel": "1941 • Dual DHCP Pools",
                        "kind": "router",
                        "x": 460,
                        "y": 52
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960",
                        "kind": "switch-l2",
                        "x": 237,
                        "y": 145
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch 2960",
                        "kind": "switch-l2",
                        "x": 682,
                        "y": 145
                  },
                  {
                        "id": "ap1",
                        "label": "AP1",
                        "sublabel": "AP-PT • SSID: UTFPR",
                        "kind": "ap",
                        "x": 237,
                        "y": 258,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "ap2",
                        "label": "AP2",
                        "sublabel": "AP-PT • SSID: POSREDES",
                        "kind": "ap",
                        "x": 682,
                        "y": 258,
                        "vlan": "SSID: POSREDES"
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "DHCP (10.0.0.x)",
                        "sublabel": "Profile: BSS-1 • DHCP 10.x",
                        "kind": "pc",
                        "x": 132,
                        "y": 385,
                        "vlan": "BSS-1"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "DHCP (10.0.0.x)",
                        "sublabel": "Profile: BSS-1 • DHCP 10.x",
                        "kind": "pc",
                        "x": 342,
                        "y": 385,
                        "vlan": "BSS-1"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "DHCP (172.16.0.x)",
                        "sublabel": "Profile: BSS-2 • DHCP 172.16.x",
                        "kind": "pc",
                        "x": 577,
                        "y": 385,
                        "vlan": "BSS-2"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "DHCP (172.16.0.x)",
                        "sublabel": "Profile: BSS-2 • DHCP 172.16.x",
                        "kind": "pc",
                        "x": 787,
                        "y": 385,
                        "vlan": "BSS-2"
                  }
            ],
            "links": [
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/0",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "10.0.0.0/8"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "s1-ap1",
                        "from": "s1",
                        "to": "ap1",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-ap2",
                        "from": "s2",
                        "to": "ap2",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "ap1-pc1",
                        "from": "ap1",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap1-pc2",
                        "from": "ap1",
                        "to": "pc2",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc3",
                        "from": "ap2",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap2-pc4",
                        "from": "ap2",
                        "to": "pc4",
                        "cable": "wireless"
                  }
            ],
            "cliOutput": "R1(config)# ip dhcp excluded-address 10.0.0.1\nR1(config)# ip dhcp pool BSS1_UTFPR\nR1(dhcp-config)# network 10.0.0.0 255.0.0.0\nR1(dhcp-config)# default-router 10.0.0.1\nR1(config)# ip dhcp excluded-address 172.16.0.1\nR1(config)# ip dhcp pool BSS2_POSREDES\nR1(dhcp-config)# network 172.16.0.0 255.255.0.0\nR1(dhcp-config)# default-router 172.16.0.1",
            "verificationNotes": [
                  "PC Wireless profiles saved as 'BSS-1' (PC1/PC2) and 'BSS-2' (PC3/PC4)",
                  "Dual DHCP pools active on R1 with gateway addresses excluded",
                  "Inter-BSS routing validated between 10.0.0.0/8 and 172.16.0.0/16"
            ]
      },
      {
            "id": "rsf-lab-03",
            "discipline": "wireless",
            "code": "RSF-LAB-03",
            "title": "Multi-AP Physical Topology & Laptop Wireless NIC Hardware Swap",
            "badge": "802.11 Physical Layer • Multi-AP",
            "summary": "Physical and link-layer assembly for a dual-AP architecture (AP1 and AP2) wired to 2960 switches (S1 and S2) and a 1941 router (R1) on exact interfaces (G0/0, G0/1, G0/2). Replaced wired Ethernet NICs with wireless adapters across all four laptops (PC1–PC4), verifying open RF association prior to BSS segmentation.",
            "equipment": [
                  "Router 1941 (R1)",
                  "2x Switch 2960",
                  "2x AP-PT",
                  "4x Laptop (Wi-Fi NIC)"
            ],
            "subnets": [
                  "802.11 Physical & Link Layer (Pre-Addressing)"
            ],
            "zones": [
                  {
                        "label": "Multi-AP Physical Infrastructure • Cabling & Wireless NICs",
                        "sublabel": "R1 (1941) ↔ S1/S2 (2960) ↔ AP1/AP2 (AP-PT) ↔ PC1–PC4 (Wi-Fi NIC)",
                        "x": 40,
                        "y": 22,
                        "w": 840,
                        "h": 480,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "r1",
                        "label": "R1",
                        "sublabel": "Router 1941 (Physical Baseline)",
                        "kind": "router",
                        "x": 460,
                        "y": 62
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 265,
                        "y": 162
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 655,
                        "y": 162
                  },
                  {
                        "id": "ap1",
                        "label": "AP1",
                        "sublabel": "AP-PT (Port 0)",
                        "kind": "ap",
                        "x": 265,
                        "y": 268
                  },
                  {
                        "id": "ap2",
                        "label": "AP2",
                        "sublabel": "AP-PT (Port 0)",
                        "kind": "ap",
                        "x": 655,
                        "y": 268
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 150,
                        "y": 390
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 356,
                        "y": 390
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 563,
                        "y": 390
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 770,
                        "y": 390
                  }
            ],
            "links": [
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/0",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-ap1",
                        "from": "s1",
                        "to": "ap1",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-ap2",
                        "from": "s2",
                        "to": "ap2",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "ap1-pc1",
                        "from": "ap1",
                        "to": "pc1",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap1-pc2",
                        "from": "ap1",
                        "to": "pc2",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc3",
                        "from": "ap2",
                        "to": "pc3",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc4",
                        "from": "ap2",
                        "to": "pc4",
                        "cable": "wireless"
                  }
            ],
            "verificationNotes": [
                  "Structured cabling verified on ports G0/0, G0/1, and G0/2 across R1, S1, and S2",
                  "Wired Ethernet NICs swapped for wireless modules in all 4 laptops",
                  "Active RF association with AP1/AP2 prepared as baseline for Lab 04"
            ]
      },
      {
            "id": "rsf-lab-02",
            "discipline": "wireless",
            "code": "RSF-LAB-02",
            "title": "Infrastructure Mode with WPA2-Personal Security, Saved Profiles & Gateway",
            "badge": "WPA2-PSK • Wireless Profiles • Gateway",
            "summary": "Evolution into routed infrastructure mode: added a 2960 switch and a 1941 gateway router (192.168.1.254/24), configured SSID 'UTFPR' with WPA2-Personal encryption (passphrase classersf) on the AP-PT, and created persistent connection profiles via PC Wireless (WPC300N) on PC-1, PC-2, and PC-3.",
            "equipment": [
                  "Router 1941 (Gateway)",
                  "Switch 2960",
                  "AP-PT",
                  "3x Desktop PC (WPC300N)"
            ],
            "subnets": [
                  "192.168.1.0/24 (Gateway .254 • SSID: UTFPR)"
            ],
            "zones": [
                  {
                        "label": "Infrastructure BSS • SSID: UTFPR • WPA2-Personal (classersf)",
                        "sublabel": "Subnet 192.168.1.0/24 • Gateway 192.168.1.254",
                        "x": 65,
                        "y": 170,
                        "w": 790,
                        "h": 330,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "gw",
                        "label": "GATEWAY",
                        "ip": "192.168.1.254/24",
                        "sublabel": "Router 1941 • Gateway",
                        "kind": "router",
                        "x": 710,
                        "y": 68
                  },
                  {
                        "id": "sw",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 460,
                        "y": 68
                  },
                  {
                        "id": "ap",
                        "label": "AP-PT",
                        "sublabel": "AP-PT • SSID: UTFPR (WPA2-PSK)",
                        "kind": "ap",
                        "x": 460,
                        "y": 222,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc1",
                        "label": "PC-1",
                        "ip": "192.168.1.1/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 195,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc2",
                        "label": "PC-2",
                        "ip": "192.168.1.2/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 460,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc3",
                        "label": "PC-3",
                        "ip": "192.168.1.3/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 725,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  }
            ],
            "links": [
                  {
                        "id": "sw-gw",
                        "from": "sw",
                        "to": "gw",
                        "cable": "straight",
                        "subnet": "192.168.1.254/24"
                  },
                  {
                        "id": "sw-ap",
                        "from": "sw",
                        "to": "ap",
                        "cable": "straight"
                  },
                  {
                        "id": "ap-pc1",
                        "from": "ap",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap-pc2",
                        "from": "ap",
                        "to": "pc2",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap-pc3",
                        "from": "ap",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  }
            ],
            "verificationNotes": [
                  "AP configured with SSID 'UTFPR' and WPA2-Personal (classersf)",
                  "Persistent connection profiles saved via PC Wireless > Profiles on all 3 PCs",
                  "End-to-end connectivity verified from wireless hosts to gateway 192.168.1.254"
            ]
      },
      {
            "id": "rsf-lab-01",
            "discipline": "wireless",
            "code": "RSF-LAB-01",
            "title": "Basic Wireless Cell (BSS) with Wireless Modules & Static IPv4 Addressing",
            "badge": "Basic BSS • Static Wireless0",
            "summary": "Foundational Basic Service Set (BSS) wireless cell in Packet Tracer using an AP-PT access point and three desktop PCs (PC-1, PC-2, PC-3) equipped with wireless NICs. Sequential static IPv4 configuration (192.168.1.1 to .3/24) and default gateway (192.168.1.254) persisted on Wireless0, validating peer-to-peer wireless reachability.",
            "equipment": [
                  "AP-PT",
                  "3x Desktop PC",
                  "3x Wireless0 NIC"
            ],
            "subnets": [
                  "192.168.1.0/24 (Static .1–.3)"
            ],
            "zones": [
                  {
                        "label": "Basic Service Set (BSS) • Subnet 192.168.1.0/24",
                        "sublabel": "Intra-BSS Communication via AP-PT • Default Gateway: 192.168.1.254",
                        "x": 75,
                        "y": 35,
                        "w": 770,
                        "h": 455,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "ap",
                        "label": "PONTO DE ACESSO",
                        "sublabel": "AP-PT • Access Point",
                        "kind": "ap",
                        "x": 460,
                        "y": 125
                  },
                  {
                        "id": "pc1",
                        "label": "PC-1",
                        "ip": "192.168.1.1/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 195,
                        "y": 360
                  },
                  {
                        "id": "pc2",
                        "label": "PC-2",
                        "ip": "192.168.1.2/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 460,
                        "y": 360
                  },
                  {
                        "id": "pc3",
                        "label": "PC-3",
                        "ip": "192.168.1.3/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 725,
                        "y": 360
                  }
            ],
            "links": [
                  {
                        "id": "ap-pc1",
                        "from": "ap",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  },
                  {
                        "id": "ap-pc2",
                        "from": "ap",
                        "to": "pc2",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  },
                  {
                        "id": "ap-pc3",
                        "from": "ap",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  }
            ],
            "verificationNotes": [
                  "Wireless NIC installed across all 3 desktop workstations",
                  "IPv4, 255.255.255.0 mask, and 192.168.1.254 gateway persisted on Wireless0",
                  "ICMP ping reachability validated among PC-1, PC-2, and PC-3"
            ]
      },
      {
            "id": "iot-lab-04-mqtt",
            "discipline": "iot",
            "code": "IOT-LAB-04",
            "title": "IoT Architecture with MCU-PT, MQTT Broker & HVAC Control Loop",
            "badge": "MQTT TCP/1883 • Pub/Sub IoT",
            "summary": "End-to-end IoT publish-subscribe architecture built in Cisco Packet Tracer (UTFPR Postgraduate Lab 04): Wireless Router WRT300N broadcasting SSID 'RedeUTFPR' with DHCP, Server-PT (192.168.0.10/24) running the MQTT Broker (com.cisco.mqttbroker on TCP 1883), MCU-PT running a Python MQTT Client reading Temperature Sensor IoT0 on D0 every ≤ 5000 ms using Valor_em_Celsius = float((Valor_Lido / 1024.0) * 200.0 - 100.0) and publishing to the broker, Smartphone0 (192.168.0.105/24) subscribed via MQTT Client (com.cisco.mqttclient), plus an isolated local HVAC loop (Thermostat IoT3 at 21°C driving Air Conditioner IoT1 on D2 and Furnace IoT2 on D1 via IoT custom cables without connecting IoT actuators to Wi-Fi).",
            "equipment": [
                  "WRT300N Wireless Router",
                  "Server-PT (MQTT Broker)",
                  "MCU-PT (Python Client)",
                  "Temperature Sensor (IoT0)",
                  "Thermostat (IoT3) + AC (IoT1) + Furnace (IoT2)",
                  "Smartphone-PT (MQTT Client)"
            ],
            "subnets": [
                  "192.168.0.0/24 (DHCP + Static .10)",
                  "SSID: RedeUTFPR • MQTT TCP/1883"
            ],
            "zones": [
                  {
                        "label": "Isolated Local IoT Control Loop (Non-Wi-Fi)",
                        "sublabel": "IoT Custom Cables • Thermostat IoT3 (21°C) → AC (D2) & Furnace (D1)",
                        "x": 60,
                        "y": 14,
                        "w": 800,
                        "h": 154,
                        "accent": "gold"
                  },
                  {
                        "label": "WLAN SSID: RedeUTFPR • MQTT Pub/Sub Architecture (TCP 1883)",
                        "sublabel": "Publisher: MCU0 (Python ≤ 5000 ms) → Broker: Server0 (.10) → Subscriber: Smartphone0 (.105)",
                        "x": 25,
                        "y": 182,
                        "w": 870,
                        "h": 326,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "ac",
                        "label": "Air Conditioner (IoT1)",
                        "sublabel": "Cooling Actuator (D0 ↔ D2)",
                        "kind": "ac",
                        "x": 175,
                        "y": 58
                  },
                  {
                        "id": "thermostat",
                        "label": "Thermostat (IoT3)",
                        "sublabel": "Set Point: 21°C • D1/D2 Control",
                        "kind": "thermostat",
                        "x": 460,
                        "y": 58
                  },
                  {
                        "id": "furnace",
                        "label": "Furnace (IoT2)",
                        "sublabel": "Heating Actuator (D0 ↔ D1)",
                        "kind": "furnace",
                        "x": 745,
                        "y": 58
                  },
                  {
                        "id": "server",
                        "label": "Server0 (MQTT Broker)",
                        "ip": "192.168.0.10/24",
                        "sublabel": "MQTT Broker (1.3) • TCP 1883 • GW .1",
                        "kind": "server",
                        "x": 460,
                        "y": 225,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "sensor",
                        "label": "Temperature Sensor (IoT0)",
                        "sublabel": "Analog Temp → D0 (≤ 5000 ms)",
                        "kind": "sensor",
                        "x": 125,
                        "y": 345
                  },
                  {
                        "id": "mcu",
                        "label": "MCU0 (MCU-PT)",
                        "ip": "DHCP (192.168.0.x)",
                        "sublabel": "Wi-Fi Module • Python MQTT Client",
                        "kind": "mcu",
                        "x": 310,
                        "y": 345,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "wrt",
                        "label": "Wireless Router0",
                        "ip": "192.168.0.1/24",
                        "sublabel": "WRT300N • SSID: RedeUTFPR • DHCP",
                        "kind": "wireless-router",
                        "x": 535,
                        "y": 395,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "smartphone",
                        "label": "Smartphone0",
                        "ip": "192.168.0.105/24",
                        "sublabel": "MQTT Client App • Subscriber",
                        "kind": "mobile",
                        "x": 785,
                        "y": 345,
                        "vlan": "SSID: RedeUTFPR"
                  }
            ],
            "links": [
                  {
                        "id": "ac-therm",
                        "from": "ac",
                        "to": "thermostat",
                        "fromPort": "D0",
                        "toPort": "D2",
                        "cable": "iot",
                        "subnet": "IoT Cable (D0 ↔ D2)"
                  },
                  {
                        "id": "therm-furn",
                        "from": "thermostat",
                        "to": "furnace",
                        "fromPort": "D1",
                        "toPort": "D0",
                        "cable": "iot",
                        "subnet": "IoT Cable (D0 ↔ D1)"
                  },
                  {
                        "id": "sens-mcu",
                        "from": "sensor",
                        "to": "mcu",
                        "fromPort": "D0",
                        "toPort": "D0",
                        "cable": "iot",
                        "subnet": "IoT Cable (D0 ↔ D0)"
                  },
                  {
                        "id": "mcu-wrt",
                        "from": "mcu",
                        "to": "wrt",
                        "cable": "wireless",
                        "subnet": "MQTT Publish (TCP 1883)"
                  },
                  {
                        "id": "srv-wrt",
                        "from": "server",
                        "to": "wrt",
                        "cable": "wireless",
                        "subnet": "Broker :1883"
                  },
                  {
                        "id": "wrt-sm",
                        "from": "wrt",
                        "to": "smartphone",
                        "cable": "wireless",
                        "subnet": "MQTT Subscribe (TCP 1883)"
                  }
            ],
            "cliOutput": "# MCU0 (MCU-PT) — Global Script Project: MQTT Client (Python)\nfrom gpio import *\nfrom time import *\nimport mqtt\n\nBROKER_IP = '192.168.0.10'\nTOPIC = 'utfpr/iot/temperatura'\n\ndef main():\n    pinMode(0, IN)\n    mqtt.connect(BROKER_IP, 1883)\n    while True:\n        valor_lido = analogRead(0)\n        valor_em_celsius = float((valor_lido / 1024.0) * 200.0 - 100.0)\n        mqtt.publish(TOPIC, '{:.2f} C'.format(valor_em_celsius))\n        delay(2000)  # <= 5000 ms conforme requisito do Lab 04",
            "verificationNotes": [
                  "SSID 'RedeUTFPR' configured on WRT300N, Server0 (192.168.0.10), MCU0, and Smartphone0 (192.168.0.105)",
                  "MCU0 Python script converts raw sensor value via ((Valor_Lido / 1024.0) * 200.0 - 100.0) every ≤ 5000 ms",
                  "IoT0, IoT1, IoT2, and IoT3 wired exclusively with IoT custom cables (isolated from Wi-Fi logical network)"
            ]
      },
      {
            "id": "iot-lab-01-gateway",
            "discipline": "iot",
            "code": "IOT-LAB-01",
            "title": "Smart Home IoT Topology with DLC100 Home Gateway & IoT Monitor",
            "badge": "Home Gateway • IoT Monitor",
            "summary": "Smart home wireless IoT lab built in Cisco Packet Tracer (UTFPR Postgraduate Lab 01): DLC100 Home Gateway (10.1.1.1/24, SSID 'HomeGateway') acting as central wireless access point and IoT Server, connected to Garage Door (IoT8 — 10.1.1.10/24), Thermostat (IoT9 — 10.1.1.11/24, Auto Cool 20.0°C / Auto Heat 19.0°C), Motion Detector (IoT10 — 10.1.1.12/24), and a DHCP Laptop running the Desktop IoT Monitor web client (http://10.1.1.1, admin/admin) to monitor and actuate all smart devices.",
            "equipment": [
                  "DLC100 Home Gateway",
                  "Garage Door (IoT8)",
                  "Thermostat (IoT9)",
                  "Motion Detector (IoT10)",
                  "Laptop (DHCP • IoT Monitor)"
            ],
            "subnets": [
                  "10.1.1.0/24 (Gateway .1 • IoT .10–.12)",
                  "SSID: HomeGateway • IoT Server"
            ],
            "zones": [
                  {
                        "label": "WLAN SSID: HomeGateway • Smart Home IoT Domain (10.1.1.0/24)",
                        "sublabel": "IoT Server: Home Gateway (10.1.1.1) • Sensors & Actuators (Transducers) + Laptop IoT Monitor",
                        "x": 55,
                        "y": 24,
                        "w": 810,
                        "h": 476,
                        "accent": "gold"
                  }
            ],
            "nodes": [
                  {
                        "id": "hgw",
                        "label": "DLC100 Home Gateway",
                        "ip": "10.1.1.1/24",
                        "sublabel": "SSID: HomeGateway • IoT Server + DHCP",
                        "kind": "wireless-router",
                        "x": 200,
                        "y": 145,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "laptop",
                        "label": "Laptop",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "Desktop → IoT Monitor (admin / admin)",
                        "kind": "pc",
                        "x": 200,
                        "y": 355,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "garage",
                        "label": "Garage Door (IoT8)",
                        "ip": "10.1.1.10/24",
                        "sublabel": "Actuator • Wireless0 Static • GW .1",
                        "kind": "garage-door",
                        "x": 725,
                        "y": 90,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "thermostat",
                        "label": "Thermostat (IoT9)",
                        "ip": "10.1.1.11/24",
                        "sublabel": "Cool 20.0°C / Heat 19.0°C • GW .1",
                        "kind": "thermostat",
                        "x": 725,
                        "y": 235,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "motion",
                        "label": "Motion Detector (IoT10)",
                        "ip": "10.1.1.12/24",
                        "sublabel": "Sensor • Wireless0 Static • GW .1",
                        "kind": "motion-detector",
                        "x": 725,
                        "y": 380,
                        "vlan": "SSID: HomeGateway"
                  }
            ],
            "links": [
                  {
                        "id": "hgw-laptop",
                        "from": "hgw",
                        "to": "laptop",
                        "cable": "wireless",
                        "subnet": "802.11 • HTTP :80"
                  },
                  {
                        "id": "hgw-garage",
                        "from": "hgw",
                        "to": "garage",
                        "cable": "wireless",
                        "subnet": "IoT Registration (.10)"
                  },
                  {
                        "id": "hgw-therm",
                        "from": "hgw",
                        "to": "thermostat",
                        "cable": "wireless",
                        "subnet": "IoT Registration (.11)"
                  },
                  {
                        "id": "hgw-motion",
                        "from": "hgw",
                        "to": "motion",
                        "cable": "wireless",
                        "subnet": "IoT Registration (.12)"
                  }
            ],
            "cliOutput": "# Packet Tracer IoT Device & Gateway Configuration (UTFPR IoT Lab 01)\nDLC100 Home Gateway:\n  LAN IPv4: 10.1.1.1 / 255.255.255.0 | Wireless SSID: HomeGateway\n\nGarage Door (IoT8) -> Config > Wireless0 & Settings:\n  IPv4: 10.1.1.10 | Mask: 255.255.255.0 | Default Gateway: 10.1.1.1 | IoT Server: Home Gateway\n\nThermostat (IoT9) -> Config > Wireless0 & Settings:\n  IPv4: 10.1.1.11 | Mask: 255.255.255.0 | Default Gateway: 10.1.1.1 | Auto Cool: 20.0 C | Auto Heat: 19.0 C\n\nMotion Detector (IoT10) -> Config > Wireless0 & Settings:\n  IPv4: 10.1.1.12 | Mask: 255.255.255.0 | Default Gateway: 10.1.1.1 | IoT Server: Home Gateway\n\nLaptop -> Desktop > IoT Monitor:\n  URL: http://10.1.1.1 | Credentials: admin / admin -> Status: All 3 IoT Devices Online",
            "verificationNotes": [
                  "Configured Wireless0 IPv4, Subnet Mask, and Default Gateway in sequence before setting IoT Server = Home Gateway",
                  "Laptop obtains IP via DHCP from DLC100 Home Gateway and authenticates on IoT Monitor (10.1.1.1, admin/admin)",
                  "All three transducers (Garage Door IoT8, Thermostat IoT9, Motion Detector IoT10) register and respond in real time"
            ]
      }
],
    cliPacketTracer: "<span class=\"c-sin\">[packettracer]</span> 13 Cisco Packet Tracer topologies loaded: <span class=\"c-cos\">5</span> in Routers/Switching/Routing, <span class=\"c-cos\">7</span> in Wireless Networks (WLC, RADIUS 802.1X, WPA2-PSK, Multi-BSS), and <span class=\"c-cos\">2</span> in IoT — Internet of Things (MQTT Broker TCP/1883 & DLC100 Home Gateway). Run <span class=\"c-gold\">goto packettracer</span>.",
    playgroundItems: [
      {
        title: '3D Magic Assistant',
        badge: 'WEBGL / THREE.JS',
        desc: 'Interactive 3D wizard assistant with bloom, GSAP, physics, procedural audio, and an embedded terminal.',
        url: 'https://binootto.github.io/bruxoarcano/',
        cta: 'Open Game',
        variant: '',
      },
      {
        title: 'Ibitiraquire 3D Viewer',
        badge: '3D TERRAIN / STL',
        desc: 'Interactive 3D topographic terrain viewer and trail/camping route simulator for Serra do Ibitiraquire.',
        url: 'https://binootto.github.io/ibitiraquire-3d-viewer/',
        cta: 'Open Viewer',
        variant: 'green',
      },
      {
        title: 'Araucaria Guardian',
        badge: 'THREE.JS / GAME',
        desc: 'Low-poly 3D reforestation game where you guide a Gralha-Azul to plant and water Araucaria trees.',
        url: 'https://binootto.github.io/gralhaazul/',
        cta: 'Open Game',
        variant: 'magenta',
      },
      {
        title: 'Frequency Radar',
        badge: 'CANVAS / AUDIO',
        desc: 'Interactive HTML5 Canvas and Web Audio API mini-game built as a custom creative experiment.',
        url: 'https://binootto.github.io/thauane/',
        cta: 'Open Game',
        variant: '',
      },
      {
        title: 'Masmorra',
        badge: 'PUZZLE / GAME',
        desc: 'Dungeon logic puzzle game built for the browser.',
        url: 'https://binootto.github.io/masmorra/',
        cta: 'Open Game',
        variant: 'green',
      },
      {
        title: 'Pico Paraná',
        badge: 'EXPEDITION / CANVAS',
        desc: 'Hiking expedition game climbing the highest peak in Southern Brazil.',
        url: 'https://binootto.github.io/picoparana/',
        cta: 'Open Game',
        variant: 'magenta',
      },
      {
        title: 'Malenia ASCII',
        badge: 'ASCII ART / WEB',
        desc: 'Interactive ASCII art tribute of Malenia, Blade of Miquella, from Elden Ring.',
        url: 'https://binootto.github.io/MaleniaASCII/',
        cta: 'Open Experiment',
        variant: '',
      },
    ],
    contactCards: {
      phoneTitle: 'Phone & WhatsApp',
      phoneSub: <>Direct mobile contact for interviews, technical discussions, and project inquiries: <strong>+55 (42) 99909-5468</strong>.</>,
      whatsappCta: 'Message on WhatsApp Web',
      copyPhoneCta: 'Copy Phone Number',
      linkedinTitle: 'LinkedIn Profile',
      linkedinSub: 'Connect on LinkedIn to view recommendations, career milestones, and professional updates.',
      linkedinCta: 'Open LinkedIn',
      githubTitle: 'GitHub & Code',
      githubSub: 'Explore repositories, web experiments, automation scripts, and interactive UI prototypes.',
      githubCta: 'Open GitHub',
      photoTitle: 'Professional Photographer',
      photoSub: <>Visual storytelling and multimedia production across conventional photography, action capture with <strong>GoPro</strong>, and certified aerial cinematography with <strong>DJI Air 3</strong> — including color grading, framing, and post-processing.</>,
      photoCta: 'Instagram @shotsbybinotto',
      ytTitle: 'YouTube Gaming Channel',
      ytSub: <>Digital gaming sessions, walkthroughs, and gameplay highlights from the games I play — recorded, edited, and shared on <strong>@binottera</strong>.</>,
      ytCta: 'YouTube @binottera',
      vcfTitle: 'Digital Contact Card',
      vcfSub: <>Download a ready-to-import <strong>.vcf (vCard)</strong> file with phone, location, LinkedIn, and role summary.</>,
      vcfCta: 'Download vCard (.vcf)',
    },
    cliWelcome: `Welcome! Type <span class="c-cos">help</span> and press <span class="c-gold">Enter</span> to explore <span class="c-sin">Luiz Matheus Binotto</span>'s interactive resume.<br><span class="c-muted">Tips: <span class="c-gold">Tab</span> to autocomplete • <span class="c-gold">↑/↓</span> for history • <span class="c-gold">ESC</span> to close.</span>`,
    cliHelp: `
      <div><span class="c-gold">Core Commands:</span></div>
      <div>• <span class="c-cos">help</span>             — List available commands</div>
      <div>• <span class="c-cos">whoami</span>           — Executive summary &amp; profile overview</div>
      <div>• <span class="c-cos">experience</span>       — Career timeline ( Dimensa/TOTVS, etc.)</div>
      <div>• <span class="c-cos">stack</span>            — Technical stack, databases, BPM, networks &amp; dev</div>
      <div>• <span class="c-cos">education</span>        — Academic degrees &amp; certifications</div>
      <div>• <span class="c-cos">architectures</span>    — Architectures | Infrastructures | Automations (also <span class="c-sin">goto architectures</span>)</div>
      <div>• <span class="c-cos">utilitytools</span>     — Utility Tools (GLB Asset Inspector, CLI Portfolio, Ibitiraquire 3D, MacCleanOrganizer, Chat App, Task Manager API, Choices App, Steam Deals HUD)</div>
      <div>• <span class="c-cos">woodworking3d</span>    — 3D Woodworking: Industrial Workstation (Standing Desk 3D)</div>
      <div>• <span class="c-cos">docs</span>             — Technical docs by track (Infrastructure, Support, Deployment/Integrations)</div>
      <div>• <span class="c-cos">gamedev</span>          — Game Dev: browser games &amp; 3D labs (Masmorra, Pico Paraná, etc.)</div>
      <div>• <span class="c-cos">topography</span>       — 3D Topography: Serra do Ibitiraquire STL elevation mesh</div>
      <div>• <span class="c-cos">contact</span>          — WhatsApp, LinkedIn, GitHub, Instagram &amp; vCard</div>
      <div>• <span class="c-cos">goto &lt;section&gt;</span>   — Close terminal &amp; jump to <span class="c-sin">home</span>, <span class="c-sin">experience</span>, <span class="c-sin">stack</span>, <span class="c-sin">architectures</span>, <span class="c-sin">utilitytools</span>, <span class="c-sin">woodworking3d</span>, <span class="c-sin">docs</span>, <span class="c-sin">gamedev</span>, <span class="c-sin">topography</span>, or <span class="c-sin">contact</span></div>
      <div>• <span class="c-cos">clear</span>            — Clear terminal screen</div>
      <div>• <span class="c-cos">exit</span>             — Close terminal modal</div>
      <div style="margin-top:6px;"><span class="c-muted">💡 Psst... curious minds might also find a few hidden commands (try <span class="c-tan">coffee</span>, <span class="c-tan">matrix</span>, <span class="c-tan">python</span>, or <span class="c-tan">sudo hire-me</span>).</span></div>
    `,
    cliWhoami: `
      <div><span class="c-sin">Luiz Matheus Binotto</span> <span class="c-muted">| Application Analyst I &amp; Systems/Process Analyst</span></div>
      <div>Location: <span class="c-gold">Ponta Grossa, PR, Brazil</span> • Dual Citizenship (<span class="c-cos">German / European &amp; Brazilian</span>)</div>
      <div style="margin-top:4px;">Specialist in cloud healthcare SaaS ecosystems (EHR, RIS, PACS, TISS/TUSS), B2B financial &amp; insurance brokerage platforms (Quiver / Dimensa TOTVS), As-Is/To-Be process optimization, complex SQL diagnostics, ITSM/ITIL governance, and full-stack web development. Also active as a certified aerial cinematographer (DJI Air 3) &amp; photographer (<span class="c-tan">@shotsbybinotto</span>).</div>
    `,
    cliExperience: `
      <div class="cli-item-block"><span class="c-cos">[Aug 2020 — May 2026]</span> <strong>Support Analyst II</strong> @ <span class="c-cos">Dimensa / TOTVS</span><br><span class="c-muted">Mission-critical B2B insurance brokerage platforms (Quiver Plus, MAX, IN, Virtual), Multicálculo, SQL production diagnostics, ERP Go-Live &amp; ITSM/ITIL governance.</span></div>
      <div class="cli-item-block"><span class="c-sin">[Jul 2019 — Oct 2019]</span> <strong>Junior Systems Developer</strong> @ <span class="c-cos">Minhas Audiências</span><br><span class="c-muted">Full-stack legal SaaS development with Node.js, AngularJS, MongoDB, and RESTful APIs.</span></div>
      <div class="cli-item-block"><span class="c-tan">[Sep 2018 — Apr 2019]</span> <strong>Junior Technical Support Analyst</strong> @ <span class="c-cos">Medcloud</span><br><span class="c-muted">PACS deployment support, DICOM &amp; LAN workflow troubleshooting, N1/N2 cloud SaaS triage, and user onboarding.</span></div>
      <div class="cli-item-block"><span class="c-gold">[Apr 2018 — Sep 2018]</span> <strong>Junior IT Support</strong> @ <span class="c-cos">Grupo Marista</span><br><span class="c-muted">LAN/WAN infrastructure, access policies, and enterprise workstation support.</span></div>
      <div class="cli-item-block"><span class="c-sin">[Feb 2016 — Dec 2017]</span> <strong>IT Support Assistant (Intern)</strong> @ <span class="c-cos">Continental</span><br><span class="c-muted">Manufacturing plant &amp; corporate IT support, industrial data collectors, global compliance, and social computer donation initiatives.</span></div>
      <div class="cli-item-block"><span class="c-cos">[Jan 2015 — Dec 2015]</span> <strong>IT Support Assistant (Intern)</strong> @ <span class="c-cos">Prefeitura Municipal de Carambeí</span><br><span class="c-muted">Public management systems, routers/switches, and backup routines.</span></div>
    `,
    cliStack: `
      <div><span class="c-sin">Data &amp; BI:</span> SQL, PostgreSQL, NoSQL, MongoDB, Power BI, Advanced Excel</div>
      <div><span class="c-cos">BPM, Governance &amp; ERP:</span> As-Is / To-Be Process Modeling, Process Optimization, ITSM / ITIL, SLA / KPI Management, SAP MM</div>
      <div><span class="c-gold">Infrastructure &amp; Networks:</span> Windows &amp; Linux Administration, Server Virtualization, Network Security, IoT, TCP/IP &amp; Cloud</div>
      <div><span class="c-tan">Web &amp; Programming:</span> JavaScript, Python, Node.js, Angular, React, REST APIs</div>
    `,
    cliEducation: `
      <div class="cli-item-block"><span class="c-cos">[2022 – Present | In Progress]</span> <strong>B.Tech in Management Processes</strong><br><span class="c-muted">Focus: Business Analytical Intelligence, Process Modeling &amp; Optimization, Governance &amp; Compliance.</span></div>
      <div class="cli-item-block"><span class="c-sin">[2022 – 2024 | Completed]</span> <strong>Postgraduate Specialization in Computer Networks</strong><br><span class="c-muted">Focus: Corporate Network Architecture, Security, Protocols &amp; High-Availability IT Infrastructure.</span></div>
      <div class="cli-item-block"><span class="c-sin">[2015 – 2017 | Completed]</span> <strong>B.Tech in Systems Analysis &amp; Development</strong><br><span class="c-muted">Focus: Software Engineering, Web Systems Architecture, SQL Databases &amp; Information Security.</span></div>
      <div class="cli-item-block"><span class="c-gold">[Certifications &amp; Languages]</span> English Language Studies (CCAA — In Progress) • Excellence in Customer Service (V2 Consulting, 02/2021)</div>
    `,
    cliArchitectures: `
      <div><span class="c-gold">Architectures | Infrastructures | Automations</span></div>
      <div>• <span class="c-cos">DICOM Gateway Simulation Architecture</span> — Docker, Python (pydicom), DCMTK &amp; Orthanc PACS in Linux/WSL2.</div>
      <div>• <span class="c-cos">Agroindustrial Network Segmentation &amp; IaC Lab</span> — Terraform, Ansible, Docker &amp; Bash smoke tests across HQ, Operational Unit &amp; OT zones.</div>
      <div>• <span class="c-cos">Web Scraper Binotto</span> — FastAPI, Playwright, httpx, BeautifulSoup4 &amp; CSV/XLSX/HTML exports.</div>
      <div>• <span class="c-cos">Cisco Packet Tracer Simulations</span> — Routing, switching, VLANs, wireless &amp; IoT labs (use <span class="c-sin">goto packettracer</span> or <span class="c-sin">goto architectures</span>).</div>
    `,
    cliMicroProjects: `
      <div class="cli-item-block"><span class="c-cos">1. GLB Asset Inspector</span> — Browser 3D viewer for GLTF/GLB models with Three.js and WebGL.<br>Repo: <a href="https://github.com/binootto/glbviewer3d" target="_blank" rel="noopener noreferrer">https://github.com/binootto/glbviewer3d</a> • Demo: <a href="https://binootto.github.io/glbviewer3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/glbviewer3d/</a></div>
      <div class="cli-item-block"><span class="c-sin">2. Interactive CLI Portfolio</span> — macOS-style dark terminal built with React, TypeScript, and mini-Python evaluator.<br>Repo: <a href="https://github.com/binootto/binootto.github.io" target="_blank" rel="noopener noreferrer">https://github.com/binootto/binootto.github.io</a> • App: <a href="https://binootto.github.io/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/</a></div>
      <div class="cli-item-block"><span class="c-tan">3. Ibitiraquire 3D Terrain &amp; Trail Lab</span> — Interactive 3D terrain and trail stages viewer.<br>Demo: <a href="https://binootto.github.io/ibitiraquire-3d-viewer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d-viewer/</a> • STL: <a href="https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">Download STL</a></div>
      <div class="cli-item-block"><span class="c-cos">4. MacCleanOrganizer</span> — Python desktop file organizer with dark macOS Terminal-inspired UI (CustomTkinter).<br>Repo: <a href="https://github.com/binootto/MacCleanOrganizer" target="_blank" rel="noopener noreferrer">https://github.com/binootto/MacCleanOrganizer</a> • Site: <a href="https://binootto.github.io/MacCleanOrganizer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/MacCleanOrganizer/</a></div>
      <div class="cli-item-block"><span class="c-sin">5. Real-Time Chat App</span> — Node.js &amp; WebSockets chat with rooms, user lists, timestamps, and geolocation.<br>Repo: <a href="https://github.com/Binotto/chat-app" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/chat-app</a> • Site: <a href="https://binootto.github.io/chat-app/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/chat-app/</a></div>
      <div class="cli-item-block"><span class="c-cos">6. Task Manager API</span> — Multi-user Node.js / Express REST API with models, routers, tests, and SendGrid mock.<br>Repo: <a href="https://github.com/Binotto/task-manager-api" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/task-manager-api</a> • Site: <a href="https://binootto.github.io/taskmngapi/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/taskmngapi/</a></div>
      <div class="cli-item-block"><span class="c-gold">7. Choices App</span> — Modular React decision app with react-modal, SCSS, Webpack/Babel, and Express.<br>Repo: <a href="https://github.com/Binotto/choices-app" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/choices-app</a> • Site: <a href="https://binootto.github.io/choicesapp/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/choicesapp/</a></div>
      <div class="cli-item-block"><span class="c-tan">8. Steam Deals Monitor Bot — Interactive HUD</span> — Interactive HUD for tracking Steam game deals, discounts, and alerts.<br>Repo: <a href="https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD" target="_blank" rel="noopener noreferrer">https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD</a> • Site: <a href="https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/</a></div>
    `,
    cliWoodworking3d: `<div class="cli-item-block"><span class="c-cos">1. Industrial Workstation (Standing Desk 3D)</span> — 2.30 m × 0.60 m × 1.03 m • 12.5 cm clearance (6 feet) • 4.2 cm solid Garapeira Amarela &amp; Cedrilho Vermelho top • 30×30 mm galvanized steelon frame + matte black &amp; satin red automotive paint.<br>Site: <a href="https://binootto.github.io/standingdesk3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/standingdesk3d/</a> • Repo: <a href="https://github.com/binootto/standingdesk3d" target="_blank" rel="noopener noreferrer">https://github.com/binootto/standingdesk3d</a></div><br><div class="cli-item-block"><span class="c-cos">2. Jatobá &amp; Roxinho Bench (Banco Jatobá &amp; Roxinho 3D)</span> — 1.32 m × 1.00 m × 0.82 m • 7.8 cm clearance • 22.3 cm seat height • Jatobá frame + Roxinho slats/planks + 4× 52 mm orange PU casters + optional 1.23 m Acquablock Karsten Palmares Bege upholstery.<br>Site: <a href="https://binootto.github.io/BancoJatobaRoxinho/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/BancoJatobaRoxinho/</a> • Repo: <a href="https://github.com/binootto/BancoJatobaRoxinho" target="_blank" rel="noopener noreferrer">https://github.com/binootto/BancoJatobaRoxinho</a></div>`,
    cliTechDocs: `
      <div class="cli-item-block"><span class="c-sin">[Infrastructure Analyst]</span> <strong>04 Network &amp; Connectivity Diagnostic Checklist</strong> — <a href="https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade" target="_blank" rel="noopener noreferrer">https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade</a></div>
      <div class="cli-item-block"><span class="c-sin">[Infrastructure Analyst]</span> <strong>05 Operational Flow &amp; Architecture</strong> — <a href="https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional" target="_blank" rel="noopener noreferrer">https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional</a></div>
      <div class="cli-item-block"><span class="c-sin">[Infrastructure Analyst]</span> <strong>06 Baseline Hardening &amp; Audit Playbook</strong> — <a href="https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico" target="_blank" rel="noopener noreferrer">https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico</a></div>
      <div class="cli-item-block"><span class="c-cos">[Support Analyst]</span> <strong>Sustainment Pre-Analysis Document</strong> — <a href="https://github.com/binootto/DocPreAnalise" target="_blank" rel="noopener noreferrer">https://github.com/binootto/DocPreAnalise</a></div>
      <div class="cli-item-block"><span class="c-cos">[Support Analyst]</span> <strong>01 N2 / N3 Triage &amp; Diagnostic Playbook</strong> — <a href="https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3" target="_blank" rel="noopener noreferrer">https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3</a></div>
      <div class="cli-item-block"><span class="c-cos">[Support Analyst]</span> <strong>02 Escalation Matrix &amp; Handover</strong> — <a href="https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover" target="_blank" rel="noopener noreferrer">https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover</a></div>
      <div class="cli-item-block"><span class="c-cos">[Support Analyst]</span> <strong>03 Known Error Database (KEDB)</strong> — <a href="https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB" target="_blank" rel="noopener noreferrer">https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB</a></div>
      <div class="cli-item-block"><span class="c-tan">[Deployment / Integrations Analyst]</span> <strong>07 Deployment Plan, Schedule &amp; Go-Live</strong> — <a href="https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive" target="_blank" rel="noopener noreferrer">https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive</a></div>
    `,
    cliPlayground: `
      <div class="cli-item-block"><span class="c-cos">1. Masmorra (Puzzle)</span> — Dungeon logic puzzle built for the browser.<br>Launch: <a href="https://binootto.github.io/masmorra/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/masmorra/</a></div>
      <div class="cli-item-block"><span class="c-sin">2. Pico Paraná (Adventure)</span> — Climb the highest peak in Southern Brazil.<br>Launch: <a href="https://binootto.github.io/ibitiraquire-3d-viewer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d-viewer/</a></div>
      <div class="cli-item-block"><span class="c-cos">3. Guardiã das Araucárias (Ecological Game)</span> — Adventure in Paraná's araucaria pine forests.<br>Launch: <a href="https://binootto.github.io/guardia-das-araucarias/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/guardia-das-araucarias/</a></div>
      <div class="cli-item-block"><span class="c-tan">4. Assistente Mágico 3D (WebGL)</span> — Interactive 3D arcane grimoire &amp; assistant.<br>Launch: <a href="https://binootto.github.io/assistente-magico-3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/assistente-magico-3d/</a></div>
      <div class="cli-item-block"><span class="c-sin">5. Ibitiraquire 3D Viewer (WebGL)</span> — 3D mountain terrain elevation explorer.<br>Launch: <a href="https://binootto.github.io/ibitiraquire-3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d/</a></div>
      <div class="cli-item-block"><span class="c-gold">6. Radar de Frequência (Signal Lab)</span> — Real-time harmonic waveform &amp; audio analyzer.<br>Launch: <a href="https://binootto.github.io/radar-frequencia/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/radar-frequencia/</a></div>
      <div class="cli-item-block"><span class="c-tan">7. Malenia ASCII (ASCII Art)</span> — ASCII art tribute of Malenia from Elden Ring.<br>Launch: <a href="https://binootto.github.io/MaleniaASCII/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/MaleniaASCII/</a></div>
    `,
    cliTopography: `
      <div><span class="c-gold">3D Topography // STL</span></div>
      <div class="cli-item-block"><span class="c-cos">Ibitiraquire 3D (ibitiraquire.stl)</span> — STL topographic mesh model of Serra do Ibitiraquire (PR) hosted in binootto/ibitiraquire3d.<br>GitHub: <a href="https://github.com/binootto/ibitiraquire3d/blob/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">ibitiraquire.stl</a> • RAW: <a href="https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">Download STL</a> • Repo: <a href="https://github.com/binootto/ibitiraquire3d" target="_blank" rel="noopener noreferrer">binootto/ibitiraquire3d</a></div>
    `,
    cliContact: `
      <div>• <span class="c-cos">Phone / WhatsApp:</span> <a href="https://web.whatsapp.com/send?phone=5542999095468" target="_blank" rel="noopener noreferrer">+55 (42) 99909-5468</a></div>
      <div>• <span class="c-sin">LinkedIn:</span> <a href="https://www.linkedin.com/in/matheus-binotto-b944622ba/" target="_blank" rel="noopener noreferrer">linkedin.com/in/matheus-binotto-b944622ba</a></div>
      <div>• <span class="c-sin">GitHub:</span> <a href="https://github.com/Binotto" target="_blank" rel="noopener noreferrer">github.com/Binotto</a></div>
      <div>• <span class="c-tan">Gaming &amp; Gameplays (YouTube):</span> <a href="https://www.youtube.com/@binottera" target="_blank" rel="noopener noreferrer">youtube.com/@binottera</a></div>
      <div>• <span class="c-tan">Photography &amp; Drone:</span> <a href="https://www.instagram.com/shotsbybinotto/" target="_blank" rel="noopener noreferrer">@shotsbybinotto</a></div>
    `,
    cliSudoHire: `
      <div><span class="c-cos">[sudo] password for recruiter: ********</span></div>
      <div><span class="c-sin">✔ Permission granted!</span> Initializing hiring protocol for <span class="c-gold">Luiz Matheus Binotto</span>...</div>
      <div style="margin-top:4px;">• Analytical mindset + 10+ years across Healthcare SaaS, B2B FinTech/Insurance &amp; IT Infrastructure: <span class="c-cos">VERIFIED</span></div>
      <div>• Ready to optimize processes, query complex SQL, and ship resilient solutions: <span class="c-cos">CONFIRMED</span></div>
      <div style="margin-top:6px;">Direct channels unlocked → <a href="https://web.whatsapp.com/send?phone=5542999095468" target="_blank" rel="noopener noreferrer">WhatsApp Web (+55 42 99909-5468)</a> • <a href="https://www.linkedin.com/in/matheus-binotto-b944622ba/" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a> • <a href="https://github.com/Binotto" target="_blank" rel="noopener noreferrer">GitHub</a></div>
    `,
    cliCoffee: `
      <div class="cli-ascii">      (  )   (   )  )
       ) (   )  (  (
       ( )  (    ) )
       _____________
      &lt;_____________&gt; ___
      |             |/ _ \\
      |   COFFEE    | | | |
      |    200 OK   |_| |_|
      |             |\\___/
      \\_____________/</div>
      <div><span class="c-gold">System Status:</span> Turning caffeine into clean SQL queries, As-Is/To-Be workflows, and resilient web apps since 2015. ☕⚡</div>
    `,
    cliMatrixOn: `<span class="c-cos">Wake up, Neo...</span> Matrix theme enabled. Type <span class="c-cos">matrix</span> again to restore standard theme.`,
    cliMatrixOff: `<span class="c-sin">Disconnected from the Matrix.</span> Standard cyberpunk glass theme restored.`,
    cliPythonBanner: `<span class="c-gold">Python 3.12.0 (Browser Sandbox REPL)</span> — Try math expressions like <span class="c-cos">2 + 2</span>, <span class="c-cos">8 * (4 + 3)</span>, or <span class="c-cos">print("Hello!")</span>. Type <span class="c-tan">exit()</span> to return.`,
    cliPythonExit: `<span class="c-muted">Exited Python interactive console.</span>`,
    cliRmRfAlert: `<span class="c-tan">⚠️ CRITICAL ALERT: Deleting system files...</span>`,
    cliRmRfJoke: `Oops... Just kidding! 😉 Rebuilding structure...`,
    cliRmRfRestored: `<span class="c-cos">[✔] System 100% restored!</span>`,
    cliGotoUsage: `Usage: <span class="c-cos">goto &lt;section&gt;</span> — Available sections: <span class="c-sin">home</span>, <span class="c-sin">experience</span>, <span class="c-sin">stack</span>, <span class="c-sin">architectures</span>, <span class="c-sin">utilitytools</span>, <span class="c-sin">woodworking3d</span>, <span class="c-sin">docs</span>, <span class="c-sin">gamedev</span>, <span class="c-sin">topography</span>, <span class="c-sin">contact</span>.`,
    cliGotoSuccess: (sec: string) => `Navigating to <span class="c-cos">${sec}</span>...`,
    cliNotFound: (cmd: string) => `Command not found: <span class="c-tan">${cmd}</span>. Type <span class="c-cos">help</span> to see available commands.`,
  },
  pt: {
  archTag: '03A // Arquiteturas, Infraestruturas & Automações',
  archHeading: 'Arquiteturas | Infraestruturas | Automações',
  archSubtitle: 'Arquiteturas práticas de infraestrutura, laboratórios IaC, automações e simulações interativas.',
  archProjects: [
      {
        title: 'Arquitetura de Simulação de Gateway DICOM',
        badge: 'DICOM / PACS / DOCKER',
        summary: 'Simulação conteinerizada de gateway de imagem médica no Linux/WSL2 com Docker, Docker Compose, Python (pydicom), DCMTK (storescu/storescp) e Orthanc PACS.',
        stack: ['Docker', 'Python / pydicom', 'DCMTK & Orthanc', 'WSL2'],
        url: 'https://github.com/binootto/DICOM-GATEWAY-SIMULATION-ARCHITECTURE-WSL2',
        cta: 'Ver Repositório',
        siteUrl: 'https://binootto.github.io/DICOM-GATEWAY-SIMULATION-ARCHITECTURE-WSL2/',
        siteCta: 'Abrir Site',
        variant: '',
      },
      {
        title: 'Segmentação de Rede Agroindustrial, Hardening & IaC',
        badge: 'TERRAFORM / ANSIBLE / IAC',
        summary: 'Laboratório ponta a ponta com provisionamento declarativo (Terraform), hardening/baseline (Ansible), validação e smoke test em Bash e segmentação por zonas (Matriz, Unidade Operacional e zona OT isolada com internal = true), incluindo tratamento de bloqueio de WAN na zona OT (ignored=1) e quoting no baseline.conf.',
        stack: ['Terraform', 'Ansible', 'Docker', 'Bash / Smoke Test'],
        url: 'https://github.com/binootto/infra-agro-iac',
        cta: 'Ver Repositório',
        siteUrl: 'https://binootto.github.io/infra-agro-iac/',
        siteCta: 'Abrir Site',
        variant: 'green',
      },
      {
        title: 'Web Scraper Binotto',
        badge: 'PYTHON / FASTAPI / PLAYWRIGHT',
        summary: 'Coletor e app local (ex.: 127.0.0.1:8000 no WSL2) com Python (.venv, pip), FastAPI, Uvicorn, Pydantic, httpx assíncrono, Playwright (Chromium headless com bloqueio opcional de mídia), BeautifulSoup4 com lxml, exportação em CSV (UTF-8 com BOM), XLSX (openpyxl) e HTML bruto, HTML5, CSS3, JavaScript, Jinja2 e validação de URLs públicas.',
        stack: ['Python / FastAPI', 'Playwright & httpx', 'BeautifulSoup4 / lxml', 'CSV / XLSX / Jinja2'],
        url: 'https://github.com/binootto/webscrapperbinotto',
        cta: 'Ver Repositório',
        siteUrl: 'https://binootto.github.io/webscrapperbinotto/',
        siteCta: 'Abrir Site',
        variant: 'magenta',
      },
  ],
    resumePill: 'Currículo Interativo',
    navHome: 'Início',
    navExperience: 'Experiência',
    navStack: 'Stack & Formação',
    navArchitectures: 'Arquiteturas | Infraestruturas | Automações',
    navPlayground: 'GAME DEV',
    navContact: 'Contato',
    heroLocation: 'Luiz Matheus Binotto • Ponta Grossa, PR, Brasil',
    heroLine1: 'Você agora está,',
    heroLine2: 'curioso.',
    heroLine3: 'sinta-se à vontade para continuar',
    btnExploreText: 'Explorar Experiência',
    btnStackText: 'Stack & Formação',
    btnCliText: 'Terminal',
    expTag: '01 // Linha do Tempo Profissional',
    experienceHeading: 'Experiência Profissional',
    expSubtitle:
      'Trajetória completa abrangendo ecossistemas conectados de saúde em nuvem (Medcloud), plataformas financeiras e de corretagem de seguros B2B (Quiver / Dimensa TOTVS), mapeamento de processos As-Is/To-Be, desenvolvimento web full-stack e operações de TI industrial.',
    stackTag: '02 // Competências & Formação',
    stackHeading: 'Stack & Educação',
    stackSubtitle:
      'Formação acadêmica multidisciplinar em Análise e Desenvolvimento de Sistemas, Processos Gerenciais e Redes de Computadores aliada a dados, governança e desenvolvimento.',
    microTag: '02b // Aplicações, Ferramentas & Casos de Sustentação',
    microHeading: 'Vibe Coding',
    microSubtitle:
      'Ferramentas enxutas, Desktop Apps, visualizadores 3D/2D e aplicações leves no navegador focadas em prototipagem ágil e utilidade prática.',
    woodwork3dTag: '02b-2 // Projetos Interativos de Marcenaria Industrial em 3D',
    woodwork3dHeading: 'Marcenaria 3D',
    woodwork3dSubtitle: 'Modelos 3D interativos de marcenaria sob medida unindo madeiras nobres, metalon galvanizado e dimensões reais de oficina.',
    woodwork3dItems: [
      {
        title: 'Estação de Trabalho Industrial (Standing Desk 3D)',
        badge: '2,30m × 0,60m × 1,03m // 3D WEB',
        summary: 'Estação de trabalho industrial (standing desk / bancada-aparador robusta) com 2,30 m × 0,60 m × 1,03 m, vão livre de 12,5 cm sobre 6 pés, tampo maciço de 4,2 cm em Garapeira Amarela e Cedrilho Vermelho, metalon galvanizado 30×30 mm e pintura automotiva preto fosco com vermelho industrial acetinado.',
        specs: [
          { label: 'Dimensões', value: '2,30 m × 0,60 m × 1,03 m' },
          { label: 'Vão e Pés', value: '12,5 cm • 6 pés (4 cantos + 2 centrais)' },
          { label: 'Tampo Maciço', value: '4,2 cm com projeção perimetral' },
          { label: 'Estrutura', value: 'Metalon galvanizado 30×30 mm + chapas' },
        ],
        modules: [
          'Nível superior: 3 gavetas largas lado a lado sob o tampo com puxadores tubulares retos em metalon preto fosco.',
          'Nível inferior — Esquerda: portas duplas de abrir com moldura preta fosca, trinco superior central, puxadores verticais internos e tela metálica expandida losangular revelando prateleira em madeira.',
          'Nível inferior — Centro: 2 gavetas menores empilhadas verticalmente com frentes em madeira nobre e puxadores tubulares pretos.',
          'Nível inferior — Direita: portas duplas estilo contêiner marítimo (chapa corrugada em alto-relevo) em vermelho automotivo acetinado, 4 dobradiças externas, 2 barras verticais centrais e trava horizontal em aço galvanizado.',
          'Laterais híbridas: faixa superior em madeira nobre alinhada às gavetas + faixa inferior recuada em chapa preta fosca com 2 barras verticais de metalon formando 3 vãos em relevo.',
        ],
        materials: ['Garapeira Amarela', 'Cedrilho Vermelho', 'Metalon Galvanizado 30×30', 'Preto Fosco & Vermelho Acetinado'],
        siteUrl: 'https://binootto.github.io/standingdesk3d/',
        siteCta: 'Abrir Site 3D',
        url: 'https://github.com/binootto/standingdesk3d',
        cta: 'Ver Repositório',
        variant: '',
      },
      {
        title: 'Banco de Jatobá e Roxinho (Banco Jatobá & Roxinho 3D)',
        badge: '1,32m × 1,00m × 0,82m // 3D WEB',
        summary: 'Banco / sofá baixo sobre rodízios unindo estrutura maciça em Jatobá (laterais de 14,5 cm × 4,2 cm, 3 longarinas, quadro inclinado do encosto) e ripas/pranchas em Roxinho roxo-violeta (6 ripas no assento e 4 pranchas no encosto com parafusos pretos e arruela), 4 rodízios giratórios pretos com rodas PU laranja de 52 mm (7,8 cm de vão livre, 22,3 cm de altura estrutural do assento) e estofado opcional sob medida de 1,23 m em Acquablock Karsten Palmares Bege com vivo fendi e 2 almofadas lombares verde-oliva/musgo.',
        specs: [
          { label: 'Dimensões', value: '1,32 m × 1,00 m × 0,82 m' },
          { label: 'Vão e Assento', value: '7,8 cm livre • 22,3 cm estrutural' },
          { label: 'Rodízios (4×)', value: 'PU laranja 52 mm + núcleo preto' },
          { label: 'Estofado (Opc.)', value: '1,23 m • 13 cm assento + 11,5 cm encosto (~10°)' },
        ],
        modules: [
          'Estrutura em Jatobá: base perimetral (laterais de 14,5 cm de altura × 4,2 cm de espessura, travessas frontal e traseira), 3 longarinas internas, moldura inclinada do encosto (~10°) e travessas traseiras.',
          'Assento e encosto em Roxinho: 6 ripas espaçadas no assento e 4 pranchas horizontais largas no encosto em madeira púrpura/violeta com variação tonal orgânica e parafusos pretos com arruela.',
          'Rodízios industriais: 4 conjuntos giratórios em aço preto fosco parafusados nos cantos inferiores, garfos articulados e rodas em poliuretano laranja de 52 mm com núcleo preto.',
          'Estofado opcional sob medida: 1,23 m de largura interna com colchão de 13 cm, almofadão de encosto de 11,5 cm (~10°), tecido Acquablock Karsten Palmares Bege impermeável, vivo em linho bege fendi, 3 gomos verticais e 2 almofadas lombares verde-oliva/musgo.',
        ],
        materials: ['Madeira Jatobá', 'Madeira Roxinho', 'Rodízios PU Laranja 52mm', 'Acquablock Karsten Palmares Bege'],
        siteUrl: 'https://binootto.github.io/BancoJatobaRoxinho/',
        siteCta: 'Abrir Site 3D',
        url: 'https://github.com/binootto/BancoJatobaRoxinho',
        cta: 'Ver Repositório',
        variant: 'green',
      },    ],
    docsTag: '02c // Governança, Runbooks & Modelos Operacionais',
    docsHeading: 'Documentos Técnicos',
    docsSubtitle:
      'Dossiês técnicos padronizados, checklists de diagnóstico e roteiros de implantação separados por Analista de Infraestrutura, Analista de Suporte e Analista de Implantação/Integrações.',
    docsAllTracksLabel: 'Todas as Frentes (8)',
    playgroundTag: '03 // Experimentos & Jogos Interativos',
    playgroundHeading: 'Jogos & Experimentos',
    playgroundSubtitle:
      'Minijogos de navegador, experiências 3D em WebGL, puzzles e analisadores interativos hospedados no GitHub Pages.',
    contactTag: '04 // Canais Diretos',
    contactHeading: 'Contato & Conexões',
    contactSubtitle:
      'Residente em Ponta Grossa, PR, Brasil — Dupla Cidadania (Alemã / Europeia e Brasileira). Aberto a oportunidades em Análise de Sistemas, Otimização de Processos, Governança de TI e Produção Visual Criativa.',
    pauseLabel: 'Pausar',
    playLabel: 'Iniciar',
    focusLabel: 'Foco Fundo',
    toastPhone: 'Telefone copiado para a área de transferência: ',
    toastWhatsapp: 'Abrindo WhatsApp Web (+55 42 99909-5468)...',
    toastVcf: 'Arquivo Luiz_Matheus_Binotto.vcf baixado',
    toastFocus: 'Modo Foco ativo — arraste o ponto no círculo trigonométrico',
    toastAlien: '🛸 Feixe ativado — abrindo Contato!',
    toastJupiter: '🪐💥 JÚPITER ESTILHAÇADO!',
    toastBigBang: '💥 SINGULARIDADE 25.0x ATINGIDA — BIG BANG!',
    experiences: [
{
        title: 'Analista de Suporte Técnico Pleno',
        period: 'Ago 2020 — Mai 2026',
        company: 'Dimensa / TOTVS • Remoto (São Paulo, SP)',
        accent: 'var(--accent-cos)',
        highlight: true,
        periodStyle: {
          color: 'var(--accent-cos)',
          background: 'rgba(0, 255, 136, 0.12)',
          borderColor: 'rgba(0, 255, 136, 0.3)',
        },
        bullets: [
          <>Suporte técnico e consultivo especializado para plataformas B2B financeiras e de seguros de missão crítica (N1/N2), com domínio funcional e técnico nos ecossistemas <strong>Quiver Plus</strong>, <strong>Quiver MAX</strong>, <strong>Quiver IN</strong> e <strong>Quiver Virtual</strong>.</>,
          <>Diagnóstico e estabilização dos fluxos operacionais de corretagem — ciclo de apólices e propostas, processamento automatizado de arquivos de seguradoras (<em>baixa automática</em>), conciliação e repasse de comissões, sinistros, CRM, portais digitais e integrações de <em>Multicálculo</em> — reduzindo retrabalho operacional.</>,
          <>Condução de mapeamento de processos <strong>As-Is / To-Be</strong>, levantamento de requisitos e eliminação de gargalos para alinhar regras do sistema à operação das corretoras.</>,
          <>Desenvolvimento de queries complexas em <strong>SQL</strong> para isolar falhas em produção, auditar regras de negócio e comissionamento, gerar relatórios operacionais e executar saneamento seguro de dados.</>,
          <>Condução de marcos de implantação e operação assistida em <em>Go-Live</em>, assegurando estabilidade pós-virada e capacitando usuários dos sistemas e usuários-chave nas rotinas diárias.</>,
          <>Estruturação de documentação técnica, playbooks, dicionários de dados e base de conhecimento sob governança <strong>ITSM / ITIL</strong> para agilizar diagnósticos e cumprimento de SLAs.</>,
        ],
        tags: [
          'Quiver Plus / MAX / IN / Virtual',
          'Corretagem de Seguros & Multicálculo',
          'Mapeamento As-Is / To-Be',
          'Diagnóstico SQL em Produção',
          'Go-Live ERP & Treinamento',
          'Governança ITSM / ITIL',
        ],
      },
{
        title: 'Desenvolvedor de Sistemas Júnior',
        period: 'Jul 2019 — Out 2019',
        company: 'Minhas Audiências • Ponta Grossa, PR',
        accent: 'var(--accent-sin)',
        highlight: false,
        periodStyle: {},
        bullets: [
          <>Desenvolvimento full-stack de novas funcionalidades e correção de incidentes em plataforma web SaaS jurídica utilizando <strong>Node.js</strong> no back-end e <strong>AngularJS</strong> no front-end.</>,
          <>Modelagem de documentos, otimização de consultas e manutenção da integridade e consistência de dados em coleções <strong>MongoDB</strong> (NoSQL).</>,
          <>Construção, integração e manutenção de <strong>APIs RESTful</strong>, conduzindo entregas e diagnósticos ponta a ponta entre os ambientes de homologação e produção.</>,
        ],
        tags: ['Node.js', 'AngularJS', 'MongoDB', 'APIs REST'],
      },
{
        title: 'Analista de Suporte Técnico Júnior',
        period: 'Set 2018 — Abr 2019',
        company: 'Medcloud • Ponta Grossa, PR',
        accent: 'var(--accent-tan)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-tan)',
          background: 'rgba(255, 0, 127, 0.1)',
          borderColor: 'rgba(255, 0, 127, 0.25)',
        },
        bullets: [
          <>Apoio à <strong>implantação de sistemas PACS</strong> e à estruturação/diagnóstico de <strong>fluxos DICOM em redes locais (LAN)</strong>, incluindo configuração de <em>AE Title</em>, portas/IP, testes de comunicação entre modalidades diagnósticas e servidores PACS e redução de falhas no envio de imagens.</>,
          <>Suporte técnico SaaS em nuvem e <strong>triagem de incidentes N1/N2</strong> para clínicas e hospitais em ambientes de alta disponibilidade.</>,
          <>Investigação de falhas de conectividade, inconsistências cadastrais e monitoramento de integrações web para evitar interrupções no fluxo clínico e operacional.</>,
          <>Condução de onboarding e treinamentos práticos para usuários dos sistemas, promovendo adoção fluida e redução de chamados recorrentes.</>,
        ],
        tags: ['Implantação PACS', 'Fluxos DICOM & Rede Local', 'SaaS Cloud & Triagem N1/N2', 'Treinamento de Usuários'],
      },
{
        title: 'Suporte de TI Júnior',
        period: 'Abr 2018 — Set 2018',
        company: 'Grupo Marista • Ponta Grossa, PR',
        accent: 'var(--accent-gold)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-gold)',
          background: 'rgba(255, 209, 102, 0.1)',
          borderColor: 'rgba(255, 209, 102, 0.26)',
        },
        bullets: [
          <>Manutenção preventiva e corretiva em infraestrutura de TI, redes locais e remotas (<strong>LAN/WAN</strong>), servidores e ativos de rede para garantir continuidade operacional.</>,
          <>Administração de contas de usuários, permissões de diretório e políticas de controle de acesso em conformidade com normas institucionais de segurança da informação.</>,
          <>Atendimento técnico N1/N2 de hardware, estações de trabalho e softwares corporativos nos setores acadêmicos e administrativos, com padronização de máquinas e controle de ativos.</>,
          <>Apoio <strong>administrativo, logístico e técnico na organização de eventos e festividades estudantis</strong>, atuando na preparação de infraestrutura, conectividade, recursos audiovisuais e suporte operacional presencial.</>,
        ],
        tags: ['Redes LAN / WAN', 'Gestão de Acessos', 'Ciclo de Vida de Ativos', 'Operações & Eventos Institucionais'],
      },
{
        title: 'Assistente de Suporte de TI (Estágio)',
        period: 'Fev 2016 — Dez 2017',
        company: 'Continental • Ponta Grossa, PR',
        accent: 'var(--accent-sin)',
        highlight: false,
        periodStyle: {},
        bullets: [
          <>Suporte técnico N1/N2 para operações industriais de fábrica e escritórios corporativos, abrangendo desktops, notebooks, coletores de dados industriais e imagens de SO.</>,
          <>Apoio no monitoramento de rede de chão de fábrica, cabeamento estruturado e conectividade de terminais sob rigorosa governança global e auditoria de TI.</>,
          <>Criação e estruturação de <strong>projetos sociais para doação de computadores</strong>, conduzindo triagem de hardware, sanitização segura de dados, preparação de imagens de SO e destinação de equipamentos a instituições da comunidade.</>,
        ],
        tags: ['Suporte Industrial & Corporativo', 'Redes & Cabeamento', 'Compliance & Auditoria Global', 'Projetos Sociais & Inclusão Digital'],
      },
{
        title: 'Assistente de Suporte de TI (Estágio)',
        period: 'Jan 2015 — Dez 2015',
        company: 'Prefeitura Municipal de Carambeí • Carambeí, PR',
        accent: 'var(--accent-cos)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-cos)',
          background: 'rgba(0, 255, 136, 0.1)',
          borderColor: 'rgba(0, 255, 136, 0.25)',
        },
        bullets: [
          <>Suporte a sistemas integrados de gestão pública, infraestrutura de rede local (roteadores, switches e cabeamento estruturado), controle de permissões e rotinas diárias de backup para garantir continuidade e integridade dos dados.</>,
          <>Atendimento técnico N1/N2 de hardware, sistemas operacionais e ferramentas de produtividade para servidores públicos de diversas secretarias.</>,
        ],
        tags: ['Sistemas de Gestão Pública', 'Roteadores & Switches', 'Rotinas de Backup & Acesso'],
      }
    ],
    stackSection: {
      skillsTitle: 'Stack Técnica & Habilidades',
      skillsBadge: 'Competências',
      skillGroups: [
        {
          label: 'Dados, Bancos de Dados & Business Intelligence',
          chips: ['SQL', 'PostgreSQL', 'NoSQL', 'MongoDB', 'Power BI', 'Excel Avançado'],
        },
        {
          label: 'Gestão de Processos (BPM), Governança & ERP',
          chips: ['Modelagem As-Is / To-Be', 'Otimização de Processos', 'ITSM / ITIL', 'Gestão de SLA / KPI', 'SAP MM'],
        },
        {
          label: 'Infraestrutura, Redes & Desenvolvimento Web',
          chips: [
            'Administração de Redes Windows & Linux',
            'Virtualização de Servidores',
            'Segurança em Redes',
            'Internet das Coisas (IoT)',
            'TCP/IP & Infraestrutura Cloud',
            'JavaScript',
            'Python',
            'Node.js',
            'Angular',
            'React',
            'APIs REST',
          ],
        },
      ],
      eduTitle: 'Formação Acadêmica',
      eduBadge: 'Graduações & Pós',
      degrees: [
        {
          degree: 'Graduação em Processos Gerenciais',
          period: '2022 – Presente',
          status: 'Em Andamento',
          ongoing: true,
          focusLabel: 'Foco Acadêmico:',
          focusText: 'Inteligência Analítica em Negócios, Modelagem e Otimização de Processos, Governança e Compliance.',
          highlightLabel: 'Destaque:',
          highlightText: 'Aplicação prática em Análise de Dados para tomada de decisão e melhoria de performance operacional.',
        },
        {
          degree: 'Especialização em Redes de Computadores',
          period: '2022 – 2024',
          status: 'Concluído',
          ongoing: false,
          focusLabel: 'Foco Acadêmico:',
          focusText: 'Arquitetura de Redes Corporativas, Segurança de Redes, Protocolos de Comunicação e Gerenciamento de Infraestrutura de TI.',
          highlightLabel: 'Destaque:',
          highlightText: 'Diagnóstico profundo de conectividade, análise de protocolos, mitigação de falhas de rede e garantia de disponibilidade de sistemas em ambientes de alta criticidade.',
        },
        {
          degree: 'Graduação em Análise e Desenvolvimento de Sistemas',
          period: '2015 – 2017',
          status: 'Concluído',
          ongoing: false,
          focusLabel: 'Foco Acadêmico:',
          focusText: 'Engenharia de Software, Arquitetura de Sistemas Web, Banco de Dados (SQL) e Segurança da Informação.',
          highlightLabel: 'Destaque:',
          highlightText: 'Diagnóstico de falhas em sistemas complexos, integração de aplicações e lógica de programação voltada para ambientes em nuvem e internet.',
        },
      ],
      addTitle: 'Educação Adicional',
      addBadge: 'Certificações',
      additional: [
        {
          title: 'Estudante de Inglês',
          meta: 'CCAA • Paraná, Brasil',
          status: 'Em Andamento',
          ongoing: true,
        },
        {
          title: 'Excelência no Atendimento ao Cliente (7 Horas)',
          meta: '7 Horas • 02/2021 • V2 Consulting',
          status: 'Certificado',
          ongoing: false,
        },
        {
          title: 'Agente de Desenvolvimento Socioambiental (200 Horas)',
          meta: '200 Horas • Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Sul (IFRS)',
          status: 'Certificado',
          ongoing: false,
        },
        {
          title: 'Gestão do Tempo e Produtividade (20 Horas)',
          meta: '20 Horas • Pontifícia Universidade Católica do Paraná (PUCPR)',
          status: 'Certificado',
          ongoing: false,
        },
        {
          title: 'H5P: Criação de Conteúdos Interativos (45 Horas)',
          meta: '45 Horas • Universidade Federal do Paraná (UFPR)',
          status: 'Certificado',
          ongoing: false,
        },
        {
          title: 'Hackaton Vida (48 Horas)',
          meta: '48 Horas • Universidade Estadual de Ponta Grossa (UEPG)',
          status: 'Certificado',
          ongoing: false,
        },
      ],
    },
    microProjects: [

      {
        title: 'Inspetor de Modelos GLB',
        badge: 'THREE.JS / GLTF',
        summary: 'Visualizador 3D no navegador para carregar, orbitar e iluminar modelos GLTF/GLB com Three.js e WebGL, publicado no GitHub Pages.',
        stack: ['Three.js', 'WebGL / GLB', 'TypeScript', 'GitHub Pages'],
        url: 'https://github.com/binootto/glbviewer3d',
        cta: 'Ver Repositório',
        siteUrl: 'https://binootto.github.io/glbviewer3d/',
        siteCta: 'Abrir Projeto',
        variant: 'green',
      },
      {
        title: 'Portfólio em Terminal Interativo',
        badge: 'TERMINAL / CLI',
        summary: 'Terminal escuro estilo macOS feito com React, TypeScript, HTML5 e CSS3, com atalhos (setas, Tab, Esc), navegação de seções e mini-interpretador Python.',
        stack: ['React', 'TypeScript', 'HTML5 / CSS3', 'Mini-Python'],
        url: 'https://github.com/binootto/binootto.github.io',
        cta: 'Ver Repositório',
        siteUrl: 'https://binootto.github.io/',
        siteCta: 'Abrir App',
        variant: 'magenta',
      },
      {
        title: 'Terreno 3D & Trilhas de Ibitiraquire',
        badge: '3D / STL / WEB',
        summary: 'Visualizador 3D das malhas STL e etapas do Pico Paraná e da Serra do Ibitiraquire com React, TypeScript, Three.js e WebGL no GitHub Pages.',
        stack: ['React & TypeScript', 'Three.js / STL', 'Topografia 3D', 'GitHub Pages'],
        url: 'https://binootto.github.io/ibitiraquire-3d-viewer/',
        cta: 'Abrir Projeto',
        siteUrl: 'https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl',
        siteCta: 'Baixar STL',
        variant: '',
      },
      {
        title: 'MacCleanOrganizer',
        badge: 'PYTHON / DESKTOP UI',
        summary: 'Organizador desktop escuro estilo Terminal do macOS em Python e CustomTkinter que varre a raiz, separa por extensão, evita sobrescrita e permite desfazer (undo).',
        stack: ['Python', 'CustomTkinter', 'Sistema de Arquivos', 'Undo Seguro'],
        url: 'https://github.com/binootto/MacCleanOrganizer',
        cta: 'Ver Repositório',
        siteUrl: 'https://binootto.github.io/MacCleanOrganizer/',
        siteCta: 'Abrir Site',
        variant: 'green',
      },
      {
        title: 'Aplicação de Chat em Tempo Real',
        badge: 'NODE.JS / WEBSOCKETS / FRONTEND',
        summary: 'Chat em tempo real (commits de 13/05 a 01/06/2019; chat-app-master.zip, 20 entradas, ~133 KB) com backend em src/index.js, src/utils/users.js e src/utils/messages.js e frontend estático em public/ (index.html, chat.html, css/styles.css, css/styles.min.css, img/chat.png e js/chat.js) para salas, lista de usuários, timestamps, localização, estados de formulário/botão, rolagem automática e página index.html de documentação visual.',
        stack: ['Node.js / WebSockets', 'JavaScript (src e public)', 'HTML5 / CSS3', 'GitHub Pages'],
        url: 'https://github.com/Binotto/chat-app',
        cta: 'Ver Repositório',
        siteUrl: 'https://binootto.github.io/chat-app/',
        siteCta: 'Abrir Site',
        variant: '',
      },
      {
        title: 'Task Manager API',
        badge: 'NODE.JS / EXPRESS / REST API',
        summary: 'API e app backend de tarefas multiusuário (primeiro commit em 27/04/2019; concentração até maio de 2019; ajustes no README.md em 2019 e 2021) separando app.js e index.js com pastas db, emails, middleware, models e routers, testes, fixtures e mock do SendGrid; ideal para fundamentos de CRUD backend e documentada no index.html e README.md.',
        stack: ['Node.js / Express', 'REST API & Testes', 'db / models / routers', 'GitHub Pages'],
        url: 'https://github.com/Binotto/task-manager-api',
        cta: 'Ver Repositório',
        siteUrl: 'https://binootto.github.io/taskmngapi/',
        siteCta: 'Abrir Site',
        variant: 'green',
      },
      {
        title: 'Choices App',
        badge: 'REACT / WEBPACK / EXPRESS',
        summary: 'App legado de escolhas/decisões para estudo (16 a 31 de maio de 2019; 128 commits) com componentes React (Header, Action, Options, Option, AddOption, Footer), react-modal, persistência, SCSS/normalize.css, Babel/Webpack (mini-css-extract-plugin), servidor Node/Express, histórico no Heroku, protótipos ES6+/React e plano de modernização.',
        stack: ['React & react-modal', 'SCSS & Webpack / Babel', 'Node.js / Express', 'GitHub Pages'],
        url: 'https://github.com/Binotto/choices-app',
        cta: 'Ver Repositório',
        siteUrl: 'https://binootto.github.io/choicesapp/',
        siteCta: 'Abrir Site',
        variant: '',
      },
      {
        title: 'Steam Deals Monitor Bot — Interactive HUD',
        badge: 'AUTOMAÇÃO / STEAM DEALS / HUD',
        summary: 'Interface HUD interativa e painel de monitoramento para acompanhar promoções, descontos e alertas de jogos da Steam em estilo telemetria.',
        stack: ['Steam Deals', 'Bot de Monitoramento', 'HUD Interativo', 'GitHub Pages'],
        url: 'https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD',
        cta: 'Ver Repositório',
        siteUrl: 'https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/',
        siteCta: 'Abrir Site',
        variant: 'magenta',
      },
    ],
    techDocTracks: [
      {
        id: 'infra',
        roleTitle: 'Analista de Infraestrutura',
        roleBadge: 'INFRA / REDES / SEGURANÇA',
        roleSummary:
          'Checklist de diagnóstico de rede e conectividade, arquitetura e fluxo operacional, e roteiro de auditoria e hardening básico.',
        docs: [
          {
            title: 'Checklist de Diagnóstico de Rede e Conectividade',
            badge: '04 // TI / REDES',
            summary:
              'Roteiro prático para validar resolução DNS, rotas, portas de firewall, latência/perda de pacotes e conectividade de rede.',
            deliverables: ['TCP/IP & DNS', 'Firewall & Portas', 'Latência & Pacotes', 'Checklist de Rede'],
            url: 'https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade',
            cta: 'Abrir Repositório',
            variant: '',
          },
          {
            title: 'Arquitetura e Fluxo Operacional',
            badge: '05 // TI / ARQUITETURA',
            summary:
              'Visão estruturada da comunicação entre componentes, fluxos operacionais, dependências e pontos de falha/contingência.',
            deliverables: ['Fluxo Operacional', 'Arquitetura', 'Dependências', 'Contingência'],
            url: 'https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional',
            cta: 'Abrir Repositório',
            variant: '',
          },
          {
            title: 'Roteiro de Auditoria e Hardening Básico',
            badge: '06 // TI / HARDENING',
            summary:
              'Guia de verificação para auditoria operacional, endurecimento de acessos, exposição de serviços, backups e higiene de configuração.',
            deliverables: ['Auditoria Operacional', 'Hardening Básico', 'Backups & Higiene', 'Segurança'],
            url: 'https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico',
            cta: 'Abrir Repositório',
            variant: '',
          },
        ],
      },
      {
        id: 'support',
        roleTitle: 'Analista de Suporte',
        roleBadge: 'SUSTENTAÇÃO / N2-N3 / ITSM',
        roleSummary:
          'Documento de pré-análise de sustentação, roteiro de diagnóstico e triagem N2/N3, matriz de escalonamento/handover e base de erros conhecidos (KEDB).',
        docs: [
          {
            title: 'Documento de Pré-Análise (Sustentação)',
            badge: 'SUSTENTAÇÃO / PRÉ-ANÁLISE',
            summary:
              'Documento de pré-análise utilizado no departamento de sustentação para estruturar triagem de chamados, investigação de causa raiz, escopo de impacto e passagem de bastão na resolução.',
            deliverables: ['Triagem de Chamados', 'Causa Raiz (RCA)', 'Escopo de Impacto', 'Handover N2/N3'],
            url: 'https://github.com/binootto/DocPreAnalise',
            cta: 'Baixar Documento',
            variant: 'green',
          },
          {
            title: 'Roteiro de Diagnóstico e Triagem N2 / N3',
            badge: '01 // SUPORTE / N2-N3',
            summary:
              'Passo a passo de triagem e investigação N2/N3 cobrindo isolamento de sintoma, reprodução, análise de logs/consultas e escopo de impacto.',
            deliverables: ['Triagem N2/N3', 'Causa Raiz', 'Logs & Diagnóstico', 'Escalonamento'],
            url: 'https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3',
            cta: 'Abrir Repositório',
            variant: '',
          },
          {
            title: 'Matriz de Escalonamento e Handover',
            badge: '02 // SUPORTE / HANDOVER',
            summary:
              'Modelo padronizado de escalonamento e passagem de bastão entre turnos ou níveis de suporte sem perda de contexto técnico.',
            deliverables: ['Matriz de Escalonamento', 'Passagem de Bastão', 'Evidências', 'Próximo Passo'],
            url: 'https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover',
            cta: 'Abrir Repositório',
            variant: '',
          },
          {
            title: 'Base de Erros Conhecidos (KEDB)',
            badge: '03 // SUPORTE / KEDB',
            summary:
              'Ficha estruturada de erros conhecidos registrando sintomas, causa raiz, contorno temporário, correção definitiva e prevenção.',
            deliverables: ['Erros Conhecidos (KEDB)', 'Contorno (Workaround)', 'Correção Definitiva', 'Prevenção'],
            url: 'https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB',
            cta: 'Abrir Repositório',
            variant: '',
          },
        ],
      },
      {
        id: 'deployment',
        roleTitle: 'Analista de Implantação / Integrações',
        roleBadge: 'GO-LIVE / INTEGRAÇÕES / UAT',
        roleSummary:
          'Plano de implantação, cronograma por etapas, checkpoints de integração e execução de Go-Live.',
        docs: [
          {
            title: 'Plano de Implantação, Cronograma e Go-Live',
            badge: '07 // IMPLANTAÇÃO / GO-LIVE',
            summary:
              'Roteiro estruturado com plano de implantação, cronograma por etapas, validação de integrações, critérios de homologação e virada de chave (Go-Live).',
            deliverables: ['Plano de Implantação', 'Cronograma', 'Integrações', 'Go-Live'],
            url: 'https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive',
            cta: 'Abrir Repositório',
            variant: 'magenta',
          },
        ],
      },
    ],
    packetTracerTag: "05 // Topologias de Rede (Cisco Packet Tracer)",
    packetTracerHeading: "Simulações Cisco Packet Tracer",
    packetTracerSubtitle: "Simulações resolvidas no Cisco Packet Tracer durante a pós-graduação em Redes de Computadores e Computação em Nuvem — organizadas entre Conceitos de Roteadores, Switching e Roteamento (5 labs), Redes Sem Fio (7 labs) e IoT — Internet das Coisas (2 labs).",
    packetTracerFilterAll: "Todas as Topologias",
    packetTracerFilterRouting: "Conceitos de Roteadores, Switching e Roteamento",
    packetTracerFilterWireless: "Redes Sem Fio",
    packetTracerFilterIot: "IoT — Internet das Coisas",
    packetTracerCableIot: "Cabo IoT Customizado (D0/D1/D2)",
    packetTracerCableWireless: "Enlace Sem Fio 802.11",
    packetTracerInspectorTitle: "Dispositivo Selecionado",
    packetTracerInspectorHint: "Clique em qualquer roteador, switch ou estação no diagrama para inspecionar IP, VLAN e interfaces conectadas.",
    packetTracerCableStraight: "Cabo Direto (Straight-Through)",
    packetTracerCableCrossover: "Cabo Cruzado (Crossover)",
    packetTracerCableTrunk: "Link de Tronco 802.1Q",
    packetTracerTopologies: [
      {
            "id": "stp-challenge",
            "discipline": "routing",
            "code": "DESAFIO-STP",
            "title": "Spanning Tree Protocol (STP) — Eleição Root Bridge S3",
            "badge": "Convergência STP • Redundância L2",
            "summary": "Evita loops em camada 2 num anel com três switches (S1, S2 e S3) onde S2 era o Root Bridge inicial. Com a redução da prioridade STP de S3 para 4096, S3 assume a raiz ('This bridge is the root'), o link S1–S3 passa a encaminhar (FWD) e a porta de S1 para S2 entra em bloqueio alternativo (Altn BLK / LED âmbar).",
            "equipment": [
                  "3x Switch L2 2960",
                  "Prioridade STP 4096",
                  "Root Bridge S3",
                  "Porta Bloqueada S1 (Âmbar)"
            ],
            "subnets": [
                  "VLAN 1 (IEEE 802.1D STP)"
            ],
            "zones": [
                  {
                        "label": "Anel STP Convergido • Root Bridge: S3 (Prioridade 4096)",
                        "sublabel": "S1–S3 Liberado (FWD) • S1–S2 Bloqueado em S1 (Altn BLK)",
                        "x": 120,
                        "y": 35,
                        "w": 680,
                        "h": 455,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "BID 32769:00E0.F947.5563",
                        "kind": "switch-l2",
                        "x": 260,
                        "y": 125,
                        "vlan": "Non-Root Bridge"
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "BID 32769:0001.42AC.AA64",
                        "kind": "switch-l2",
                        "x": 660,
                        "y": 125,
                        "vlan": "Non-Root Bridge"
                  },
                  {
                        "id": "s3",
                        "label": "S3 (Root)",
                        "sublabel": "ROOT • BID 4096:000A.F3C0.8A77",
                        "kind": "switch-l2",
                        "x": 460,
                        "y": 365,
                        "vlan": "Root Bridge (Priority 4096)"
                  }
            ],
            "links": [
                  {
                        "id": "s1-s2",
                        "from": "s1",
                        "to": "s2",
                        "fromPort": "BLK",
                        "toPort": "FWD",
                        "cable": "blocked",
                        "subnet": "Altn BLK @ S1"
                  },
                  {
                        "id": "s1-s3",
                        "from": "s1",
                        "to": "s3",
                        "fromPort": "Root FWD",
                        "toPort": "Desg FWD",
                        "cable": "straight",
                        "subnet": "Forwarding (FWD)"
                  },
                  {
                        "id": "s2-s3",
                        "from": "s2",
                        "to": "s3",
                        "fromPort": "Root FWD",
                        "toPort": "Desg FWD",
                        "cable": "straight",
                        "subnet": "Forwarding (FWD)"
                  }
            ],
            "cliOutput": "S3> enable\nS3# configure terminal\nS3(config)# spanning-tree vlan 1 priority 4096\nS3(config)# end\nS3# show spanning-tree\nVLAN0001\n  Spanning tree enabled protocol ieee\n  Root ID    Priority    4097\n             Address     000a.f3c0.8a77\n             This bridge is the root\n  Bridge ID  Priority    4097  (priority 4096 sys-id-ext 1)\n             Address     000a.f3c0.8a77",
            "verificationNotes": [
                  "S3: This bridge is the root",
                  "Link S1–S3: Liberado (FWD)",
                  "Link S1–S2: Bloqueado em S1 (LED Âmbar)"
            ]
      },
      {
            "id": "rot-lab-02",
            "discipline": "routing",
            "code": "ROT-LAB-02",
            "title": "Topologia Multi-Roteador com OSPF Dinâmico e Inter-VLAN L3",
            "badge": "Roteamento Dinâmico OSPF",
            "summary": "Expande a rede com os roteadores 1941 (R2 e R3) e substitui rotas estáticas por OSPF dinâmico entre o switch L3 3560-24PS e os roteadores (172.16.0.0/16, 10.0.0.0/8 e 192.168.40.0/24). Garante troca automática de rotas e alcance ponta a ponta entre as VLANs 10, 20 e 30 e as sub-redes remotas.",
            "equipment": [
                  "Switch L3 3560-24PS",
                  "3x Roteador 1941",
                  "9x PCs Desktop",
                  "OSPF"
            ],
            "subnets": [
                  "192.168.10.0/24",
                  "192.168.20.0/24",
                  "192.168.30.0/24",
                  "172.16.0.0/16",
                  "10.0.0.0/8",
                  "192.168.40.0/24"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 • Portas F0/1–F0/8",
                        "sublabel": "SVI 192.168.10.1 • 192.168.10.0/24",
                        "x": 18,
                        "y": 235,
                        "w": 248,
                        "h": 250,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 • Portas F0/9–F0/16",
                        "sublabel": "SVI 192.168.20.1 • 192.168.20.0/24",
                        "x": 278,
                        "y": 275,
                        "w": 248,
                        "h": 225,
                        "accent": "cos"
                  },
                  {
                        "label": "VLAN 30 • Portas F0/17–F0/24",
                        "sublabel": "SVI 192.168.30.1 • 192.168.30.0/24",
                        "x": 538,
                        "y": 235,
                        "w": 248,
                        "h": 250,
                        "accent": "tan"
                  }
            ],
            "nodes": [
                  {
                        "id": "l3",
                        "label": "L3",
                        "ip": "172.16.0.1",
                        "sublabel": "3560-24PS • Porta Roteada G0/1",
                        "kind": "switch-l3",
                        "x": 360,
                        "y": 75,
                        "vlan": "SVI 10 / 20 / 30"
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.2 / 10.0.0.1",
                        "sublabel": "1941 • OSPF Área 0",
                        "kind": "router",
                        "x": 610,
                        "y": 75
                  },
                  {
                        "id": "r2",
                        "label": "R2",
                        "ip": "10.0.0.2 / 192.168.40.1",
                        "sublabel": "1941 • OSPF Área 0",
                        "kind": "router",
                        "x": 835,
                        "y": 75
                  },
                  {
                        "id": "r3",
                        "label": "R3",
                        "ip": "192.168.40.2",
                        "sublabel": "1941 • OSPF Área 0",
                        "kind": "router",
                        "x": 845,
                        "y": 295
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.10.10",
                        "kind": "pc",
                        "x": 60,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.10.20",
                        "kind": "pc",
                        "x": 142,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.10.30",
                        "kind": "pc",
                        "x": 224,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.20.10",
                        "kind": "pc",
                        "x": 320,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc5",
                        "label": "PC5",
                        "ip": "192.168.20.20",
                        "kind": "pc",
                        "x": 402,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc6",
                        "label": "PC6",
                        "ip": "192.168.20.30",
                        "kind": "pc",
                        "x": 484,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc7",
                        "label": "PC7",
                        "ip": "192.168.30.10",
                        "kind": "pc",
                        "x": 580,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc8",
                        "label": "PC8",
                        "ip": "192.168.30.20",
                        "kind": "pc",
                        "x": 662,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc9",
                        "label": "PC9",
                        "ip": "192.168.30.30",
                        "kind": "pc",
                        "x": 744,
                        "y": 315,
                        "vlan": "VLAN 30"
                  }
            ],
            "links": [
                  {
                        "id": "l3-r1",
                        "from": "l3",
                        "to": "r1",
                        "fromPort": "G0/1",
                        "toPort": "G0/0",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "r1-r2",
                        "from": "r1",
                        "to": "r2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "crossover",
                        "subnet": "10.0.0.0/8"
                  },
                  {
                        "id": "r2-r3",
                        "from": "r2",
                        "to": "r3",
                        "fromPort": "G0/0",
                        "toPort": "G0/0",
                        "cable": "crossover",
                        "subnet": "192.168.40.0/24"
                  },
                  {
                        "id": "l3-pc1",
                        "from": "l3",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc2",
                        "from": "l3",
                        "to": "pc2",
                        "fromPort": "F0/2",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc3",
                        "from": "l3",
                        "to": "pc3",
                        "fromPort": "F0/3",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc4",
                        "from": "l3",
                        "to": "pc4",
                        "fromPort": "F0/9",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc5",
                        "from": "l3",
                        "to": "pc5",
                        "fromPort": "F0/10",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc6",
                        "from": "l3",
                        "to": "pc6",
                        "fromPort": "F0/11",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc7",
                        "from": "l3",
                        "to": "pc7",
                        "fromPort": "F0/17",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc8",
                        "from": "l3",
                        "to": "pc8",
                        "fromPort": "F0/18",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc9",
                        "from": "l3",
                        "to": "pc9",
                        "fromPort": "F0/19",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "rot-lab-01",
            "discipline": "routing",
            "code": "ROT-LAB-01",
            "title": "Switching Inter-VLAN e Uplink Roteado Ponto a Ponto",
            "badge": "Switching L3 & Roteamento",
            "summary": "Centraliza o roteamento entre VLANs (10, 20 e 30) no switch multicamada 3560-24PS por meio de SVIs (192.168.10.1, 192.168.20.1 e 192.168.30.1) e liga a porta roteada G0/1 (172.16.0.1) ao roteador 1941 (172.16.0.2). Valida a comunicação entre sub-redes locais e o encaminhamento ao gateway.",
            "equipment": [
                  "Switch L3 3560-24PS",
                  "Roteador 1941",
                  "9x PCs Desktop",
                  "SVI Inter-VLAN"
            ],
            "subnets": [
                  "192.168.10.0/24",
                  "192.168.20.0/24",
                  "192.168.30.0/24",
                  "172.16.0.0/16"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 • Portas F0/1–F0/8",
                        "sublabel": "SVI 192.168.10.1 • 192.168.10.0/24",
                        "x": 25,
                        "y": 235,
                        "w": 275,
                        "h": 250,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 • Portas F0/9–F0/16",
                        "sublabel": "SVI 192.168.20.1 • 192.168.20.0/24",
                        "x": 322,
                        "y": 275,
                        "w": 275,
                        "h": 225,
                        "accent": "cos"
                  },
                  {
                        "label": "VLAN 30 • Portas F0/17–F0/24",
                        "sublabel": "SVI 192.168.30.1 • 192.168.30.0/24",
                        "x": 620,
                        "y": 235,
                        "w": 275,
                        "h": 250,
                        "accent": "tan"
                  }
            ],
            "nodes": [
                  {
                        "id": "l3",
                        "label": "L3",
                        "ip": "172.16.0.1",
                        "sublabel": "3560-24PS • Porta Roteada G0/1",
                        "kind": "switch-l3",
                        "x": 455,
                        "y": 75,
                        "vlan": "SVI 10 / 20 / 30"
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.2",
                        "sublabel": "1941 • Roteador de Borda",
                        "kind": "router",
                        "x": 790,
                        "y": 75
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.10.10",
                        "kind": "pc",
                        "x": 72,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.10.20",
                        "kind": "pc",
                        "x": 162,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.10.30",
                        "kind": "pc",
                        "x": 252,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.20.10",
                        "kind": "pc",
                        "x": 370,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc5",
                        "label": "PC5",
                        "ip": "192.168.20.20",
                        "kind": "pc",
                        "x": 460,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc6",
                        "label": "PC6",
                        "ip": "192.168.20.30",
                        "kind": "pc",
                        "x": 550,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc7",
                        "label": "PC7",
                        "ip": "192.168.30.10",
                        "kind": "pc",
                        "x": 668,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc8",
                        "label": "PC8",
                        "ip": "192.168.30.20",
                        "kind": "pc",
                        "x": 758,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc9",
                        "label": "PC9",
                        "ip": "192.168.30.30",
                        "kind": "pc",
                        "x": 848,
                        "y": 315,
                        "vlan": "VLAN 30"
                  }
            ],
            "links": [
                  {
                        "id": "l3-r1",
                        "from": "l3",
                        "to": "r1",
                        "fromPort": "G0/1",
                        "toPort": "G0/0",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "l3-pc1",
                        "from": "l3",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc2",
                        "from": "l3",
                        "to": "pc2",
                        "fromPort": "F0/2",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc3",
                        "from": "l3",
                        "to": "pc3",
                        "fromPort": "F0/3",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc4",
                        "from": "l3",
                        "to": "pc4",
                        "fromPort": "F0/9",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc5",
                        "from": "l3",
                        "to": "pc5",
                        "fromPort": "F0/10",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc6",
                        "from": "l3",
                        "to": "pc6",
                        "fromPort": "F0/11",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc7",
                        "from": "l3",
                        "to": "pc7",
                        "fromPort": "F0/17",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc8",
                        "from": "l3",
                        "to": "pc8",
                        "fromPort": "F0/18",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc9",
                        "from": "l3",
                        "to": "pc9",
                        "fromPort": "F0/19",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "vlan-l2-lab",
            "discipline": "routing",
            "code": "VLAN-L2-LAB",
            "title": "Segmentação VLAN Camada 2 e Link Trunk 802.1Q entre Switches",
            "badge": "VLAN L2 & Trunking",
            "summary": "Separa domínios de broadcast em camada 2 entre dois switches 2960 (S1 e S2), associando PC1 e PC3 à VLAN10 (192.168.0.x) e PC2 e PC4 à VLAN20 (172.16.0.x). O link G0/1 em modo trunk (802.1Q) transporta as duas VLANs entre os switches sem misturar as sub-redes.",
            "equipment": [
                  "2x Switch L2 2960",
                  "4x PCs Desktop",
                  "Trunk 802.1Q G0/1"
            ],
            "subnets": [
                  "VLAN 10 (192.168.0.0/24)",
                  "VLAN 20 (172.16.0.0/16)"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 (VLAN10)",
                        "sublabel": "192.168.0.1 ↔ 192.168.0.2",
                        "x": 55,
                        "y": 24,
                        "w": 810,
                        "h": 175,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 (VLAN20)",
                        "sublabel": "172.16.0.1 ↔ 172.16.0.2",
                        "x": 55,
                        "y": 305,
                        "w": 810,
                        "h": 190,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 325,
                        "y": 250,
                        "vlan": "VLAN 10 & 20"
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 595,
                        "y": 250,
                        "vlan": "VLAN 10 & 20"
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.0.1",
                        "kind": "pc",
                        "x": 145,
                        "y": 92,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "172.16.0.1",
                        "kind": "pc",
                        "x": 145,
                        "y": 378,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.0.2",
                        "kind": "pc",
                        "x": 775,
                        "y": 92,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "172.16.0.2",
                        "kind": "pc",
                        "x": 775,
                        "y": 378,
                        "vlan": "VLAN 20"
                  }
            ],
            "links": [
                  {
                        "id": "s1-s2",
                        "from": "s1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "trunk",
                        "subnet": "Link de Tronco 802.1Q (Cruzado)"
                  },
                  {
                        "id": "s1-pc1",
                        "from": "s1",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc2",
                        "from": "s1",
                        "to": "pc2",
                        "fromPort": "F0/23",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc3",
                        "from": "s2",
                        "to": "pc3",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc4",
                        "from": "s2",
                        "to": "pc4",
                        "fromPort": "F0/23",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "switching-lab",
            "discipline": "routing",
            "code": "LAB-SWITCHING",
            "title": "Encaminhamento de Quadros L2/L3 e Fluxo PDU ARP/ICMP",
            "badge": "Topologia L2/L3 & ARP",
            "summary": "Acompanha um ping do PC1 (192.168.1.1/24) ao PC3 (192.168.2.1/24) em modo de simulação pelos pontos A, B e C via S1, R1 e S2. Evidencia a resolução MAC/IP via ARP, a comutação em camada 2 até o gateway R1 e a troca de endereços MAC de enlace ao cruzar para a segunda rede.",
            "equipment": [
                  "2x Switch L2",
                  "1x Roteador R1",
                  "4x PCs Desktop",
                  "ARP / ICMP"
            ],
            "subnets": [
                  "192.168.1.0/24",
                  "192.168.2.0/24"
            ],
            "zones": [
                  {
                        "label": "Segmento LAN A • 192.168.1.0/24",
                        "sublabel": "Gateway 192.168.1.254/24",
                        "x": 30,
                        "y": 24,
                        "w": 345,
                        "h": 472,
                        "accent": "sin"
                  },
                  {
                        "label": "Segmento LAN B • 192.168.2.0/24",
                        "sublabel": "Gateway 192.168.2.254/24",
                        "x": 545,
                        "y": 24,
                        "w": 345,
                        "h": 472,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.1.1/24",
                        "kind": "pc",
                        "x": 120,
                        "y": 185
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.1.2/24",
                        "kind": "pc",
                        "x": 120,
                        "y": 385
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2",
                        "kind": "switch-l2",
                        "x": 290,
                        "y": 265
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "192.168.1.254 | .2.254",
                        "sublabel": "Roteador Inter-LAN",
                        "kind": "router",
                        "x": 460,
                        "y": 265
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2",
                        "kind": "switch-l2",
                        "x": 630,
                        "y": 265
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.2.1/24",
                        "kind": "pc",
                        "x": 800,
                        "y": 185
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.2.2/24",
                        "kind": "pc",
                        "x": 800,
                        "y": 385
                  },
                  {
                        "id": "pdu-a",
                        "label": "PDU [A]",
                        "sublabel": "Ponto A (Origem)",
                        "kind": "packet",
                        "x": 120,
                        "y": 62
                  },
                  {
                        "id": "pdu-b",
                        "label": "PDU [B]",
                        "sublabel": "Ponto B (Trânsito S1)",
                        "kind": "packet",
                        "x": 290,
                        "y": 118
                  },
                  {
                        "id": "pdu-c",
                        "label": "PDU [C]",
                        "sublabel": "Ponto C (Trânsito S2)",
                        "kind": "packet",
                        "x": 630,
                        "y": 118
                  }
            ],
            "links": [
                  {
                        "id": "pc1-s1",
                        "from": "pc1",
                        "to": "s1",
                        "cable": "straight"
                  },
                  {
                        "id": "pc2-s1",
                        "from": "pc2",
                        "to": "s1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-r1",
                        "from": "s1",
                        "to": "r1",
                        "cable": "straight",
                        "subnet": "192.168.1.254/24"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "cable": "straight",
                        "subnet": "192.168.2.254/24"
                  },
                  {
                        "id": "s2-pc3",
                        "from": "s2",
                        "to": "pc3",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc4",
                        "from": "s2",
                        "to": "pc4",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "rsf-lab-07",
            "discipline": "wireless",
            "code": "RSF-LAB-07",
            "title": "Arquitetura Corporativa WLC 3504, Lightweight AP, RADIUS & ACL de Isolamento",
            "badge": "WLC • CAPWAP • RADIUS • ACL",
            "summary": "Solução completa de rede sem fio corporativa: switch L3 3560-24PS com PoE e troncos (F0/22–F0/24) segmentando VLAN 005 (Dados 192.168.5.0/24) e VLAN 200 (Gerenciamento 192.168.200.0/24), roteador 1941 (R1) com sub-interfaces G0/1.5 e G0/1.200, DHCP para clientes wireless, autenticação AAA no servidor RADIUS (172.16.0.2/24, chave controladora1234), WLC 3504 gerenciando o LAP via CAPWAP e ACL bloqueando o acesso dos clientes wireless à rede de controle.",
            "equipment": [
                  "WLC 3504",
                  "LAP-PT (PoE)",
                  "Switch L3 3560-24PS",
                  "Router 1941",
                  "Server RADIUS",
                  "2x Laptop"
            ],
            "subnets": [
                  "VLAN 005: 192.168.5.0/24",
                  "VLAN 200: 192.168.200.0/24",
                  "AAA: 172.16.0.0/24"
            ],
            "zones": [
                  {
                        "label": "VLAN 200 • Gerenciamento / Controle (192.168.200.0/24)",
                        "sublabel": "SVI 192.168.200.100 • ADMIN .200 • WLC .254",
                        "x": 270,
                        "y": 14,
                        "w": 630,
                        "h": 232,
                        "accent": "gold"
                  },
                  {
                        "label": "VLAN 005 • Dados Wireless (192.168.5.0/24)",
                        "sublabel": "Gateway R1 G0/1.5 (192.168.5.1) • DHCP R1 • ACL Isolamento",
                        "x": 270,
                        "y": 256,
                        "w": 630,
                        "h": 252,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "radius",
                        "label": "RADIUS",
                        "ip": "172.16.0.2/24",
                        "sublabel": "AAA Server • Chave: controladora1234",
                        "kind": "server",
                        "x": 125,
                        "y": 65
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.1/24",
                        "sublabel": "G0/0 .0.1 | G0/1.5 .5.1 | G0/1.200 .200.1",
                        "kind": "router",
                        "x": 125,
                        "y": 255,
                        "vlan": "Sub G0/1.5 & G0/1.200"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "ip": "SVI 192.168.200.100/24",
                        "sublabel": "3560-24PS PoE • SVI .200.100 • Trunks F0/22-24",
                        "kind": "switch-l3",
                        "x": 535,
                        "y": 118,
                        "vlan": "VLAN 005 & 200"
                  },
                  {
                        "id": "admin",
                        "label": "ADMIN",
                        "ip": "192.168.200.200/24",
                        "sublabel": "Estação Gerência • VLAN 200 (F0/1)",
                        "kind": "pc",
                        "x": 360,
                        "y": 42,
                        "vlan": "VLAN 200"
                  },
                  {
                        "id": "wlc",
                        "label": "WLC",
                        "ip": "192.168.200.254/24",
                        "sublabel": "WLC 3504 • Escopo DHCP LAP",
                        "kind": "wlc",
                        "x": 775,
                        "y": 118,
                        "vlan": "VLAN 200"
                  },
                  {
                        "id": "lap",
                        "label": "LAP",
                        "ip": "DHCP WLC (.200.x)",
                        "sublabel": "LAP-PT • Alimentado via PoE (F0/24)",
                        "kind": "ap",
                        "x": 405,
                        "y": 315,
                        "vlan": "CAPWAP Tunnel"
                  },
                  {
                        "id": "client1",
                        "label": "CLIENT",
                        "ip": "DHCP R1 (192.168.5.x)",
                        "sublabel": "DHCP R1 (192.168.5.x) • WPA2-Enterprise",
                        "kind": "pc",
                        "x": 650,
                        "y": 285,
                        "vlan": "VLAN 005"
                  },
                  {
                        "id": "client2",
                        "label": "CLIENT2",
                        "ip": "DHCP R1 (192.168.5.x)",
                        "sublabel": "DHCP R1 (192.168.5.x) • WPA2-Enterprise",
                        "kind": "pc",
                        "x": 785,
                        "y": 365,
                        "vlan": "VLAN 005"
                  }
            ],
            "links": [
                  {
                        "id": "rad-r1",
                        "from": "radius",
                        "to": "r1",
                        "fromPort": "Fa0",
                        "toPort": "G0/0",
                        "cable": "crossover",
                        "subnet": "172.16.0.0/24"
                  },
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/1",
                        "toPort": "F0/22",
                        "cable": "trunk",
                        "subnet": "802.1Q (.5 & .200)"
                  },
                  {
                        "id": "s1-adm",
                        "from": "s1",
                        "to": "admin",
                        "fromPort": "F0/1",
                        "toPort": "Fa0",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-wlc",
                        "from": "s1",
                        "to": "wlc",
                        "fromPort": "F0/23",
                        "toPort": "Gi1",
                        "cable": "crossover",
                        "subnet": "Trunk 802.1Q"
                  },
                  {
                        "id": "s1-lap",
                        "from": "s1",
                        "to": "lap",
                        "fromPort": "F0/24",
                        "toPort": "Gi0",
                        "cable": "trunk",
                        "subnet": "PoE + Trunk"
                  },
                  {
                        "id": "lap-c1",
                        "from": "lap",
                        "to": "client1",
                        "cable": "wireless",
                        "subnet": "WPA2-Enterprise"
                  },
                  {
                        "id": "lap-c2",
                        "from": "lap",
                        "to": "client2",
                        "cable": "wireless",
                        "subnet": "802.1X / RADIUS"
                  }
            ],
            "cliOutput": "R1(config)# interface g0/1.5\nR1(config-subif)# encapsulation dot1Q 5\nR1(config-subif)# ip address 192.168.5.1 255.255.255.0\nR1(config-subif)# ip access-group BLOQUEIA_CONTROLE in\nR1(config)# interface g0/1.200\nR1(config-subif)# encapsulation dot1Q 200\nR1(config-subif)# ip address 192.168.200.1 255.255.255.0\nR1(config)# access-list 101 deny ip 192.168.5.0 0.0.0.255 192.168.200.0 0.0.0.255\nR1(config)# access-list 101 permit ip any any",
            "verificationNotes": [
                  "WLC 3504 (192.168.200.254) associada ao LAP via CAPWAP",
                  "Autenticação WPA2-Enterprise integrada ao RADIUS (172.16.0.2)",
                  "ACL aplicada em G0/1.5 isola CLIENT/CLIENT2 da VLAN 200 (ADMIN/WLC)"
            ]
      },
      {
            "id": "rsf-lab-radius",
            "discipline": "wireless",
            "code": "RSF-LAB-RADIUS",
            "title": "WLAN Corporativa com Autenticação WPA2-Enterprise & Servidor RADIUS",
            "badge": "WPA2-Enterprise • 802.1X / AES",
            "summary": "Implementação de rede sem fio com autenticação centralizada AAA: roteador wireless WR (10.1.1.1/24) operando exclusivamente em 2.4 GHz (faixas de 5 GHz desativadas), SSID 'UTFPR' com criptografia WPA2-Enterprise (AES), DHCP ativo a partir de 10.1.1.11 (100 hosts) e uplink GigabitEthernet via switch 2960 até o servidor RADIUS (10.1.1.10/24, segredo 'classe') autenticando SM1, SM2 e TB1.",
            "equipment": [
                  "Home Router (WR)",
                  "Switch 2960",
                  "Server RADIUS",
                  "2x Smartphone",
                  "1x Tablet"
            ],
            "subnets": [
                  "10.1.1.0/24 (DHCP .11–.110)",
                  "SSID: UTFPR (2.4 GHz • WPA2-Enterprise AES)"
            ],
            "zones": [
                  {
                        "label": "WLAN 2.4 GHz • SSID: UTFPR • WPA2-Enterprise (AES)",
                        "sublabel": "Autenticação 802.1X via RADIUS (Chave: classe) • DHCP 10.1.1.11+",
                        "x": 30,
                        "y": 28,
                        "w": 465,
                        "h": 465,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "sm1",
                        "label": "SM1",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "Cliente DHCP • Perfil 802.1X",
                        "kind": "mobile",
                        "x": 125,
                        "y": 92,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "sm2",
                        "label": "SM2",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "Cliente DHCP • Perfil 802.1X",
                        "kind": "mobile",
                        "x": 125,
                        "y": 240,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "tb1",
                        "label": "TB1",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "Cliente DHCP • Perfil 802.1X",
                        "kind": "mobile",
                        "x": 125,
                        "y": 388,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "wr",
                        "label": "WR",
                        "ip": "10.1.1.1/24",
                        "sublabel": "Home Router • LAN 10.1.1.1/24 • Gi",
                        "kind": "wireless-router",
                        "x": 375,
                        "y": 240,
                        "vlan": "SSID: UTFPR (2.4 GHz)"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960 • Uplink GigabitEthernet",
                        "kind": "switch-l2",
                        "x": 595,
                        "y": 240
                  },
                  {
                        "id": "radius",
                        "label": "RADIUS",
                        "ip": "10.1.1.10/24",
                        "sublabel": "RADIUS • Secret: classe",
                        "kind": "server",
                        "x": 765,
                        "y": 240
                  }
            ],
            "links": [
                  {
                        "id": "sm1-wr",
                        "from": "sm1",
                        "to": "wr",
                        "cable": "wireless",
                        "subnet": "WPA2-Enterprise"
                  },
                  {
                        "id": "sm2-wr",
                        "from": "sm2",
                        "to": "wr",
                        "cable": "wireless",
                        "subnet": "802.1X AES"
                  },
                  {
                        "id": "tb1-wr",
                        "from": "tb1",
                        "to": "wr",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-s1",
                        "from": "wr",
                        "to": "s1",
                        "fromPort": "Gi",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "10.1.1.0/24"
                  },
                  {
                        "id": "s1-rad",
                        "from": "s1",
                        "to": "radius",
                        "fromPort": "G0/2",
                        "toPort": "Fa0",
                        "cable": "straight"
                  }
            ],
            "verificationNotes": [
                  "Rádio 2.4 GHz ativo com SSID UTFPR; bandas 5 GHz desativadas",
                  "RADIUS (10.1.1.10) validando credenciais individuais de SM1, SM2 e TB1",
                  "Uplink GigabitEthernet entre WR e S1 + DHCP 10.1.1.11/24 operacional"
            ]
      },
      {
            "id": "rsf-lab-05",
            "discipline": "wireless",
            "code": "RSF-LAB-05",
            "title": "Rede Híbrida SOHO/Campus com Home Router, DHCP e Perfis Wireless",
            "badge": "WPA2-Personal AES • Rede Híbrida",
            "summary": "Integração entre estações cabeadas e dispositivos móveis na rede 192.168.0.0/24: Home Router WR (192.168.0.1/24) difundindo o SSID 'UTFPR' apenas em 2.4 GHz com WPA2-Personal (AES, senha Classe2500), DHCP a partir de 192.168.0.100 (50 hosts), uplink GigabitEthernet com o switch 2960 (S1), PC1 administrativo com IP fixo (192.168.0.5/24) e PC2, L1, L2, CEL1 e TBL1 conectados via DHCP e perfis wireless salvos.",
            "equipment": [
                  "Home Router (WR)",
                  "Switch 2960",
                  "2x Desktop PC",
                  "2x Laptop",
                  "Smartphone & Tablet"
            ],
            "subnets": [
                  "192.168.0.0/24 (DHCP .100–.149)",
                  "SSID: UTFPR (2.4 GHz • WPA2-PSK AES)"
            ],
            "zones": [
                  {
                        "label": "Segmento Cabeado • Switch 2960 (Uplink Gigabit)",
                        "sublabel": "PC1 Fixo 192.168.0.5/24 • PC2 via DHCP",
                        "x": 25,
                        "y": 175,
                        "w": 415,
                        "h": 325,
                        "accent": "sin"
                  },
                  {
                        "label": "WLAN 2.4 GHz • SSID: UTFPR • WPA2-Personal (AES)",
                        "sublabel": "Gateway 192.168.0.1/24 • DHCP 192.168.0.100 (50 hosts)",
                        "x": 460,
                        "y": 24,
                        "w": 435,
                        "h": 476,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "wr",
                        "label": "WR",
                        "ip": "192.168.0.1/24",
                        "sublabel": "Home Router • Gateway 192.168.0.1/24",
                        "kind": "wireless-router",
                        "x": 555,
                        "y": 92,
                        "vlan": "SSID: UTFPR (2.4 GHz)"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960 • Porta GigabitEthernet",
                        "kind": "switch-l2",
                        "x": 335,
                        "y": 250
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.0.5/24",
                        "sublabel": "PC Admin • IP Estático",
                        "kind": "pc",
                        "x": 125,
                        "y": 235
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Cliente Cabeado DHCP",
                        "kind": "pc",
                        "x": 125,
                        "y": 385
                  },
                  {
                        "id": "cel1",
                        "label": "CEL1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Perfil Wireless • DHCP",
                        "kind": "mobile",
                        "x": 785,
                        "y": 82
                  },
                  {
                        "id": "l1",
                        "label": "L1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Perfil Wireless • DHCP",
                        "kind": "pc",
                        "x": 785,
                        "y": 185
                  },
                  {
                        "id": "l2",
                        "label": "L2",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Perfil Wireless • DHCP",
                        "kind": "pc",
                        "x": 785,
                        "y": 290
                  },
                  {
                        "id": "tbl1",
                        "label": "TBL1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Perfil Wireless • DHCP",
                        "kind": "mobile",
                        "x": 785,
                        "y": 395
                  }
            ],
            "links": [
                  {
                        "id": "wr-s1",
                        "from": "wr",
                        "to": "s1",
                        "fromPort": "Gi",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc1",
                        "from": "s1",
                        "to": "pc1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc2",
                        "from": "s1",
                        "to": "pc2",
                        "cable": "straight"
                  },
                  {
                        "id": "wr-cel1",
                        "from": "wr",
                        "to": "cel1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK AES"
                  },
                  {
                        "id": "wr-l1",
                        "from": "wr",
                        "to": "l1",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-l2",
                        "from": "wr",
                        "to": "l2",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-tbl1",
                        "from": "wr",
                        "to": "tbl1",
                        "cable": "wireless"
                  }
            ],
            "verificationNotes": [
                  "PC1 administrativo com IP estático 192.168.0.5/24 via S1 (Gi)",
                  "L1 e L2 com perfis wireless salvos; PC2, CEL1 e TBL1 via DHCP (.100+)",
                  "Comunicação ponta a ponta validada entre clientes cablados e sem fio"
            ]
      },
      {
            "id": "rsf-lab-04",
            "discipline": "wireless",
            "code": "RSF-LAB-04",
            "title": "Roteamento Entre Múltiplas BSS (UTFPR & POSREDES) com DHCP Centralizado",
            "badge": "Multi-BSS • DHCP Pools • Inter-BSS",
            "summary": "Expansão da topologia multi-BSS com roteador 1941 (R1) configurado com duas redes distintas (10.0.0.1/8 na G0/0 e 172.16.0.1/16 na G0/1) e dois escopos DHCP com exclusão de gateways. AP1 difunde o SSID 'UTFPR' (WPA2-PSK: classersf) atendendo PC1 e PC2 (perfil BSS-1), enquanto AP2 difunde 'POSREDES' (WPA2-PSK: redes1414) atendendo PC3 e PC4 (perfil BSS-2), permitindo comunicação roteada entre as duas células.",
            "equipment": [
                  "Router 1941 (R1)",
                  "2x Switch 2960",
                  "2x AP-PT",
                  "4x Laptop (WPC300N)"
            ],
            "subnets": [
                  "BSS-1 (UTFPR): 10.0.0.0/8",
                  "BSS-2 (POSREDES): 172.16.0.0/16"
            ],
            "zones": [
                  {
                        "label": "BSS-1 • SSID: UTFPR (WPA2-PSK: classersf)",
                        "sublabel": "Rede 10.0.0.0/8 • Gateway R1 G0/0 (10.0.0.1)",
                        "x": 30,
                        "y": 212,
                        "w": 415,
                        "h": 290,
                        "accent": "tan"
                  },
                  {
                        "label": "BSS-2 • SSID: POSREDES (WPA2-PSK: redes1414)",
                        "sublabel": "Rede 172.16.0.0/16 • Gateway R1 G0/1 (172.16.0.1)",
                        "x": 475,
                        "y": 212,
                        "w": 415,
                        "h": 290,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "10.0.0.1 | 172.16.0.1",
                        "sublabel": "1941 • 2 Escopos DHCP",
                        "kind": "router",
                        "x": 460,
                        "y": 52
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960",
                        "kind": "switch-l2",
                        "x": 237,
                        "y": 145
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch 2960",
                        "kind": "switch-l2",
                        "x": 682,
                        "y": 145
                  },
                  {
                        "id": "ap1",
                        "label": "AP1",
                        "sublabel": "AP-PT • SSID: UTFPR",
                        "kind": "ap",
                        "x": 237,
                        "y": 258,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "ap2",
                        "label": "AP2",
                        "sublabel": "AP-PT • SSID: POSREDES",
                        "kind": "ap",
                        "x": 682,
                        "y": 258,
                        "vlan": "SSID: POSREDES"
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "DHCP (10.0.0.x)",
                        "sublabel": "Perfil: BSS-1 • DHCP 10.x",
                        "kind": "pc",
                        "x": 132,
                        "y": 385,
                        "vlan": "BSS-1"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "DHCP (10.0.0.x)",
                        "sublabel": "Perfil: BSS-1 • DHCP 10.x",
                        "kind": "pc",
                        "x": 342,
                        "y": 385,
                        "vlan": "BSS-1"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "DHCP (172.16.0.x)",
                        "sublabel": "Perfil: BSS-2 • DHCP 172.16.x",
                        "kind": "pc",
                        "x": 577,
                        "y": 385,
                        "vlan": "BSS-2"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "DHCP (172.16.0.x)",
                        "sublabel": "Perfil: BSS-2 • DHCP 172.16.x",
                        "kind": "pc",
                        "x": 787,
                        "y": 385,
                        "vlan": "BSS-2"
                  }
            ],
            "links": [
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/0",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "10.0.0.0/8"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "s1-ap1",
                        "from": "s1",
                        "to": "ap1",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-ap2",
                        "from": "s2",
                        "to": "ap2",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "ap1-pc1",
                        "from": "ap1",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap1-pc2",
                        "from": "ap1",
                        "to": "pc2",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc3",
                        "from": "ap2",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap2-pc4",
                        "from": "ap2",
                        "to": "pc4",
                        "cable": "wireless"
                  }
            ],
            "cliOutput": "R1(config)# ip dhcp excluded-address 10.0.0.1\nR1(config)# ip dhcp pool BSS1_UTFPR\nR1(dhcp-config)# network 10.0.0.0 255.0.0.0\nR1(dhcp-config)# default-router 10.0.0.1\nR1(config)# ip dhcp excluded-address 172.16.0.1\nR1(config)# ip dhcp pool BSS2_POSREDES\nR1(dhcp-config)# network 172.16.0.0 255.255.0.0\nR1(dhcp-config)# default-router 172.16.0.1",
            "verificationNotes": [
                  "Perfis PC Wireless salvos como 'BSS-1' (PC1/PC2) e 'BSS-2' (PC3/PC4)",
                  "Dois escopos DHCP ativos em R1 com gateways excluídos",
                  "Roteamento inter-BSS validado entre 10.0.0.0/8 e 172.16.0.0/16"
            ]
      },
      {
            "id": "rsf-lab-03",
            "discipline": "wireless",
            "code": "RSF-LAB-03",
            "title": "Topologia Física Multi-AP e Adaptação de Interfaces Sem Fio em Laptops",
            "badge": "Camada Física 802.11 • Multi-AP",
            "summary": "Estruturação física e de enlace para ambiente com dois pontos de acesso (AP1 e AP2) ligados aos switches 2960 (S1 e S2) e ao roteador 1941 (R1) nas interfaces exatas (G0/0, G0/1 e G0/2). Substituição dos módulos Ethernet cabeados pelos adaptadores wireless nos quatro laptops (PC1 a PC4), validando associação sem fio aberta antes da segmentação por BSS.",
            "equipment": [
                  "Router 1941 (R1)",
                  "2x Switch 2960",
                  "2x AP-PT",
                  "4x Laptop (Módulo Wi-Fi)"
            ],
            "subnets": [
                  "Camada Física & Enlace 802.11 (Pré-Endereçamento)"
            ],
            "zones": [
                  {
                        "label": "Infraestrutura Física Multi-AP • Cabeamento & Módulos Wireless",
                        "sublabel": "R1 (1941) ↔ S1/S2 (2960) ↔ AP1/AP2 (AP-PT) ↔ PC1–PC4 (Módulo Wi-Fi)",
                        "x": 40,
                        "y": 22,
                        "w": 840,
                        "h": 480,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "r1",
                        "label": "R1",
                        "sublabel": "Router 1941 (Base Física)",
                        "kind": "router",
                        "x": 460,
                        "y": 62
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 265,
                        "y": 162
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 655,
                        "y": 162
                  },
                  {
                        "id": "ap1",
                        "label": "AP1",
                        "sublabel": "AP-PT (Port 0)",
                        "kind": "ap",
                        "x": 265,
                        "y": 268
                  },
                  {
                        "id": "ap2",
                        "label": "AP2",
                        "sublabel": "AP-PT (Port 0)",
                        "kind": "ap",
                        "x": 655,
                        "y": 268
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "sublabel": "Laptop • Módulo Wireless Instalado",
                        "kind": "pc",
                        "x": 150,
                        "y": 390
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "sublabel": "Laptop • Módulo Wireless Instalado",
                        "kind": "pc",
                        "x": 356,
                        "y": 390
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "sublabel": "Laptop • Módulo Wireless Instalado",
                        "kind": "pc",
                        "x": 563,
                        "y": 390
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "sublabel": "Laptop • Módulo Wireless Instalado",
                        "kind": "pc",
                        "x": 770,
                        "y": 390
                  }
            ],
            "links": [
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/0",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-ap1",
                        "from": "s1",
                        "to": "ap1",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-ap2",
                        "from": "s2",
                        "to": "ap2",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "ap1-pc1",
                        "from": "ap1",
                        "to": "pc1",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap1-pc2",
                        "from": "ap1",
                        "to": "pc2",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc3",
                        "from": "ap2",
                        "to": "pc3",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc4",
                        "from": "ap2",
                        "to": "pc4",
                        "cable": "wireless"
                  }
            ],
            "verificationNotes": [
                  "Cabeamento estruturado nas portas G0/0, G0/1 e G0/2 de R1, S1 e S2",
                  "Módulo cabeado substituído por placa wireless nos 4 laptops",
                  "Associação rádio ativa com AP1/AP2 como base para o Lab 04"
            ]
      },
      {
            "id": "rsf-lab-02",
            "discipline": "wireless",
            "code": "RSF-LAB-02",
            "title": "Modo Infraestrutura com Segurança WPA2-Personal, Perfis PC Wireless & Gateway",
            "badge": "WPA2-PSK • Perfis Wireless • Gateway",
            "summary": "Evolução do laboratório inicial para modo infraestrutura roteado: inclusão do switch 2960 e do roteador 1941 configurado como gateway (192.168.1.254/24), difusão do SSID 'UTFPR' com criptografia WPA2-Personal (senha classersf) no AP-PT e criação de perfis persistentes via utilitário PC Wireless (WPC300N) em PC-1, PC-2 e PC-3.",
            "equipment": [
                  "Router 1941 (Gateway)",
                  "Switch 2960",
                  "AP-PT",
                  "3x Desktop PC (WPC300N)"
            ],
            "subnets": [
                  "192.168.1.0/24 (Gateway .254 • SSID: UTFPR)"
            ],
            "zones": [
                  {
                        "label": "BSS Infraestrutura • SSID: UTFPR • WPA2-Personal (classersf)",
                        "sublabel": "Rede 192.168.1.0/24 • Gateway 192.168.1.254",
                        "x": 65,
                        "y": 170,
                        "w": 790,
                        "h": 330,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "gw",
                        "label": "GATEWAY",
                        "ip": "192.168.1.254/24",
                        "sublabel": "Router 1941 • Gateway",
                        "kind": "router",
                        "x": 710,
                        "y": 68
                  },
                  {
                        "id": "sw",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 460,
                        "y": 68
                  },
                  {
                        "id": "ap",
                        "label": "AP-PT",
                        "sublabel": "AP-PT • SSID: UTFPR (WPA2-PSK)",
                        "kind": "ap",
                        "x": 460,
                        "y": 222,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc1",
                        "label": "PC-1",
                        "ip": "192.168.1.1/24",
                        "sublabel": "Perfil PC Wireless Salvo",
                        "kind": "pc",
                        "x": 195,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc2",
                        "label": "PC-2",
                        "ip": "192.168.1.2/24",
                        "sublabel": "Perfil PC Wireless Salvo",
                        "kind": "pc",
                        "x": 460,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc3",
                        "label": "PC-3",
                        "ip": "192.168.1.3/24",
                        "sublabel": "Perfil PC Wireless Salvo",
                        "kind": "pc",
                        "x": 725,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  }
            ],
            "links": [
                  {
                        "id": "sw-gw",
                        "from": "sw",
                        "to": "gw",
                        "cable": "straight",
                        "subnet": "192.168.1.254/24"
                  },
                  {
                        "id": "sw-ap",
                        "from": "sw",
                        "to": "ap",
                        "cable": "straight"
                  },
                  {
                        "id": "ap-pc1",
                        "from": "ap",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap-pc2",
                        "from": "ap",
                        "to": "pc2",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap-pc3",
                        "from": "ap",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  }
            ],
            "verificationNotes": [
                  "AP configurado com SSID 'UTFPR' e segurança WPA2-Personal (classersf)",
                  "Perfis de conexão salvos via PC Wireless > Profiles nos 3 clientes",
                  "Conectividade validada das estações sem fio até o gateway 192.168.1.254"
            ]
      },
      {
            "id": "rsf-lab-01",
            "discipline": "wireless",
            "code": "RSF-LAB-01",
            "title": "Célula Wireless Básica (BSS) com Módulos Sem Fio e Endereçamento Estático",
            "badge": "BSS Básica • Wireless0 Estático",
            "summary": "Montagem da primeira célula sem fio (Basic Service Set) no Packet Tracer utilizando um ponto de acesso AP-PT e três estações desktop (PC-1, PC-2 e PC-3) equipadas com placas wireless. Configuração sequencial de IPv4 estático (192.168.1.1 a .3/24) e gateway padrão (192.168.1.254) na interface Wireless0, validando conectividade ponto a ponto entre os hosts.",
            "equipment": [
                  "AP-PT",
                  "3x Desktop PC",
                  "3x Módulo Wireless0"
            ],
            "subnets": [
                  "192.168.1.0/24 (Estático .1–.3)"
            ],
            "zones": [
                  {
                        "label": "Célula Wireless (BSS) • Rede 192.168.1.0/24",
                        "sublabel": "Comunicação Intra-BSS via AP-PT • Gateway Apontado: 192.168.1.254",
                        "x": 75,
                        "y": 35,
                        "w": 770,
                        "h": 455,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "ap",
                        "label": "PONTO DE ACESSO",
                        "sublabel": "AP-PT • Ponto de Acesso",
                        "kind": "ap",
                        "x": 460,
                        "y": 125
                  },
                  {
                        "id": "pc1",
                        "label": "PC-1",
                        "ip": "192.168.1.1/24",
                        "sublabel": "Wireless0 Estático • GW .254",
                        "kind": "pc",
                        "x": 195,
                        "y": 360
                  },
                  {
                        "id": "pc2",
                        "label": "PC-2",
                        "ip": "192.168.1.2/24",
                        "sublabel": "Wireless0 Estático • GW .254",
                        "kind": "pc",
                        "x": 460,
                        "y": 360
                  },
                  {
                        "id": "pc3",
                        "label": "PC-3",
                        "ip": "192.168.1.3/24",
                        "sublabel": "Wireless0 Estático • GW .254",
                        "kind": "pc",
                        "x": 725,
                        "y": 360
                  }
            ],
            "links": [
                  {
                        "id": "ap-pc1",
                        "from": "ap",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  },
                  {
                        "id": "ap-pc2",
                        "from": "ap",
                        "to": "pc2",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  },
                  {
                        "id": "ap-pc3",
                        "from": "ap",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  }
            ],
            "verificationNotes": [
                  "Módulo wireless instalado nas 3 estações desktop",
                  "IPv4, máscara 255.255.255.0 e gateway 192.168.1.254 persistidos em Wireless0",
                  "Comunicação ICMP (ping) validada entre PC-1, PC-2 e PC-3"
            ]
      },
      {
            "id": "iot-lab-04-mqtt",
            "discipline": "iot",
            "code": "IOT-LAB-04",
            "title": "Arquitetura IoT com Microcontrolador MCU-PT, Broker MQTT & Controle Térmico",
            "badge": "MQTT TCP/1883 • Pub/Sub IoT",
            "summary": "Arquitetura IoT completa no modelo Editor-Assinante (Publish/Subscribe) desenvolvida no Cisco Packet Tracer (Pós-Graduação UTFPR — Lab 04): Roteador Wireless WRT300N provendo DHCP na SSID 'RedeUTFPR', Server-PT (192.168.0.10/24) executando o MQTT Broker (com.cisco.mqttbroker na porta TCP 1883), microcontrolador MCU-PT com módulo Wi-Fi executando cliente MQTT em Python que lê o Sensor de Temperatura IoT0 na porta D0 a cada ≤ 5000 ms pela fórmula Valor_em_Celsius = float((Valor_Lido / 1024.0) * 200.0 - 100.0) e publica no tópico do Broker, Smartphone0 (192.168.0.105/24) assinando o tópico via MQTT Client, além de malha local isolada com Termostato IoT3 (21°C) acionando Ar-Condicionado IoT1 (D2) e Aquecedor IoT2 (D1) via cabos IoT sem vinculação à rede Wi-Fi.",
            "equipment": [
                  "WRT300N Wireless Router",
                  "Server-PT (MQTT Broker)",
                  "MCU-PT (Cliente Python)",
                  "Sensor de Temperatura (IoT0)",
                  "Termostato (IoT3) + Ar-Cond. (IoT1) + Aquecedor (IoT2)",
                  "Smartphone-PT (MQTT Client)"
            ],
            "subnets": [
                  "192.168.0.0/24 (DHCP + Estático .10)",
                  "SSID: RedeUTFPR • MQTT TCP/1883"
            ],
            "zones": [
                  {
                        "label": "Malha Local de Controle Térmico IoT (Isolada do Wi-Fi)",
                        "sublabel": "Cabos IoT • Termostato IoT3 (21°C) → Ar-Condicionado (D2) e Aquecedor (D1)",
                        "x": 60,
                        "y": 14,
                        "w": 800,
                        "h": 154,
                        "accent": "gold"
                  },
                  {
                        "label": "WLAN SSID: RedeUTFPR • Arquitetura MQTT Pub/Sub (TCP 1883)",
                        "sublabel": "Publisher: MCU0 (Python ≤ 5000 ms) → Broker: Server0 (.10) → Subscriber: Smartphone0 (.105)",
                        "x": 25,
                        "y": 182,
                        "w": 870,
                        "h": 326,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "ac",
                        "label": "Air Conditioner (IoT1)",
                        "sublabel": "Refrigeração (D0 ↔ D2)",
                        "kind": "ac",
                        "x": 175,
                        "y": 58
                  },
                  {
                        "id": "thermostat",
                        "label": "Thermostat (IoT3)",
                        "sublabel": "Set Point: 21°C • Controle D1/D2",
                        "kind": "thermostat",
                        "x": 460,
                        "y": 58
                  },
                  {
                        "id": "furnace",
                        "label": "Furnace (IoT2)",
                        "sublabel": "Calefação (D0 ↔ D1)",
                        "kind": "furnace",
                        "x": 745,
                        "y": 58
                  },
                  {
                        "id": "server",
                        "label": "Server0 (MQTT Broker)",
                        "ip": "192.168.0.10/24",
                        "sublabel": "MQTT Broker (1.3) • TCP 1883 • GW .1",
                        "kind": "server",
                        "x": 460,
                        "y": 225,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "sensor",
                        "label": "Temperature Sensor (IoT0)",
                        "sublabel": "Temp. Analógica → D0 (≤ 5000 ms)",
                        "kind": "sensor",
                        "x": 125,
                        "y": 345
                  },
                  {
                        "id": "mcu",
                        "label": "MCU0 (MCU-PT)",
                        "ip": "DHCP (192.168.0.x)",
                        "sublabel": "Módulo Wi-Fi • Cliente MQTT Python",
                        "kind": "mcu",
                        "x": 310,
                        "y": 345,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "wrt",
                        "label": "Wireless Router0",
                        "ip": "192.168.0.1/24",
                        "sublabel": "WRT300N • SSID: RedeUTFPR • DHCP",
                        "kind": "wireless-router",
                        "x": 535,
                        "y": 395,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "smartphone",
                        "label": "Smartphone0",
                        "ip": "192.168.0.105/24",
                        "sublabel": "App MQTT Client • Subscriber",
                        "kind": "mobile",
                        "x": 785,
                        "y": 345,
                        "vlan": "SSID: RedeUTFPR"
                  }
            ],
            "links": [
                  {
                        "id": "ac-therm",
                        "from": "ac",
                        "to": "thermostat",
                        "fromPort": "D0",
                        "toPort": "D2",
                        "cable": "iot",
                        "subnet": "Cabo IoT (D0 ↔ D2)"
                  },
                  {
                        "id": "therm-furn",
                        "from": "thermostat",
                        "to": "furnace",
                        "fromPort": "D1",
                        "toPort": "D0",
                        "cable": "iot",
                        "subnet": "Cabo IoT (D0 ↔ D1)"
                  },
                  {
                        "id": "sens-mcu",
                        "from": "sensor",
                        "to": "mcu",
                        "fromPort": "D0",
                        "toPort": "D0",
                        "cable": "iot",
                        "subnet": "Cabo IoT (D0 ↔ D0)"
                  },
                  {
                        "id": "mcu-wrt",
                        "from": "mcu",
                        "to": "wrt",
                        "cable": "wireless",
                        "subnet": "MQTT Publish (TCP 1883)"
                  },
                  {
                        "id": "srv-wrt",
                        "from": "server",
                        "to": "wrt",
                        "cable": "wireless",
                        "subnet": "Broker :1883"
                  },
                  {
                        "id": "wrt-sm",
                        "from": "wrt",
                        "to": "smartphone",
                        "cable": "wireless",
                        "subnet": "MQTT Subscribe (TCP 1883)"
                  }
            ],
            "cliOutput": "# MCU0 (MCU-PT) — Global Script Project: MQTT Client (Python)\nfrom gpio import *\nfrom time import *\nimport mqtt\n\nBROKER_IP = '192.168.0.10'\nTOPIC = 'utfpr/iot/temperatura'\n\ndef main():\n    pinMode(0, IN)\n    mqtt.connect(BROKER_IP, 1883)\n    while True:\n        valor_lido = analogRead(0)\n        valor_em_celsius = float((valor_lido / 1024.0) * 200.0 - 100.0)\n        mqtt.publish(TOPIC, '{:.2f} C'.format(valor_em_celsius))\n        delay(2000)  # <= 5000 ms conforme requisito do Lab 04",
            "verificationNotes": [
                  "SSID 'RedeUTFPR' configurada no WRT300N, Server0 (192.168.0.10), MCU0 e Smartphone0 (192.168.0.105)",
                  "Script Python na MCU0 converte leitura via ((Valor_Lido / 1024.0) * 200.0 - 100.0) em intervalo ≤ 5000 ms",
                  "Sensores e atuadores (IoT0 a IoT3) interligados exclusivamente via cabos IoT, isolados da rede Wi-Fi"
            ]
      },
      {
            "id": "iot-lab-01-gateway",
            "discipline": "iot",
            "code": "IOT-LAB-01",
            "title": "Topologia IoT Residencial com DLC100 Home Gateway e IoT Monitor",
            "badge": "Home Gateway • IoT Monitor",
            "summary": "Laboratório de IoT sem fio no Cisco Packet Tracer (Pós-Graduação UTFPR • Lab 01): DLC100 Home Gateway (10.1.1.1/24, SSID 'HomeGateway') operando como ponto de acesso sem fio e IoT Server central, interligando Portão de Garagem (Garage Door IoT8 — 10.1.1.10/24), Termostato (Thermostat IoT9 — 10.1.1.11/24, Auto Cool 20,0°C / Auto Heat 19,0°C), Detector de Movimento (Motion Detector IoT10 — 10.1.1.12/24) e Laptop em DHCP acessando o IoT Monitor (10.1.1.1, admin/admin) para supervisão e acionamento de sensores e atuadores.",
            "equipment": [
                  "DLC100 Home Gateway",
                  "Garage Door (IoT8)",
                  "Thermostat (IoT9)",
                  "Motion Detector (IoT10)",
                  "Laptop (DHCP • IoT Monitor)"
            ],
            "subnets": [
                  "10.1.1.0/24 (Gateway .1 • IoT .10–.12)",
                  "SSID: HomeGateway • IoT Server"
            ],
            "zones": [
                  {
                        "label": "WLAN SSID: HomeGateway • Domínio IoT Residencial (10.1.1.0/24)",
                        "sublabel": "IoT Server: Home Gateway (10.1.1.1) • Sensores e Atuadores + Laptop IoT Monitor",
                        "x": 55,
                        "y": 24,
                        "w": 810,
                        "h": 476,
                        "accent": "gold"
                  }
            ],
            "nodes": [
                  {
                        "id": "hgw",
                        "label": "DLC100 Home Gateway",
                        "ip": "10.1.1.1/24",
                        "sublabel": "SSID: HomeGateway • IoT Server + DHCP",
                        "kind": "wireless-router",
                        "x": 200,
                        "y": 145,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "laptop",
                        "label": "Laptop",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "Desktop → IoT Monitor (admin / admin)",
                        "kind": "pc",
                        "x": 200,
                        "y": 355,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "garage",
                        "label": "Garage Door (IoT8)",
                        "ip": "10.1.1.10/24",
                        "sublabel": "Atuador • Wireless0 Estático • GW .1",
                        "kind": "garage-door",
                        "x": 725,
                        "y": 90,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "thermostat",
                        "label": "Thermostat (IoT9)",
                        "ip": "10.1.1.11/24",
                        "sublabel": "Cool 20.0°C / Heat 19.0°C • GW .1",
                        "kind": "thermostat",
                        "x": 725,
                        "y": 235,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "motion",
                        "label": "Motion Detector (IoT10)",
                        "ip": "10.1.1.12/24",
                        "sublabel": "Sensor • Wireless0 Estático • GW .1",
                        "kind": "motion-detector",
                        "x": 725,
                        "y": 380,
                        "vlan": "SSID: HomeGateway"
                  }
            ],
            "links": [
                  {
                        "id": "hgw-laptop",
                        "from": "hgw",
                        "to": "laptop",
                        "cable": "wireless",
                        "subnet": "802.11 • HTTP :80"
                  },
                  {
                        "id": "hgw-garage",
                        "from": "hgw",
                        "to": "garage",
                        "cable": "wireless",
                        "subnet": "Registro IoT (.10)"
                  },
                  {
                        "id": "hgw-therm",
                        "from": "hgw",
                        "to": "thermostat",
                        "cable": "wireless",
                        "subnet": "Registro IoT (.11)"
                  },
                  {
                        "id": "hgw-motion",
                        "from": "hgw",
                        "to": "motion",
                        "cable": "wireless",
                        "subnet": "Registro IoT (.12)"
                  }
            ],
            "cliOutput": "# Configuração dos Dispositivos IoT e Gateway (UTFPR IoT Lab 01)\nDLC100 Home Gateway:\n  IPv4 LAN: 10.1.1.1 / 255.255.255.0 | SSID Wireless: HomeGateway\n\nGarage Door (IoT8) -> Config > Wireless0 e Settings:\n  IPv4: 10.1.1.10 | Máscara: 255.255.255.0 | Gateway: 10.1.1.1 | IoT Server: Home Gateway\n\nThermostat (IoT9) -> Config > Wireless0 e Settings:\n  IPv4: 10.1.1.11 | Máscara: 255.255.255.0 | Gateway: 10.1.1.1 | Auto Cool: 20.0 °C | Auto Heat: 19.0 °C\n\nMotion Detector (IoT10) -> Config > Wireless0 e Settings:\n  IPv4: 10.1.1.12 | Máscara: 255.255.255.0 | Gateway: 10.1.1.1 | IoT Server: Home Gateway\n\nLaptop -> Desktop > IoT Monitor:\n  Endereço: 10.1.1.1 | Login: admin / Senha: admin -> 3 dispositivos IoT registrados e ativos",
            "verificationNotes": [
                  "Parâmetros configurados na ordem exigida pelo Packet Tracer (IPv4, Máscara de Sub-Rede, Gateway e IoT Server = Home Gateway)",
                  "Laptop obtém IP via DHCP no DLC100 Home Gateway e autentica no IoT Monitor (10.1.1.1, admin/admin)",
                  "Sensores e atuadores (Garage Door IoT8, Thermostat IoT9 e Motion Detector IoT10) respondem em tempo real no painel"
            ]
      }
],
    cliPacketTracer: "<span class=\"c-sin\">[packettracer]</span> 13 topologias Cisco Packet Tracer carregadas: <span class=\"c-cos\">5</span> em Roteadores/Switching/Roteamento, <span class=\"c-cos\">7</span> em Redes Sem Fio (WLC 3504, RADIUS 802.1X, WPA2-PSK, Multi-BSS) e <span class=\"c-cos\">1</span> em IoT — Internet das Coisas (MCU-PT, Broker MQTT TCP/1883). Execute <span class=\"c-gold\">goto packettracer</span>.",
    playgroundItems: [
      {
        title: 'Assistente Magico 3d',
        badge: 'WEBGL / THREE.JS',
        desc: 'Assistente mágico 3D interativo com bloom, GSAP, física, áudio procedural e terminal integrado.',
        url: 'https://binootto.github.io/bruxoarcano/',
        cta: 'Abrir Jogo',
        variant: '',
      },
      {
        title: 'Ibitiraquire 3D Viewer',
        badge: 'TERRENO 3D / STL',
        desc: 'Visualizador topográfico 3D interativo e simulador de rotas e acampamento na Serra do Ibitiraquire.',
        url: 'https://binootto.github.io/ibitiraquire-3d-viewer/',
        cta: 'Abrir Visualizador',
        variant: 'green',
      },
      {
        title: 'Guardiã das araucárias',
        badge: 'THREE.JS / JOGO',
        desc: 'Jogo 3D low-poly de reflorestamento controlando uma Gralha-Azul para plantar e regar araucárias.',
        url: 'https://binootto.github.io/gralhaazul/',
        cta: 'Abrir Jogo',
        variant: 'magenta',
      },
      {
        title: 'Radar de Frequência',
        badge: 'CANVAS / ÁUDIO',
        desc: 'Mini-jogo interativo em HTML5 Canvas e Web Audio API desenvolvido como experimento criativo.',
        url: 'https://binootto.github.io/thauane/',
        cta: 'Abrir Jogo',
        variant: '',
      },
      {
        title: 'Masmorra',
        badge: 'PUZZLE / JOGO',
        desc: 'Jogo de puzzle de lógica em masmorra feito para navegador.',
        url: 'https://binootto.github.io/masmorra/',
        cta: 'Abrir Jogo',
        variant: 'green',
      },
      {
        title: 'Pico Paraná',
        badge: 'EXPEDIÇÃO / CANVAS',
        desc: 'Jogo de expedição escalando o ponto mais alto do Sul do Brasil.',
        url: 'https://binootto.github.io/picoparana/',
        cta: 'Abrir Jogo',
        variant: 'magenta',
      },
      {
        title: 'Malenia ASCII',
        badge: 'ARTE ASCII / WEB',
        desc: 'Arte em ASCII da Malenia, Espada de Miquella, de Elden Ring.',
        url: 'https://binootto.github.io/MaleniaASCII/',
        cta: 'Abrir Experimento',
        variant: '',
      },
    ],
    contactCards: {
      phoneTitle: 'Telefone & WhatsApp',
      phoneSub: <>Contato direto para entrevistas, conversas técnicas e projetos: <strong>+55 (42) 99909-5468</strong>.</>,
      whatsappCta: 'Conversar no WhatsApp Web',
      copyPhoneCta: 'Copiar Telefone',
      linkedinTitle: 'Perfil no LinkedIn',
      linkedinSub: 'Conecte-se no LinkedIn para acompanhar recomendações, marcos de carreira e atualizações profissionais.',
      linkedinCta: 'Abrir LinkedIn',
      githubTitle: 'GitHub & Código',
      githubSub: 'Explore repositórios, experimentos web, scripts de automação e protótipos interativos de interface.',
      githubCta: 'Abrir GitHub',
      photoTitle: 'Fotógrafo Profissional',
      photoSub: <>Narrativa visual e produção multimídia abrangendo fotografia convencional, captura de ação com <strong>GoPro</strong> e cinematografia aérea certificada com <strong>DJI Air 3</strong> — incluindo color grading, enquadramento e pós-processamento.</>,
      photoCta: 'Instagram @shotsbybinotto',
      ytTitle: 'Canal de Gameplays no YouTube',
      ytSub: <>Gameplays, partidas completas e melhores momentos dos jogos digitais que eu jogo — gravados, editados e compartilhados no canal <strong>@binottera</strong>.</>,
      ytCta: 'YouTube @binottera',
      vcfTitle: 'Cartão de Contato Digital',
      vcfSub: <>Baixe um arquivo <strong>.vcf (vCard)</strong> pronto para importar com telefone, localização, LinkedIn e resumo profissional.</>,
      vcfCta: 'Baixar vCard (.vcf)',
    },
    cliWelcome: `Bem-vindo! Digite <span class="c-cos">help</span> e pressione <span class="c-gold">Enter</span> para explorar o currículo interativo de <span class="c-sin">Luiz Matheus Binotto</span>.<br><span class="c-muted">Dicas: <span class="c-gold">Tab</span> para autocompletar • <span class="c-gold">↑/↓</span> para histórico • <span class="c-gold">ESC</span> para fechar.</span>`,
    cliHelp: `
      <div><span class="c-gold">Comandos Principais:</span></div>
      <div>• <span class="c-cos">help</span>             — Lista os comandos disponíveis</div>
      <div>• <span class="c-cos">whoami</span>           — Resumo executivo e perfil profissional</div>
      <div>• <span class="c-cos">experience</span>       — Trajetória profissional ( Dimensa/TOTVS, etc.)</div>
      <div>• <span class="c-cos">stack</span>            — Stack técnica, bancos de dados, BPM, redes e dev</div>
      <div>• <span class="c-cos">education</span>        — Formação acadêmica e certificações</div>
      <div>• <span class="c-cos">architectures</span>    — Architectures | Infrastructures | Automations</div>
      <div>• <span class="c-cos">utilitytools</span>     — Ferramentas Utilitárias (GLB Asset Inspector, CLI Portfolio, Ibitiraquire 3D, MacCleanOrganizer, Chat App, Task Manager API, Choices App, Steam Deals HUD)</div>
      <div>• <span class="c-cos">woodworking3d</span>    — Marcenaria 3D: Estação de Trabalho Industrial (Standing Desk 3D)</div>
      <div>• <span class="c-cos">docs</span>             — Documentos técnicos por frente (Infraestrutura, Suporte, Implantação/Integrações)</div>
      <div>• <span class="c-cos">gamedev</span>          — Game Dev: jogos interativos e laboratórios 3D no navegador</div>
      <div>• <span class="c-cos">topography</span>       — Topografia 3D: malha STL da Serra do Ibitiraquire</div>
      <div>• <span class="c-cos">contact</span>          — WhatsApp, LinkedIn, GitHub, Instagram e vCard</div>
      <div>• <span class="c-cos">goto &lt;secao&gt;</span>     — Fecha o terminal e navega para <span class="c-sin">home</span>, <span class="c-sin">experience</span>, <span class="c-sin">stack</span>, <span class="c-sin">architectures</span>, <span class="c-sin">utilitytools</span>, <span class="c-sin">woodworking3d</span>, <span class="c-sin">docs</span>, <span class="c-sin">gamedev</span>, <span class="c-sin">topography</span> ou <span class="c-sin">contact</span></div>
      <div>• <span class="c-cos">clear</span>            — Limpa o histórico visual do terminal</div>
      <div>• <span class="c-cos">exit</span>             — Fecha a janela do terminal</div>
      <div style="margin-top:6px;"><span class="c-muted">💡 Psst... mentes curiosas também encontram comandos secretos (experimente <span class="c-tan">coffee</span>, <span class="c-tan">matrix</span>, <span class="c-tan">python</span> ou <span class="c-tan">sudo hire-me</span>).</span></div>
    `,
    cliWhoami: `
      <div><span class="c-sin">Luiz Matheus Binotto</span> <span class="c-muted">| Analista de Aplicações I &amp; Analista de Sistemas/Processos</span></div>
      <div>Localização: <span class="c-gold">Ponta Grossa, PR, Brasil</span> • Dupla Cidadania (<span class="c-cos">Alemã / Europeia e Brasileira</span>)</div>
      <div style="margin-top:4px;">Especialista em ecossistemas SaaS de saúde em nuvem (PEP/EHR, RIS, PACS, TISS/TUSS), plataformas B2B financeiras e de seguros (Quiver / Dimensa TOTVS), mapeamento e otimização de processos As-Is/To-Be, diagnósticos complexos em SQL, governança ITSM/ITIL e desenvolvimento web full-stack. Também atua como fotógrafo e cinegrafista aéreo certificado com DJI Air 3 (<span class="c-tan">@shotsbybinotto</span>).</div>
    `,
    cliExperience: `
      <div class="cli-item-block"><span class="c-cos">[Ago 2020 — Mai 2026]</span> <strong>Analista de Suporte Técnico Pleno</strong> @ <span class="c-cos">Dimensa / TOTVS</span><br><span class="c-muted">Plataformas B2B de corretagem de seguros (Quiver Plus, MAX, IN, Virtual), Multicálculo, diagnósticos SQL em produção, Go-Live ERP e governança ITSM/ITIL.</span></div>
      <div class="cli-item-block"><span class="c-sin">[Jul 2019 — Out 2019]</span> <strong>Desenvolvedor de Sistemas Júnior</strong> @ <span class="c-cos">Minhas Audiências</span><br><span class="c-muted">Desenvolvimento web full-stack em plataforma jurídica SaaS com Node.js, AngularJS, MongoDB e APIs REST.</span></div>
      <div class="cli-item-block"><span class="c-tan">[Set 2018 — Abr 2019]</span> <strong>Analista de Suporte Técnico Júnior</strong> @ <span class="c-cos">Medcloud</span><br><span class="c-muted">Apoio à implantação PACS, fluxos DICOM em rede local (LAN), triagem SaaS cloud N1/N2 e treinamento de usuários.</span></div>
      <div class="cli-item-block"><span class="c-gold">[Abr 2018 — Set 2018]</span> <strong>Suporte de TI Júnior</strong> @ <span class="c-cos">Grupo Marista</span><br><span class="c-muted">Infraestrutura LAN/WAN, políticas de acesso e suporte corporativo/acadêmico.</span></div>
      <div class="cli-item-block"><span class="c-sin">[Fev 2016 — Dez 2017]</span> <strong>Assistente de Suporte de TI (Estágio)</strong> @ <span class="c-cos">Continental</span><br><span class="c-muted">Suporte industrial de fábrica e escritórios, coletores de dados, auditoria global de TI e projetos sociais de doação de computadores.</span></div>
      <div class="cli-item-block"><span class="c-cos">[Jan 2015 — Dez 2015]</span> <strong>Assistente de Suporte de TI (Estágio)</strong> @ <span class="c-cos">Prefeitura Municipal de Carambeí</span><br><span class="c-muted">Sistemas de gestão pública, roteadores/switches e rotinas de backup.</span></div>
    `,
    cliStack: `
      <div><span class="c-sin">Dados &amp; BI:</span> SQL, PostgreSQL, NoSQL, MongoDB, Power BI, Excel Avançado</div>
      <div><span class="c-cos">BPM, Governança &amp; ERP:</span> Modelagem As-Is / To-Be, Otimização de Processos, ITSM / ITIL, Gestão de SLA / KPI, SAP MM</div>
      <div><span class="c-gold">Infraestrutura &amp; Redes:</span> Administração Windows &amp; Linux, Virtualização, Segurança de Redes, IoT, TCP/IP &amp; Cloud</div>
      <div><span class="c-tan">Web &amp; Programação:</span> JavaScript, Python, Node.js, Angular, React, APIs REST</div>
    `,
    cliEducation: `
      <div class="cli-item-block"><span class="c-cos">[2022 – Presente | Em Andamento]</span> <strong>Graduação em Processos Gerenciais</strong><br><span class="c-muted">Foco: Inteligência Analítica em Negócios, Modelagem e Otimização de Processos, Governança e Compliance.</span></div>
      <div class="cli-item-block"><span class="c-sin">[2022 – 2024 | Concluído]</span> <strong>Especialização em Redes de Computadores</strong><br><span class="c-muted">Foco: Arquitetura de Redes Corporativas, Segurança, Protocolos e Alta Disponibilidade.</span></div>
      <div class="cli-item-block"><span class="c-sin">[2015 – 2017 | Concluído]</span> <strong>Graduação em Análise e Desenvolvimento de Sistemas</strong><br><span class="c-muted">Foco: Engenharia de Software, Arquitetura Web, Bancos de Dados SQL e Segurança da Informação.</span></div>
      <div class="cli-item-block"><span class="c-gold">[Certificações &amp; Idiomas]</span> Inglês (CCAA — Em Andamento) • Excelência no Atendimento ao Cliente (V2 Consulting, 02/2021)</div>
    `,
    cliArchitectures: `
      <div><span class="c-gold">Architectures | Infrastructures | Automations</span></div>
      <div>• <span class="c-cos">DICOM Gateway Simulation Architecture</span> — Simulação de gateway DICOM/PACS em Linux/WSL2 com Docker, Python (pydicom), DCMTK e Orthanc.</div>
      <div>• <span class="c-cos">Agroindustrial Network Segmentation &amp; IaC Lab</span> — Segmentação de rede, Terraform, Ansible, Docker e testes em Bash nas zonas HQ, Operacional e OT.</div>
      <div>• <span class="c-cos">Web Scraper Binotto</span> — Coletor com FastAPI, Playwright, httpx, BeautifulSoup4 e exportação CSV/XLSX/HTML.</div>
      <div>• <span class="c-cos">Simulações Cisco Packet Tracer</span> — Roteamento, switching, VLANs, wireless e IoT (use <span class="c-sin">goto packettracer</span> ou <span class="c-sin">goto architectures</span>).</div>
    `,
    cliMicroProjects: `
      <div class="cli-item-block"><span class="c-cos">1. GLB Asset Inspector</span> — Visualizador 3D leve no navegador para modelos GLTF/GLB com Three.js e WebGL.<br>Repo: <a href="https://github.com/binootto/glbviewer3d" target="_blank" rel="noopener noreferrer">https://github.com/binootto/glbviewer3d</a> • Demo: <a href="https://binootto.github.io/glbviewer3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/glbviewer3d/</a></div>
      <div class="cli-item-block"><span class="c-sin">2. Interactive CLI Portfolio</span> — Terminal dark estilo macOS feito com React, TypeScript e mini-Python.<br>Repo: <a href="https://github.com/binootto/binootto.github.io" target="_blank" rel="noopener noreferrer">https://github.com/binootto/binootto.github.io</a> • App: <a href="https://binootto.github.io/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/</a></div>
      <div class="cli-item-block"><span class="c-tan">3. Ibitiraquire 3D Terrain &amp; Trail Lab</span> — Visualizador 3D interativo do terreno e trilhas da Serra do Ibitiraquire.<br>Demo: <a href="https://binootto.github.io/ibitiraquire-3d-viewer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d-viewer/</a> • STL: <a href="https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">Baixar STL</a></div>
      <div class="cli-item-block"><span class="c-cos">4. MacCleanOrganizer</span> — Organizador de arquivos desktop em Python com UI inspirada no Terminal do macOS (CustomTkinter).<br>Repo: <a href="https://github.com/binootto/MacCleanOrganizer" target="_blank" rel="noopener noreferrer">https://github.com/binootto/MacCleanOrganizer</a> • Site: <a href="https://binootto.github.io/MacCleanOrganizer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/MacCleanOrganizer/</a></div>
      <div class="cli-item-block"><span class="c-sin">5. Real-Time Chat App</span> — Chat em tempo real com Node.js e WebSockets (salas, usuários, timestamps e geolocalização).<br>Repo: <a href="https://github.com/Binotto/chat-app" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/chat-app</a> • Site: <a href="https://binootto.github.io/chat-app/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/chat-app/</a></div>
      <div class="cli-item-block"><span class="c-cos">6. Task Manager API</span> — API REST multiusuário em Node.js / Express com models, routers, testes e mock do SendGrid.<br>Repo: <a href="https://github.com/Binotto/task-manager-api" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/task-manager-api</a> • Site: <a href="https://binootto.github.io/taskmngapi/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/taskmngapi/</a></div>
      <div class="cli-item-block"><span class="c-gold">7. Choices App</span> — App modular de decisões em React com react-modal, SCSS, Webpack/Babel e Express.<br>Repo: <a href="https://github.com/Binotto/choices-app" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/choices-app</a> • Site: <a href="https://binootto.github.io/choicesapp/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/choicesapp/</a></div>
      <div class="cli-item-block"><span class="c-tan">8. Steam Deals Monitor Bot — Interactive HUD</span> — HUD interativo para monitoramento de ofertas, descontos e alertas da Steam.<br>Repo: <a href="https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD" target="_blank" rel="noopener noreferrer">https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD</a> • Site: <a href="https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/</a></div>
    `,
    cliWoodworking3d: `<div class="cli-item-block"><span class="c-cos">1. Estação de Trabalho Industrial (Standing Desk 3D)</span> — 2,30 m × 0,60 m × 1,03 m • vão livre de 12,5 cm (6 pés) • tampo maciço de 4,2 cm em Garapeira Amarela e Cedrilho Vermelho • metalon galvanizado 30×30 mm + pintura automotiva preto fosco e vermelho acetinado.<br>Site: <a href="https://binootto.github.io/standingdesk3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/standingdesk3d/</a> • Repo: <a href="https://github.com/binootto/standingdesk3d" target="_blank" rel="noopener noreferrer">https://github.com/binootto/standingdesk3d</a></div><br><div class="cli-item-block"><span class="c-cos">2. Banco de Jatobá e Roxinho (Banco Jatobá &amp; Roxinho 3D)</span> — 1,32 m × 1,00 m × 0,82 m • vão livre de 7,8 cm • assento estrutural a 22,3 cm • estrutura em Jatobá + ripas/pranchas em Roxinho + 4 rodízios PU laranja de 52 mm + estofado opcional de 1,23 m em Acquablock Karsten Palmares Bege.<br>Site: <a href="https://binootto.github.io/BancoJatobaRoxinho/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/BancoJatobaRoxinho/</a> • Repo: <a href="https://github.com/binootto/BancoJatobaRoxinho" target="_blank" rel="noopener noreferrer">https://github.com/binootto/BancoJatobaRoxinho</a></div>`,
    cliTechDocs: `
      <div class="cli-item-block"><span class="c-sin">[Analista de Infraestrutura]</span> <strong>04 Checklist de Diagnóstico de Rede e Conectividade</strong> — <a href="https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade" target="_blank" rel="noopener noreferrer">https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade</a></div>
      <div class="cli-item-block"><span class="c-sin">[Analista de Infraestrutura]</span> <strong>05 Arquitetura e Fluxo Operacional</strong> — <a href="https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional" target="_blank" rel="noopener noreferrer">https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional</a></div>
      <div class="cli-item-block"><span class="c-sin">[Analista de Infraestrutura]</span> <strong>06 Roteiro de Auditoria e Hardening Básico</strong> — <a href="https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico" target="_blank" rel="noopener noreferrer">https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analista de Suporte]</span> <strong>Documento de Pré-Análise (Sustentação)</strong> — <a href="https://github.com/binootto/DocPreAnalise" target="_blank" rel="noopener noreferrer">https://github.com/binootto/DocPreAnalise</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analista de Suporte]</span> <strong>01 Roteiro de Diagnóstico e Triagem N2 / N3</strong> — <a href="https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3" target="_blank" rel="noopener noreferrer">https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analista de Suporte]</span> <strong>02 Matriz de Escalonamento e Handover</strong> — <a href="https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover" target="_blank" rel="noopener noreferrer">https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analista de Suporte]</span> <strong>03 Base de Erros Conhecidos (KEDB)</strong> — <a href="https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB" target="_blank" rel="noopener noreferrer">https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB</a></div>
      <div class="cli-item-block"><span class="c-tan">[Analista de Implantação / Integrações]</span> <strong>07 Plano de Implantação, Cronograma e Go-Live</strong> — <a href="https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive" target="_blank" rel="noopener noreferrer">https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive</a></div>
    `,
    cliPlayground: `
      <div class="cli-item-block"><span class="c-cos">1. Masmorra (Puzzle)</span> — Puzzle de lógica em masmorra feito para navegador.<br>Jogar: <a href="https://binootto.github.io/masmorra/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/masmorra/</a></div>
      <div class="cli-item-block"><span class="c-sin">2. Pico Paraná (Aventura)</span> — Escale o ponto mais alto do Sul do Brasil.<br>Jogar: <a href="https://binootto.github.io/ibitiraquire-3d-viewer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d-viewer/</a></div>
      <div class="cli-item-block"><span class="c-cos">3. Guardiã das Araucárias (Jogo Ecológico)</span> — Aventura ambiental nas florestas de araucárias do Paraná.<br>Jogar: <a href="https://binootto.github.io/guardia-das-araucarias/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/guardia-das-araucarias/</a></div>
      <div class="cli-item-block"><span class="c-tan">4. Assistente Mágico 3D (WebGL)</span> — Grimório arcano 3D interativo e assistente mágico.<br>Abrir: <a href="https://binootto.github.io/assistente-magico-3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/assistente-magico-3d/</a></div>
      <div class="cli-item-block"><span class="c-sin">5. Ibitiraquire 3D Viewer (WebGL)</span> — Explorador topográfico 3D da Serra do Ibitiraquire.<br>Abrir: <a href="https://binootto.github.io/ibitiraquire-3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d/</a></div>
      <div class="cli-item-block"><span class="c-gold">6. Radar de Frequência (Lab de Sinais)</span> — Analisador de ondas harmônicas e áudio em tempo real.<br>Abrir: <a href="https://binootto.github.io/radar-frequencia/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/radar-frequencia/</a></div>
      <div class="cli-item-block"><span class="c-tan">7. Malenia ASCII (Arte ASCII)</span> — Arte em ASCII da Malenia do Elden Ring.<br>Abrir: <a href="https://binootto.github.io/MaleniaASCII/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/MaleniaASCII/</a></div>
    `,
    cliTopography: `
      <div><span class="c-gold">Topografia 3D // STL</span></div>
      <div class="cli-item-block"><span class="c-cos">Ibitiraquire 3D (ibitiraquire.stl)</span> — Modelo topográfico em malha STL da Serra do Ibitiraquire (PR) hospedado em binootto/ibitiraquire3d.<br>GitHub: <a href="https://github.com/binootto/ibitiraquire3d/blob/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">ibitiraquire.stl</a> • RAW: <a href="https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">Baixar STL</a> • Repo: <a href="https://github.com/binootto/ibitiraquire3d" target="_blank" rel="noopener noreferrer">binootto/ibitiraquire3d</a></div>
    `,
    cliContact: `
      <div>• <span class="c-cos">Telefone / WhatsApp:</span> <a href="https://web.whatsapp.com/send?phone=5542999095468" target="_blank" rel="noopener noreferrer">+55 (42) 99909-5468</a></div>
      <div>• <span class="c-sin">LinkedIn:</span> <a href="https://www.linkedin.com/in/matheus-binotto-b944622ba/" target="_blank" rel="noopener noreferrer">linkedin.com/in/matheus-binotto-b944622ba</a></div>
      <div>• <span class="c-sin">GitHub:</span> <a href="https://github.com/Binotto" target="_blank" rel="noopener noreferrer">github.com/Binotto</a></div>
      <div>• <span class="c-tan">Canal de Gameplays (YouTube):</span> <a href="https://www.youtube.com/@binottera" target="_blank" rel="noopener noreferrer">youtube.com/@binottera</a></div>
      <div>• <span class="c-tan">Fotografia &amp; Drone:</span> <a href="https://www.instagram.com/shotsbybinotto/" target="_blank" rel="noopener noreferrer">@shotsbybinotto</a></div>
    `,
    cliSudoHire: `
      <div><span class="c-cos">[sudo] senha para recrutador: ********</span></div>
      <div><span class="c-sin">✔ Permissão concedida!</span> Iniciando protocolo de contratação para <span class="c-gold">Luiz Matheus Binotto</span>...</div>
      <div style="margin-top:4px;">• Perfil analítico + 10+ anos em SaaS Saúde, FinTech/Seguros B2B e Infraestrutura de TI: <span class="c-cos">VERIFICADO</span></div>
      <div>• Pronto para otimizar processos, investigar SQL complexo e entregar soluções robustas: <span class="c-cos">CONFIRMADO</span></div>
      <div style="margin-top:6px;">Canais diretos liberados → <a href="https://web.whatsapp.com/send?phone=5542999095468" target="_blank" rel="noopener noreferrer">WhatsApp Web (+55 42 99909-5468)</a> • <a href="https://www.linkedin.com/in/matheus-binotto-b944622ba/" target="_blank" rel="noopener noreferrer">Perfil LinkedIn</a> • <a href="https://github.com/Binotto" target="_blank" rel="noopener noreferrer">GitHub</a></div>
    `,
    cliCoffee: `
      <div class="cli-ascii">      (  )   (   )  )
       ) (   )  (  (
       ( )  (    ) )
       _____________
      &lt;_____________&gt; ___
      |             |/ _ \\
      |   COFFEE    | | | |
      |    200 OK   |_| |_|
      |             |\\___/
      \\_____________/</div>
      <div><span class="c-gold">Status do Sistema:</span> Transformando cafeína em queries SQL otimizadas, fluxos As-Is/To-Be e aplicações web desde 2015. ☕⚡</div>
    `,
    cliMatrixOn: `<span class="c-cos">Acorde, Neo...</span> Tema Matrix ativado. Digite <span class="c-cos">matrix</span> novamente para restaurar o visual padrão.`,
    cliMatrixOff: `<span class="c-sin">Desconectado da Matrix.</span> Tema glassmorphism padrão restaurado.`,
    cliPythonBanner: `<span class="c-gold">Python 3.12.0 (Console Interativo)</span> — Teste cálculos matemáticos como <span class="c-cos">2 + 2</span>, <span class="c-cos">8 * (4 + 3)</span> ou <span class="c-cos">print("Olá!")</span>. Digite <span class="c-tan">exit()</span> para sair.`,
    cliPythonExit: `<span class="c-muted">Sessão do console Python encerrada.</span>`,
    cliRmRfAlert: `<span class="c-tan">⚠️ ALERTA CRÍTICO: Excluindo arquivos do sistema...</span>`,
    cliRmRfJoke: `Ops... Brincadeira! 😉 Reconstruindo estrutura...`,
    cliRmRfRestored: `<span class="c-cos">[✔] Sistema 100% restaurado!</span>`,
    cliGotoUsage: `Uso: <span class="c-cos">goto &lt;secao&gt;</span> — Seções disponíveis: <span class="c-sin">home</span>, <span class="c-sin">experience</span>, <span class="c-sin">stack</span>, <span class="c-sin">architectures</span>, <span class="c-sin">utilitytools</span>, <span class="c-sin">woodworking3d</span>, <span class="c-sin">docs</span>, <span class="c-sin">gamedev</span>, <span class="c-sin">topography</span>, <span class="c-sin">contact</span>.`,
    cliGotoSuccess: (sec: string) => `Navegando para <span class="c-cos">${sec}</span>...`,
    cliNotFound: (cmd: string) => `Comando não encontrado: <span class="c-tan">${cmd}</span>. Digite <span class="c-cos">help</span> para ver os comandos disponíveis.`,
  },
  fr: {
  archTag: '03A // Architectures, Infrastructures & Automations',
  archHeading: 'Architectures | Infrastructures | Automations',
  archSubtitle: 'Architectures d’infrastructure pratiques, laboratoires IaC, automatisations et simulations interactives.',
  archProjects: [
      {
        title: 'Architecture de Simulation de Passerelle DICOM',
        badge: 'DICOM / PACS / DOCKER',
        summary: 'Simulation conteneurisée de passerelle d’imagerie médicale sous Linux/WSL2 avec Docker, Docker Compose, Python (pydicom), DCMTK (storescu/storescp) et Orthanc PACS.',
        stack: ['Docker', 'Python / pydicom', 'DCMTK & Orthanc', 'WSL2'],
        url: 'https://github.com/binootto/DICOM-GATEWAY-SIMULATION-ARCHITECTURE-WSL2',
        cta: 'Voir le Dépôt',
        siteUrl: 'https://binootto.github.io/DICOM-GATEWAY-SIMULATION-ARCHITECTURE-WSL2/',
        siteCta: 'Voir le Site',
        variant: '',
      },
      {
        title: 'Segmentation Réseau Agro-Industrielle, Hardening & IaC',
        badge: 'TERRAFORM / ANSIBLE / IAC',
        summary: 'Laboratoire complet alliant provisionnement déclaratif (Terraform), hardening/baseline (Ansible), validation et smoke test Bash et segmentation par zones (Siège, Unité Opérationnelle et zone OT isolée avec internal = true), incluant le traitement du blocage WAN en zone OT (ignored=1) et le quoting dans baseline.conf.',
        stack: ['Terraform', 'Ansible', 'Docker', 'Bash / Smoke Test'],
        url: 'https://github.com/binootto/infra-agro-iac',
        cta: 'Voir le Dépôt',
        siteUrl: 'https://binootto.github.io/infra-agro-iac/',
        siteCta: 'Voir le Site',
        variant: 'green',
      },
      {
        title: 'Web Scraper Binotto',
        badge: 'PYTHON / FASTAPI / PLAYWRIGHT',
        summary: 'Extracteur et app locale (ex. 127.0.0.1:8000 sous WSL2) avec Python (.venv, pip), FastAPI, Uvicorn, Pydantic, httpx asynchrone, Playwright (Chromium headless avec blocage optionnel des médias), BeautifulSoup4 avec lxml, exports CSV (UTF-8 BOM), XLSX (openpyxl) et HTML brut, HTML5, CSS3, JavaScript, Jinja2 et validation d’URL publiques.',
        stack: ['Python / FastAPI', 'Playwright & httpx', 'BeautifulSoup4 / lxml', 'CSV / XLSX / Jinja2'],
        url: 'https://github.com/binootto/webscrapperbinotto',
        cta: 'Voir le Dépôt',
        siteUrl: 'https://binootto.github.io/webscrapperbinotto/',
        siteCta: 'Voir le Site',
        variant: 'magenta',
      },
  ],
    resumePill: 'CV Interactif',
    navHome: 'Accueil',
    navExperience: 'Expérience',
    navStack: 'Stack & Formation',
    navArchitectures: 'Architectures | Infrastructures | Automations',
    navPlayground: 'GAME DEV',
    navContact: 'Contact',
    heroLocation: 'Luiz Matheus Binotto • Ponta Grossa, PR, Brésil',
    heroLine1: 'Vous êtes maintenant,',
    heroLine2: 'curieux.',
    heroLine3: 'n’hésitez pas à continuer',
    btnExploreText: 'Explorer l’Expérience',
    btnStackText: 'Stack & Formation',
    btnCliText: 'Terminal',
    expTag: '01 // Parcours Professionnel',
    experienceHeading: 'Expérience Professionnelle',
    expSubtitle:
      'Parcours complet couvrant les écosystèmes cloud de santé connectée (Medcloud), les plateformes B2B financières et de courtage d’assurance (Quiver / Dimensa TOTVS), l’analyse de processus métier As-Is/To-Be, le développement web full-stack et les opérations IT industrielles.',
    stackTag: '02 // Compétences & Diplômes',
    stackHeading: 'Stack & Formation',
    stackSubtitle:
      'Formation académique multidisciplinaire en Développement de Systèmes, Processus de Gestion et Réseaux Informatiques, alliée aux données, à la gouvernance et au développement full-stack.',
    microTag: '02b // Projets Appliqués, Outils & Études de Cas',
    microHeading: 'Vibe Coding',
    microSubtitle:
      'Outils ciblés, Desktop Apps, visionneuses 3D/2D et applications légères sur navigateur conçues pour une itération rapide et concrète.',
    woodwork3dTag: '02b-2 // Modèles 3D Interactifs de Menuiserie Industrielle',
    woodwork3dHeading: 'Menuiserie 3D',
    woodwork3dSubtitle: 'Modèles 3D interactifs de mobilier sur mesure alliant bois nobles, acier galvanisé et cotes d’atelier.',
    woodwork3dItems: [
      {
        title: 'Poste de Travail Industriel (Standing Desk 3D)',
        badge: '2,30m × 0,60m × 1,03m // 3D WEB',
        summary: 'Bureau assis-debout / desserte industrielle (2,30 m × 0,60 m × 1,03 m) avec garde au sol de 12,5 cm sur 6 pieds, plateau massif de 4,2 cm en bois Garapeira Amarela et Cedrilho Vermelho, profilés 30×30 mm galvanisés et peinture automobile noir mat et rouge industriel satiné.',
        specs: [
          { label: 'Dimensions', value: '2,30 m × 0,60 m × 1,03 m' },
          { label: 'Garde & Pieds', value: '12,5 cm • 6 pieds (4 angles + 2 centraux)' },
          { label: 'Plateau Massif', value: '4,2 cm avec léger débord périmétrique' },
          { label: 'Structure', value: 'Tube galvanisé 30×30 mm + tôles' },
        ],
        modules: [
          'Niveau supérieur : 3 grands tiroirs alignés sous le plateau avec poignées tubulaires noir mat.',
          'Bas gauche : doubles portes battantes vitrées en métal déployé losange noir avec loquet central supérieur, poignées verticales internes et tablette bois.',
          'Bas centre : 2 tiroirs superposés en bois noble avec poignées tubulaires noires.',
          'Bas droite : doubles portes style conteneur maritime (tôle ondulée) rouge satiné avec 4 charnières externes, 2 barres verticales et verrou galvanisé.',
          'Côtés hybrides : bande supérieure en bois noble alignée aux tiroirs + partie basse en tôle noir mat en retrait avec 2 montants verticaux formant 3 travées.',
        ],
        materials: ['Garapeira Amarela (Bois Jaune)', 'Cedrilho Vermelho (Bois Rouge)', 'Acier Galvanisé 30×30', 'Noir Mat & Rouge Satiné'],
        siteUrl: 'https://binootto.github.io/standingdesk3d/',
        siteCta: 'Ouvrir le Site 3D',
        url: 'https://github.com/binootto/standingdesk3d',
        cta: 'Voir le Dépôt',
        variant: '',
      },
      {
        title: 'Banc Jatobá & Roxinho (Banco Jatobá & Roxinho 3D)',
        badge: '1,32m × 1,00m × 0,82m // 3D WEB',
        summary: 'Banc / banquette basse sur roulettes associant structure massive en Jatobá (côtés de 14,5 cm × 4,2 cm, 3 longrines, cadre incliné du dossier) et lames/planches en Roxinho violet profond (6 lattes d’assise et 4 planches de dossier avec boulons noirs et rondelle), 4 roulettes pivotantes noir mat avec roues PU orange de 52 mm (7,8 cm de garde au sol, 22,3 cm d’assise structurelle) et coussins sur mesure en option (1,23 m) en Acquablock Karsten Palmares Bege avec passepoil lin fendi et 2 coussins lombaires vert olive/mousse.',
        specs: [
          { label: 'Dimensions', value: '1,32 m × 1,00 m × 0,82 m' },
          { label: 'Garde & Assise', value: '7,8 cm sol • 22,3 cm assise brute' },
          { label: 'Roulettes (4×)', value: 'PU orange 52 mm + noyau noir' },
          { label: 'Sellerie (Opt.)', value: '1,23 m • 13 cm assise + 11,5 cm dossier (~10°)' },
        ],
        modules: [
          'Structure Jatobá : ceinture périmétrique (côtés 14,5 cm de haut × 4,2 cm d’épaisseur, traverses avant/arrière), 3 longrines internes, dossier incliné (~10°) et traverses arrière.',
          'Assise et dossier Roxinho : 6 lattes espacées à l’assise et 4 larges planches horizontales au dossier en bois pourpre/violet naturel avec nuances organiques et vis noires à rondelle.',
          'Roulettes industrielles : 4 ensembles pivotants en acier noir mat vissés aux angles avec chapes articulées et roues polyuréthane orange 52 mm à noyau noir.',
          'Sellerie optionnelle sur mesure : largeur 1,23 m, coussin d’assise 13 cm, dossier 11,5 cm (~10°), tissu imperméable Acquablock Karsten Palmares Bege, passepoil lin fendi, 3 cannelures verticales et 2 coussins lombaires vert olive.',
        ],
        materials: ['Bois Jatobá', 'Bois Roxinho', 'Roulettes PU Orange 52mm', 'Acquablock Karsten Palmares Bege'],
        siteUrl: 'https://binootto.github.io/BancoJatobaRoxinho/',
        siteCta: 'Ouvrir le Site 3D',
        url: 'https://github.com/binootto/BancoJatobaRoxinho',
        cta: 'Voir le Dépôt',
        variant: 'green',
      },    ],
    docsTag: '02c // Gouvernance, Runbooks & Modèles Opérationnels',
    docsHeading: 'Docs Techniques',
    docsSubtitle:
      'Dossiers techniques standardisés, listes de contrôle de diagnostic et guides de déploiement classés par rôle : Analyste Infrastructure, Analyste Support et Analyste Déploiement/Intégrations.',
    docsAllTracksLabel: 'Tous les Pôles (8)',
    playgroundTag: '03 // Expériences Interactives & Jeux',
    playgroundHeading: 'Playground',
    playgroundSubtitle:
      'Mini-jeux sur navigateur, terrains 3D WebGL & laboratoires arcaniques et analyseurs de signaux interactifs hébergés sur GitHub Pages.',
    contactTag: '04 // Canaux Directs',
    contactHeading: 'Contact & Réseaux',
    contactSubtitle:
      'Basé à Ponta Grossa, PR, Brésil — Double Nationalité (Allemande / Européenne & Brésilienne). Ouvert aux opportunités en Analyse de Systèmes, Optimisation de Processus, Gouvernance IT et Production Visuelle Créative.',
    pauseLabel: 'Pause',
    playLabel: 'Lecture',
    focusLabel: 'Focus Fond',
    toastPhone: 'Téléphone copié dans le presse-papiers : ',
    toastWhatsapp: 'Ouverture de WhatsApp Web (+55 42 99909-5468)...',
    toastVcf: 'Luiz_Matheus_Binotto.vcf téléchargé',
    toastFocus: 'Mode Focus actif — faites glisser le point sur le cercle trigonométrique',
    toastAlien: '🛸 Rayon activé — ouverture de Contact !',
    toastJupiter: '🪐💥 JUPITER PULVÉRISÉE !',
    toastBigBang: '💥 SINGULARITÉ 25.0x ATTEINTE — BIG BANG !',
    experiences: [
{
        title: 'Analyste Support II',
        period: 'Août 2020 — Mai 2026',
        company: 'Dimensa / TOTVS • Télétravail (São Paulo, SP)',
        accent: 'var(--accent-cos)',
        highlight: true,
        periodStyle: {
          color: 'var(--accent-cos)',
          background: 'rgba(0, 255, 136, 0.12)',
          borderColor: 'rgba(0, 255, 136, 0.3)',
        },
        bullets: [
          <>Support technique et consultatif spécialisé sur des plateformes B2B critiques de finance et d’assurance aux niveaux N1/N2, avec une maîtrise fonctionnelle et technique des écosystèmes <strong>Quiver Plus</strong>, <strong>Quiver MAX</strong>, <strong>Quiver IN</strong> et <strong>Quiver Virtual</strong>.</>,
          <>Diagnostic et stabilisation des flux de courtage sur <strong>Quiver Plus / MAX / IN / Virtual</strong> — cycle de vie des polices et propositions, traitement automatisé des fichiers assureurs (<em>baixa automática</em>), rapprochement des commissions, sinistres, CRM, portails courtiers et intégrations <em>Multicálculo</em> — réduisant le retraitement opérationnel.</>,
          <>Réalisation de cartographies de processus métier <strong>As-Is / To-Be</strong>, recueil des besoins et élimination des goulots d’étranglement pour aligner le système sur les opérations des courtiers.</>,
          <>Écriture de requêtes <strong>SQL</strong> complexes pour isoler les anomalies en production, auditer les règles métier et de commissions, produire des rapports opérationnels et assainir les données.</>,
          <>Pilotage des jalons de déploiement et des opérations assistées de <em>Go-Live</em>, garantissant la stabilité après bascule et la formation des utilisateurs des systèmes et référents clés.</>,
          <>Structuration des playbooks techniques, dictionnaires de données et articles de base de connaissances sous gouvernance <strong>ITSM / ITIL</strong> afin d’accélérer les diagnostics et le respect des SLA.</>,
        ],
        tags: [
          'Quiver Plus / MAX / IN / Virtual',
          'Courtage d’Assurance & Multicálculo',
          'Cartographie As-Is / To-Be',
          'Diagnostics SQL en Production',
          'Go-Live ERP & Formation Utilisateurs',
          'Gouvernance ITSM / ITIL',
        ],
      },
{
        title: 'Développeur Systèmes Junior',
        period: 'Juil 2019 — Oct 2019',
        company: 'Minhas Audiências • Ponta Grossa, PR',
        accent: 'var(--accent-sin)',
        highlight: false,
        periodStyle: {},
        bullets: [
          <>Développement full-stack de nouvelles fonctionnalités et résolution d’incidents en production sur une plateforme web SaaS juridique avec <strong>Node.js</strong> côté back-end et <strong>AngularJS</strong> côté front-end.</>,
          <>Modélisation des documents, optimisation des requêtes et maintien de l’intégrité des données au sein des collections <strong>MongoDB</strong> (NoSQL).</>,
          <>Création, intégration et maintenance d’<strong>API RESTful</strong>, avec suivi complet des livraisons et diagnostics entre préproduction et production.</>,
        ],
        tags: ['Node.js', 'AngularJS', 'MongoDB', 'API REST'],
      },
{
        title: 'Analyste Support Technique Junior',
        period: 'Sep 2018 — Avr 2019',
        company: 'Medcloud • Ponta Grossa, PR',
        accent: 'var(--accent-tan)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-tan)',
          background: 'rgba(255, 0, 127, 0.1)',
          borderColor: 'rgba(255, 0, 127, 0.25)',
        },
        bullets: [
          <>Support au <strong>déploiement de systèmes PACS</strong> et structuration/diagnostic des <strong>flux DICOM sur réseaux locaux (LAN)</strong>, incluant <em>AE Title</em>, ports/IP, tests de communication entre modalités d’imagerie et serveurs PACS ainsi que la réduction des échecs de transfert.</>,
          <>Support technique cloud SaaS et <strong>triage d’incidents N1/N2</strong> pour des cliniques et hôpitaux en environnement haute disponibilité.</>,
          <>Investigation des problèmes de connectivité, incohérences d’enregistrement et surveillance des intégrations web afin d’éviter toute interruption de flux.</>,
          <>Conduite de l’onboarding et de formations pratiques pour les utilisateurs afin d’assurer une adoption fluide et de réduire les tickets récurrents.</>,
        ],
        tags: ['Déploiement PACS', 'Flux DICOM & Réseau Local', 'Cloud SaaS & Triage N1/N2', 'Formation Utilisateurs'],
      },
{
        title: 'Support IT Junior',
        period: 'Avr 2018 — Sep 2018',
        company: 'Grupo Marista • Ponta Grossa, PR',
        accent: 'var(--accent-gold)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-gold)',
          background: 'rgba(255, 209, 102, 0.1)',
          borderColor: 'rgba(255, 209, 102, 0.26)',
        },
        bullets: [
          <>Maintenance préventive et corrective de l’infrastructure IT, des réseaux locaux et étendus (<strong>LAN/WAN</strong>), des serveurs et équipements réseau pour garantir la continuité de service.</>,
          <>Administration des comptes utilisateurs, des droits d’accès et des politiques de sécurité conformément aux normes institutionnelles de sécurité de l’information.</>,
          <>Support N1/N2 matériel, postes de travail et logiciels d’entreprise pour les départements académiques et administratifs, incluant la standardisation et le suivi des actifs.</>,
          <>Appui <strong>administratif, logistique et technique lors d’événements et festivités étudiantes</strong>, assurant la mise en place des infrastructures réseau, des équipements audiovisuels et le suivi opérationnel sur site.</>,
        ],
        tags: ['Réseaux LAN / WAN', 'Gestion des Accès', 'Cycle de Vie des Actifs IT', 'Opérations & Événementiel'],
      },
{
        title: 'Assistant Support IT (Stagiaire)',
        period: 'Fév 2016 — Déc 2017',
        company: 'Continental • Ponta Grossa, PR',
        accent: 'var(--accent-sin)',
        highlight: false,
        periodStyle: {},
        bullets: [
          <>Support technique N1/N2 de première ligne pour les opérations d’usine et les bureaux corporatifs : postes fixes, ordinateurs portables, terminaux industriels et déploiement d’OS.</>,
          <>Assistance à la surveillance réseau en atelier, au câblage structuré et à la connectivité des terminaux sous gouvernance IT mondiale, sécurité et conformité d’audit.</>,
          <>Création et structuration de <strong>projets sociaux de don d’ordinateurs</strong>, incluant le reconditionnement matériel, l’effacement sécurisé des données, le déploiement d’OS et la mise à disposition pour des structures communautaires.</>,
        ],
        tags: ['Support Industriel & Corporatif', 'Réseaux & Câblage', 'Conformité & Audit Global', 'Projets Sociaux & Inclusion'],
      },
{
        title: 'Assistant Support IT (Stagiaire)',
        period: 'Jan 2015 — Déc 2015',
        company: 'Prefeitura Municipal de Carambeí • Carambeí, PR',
        accent: 'var(--accent-cos)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-cos)',
          background: 'rgba(0, 255, 136, 0.1)',
          borderColor: 'rgba(0, 255, 136, 0.25)',
        },
        bullets: [
          <>Support aux systèmes intégrés de gestion publique, à l’infrastructure réseau locale (routeurs, switches et câblage structuré), aux droits d’accès et aux routines quotidiennes de sauvegarde pour assurer la continuité des données.</>,
          <>Assistance N1/N2 matériel, systèmes d’exploitation et outils bureautiques auprès des agents municipaux de différents services.</>,
        ],
        tags: ['Systèmes Publics', 'Routeurs & Switches', 'Sauvegardes & Accès'],
      }
    ],
    stackSection: {
      skillsTitle: 'Stack Technique & Compétences',
      skillsBadge: 'Compétences Clés',
      skillGroups: [
        {
          label: 'Données, Bases de Données & Business Intelligence',
          chips: ['SQL', 'PostgreSQL', 'NoSQL', 'MongoDB', 'Power BI', 'Excel Avancé'],
        },
        {
          label: 'Gestion des Processus Métier (BPM), Gouvernance & ERP',
          chips: ['Modélisation As-Is / To-Be', 'Optimisation de Processus', 'ITSM / ITIL', 'Gestion SLA / KPI', 'SAP MM'],
        },
        {
          label: 'Infrastructure, Réseaux & Développement Web',
          chips: [
            'Administration Réseaux Windows & Linux',
            'Virtualisation de Serveurs',
            'Sécurité Réseau',
            'Internet des Objets (IoT)',
            'TCP/IP & Infrastructure Cloud',
            'JavaScript',
            'Python',
            'Node.js',
            'Angular',
            'React',
            'API REST',
          ],
        },
      ],
      eduTitle: 'Formation Académique',
      eduBadge: 'Diplômes',
      degrees: [
        {
          degree: 'Bachelor Technologique en Processus de Gestion',
          period: '2022 – Présent',
          status: 'En cours',
          ongoing: true,
          focusLabel: 'Axe Académique :',
          focusText: 'Intelligence Analytique d’Affaires, Modélisation et Optimisation des Processus, Gouvernance et Conformité.',
          highlightLabel: 'Point Fort :',
          highlightText: 'Application pratique de l’analyse de données pour la prise de décision et la performance opérationnelle.',
        },
        {
          degree: 'Spécialisation Postgrade en Réseaux Informatiques',
          period: '2022 – 2024',
          status: 'Terminé',
          ongoing: false,
          focusLabel: 'Axe Académique :',
          focusText: 'Architecture des Réseaux d’Entreprise, Sécurité Réseau, Protocoles de Communication et Gestion d’Infrastructure IT.',
          highlightLabel: 'Point Fort :',
          highlightText: 'Diagnostic avancé de connectivité, atténuation des pannes réseau et garantie de disponibilité en environnements critiques.',
        },
        {
          degree: 'Bachelor Technologique en Analyse et Développement de Systèmes',
          period: '2015 – 2017',
          status: 'Terminé',
          ongoing: false,
          focusLabel: 'Axe Académique :',
          focusText: 'Génie Logiciel, Architecture des Systèmes Web, Bases de Données (SQL) et Sécurité de l’Information.',
          highlightLabel: 'Point Fort :',
          highlightText: 'Résolution d’incidents complexes, intégration d’applications et logique de programmation pour environnements cloud et web.',
        },
      ],
      addTitle: 'Formation Complémentaire',
      addBadge: 'Certifications',
      additional: [
        {
          title: 'Études de Langue Anglaise',
          meta: 'CCAA • Paraná, Brésil',
          status: 'En cours',
          ongoing: true,
        },
        {
          title: 'Excellence en Service Client (7 Heures)',
          meta: '7h • 02/2021 • V2 Consulting',
          status: 'Certifié',
          ongoing: false,
        },
        {
          title: 'Agent de Développement Socio-Environnemental (200 Heures)',
          meta: '200h • Institut Fédéral d’Éducation, Science et Technologie du Rio Grande do Sul (IFRS)',
          status: 'Certifié',
          ongoing: false,
        },
        {
          title: 'Gestion du Temps et Productivité (20 Heures)',
          meta: '20h • Université Pontificale Catholique du Paraná (PUCPR)',
          status: 'Certifié',
          ongoing: false,
        },
        {
          title: 'H5P : Création de Contenus Interactifs (45 Heures)',
          meta: '45h • Université Fédérale du Paraná (UFPR)',
          status: 'Certifié',
          ongoing: false,
        },
        {
          title: 'Hackathon Vida (48 Heures)',
          meta: '48h • Université d’État de Ponta Grossa (UEPG)',
          status: 'Certifié',
          ongoing: false,
        },
      ],
    },
    microProjects: [

      {
        title: 'Inspecteur de Modèles GLB',
        badge: 'THREE.JS / GLTF',
        summary: 'Visionneuse 3D navigateur pour charger, faire pivoter et éclairer des modèles GLTF/GLB avec Three.js et WebGL, hébergée sur GitHub Pages.',
        stack: ['Three.js', 'WebGL / GLB', 'TypeScript', 'GitHub Pages'],
        url: 'https://github.com/binootto/glbviewer3d',
        cta: 'Voir le Dépôt',
        siteUrl: 'https://binootto.github.io/glbviewer3d/',
        siteCta: 'Ouvrir la Démo',
        variant: 'green',
      },
      {
        title: 'Portfolio Terminal Interactif',
        badge: 'TERMINAL / CLI',
        summary: 'Terminal sombre style macOS conçu avec React, TypeScript, HTML5 et CSS3, incluant raccourcis (flèches, Tab, Échap), navigation et mini-interpréteur Python.',
        stack: ['React', 'TypeScript', 'HTML5 / CSS3', 'Mini-Python'],
        url: 'https://github.com/binootto/binootto.github.io',
        cta: 'Voir le Dépôt',
        siteUrl: 'https://binootto.github.io/',
        siteCta: 'Lancer l’App',
        variant: 'magenta',
      },
      {
        title: 'Relief 3D & Sentiers d’Ibitiraquire',
        badge: '3D / STL / WEB',
        summary: 'Visionneuse 3D des maillages STL et étapes du Pico Paraná et de la Serra do Ibitiraquire avec React, TypeScript, Three.js et WebGL sur GitHub Pages.',
        stack: ['React & TypeScript', 'Three.js / STL', 'Relief 3D', 'GitHub Pages'],
        url: 'https://binootto.github.io/ibitiraquire-3d-viewer/',
        cta: 'Ouvrir la Démo',
        siteUrl: 'https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl',
        siteCta: 'Télécharger STL',
        variant: '',
      },
      {
        title: 'MacCleanOrganizer',
        badge: 'PYTHON / DESKTOP UI',
        summary: 'Organiseur desktop sombre style Terminal macOS en Python et CustomTkinter qui analyse la racine, trie par extension, évite l’écrasement et gère l’annulation (undo).',
        stack: ['Python', 'CustomTkinter', 'Système de Fichiers', 'Undo Sécurisé'],
        url: 'https://github.com/binootto/MacCleanOrganizer',
        cta: 'Voir le Dépôt',
        siteUrl: 'https://binootto.github.io/MacCleanOrganizer/',
        siteCta: 'Voir le Site',
        variant: 'green',
      },
      {
        title: 'Application de Chat en Temps Réel',
        badge: 'NODE.JS / WEBSOCKETS / FRONTEND',
        summary: 'Chat en temps réel (commits du 13 mai au 1er juin 2019 ; chat-app-master.zip, 20 entrées, ~133 Ko) avec backend en src/index.js, src/utils/users.js et src/utils/messages.js et frontend statique dans public/ (index.html, chat.html, css/styles.css, css/styles.min.css, img/chat.png, js/chat.js) couvrant salons, liste d’utilisateurs, horodatage, géolocalisation, états de formulaire/bouton, défilement auto et guide visuel index.html.',
        stack: ['Node.js / WebSockets', 'JavaScript (src & public)', 'HTML5 / CSS3', 'GitHub Pages'],
        url: 'https://github.com/Binotto/chat-app',
        cta: 'Voir le Dépôt',
        siteUrl: 'https://binootto.github.io/chat-app/',
        siteCta: 'Voir le Site',
        variant: '',
      },
      {
        title: 'Task Manager API',
        badge: 'NODE.JS / EXPRESS / REST API',
        summary: 'API et app backend de gestion de tâches multi-utilisateurs (premier commit le 27/04/2019 ; activité surtout jusqu’en mai 2019 ; mises à jour du README.md en 2019 et 2021) séparant app.js et index.js avec dossiers db, emails, middleware, models et routers, tests, fixtures et mock SendGrid ; adaptée aux bases CRUD et documentée dans index.html et README.md.',
        stack: ['Node.js / Express', 'API REST & Tests', 'db / models / routers', 'GitHub Pages'],
        url: 'https://github.com/Binotto/task-manager-api',
        cta: 'Voir le Dépôt',
        siteUrl: 'https://binootto.github.io/taskmngapi/',
        siteCta: 'Voir le Site',
        variant: 'green',
      },
      {
        title: 'Choices App',
        badge: 'REACT / WEBPACK / EXPRESS',
        summary: 'Application d’étude legacy de choix/décisions (16–31 mai 2019 ; 128 commits) avec composants React (Header, Action, Options, Option, AddOption, Footer), react-modal, persistance, SCSS/normalize.css, Babel/Webpack (mini-css-extract-plugin), serveur Node/Express, historique Heroku, prototypes ES6+/React et plan de modernisation.',
        stack: ['React & react-modal', 'SCSS & Webpack / Babel', 'Node.js / Express', 'GitHub Pages'],
        url: 'https://github.com/Binotto/choices-app',
        cta: 'Voir le Dépôt',
        siteUrl: 'https://binootto.github.io/choicesapp/',
        siteCta: 'Voir le Site',
        variant: '',
      },
      {
        title: 'Steam Deals Monitor Bot — Interactive HUD',
        badge: 'AUTOMATISATION / STEAM DEALS / HUD',
        summary: 'Interface HUD interactive et tableau de suivi pour surveiller les promotions, remises et alertes de jeux Steam façon télémétrie.',
        stack: ['Steam Deals', 'Bot de Surveillance', 'HUD Interactif', 'GitHub Pages'],
        url: 'https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD',
        cta: 'Voir le Dépôt',
        siteUrl: 'https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/',
        siteCta: 'Voir le Site',
        variant: 'magenta',
      },
    ],
    techDocTracks: [
      {
        id: 'infra',
        roleTitle: 'Analyste Infrastructure',
        roleBadge: 'INFRA / RÉSEAUX / SÉCURITÉ',
        roleSummary:
          'Checklist de diagnostic réseau et connectivité, architecture et flux opérationnel, et guide d’audit et hardening de base.',
        docs: [
          {
            title: 'Checklist de Diagnostic Réseau & Connectivité',
            badge: '04 // IT / RÉSEAUX',
            summary:
              'Liste de contrôle pratique pour vérifier la résolution DNS, le routage, les ports pare-feu, la latence/perte de paquets et la connectivité.',
            deliverables: ['TCP/IP & DNS', 'Pare-feu & Ports', 'Latence & Paquets', 'Checklist Réseau'],
            url: 'https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade',
            cta: 'Ouvrir le Dépôt',
            variant: '',
          },
          {
            title: 'Architecture & Flux Opérationnel',
            badge: '05 // IT / ARCHITECTURE',
            summary:
              'Vue structurée de la communication entre composants, des flux opérationnels, des dépendances et des points de contingence.',
            deliverables: ['Flux Opérationnel', 'Architecture', 'Dépendances', 'Contingence'],
            url: 'https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional',
            cta: 'Ouvrir le Dépôt',
            variant: '',
          },
          {
            title: 'Guide d’Audit & Hardening de Base',
            badge: '06 // IT / HARDENING',
            summary:
              'Guide de vérification pour l’audit opérationnel, le renforcement des accès, l’exposition des services, les sauvegardes et la configuration.',
            deliverables: ['Audit Opérationnel', 'Hardening de Base', 'Sauvegardes', 'Sécurité'],
            url: 'https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico',
            cta: 'Ouvrir le Dépôt',
            variant: '',
          },
        ],
      },
      {
        id: 'support',
        roleTitle: 'Analyste Support',
        roleBadge: 'SOUTIEN / N2-N3 / ITSM',
        roleSummary:
          'Document de pré-analyse soutien, guide de diagnostic et triage N2/N3, matrice d’escalade/handover et base d’erreurs connues (KEDB).',
        docs: [
          {
            title: 'Document de Pré-Analyse (Soutien)',
            badge: 'SOUTIEN / PRÉ-ANALYSE',
            summary:
              'Document de pré-analyse utilisé au sein du département de soutien pour structurer le triage des tickets, l’analyse des causes racines, le périmètre d’impact et le suivi de résolution.',
            deliverables: ['Triage Tickets', 'Cause Racine (RCA)', 'Périmètre d’Impact', 'Relais N2/N3'],
            url: 'https://github.com/binootto/DocPreAnalise',
            cta: 'Télécharger le Document',
            variant: 'green',
          },
          {
            title: 'Guide de Diagnostic & Triage N2 / N3',
            badge: '01 // SUPPORT / N2-N3',
            summary:
              'Procédure de triage et d’investigation N2/N3 couvrant l’isolement des symptômes, la reproduction, les logs/requêtes et l’impact.',
            deliverables: ['Triage N2/N3', 'Cause Racine', 'Logs & Diagnostic', 'Escalade'],
            url: 'https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3',
            cta: 'Ouvrir le Dépôt',
            variant: '',
          },
          {
            title: 'Matrice d’Escalade & Handover',
            badge: '02 // SUPPORT / HANDOVER',
            summary:
              'Modèle standardisé d’escalade et de passage de relais entre équipes ou niveaux de support sans perte de contexte.',
            deliverables: ['Matrice Escalade', 'Relais d’Équipe', 'Preuves', 'Action Suivante'],
            url: 'https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover',
            cta: 'Ouvrir le Dépôt',
            variant: '',
          },
          {
            title: 'Base d’Erreurs Connues (KEDB)',
            badge: '03 // SUPPORT / KEDB',
            summary:
              'Fiche structurée des erreurs connues documentant symptômes, cause racine, contournement, correction définitive et prévention.',
            deliverables: ['Erreurs Connues (KEDB)', 'Contournement', 'Correction Définitive', 'Prévention'],
            url: 'https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB',
            cta: 'Ouvrir le Dépôt',
            variant: '',
          },
        ],
      },
      {
        id: 'deployment',
        roleTitle: 'Analyste Déploiement / Intégrations',
        roleBadge: 'GO-LIVE / INTÉGRATIONS / UAT',
        roleSummary:
          'Plan de déploiement, planning par étapes, points de contrôle d’intégration et mise en production (Go-Live).',
        docs: [
          {
            title: 'Plan de Déploiement, Planning & Go-Live',
            badge: '07 // DÉPLOIEMENT / GO-LIVE',
            summary:
              'Guide structuré avec plan de déploiement, calendrier par phases, validation des intégrations, critères UAT et bascule Go-Live.',
            deliverables: ['Plan Déploiement', 'Planning', 'Intégrations', 'Go-Live'],
            url: 'https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive',
            cta: 'Ouvrir le Dépôt',
            variant: 'magenta',
          },
        ],
      },
    ],
    packetTracerTag: "05 // Topologies Réseau (Cisco Packet Tracer)",
    packetTracerHeading: "Simulations Cisco Packet Tracer",
    packetTracerSubtitle: "Topologies réseau résolues sous Cisco Packet Tracer en troisième cycle (Réseaux & Cloud Computing) — réparties entre Routeurs, Commutation & Routage (5 labs), Réseaux Sans Fil (7 labs) et IoT — Internet des Objets (2 labs).",
    packetTracerFilterAll: "Toutes les Topologies",
    packetTracerFilterRouting: "Routeurs, Commutation & Routage",
    packetTracerFilterWireless: "Réseaux Sans Fil",
    packetTracerFilterIot: "IoT — Internet des Objets",
    packetTracerCableIot: "Câble IoT Personnalisé (D0/D1/D2)",
    packetTracerCableWireless: "Liaison Sans Fil 802.11",
    packetTracerInspectorTitle: "Équipement Sélectionné",
    packetTracerInspectorHint: "Cliquez sur un routeur, commutateur ou poste du schéma pour inspecter son IP, son VLAN et ses interfaces.",
    packetTracerCableStraight: "Câble Droit (Straight-Through)",
    packetTracerCableCrossover: "Câble Croisé (Crossover)",
    packetTracerCableTrunk: "Lien Trunk 802.1Q",
    packetTracerTopologies: [
      {
            "id": "stp-challenge",
            "discipline": "routing",
            "code": "DÉFI-STP",
            "title": "Spanning Tree Protocol (STP) — Élection Root Bridge S3",
            "badge": "Convergence STP • Redondance L2",
            "summary": "Évite les boucles de niveau 2 dans un anneau de trois commutateurs (S1, S2, S3) où S2 était initialement Root Bridge. En abaissant la priorité STP de S3 à 4096, S3 devient Root Bridge (« This bridge is the root »), le lien S1–S3 passe en Forwarding (FWD) et le port de S1 vers S2 est bloqué (Altn BLK / LED ambre).",
            "equipment": [
                  "3x Switch L2 2960",
                  "Priorité STP 4096",
                  "Root Bridge S3",
                  "Port Bloqué S1 (Ambre)"
            ],
            "subnets": [
                  "VLAN 1 (IEEE 802.1D STP)"
            ],
            "zones": [
                  {
                        "label": "Anneau STP Convergé • Root Bridge : S3 (Priorité 4096)",
                        "sublabel": "S1–S3 Forwarding (FWD) • S1–S2 Bloqué sur S1 (Altn BLK)",
                        "x": 120,
                        "y": 35,
                        "w": 680,
                        "h": 455,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "BID 32769:00E0.F947.5563",
                        "kind": "switch-l2",
                        "x": 260,
                        "y": 125,
                        "vlan": "Non-Root Bridge"
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "BID 32769:0001.42AC.AA64",
                        "kind": "switch-l2",
                        "x": 660,
                        "y": 125,
                        "vlan": "Non-Root Bridge"
                  },
                  {
                        "id": "s3",
                        "label": "S3 (Root)",
                        "sublabel": "ROOT • BID 4096:000A.F3C0.8A77",
                        "kind": "switch-l2",
                        "x": 460,
                        "y": 365,
                        "vlan": "Root Bridge (Priority 4096)"
                  }
            ],
            "links": [
                  {
                        "id": "s1-s2",
                        "from": "s1",
                        "to": "s2",
                        "fromPort": "BLK",
                        "toPort": "FWD",
                        "cable": "blocked",
                        "subnet": "Altn BLK @ S1"
                  },
                  {
                        "id": "s1-s3",
                        "from": "s1",
                        "to": "s3",
                        "fromPort": "Root FWD",
                        "toPort": "Desg FWD",
                        "cable": "straight",
                        "subnet": "Forwarding (FWD)"
                  },
                  {
                        "id": "s2-s3",
                        "from": "s2",
                        "to": "s3",
                        "fromPort": "Root FWD",
                        "toPort": "Desg FWD",
                        "cable": "straight",
                        "subnet": "Forwarding (FWD)"
                  }
            ],
            "cliOutput": "S3> enable\nS3# configure terminal\nS3(config)# spanning-tree vlan 1 priority 4096\nS3(config)# end\nS3# show spanning-tree\nVLAN0001\n  Spanning tree enabled protocol ieee\n  Root ID    Priority    4097\n             Address     000a.f3c0.8a77\n             This bridge is the root\n  Bridge ID  Priority    4097  (priority 4096 sys-id-ext 1)\n             Address     000a.f3c0.8a77",
            "verificationNotes": [
                  "S3: This bridge is the root",
                  "Lien S1–S3: Forwarding (FWD)",
                  "Lien S1–S2: Bloqué sur S1 (LED Ambre)"
            ]
      },
      {
            "id": "rot-lab-02",
            "discipline": "routing",
            "code": "ROT-LAB-02",
            "title": "Topologie Multi-Routeurs OSPF Dynamique & Inter-VLAN L3",
            "badge": "Routage Dynamique OSPF",
            "summary": "Étend le réseau avec les routeurs 1941 (R2 et R3) et remplace les routes statiques par OSPF dynamique entre le switch L3 3560-24PS et les routeurs (172.16.0.0/16, 10.0.0.0/8 et 192.168.40.0/24). Assure l'échange automatique des routes et la connectivité de bout en bout entre les VLAN 10, 20, 30 et les sous-réseaux distants.",
            "equipment": [
                  "Switch L3 3560-24PS",
                  "3x Routeur 1941",
                  "9x PCs",
                  "OSPF"
            ],
            "subnets": [
                  "192.168.10.0/24",
                  "192.168.20.0/24",
                  "192.168.30.0/24",
                  "172.16.0.0/16",
                  "10.0.0.0/8",
                  "192.168.40.0/24"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 • Ports F0/1–F0/8",
                        "sublabel": "SVI 192.168.10.1 • 192.168.10.0/24",
                        "x": 18,
                        "y": 235,
                        "w": 248,
                        "h": 250,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 • Ports F0/9–F0/16",
                        "sublabel": "SVI 192.168.20.1 • 192.168.20.0/24",
                        "x": 278,
                        "y": 275,
                        "w": 248,
                        "h": 225,
                        "accent": "cos"
                  },
                  {
                        "label": "VLAN 30 • Ports F0/17–F0/24",
                        "sublabel": "SVI 192.168.30.1 • 192.168.30.0/24",
                        "x": 538,
                        "y": 235,
                        "w": 248,
                        "h": 250,
                        "accent": "tan"
                  }
            ],
            "nodes": [
                  {
                        "id": "l3",
                        "label": "L3",
                        "ip": "172.16.0.1",
                        "sublabel": "3560-24PS • Port Routé G0/1",
                        "kind": "switch-l3",
                        "x": 360,
                        "y": 75,
                        "vlan": "SVI 10 / 20 / 30"
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.2 / 10.0.0.1",
                        "sublabel": "1941 • OSPF Zone 0",
                        "kind": "router",
                        "x": 610,
                        "y": 75
                  },
                  {
                        "id": "r2",
                        "label": "R2",
                        "ip": "10.0.0.2 / 192.168.40.1",
                        "sublabel": "1941 • OSPF Zone 0",
                        "kind": "router",
                        "x": 835,
                        "y": 75
                  },
                  {
                        "id": "r3",
                        "label": "R3",
                        "ip": "192.168.40.2",
                        "sublabel": "1941 • OSPF Zone 0",
                        "kind": "router",
                        "x": 845,
                        "y": 295
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.10.10",
                        "kind": "pc",
                        "x": 60,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.10.20",
                        "kind": "pc",
                        "x": 142,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.10.30",
                        "kind": "pc",
                        "x": 224,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.20.10",
                        "kind": "pc",
                        "x": 320,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc5",
                        "label": "PC5",
                        "ip": "192.168.20.20",
                        "kind": "pc",
                        "x": 402,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc6",
                        "label": "PC6",
                        "ip": "192.168.20.30",
                        "kind": "pc",
                        "x": 484,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc7",
                        "label": "PC7",
                        "ip": "192.168.30.10",
                        "kind": "pc",
                        "x": 580,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc8",
                        "label": "PC8",
                        "ip": "192.168.30.20",
                        "kind": "pc",
                        "x": 662,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc9",
                        "label": "PC9",
                        "ip": "192.168.30.30",
                        "kind": "pc",
                        "x": 744,
                        "y": 315,
                        "vlan": "VLAN 30"
                  }
            ],
            "links": [
                  {
                        "id": "l3-r1",
                        "from": "l3",
                        "to": "r1",
                        "fromPort": "G0/1",
                        "toPort": "G0/0",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "r1-r2",
                        "from": "r1",
                        "to": "r2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "crossover",
                        "subnet": "10.0.0.0/8"
                  },
                  {
                        "id": "r2-r3",
                        "from": "r2",
                        "to": "r3",
                        "fromPort": "G0/0",
                        "toPort": "G0/0",
                        "cable": "crossover",
                        "subnet": "192.168.40.0/24"
                  },
                  {
                        "id": "l3-pc1",
                        "from": "l3",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc2",
                        "from": "l3",
                        "to": "pc2",
                        "fromPort": "F0/2",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc3",
                        "from": "l3",
                        "to": "pc3",
                        "fromPort": "F0/3",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc4",
                        "from": "l3",
                        "to": "pc4",
                        "fromPort": "F0/9",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc5",
                        "from": "l3",
                        "to": "pc5",
                        "fromPort": "F0/10",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc6",
                        "from": "l3",
                        "to": "pc6",
                        "fromPort": "F0/11",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc7",
                        "from": "l3",
                        "to": "pc7",
                        "fromPort": "F0/17",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc8",
                        "from": "l3",
                        "to": "pc8",
                        "fromPort": "F0/18",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc9",
                        "from": "l3",
                        "to": "pc9",
                        "fromPort": "F0/19",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "rot-lab-01",
            "discipline": "routing",
            "code": "ROT-LAB-01",
            "title": "Commutation Inter-VLAN & Liaison Routée Point-à-Point",
            "badge": "Switching L3 & Routage",
            "summary": "Centralise le routage inter-VLAN (VLAN 10, 20 et 30) sur le commutateur multicouche 3560-24PS via des SVI (192.168.10.1, 192.168.20.1 et 192.168.30.1) et relie le port routé G0/1 (172.16.0.1) au routeur 1941 (172.16.0.2). Valide le routage interne et le transfert vers la passerelle.",
            "equipment": [
                  "Switch L3 3560-24PS",
                  "Routeur 1941",
                  "9x PCs",
                  "SVI Inter-VLAN"
            ],
            "subnets": [
                  "192.168.10.0/24",
                  "192.168.20.0/24",
                  "192.168.30.0/24",
                  "172.16.0.0/16"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 • Ports F0/1–F0/8",
                        "sublabel": "SVI 192.168.10.1 • 192.168.10.0/24",
                        "x": 25,
                        "y": 235,
                        "w": 275,
                        "h": 250,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 • Ports F0/9–F0/16",
                        "sublabel": "SVI 192.168.20.1 • 192.168.20.0/24",
                        "x": 322,
                        "y": 275,
                        "w": 275,
                        "h": 225,
                        "accent": "cos"
                  },
                  {
                        "label": "VLAN 30 • Ports F0/17–F0/24",
                        "sublabel": "SVI 192.168.30.1 • 192.168.30.0/24",
                        "x": 620,
                        "y": 235,
                        "w": 275,
                        "h": 250,
                        "accent": "tan"
                  }
            ],
            "nodes": [
                  {
                        "id": "l3",
                        "label": "L3",
                        "ip": "172.16.0.1",
                        "sublabel": "3560-24PS • Port Routé G0/1",
                        "kind": "switch-l3",
                        "x": 455,
                        "y": 75,
                        "vlan": "SVI 10 / 20 / 30"
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.2",
                        "sublabel": "1941 • Routeur Passerelle",
                        "kind": "router",
                        "x": 790,
                        "y": 75
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.10.10",
                        "kind": "pc",
                        "x": 72,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.10.20",
                        "kind": "pc",
                        "x": 162,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.10.30",
                        "kind": "pc",
                        "x": 252,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.20.10",
                        "kind": "pc",
                        "x": 370,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc5",
                        "label": "PC5",
                        "ip": "192.168.20.20",
                        "kind": "pc",
                        "x": 460,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc6",
                        "label": "PC6",
                        "ip": "192.168.20.30",
                        "kind": "pc",
                        "x": 550,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc7",
                        "label": "PC7",
                        "ip": "192.168.30.10",
                        "kind": "pc",
                        "x": 668,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc8",
                        "label": "PC8",
                        "ip": "192.168.30.20",
                        "kind": "pc",
                        "x": 758,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc9",
                        "label": "PC9",
                        "ip": "192.168.30.30",
                        "kind": "pc",
                        "x": 848,
                        "y": 315,
                        "vlan": "VLAN 30"
                  }
            ],
            "links": [
                  {
                        "id": "l3-r1",
                        "from": "l3",
                        "to": "r1",
                        "fromPort": "G0/1",
                        "toPort": "G0/0",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "l3-pc1",
                        "from": "l3",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc2",
                        "from": "l3",
                        "to": "pc2",
                        "fromPort": "F0/2",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc3",
                        "from": "l3",
                        "to": "pc3",
                        "fromPort": "F0/3",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc4",
                        "from": "l3",
                        "to": "pc4",
                        "fromPort": "F0/9",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc5",
                        "from": "l3",
                        "to": "pc5",
                        "fromPort": "F0/10",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc6",
                        "from": "l3",
                        "to": "pc6",
                        "fromPort": "F0/11",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc7",
                        "from": "l3",
                        "to": "pc7",
                        "fromPort": "F0/17",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc8",
                        "from": "l3",
                        "to": "pc8",
                        "fromPort": "F0/18",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc9",
                        "from": "l3",
                        "to": "pc9",
                        "fromPort": "F0/19",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "vlan-l2-lab",
            "discipline": "routing",
            "code": "VLAN-L2-LAB",
            "title": "Segmentation VLAN Niveau 2 & Lien Trunk 802.1Q",
            "badge": "VLAN L2 & Trunking",
            "summary": "Sépare les domaines de diffusion de niveau 2 entre deux commutateurs 2960 (S1 et S2), en plaçant PC1 et PC3 dans le VLAN10 (192.168.0.x) et PC2 et PC4 dans le VLAN20 (172.16.0.x). Le lien trunk 802.1Q sur G0/1 transporte les deux VLAN tout en gardant les sous-réseaux isolés.",
            "equipment": [
                  "2x Switch L2 2960",
                  "4x PCs",
                  "Trunk 802.1Q G0/1"
            ],
            "subnets": [
                  "VLAN 10 (192.168.0.0/24)",
                  "VLAN 20 (172.16.0.0/16)"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 (VLAN10)",
                        "sublabel": "192.168.0.1 ↔ 192.168.0.2",
                        "x": 55,
                        "y": 24,
                        "w": 810,
                        "h": 175,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 (VLAN20)",
                        "sublabel": "172.16.0.1 ↔ 172.16.0.2",
                        "x": 55,
                        "y": 305,
                        "w": 810,
                        "h": 190,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 325,
                        "y": 250,
                        "vlan": "VLAN 10 & 20"
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 595,
                        "y": 250,
                        "vlan": "VLAN 10 & 20"
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.0.1",
                        "kind": "pc",
                        "x": 145,
                        "y": 92,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "172.16.0.1",
                        "kind": "pc",
                        "x": 145,
                        "y": 378,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.0.2",
                        "kind": "pc",
                        "x": 775,
                        "y": 92,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "172.16.0.2",
                        "kind": "pc",
                        "x": 775,
                        "y": 378,
                        "vlan": "VLAN 20"
                  }
            ],
            "links": [
                  {
                        "id": "s1-s2",
                        "from": "s1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "trunk",
                        "subnet": "Lien Trunk 802.1Q (Croisé)"
                  },
                  {
                        "id": "s1-pc1",
                        "from": "s1",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc2",
                        "from": "s1",
                        "to": "pc2",
                        "fromPort": "F0/23",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc3",
                        "from": "s2",
                        "to": "pc3",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc4",
                        "from": "s2",
                        "to": "pc4",
                        "fromPort": "F0/23",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "switching-lab",
            "discipline": "routing",
            "code": "LAB-SWITCHING",
            "title": "Acheminement de Trames L2/L3 & Cheminement PDU ARP/ICMP",
            "badge": "Topologie L2/L3 & ARP",
            "summary": "Suit un ping de PC1 (192.168.1.1/24) vers PC3 (192.168.2.1/24) en mode simulation à travers les points A, B et C via S1, R1 et S2. Met en évidence la résolution ARP MAC/IP, la commutation L2 jusqu'à R1 et la réécriture des adresses MAC de liaison vers le second réseau.",
            "equipment": [
                  "2x Switch L2",
                  "1x Routeur R1",
                  "4x PCs",
                  "ARP / ICMP"
            ],
            "subnets": [
                  "192.168.1.0/24",
                  "192.168.2.0/24"
            ],
            "zones": [
                  {
                        "label": "Segment LAN A • 192.168.1.0/24",
                        "sublabel": "Passerelle 192.168.1.254/24",
                        "x": 30,
                        "y": 24,
                        "w": 345,
                        "h": 472,
                        "accent": "sin"
                  },
                  {
                        "label": "Segment LAN B • 192.168.2.0/24",
                        "sublabel": "Passerelle 192.168.2.254/24",
                        "x": 545,
                        "y": 24,
                        "w": 345,
                        "h": 472,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.1.1/24",
                        "kind": "pc",
                        "x": 120,
                        "y": 185
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.1.2/24",
                        "kind": "pc",
                        "x": 120,
                        "y": 385
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2",
                        "kind": "switch-l2",
                        "x": 290,
                        "y": 265
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "192.168.1.254 | .2.254",
                        "sublabel": "Passerelle Inter-LAN",
                        "kind": "router",
                        "x": 460,
                        "y": 265
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2",
                        "kind": "switch-l2",
                        "x": 630,
                        "y": 265
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.2.1/24",
                        "kind": "pc",
                        "x": 800,
                        "y": 185
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.2.2/24",
                        "kind": "pc",
                        "x": 800,
                        "y": 385
                  },
                  {
                        "id": "pdu-a",
                        "label": "PDU [A]",
                        "sublabel": "Point A (Origine)",
                        "kind": "packet",
                        "x": 120,
                        "y": 62
                  },
                  {
                        "id": "pdu-b",
                        "label": "PDU [B]",
                        "sublabel": "Point B (Transit S1)",
                        "kind": "packet",
                        "x": 290,
                        "y": 118
                  },
                  {
                        "id": "pdu-c",
                        "label": "PDU [C]",
                        "sublabel": "Point C (Transit S2)",
                        "kind": "packet",
                        "x": 630,
                        "y": 118
                  }
            ],
            "links": [
                  {
                        "id": "pc1-s1",
                        "from": "pc1",
                        "to": "s1",
                        "cable": "straight"
                  },
                  {
                        "id": "pc2-s1",
                        "from": "pc2",
                        "to": "s1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-r1",
                        "from": "s1",
                        "to": "r1",
                        "cable": "straight",
                        "subnet": "192.168.1.254/24"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "cable": "straight",
                        "subnet": "192.168.2.254/24"
                  },
                  {
                        "id": "s2-pc3",
                        "from": "s2",
                        "to": "pc3",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc4",
                        "from": "s2",
                        "to": "pc4",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "rsf-lab-07",
            "discipline": "wireless",
            "code": "RSF-LAB-07",
            "title": "Architecture d'Entreprise WLC 3504, Lightweight AP, RADIUS & ACL d'Isolation",
            "badge": "WLC • CAPWAP • RADIUS • ACL",
            "summary": "Architecture sans fil d'entreprise complète : switch L3 3560-24PS PoE avec trunks (F0/22–F0/24) segmentant VLAN 005 (Données 192.168.5.0/24) et VLAN 200 (Gestion 192.168.200.0/24), routeur 1941 (R1) avec sous-interfaces G0/1.5 et G0/1.200, DHCP wireless, serveur RADIUS (172.16.0.2/24, clé controladora1234), WLC 3504 gérant le LAP via CAPWAP et ACL isolant les clients sans fil du réseau de contrôle.",
            "equipment": [
                  "WLC 3504",
                  "LAP-PT (PoE)",
                  "Switch L3 3560-24PS",
                  "Router 1941",
                  "Server RADIUS",
                  "2x Laptop"
            ],
            "subnets": [
                  "VLAN 005: 192.168.5.0/24",
                  "VLAN 200: 192.168.200.0/24",
                  "AAA: 172.16.0.0/24"
            ],
            "zones": [
                  {
                        "label": "VLAN 200 • Management / Control Plane (192.168.200.0/24)",
                        "sublabel": "SVI 192.168.200.100 • ADMIN .200 • WLC .254",
                        "x": 270,
                        "y": 14,
                        "w": 630,
                        "h": 232,
                        "accent": "gold"
                  },
                  {
                        "label": "VLAN 005 • Wireless Data Plane (192.168.5.0/24)",
                        "sublabel": "Gateway R1 G0/1.5 (192.168.5.1) • R1 DHCP • Isolation ACL",
                        "x": 270,
                        "y": 256,
                        "w": 630,
                        "h": 252,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "radius",
                        "label": "RADIUS",
                        "ip": "172.16.0.2/24",
                        "sublabel": "AAA Server • Secret: controladora1234",
                        "kind": "server",
                        "x": 125,
                        "y": 65
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.1/24",
                        "sublabel": "G0/0 .0.1 | G0/1.5 .5.1 | G0/1.200 .200.1",
                        "kind": "router",
                        "x": 125,
                        "y": 255,
                        "vlan": "Sub G0/1.5 & G0/1.200"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "ip": "SVI 192.168.200.100/24",
                        "sublabel": "3560-24PS PoE • SVI .200.100 • Trunks F0/22-24",
                        "kind": "switch-l3",
                        "x": 535,
                        "y": 118,
                        "vlan": "VLAN 005 & 200"
                  },
                  {
                        "id": "admin",
                        "label": "ADMIN",
                        "ip": "192.168.200.200/24",
                        "sublabel": "Admin Workstation • VLAN 200 (F0/1)",
                        "kind": "pc",
                        "x": 360,
                        "y": 42,
                        "vlan": "VLAN 200"
                  },
                  {
                        "id": "wlc",
                        "label": "WLC",
                        "ip": "192.168.200.254/24",
                        "sublabel": "WLC 3504 • LAP DHCP Scope",
                        "kind": "wlc",
                        "x": 775,
                        "y": 118,
                        "vlan": "VLAN 200"
                  },
                  {
                        "id": "lap",
                        "label": "LAP",
                        "ip": "DHCP WLC (.200.x)",
                        "sublabel": "LAP-PT • PoE Powered (F0/24)",
                        "kind": "ap",
                        "x": 405,
                        "y": 315,
                        "vlan": "CAPWAP Tunnel"
                  },
                  {
                        "id": "client1",
                        "label": "CLIENT",
                        "ip": "DHCP R1 (192.168.5.x)",
                        "sublabel": "R1 DHCP (192.168.5.x) • WPA2-Enterprise",
                        "kind": "pc",
                        "x": 650,
                        "y": 285,
                        "vlan": "VLAN 005"
                  },
                  {
                        "id": "client2",
                        "label": "CLIENT2",
                        "ip": "DHCP R1 (192.168.5.x)",
                        "sublabel": "R1 DHCP (192.168.5.x) • WPA2-Enterprise",
                        "kind": "pc",
                        "x": 785,
                        "y": 365,
                        "vlan": "VLAN 005"
                  }
            ],
            "links": [
                  {
                        "id": "rad-r1",
                        "from": "radius",
                        "to": "r1",
                        "fromPort": "Fa0",
                        "toPort": "G0/0",
                        "cable": "crossover",
                        "subnet": "172.16.0.0/24"
                  },
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/1",
                        "toPort": "F0/22",
                        "cable": "trunk",
                        "subnet": "802.1Q (.5 & .200)"
                  },
                  {
                        "id": "s1-adm",
                        "from": "s1",
                        "to": "admin",
                        "fromPort": "F0/1",
                        "toPort": "Fa0",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-wlc",
                        "from": "s1",
                        "to": "wlc",
                        "fromPort": "F0/23",
                        "toPort": "Gi1",
                        "cable": "crossover",
                        "subnet": "Trunk 802.1Q"
                  },
                  {
                        "id": "s1-lap",
                        "from": "s1",
                        "to": "lap",
                        "fromPort": "F0/24",
                        "toPort": "Gi0",
                        "cable": "trunk",
                        "subnet": "PoE + Trunk"
                  },
                  {
                        "id": "lap-c1",
                        "from": "lap",
                        "to": "client1",
                        "cable": "wireless",
                        "subnet": "WPA2-Enterprise"
                  },
                  {
                        "id": "lap-c2",
                        "from": "lap",
                        "to": "client2",
                        "cable": "wireless",
                        "subnet": "802.1X / RADIUS"
                  }
            ],
            "cliOutput": "R1(config)# interface g0/1.5\nR1(config-subif)# encapsulation dot1Q 5\nR1(config-subif)# ip address 192.168.5.1 255.255.255.0\nR1(config-subif)# ip access-group BLOQUEIA_CONTROLE in\nR1(config)# interface g0/1.200\nR1(config-subif)# encapsulation dot1Q 200\nR1(config-subif)# ip address 192.168.200.1 255.255.255.0\nR1(config)# access-list 101 deny ip 192.168.5.0 0.0.0.255 192.168.200.0 0.0.0.255\nR1(config)# access-list 101 permit ip any any",
            "verificationNotes": [
                  "WLC 3504 (192.168.200.254) bound to LAP over CAPWAP",
                  "WPA2-Enterprise authentication backed by RADIUS (172.16.0.2)",
                  "Inbound ACL on G0/1.5 isolates CLIENT/CLIENT2 from VLAN 200 (ADMIN/WLC)"
            ]
      },
      {
            "id": "rsf-lab-radius",
            "discipline": "wireless",
            "code": "RSF-LAB-RADIUS",
            "title": "WLAN d'Entreprise avec Authentification WPA2-Enterprise & Serveur RADIUS",
            "badge": "WPA2-Enterprise • 802.1X / AES",
            "summary": "Déploiement sans fil avec authentification centralisée AAA : routeur sans fil WR (10.1.1.1/24) en 2.4 GHz uniquement (bandes 5 GHz désactivées), SSID 'UTFPR' en WPA2-Enterprise (AES), DHCP dès 10.1.1.11 (100 hôtes) et liaison GigabitEthernet via switch 2960 vers le serveur RADIUS (10.1.1.10/24, secret 'classe') authentifiant SM1, SM2 et TB1.",
            "equipment": [
                  "Home Router (WR)",
                  "Switch 2960",
                  "Server RADIUS",
                  "2x Smartphone",
                  "1x Tablet"
            ],
            "subnets": [
                  "10.1.1.0/24 (DHCP .11–.110)",
                  "SSID: UTFPR (2.4 GHz • WPA2-Enterprise AES)"
            ],
            "zones": [
                  {
                        "label": "2.4 GHz WLAN • SSID: UTFPR • WPA2-Enterprise (AES)",
                        "sublabel": "802.1X Auth via RADIUS (Secret: classe) • DHCP 10.1.1.11+",
                        "x": 30,
                        "y": 28,
                        "w": 465,
                        "h": 465,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "sm1",
                        "label": "SM1",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 92,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "sm2",
                        "label": "SM2",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 240,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "tb1",
                        "label": "TB1",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 388,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "wr",
                        "label": "WR",
                        "ip": "10.1.1.1/24",
                        "sublabel": "Home Router • LAN 10.1.1.1/24 • Gi",
                        "kind": "wireless-router",
                        "x": 375,
                        "y": 240,
                        "vlan": "SSID: UTFPR (2.4 GHz)"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960 • GigabitEthernet Uplink",
                        "kind": "switch-l2",
                        "x": 595,
                        "y": 240
                  },
                  {
                        "id": "radius",
                        "label": "RADIUS",
                        "ip": "10.1.1.10/24",
                        "sublabel": "RADIUS • Secret: classe",
                        "kind": "server",
                        "x": 765,
                        "y": 240
                  }
            ],
            "links": [
                  {
                        "id": "sm1-wr",
                        "from": "sm1",
                        "to": "wr",
                        "cable": "wireless",
                        "subnet": "WPA2-Enterprise"
                  },
                  {
                        "id": "sm2-wr",
                        "from": "sm2",
                        "to": "wr",
                        "cable": "wireless",
                        "subnet": "802.1X AES"
                  },
                  {
                        "id": "tb1-wr",
                        "from": "tb1",
                        "to": "wr",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-s1",
                        "from": "wr",
                        "to": "s1",
                        "fromPort": "Gi",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "10.1.1.0/24"
                  },
                  {
                        "id": "s1-rad",
                        "from": "s1",
                        "to": "radius",
                        "fromPort": "G0/2",
                        "toPort": "Fa0",
                        "cable": "straight"
                  }
            ],
            "verificationNotes": [
                  "2.4 GHz radio active with SSID UTFPR; 5 GHz bands disabled",
                  "RADIUS (10.1.1.10) validating individual credentials for SM1, SM2, and TB1",
                  "GigabitEthernet uplink between WR and S1 + DHCP 10.1.1.11/24 verified"
            ]
      },
      {
            "id": "rsf-lab-05",
            "discipline": "wireless",
            "code": "RSF-LAB-05",
            "title": "Réseau Hybride Filaire/Sans Fil avec Home Router, DHCP et Profils Wireless",
            "badge": "WPA2-Personal AES • Hybrid LAN/WLAN",
            "summary": "Intégration filaire et sans fil sur 192.168.0.0/24 : Home Router WR (192.168.0.1/24) diffusant le SSID 'UTFPR' en 2.4 GHz avec WPA2-Personal (AES, mot de passe Classe2500), DHCP à partir de 192.168.0.100, liaison GigabitEthernet avec S1, PC1 administratif en IP fixe (192.168.0.5/24) et clients PC2, L1, L2, CEL1 et TBL1 en DHCP.",
            "equipment": [
                  "Home Router (WR)",
                  "Switch 2960",
                  "2x Desktop PC",
                  "2x Laptop",
                  "Smartphone & Tablet"
            ],
            "subnets": [
                  "192.168.0.0/24 (DHCP .100–.149)",
                  "SSID: UTFPR (2.4 GHz • WPA2-PSK AES)"
            ],
            "zones": [
                  {
                        "label": "Wired Segment • Switch 2960 (Gigabit Uplink)",
                        "sublabel": "PC1 Static 192.168.0.5/24 • PC2 via DHCP",
                        "x": 25,
                        "y": 175,
                        "w": 415,
                        "h": 325,
                        "accent": "sin"
                  },
                  {
                        "label": "2.4 GHz WLAN • SSID: UTFPR • WPA2-Personal (AES)",
                        "sublabel": "Gateway 192.168.0.1/24 • DHCP 192.168.0.100 (50 hosts)",
                        "x": 460,
                        "y": 24,
                        "w": 435,
                        "h": 476,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "wr",
                        "label": "WR",
                        "ip": "192.168.0.1/24",
                        "sublabel": "Home Router • Gateway 192.168.0.1/24",
                        "kind": "wireless-router",
                        "x": 555,
                        "y": 92,
                        "vlan": "SSID: UTFPR (2.4 GHz)"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960 • GigabitEthernet Port",
                        "kind": "switch-l2",
                        "x": 335,
                        "y": 250
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.0.5/24",
                        "sublabel": "Admin PC • Static IP",
                        "kind": "pc",
                        "x": 125,
                        "y": 235
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wired DHCP Client",
                        "kind": "pc",
                        "x": 125,
                        "y": 385
                  },
                  {
                        "id": "cel1",
                        "label": "CEL1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "mobile",
                        "x": 785,
                        "y": 82
                  },
                  {
                        "id": "l1",
                        "label": "L1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "pc",
                        "x": 785,
                        "y": 185
                  },
                  {
                        "id": "l2",
                        "label": "L2",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "pc",
                        "x": 785,
                        "y": 290
                  },
                  {
                        "id": "tbl1",
                        "label": "TBL1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "mobile",
                        "x": 785,
                        "y": 395
                  }
            ],
            "links": [
                  {
                        "id": "wr-s1",
                        "from": "wr",
                        "to": "s1",
                        "fromPort": "Gi",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc1",
                        "from": "s1",
                        "to": "pc1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc2",
                        "from": "s1",
                        "to": "pc2",
                        "cable": "straight"
                  },
                  {
                        "id": "wr-cel1",
                        "from": "wr",
                        "to": "cel1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK AES"
                  },
                  {
                        "id": "wr-l1",
                        "from": "wr",
                        "to": "l1",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-l2",
                        "from": "wr",
                        "to": "l2",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-tbl1",
                        "from": "wr",
                        "to": "tbl1",
                        "cable": "wireless"
                  }
            ],
            "verificationNotes": [
                  "Administrative PC1 configured with static IP 192.168.0.5/24 on S1 (Gi)",
                  "L1 and L2 with saved wireless profiles; PC2, CEL1, and TBL1 via DHCP (.100+)",
                  "End-to-end reachability verified across wired and wireless clients"
            ]
      },
      {
            "id": "rsf-lab-04",
            "discipline": "wireless",
            "code": "RSF-LAB-04",
            "title": "Routage Inter-BSS (UTFPR & POSREDES) avec Double Pool DHCP",
            "badge": "Multi-BSS • DHCP Pools • Inter-BSS",
            "summary": "Architecture multi-BSS routée : routeur 1941 (R1) configuré avec 10.0.0.1/8 (G0/0) et 172.16.0.1/16 (G0/1) et deux pools DHCP. AP1 diffuse 'UTFPR' (WPA2-PSK : classersf) pour PC1/PC2 (profil BSS-1) et AP2 diffuse 'POSREDES' (WPA2-PSK : redes1414) pour PC3/PC4 (profil BSS-2), assurant le routage inter-BSS.",
            "equipment": [
                  "Router 1941 (R1)",
                  "2x Switch 2960",
                  "2x AP-PT",
                  "4x Laptop (WPC300N)"
            ],
            "subnets": [
                  "BSS-1 (UTFPR): 10.0.0.0/8",
                  "BSS-2 (POSREDES): 172.16.0.0/16"
            ],
            "zones": [
                  {
                        "label": "BSS-1 • SSID: UTFPR (WPA2-PSK: classersf)",
                        "sublabel": "Subnet 10.0.0.0/8 • Gateway R1 G0/0 (10.0.0.1)",
                        "x": 30,
                        "y": 212,
                        "w": 415,
                        "h": 290,
                        "accent": "tan"
                  },
                  {
                        "label": "BSS-2 • SSID: POSREDES (WPA2-PSK: redes1414)",
                        "sublabel": "Subnet 172.16.0.0/16 • Gateway R1 G0/1 (172.16.0.1)",
                        "x": 475,
                        "y": 212,
                        "w": 415,
                        "h": 290,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "10.0.0.1 | 172.16.0.1",
                        "sublabel": "1941 • Dual DHCP Pools",
                        "kind": "router",
                        "x": 460,
                        "y": 52
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960",
                        "kind": "switch-l2",
                        "x": 237,
                        "y": 145
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch 2960",
                        "kind": "switch-l2",
                        "x": 682,
                        "y": 145
                  },
                  {
                        "id": "ap1",
                        "label": "AP1",
                        "sublabel": "AP-PT • SSID: UTFPR",
                        "kind": "ap",
                        "x": 237,
                        "y": 258,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "ap2",
                        "label": "AP2",
                        "sublabel": "AP-PT • SSID: POSREDES",
                        "kind": "ap",
                        "x": 682,
                        "y": 258,
                        "vlan": "SSID: POSREDES"
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "DHCP (10.0.0.x)",
                        "sublabel": "Profile: BSS-1 • DHCP 10.x",
                        "kind": "pc",
                        "x": 132,
                        "y": 385,
                        "vlan": "BSS-1"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "DHCP (10.0.0.x)",
                        "sublabel": "Profile: BSS-1 • DHCP 10.x",
                        "kind": "pc",
                        "x": 342,
                        "y": 385,
                        "vlan": "BSS-1"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "DHCP (172.16.0.x)",
                        "sublabel": "Profile: BSS-2 • DHCP 172.16.x",
                        "kind": "pc",
                        "x": 577,
                        "y": 385,
                        "vlan": "BSS-2"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "DHCP (172.16.0.x)",
                        "sublabel": "Profile: BSS-2 • DHCP 172.16.x",
                        "kind": "pc",
                        "x": 787,
                        "y": 385,
                        "vlan": "BSS-2"
                  }
            ],
            "links": [
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/0",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "10.0.0.0/8"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "s1-ap1",
                        "from": "s1",
                        "to": "ap1",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-ap2",
                        "from": "s2",
                        "to": "ap2",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "ap1-pc1",
                        "from": "ap1",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap1-pc2",
                        "from": "ap1",
                        "to": "pc2",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc3",
                        "from": "ap2",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap2-pc4",
                        "from": "ap2",
                        "to": "pc4",
                        "cable": "wireless"
                  }
            ],
            "cliOutput": "R1(config)# ip dhcp excluded-address 10.0.0.1\nR1(config)# ip dhcp pool BSS1_UTFPR\nR1(dhcp-config)# network 10.0.0.0 255.0.0.0\nR1(dhcp-config)# default-router 10.0.0.1\nR1(config)# ip dhcp excluded-address 172.16.0.1\nR1(config)# ip dhcp pool BSS2_POSREDES\nR1(dhcp-config)# network 172.16.0.0 255.255.0.0\nR1(dhcp-config)# default-router 172.16.0.1",
            "verificationNotes": [
                  "PC Wireless profiles saved as 'BSS-1' (PC1/PC2) and 'BSS-2' (PC3/PC4)",
                  "Dual DHCP pools active on R1 with gateway addresses excluded",
                  "Inter-BSS routing validated between 10.0.0.0/8 and 172.16.0.0/16"
            ]
      },
      {
            "id": "rsf-lab-03",
            "discipline": "wireless",
            "code": "RSF-LAB-03",
            "title": "Topologie Physique Multi-AP & Installation de Modules Wi-Fi sur Laptops",
            "badge": "802.11 Physical Layer • Multi-AP",
            "summary": "Montage physique et liaison 802.11 avec deux points d'accès (AP1 et AP2) reliés aux switches 2960 (S1, S2) et au routeur 1941 (R1) sur les ports G0/0, G0/1 et G0/2, avec remplacement des cartes Ethernet par des modules sans fil sur les 4 laptops (PC1–PC4).",
            "equipment": [
                  "Router 1941 (R1)",
                  "2x Switch 2960",
                  "2x AP-PT",
                  "4x Laptop (Wi-Fi NIC)"
            ],
            "subnets": [
                  "802.11 Physical & Link Layer (Pre-Addressing)"
            ],
            "zones": [
                  {
                        "label": "Multi-AP Physical Infrastructure • Cabling & Wireless NICs",
                        "sublabel": "R1 (1941) ↔ S1/S2 (2960) ↔ AP1/AP2 (AP-PT) ↔ PC1–PC4 (Wi-Fi NIC)",
                        "x": 40,
                        "y": 22,
                        "w": 840,
                        "h": 480,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "r1",
                        "label": "R1",
                        "sublabel": "Router 1941 (Physical Baseline)",
                        "kind": "router",
                        "x": 460,
                        "y": 62
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 265,
                        "y": 162
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 655,
                        "y": 162
                  },
                  {
                        "id": "ap1",
                        "label": "AP1",
                        "sublabel": "AP-PT (Port 0)",
                        "kind": "ap",
                        "x": 265,
                        "y": 268
                  },
                  {
                        "id": "ap2",
                        "label": "AP2",
                        "sublabel": "AP-PT (Port 0)",
                        "kind": "ap",
                        "x": 655,
                        "y": 268
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 150,
                        "y": 390
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 356,
                        "y": 390
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 563,
                        "y": 390
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 770,
                        "y": 390
                  }
            ],
            "links": [
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/0",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-ap1",
                        "from": "s1",
                        "to": "ap1",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-ap2",
                        "from": "s2",
                        "to": "ap2",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "ap1-pc1",
                        "from": "ap1",
                        "to": "pc1",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap1-pc2",
                        "from": "ap1",
                        "to": "pc2",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc3",
                        "from": "ap2",
                        "to": "pc3",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc4",
                        "from": "ap2",
                        "to": "pc4",
                        "cable": "wireless"
                  }
            ],
            "verificationNotes": [
                  "Structured cabling verified on ports G0/0, G0/1, and G0/2 across R1, S1, and S2",
                  "Wired Ethernet NICs swapped for wireless modules in all 4 laptops",
                  "Active RF association with AP1/AP2 prepared as baseline for Lab 04"
            ]
      },
      {
            "id": "rsf-lab-02",
            "discipline": "wireless",
            "code": "RSF-LAB-02",
            "title": "Mode Infrastructure avec Sécurité WPA2-Personal, Profils Wireless & Passerelle",
            "badge": "WPA2-PSK • Wireless Profiles • Gateway",
            "summary": "Passage au mode infrastructure routé : ajout du switch 2960 et du routeur 1941 (passerelle 192.168.1.254/24), diffusion du SSID 'UTFPR' avec WPA2-Personal (classersf) sur l'AP-PT et création des profils persistants PC Wireless sur PC-1, PC-2 et PC-3.",
            "equipment": [
                  "Router 1941 (Gateway)",
                  "Switch 2960",
                  "AP-PT",
                  "3x Desktop PC (WPC300N)"
            ],
            "subnets": [
                  "192.168.1.0/24 (Gateway .254 • SSID: UTFPR)"
            ],
            "zones": [
                  {
                        "label": "Infrastructure BSS • SSID: UTFPR • WPA2-Personal (classersf)",
                        "sublabel": "Subnet 192.168.1.0/24 • Gateway 192.168.1.254",
                        "x": 65,
                        "y": 170,
                        "w": 790,
                        "h": 330,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "gw",
                        "label": "GATEWAY",
                        "ip": "192.168.1.254/24",
                        "sublabel": "Router 1941 • Gateway",
                        "kind": "router",
                        "x": 710,
                        "y": 68
                  },
                  {
                        "id": "sw",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 460,
                        "y": 68
                  },
                  {
                        "id": "ap",
                        "label": "AP-PT",
                        "sublabel": "AP-PT • SSID: UTFPR (WPA2-PSK)",
                        "kind": "ap",
                        "x": 460,
                        "y": 222,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc1",
                        "label": "PC-1",
                        "ip": "192.168.1.1/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 195,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc2",
                        "label": "PC-2",
                        "ip": "192.168.1.2/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 460,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc3",
                        "label": "PC-3",
                        "ip": "192.168.1.3/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 725,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  }
            ],
            "links": [
                  {
                        "id": "sw-gw",
                        "from": "sw",
                        "to": "gw",
                        "cable": "straight",
                        "subnet": "192.168.1.254/24"
                  },
                  {
                        "id": "sw-ap",
                        "from": "sw",
                        "to": "ap",
                        "cable": "straight"
                  },
                  {
                        "id": "ap-pc1",
                        "from": "ap",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap-pc2",
                        "from": "ap",
                        "to": "pc2",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap-pc3",
                        "from": "ap",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  }
            ],
            "verificationNotes": [
                  "AP configured with SSID 'UTFPR' and WPA2-Personal (classersf)",
                  "Persistent connection profiles saved via PC Wireless > Profiles on all 3 PCs",
                  "End-to-end connectivity verified from wireless hosts to gateway 192.168.1.254"
            ]
      },
      {
            "id": "rsf-lab-01",
            "discipline": "wireless",
            "code": "RSF-LAB-01",
            "title": "Cellule Sans Fil de Base (BSS) avec Modules Wi-Fi & Adressage Statique",
            "badge": "Basic BSS • Static Wireless0",
            "summary": "Première cellule sans fil (BSS) sous Packet Tracer avec un point d'accès AP-PT et trois postes PC-1, PC-2 et PC-3 équipés de cartes wireless configurées en IPv4 statique (192.168.1.1 à .3/24) avec passerelle 192.168.1.254.",
            "equipment": [
                  "AP-PT",
                  "3x Desktop PC",
                  "3x Wireless0 NIC"
            ],
            "subnets": [
                  "192.168.1.0/24 (Static .1–.3)"
            ],
            "zones": [
                  {
                        "label": "Basic Service Set (BSS) • Subnet 192.168.1.0/24",
                        "sublabel": "Intra-BSS Communication via AP-PT • Default Gateway: 192.168.1.254",
                        "x": 75,
                        "y": 35,
                        "w": 770,
                        "h": 455,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "ap",
                        "label": "PONTO DE ACESSO",
                        "sublabel": "AP-PT • Access Point",
                        "kind": "ap",
                        "x": 460,
                        "y": 125
                  },
                  {
                        "id": "pc1",
                        "label": "PC-1",
                        "ip": "192.168.1.1/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 195,
                        "y": 360
                  },
                  {
                        "id": "pc2",
                        "label": "PC-2",
                        "ip": "192.168.1.2/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 460,
                        "y": 360
                  },
                  {
                        "id": "pc3",
                        "label": "PC-3",
                        "ip": "192.168.1.3/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 725,
                        "y": 360
                  }
            ],
            "links": [
                  {
                        "id": "ap-pc1",
                        "from": "ap",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  },
                  {
                        "id": "ap-pc2",
                        "from": "ap",
                        "to": "pc2",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  },
                  {
                        "id": "ap-pc3",
                        "from": "ap",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  }
            ],
            "verificationNotes": [
                  "Wireless NIC installed across all 3 desktop workstations",
                  "IPv4, 255.255.255.0 mask, and 192.168.1.254 gateway persisted on Wireless0",
                  "ICMP ping reachability validated among PC-1, PC-2, and PC-3"
            ]
      },
      {
            "id": "iot-lab-04-mqtt",
            "discipline": "iot",
            "code": "IOT-LAB-04",
            "title": "Architecture IoT avec Microcontrôleur MCU-PT, Broker MQTT & Boucle CVC",
            "badge": "MQTT TCP/1883 • Pub/Sub IoT",
            "summary": "Architecture IoT complète Publish/Subscribe sous Cisco Packet Tracer (Lab 04 UTFPR) : routeur sans fil WRT300N diffusant le SSID 'RedeUTFPR' avec DHCP, Server-PT (192.168.0.10/24) hébergeant le MQTT Broker (TCP 1883), microcontrôleur MCU-PT exécutant un client MQTT Python lisant le capteur de température IoT0 sur D0 toutes les ≤ 5000 ms avec Valor_em_Celsius = float((Valor_Lido / 1024.0) * 200.0 - 100.0), Smartphone0 (192.168.0.105/24) abonné via MQTT Client, et boucle locale isolée (Thermostat IoT3 à 21°C pilotant Climatiseur IoT1 sur D2 et Chauffage IoT2 sur D1 par câbles IoT sans Wi-Fi).",
            "equipment": [
                  "WRT300N Wireless Router",
                  "Server-PT (MQTT Broker)",
                  "MCU-PT (Client Python)",
                  "Capteur Température (IoT0)",
                  "Thermostat (IoT3) + Clim (IoT1) + Chauffage (IoT2)",
                  "Smartphone-PT (MQTT Client)"
            ],
            "subnets": [
                  "192.168.0.0/24 (DHCP + Statique .10)",
                  "SSID: RedeUTFPR • MQTT TCP/1883"
            ],
            "zones": [
                  {
                        "label": "Boucle Locale de Régulation IoT (Isolée du Wi-Fi)",
                        "sublabel": "Câbles IoT • Thermostat IoT3 (21°C) → Clim (D2) & Chauffage (D1)",
                        "x": 60,
                        "y": 14,
                        "w": 800,
                        "h": 154,
                        "accent": "gold"
                  },
                  {
                        "label": "WLAN SSID: RedeUTFPR • Architecture MQTT Pub/Sub (TCP 1883)",
                        "sublabel": "Publisher : MCU0 (Python ≤ 5000 ms) → Broker : Server0 (.10) → Subscriber : Smartphone0 (.105)",
                        "x": 25,
                        "y": 182,
                        "w": 870,
                        "h": 326,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "ac",
                        "label": "Air Conditioner (IoT1)",
                        "sublabel": "Climatisation (D0 ↔ D2)",
                        "kind": "ac",
                        "x": 175,
                        "y": 58
                  },
                  {
                        "id": "thermostat",
                        "label": "Thermostat (IoT3)",
                        "sublabel": "Consigne : 21°C • Contrôle D1/D2",
                        "kind": "thermostat",
                        "x": 460,
                        "y": 58
                  },
                  {
                        "id": "furnace",
                        "label": "Furnace (IoT2)",
                        "sublabel": "Chauffage (D0 ↔ D1)",
                        "kind": "furnace",
                        "x": 745,
                        "y": 58
                  },
                  {
                        "id": "server",
                        "label": "Server0 (MQTT Broker)",
                        "ip": "192.168.0.10/24",
                        "sublabel": "MQTT Broker (1.3) • TCP 1883 • GW .1",
                        "kind": "server",
                        "x": 460,
                        "y": 225,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "sensor",
                        "label": "Temperature Sensor (IoT0)",
                        "sublabel": "Temp. Analogique → D0 (≤ 5000 ms)",
                        "kind": "sensor",
                        "x": 125,
                        "y": 345
                  },
                  {
                        "id": "mcu",
                        "label": "MCU0 (MCU-PT)",
                        "ip": "DHCP (192.168.0.x)",
                        "sublabel": "Module Wi-Fi • Client MQTT Python",
                        "kind": "mcu",
                        "x": 310,
                        "y": 345,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "wrt",
                        "label": "Wireless Router0",
                        "ip": "192.168.0.1/24",
                        "sublabel": "WRT300N • SSID: RedeUTFPR • DHCP",
                        "kind": "wireless-router",
                        "x": 535,
                        "y": 395,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "smartphone",
                        "label": "Smartphone0",
                        "ip": "192.168.0.105/24",
                        "sublabel": "App MQTT Client • Subscriber",
                        "kind": "mobile",
                        "x": 785,
                        "y": 345,
                        "vlan": "SSID: RedeUTFPR"
                  }
            ],
            "links": [
                  {
                        "id": "ac-therm",
                        "from": "ac",
                        "to": "thermostat",
                        "fromPort": "D0",
                        "toPort": "D2",
                        "cable": "iot",
                        "subnet": "Câble IoT (D0 ↔ D2)"
                  },
                  {
                        "id": "therm-furn",
                        "from": "thermostat",
                        "to": "furnace",
                        "fromPort": "D1",
                        "toPort": "D0",
                        "cable": "iot",
                        "subnet": "Câble IoT (D0 ↔ D1)"
                  },
                  {
                        "id": "sens-mcu",
                        "from": "sensor",
                        "to": "mcu",
                        "fromPort": "D0",
                        "toPort": "D0",
                        "cable": "iot",
                        "subnet": "Câble IoT (D0 ↔ D0)"
                  },
                  {
                        "id": "mcu-wrt",
                        "from": "mcu",
                        "to": "wrt",
                        "cable": "wireless",
                        "subnet": "MQTT Publish (TCP 1883)"
                  },
                  {
                        "id": "srv-wrt",
                        "from": "server",
                        "to": "wrt",
                        "cable": "wireless",
                        "subnet": "Broker :1883"
                  },
                  {
                        "id": "wrt-sm",
                        "from": "wrt",
                        "to": "smartphone",
                        "cable": "wireless",
                        "subnet": "MQTT Subscribe (TCP 1883)"
                  }
            ],
            "cliOutput": "# MCU0 (MCU-PT) — Global Script Project: MQTT Client (Python)\nfrom gpio import *\nfrom time import *\nimport mqtt\n\nBROKER_IP = '192.168.0.10'\nTOPIC = 'utfpr/iot/temperatura'\n\ndef main():\n    pinMode(0, IN)\n    mqtt.connect(BROKER_IP, 1883)\n    while True:\n        valor_lido = analogRead(0)\n        valor_em_celsius = float((valor_lido / 1024.0) * 200.0 - 100.0)\n        mqtt.publish(TOPIC, '{:.2f} C'.format(valor_em_celsius))\n        delay(2000)  # <= 5000 ms conforme requisito do Lab 04",
            "verificationNotes": [
                  "SSID 'RedeUTFPR' configuré sur WRT300N, Server0 (192.168.0.10), MCU0 et Smartphone0 (192.168.0.105)",
                  "Script Python MCU0 convertissant la mesure via ((Valor_Lido / 1024.0) * 200.0 - 100.0) toutes les ≤ 5000 ms",
                  "Capteurs et actionneurs (IoT0–IoT3) reliés uniquement par câbles IoT, isolés du réseau Wi-Fi"
            ]
      },
      {
            "id": "iot-lab-01-gateway",
            "discipline": "iot",
            "code": "IOT-LAB-01",
            "title": "Topologie Domotique IoT avec DLC100 Home Gateway & IoT Monitor",
            "badge": "Home Gateway • IoT Monitor",
            "summary": "Laboratoire IoT sans fil sous Cisco Packet Tracer (Postgrade UTFPR • Lab 01) : DLC100 Home Gateway (10.1.1.1/24, SSID 'HomeGateway') agissant comme point d'accès et serveur IoT central, reliant Garage Door (IoT8 — 10.1.1.10/24), Thermostat (IoT9 — 10.1.1.11/24, Auto Cool 20,0°C / Auto Heat 19,0°C), Motion Detector (IoT10 — 10.1.1.12/24) et un Laptop DHCP supervisant l'ensemble via IoT Monitor (10.1.1.1, admin/admin).",
            "equipment": [
                  "DLC100 Home Gateway",
                  "Garage Door (IoT8)",
                  "Thermostat (IoT9)",
                  "Motion Detector (IoT10)",
                  "Laptop (DHCP • IoT Monitor)"
            ],
            "subnets": [
                  "10.1.1.0/24 (Passerelle .1 • IoT .10–.12)",
                  "SSID : HomeGateway • Serveur IoT"
            ],
            "zones": [
                  {
                        "label": "WLAN SSID : HomeGateway • Domaine Domotique IoT (10.1.1.0/24)",
                        "sublabel": "IoT Server : Home Gateway (10.1.1.1) • Capteurs & Actionneurs + Laptop IoT Monitor",
                        "x": 55,
                        "y": 24,
                        "w": 810,
                        "h": 476,
                        "accent": "gold"
                  }
            ],
            "nodes": [
                  {
                        "id": "hgw",
                        "label": "DLC100 Home Gateway",
                        "ip": "10.1.1.1/24",
                        "sublabel": "SSID : HomeGateway • Serveur IoT + DHCP",
                        "kind": "wireless-router",
                        "x": 200,
                        "y": 145,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "laptop",
                        "label": "Laptop",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "Desktop → IoT Monitor (admin / admin)",
                        "kind": "pc",
                        "x": 200,
                        "y": 355,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "garage",
                        "label": "Garage Door (IoT8)",
                        "ip": "10.1.1.10/24",
                        "sublabel": "Actionneur • Wireless0 Statique • GW .1",
                        "kind": "garage-door",
                        "x": 725,
                        "y": 90,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "thermostat",
                        "label": "Thermostat (IoT9)",
                        "ip": "10.1.1.11/24",
                        "sublabel": "Cool 20.0°C / Heat 19.0°C • GW .1",
                        "kind": "thermostat",
                        "x": 725,
                        "y": 235,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "motion",
                        "label": "Motion Detector (IoT10)",
                        "ip": "10.1.1.12/24",
                        "sublabel": "Capteur • Wireless0 Statique • GW .1",
                        "kind": "motion-detector",
                        "x": 725,
                        "y": 380,
                        "vlan": "SSID: HomeGateway"
                  }
            ],
            "links": [
                  {
                        "id": "hgw-laptop",
                        "from": "hgw",
                        "to": "laptop",
                        "cable": "wireless",
                        "subnet": "802.11 • HTTP :80"
                  },
                  {
                        "id": "hgw-garage",
                        "from": "hgw",
                        "to": "garage",
                        "cable": "wireless",
                        "subnet": "Enregistrement IoT (.10)"
                  },
                  {
                        "id": "hgw-therm",
                        "from": "hgw",
                        "to": "thermostat",
                        "cable": "wireless",
                        "subnet": "Enregistrement IoT (.11)"
                  },
                  {
                        "id": "hgw-motion",
                        "from": "hgw",
                        "to": "motion",
                        "cable": "wireless",
                        "subnet": "Enregistrement IoT (.12)"
                  }
            ],
            "cliOutput": "# Configuration des équipements IoT et de la passerelle (UTFPR IoT Lab 01)\nDLC100 Home Gateway :\n  IPv4 LAN : 10.1.1.1 / 255.255.255.0 | SSID : HomeGateway\n\nGarage Door (IoT8) -> Config > Wireless0 & Settings :\n  IPv4 : 10.1.1.10 | Masque : 255.255.255.0 | Passerelle : 10.1.1.1 | IoT Server : Home Gateway\n\nThermostat (IoT9) -> Config > Wireless0 & Settings :\n  IPv4 : 10.1.1.11 | Masque : 255.255.255.0 | Passerelle : 10.1.1.1 | Auto Cool : 20.0 °C | Auto Heat : 19.0 °C\n\nMotion Detector (IoT10) -> Config > Wireless0 & Settings :\n  IPv4 : 10.1.1.12 | Masque : 255.255.255.0 | Passerelle : 10.1.1.1 | IoT Server : Home Gateway\n\nLaptop -> Desktop > IoT Monitor :\n  URL : 10.1.1.1 | Identifiants : admin / admin -> 3 équipements IoT en ligne",
            "verificationNotes": [
                  "Paramètres saisis dans l'ordre requis (IPv4, Masque, Passerelle puis IoT Server = Home Gateway)",
                  "Le Laptop reçoit une adresse DHCP et se connecte au portail IoT Monitor (10.1.1.1, admin/admin)",
                  "Les trois transducteurs (Garage Door IoT8, Thermostat IoT9, Motion Detector IoT10) sont pilotables en direct"
            ]
      }
],
    cliPacketTracer: "<span class=\"c-sin\">[packettracer]</span> 13 topologies Cisco Packet Tracer chargées : <span class=\"c-cos\">5</span> en Routage/Commutation, <span class=\"c-cos\">7</span> en Réseaux Sans Fil (WLC, RADIUS 802.1X, WPA2-PSK) et <span class=\"c-cos\">1</span> en IoT — Internet des Objets (MCU-PT, Broker MQTT TCP/1883). Tapez <span class=\"c-gold\">goto packettracer</span>.",
    playgroundItems: [
      {
        title: 'Assistant Magique 3D',
        badge: 'WEBGL / THREE.JS',
        desc: 'Assistant sorcier 3D interactif avec bloom, GSAP, physique, audio procédural et terminal intégré.',
        url: 'https://binootto.github.io/bruxoarcano/',
        cta: 'Ouvrir le Jeu',
        variant: '',
      },
      {
        title: 'Ibitiraquire 3D Viewer',
        badge: 'TERRAIN 3D / STL',
        desc: 'Visualiseur topographique 3D interactif et simulateur de sentiers et campements de la Serra do Ibitiraquire.',
        url: 'https://binootto.github.io/ibitiraquire-3d-viewer/',
        cta: 'Ouvrir le Viewer',
        variant: 'green',
      },
      {
        title: 'Gardienne des Araucarias',
        badge: 'THREE.JS / JEU',
        desc: 'Jeu 3D low-poly de reforestation où vous guidez un geai azur (Gralha-Azul) pour planter et arroser des araucarias.',
        url: 'https://binootto.github.io/gralhaazul/',
        cta: 'Ouvrir le Jeu',
        variant: 'magenta',
      },
      {
        title: 'Radar de Fréquence',
        badge: 'CANVAS / AUDIO',
        desc: 'Mini-jeu interactif en HTML5 Canvas et Web Audio API conçu comme expérience créative sur mesure.',
        url: 'https://binootto.github.io/thauane/',
        cta: 'Ouvrir le Jeu',
        variant: '',
      },
      {
        title: 'Masmorra',
        badge: 'PUZZLE / JEU',
        desc: 'Jeu de réflexion et de logique dans un donjon conçu pour le navigateur.',
        url: 'https://binootto.github.io/masmorra/',
        cta: 'Ouvrir le Jeu',
        variant: 'green',
      },
      {
        title: 'Pico Paraná',
        badge: 'EXPÉDITION / CANVAS',
        desc: 'Jeu d’expédition et d’ascension du plus haut sommet du sud du Brésil.',
        url: 'https://binootto.github.io/picoparana/',
        cta: 'Ouvrir le Jeu',
        variant: 'magenta',
      },
      {
        title: 'Malenia ASCII',
        badge: 'ART ASCII / WEB',
        desc: 'Œuvre en art ASCII de Malenia, Épée de Miquella, tirée d’Elden Ring.',
        url: 'https://binootto.github.io/MaleniaASCII/',
        cta: 'Ouvrir l’Expérience',
        variant: '',
      },
    ],
    contactCards: {
      phoneTitle: 'Téléphone & WhatsApp',
      phoneSub: <>Contact mobile direct pour entretiens, échanges techniques et opportunités : <strong>+55 (42) 99909-5468</strong>.</>,
      whatsappCta: 'Écrire sur WhatsApp Web',
      copyPhoneCta: 'Copier le Numéro',
      linkedinTitle: 'Profil LinkedIn',
      linkedinSub: 'Connectez-vous sur LinkedIn pour consulter mes recommandations, étapes de carrière et actualités.',
      linkedinCta: 'Ouvrir LinkedIn',
      githubTitle: 'GitHub & Code',
      githubSub: 'Explorez mes dépôts, expérimentations web, scripts d’automatisation et prototypes d’interfaces interactives.',
      githubCta: 'Ouvrir GitHub',
      photoTitle: 'Photographe Professionnel',
      photoSub: <>Narration visuelle et production multimédia en photographie conventionnelle, capture d’action avec <strong>GoPro</strong> et cinématographie aérienne certifiée avec <strong>DJI Air 3</strong> — étalonnage, cadrage et post-production.</>,
      photoCta: 'Instagram @shotsbybinotto',
      ytTitle: 'Chaîne Gaming YouTube',
      ytSub: <>Sessions de jeu, guides et meilleurs moments des titres auxquels je joue — enregistrés, montés et partagés sur <strong>@binottera</strong>.</>,
      ytCta: 'YouTube @binottera',
      vcfTitle: 'Carte de Contact Numérique',
      vcfSub: <>Téléchargez un fichier <strong>.vcf (vCard)</strong> prêt à importer avec téléphone, localisation, LinkedIn et résumé du profil.</>,
      vcfCta: 'Télécharger vCard (.vcf)',
    },
    cliWelcome: `Bienvenue ! Tapez <span class="c-cos">help</span> et appuyez sur <span class="c-gold">Entrée</span> pour explorer le CV interactif de <span class="c-sin">Luiz Matheus Binotto</span>.<br><span class="c-muted">Astuces : <span class="c-gold">Tab</span> pour compléter • <span class="c-gold">↑/↓</span> pour l’historique • <span class="c-gold">ESC</span> pour fermer.</span>`,
    cliHelp: `
      <div><span class="c-gold">Commandes Principales :</span></div>
      <div>• <span class="c-cos">help</span>             — Lister les commandes disponibles</div>
      <div>• <span class="c-cos">whoami</span>           — Résumé exécutif &amp; aperçu du profil</div>
      <div>• <span class="c-cos">experience</span>       — Parcours professionnel ( Dimensa/TOTVS, etc.)</div>
      <div>• <span class="c-cos">stack</span>            — Stack technique, bases de données, BPM, réseaux &amp; dev</div>
      <div>• <span class="c-cos">education</span>        — Diplômes universitaires &amp; certifications</div>
      <div>• <span class="c-cos">architectures</span>    — Architectures | Infrastructures | Automations</div>
      <div>• <span class="c-cos">utilitytools</span>     — Outils Utilitaires (GLB Asset Inspector, CLI Portfolio, Ibitiraquire 3D, MacCleanOrganizer, Chat App, Task Manager API, Choices App, Steam Deals HUD)</div>
      <div>• <span class="c-cos">woodworking3d</span>    — Menuiserie 3D : Poste de Travail Industriel (Standing Desk 3D)</div>
      <div>• <span class="c-cos">docs</span>             — Documentation technique par pôle (Infrastructure, Support, Déploiement/Intégrations)</div>
      <div>• <span class="c-cos">gamedev</span>          — Game Dev : jeux navigateur &amp; labos 3D (Masmorra, Pico Paraná, etc.)</div>
      <div>• <span class="c-cos">topography</span>       — Topographie 3D : maillage STL Serra do Ibitiraquire</div>
      <div>• <span class="c-cos">contact</span>          — WhatsApp, LinkedIn, GitHub, Instagram &amp; vCard</div>
      <div>• <span class="c-cos">goto &lt;section&gt;</span>   — Fermer le terminal &amp; aller vers <span class="c-sin">home</span>, <span class="c-sin">experience</span>, <span class="c-sin">stack</span>, <span class="c-sin">architectures</span>, <span class="c-sin">utilitytools</span>, <span class="c-sin">woodworking3d</span>, <span class="c-sin">docs</span>, <span class="c-sin">gamedev</span>, <span class="c-sin">topography</span> ou <span class="c-sin">contact</span></div>
      <div>• <span class="c-cos">clear</span>            — Effacer l’écran du terminal</div>
      <div>• <span class="c-cos">exit</span>             — Fermer la fenêtre du terminal</div>
      <div style="margin-top:6px;"><span class="c-muted">💡 Psst... les plus curieux trouveront aussi quelques commandes cachées (essayez <span class="c-tan">coffee</span>, <span class="c-tan">matrix</span>, <span class="c-tan">python</span> ou <span class="c-tan">sudo hire-me</span>).</span></div>
    `,
    cliWhoami: `
      <div><span class="c-sin">Luiz Matheus Binotto</span> <span class="c-muted">| Analyste d’Applications I &amp; Analyste Systèmes/Processus</span></div>
      <div>Localisation : <span class="c-gold">Ponta Grossa, PR, Brésil</span> • Double Nationalité (<span class="c-cos">Allemande / Européenne &amp; Brésilienne</span>)</div>
      <div style="margin-top:4px;">Spécialiste des écosystèmes cloud SaaS de santé (EHR, RIS, PACS, TISS/TUSS), des plateformes B2B financières et d’assurance (Quiver / Dimensa TOTVS), de l’optimisation des processus As-Is/To-Be, du diagnostic SQL complexe, de la gouvernance ITSM/ITIL et du développement web full-stack. Également télépilote certifié (DJI Air 3) &amp; photographe (<span class="c-tan">@shotsbybinotto</span>).</div>
    `,
    cliExperience: `
      <div class="cli-item-block"><span class="c-cos">[Août 2020 — Mai 2026]</span> <strong>Analyste Support II</strong> @ <span class="c-cos">Dimensa / TOTVS</span><br><span class="c-muted">Plateformes B2B critiques de courtage d’assurance (Quiver Plus, MAX, IN, Virtual), Multicálculo, diagnostics SQL, Go-Live ERP &amp; gouvernance ITSM/ITIL.</span></div>
      <div class="cli-item-block"><span class="c-sin">[Juil 2019 — Oct 2019]</span> <strong>Développeur Systèmes Junior</strong> @ <span class="c-cos">Minhas Audiências</span><br><span class="c-muted">Développement SaaS juridique full-stack avec Node.js, AngularJS, MongoDB et API RESTful.</span></div>
      <div class="cli-item-block"><span class="c-tan">[Sep 2018 — Avr 2019]</span> <strong>Analyste Support Technique Junior</strong> @ <span class="c-cos">Medcloud</span><br><span class="c-muted">Support au déploiement PACS, flux DICOM sur réseau local (LAN), triage cloud SaaS N1/N2 et formation utilisateurs.</span></div>
      <div class="cli-item-block"><span class="c-gold">[Avr 2018 — Sep 2018]</span> <strong>Support IT Junior</strong> @ <span class="c-cos">Grupo Marista</span><br><span class="c-muted">Infrastructure LAN/WAN, politiques d’accès et support des postes de travail.</span></div>
      <div class="cli-item-block"><span class="c-sin">[Fév 2016 — Déc 2017]</span> <strong>Assistant Support IT (Stagiaire)</strong> @ <span class="c-cos">Continental</span><br><span class="c-muted">Support IT industriel et corporatif, collecteurs de données, conformité mondiale et projets sociaux de don d’ordinateurs.</span></div>
      <div class="cli-item-block"><span class="c-cos">[Jan 2015 — Déc 2015]</span> <strong>Assistant Support IT (Stagiaire)</strong> @ <span class="c-cos">Prefeitura Municipal de Carambeí</span><br><span class="c-muted">Systèmes de gestion publique, routeurs/switches et routines de sauvegarde.</span></div>
    `,
    cliStack: `
      <div><span class="c-sin">Données &amp; BI :</span> SQL, PostgreSQL, NoSQL, MongoDB, Power BI, Excel Avancé</div>
      <div><span class="c-cos">BPM, Gouvernance &amp; ERP :</span> Modélisation As-Is / To-Be, Optimisation de Processus, ITSM / ITIL, Gestion SLA / KPI, SAP MM</div>
      <div><span class="c-gold">Infrastructure &amp; Réseaux :</span> Administration Windows &amp; Linux, Virtualisation, Sécurité Réseau, IoT, TCP/IP &amp; Cloud</div>
      <div><span class="c-tan">Web &amp; Programmation :</span> JavaScript, Python, Node.js, Angular, React, API REST</div>
    `,
    cliEducation: `
      <div class="cli-item-block"><span class="c-cos">[2022 – Présent | En cours]</span> <strong>Bachelor Technologique en Processus de Gestion</strong><br><span class="c-muted">Axe : Intelligence Analytique d’Affaires, Modélisation &amp; Optimisation des Processus, Gouvernance &amp; Conformité.</span></div>
      <div class="cli-item-block"><span class="c-sin">[2022 – 2024 | Terminé]</span> <strong>Spécialisation Postgrade en Réseaux Informatiques</strong><br><span class="c-muted">Axe : Architecture Réseau d’Entreprise, Sécurité, Protocoles &amp; Infrastructure IT Haute Disponibilité.</span></div>
      <div class="cli-item-block"><span class="c-sin">[2015 – 2017 | Terminé]</span> <strong>Bachelor Technologique en Analyse et Développement de Systèmes</strong><br><span class="c-muted">Axe : Génie Logiciel, Architecture des Systèmes Web, Bases SQL &amp; Sécurité de l’Information.</span></div>
      <div class="cli-item-block"><span class="c-gold">[Certifications &amp; Langues]</span> Études de Langue Anglaise (CCAA — En cours) • Excellence en Service Client (V2 Consulting, 02/2021)</div>
    `,
    cliArchitectures: `
      <div><span class="c-gold">Architectures | Infrastructures | Automations</span></div>
      <div>• <span class="c-cos">DICOM Gateway Simulation Architecture</span> — Passerelle DICOM/PACS sous Linux/WSL2 avec Docker, Python (pydicom), DCMTK et Orthanc.</div>
      <div>• <span class="c-cos">Agroindustrial Network Segmentation &amp; IaC Lab</span> — Segmentation réseau, Terraform, Ansible, Docker et tests Bash sur les zones HQ, Opérationnelle et OT.</div>
      <div>• <span class="c-cos">Web Scraper Binotto</span> — Extracteur avec FastAPI, Playwright, httpx, BeautifulSoup4 et exports CSV/XLSX/HTML.</div>
      <div>• <span class="c-cos">Simulations Cisco Packet Tracer</span> — Routage, commutation, VLAN, sans-fil et IoT (<span class="c-sin">goto packettracer</span> ou <span class="c-sin">goto architectures</span>).</div>
    `,
    cliMicroProjects: `
      <div class="cli-item-block"><span class="c-cos">1. GLB Asset Inspector</span> — Visionneuse 3D légère dans le navigateur pour modèles GLTF/GLB (Three.js / WebGL).<br>Dépôt : <a href="https://github.com/binootto/glbviewer3d" target="_blank" rel="noopener noreferrer">https://github.com/binootto/glbviewer3d</a> • Démo : <a href="https://binootto.github.io/glbviewer3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/glbviewer3d/</a></div>
      <div class="cli-item-block"><span class="c-sin">2. Interactive CLI Portfolio</span> — Terminal sombre style macOS en React, TypeScript et mini-Python.<br>Dépôt : <a href="https://github.com/binootto/binootto.github.io" target="_blank" rel="noopener noreferrer">https://github.com/binootto/binootto.github.io</a> • App : <a href="https://binootto.github.io/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/</a></div>
      <div class="cli-item-block"><span class="c-tan">3. Ibitiraquire 3D Terrain &amp; Trail Lab</span> — Visionneuse 3D interactive du terrain et des sentiers.<br>Démo : <a href="https://binootto.github.io/ibitiraquire-3d-viewer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d-viewer/</a> • STL : <a href="https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">Télécharger STL</a></div>
      <div class="cli-item-block"><span class="c-cos">4. MacCleanOrganizer</span> — Organisateur de fichiers bureau Python avec interface Terminal macOS (CustomTkinter).<br>Dépôt : <a href="https://github.com/binootto/MacCleanOrganizer" target="_blank" rel="noopener noreferrer">https://github.com/binootto/MacCleanOrganizer</a> • Site : <a href="https://binootto.github.io/MacCleanOrganizer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/MacCleanOrganizer/</a></div>
      <div class="cli-item-block"><span class="c-sin">5. Real-Time Chat App</span> — Chat temps réel Node.js et WebSockets (salons, utilisateurs, horodatage et géolocalisation).<br>Dépôt : <a href="https://github.com/Binotto/chat-app" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/chat-app</a> • Site : <a href="https://binootto.github.io/chat-app/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/chat-app/</a></div>
      <div class="cli-item-block"><span class="c-cos">6. Task Manager API</span> — API REST multi-utilisateurs Node.js / Express avec tests et mock SendGrid.<br>Dépôt : <a href="https://github.com/Binotto/task-manager-api" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/task-manager-api</a> • Site : <a href="https://binootto.github.io/taskmngapi/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/taskmngapi/</a></div>
      <div class="cli-item-block"><span class="c-gold">7. Choices App</span> — App de décision modulaire React avec react-modal, SCSS, Webpack/Babel et Express.<br>Dépôt : <a href="https://github.com/Binotto/choices-app" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/choices-app</a> • Site : <a href="https://binootto.github.io/choicesapp/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/choicesapp/</a></div>
      <div class="cli-item-block"><span class="c-tan">8. Steam Deals Monitor Bot — Interactive HUD</span> — HUD interactif pour suivre les promotions, réductions et alertes Steam.<br>Dépôt : <a href="https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD" target="_blank" rel="noopener noreferrer">https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD</a> • Site : <a href="https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/</a></div>
    `,
    cliWoodworking3d: `<div class="cli-item-block"><span class="c-cos">1. Poste de Travail Industriel (Standing Desk 3D)</span> — 2,30 m × 0,60 m × 1,03 m • garde au sol 12,5 cm (6 pieds) • plateau massif 4,2 cm en Garapeira Amarela et Cedrilho Vermelho • acier galvanisé 30×30 mm + peinture automobile noir mat et rouge satiné.<br>Site : <a href="https://binootto.github.io/standingdesk3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/standingdesk3d/</a> • Dépôt : <a href="https://github.com/binootto/standingdesk3d" target="_blank" rel="noopener noreferrer">https://github.com/binootto/standingdesk3d</a></div><br><div class="cli-item-block"><span class="c-cos">2. Banc Jatobá &amp; Roxinho (Banco Jatobá &amp; Roxinho 3D)</span> — 1,32 m × 1,00 m × 0,82 m • garde au sol 7,8 cm • assise 22,3 cm • structure Jatobá + lattes/planches Roxinho + 4 roulettes PU orange 52 mm + sellerie optionnelle 1,23 m Acquablock Karsten Palmares Bege.<br>Site : <a href="https://binootto.github.io/BancoJatobaRoxinho/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/BancoJatobaRoxinho/</a> • Dépôt : <a href="https://github.com/binootto/BancoJatobaRoxinho" target="_blank" rel="noopener noreferrer">https://github.com/binootto/BancoJatobaRoxinho</a></div>`,
    cliTechDocs: `
      <div class="cli-item-block"><span class="c-sin">[Analyste Infrastructure]</span> <strong>04 Checklist de Diagnostic Réseau &amp; Connectivité</strong> — <a href="https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade" target="_blank" rel="noopener noreferrer">https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade</a></div>
      <div class="cli-item-block"><span class="c-sin">[Analyste Infrastructure]</span> <strong>05 Architecture &amp; Flux Opérationnel</strong> — <a href="https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional" target="_blank" rel="noopener noreferrer">https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional</a></div>
      <div class="cli-item-block"><span class="c-sin">[Analyste Infrastructure]</span> <strong>06 Guide d’Audit &amp; Hardening de Base</strong> — <a href="https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico" target="_blank" rel="noopener noreferrer">https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analyste Support]</span> <strong>Document de Pré-Analyse (Soutien)</strong> — <a href="https://github.com/binootto/DocPreAnalise" target="_blank" rel="noopener noreferrer">https://github.com/binootto/DocPreAnalise</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analyste Support]</span> <strong>01 Guide de Diagnostic &amp; Triage N2 / N3</strong> — <a href="https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3" target="_blank" rel="noopener noreferrer">https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analyste Support]</span> <strong>02 Matrice d’Escalade &amp; Handover</strong> — <a href="https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover" target="_blank" rel="noopener noreferrer">https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analyste Support]</span> <strong>03 Base d’Erreurs Connues (KEDB)</strong> — <a href="https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB" target="_blank" rel="noopener noreferrer">https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB</a></div>
      <div class="cli-item-block"><span class="c-tan">[Analyste Déploiement / Intégrations]</span> <strong>07 Plan de Déploiement, Planning &amp; Go-Live</strong> — <a href="https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive" target="_blank" rel="noopener noreferrer">https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive</a></div>
    `,
    cliPlayground: `
      <div class="cli-item-block"><span class="c-cos">1. Masmorra (Puzzle)</span> — Jeu de logique en donjon pour navigateur.<br>Lancer : <a href="https://binootto.github.io/masmorra/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/masmorra/</a></div>
      <div class="cli-item-block"><span class="c-sin">2. Pico Paraná (Aventure)</span> — Gravissez le plus haut sommet du sud du Brésil.<br>Lancer : <a href="https://binootto.github.io/picoparana/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/picoparana/</a></div>
      <div class="cli-item-block"><span class="c-cos">3. Gardienne des Araucarias (Jeu Écologique)</span> — Reforestation dans les forêts d’araucarias du Paraná.<br>Lancer : <a href="https://binootto.github.io/gralhaazul/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/gralhaazul/</a></div>
      <div class="cli-item-block"><span class="c-tan">4. Assistant Magique 3D (WebGL)</span> — Grimoire arcanique et assistant 3D interactif.<br>Lancer : <a href="https://binootto.github.io/bruxoarcano/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/bruxoarcano/</a></div>
      <div class="cli-item-block"><span class="c-sin">5. Ibitiraquire 3D Viewer (WebGL)</span> — Explorateur topographique 3D du massif Ibitiraquire.<br>Lancer : <a href="https://binootto.github.io/ibitiraquire-3d-viewer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d-viewer/</a></div>
      <div class="cli-item-block"><span class="c-gold">6. Radar de Fréquence (Signal Lab)</span> — Expérience audio et harmonique interactive sur Canvas.<br>Lancer : <a href="https://binootto.github.io/thauane/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/thauane/</a></div>
      <div class="cli-item-block"><span class="c-tan">7. Malenia ASCII (Art ASCII)</span> — Art ASCII de Malenia d’Elden Ring.<br>Lancer : <a href="https://binootto.github.io/MaleniaASCII/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/MaleniaASCII/</a></div>
    `,
    cliTopography: `
      <div><span class="c-gold">Topographie 3D // STL</span></div>
      <div class="cli-item-block"><span class="c-cos">Ibitiraquire 3D (ibitiraquire.stl)</span> — Modèle topographique en maillage STL de la Serra do Ibitiraquire (PR) hébergé sur binootto/ibitiraquire3d.<br>GitHub : <a href="https://github.com/binootto/ibitiraquire3d/blob/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">ibitiraquire.stl</a> • RAW : <a href="https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">Télécharger STL</a> • Dépôt : <a href="https://github.com/binootto/ibitiraquire3d" target="_blank" rel="noopener noreferrer">binootto/ibitiraquire3d</a></div>
    `,
    cliContact: `
      <div>• <span class="c-cos">Téléphone / WhatsApp :</span> <a href="https://web.whatsapp.com/send?phone=5542999095468" target="_blank" rel="noopener noreferrer">+55 (42) 99909-5468</a></div>
      <div>• <span class="c-sin">LinkedIn :</span> <a href="https://www.linkedin.com/in/matheus-binotto-b944622ba/" target="_blank" rel="noopener noreferrer">linkedin.com/in/matheus-binotto-b944622ba</a></div>
      <div>• <span class="c-sin">GitHub :</span> <a href="https://github.com/Binotto" target="_blank" rel="noopener noreferrer">github.com/Binotto</a></div>
      <div>• <span class="c-tan">Gaming &amp; Gameplays (YouTube) :</span> <a href="https://www.youtube.com/@binottera" target="_blank" rel="noopener noreferrer">youtube.com/@binottera</a></div>
      <div>• <span class="c-tan">Photographie &amp; Drone :</span> <a href="https://www.instagram.com/shotsbybinotto/" target="_blank" rel="noopener noreferrer">@shotsbybinotto</a></div>
    `,
    cliSudoHire: `
      <div><span class="c-cos">[sudo] mot de passe pour recruteur : ********</span></div>
      <div><span class="c-sin">✔ Autorisation accordée !</span> Initialisation du protocole de recrutement pour <span class="c-gold">Luiz Matheus Binotto</span>...</div>
      <div style="margin-top:4px;">• Esprit analytique + plus de 10 ans d’expérience en SaaS Santé, FinTech/Assurance B2B &amp; Infrastructure IT : <span class="c-cos">VÉRIFIÉ</span></div>
      <div>• Prêt à optimiser les processus, rédiger des requêtes SQL complexes et livrer des solutions résilientes : <span class="c-cos">CONFIRMÉ</span></div>
      <div style="margin-top:6px;">Canaux directs déverrouillés → <a href="https://web.whatsapp.com/send?phone=5542999095468" target="_blank" rel="noopener noreferrer">WhatsApp Web (+55 42 99909-5468)</a> • <a href="https://www.linkedin.com/in/matheus-binotto-b944622ba/" target="_blank" rel="noopener noreferrer">Profil LinkedIn</a> • <a href="https://github.com/Binotto" target="_blank" rel="noopener noreferrer">GitHub</a></div>
    `,
    cliCoffee: `
      <div class="cli-ascii">      (  )   (   )  )
       ) (   )  (  (
       ( )  (    ) )
       _____________
      &lt;_____________&gt; ___
      |             |/ _ \
      |   CAFÉ      | | | |
      |   200 OK    |_| |_|
      |             |\___/
      \_____________/</div>
      <div><span class="c-gold">État du Système :</span> Transformation de la caféine en requêtes SQL propres, flux As-Is/To-Be et applications web résilientes depuis 2015. ☕⚡</div>
    `,
    cliMatrixOn: `<span class="c-cos">Réveille-toi, Neo...</span> Thème Matrix activé. Tapez <span class="c-cos">matrix</span> à nouveau pour restaurer le thème standard.`,
    cliMatrixOff: `<span class="c-sin">Déconnecté de la Matrix.</span> Thème glassmorphism cyberpunk standard restauré.`,
    cliPythonBanner: `<span class="c-gold">Python 3.12.0 (Console Sandbox Navigateur)</span> — Essayez des calculs comme <span class="c-cos">2 + 2</span>, <span class="c-cos">8 * (4 + 3)</span> ou <span class="c-cos">print("Bonjour !")</span>. Tapez <span class="c-tan">exit()</span> pour quitter.`,
    cliPythonExit: `<span class="c-muted">Console interactive Python fermée.</span>`,
    cliRmRfAlert: `<span class="c-tan">⚠️ ALERTE CRITIQUE : Suppression des fichiers système...</span>`,
    cliRmRfJoke: `Oups... Je plaisante ! 😉 Reconstruction de la structure...`,
    cliRmRfRestored: `<span class="c-cos">[✔] Système restauré à 100 % !</span>`,
    cliGotoUsage: `Utilisation : <span class="c-cos">goto &lt;section&gt;</span> — Sections disponibles : <span class="c-sin">home</span>, <span class="c-sin">experience</span>, <span class="c-sin">stack</span>, <span class="c-sin">architectures</span>, <span class="c-sin">utilitytools</span>, <span class="c-sin">woodworking3d</span>, <span class="c-sin">docs</span>, <span class="c-sin">gamedev</span>, <span class="c-sin">topography</span> ou <span class="c-sin">contact</span>.`,
    cliGotoSuccess: (sec: string) => `Navigation vers <span class="c-cos">${sec}</span>...`,
    cliNotFound: (cmd: string) => `Commande introuvable : <span class="c-tan">${cmd}</span>. Tapez <span class="c-cos">help</span> pour voir les commandes disponibles.`,
  },

  it: {
  archTag: '03A // Architetture, Infrastrutture & Automazioni',
  archHeading: 'Architetture | Infrastrutture | Automazioni',
  archSubtitle: 'Architetture infrastrutturali pratiche, laboratori IaC, automazioni e simulazioni interattive.',
  archProjects: [
      {
        title: 'Architettura di Simulazione Gateway DICOM',
        badge: 'DICOM / PACS / DOCKER',
        summary: 'Simulazione containerizzata di gateway di imaging medico in Linux/WSL2 con Docker, Docker Compose, Python (pydicom), DCMTK (storescu/storescp) e Orthanc PACS.',
        stack: ['Docker', 'Python / pydicom', 'DCMTK & Orthanc', 'WSL2'],
        url: 'https://github.com/binootto/DICOM-GATEWAY-SIMULATION-ARCHITECTURE-WSL2',
        cta: 'Vedi Repository',
        siteUrl: 'https://binootto.github.io/DICOM-GATEWAY-SIMULATION-ARCHITECTURE-WSL2/',
        siteCta: 'Apri Sito',
        variant: '',
      },
      {
        title: 'Segmentazione Rete Agroindustriale, Hardening & IaC',
        badge: 'TERRAFORM / ANSIBLE / IAC',
        summary: 'Laboratorio end-to-end con provisioning dichiarativo (Terraform), hardening/baseline (Ansible), validazione e smoke test Bash e segmentazione a zone (Sede, Unità Operativa e zona OT isolata con internal = true), inclusa la gestione del blocco WAN nella zona OT (ignored=1) e il quoting in baseline.conf.',
        stack: ['Terraform', 'Ansible', 'Docker', 'Bash / Smoke Test'],
        url: 'https://github.com/binootto/infra-agro-iac',
        cta: 'Vedi Repository',
        siteUrl: 'https://binootto.github.io/infra-agro-iac/',
        siteCta: 'Apri Sito',
        variant: 'green',
      },
      {
        title: 'Web Scraper Binotto',
        badge: 'PYTHON / FASTAPI / PLAYWRIGHT',
        summary: 'Scraper e app locale (es. 127.0.0.1:8000 in WSL2) con Python (.venv, pip), FastAPI, Uvicorn, Pydantic, httpx asincrono, Playwright (Chromium headless con blocco media opzionale), BeautifulSoup4 con lxml, export CSV (UTF-8 BOM), XLSX (openpyxl) e HTML grezzo, HTML5, CSS3, JavaScript, Jinja2 e validazione URL pubblici.',
        stack: ['Python / FastAPI', 'Playwright & httpx', 'BeautifulSoup4 / lxml', 'CSV / XLSX / Jinja2'],
        url: 'https://github.com/binootto/webscrapperbinotto',
        cta: 'Vedi Repository',
        siteUrl: 'https://binootto.github.io/webscrapperbinotto/',
        siteCta: 'Apri Sito',
        variant: 'magenta',
      },
  ],
    resumePill: 'CV Interattivo',
    navHome: 'Home',
    navExperience: 'Esperienza',
    navStack: 'Stack & Formazione',
    navArchitectures: 'Architetture | Infrastrutture | Automazioni',
    navPlayground: 'GAME DEV',
    navContact: 'Contatti',
    heroLocation: 'Luiz Matheus Binotto • Ponta Grossa, PR, Brasile',
    heroLine1: 'Ora sei,',
    heroLine2: 'curioso.',
    heroLine3: 'sentiti libero di continuare',
    btnExploreText: 'Esplora Esperienza',
    btnStackText: 'Stack & Formazione',
    btnCliText: 'Terminale',
    expTag: '01 // Percorso Professionale',
    experienceHeading: 'Esperienza Professionale',
    expSubtitle:
      'Percorso completo tra ecosistemi sanitari cloud connessi (Medcloud), piattaforme B2B finanziarie e di brokeraggio assicurativo (Quiver / Dimensa TOTVS), analisi dei processi aziendali As-Is/To-Be, sviluppo web full-stack e operazioni IT industriali.',
    stackTag: '02 // Competenze & Titoli',
    stackHeading: 'Stack & Formazione',
    stackSubtitle:
      'Formazione accademica multidisciplinare in Sviluppo di Sistemi, Processi Gestionali e Reti Informatiche abbinata a dati, governance e sviluppo full-stack.',
    microTag: '02b // Progetti Applicati, Strumenti & Case Study',
    microHeading: 'Vibe Coding',
    microSubtitle:
      'Strumenti mirati, Desktop Apps, visualizzatori 3D/2D e app leggere nel browser pensati per iterazione rapida e utilità pratica.',
    woodwork3dTag: '02b-2 // Modelli 3D Interattivi di Falegnameria Industriale',
    woodwork3dHeading: 'Falegnameria 3D',
    woodwork3dSubtitle: 'Modelli 3D interattivi di arredi su misura tra legni pregiati, profilati zincati e misure reali.',
    woodwork3dItems: [
      {
        title: 'Postazione di Lavoro Industriale (Standing Desk 3D)',
        badge: '2,30m × 0,60m × 1,03m // 3D WEB',
        summary: 'Scrivania standing desk / madia industriale (2,30 m × 0,60 m × 1,03 m) con luce libera di 12,5 cm su 6 piedi, piano massello da 4,2 cm in legno Garapeira Amarela e Cedrilho Vermelho, tubolari zincati 30×30 mm e verniciatura automotive nero opaco con rosso industriale satinato.',
        specs: [
          { label: 'Dimensioni', value: '2,30 m × 0,60 m × 1,03 m' },
          { label: 'Luce e Piedi', value: '12,5 cm • 6 piedi (4 angoli + 2 centrali)' },
          { label: 'Piano Massello', value: '4,2 cm con sporgenza perimetrale' },
          { label: 'Struttura', value: 'Profilati zincati 30×30 mm + lamiere' },
        ],
        modules: [
          'Livello superiore: 3 ampi cassetti affiancati sotto il piano con maniglie tubolari nere opache.',
          'Inferiore sinistra: ante doppie a battente con cornice nera opaca, chiusura superiore centrale, maniglie verticali interne e rete stirata a rombi con ripiano in legno.',
          'Inferiore centro: 2 cassetti sovrapposti in legno pregiato con maniglie tubolari nere.',
          'Inferiore destra: doppie ante stile container marittimo (lamiera ondulata) in rosso satinato con 4 cerniere esterne, 2 aste verticali e chiusura zincata.',
          'Fianchi ibridi: fascia superiore in legno allineata ai cassetti + fascia inferiore arretrata in lamiera nera opaca con 2 montanti verticali in 3 campate.',
        ],
        materials: ['Garapeira Amarela (Legno Giallo)', 'Cedrilho Vermelho (Legno Rosso)', 'Acciaio Zincato 30×30', 'Nero Opaco & Rosso Satinato'],
        siteUrl: 'https://binootto.github.io/standingdesk3d/',
        siteCta: 'Apri Sito 3D',
        url: 'https://github.com/binootto/standingdesk3d',
        cta: 'Vedi Repository',
        variant: '',
      },
      {
        title: 'Panca Jatobá & Roxinho (Banco Jatobá & Roxinho 3D)',
        badge: '1,32m × 1,00m × 0,82m // 3D WEB',
        summary: 'Panca / divanetto basso su ruote con struttura massello in Jatobá (fianchi 14,5 cm × 4,2 cm, 3 longheroni, telaio schienale inclinato) e doghe/tavole in Roxinho viola profondo (6 doghe seduta e 4 tavole schienale con viti nere e rondella), 4 ruote piroettanti nero opaco con ruote PU arancione da 52 mm (7,8 cm luce libera, 22,3 cm altezza seduta strutturale) e imbottitura su misura opzionale (1,23 m) in Acquablock Karsten Palmares Bege con profilatura lino fendi e 2 cuscini lombari verde oliva/muschio.',
        specs: [
          { label: 'Dimensioni', value: '1,32 m × 1,00 m × 0,82 m' },
          { label: 'Luce e Seduta', value: '7,8 cm terra • 22,3 cm seduta strutturale' },
          { label: 'Ruote (4×)', value: 'PU arancione 52 mm + mozzo nero' },
          { label: 'Imbottitura (Opz.)', value: '1,23 m • 13 cm seduta + 11,5 cm schienale (~10°)' },
        ],
        modules: [
          'Struttura Jatobá: base perimetrale (fianchi 14,5 cm × 4,2 cm, traversi anteriore e posteriore), 3 longheroni interni, schienale inclinato (~10°) e traversi posteriori.',
          'Seduta e schienale Roxinho: 6 doghe distanziate sulla seduta e 4 tavole orizzontali ampie sullo schienale in legno viola/porpora naturale con variazioni cromatiche e viti nere con rondella.',
          'Ruote industriali: 4 supporti girevoli in acciaio nero opaco avvitati agli angoli con forcelle snodate e ruote in poliuretano arancione da 52 mm con nucleo nero.',
          'Imbottitura opzionale su misura: larghezza interna 1,23 m con cuscino seduta da 13 cm, schienale da 11,5 cm (~10°), tessuto impermeabile Acquablock Karsten Palmares Bege, vivo in lino fendi, 3 fasce verticali e 2 cuscini lombari verde oliva.',
        ],
        materials: ['Legno Jatobá', 'Legno Roxinho', 'Ruote PU Arancione 52mm', 'Acquablock Karsten Palmares Bege'],
        siteUrl: 'https://binootto.github.io/BancoJatobaRoxinho/',
        siteCta: 'Apri Sito 3D',
        url: 'https://github.com/binootto/BancoJatobaRoxinho',
        cta: 'Vedi Repository',
        variant: 'green',
      },    ],
    docsTag: '02c // Governance, Runbook & Modelli Operativi',
    docsHeading: 'Documenti Tecnici',
    docsSubtitle:
      'Dossier tecnici standardizzati, checklist diagnostiche e piani di rilascio suddivisi per ruolo: Analista Infrastruttura, Analista Supporto e Analista Implementazione/Integrazioni.',
    docsAllTracksLabel: 'Tutte le Aree (8)',
    playgroundTag: '03 // Esperimenti Interattivi & Giochi',
    playgroundHeading: 'Playground',
    playgroundSubtitle:
      'Mini-giochi per browser, terreni 3D WebGL & laboratori arcani e analizzatori di segnali interattivi ospitati su GitHub Pages.',
    contactTag: '04 // Canali Diretti',
    contactHeading: 'Contatti & Social',
    contactSubtitle:
      'Con base a Ponta Grossa, PR, Brasile — Doppia Cittadinanza (Tedesca / Europea & Brasiliana). Aperto a opportunità in Analisi dei Sistemi, Ottimizzazione dei Processi, Governance IT e Produzione Visiva Creativa.',
    pauseLabel: 'Pausa',
    playLabel: 'Avvia',
    focusLabel: 'Focus Sfondo',
    toastPhone: 'Telefono copiato negli appunti: ',
    toastWhatsapp: 'Apertura di WhatsApp Web (+55 42 99909-5468)...',
    toastVcf: 'Scaricato Luiz_Matheus_Binotto.vcf',
    toastFocus: 'Modalità Focus attiva — trascina il punto sulla circonferenza goniometrica',
    toastAlien: '🛸 Raggio attivato — apertura Contatti!',
    toastJupiter: '🪐💥 GIOVE DISTRUTTO!',
    toastBigBang: '💥 SINGOLARITÀ 25.0x RAGGIUNTA — BIG BANG!',
    experiences: [
{
        title: 'Analista di Supporto II',
        period: 'Ago 2020 — Mag 2026',
        company: 'Dimensa / TOTVS • Remoto (San Paolo, SP)',
        accent: 'var(--accent-cos)',
        highlight: true,
        periodStyle: {
          color: 'var(--accent-cos)',
          background: 'rgba(0, 255, 136, 0.12)',
          borderColor: 'rgba(0, 255, 136, 0.3)',
        },
        bullets: [
          <>Supporto tecnico e consulenziale specializzato per piattaforme B2B mission-critical finanziarie e assicurative sui livelli N1/N2, con padronanza funzionale e tecnica degli ecosistemi <strong>Quiver Plus</strong>, <strong>Quiver MAX</strong>, <strong>Quiver IN</strong> e <strong>Quiver Virtual</strong>.</>,
          <>Diagnostica e stabilizzazione dei flussi operativi di brokeraggio su <strong>Quiver Plus / MAX / IN / Virtual</strong> — ciclo di vita polizze e proposte, elaborazione automatica dei flussi delle compagnie (<em>baixa automática</em>), riconciliazione provvigioni, sinistri, CRM, portali broker e integrazioni <em>Multicálculo</em> — riducendo il rilavoro operativo.</>,
          <>Conduzione di mappature dei processi <strong>As-Is / To-Be</strong>, analisi dei requisiti ed eliminazione dei colli di bottiglia per allineare il sistema all’operatività dei broker.</>,
          <>Sviluppo di query <strong>SQL</strong> complesse per isolare anomalie in produzione, verificare regole di business e provvigioni, generare report operativi ed eseguire bonifiche dati in sicurezza.</>,
          <>Coordinamento delle milestone di implementazione e delle operazioni assistite di <em>Go-Live</em>, assicurando stabilità post-avvio e formazione degli utenti dei sistemi e key user nelle attività quotidiane.</>,
          <>Strutturazione di playbook tecnici, dizionari dati e articoli della knowledge base sotto governance <strong>ITSM / ITIL</strong> per velocizzare le diagnosi e il rispetto degli SLA.</>,
        ],
        tags: [
          'Quiver Plus / MAX / IN / Virtual',
          'Brokeraggio Assicurativo & Multicálculo',
          'Mappatura Processi As-Is / To-Be',
          'Diagnostica SQL in Produzione',
          'Go-Live ERP & Formazione Utenti',
          'Governance ITSM / ITIL',
        ],
      },
{
        title: 'Sviluppatore di Sistemi Junior',
        period: 'Lug 2019 — Ott 2019',
        company: 'Minhas Audiências • Ponta Grossa, PR',
        accent: 'var(--accent-sin)',
        highlight: false,
        periodStyle: {},
        bullets: [
          <>Sviluppo full-stack di nuove funzionalità e risoluzione di anomalie in produzione su una piattaforma web SaaS legale utilizzando <strong>Node.js</strong> sul back-end e <strong>AngularJS</strong> sul front-end.</>,
          <>Modellazione dei documenti, ottimizzazione delle query e tutela dell’integrità dei dati nelle collezioni <strong>MongoDB</strong> (NoSQL).</>,
          <>Realizzazione, integrazione e manutenzione di <strong>API RESTful</strong>, gestendo rilasci e diagnostica end-to-end tra ambienti di staging e produzione.</>,
        ],
        tags: ['Node.js', 'AngularJS', 'MongoDB', 'API REST'],
      },
{
        title: 'Analista di Supporto Tecnico Junior',
        period: 'Set 2018 — Apr 2019',
        company: 'Medcloud • Ponta Grossa, PR',
        accent: 'var(--accent-tan)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-tan)',
          background: 'rgba(255, 0, 127, 0.1)',
          borderColor: 'rgba(255, 0, 127, 0.25)',
        },
        bullets: [
          <>Supporto all’<strong>implementazione di sistemi PACS</strong> e configurazione/diagnostica di <strong>flussi DICOM su reti locali (LAN)</strong>, inclusi parametri <em>AE Title</em>, porte/IP, test di comunicazione tra modalità diagnostiche e nodi PACS e riduzione degli errori di trasferimento immagini.</>,
          <>Supporto tecnico cloud SaaS e <strong>triage incidenti N1/N2</strong> per cliniche e ospedali in ambienti ad alta disponibilità.</>,
          <>Analisi di problemi di connettività, incongruenze anagrafiche e monitoraggio delle integrazioni web per prevenire interruzioni dei flussi operativi.</>,
          <>Conduzione di onboarding e formazione pratica per gli utenti dei sistemi per favorire un’adozione fluida e ridurre i ticket ricorrenti.</>,
        ],
        tags: ['Implementazione PACS', 'Flussi DICOM & Rete Locale', 'Cloud SaaS & Triage N1/N2', 'Formazione Utenti'],
      },
{
        title: 'Supporto IT Junior',
        period: 'Apr 2018 — Set 2018',
        company: 'Grupo Marista • Ponta Grossa, PR',
        accent: 'var(--accent-gold)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-gold)',
          background: 'rgba(255, 209, 102, 0.1)',
          borderColor: 'rgba(255, 209, 102, 0.26)',
        },
        bullets: [
          <>Manutenzione preventiva e correttiva su infrastruttura IT, reti locali e geografiche (<strong>LAN/WAN</strong>), server e apparati di rete per garantire la continuità operativa.</>,
          <>Amministrazione degli account utente, dei permessi di directory e delle policy di accesso in conformità agli standard istituzionali di sicurezza delle informazioni.</>,
          <>Supporto N1/N2 su hardware, postazioni di lavoro e software aziendali per i dipartimenti accademici e amministrativi, con standardizzazione delle macchine e tracciamento degli asset.</>,
          <>Supporto <strong>amministrativo, logistico e tecnico per eventi istituzionali e festività studentesche</strong>, curando l’allestimento dell’infrastruttura di rete, i sistemi audiovisivi e l’assistenza operativa in loco.</>,
        ],
        tags: ['Reti LAN / WAN', 'Gestione Accessi', 'Ciclo di Vita Asset IT', 'Operazioni & Eventi'],
      },
{
        title: 'Assistente Supporto IT (Tirocinante)',
        period: 'Feb 2016 — Dic 2017',
        company: 'Continental • Ponta Grossa, PR',
        accent: 'var(--accent-sin)',
        highlight: false,
        periodStyle: {},
        bullets: [
          <>Supporto tecnico N1/N2 di prima linea per le operazioni di stabilimento produttivo e uffici aziendali: desktop, notebook, terminali industriali di raccolta dati e deployment OS.</>,
          <>Assistenza nel monitoraggio della rete di fabbrica, cablaggio strutturato e connettività dei terminali secondo rigorose norme globali di governance IT, sicurezza e audit.</>,
          <>Ideazione e strutturazione di <strong>progetti sociali per la donazione di computer</strong>, gestendo ricondizionamento hardware, cancellazione sicura dei dati, configurazione OS e consegna a enti della comunità locale.</>,
        ],
        tags: ['Supporto Industriale & Aziendale', 'Reti & Cablaggio', 'Conformità & Audit Globale', 'Progetti Sociali & Inclusione'],
      },
{
        title: 'Assistente Supporto IT (Tirocinante)',
        period: 'Gen 2015 — Dic 2015',
        company: 'Prefeitura Municipal de Carambeí • Carambeí, PR',
        accent: 'var(--accent-cos)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-cos)',
          background: 'rgba(0, 255, 136, 0.1)',
          borderColor: 'rgba(0, 255, 136, 0.25)',
        },
        bullets: [
          <>Supporto ai sistemi integrati di gestione pubblica, infrastruttura di rete locale (router, switch e cablaggio strutturato), controllo permessi e routine quotidiane di backup per garantire continuità e integrità dei dati.</>,
          <>Assistenza N1/N2 su hardware, sistemi operativi e strumenti di produttività per il personale amministrativo di diversi uffici comunali.</>,
        ],
        tags: ['Sistemi Pubblici', 'Router & Switch', 'Routine Backup & Accessi'],
      }
    ],
    stackSection: {
      skillsTitle: 'Stack Tecnico & Competenze',
      skillsBadge: 'Competenze Chiave',
      skillGroups: [
        {
          label: 'Dati, Database & Business Intelligence',
          chips: ['SQL', 'PostgreSQL', 'NoSQL', 'MongoDB', 'Power BI', 'Excel Avanzato'],
        },
        {
          label: 'Business Process Management (BPM), Governance & ERP',
          chips: ['Modellazione Processi As-Is / To-Be', 'Ottimizzazione Processi', 'ITSM / ITIL', 'Gestione SLA / KPI', 'SAP MM'],
        },
        {
          label: 'Infrastruttura, Reti & Sviluppo Web',
          chips: [
            'Amministrazione Reti Windows & Linux',
            'Virtualizzazione Server',
            'Sicurezza di Rete',
            'Internet of Things (IoT)',
            'TCP/IP & Infrastruttura Cloud',
            'JavaScript',
            'Python',
            'Node.js',
            'Angular',
            'React',
            'API REST',
          ],
        },
      ],
      eduTitle: 'Formazione Accademica',
      eduBadge: 'Lauree & Titoli',
      degrees: [
        {
          degree: 'Laurea Tecnologica in Processi Gestionali',
          period: '2022 – Presente',
          status: 'In corso',
          ongoing: true,
          focusLabel: 'Focus Accademico:',
          focusText: 'Business Analytical Intelligence, Modellazione e Ottimizzazione dei Processi, Governance e Compliance.',
          highlightLabel: 'Punto di Forza:',
          highlightText: 'Applicazione pratica dell’analisi dei dati per il processo decisionale e il miglioramento delle prestazioni operative.',
        },
        {
          degree: 'Specializzazione Post-Laurea in Reti Informatiche',
          period: '2022 – 2024',
          status: 'Completato',
          ongoing: false,
          focusLabel: 'Focus Accademico:',
          focusText: 'Architettura delle Reti Aziendali, Sicurezza di Rete, Protocolli di Comunicazione e Gestione Infrastrutture IT.',
          highlightLabel: 'Punto di Forza:',
          highlightText: 'Diagnostica avanzata della connettività, mitigazione dei guasti di rete e continuità operativa in ambienti critici.',
        },
        {
          degree: 'Laurea Tecnologica in Analisi e Sviluppo di Sistemi',
          period: '2015 – 2017',
          status: 'Completato',
          ongoing: false,
          focusLabel: 'Focus Accademico:',
          focusText: 'Ingegneria del Software, Architettura dei Sistemi Web, Database (SQL) e Sicurezza delle Informazioni.',
          highlightLabel: 'Punto di Forza:',
          highlightText: 'Risoluzione di sistemi complessi, integrazione applicativa e logica di programmazione per ambienti cloud e web.',
        },
      ],
      addTitle: 'Formazione Aggiuntiva',
      addBadge: 'Certificazioni',
      additional: [
        {
          title: 'Studi di Lingua Inglese',
          meta: 'CCAA • Paraná, Brasile',
          status: 'In corso',
          ongoing: true,
        },
        {
          title: 'Eccellenza nel Servizio Clienti (7 Ore)',
          meta: '7h • 02/2021 • V2 Consulting',
          status: 'Certificato',
          ongoing: false,
        },
        {
          title: 'Agente di Sviluppo Socio-Ambientale (200 Ore)',
          meta: '200h • Istituto Federale di Educazione, Scienza e Tecnologia del Rio Grande do Sul (IFRS)',
          status: 'Certificato',
          ongoing: false,
        },
        {
          title: 'Gestione del Tempo e Produttività (20 Ore)',
          meta: '20h • Pontificia Università Cattolica del Paraná (PUCPR)',
          status: 'Certificato',
          ongoing: false,
        },
        {
          title: 'H5P: Creazione di Contenuti Interattivi (45 Ore)',
          meta: '45h • Università Federale del Paraná (UFPR)',
          status: 'Certificato',
          ongoing: false,
        },
        {
          title: 'Hackathon Vida (48 Ore)',
          meta: '48h • Università Statale di Ponta Grossa (UEPG)',
          status: 'Certificato',
          ongoing: false,
        },
      ],
    },
    microProjects: [

      {
        title: 'Ispettore Modelli GLB',
        badge: 'THREE.JS / GLTF',
        summary: 'Visualizzatore 3D nel browser per caricare, ruotare e illuminare modelli GLTF/GLB con Three.js e WebGL, ospitato su GitHub Pages.',
        stack: ['Three.js', 'WebGL / GLB', 'TypeScript', 'GitHub Pages'],
        url: 'https://github.com/binootto/glbviewer3d',
        cta: 'Vedi Repository',
        siteUrl: 'https://binootto.github.io/glbviewer3d/',
        siteCta: 'Apri Demo',
        variant: 'green',
      },
      {
        title: 'Portfolio Terminale Interattivo',
        badge: 'TERMINALE / CLI',
        summary: 'Terminale scuro in stile macOS realizzato con React, TypeScript, HTML5 e CSS3, con scorciatoie (frecce, Tab, Esc), navigazione e mini-interprete Python.',
        stack: ['React', 'TypeScript', 'HTML5 / CSS3', 'Mini-Python'],
        url: 'https://github.com/binootto/binootto.github.io',
        cta: 'Vedi Repository',
        siteUrl: 'https://binootto.github.io/',
        siteCta: 'Avvia App',
        variant: 'magenta',
      },
      {
        title: 'Rilievo 3D & Sentieri Ibitiraquire',
        badge: '3D / STL / WEB',
        summary: 'Visualizzatore 3D di mesh STL e tappe del Pico Paraná e della Serra do Ibitiraquire con React, TypeScript, Three.js e WebGL su GitHub Pages.',
        stack: ['React & TypeScript', 'Three.js / STL', 'Rilievo 3D', 'GitHub Pages'],
        url: 'https://binootto.github.io/ibitiraquire-3d-viewer/',
        cta: 'Apri Demo',
        siteUrl: 'https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl',
        siteCta: 'Scarica STL',
        variant: '',
      },
      {
        title: 'MacCleanOrganizer',
        badge: 'PYTHON / DESKTOP UI',
        summary: 'Organizzatore desktop scuro stile Terminale macOS in Python e CustomTkinter che scansiona la radice, ordina per estensione, evita sovrascritture e supporta undo.',
        stack: ['Python', 'CustomTkinter', 'File System', 'Undo Sicuro'],
        url: 'https://github.com/binootto/MacCleanOrganizer',
        cta: 'Vedi Repository',
        siteUrl: 'https://binootto.github.io/MacCleanOrganizer/',
        siteCta: 'Apri Sito',
        variant: 'green',
      },
      {
        title: 'Applicazione di Chat in Tempo Reale',
        badge: 'NODE.JS / WEBSOCKETS / FRONTEND',
        summary: 'Chat in tempo reale (commit dal 13 maggio al 1º giugno 2019; chat-app-master.zip, 20 voci, ~133 KB) con backend in src/index.js, src/utils/users.js e src/utils/messages.js e frontend statico in public/ (index.html, chat.html, css/styles.css, css/styles.min.css, img/chat.png, js/chat.js) per stanze, lista utenti, timestamp, posizione, stati form/pulsanti, auto-scroll e guida visiva index.html.',
        stack: ['Node.js / WebSockets', 'JavaScript (src & public)', 'HTML5 / CSS3', 'GitHub Pages'],
        url: 'https://github.com/Binotto/chat-app',
        cta: 'Vedi Repository',
        siteUrl: 'https://binootto.github.io/chat-app/',
        siteCta: 'Apri Sito',
        variant: '',
      },
      {
        title: 'Task Manager API',
        badge: 'NODE.JS / EXPRESS / REST API',
        summary: 'API e app backend per la gestione attività multiutente (primo commit il 27/04/2019; attività principale fino a maggio 2019; aggiornamenti README.md nel 2019 e 2021) che separa app.js e index.js con cartelle db, emails, middleware, models e routers, test, fixture e mock SendGrid; utile per basi CRUD e documentata in index.html e README.md.',
        stack: ['Node.js / Express', 'REST API & Test', 'db / models / routers', 'GitHub Pages'],
        url: 'https://github.com/Binotto/task-manager-api',
        cta: 'Vedi Repository',
        siteUrl: 'https://binootto.github.io/taskmngapi/',
        siteCta: 'Apri Sito',
        variant: 'green',
      },
      {
        title: 'Choices App',
        badge: 'REACT / WEBPACK / EXPRESS',
        summary: 'App legacy di studio per scelte/decisioni (16–31 maggio 2019; 128 commit) con componenti React (Header, Action, Options, Option, AddOption, Footer), react-modal, persistenza, SCSS/normalize.css, Babel/Webpack (mini-css-extract-plugin), server Node/Express, storico Heroku, prototipi ES6+/React e piano di modernizzazione.',
        stack: ['React & react-modal', 'SCSS & Webpack / Babel', 'Node.js / Express', 'GitHub Pages'],
        url: 'https://github.com/Binotto/choices-app',
        cta: 'Vedi Repository',
        siteUrl: 'https://binootto.github.io/choicesapp/',
        siteCta: 'Apri Sito',
        variant: '',
      },
      {
        title: 'Steam Deals Monitor Bot — Interactive HUD',
        badge: 'AUTOMAZIONE / STEAM DEALS / HUD',
        summary: 'Interfaccia HUD interattiva e pannello di monitoraggio per tracciare offerte, sconti e avvisi sui giochi Steam in stile telemetria.',
        stack: ['Steam Deals', 'Bot di Monitoraggio', 'HUD Interattivo', 'GitHub Pages'],
        url: 'https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD',
        cta: 'Vedi Repository',
        siteUrl: 'https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/',
        siteCta: 'Apri Sito',
        variant: 'magenta',
      },
    ],
    techDocTracks: [
      {
        id: 'infra',
        roleTitle: 'Analista Infrastruttura',
        roleBadge: 'INFRA / RETI / SICUREZZA',
        roleSummary:
          'Checklist di diagnostica rete e connettività, architettura e flusso operativo, e runbook di audit e hardening di base.',
        docs: [
          {
            title: 'Checklist di Diagnostica Rete e Connettività',
            badge: '04 // IT / RETI',
            summary:
              'Checklist pratica per verificare risoluzione DNS, routing, porte firewall, latenza/perdita pacchetti e connettività di rete.',
            deliverables: ['TCP/IP & DNS', 'Firewall & Porte', 'Latenza & Pacchetti', 'Checklist Rete'],
            url: 'https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade',
            cta: 'Apri Repository',
            variant: '',
          },
          {
            title: 'Architettura e Flusso Operativo',
            badge: '05 // IT / ARCHITETTURA',
            summary:
              'Panoramica strutturata della comunicazione tra componenti, flussi operativi, dipendenze e punti di contingenza.',
            deliverables: ['Flusso Operativo', 'Architettura', 'Dipendenze', 'Contingenza'],
            url: 'https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional',
            cta: 'Apri Repository',
            variant: '',
          },
          {
            title: 'Runbook di Audit e Hardening di Base',
            badge: '06 // IT / HARDENING',
            summary:
              'Guida di verifica per audit operativo, hardening degli accessi, esposizione servizi, backup e igiene di configurazione.',
            deliverables: ['Audit Operativo', 'Hardening Base', 'Backup & Igiene', 'Sicurezza'],
            url: 'https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico',
            cta: 'Apri Repository',
            variant: '',
          },
        ],
      },
      {
        id: 'support',
        roleTitle: 'Analista Supporto',
        roleBadge: 'SUSTAINMENT / N2-N3 / ITSM',
        roleSummary:
          'Documento di pre-analisi supporto, runbook di diagnostica e triage N2/N3, matrice di escalation/handover e base errori noti (KEDB).',
        docs: [
          {
            title: 'Documento di Pre-Analisi (Supporto)',
            badge: 'SUPPORTO / PRE-ANALISI',
            summary:
              'Documento di pre-analisi utilizzato nel reparto di supporto/sustainment per strutturare triage dei ticket, analisi causa radice, perimetro di impatto e passaggio operativo di risoluzione.',
            deliverables: ['Triage Ticket', 'Causa Radice (RCA)', 'Perimetro Impatto', 'Handover N2/N3'],
            url: 'https://github.com/binootto/DocPreAnalise',
            cta: 'Scarica Documento',
            variant: 'green',
          },
          {
            title: 'Runbook di Diagnostica e Triage N2 / N3',
            badge: '01 // SUPPORTO / N2-N3',
            summary:
              'Procedura di triage e indagine N2/N3 su isolamento sintomi, riproduzione, log/query e perimetro di impatto.',
            deliverables: ['Triage N2/N3', 'Causa Radice', 'Log & Diagnostica', 'Escalation'],
            url: 'https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3',
            cta: 'Apri Repository',
            variant: '',
          },
          {
            title: 'Matrice di Escalation e Handover',
            badge: '02 // SUPPORTO / HANDOVER',
            summary:
              'Modello standardizzato di escalation e passaggio consegne tra turni o livelli di supporto senza perdita di contesto.',
            deliverables: ['Matrice Escalation', 'Handover Turni', 'Evidenze', 'Prossimo Passo'],
            url: 'https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover',
            cta: 'Apri Repository',
            variant: '',
          },
          {
            title: 'Base Errori Noti (KEDB)',
            badge: '03 // SUPPORTO / KEDB',
            summary:
              'Scheda strutturata degli errori noti con sintomi, causa radice, workaround, risoluzione definitiva e prevenzione.',
            deliverables: ['Errori Noti (KEDB)', 'Workaround', 'Fix Definitivo', 'Prevenzione'],
            url: 'https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB',
            cta: 'Apri Repository',
            variant: '',
          },
        ],
      },
      {
        id: 'deployment',
        roleTitle: 'Analista Implementazione / Integrazioni',
        roleBadge: 'GO-LIVE / INTEGRAZIONI / UAT',
        roleSummary:
          'Piano di implementazione, cronoprogramma a fasi, checkpoint di integrazione ed esecuzione Go-Live.',
        docs: [
          {
            title: 'Piano di Implementazione, Cronoprogramma e Go-Live',
            badge: '07 // IMPLEMENTAZIONE / GO-LIVE',
            summary:
              'Guida strutturata con piano di implementazione, cronoprogramma a fasi, validazione integrazioni, criteri UAT e rilascio Go-Live.',
            deliverables: ['Piano Implementazione', 'Cronoprogramma', 'Integrazioni', 'Go-Live'],
            url: 'https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive',
            cta: 'Apri Repository',
            variant: 'magenta',
          },
        ],
      },
    ],
    packetTracerTag: "05 // Topologie di Rete (Cisco Packet Tracer)",
    packetTracerHeading: "Simulazioni Cisco Packet Tracer",
    packetTracerSubtitle: "Topologie di rete risolte in Cisco Packet Tracer durante la specializzazione in Reti di Calcolatori e Cloud Computing — suddivise tra Router, Switching e Routing (5 lab), Reti Wireless (7 lab) e IoT — Internet delle Cose (2 lab).",
    packetTracerFilterAll: "Tutte le Topologie",
    packetTracerFilterRouting: "Router, Switching e Routing",
    packetTracerFilterWireless: "Reti Wireless",
    packetTracerFilterIot: "IoT — Internet delle Cose",
    packetTracerCableIot: "Cavo IoT Custom (D0/D1/D2)",
    packetTracerCableWireless: "Collegamento Wireless 802.11",
    packetTracerInspectorTitle: "Dispositivo Selezionato",
    packetTracerInspectorHint: "Fai clic su un router, switch o host nello schema per ispezionare IP, VLAN e interfacce collegate.",
    packetTracerCableStraight: "Cavo Dritto (Straight-Through)",
    packetTracerCableCrossover: "Cavo Incrociato (Crossover)",
    packetTracerCableTrunk: "Collegamento Trunk 802.1Q",
    packetTracerTopologies: [
      {
            "id": "stp-challenge",
            "discipline": "routing",
            "code": "SFIDA-STP",
            "title": "Spanning Tree Protocol (STP) — Elezione Root Bridge S3",
            "badge": "Convergenza STP • Ridondanza L2",
            "summary": "Previene i loop di livello 2 in un anello con tre switch (S1, S2 e S3) in cui S2 era inizialmente il Root Bridge. Abbassando la priorità STP di S3 a 4096, S3 diventa Root Bridge ('This bridge is the root'), il link S1–S3 passa in Forwarding (FWD) e la porta di S1 verso S2 entra in blocco alternativo (Altn BLK / LED ambra).",
            "equipment": [
                  "3x Switch L2 2960",
                  "Priorità STP 4096",
                  "Root Bridge S3",
                  "Porta Bloccata S1 (Ambra)"
            ],
            "subnets": [
                  "VLAN 1 (IEEE 802.1D STP)"
            ],
            "zones": [
                  {
                        "label": "Anello STP Convergente • Root Bridge: S3 (Priorità 4096)",
                        "sublabel": "S1–S3 Forwarding (FWD) • S1–S2 Bloccato su S1 (Altn BLK)",
                        "x": 120,
                        "y": 35,
                        "w": 680,
                        "h": 455,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "BID 32769:00E0.F947.5563",
                        "kind": "switch-l2",
                        "x": 260,
                        "y": 125,
                        "vlan": "Non-Root Bridge"
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "BID 32769:0001.42AC.AA64",
                        "kind": "switch-l2",
                        "x": 660,
                        "y": 125,
                        "vlan": "Non-Root Bridge"
                  },
                  {
                        "id": "s3",
                        "label": "S3 (Root)",
                        "sublabel": "ROOT • BID 4096:000A.F3C0.8A77",
                        "kind": "switch-l2",
                        "x": 460,
                        "y": 365,
                        "vlan": "Root Bridge (Priority 4096)"
                  }
            ],
            "links": [
                  {
                        "id": "s1-s2",
                        "from": "s1",
                        "to": "s2",
                        "fromPort": "BLK",
                        "toPort": "FWD",
                        "cable": "blocked",
                        "subnet": "Altn BLK @ S1"
                  },
                  {
                        "id": "s1-s3",
                        "from": "s1",
                        "to": "s3",
                        "fromPort": "Root FWD",
                        "toPort": "Desg FWD",
                        "cable": "straight",
                        "subnet": "Forwarding (FWD)"
                  },
                  {
                        "id": "s2-s3",
                        "from": "s2",
                        "to": "s3",
                        "fromPort": "Root FWD",
                        "toPort": "Desg FWD",
                        "cable": "straight",
                        "subnet": "Forwarding (FWD)"
                  }
            ],
            "cliOutput": "S3> enable\nS3# configure terminal\nS3(config)# spanning-tree vlan 1 priority 4096\nS3(config)# end\nS3# show spanning-tree\nVLAN0001\n  Spanning tree enabled protocol ieee\n  Root ID    Priority    4097\n             Address     000a.f3c0.8a77\n             This bridge is the root\n  Bridge ID  Priority    4097  (priority 4096 sys-id-ext 1)\n             Address     000a.f3c0.8a77",
            "verificationNotes": [
                  "S3: This bridge is the root",
                  "Link S1–S3: Forwarding (FWD)",
                  "Link S1–S2: Bloccato su S1 (LED Ambra)"
            ]
      },
      {
            "id": "rot-lab-02",
            "discipline": "routing",
            "code": "ROT-LAB-02",
            "title": "Topologia Multi-Router OSPF Dinamico & Inter-VLAN L3",
            "badge": "Routing Dinamico OSPF",
            "summary": "Espande la rete con i router 1941 (R2 e R3) e sostituisce le rotte statiche con OSPF dinamico tra lo switch L3 3560-24PS e i router (172.16.0.0/16, 10.0.0.0/8 e 192.168.40.0/24). Garantisce lo scambio automatico delle rotte e la raggiungibilità end-to-end tra le VLAN 10, 20 e 30 e le sottoreti remote.",
            "equipment": [
                  "Switch L3 3560-24PS",
                  "3x Router 1941",
                  "9x PC Desktop",
                  "OSPF"
            ],
            "subnets": [
                  "192.168.10.0/24",
                  "192.168.20.0/24",
                  "192.168.30.0/24",
                  "172.16.0.0/16",
                  "10.0.0.0/8",
                  "192.168.40.0/24"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 • Porte F0/1–F0/8",
                        "sublabel": "SVI 192.168.10.1 • 192.168.10.0/24",
                        "x": 18,
                        "y": 235,
                        "w": 248,
                        "h": 250,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 • Porte F0/9–F0/16",
                        "sublabel": "SVI 192.168.20.1 • 192.168.20.0/24",
                        "x": 278,
                        "y": 275,
                        "w": 248,
                        "h": 225,
                        "accent": "cos"
                  },
                  {
                        "label": "VLAN 30 • Porte F0/17–F0/24",
                        "sublabel": "SVI 192.168.30.1 • 192.168.30.0/24",
                        "x": 538,
                        "y": 235,
                        "w": 248,
                        "h": 250,
                        "accent": "tan"
                  }
            ],
            "nodes": [
                  {
                        "id": "l3",
                        "label": "L3",
                        "ip": "172.16.0.1",
                        "sublabel": "3560-24PS • Porta Routed G0/1",
                        "kind": "switch-l3",
                        "x": 360,
                        "y": 75,
                        "vlan": "SVI 10 / 20 / 30"
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.2 / 10.0.0.1",
                        "sublabel": "1941 • OSPF Area 0",
                        "kind": "router",
                        "x": 610,
                        "y": 75
                  },
                  {
                        "id": "r2",
                        "label": "R2",
                        "ip": "10.0.0.2 / 192.168.40.1",
                        "sublabel": "1941 • OSPF Area 0",
                        "kind": "router",
                        "x": 835,
                        "y": 75
                  },
                  {
                        "id": "r3",
                        "label": "R3",
                        "ip": "192.168.40.2",
                        "sublabel": "1941 • OSPF Area 0",
                        "kind": "router",
                        "x": 845,
                        "y": 295
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.10.10",
                        "kind": "pc",
                        "x": 60,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.10.20",
                        "kind": "pc",
                        "x": 142,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.10.30",
                        "kind": "pc",
                        "x": 224,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.20.10",
                        "kind": "pc",
                        "x": 320,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc5",
                        "label": "PC5",
                        "ip": "192.168.20.20",
                        "kind": "pc",
                        "x": 402,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc6",
                        "label": "PC6",
                        "ip": "192.168.20.30",
                        "kind": "pc",
                        "x": 484,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc7",
                        "label": "PC7",
                        "ip": "192.168.30.10",
                        "kind": "pc",
                        "x": 580,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc8",
                        "label": "PC8",
                        "ip": "192.168.30.20",
                        "kind": "pc",
                        "x": 662,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc9",
                        "label": "PC9",
                        "ip": "192.168.30.30",
                        "kind": "pc",
                        "x": 744,
                        "y": 315,
                        "vlan": "VLAN 30"
                  }
            ],
            "links": [
                  {
                        "id": "l3-r1",
                        "from": "l3",
                        "to": "r1",
                        "fromPort": "G0/1",
                        "toPort": "G0/0",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "r1-r2",
                        "from": "r1",
                        "to": "r2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "crossover",
                        "subnet": "10.0.0.0/8"
                  },
                  {
                        "id": "r2-r3",
                        "from": "r2",
                        "to": "r3",
                        "fromPort": "G0/0",
                        "toPort": "G0/0",
                        "cable": "crossover",
                        "subnet": "192.168.40.0/24"
                  },
                  {
                        "id": "l3-pc1",
                        "from": "l3",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc2",
                        "from": "l3",
                        "to": "pc2",
                        "fromPort": "F0/2",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc3",
                        "from": "l3",
                        "to": "pc3",
                        "fromPort": "F0/3",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc4",
                        "from": "l3",
                        "to": "pc4",
                        "fromPort": "F0/9",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc5",
                        "from": "l3",
                        "to": "pc5",
                        "fromPort": "F0/10",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc6",
                        "from": "l3",
                        "to": "pc6",
                        "fromPort": "F0/11",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc7",
                        "from": "l3",
                        "to": "pc7",
                        "fromPort": "F0/17",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc8",
                        "from": "l3",
                        "to": "pc8",
                        "fromPort": "F0/18",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc9",
                        "from": "l3",
                        "to": "pc9",
                        "fromPort": "F0/19",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "rot-lab-01",
            "discipline": "routing",
            "code": "ROT-LAB-01",
            "title": "Switching Inter-VLAN & Uplink Routed Punto-Punto",
            "badge": "Switching L3 & Routing",
            "summary": "Centralizza il routing inter-VLAN (VLAN 10, 20 e 30) sullo switch multilayer 3560-24PS tramite SVI (192.168.10.1, 192.168.20.1 e 192.168.30.1) e collega la porta routed G0/1 (172.16.0.1) al router 1941 (172.16.0.2). Valida il routing locale e l'inoltro verso il gateway.",
            "equipment": [
                  "Switch L3 3560-24PS",
                  "Router 1941",
                  "9x PC Desktop",
                  "SVI Inter-VLAN"
            ],
            "subnets": [
                  "192.168.10.0/24",
                  "192.168.20.0/24",
                  "192.168.30.0/24",
                  "172.16.0.0/16"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 • Porte F0/1–F0/8",
                        "sublabel": "SVI 192.168.10.1 • 192.168.10.0/24",
                        "x": 25,
                        "y": 235,
                        "w": 275,
                        "h": 250,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 • Porte F0/9–F0/16",
                        "sublabel": "SVI 192.168.20.1 • 192.168.20.0/24",
                        "x": 322,
                        "y": 275,
                        "w": 275,
                        "h": 225,
                        "accent": "cos"
                  },
                  {
                        "label": "VLAN 30 • Porte F0/17–F0/24",
                        "sublabel": "SVI 192.168.30.1 • 192.168.30.0/24",
                        "x": 620,
                        "y": 235,
                        "w": 275,
                        "h": 250,
                        "accent": "tan"
                  }
            ],
            "nodes": [
                  {
                        "id": "l3",
                        "label": "L3",
                        "ip": "172.16.0.1",
                        "sublabel": "3560-24PS • Porta Routed G0/1",
                        "kind": "switch-l3",
                        "x": 455,
                        "y": 75,
                        "vlan": "SVI 10 / 20 / 30"
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.2",
                        "sublabel": "1941 • Router Gateway",
                        "kind": "router",
                        "x": 790,
                        "y": 75
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.10.10",
                        "kind": "pc",
                        "x": 72,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.10.20",
                        "kind": "pc",
                        "x": 162,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.10.30",
                        "kind": "pc",
                        "x": 252,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.20.10",
                        "kind": "pc",
                        "x": 370,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc5",
                        "label": "PC5",
                        "ip": "192.168.20.20",
                        "kind": "pc",
                        "x": 460,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc6",
                        "label": "PC6",
                        "ip": "192.168.20.30",
                        "kind": "pc",
                        "x": 550,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc7",
                        "label": "PC7",
                        "ip": "192.168.30.10",
                        "kind": "pc",
                        "x": 668,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc8",
                        "label": "PC8",
                        "ip": "192.168.30.20",
                        "kind": "pc",
                        "x": 758,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc9",
                        "label": "PC9",
                        "ip": "192.168.30.30",
                        "kind": "pc",
                        "x": 848,
                        "y": 315,
                        "vlan": "VLAN 30"
                  }
            ],
            "links": [
                  {
                        "id": "l3-r1",
                        "from": "l3",
                        "to": "r1",
                        "fromPort": "G0/1",
                        "toPort": "G0/0",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "l3-pc1",
                        "from": "l3",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc2",
                        "from": "l3",
                        "to": "pc2",
                        "fromPort": "F0/2",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc3",
                        "from": "l3",
                        "to": "pc3",
                        "fromPort": "F0/3",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc4",
                        "from": "l3",
                        "to": "pc4",
                        "fromPort": "F0/9",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc5",
                        "from": "l3",
                        "to": "pc5",
                        "fromPort": "F0/10",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc6",
                        "from": "l3",
                        "to": "pc6",
                        "fromPort": "F0/11",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc7",
                        "from": "l3",
                        "to": "pc7",
                        "fromPort": "F0/17",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc8",
                        "from": "l3",
                        "to": "pc8",
                        "fromPort": "F0/18",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc9",
                        "from": "l3",
                        "to": "pc9",
                        "fromPort": "F0/19",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "vlan-l2-lab",
            "discipline": "routing",
            "code": "VLAN-L2-LAB",
            "title": "Segmentazione VLAN Layer 2 & Trunk 802.1Q tra Switch",
            "badge": "VLAN L2 & Trunking",
            "summary": "Separa i domini di broadcast di livello 2 tra due switch 2960 (S1 e S2), assegnando PC1 e PC3 alla VLAN10 (192.168.0.x) e PC2 e PC4 alla VLAN20 (172.16.0.x). Il link trunk 802.1Q su G0/1 trasporta entrambe le VLAN mantenendo isolate le sottoreti.",
            "equipment": [
                  "2x Switch L2 2960",
                  "4x PC Desktop",
                  "Trunk 802.1Q G0/1"
            ],
            "subnets": [
                  "VLAN 10 (192.168.0.0/24)",
                  "VLAN 20 (172.16.0.0/16)"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 (VLAN10)",
                        "sublabel": "192.168.0.1 ↔ 192.168.0.2",
                        "x": 55,
                        "y": 24,
                        "w": 810,
                        "h": 175,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 (VLAN20)",
                        "sublabel": "172.16.0.1 ↔ 172.16.0.2",
                        "x": 55,
                        "y": 305,
                        "w": 810,
                        "h": 190,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 325,
                        "y": 250,
                        "vlan": "VLAN 10 & 20"
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 595,
                        "y": 250,
                        "vlan": "VLAN 10 & 20"
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.0.1",
                        "kind": "pc",
                        "x": 145,
                        "y": 92,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "172.16.0.1",
                        "kind": "pc",
                        "x": 145,
                        "y": 378,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.0.2",
                        "kind": "pc",
                        "x": 775,
                        "y": 92,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "172.16.0.2",
                        "kind": "pc",
                        "x": 775,
                        "y": 378,
                        "vlan": "VLAN 20"
                  }
            ],
            "links": [
                  {
                        "id": "s1-s2",
                        "from": "s1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "trunk",
                        "subnet": "Link Trunk 802.1Q (Incrociato)"
                  },
                  {
                        "id": "s1-pc1",
                        "from": "s1",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc2",
                        "from": "s1",
                        "to": "pc2",
                        "fromPort": "F0/23",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc3",
                        "from": "s2",
                        "to": "pc3",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc4",
                        "from": "s2",
                        "to": "pc4",
                        "fromPort": "F0/23",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "switching-lab",
            "discipline": "routing",
            "code": "LAB-SWITCHING",
            "title": "Inoltro Frame L2/L3 & Percorso PDU ARP/ICMP",
            "badge": "Topologia L2/L3 & ARP",
            "summary": "Traccia un ping da PC1 (192.168.1.1/24) a PC3 (192.168.2.1/24) in modalità simulazione attraverso i punti A, B e C tramite S1, R1 e S2. Evidenzia la risoluzione ARP MAC/IP, la commutazione L2 fino a R1 e la riscrittura degli indirizzi MAC di collegamento verso la seconda rete.",
            "equipment": [
                  "2x Switch L2",
                  "1x Router R1",
                  "4x PC Desktop",
                  "ARP / ICMP"
            ],
            "subnets": [
                  "192.168.1.0/24",
                  "192.168.2.0/24"
            ],
            "zones": [
                  {
                        "label": "Segmento LAN A • 192.168.1.0/24",
                        "sublabel": "Gateway 192.168.1.254/24",
                        "x": 30,
                        "y": 24,
                        "w": 345,
                        "h": 472,
                        "accent": "sin"
                  },
                  {
                        "label": "Segmento LAN B • 192.168.2.0/24",
                        "sublabel": "Gateway 192.168.2.254/24",
                        "x": 545,
                        "y": 24,
                        "w": 345,
                        "h": 472,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.1.1/24",
                        "kind": "pc",
                        "x": 120,
                        "y": 185
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.1.2/24",
                        "kind": "pc",
                        "x": 120,
                        "y": 385
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2",
                        "kind": "switch-l2",
                        "x": 290,
                        "y": 265
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "192.168.1.254 | .2.254",
                        "sublabel": "Gateway Inter-LAN",
                        "kind": "router",
                        "x": 460,
                        "y": 265
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2",
                        "kind": "switch-l2",
                        "x": 630,
                        "y": 265
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.2.1/24",
                        "kind": "pc",
                        "x": 800,
                        "y": 185
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.2.2/24",
                        "kind": "pc",
                        "x": 800,
                        "y": 385
                  },
                  {
                        "id": "pdu-a",
                        "label": "PDU [A]",
                        "sublabel": "Punto A (Origine)",
                        "kind": "packet",
                        "x": 120,
                        "y": 62
                  },
                  {
                        "id": "pdu-b",
                        "label": "PDU [B]",
                        "sublabel": "Punto B (Transito S1)",
                        "kind": "packet",
                        "x": 290,
                        "y": 118
                  },
                  {
                        "id": "pdu-c",
                        "label": "PDU [C]",
                        "sublabel": "Punto C (Transito S2)",
                        "kind": "packet",
                        "x": 630,
                        "y": 118
                  }
            ],
            "links": [
                  {
                        "id": "pc1-s1",
                        "from": "pc1",
                        "to": "s1",
                        "cable": "straight"
                  },
                  {
                        "id": "pc2-s1",
                        "from": "pc2",
                        "to": "s1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-r1",
                        "from": "s1",
                        "to": "r1",
                        "cable": "straight",
                        "subnet": "192.168.1.254/24"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "cable": "straight",
                        "subnet": "192.168.2.254/24"
                  },
                  {
                        "id": "s2-pc3",
                        "from": "s2",
                        "to": "pc3",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc4",
                        "from": "s2",
                        "to": "pc4",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "rsf-lab-07",
            "discipline": "wireless",
            "code": "RSF-LAB-07",
            "title": "Architettura Aziendale WLC 3504, Lightweight AP, RADIUS & ACL di Isolamento",
            "badge": "WLC • CAPWAP • RADIUS • ACL",
            "summary": "Architettura wireless aziendale completa: switch L3 3560-24PS PoE con trunk (F0/22–F0/24) che segmenta VLAN 005 (Dati 192.168.5.0/24) e VLAN 200 (Gestione 192.168.200.0/24), router 1941 (R1) con sottointerfacce G0/1.5 e G0/1.200, DHCP wireless, server RADIUS (172.16.0.2/24, chiave controladora1234), WLC 3504 che gestisce il LAP via CAPWAP e ACL che isola i client wireless dalla rete di controllo.",
            "equipment": [
                  "WLC 3504",
                  "LAP-PT (PoE)",
                  "Switch L3 3560-24PS",
                  "Router 1941",
                  "Server RADIUS",
                  "2x Laptop"
            ],
            "subnets": [
                  "VLAN 005: 192.168.5.0/24",
                  "VLAN 200: 192.168.200.0/24",
                  "AAA: 172.16.0.0/24"
            ],
            "zones": [
                  {
                        "label": "VLAN 200 • Management / Control Plane (192.168.200.0/24)",
                        "sublabel": "SVI 192.168.200.100 • ADMIN .200 • WLC .254",
                        "x": 270,
                        "y": 14,
                        "w": 630,
                        "h": 232,
                        "accent": "gold"
                  },
                  {
                        "label": "VLAN 005 • Wireless Data Plane (192.168.5.0/24)",
                        "sublabel": "Gateway R1 G0/1.5 (192.168.5.1) • R1 DHCP • Isolation ACL",
                        "x": 270,
                        "y": 256,
                        "w": 630,
                        "h": 252,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "radius",
                        "label": "RADIUS",
                        "ip": "172.16.0.2/24",
                        "sublabel": "AAA Server • Secret: controladora1234",
                        "kind": "server",
                        "x": 125,
                        "y": 65
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.1/24",
                        "sublabel": "G0/0 .0.1 | G0/1.5 .5.1 | G0/1.200 .200.1",
                        "kind": "router",
                        "x": 125,
                        "y": 255,
                        "vlan": "Sub G0/1.5 & G0/1.200"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "ip": "SVI 192.168.200.100/24",
                        "sublabel": "3560-24PS PoE • SVI .200.100 • Trunks F0/22-24",
                        "kind": "switch-l3",
                        "x": 535,
                        "y": 118,
                        "vlan": "VLAN 005 & 200"
                  },
                  {
                        "id": "admin",
                        "label": "ADMIN",
                        "ip": "192.168.200.200/24",
                        "sublabel": "Admin Workstation • VLAN 200 (F0/1)",
                        "kind": "pc",
                        "x": 360,
                        "y": 42,
                        "vlan": "VLAN 200"
                  },
                  {
                        "id": "wlc",
                        "label": "WLC",
                        "ip": "192.168.200.254/24",
                        "sublabel": "WLC 3504 • LAP DHCP Scope",
                        "kind": "wlc",
                        "x": 775,
                        "y": 118,
                        "vlan": "VLAN 200"
                  },
                  {
                        "id": "lap",
                        "label": "LAP",
                        "ip": "DHCP WLC (.200.x)",
                        "sublabel": "LAP-PT • PoE Powered (F0/24)",
                        "kind": "ap",
                        "x": 405,
                        "y": 315,
                        "vlan": "CAPWAP Tunnel"
                  },
                  {
                        "id": "client1",
                        "label": "CLIENT",
                        "ip": "DHCP R1 (192.168.5.x)",
                        "sublabel": "R1 DHCP (192.168.5.x) • WPA2-Enterprise",
                        "kind": "pc",
                        "x": 650,
                        "y": 285,
                        "vlan": "VLAN 005"
                  },
                  {
                        "id": "client2",
                        "label": "CLIENT2",
                        "ip": "DHCP R1 (192.168.5.x)",
                        "sublabel": "R1 DHCP (192.168.5.x) • WPA2-Enterprise",
                        "kind": "pc",
                        "x": 785,
                        "y": 365,
                        "vlan": "VLAN 005"
                  }
            ],
            "links": [
                  {
                        "id": "rad-r1",
                        "from": "radius",
                        "to": "r1",
                        "fromPort": "Fa0",
                        "toPort": "G0/0",
                        "cable": "crossover",
                        "subnet": "172.16.0.0/24"
                  },
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/1",
                        "toPort": "F0/22",
                        "cable": "trunk",
                        "subnet": "802.1Q (.5 & .200)"
                  },
                  {
                        "id": "s1-adm",
                        "from": "s1",
                        "to": "admin",
                        "fromPort": "F0/1",
                        "toPort": "Fa0",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-wlc",
                        "from": "s1",
                        "to": "wlc",
                        "fromPort": "F0/23",
                        "toPort": "Gi1",
                        "cable": "crossover",
                        "subnet": "Trunk 802.1Q"
                  },
                  {
                        "id": "s1-lap",
                        "from": "s1",
                        "to": "lap",
                        "fromPort": "F0/24",
                        "toPort": "Gi0",
                        "cable": "trunk",
                        "subnet": "PoE + Trunk"
                  },
                  {
                        "id": "lap-c1",
                        "from": "lap",
                        "to": "client1",
                        "cable": "wireless",
                        "subnet": "WPA2-Enterprise"
                  },
                  {
                        "id": "lap-c2",
                        "from": "lap",
                        "to": "client2",
                        "cable": "wireless",
                        "subnet": "802.1X / RADIUS"
                  }
            ],
            "cliOutput": "R1(config)# interface g0/1.5\nR1(config-subif)# encapsulation dot1Q 5\nR1(config-subif)# ip address 192.168.5.1 255.255.255.0\nR1(config-subif)# ip access-group BLOQUEIA_CONTROLE in\nR1(config)# interface g0/1.200\nR1(config-subif)# encapsulation dot1Q 200\nR1(config-subif)# ip address 192.168.200.1 255.255.255.0\nR1(config)# access-list 101 deny ip 192.168.5.0 0.0.0.255 192.168.200.0 0.0.0.255\nR1(config)# access-list 101 permit ip any any",
            "verificationNotes": [
                  "WLC 3504 (192.168.200.254) bound to LAP over CAPWAP",
                  "WPA2-Enterprise authentication backed by RADIUS (172.16.0.2)",
                  "Inbound ACL on G0/1.5 isolates CLIENT/CLIENT2 from VLAN 200 (ADMIN/WLC)"
            ]
      },
      {
            "id": "rsf-lab-radius",
            "discipline": "wireless",
            "code": "RSF-LAB-RADIUS",
            "title": "WLAN Aziendale con Autenticazione WPA2-Enterprise & Server RADIUS",
            "badge": "WPA2-Enterprise • 802.1X / AES",
            "summary": "Rete wireless con autenticazione centralizzata AAA: router wireless WR (10.1.1.1/24) solo su 2.4 GHz (bande 5 GHz disattivate), SSID 'UTFPR' con WPA2-Enterprise (AES), DHCP da 10.1.1.11 (100 host) e uplink GigabitEthernet tramite switch 2960 al server RADIUS (10.1.1.10/24, segreto 'classe') per SM1, SM2 e TB1.",
            "equipment": [
                  "Home Router (WR)",
                  "Switch 2960",
                  "Server RADIUS",
                  "2x Smartphone",
                  "1x Tablet"
            ],
            "subnets": [
                  "10.1.1.0/24 (DHCP .11–.110)",
                  "SSID: UTFPR (2.4 GHz • WPA2-Enterprise AES)"
            ],
            "zones": [
                  {
                        "label": "2.4 GHz WLAN • SSID: UTFPR • WPA2-Enterprise (AES)",
                        "sublabel": "802.1X Auth via RADIUS (Secret: classe) • DHCP 10.1.1.11+",
                        "x": 30,
                        "y": 28,
                        "w": 465,
                        "h": 465,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "sm1",
                        "label": "SM1",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 92,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "sm2",
                        "label": "SM2",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 240,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "tb1",
                        "label": "TB1",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 388,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "wr",
                        "label": "WR",
                        "ip": "10.1.1.1/24",
                        "sublabel": "Home Router • LAN 10.1.1.1/24 • Gi",
                        "kind": "wireless-router",
                        "x": 375,
                        "y": 240,
                        "vlan": "SSID: UTFPR (2.4 GHz)"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960 • GigabitEthernet Uplink",
                        "kind": "switch-l2",
                        "x": 595,
                        "y": 240
                  },
                  {
                        "id": "radius",
                        "label": "RADIUS",
                        "ip": "10.1.1.10/24",
                        "sublabel": "RADIUS • Secret: classe",
                        "kind": "server",
                        "x": 765,
                        "y": 240
                  }
            ],
            "links": [
                  {
                        "id": "sm1-wr",
                        "from": "sm1",
                        "to": "wr",
                        "cable": "wireless",
                        "subnet": "WPA2-Enterprise"
                  },
                  {
                        "id": "sm2-wr",
                        "from": "sm2",
                        "to": "wr",
                        "cable": "wireless",
                        "subnet": "802.1X AES"
                  },
                  {
                        "id": "tb1-wr",
                        "from": "tb1",
                        "to": "wr",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-s1",
                        "from": "wr",
                        "to": "s1",
                        "fromPort": "Gi",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "10.1.1.0/24"
                  },
                  {
                        "id": "s1-rad",
                        "from": "s1",
                        "to": "radius",
                        "fromPort": "G0/2",
                        "toPort": "Fa0",
                        "cable": "straight"
                  }
            ],
            "verificationNotes": [
                  "2.4 GHz radio active with SSID UTFPR; 5 GHz bands disabled",
                  "RADIUS (10.1.1.10) validating individual credentials for SM1, SM2, and TB1",
                  "GigabitEthernet uplink between WR and S1 + DHCP 10.1.1.11/24 verified"
            ]
      },
      {
            "id": "rsf-lab-05",
            "discipline": "wireless",
            "code": "RSF-LAB-05",
            "title": "Rete Ibrida Cablata/Wireless con Home Router, DHCP e Profili Wireless",
            "badge": "WPA2-Personal AES • Hybrid LAN/WLAN",
            "summary": "Integrazione cablata e wireless su 192.168.0.0/24: Home Router WR (192.168.0.1/24) con SSID 'UTFPR' a 2.4 GHz e WPA2-Personal (AES, password Classe2500), DHCP da 192.168.0.100, uplink GigabitEthernet con S1, PC1 amministrativo con IP fisso (192.168.0.5/24) e client PC2, L1, L2, CEL1 e TBL1 in DHCP.",
            "equipment": [
                  "Home Router (WR)",
                  "Switch 2960",
                  "2x Desktop PC",
                  "2x Laptop",
                  "Smartphone & Tablet"
            ],
            "subnets": [
                  "192.168.0.0/24 (DHCP .100–.149)",
                  "SSID: UTFPR (2.4 GHz • WPA2-PSK AES)"
            ],
            "zones": [
                  {
                        "label": "Wired Segment • Switch 2960 (Gigabit Uplink)",
                        "sublabel": "PC1 Static 192.168.0.5/24 • PC2 via DHCP",
                        "x": 25,
                        "y": 175,
                        "w": 415,
                        "h": 325,
                        "accent": "sin"
                  },
                  {
                        "label": "2.4 GHz WLAN • SSID: UTFPR • WPA2-Personal (AES)",
                        "sublabel": "Gateway 192.168.0.1/24 • DHCP 192.168.0.100 (50 hosts)",
                        "x": 460,
                        "y": 24,
                        "w": 435,
                        "h": 476,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "wr",
                        "label": "WR",
                        "ip": "192.168.0.1/24",
                        "sublabel": "Home Router • Gateway 192.168.0.1/24",
                        "kind": "wireless-router",
                        "x": 555,
                        "y": 92,
                        "vlan": "SSID: UTFPR (2.4 GHz)"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960 • GigabitEthernet Port",
                        "kind": "switch-l2",
                        "x": 335,
                        "y": 250
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.0.5/24",
                        "sublabel": "Admin PC • Static IP",
                        "kind": "pc",
                        "x": 125,
                        "y": 235
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wired DHCP Client",
                        "kind": "pc",
                        "x": 125,
                        "y": 385
                  },
                  {
                        "id": "cel1",
                        "label": "CEL1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "mobile",
                        "x": 785,
                        "y": 82
                  },
                  {
                        "id": "l1",
                        "label": "L1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "pc",
                        "x": 785,
                        "y": 185
                  },
                  {
                        "id": "l2",
                        "label": "L2",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "pc",
                        "x": 785,
                        "y": 290
                  },
                  {
                        "id": "tbl1",
                        "label": "TBL1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "mobile",
                        "x": 785,
                        "y": 395
                  }
            ],
            "links": [
                  {
                        "id": "wr-s1",
                        "from": "wr",
                        "to": "s1",
                        "fromPort": "Gi",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc1",
                        "from": "s1",
                        "to": "pc1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc2",
                        "from": "s1",
                        "to": "pc2",
                        "cable": "straight"
                  },
                  {
                        "id": "wr-cel1",
                        "from": "wr",
                        "to": "cel1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK AES"
                  },
                  {
                        "id": "wr-l1",
                        "from": "wr",
                        "to": "l1",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-l2",
                        "from": "wr",
                        "to": "l2",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-tbl1",
                        "from": "wr",
                        "to": "tbl1",
                        "cable": "wireless"
                  }
            ],
            "verificationNotes": [
                  "Administrative PC1 configured with static IP 192.168.0.5/24 on S1 (Gi)",
                  "L1 and L2 with saved wireless profiles; PC2, CEL1, and TBL1 via DHCP (.100+)",
                  "End-to-end reachability verified across wired and wireless clients"
            ]
      },
      {
            "id": "rsf-lab-04",
            "discipline": "wireless",
            "code": "RSF-LAB-04",
            "title": "Routing Inter-BSS (UTFPR & POSREDES) con Doppio Pool DHCP su Router",
            "badge": "Multi-BSS • DHCP Pools • Inter-BSS",
            "summary": "Topologia multi-BSS instradata: router 1941 (R1) con 10.0.0.1/8 (G0/0) e 172.16.0.1/16 (G0/1) e due pool DHCP. AP1 trasmette 'UTFPR' (WPA2-PSK: classersf) per PC1/PC2 (profilo BSS-1) e AP2 trasmette 'POSREDES' (WPA2-PSK: redes1414) per PC3/PC4 (profilo BSS-2), abilitando il routing inter-BSS.",
            "equipment": [
                  "Router 1941 (R1)",
                  "2x Switch 2960",
                  "2x AP-PT",
                  "4x Laptop (WPC300N)"
            ],
            "subnets": [
                  "BSS-1 (UTFPR): 10.0.0.0/8",
                  "BSS-2 (POSREDES): 172.16.0.0/16"
            ],
            "zones": [
                  {
                        "label": "BSS-1 • SSID: UTFPR (WPA2-PSK: classersf)",
                        "sublabel": "Subnet 10.0.0.0/8 • Gateway R1 G0/0 (10.0.0.1)",
                        "x": 30,
                        "y": 212,
                        "w": 415,
                        "h": 290,
                        "accent": "tan"
                  },
                  {
                        "label": "BSS-2 • SSID: POSREDES (WPA2-PSK: redes1414)",
                        "sublabel": "Subnet 172.16.0.0/16 • Gateway R1 G0/1 (172.16.0.1)",
                        "x": 475,
                        "y": 212,
                        "w": 415,
                        "h": 290,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "10.0.0.1 | 172.16.0.1",
                        "sublabel": "1941 • Dual DHCP Pools",
                        "kind": "router",
                        "x": 460,
                        "y": 52
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960",
                        "kind": "switch-l2",
                        "x": 237,
                        "y": 145
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch 2960",
                        "kind": "switch-l2",
                        "x": 682,
                        "y": 145
                  },
                  {
                        "id": "ap1",
                        "label": "AP1",
                        "sublabel": "AP-PT • SSID: UTFPR",
                        "kind": "ap",
                        "x": 237,
                        "y": 258,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "ap2",
                        "label": "AP2",
                        "sublabel": "AP-PT • SSID: POSREDES",
                        "kind": "ap",
                        "x": 682,
                        "y": 258,
                        "vlan": "SSID: POSREDES"
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "DHCP (10.0.0.x)",
                        "sublabel": "Profile: BSS-1 • DHCP 10.x",
                        "kind": "pc",
                        "x": 132,
                        "y": 385,
                        "vlan": "BSS-1"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "DHCP (10.0.0.x)",
                        "sublabel": "Profile: BSS-1 • DHCP 10.x",
                        "kind": "pc",
                        "x": 342,
                        "y": 385,
                        "vlan": "BSS-1"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "DHCP (172.16.0.x)",
                        "sublabel": "Profile: BSS-2 • DHCP 172.16.x",
                        "kind": "pc",
                        "x": 577,
                        "y": 385,
                        "vlan": "BSS-2"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "DHCP (172.16.0.x)",
                        "sublabel": "Profile: BSS-2 • DHCP 172.16.x",
                        "kind": "pc",
                        "x": 787,
                        "y": 385,
                        "vlan": "BSS-2"
                  }
            ],
            "links": [
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/0",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "10.0.0.0/8"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "s1-ap1",
                        "from": "s1",
                        "to": "ap1",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-ap2",
                        "from": "s2",
                        "to": "ap2",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "ap1-pc1",
                        "from": "ap1",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap1-pc2",
                        "from": "ap1",
                        "to": "pc2",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc3",
                        "from": "ap2",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap2-pc4",
                        "from": "ap2",
                        "to": "pc4",
                        "cable": "wireless"
                  }
            ],
            "cliOutput": "R1(config)# ip dhcp excluded-address 10.0.0.1\nR1(config)# ip dhcp pool BSS1_UTFPR\nR1(dhcp-config)# network 10.0.0.0 255.0.0.0\nR1(dhcp-config)# default-router 10.0.0.1\nR1(config)# ip dhcp excluded-address 172.16.0.1\nR1(config)# ip dhcp pool BSS2_POSREDES\nR1(dhcp-config)# network 172.16.0.0 255.255.0.0\nR1(dhcp-config)# default-router 172.16.0.1",
            "verificationNotes": [
                  "PC Wireless profiles saved as 'BSS-1' (PC1/PC2) and 'BSS-2' (PC3/PC4)",
                  "Dual DHCP pools active on R1 with gateway addresses excluded",
                  "Inter-BSS routing validated between 10.0.0.0/8 and 172.16.0.0/16"
            ]
      },
      {
            "id": "rsf-lab-03",
            "discipline": "wireless",
            "code": "RSF-LAB-03",
            "title": "Topologia Fisica Multi-AP & Sostituzione Moduli Wireless sui Laptop",
            "badge": "802.11 Physical Layer • Multi-AP",
            "summary": "Assemblaggio fisico e livello link 802.11 con due access point (AP1 e AP2) collegati agli switch 2960 (S1, S2) e al router 1941 (R1) sulle porte G0/0, G0/1 e G0/2, con sostituzione dei moduli cablati con schede wireless sui 4 laptop (PC1–PC4).",
            "equipment": [
                  "Router 1941 (R1)",
                  "2x Switch 2960",
                  "2x AP-PT",
                  "4x Laptop (Wi-Fi NIC)"
            ],
            "subnets": [
                  "802.11 Physical & Link Layer (Pre-Addressing)"
            ],
            "zones": [
                  {
                        "label": "Multi-AP Physical Infrastructure • Cabling & Wireless NICs",
                        "sublabel": "R1 (1941) ↔ S1/S2 (2960) ↔ AP1/AP2 (AP-PT) ↔ PC1–PC4 (Wi-Fi NIC)",
                        "x": 40,
                        "y": 22,
                        "w": 840,
                        "h": 480,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "r1",
                        "label": "R1",
                        "sublabel": "Router 1941 (Physical Baseline)",
                        "kind": "router",
                        "x": 460,
                        "y": 62
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 265,
                        "y": 162
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 655,
                        "y": 162
                  },
                  {
                        "id": "ap1",
                        "label": "AP1",
                        "sublabel": "AP-PT (Port 0)",
                        "kind": "ap",
                        "x": 265,
                        "y": 268
                  },
                  {
                        "id": "ap2",
                        "label": "AP2",
                        "sublabel": "AP-PT (Port 0)",
                        "kind": "ap",
                        "x": 655,
                        "y": 268
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 150,
                        "y": 390
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 356,
                        "y": 390
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 563,
                        "y": 390
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 770,
                        "y": 390
                  }
            ],
            "links": [
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/0",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-ap1",
                        "from": "s1",
                        "to": "ap1",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-ap2",
                        "from": "s2",
                        "to": "ap2",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "ap1-pc1",
                        "from": "ap1",
                        "to": "pc1",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap1-pc2",
                        "from": "ap1",
                        "to": "pc2",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc3",
                        "from": "ap2",
                        "to": "pc3",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc4",
                        "from": "ap2",
                        "to": "pc4",
                        "cable": "wireless"
                  }
            ],
            "verificationNotes": [
                  "Structured cabling verified on ports G0/0, G0/1, and G0/2 across R1, S1, and S2",
                  "Wired Ethernet NICs swapped for wireless modules in all 4 laptops",
                  "Active RF association with AP1/AP2 prepared as baseline for Lab 04"
            ]
      },
      {
            "id": "rsf-lab-02",
            "discipline": "wireless",
            "code": "RSF-LAB-02",
            "title": "Modalità Infrastruttura con Sicurezza WPA2-Personal, Profili & Gateway",
            "badge": "WPA2-PSK • Wireless Profiles • Gateway",
            "summary": "Evoluzione in modalità infrastruttura instradata: aggiunta di switch 2960 e router 1941 (gateway 192.168.1.254/24), diffusione SSID 'UTFPR' con WPA2-Personal (classersf) su AP-PT e profili salvati via PC Wireless su PC-1, PC-2 e PC-3.",
            "equipment": [
                  "Router 1941 (Gateway)",
                  "Switch 2960",
                  "AP-PT",
                  "3x Desktop PC (WPC300N)"
            ],
            "subnets": [
                  "192.168.1.0/24 (Gateway .254 • SSID: UTFPR)"
            ],
            "zones": [
                  {
                        "label": "Infrastructure BSS • SSID: UTFPR • WPA2-Personal (classersf)",
                        "sublabel": "Subnet 192.168.1.0/24 • Gateway 192.168.1.254",
                        "x": 65,
                        "y": 170,
                        "w": 790,
                        "h": 330,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "gw",
                        "label": "GATEWAY",
                        "ip": "192.168.1.254/24",
                        "sublabel": "Router 1941 • Gateway",
                        "kind": "router",
                        "x": 710,
                        "y": 68
                  },
                  {
                        "id": "sw",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 460,
                        "y": 68
                  },
                  {
                        "id": "ap",
                        "label": "AP-PT",
                        "sublabel": "AP-PT • SSID: UTFPR (WPA2-PSK)",
                        "kind": "ap",
                        "x": 460,
                        "y": 222,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc1",
                        "label": "PC-1",
                        "ip": "192.168.1.1/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 195,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc2",
                        "label": "PC-2",
                        "ip": "192.168.1.2/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 460,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc3",
                        "label": "PC-3",
                        "ip": "192.168.1.3/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 725,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  }
            ],
            "links": [
                  {
                        "id": "sw-gw",
                        "from": "sw",
                        "to": "gw",
                        "cable": "straight",
                        "subnet": "192.168.1.254/24"
                  },
                  {
                        "id": "sw-ap",
                        "from": "sw",
                        "to": "ap",
                        "cable": "straight"
                  },
                  {
                        "id": "ap-pc1",
                        "from": "ap",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap-pc2",
                        "from": "ap",
                        "to": "pc2",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap-pc3",
                        "from": "ap",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  }
            ],
            "verificationNotes": [
                  "AP configured with SSID 'UTFPR' and WPA2-Personal (classersf)",
                  "Persistent connection profiles saved via PC Wireless > Profiles on all 3 PCs",
                  "End-to-end connectivity verified from wireless hosts to gateway 192.168.1.254"
            ]
      },
      {
            "id": "rsf-lab-01",
            "discipline": "wireless",
            "code": "RSF-LAB-01",
            "title": "Cella Wireless di Base (BSS) con Moduli Wi-Fi & Indirizzamento Statico",
            "badge": "Basic BSS • Static Wireless0",
            "summary": "Prima cella wireless (BSS) in Packet Tracer con access point AP-PT e tre PC desktop (PC-1, PC-2, PC-3) dotati di schede wireless configurate con IPv4 statico (192.168.1.1–.3/24) e gateway 192.168.1.254.",
            "equipment": [
                  "AP-PT",
                  "3x Desktop PC",
                  "3x Wireless0 NIC"
            ],
            "subnets": [
                  "192.168.1.0/24 (Static .1–.3)"
            ],
            "zones": [
                  {
                        "label": "Basic Service Set (BSS) • Subnet 192.168.1.0/24",
                        "sublabel": "Intra-BSS Communication via AP-PT • Default Gateway: 192.168.1.254",
                        "x": 75,
                        "y": 35,
                        "w": 770,
                        "h": 455,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "ap",
                        "label": "PONTO DE ACESSO",
                        "sublabel": "AP-PT • Access Point",
                        "kind": "ap",
                        "x": 460,
                        "y": 125
                  },
                  {
                        "id": "pc1",
                        "label": "PC-1",
                        "ip": "192.168.1.1/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 195,
                        "y": 360
                  },
                  {
                        "id": "pc2",
                        "label": "PC-2",
                        "ip": "192.168.1.2/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 460,
                        "y": 360
                  },
                  {
                        "id": "pc3",
                        "label": "PC-3",
                        "ip": "192.168.1.3/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 725,
                        "y": 360
                  }
            ],
            "links": [
                  {
                        "id": "ap-pc1",
                        "from": "ap",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  },
                  {
                        "id": "ap-pc2",
                        "from": "ap",
                        "to": "pc2",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  },
                  {
                        "id": "ap-pc3",
                        "from": "ap",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  }
            ],
            "verificationNotes": [
                  "Wireless NIC installed across all 3 desktop workstations",
                  "IPv4, 255.255.255.0 mask, and 192.168.1.254 gateway persisted on Wireless0",
                  "ICMP ping reachability validated among PC-1, PC-2, and PC-3"
            ]
      },
      {
            "id": "iot-lab-04-mqtt",
            "discipline": "iot",
            "code": "IOT-LAB-04",
            "title": "Architettura IoT con Microcontrollore MCU-PT, Broker MQTT & Controllo Termico",
            "badge": "MQTT TCP/1883 • Pub/Sub IoT",
            "summary": "Architettura IoT Publish/Subscribe realizzata in Cisco Packet Tracer (Lab 04 UTFPR): router wireless WRT300N con SSID 'RedeUTFPR' e DHCP, Server-PT (192.168.0.10/24) con MQTT Broker (TCP 1883), microcontrollore MCU-PT con client MQTT Python che legge il sensore di temperatura IoT0 su D0 ogni ≤ 5000 ms tramite Valor_em_Celsius = float((Valor_Lido / 1024.0) * 200.0 - 100.0), Smartphone0 (192.168.0.105/24) sottoscritto via MQTT Client, più anello locale isolato (Termostato IoT3 a 21°C che pilota Climatizzatore IoT1 su D2 e Riscaldatore IoT2 su D1 con cavi IoT senza connessione Wi-Fi).",
            "equipment": [
                  "WRT300N Wireless Router",
                  "Server-PT (MQTT Broker)",
                  "MCU-PT (Client Python)",
                  "Sensore Temperatura (IoT0)",
                  "Termostato (IoT3) + AC (IoT1) + Riscaldatore (IoT2)",
                  "Smartphone-PT (MQTT Client)"
            ],
            "subnets": [
                  "192.168.0.0/24 (DHCP + Statico .10)",
                  "SSID: RedeUTFPR • MQTT TCP/1883"
            ],
            "zones": [
                  {
                        "label": "Anello Locale di Controllo IoT (Isolato dal Wi-Fi)",
                        "sublabel": "Cavi IoT • Termostato IoT3 (21°C) → AC (D2) e Riscaldatore (D1)",
                        "x": 60,
                        "y": 14,
                        "w": 800,
                        "h": 154,
                        "accent": "gold"
                  },
                  {
                        "label": "WLAN SSID: RedeUTFPR • Architettura MQTT Pub/Sub (TCP 1883)",
                        "sublabel": "Publisher: MCU0 (Python ≤ 5000 ms) → Broker: Server0 (.10) → Subscriber: Smartphone0 (.105)",
                        "x": 25,
                        "y": 182,
                        "w": 870,
                        "h": 326,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "ac",
                        "label": "Air Conditioner (IoT1)",
                        "sublabel": "Raffrescamento (D0 ↔ D2)",
                        "kind": "ac",
                        "x": 175,
                        "y": 58
                  },
                  {
                        "id": "thermostat",
                        "label": "Thermostat (IoT3)",
                        "sublabel": "Set Point: 21°C • Controllo D1/D2",
                        "kind": "thermostat",
                        "x": 460,
                        "y": 58
                  },
                  {
                        "id": "furnace",
                        "label": "Furnace (IoT2)",
                        "sublabel": "Riscaldamento (D0 ↔ D1)",
                        "kind": "furnace",
                        "x": 745,
                        "y": 58
                  },
                  {
                        "id": "server",
                        "label": "Server0 (MQTT Broker)",
                        "ip": "192.168.0.10/24",
                        "sublabel": "MQTT Broker (1.3) • TCP 1883 • GW .1",
                        "kind": "server",
                        "x": 460,
                        "y": 225,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "sensor",
                        "label": "Temperature Sensor (IoT0)",
                        "sublabel": "Temp. Analogica → D0 (≤ 5000 ms)",
                        "kind": "sensor",
                        "x": 125,
                        "y": 345
                  },
                  {
                        "id": "mcu",
                        "label": "MCU0 (MCU-PT)",
                        "ip": "DHCP (192.168.0.x)",
                        "sublabel": "Modulo Wi-Fi • Client MQTT Python",
                        "kind": "mcu",
                        "x": 310,
                        "y": 345,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "wrt",
                        "label": "Wireless Router0",
                        "ip": "192.168.0.1/24",
                        "sublabel": "WRT300N • SSID: RedeUTFPR • DHCP",
                        "kind": "wireless-router",
                        "x": 535,
                        "y": 395,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "smartphone",
                        "label": "Smartphone0",
                        "ip": "192.168.0.105/24",
                        "sublabel": "App MQTT Client • Subscriber",
                        "kind": "mobile",
                        "x": 785,
                        "y": 345,
                        "vlan": "SSID: RedeUTFPR"
                  }
            ],
            "links": [
                  {
                        "id": "ac-therm",
                        "from": "ac",
                        "to": "thermostat",
                        "fromPort": "D0",
                        "toPort": "D2",
                        "cable": "iot",
                        "subnet": "Cavo IoT (D0 ↔ D2)"
                  },
                  {
                        "id": "therm-furn",
                        "from": "thermostat",
                        "to": "furnace",
                        "fromPort": "D1",
                        "toPort": "D0",
                        "cable": "iot",
                        "subnet": "Cavo IoT (D0 ↔ D1)"
                  },
                  {
                        "id": "sens-mcu",
                        "from": "sensor",
                        "to": "mcu",
                        "fromPort": "D0",
                        "toPort": "D0",
                        "cable": "iot",
                        "subnet": "Cavo IoT (D0 ↔ D0)"
                  },
                  {
                        "id": "mcu-wrt",
                        "from": "mcu",
                        "to": "wrt",
                        "cable": "wireless",
                        "subnet": "MQTT Publish (TCP 1883)"
                  },
                  {
                        "id": "srv-wrt",
                        "from": "server",
                        "to": "wrt",
                        "cable": "wireless",
                        "subnet": "Broker :1883"
                  },
                  {
                        "id": "wrt-sm",
                        "from": "wrt",
                        "to": "smartphone",
                        "cable": "wireless",
                        "subnet": "MQTT Subscribe (TCP 1883)"
                  }
            ],
            "cliOutput": "# MCU0 (MCU-PT) — Global Script Project: MQTT Client (Python)\nfrom gpio import *\nfrom time import *\nimport mqtt\n\nBROKER_IP = '192.168.0.10'\nTOPIC = 'utfpr/iot/temperatura'\n\ndef main():\n    pinMode(0, IN)\n    mqtt.connect(BROKER_IP, 1883)\n    while True:\n        valor_lido = analogRead(0)\n        valor_em_celsius = float((valor_lido / 1024.0) * 200.0 - 100.0)\n        mqtt.publish(TOPIC, '{:.2f} C'.format(valor_em_celsius))\n        delay(2000)  # <= 5000 ms conforme requisito do Lab 04",
            "verificationNotes": [
                  "SSID 'RedeUTFPR' configurato su WRT300N, Server0 (192.168.0.10), MCU0 e Smartphone0 (192.168.0.105)",
                  "Script Python su MCU0 con conversione ((Valor_Lido / 1024.0) * 200.0 - 100.0) ogni ≤ 5000 ms",
                  "Sensori e attuatori (IoT0–IoT3) collegati solo via cavi IoT e isolati dalla rete Wi-Fi"
            ]
      },
      {
            "id": "iot-lab-01-gateway",
            "discipline": "iot",
            "code": "IOT-LAB-01",
            "title": "Topologia Smart Home IoT con DLC100 Home Gateway e IoT Monitor",
            "badge": "Home Gateway • IoT Monitor",
            "summary": "Laboratorio IoT wireless realizzato in Cisco Packet Tracer (Post-laurea UTFPR • Lab 01): DLC100 Home Gateway (10.1.1.1/24, SSID 'HomeGateway') come access point e IoT Server centrale, collegato a Garage Door (IoT8 — 10.1.1.10/24), Thermostat (IoT9 — 10.1.1.11/24, Auto Cool 20,0°C / Auto Heat 19,0°C), Motion Detector (IoT10 — 10.1.1.12/24) e un Laptop in DHCP con client IoT Monitor (10.1.1.1, admin/admin).",
            "equipment": [
                  "DLC100 Home Gateway",
                  "Garage Door (IoT8)",
                  "Thermostat (IoT9)",
                  "Motion Detector (IoT10)",
                  "Laptop (DHCP • IoT Monitor)"
            ],
            "subnets": [
                  "10.1.1.0/24 (Gateway .1 • IoT .10–.12)",
                  "SSID: HomeGateway • IoT Server"
            ],
            "zones": [
                  {
                        "label": "WLAN SSID: HomeGateway • Dominio Smart Home IoT (10.1.1.0/24)",
                        "sublabel": "IoT Server: Home Gateway (10.1.1.1) • Sensori e Attuatori + Laptop IoT Monitor",
                        "x": 55,
                        "y": 24,
                        "w": 810,
                        "h": 476,
                        "accent": "gold"
                  }
            ],
            "nodes": [
                  {
                        "id": "hgw",
                        "label": "DLC100 Home Gateway",
                        "ip": "10.1.1.1/24",
                        "sublabel": "SSID: HomeGateway • IoT Server + DHCP",
                        "kind": "wireless-router",
                        "x": 200,
                        "y": 145,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "laptop",
                        "label": "Laptop",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "Desktop → IoT Monitor (admin / admin)",
                        "kind": "pc",
                        "x": 200,
                        "y": 355,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "garage",
                        "label": "Garage Door (IoT8)",
                        "ip": "10.1.1.10/24",
                        "sublabel": "Attuatore • Wireless0 Statico • GW .1",
                        "kind": "garage-door",
                        "x": 725,
                        "y": 90,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "thermostat",
                        "label": "Thermostat (IoT9)",
                        "ip": "10.1.1.11/24",
                        "sublabel": "Cool 20.0°C / Heat 19.0°C • GW .1",
                        "kind": "thermostat",
                        "x": 725,
                        "y": 235,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "motion",
                        "label": "Motion Detector (IoT10)",
                        "ip": "10.1.1.12/24",
                        "sublabel": "Sensore • Wireless0 Statico • GW .1",
                        "kind": "motion-detector",
                        "x": 725,
                        "y": 380,
                        "vlan": "SSID: HomeGateway"
                  }
            ],
            "links": [
                  {
                        "id": "hgw-laptop",
                        "from": "hgw",
                        "to": "laptop",
                        "cable": "wireless",
                        "subnet": "802.11 • HTTP :80"
                  },
                  {
                        "id": "hgw-garage",
                        "from": "hgw",
                        "to": "garage",
                        "cable": "wireless",
                        "subnet": "Registrazione IoT (.10)"
                  },
                  {
                        "id": "hgw-therm",
                        "from": "hgw",
                        "to": "thermostat",
                        "cable": "wireless",
                        "subnet": "Registrazione IoT (.11)"
                  },
                  {
                        "id": "hgw-motion",
                        "from": "hgw",
                        "to": "motion",
                        "cable": "wireless",
                        "subnet": "Registrazione IoT (.12)"
                  }
            ],
            "cliOutput": "# Configurazione Dispositivi IoT e Gateway (UTFPR IoT Lab 01)\nDLC100 Home Gateway:\n  IPv4 LAN: 10.1.1.1 / 255.255.255.0 | SSID: HomeGateway\n\nGarage Door (IoT8) -> Config > Wireless0 & Settings:\n  IPv4: 10.1.1.10 | Subnet Mask: 255.255.255.0 | Gateway: 10.1.1.1 | IoT Server: Home Gateway\n\nThermostat (IoT9) -> Config > Wireless0 & Settings:\n  IPv4: 10.1.1.11 | Subnet Mask: 255.255.255.0 | Gateway: 10.1.1.1 | Auto Cool: 20.0 °C | Auto Heat: 19.0 °C\n\nMotion Detector (IoT10) -> Config > Wireless0 & Settings:\n  IPv4: 10.1.1.12 | Subnet Mask: 255.255.255.0 | Gateway: 10.1.1.1 | IoT Server: Home Gateway\n\nLaptop -> Desktop > IoT Monitor:\n  Indirizzo: 10.1.1.1 | Credenziali: admin / admin -> Tutti e 3 i dispositivi IoT attivi",
            "verificationNotes": [
                  "Parametri configurati nell'ordine richiesto (IPv4, Subnet Mask, Default Gateway e IoT Server = Home Gateway)",
                  "Il Laptop ottiene IP via DHCP dal DLC100 Home Gateway e accede a IoT Monitor (10.1.1.1, admin/admin)",
                  "Tutti e tre i trasduttori (Garage Door IoT8, Thermostat IoT9, Motion Detector IoT10) risultano registrati e operativi"
            ]
      }
],
    cliPacketTracer: "<span class=\"c-sin\">[packettracer]</span> 13 topologie Cisco Packet Tracer caricate: <span class=\"c-cos\">5</span> in Routing/Switching, <span class=\"c-cos\">7</span> in Reti Wireless (WLC, RADIUS 802.1X, WPA2-PSK) e <span class=\"c-cos\">1</span> in IoT — Internet delle Cose (MCU-PT, Broker MQTT TCP/1883). Esegui <span class=\"c-gold\">goto packettracer</span>.",
    playgroundItems: [
      {
        title: 'Assistente Magico 3D',
        badge: 'WEBGL / THREE.JS',
        desc: 'Assistente mago 3D interattivo con bloom, GSAP, fisica, audio procedurale e terminale integrato.',
        url: 'https://binootto.github.io/bruxoarcano/',
        cta: 'Apri Gioco',
        variant: '',
      },
      {
        title: 'Ibitiraquire 3D Viewer',
        badge: 'TERRENO 3D / STL',
        desc: 'Visualizzatore topografico 3D interattivo e simulatore di sentieri e campeggi della Serra do Ibitiraquire.',
        url: 'https://binootto.github.io/ibitiraquire-3d-viewer/',
        cta: 'Apri Viewer',
        variant: 'green',
      },
      {
        title: 'Guardiana delle Araucarie',
        badge: 'THREE.JS / GIOCO',
        desc: 'Gioco 3D low-poly di riforestazione in cui guidi una ghiandaia azzurra (Gralha-Azul) per piantare e annaffiare araucarie.',
        url: 'https://binootto.github.io/gralhaazul/',
        cta: 'Apri Gioco',
        variant: 'magenta',
      },
      {
        title: 'Radar di Frequenza',
        badge: 'CANVAS / AUDIO',
        desc: 'Mini-gioco interattivo in HTML5 Canvas e Web Audio API creato come esperimento creativo su misura.',
        url: 'https://binootto.github.io/thauane/',
        cta: 'Apri Gioco',
        variant: '',
      },
      {
        title: 'Masmorra',
        badge: 'PUZZLE / GIOCO',
        desc: 'Gioco rompicapo e di logica in un dungeon sviluppato per il browser.',
        url: 'https://binootto.github.io/masmorra/',
        cta: 'Apri Gioco',
        variant: 'green',
      },
      {
        title: 'Pico Paraná',
        badge: 'SPEDIZIONE / CANVAS',
        desc: 'Gioco di spedizione ed escursione fino alla vetta più alta del Brasile meridionale.',
        url: 'https://binootto.github.io/picoparana/',
        cta: 'Apri Gioco',
        variant: 'magenta',
      },
      {
        title: 'Malenia ASCII',
        badge: 'ARTE ASCII / WEB',
        desc: 'Arte in ASCII di Malenia, Lama di Miquella, da Elden Ring.',
        url: 'https://binootto.github.io/MaleniaASCII/',
        cta: 'Apri Esperimento',
        variant: '',
      },
    ],
    contactCards: {
      phoneTitle: 'Telefono & WhatsApp',
      phoneSub: <>Contatto mobile diretto per colloqui, confronti tecnici e opportunità di progetto: <strong>+55 (42) 99909-5468</strong>.</>,
      whatsappCta: 'Scrivi su WhatsApp Web',
      copyPhoneCta: 'Copia Numero',
      linkedinTitle: 'Profilo LinkedIn',
      linkedinSub: 'Collegati su LinkedIn per visualizzare referenze, tappe di carriera e aggiornamenti professionali.',
      linkedinCta: 'Apri LinkedIn',
      githubTitle: 'GitHub & Codice',
      githubSub: 'Esplora repository, esperimenti web, script di automazione e prototipi di interfacce interattive.',
      githubCta: 'Apri GitHub',
      photoTitle: 'Fotografo Professionista',
      photoSub: <>Storytelling visivo e produzione multimediale tra fotografia tradizionale, riprese d’azione con <strong>GoPro</strong> e cinematografia aerea certificata con <strong>DJI Air 3</strong> — color grading, inquadratura e post-produzione.</>,
      photoCta: 'Instagram @shotsbybinotto',
      ytTitle: 'Canale Gaming YouTube',
      ytSub: <>Sessioni di gioco, walkthrough e momenti salienti dei titoli a cui gioco — registrati, montati e condivisi su <strong>@binottera</strong>.</>,
      ytCta: 'YouTube @binottera',
      vcfTitle: 'Biglietto da Visita Digitale',
      vcfSub: <>Scarica un file <strong>.vcf (vCard)</strong> pronto da importare con telefono, località, LinkedIn e riepilogo del profilo.</>,
      vcfCta: 'Scarica vCard (.vcf)',
    },
    cliWelcome: `Benvenuto! Digita <span class="c-cos">help</span> e premi <span class="c-gold">Invio</span> per esplorare il CV interattivo di <span class="c-sin">Luiz Matheus Binotto</span>.<br><span class="c-muted">Suggerimenti: <span class="c-gold">Tab</span> per completare • <span class="c-gold">↑/↓</span> per la cronologia • <span class="c-gold">ESC</span> per chiudere.</span>`,
    cliHelp: `
      <div><span class="c-gold">Comandi Principali:</span></div>
      <div>• <span class="c-cos">help</span>             — Elenca i comandi disponibili</div>
      <div>• <span class="c-cos">whoami</span>           — Riepilogo esecutivo &amp; panoramica del profilo</div>
      <div>• <span class="c-cos">experience</span>       — Percorso professionale ( Dimensa/TOTVS, ecc.)</div>
      <div>• <span class="c-cos">stack</span>            — Stack tecnico, database, BPM, reti &amp; sviluppo</div>
      <div>• <span class="c-cos">education</span>        — Titoli accademici &amp; certificazioni</div>
      <div>• <span class="c-cos">architectures</span>    — Architectures | Infrastructures | Automations</div>
      <div>• <span class="c-cos">utilitytools</span>     — Strumenti di Utilità (GLB Asset Inspector, CLI Portfolio, Ibitiraquire 3D, MacCleanOrganizer, Chat App, Task Manager API, Choices App, Steam Deals HUD)</div>
      <div>• <span class="c-cos">woodworking3d</span>    — Falegnameria 3D: Postazione di Lavoro Industriale (Standing Desk 3D)</div>
      <div>• <span class="c-cos">docs</span>             — Documenti tecnici per area (Infrastruttura, Supporto, Implementazione/Integrazioni)</div>
      <div>• <span class="c-cos">gamedev</span>          — Game Dev: giochi browser &amp; laboratori 3D (Masmorra, Pico Paraná, ecc.)</div>
      <div>• <span class="c-cos">topography</span>       — Topografia 3D: mesh STL Serra do Ibitiraquire</div>
      <div>• <span class="c-cos">contact</span>          — WhatsApp, LinkedIn, GitHub, Instagram &amp; vCard</div>
      <div>• <span class="c-cos">goto &lt;sezione&gt;</span>   — Chiudi terminale &amp; vai a <span class="c-sin">home</span>, <span class="c-sin">experience</span>, <span class="c-sin">stack</span>, <span class="c-sin">architectures</span>, <span class="c-sin">utilitytools</span>, <span class="c-sin">woodworking3d</span>, <span class="c-sin">docs</span>, <span class="c-sin">gamedev</span>, <span class="c-sin">topography</span> o <span class="c-sin">contact</span></div>
      <div>• <span class="c-cos">clear</span>            — Pulisci lo schermo del terminale</div>
      <div>• <span class="c-cos">exit</span>             — Chiudi la finestra del terminale</div>
      <div style="margin-top:6px;"><span class="c-muted">💡 Psst... i più curiosi troveranno anche alcuni comandi nascosti (prova <span class="c-tan">coffee</span>, <span class="c-tan">matrix</span>, <span class="c-tan">python</span> o <span class="c-tan">sudo hire-me</span>).</span></div>
    `,
    cliWhoami: `
      <div><span class="c-sin">Luiz Matheus Binotto</span> <span class="c-muted">| Analista Applicativo I &amp; Analista Sistemi/Processi</span></div>
      <div>Località: <span class="c-gold">Ponta Grossa, PR, Brasile</span> • Doppia Cittadinanza (<span class="c-cos">Tedesca / Europea &amp; Brasiliana</span>)</div>
      <div style="margin-top:4px;">Specialista in ecosistemi cloud SaaS sanitari (EHR, RIS, PACS, TISS/TUSS), piattaforme B2B finanziarie e assicurative (Quiver / Dimensa TOTVS), ottimizzazione dei processi As-Is/To-Be, diagnostica SQL complessa, governance ITSM/ITIL e sviluppo web full-stack. Attivo anche come pilota certificato di droni (DJI Air 3) &amp; fotografo (<span class="c-tan">@shotsbybinotto</span>).</div>
    `,
    cliExperience: `
      <div class="cli-item-block"><span class="c-cos">[Ago 2020 — Mag 2026]</span> <strong>Analista di Supporto II</strong> @ <span class="c-cos">Dimensa / TOTVS</span><br><span class="c-muted">Piattaforme B2B critiche di brokeraggio assicurativo (Quiver Plus, MAX, IN, Virtual), Multicálculo, diagnostica SQL, Go-Live ERP &amp; governance ITSM/ITIL.</span></div>
      <div class="cli-item-block"><span class="c-sin">[Lug 2019 — Ott 2019]</span> <strong>Sviluppatore di Sistemi Junior</strong> @ <span class="c-cos">Minhas Audiências</span><br><span class="c-muted">Sviluppo SaaS legale full-stack con Node.js, AngularJS, MongoDB e API RESTful.</span></div>
      <div class="cli-item-block"><span class="c-tan">[Set 2018 — Apr 2019]</span> <strong>Analista di Supporto Tecnico Junior</strong> @ <span class="c-cos">Medcloud</span><br><span class="c-muted">Supporto implementazione PACS, flussi DICOM su rete locale (LAN), triage cloud SaaS N1/N2 e formazione utenti.</span></div>
      <div class="cli-item-block"><span class="c-gold">[Apr 2018 — Set 2018]</span> <strong>Supporto IT Junior</strong> @ <span class="c-cos">Grupo Marista</span><br><span class="c-muted">Infrastruttura LAN/WAN, policy di accesso e supporto postazioni aziendali.</span></div>
      <div class="cli-item-block"><span class="c-sin">[Feb 2016 — Dic 2017]</span> <strong>Assistente Supporto IT (Tirocinante)</strong> @ <span class="c-cos">Continental</span><br><span class="c-muted">Supporto IT industriale e aziendale, terminali raccolta dati, conformità globale e progetti sociali di donazione computer.</span></div>
      <div class="cli-item-block"><span class="c-cos">[Gen 2015 — Dic 2015]</span> <strong>Assistente Supporto IT (Tirocinante)</strong> @ <span class="c-cos">Prefeitura Municipal de Carambeí</span><br><span class="c-muted">Sistemi di gestione pubblica, router/switch e routine di backup.</span></div>
    `,
    cliStack: `
      <div><span class="c-sin">Dati &amp; BI:</span> SQL, PostgreSQL, NoSQL, MongoDB, Power BI, Excel Avanzato</div>
      <div><span class="c-cos">BPM, Governance &amp; ERP:</span> Modellazione As-Is / To-Be, Ottimizzazione Processi, ITSM / ITIL, Gestione SLA / KPI, SAP MM</div>
      <div><span class="c-gold">Infrastruttura &amp; Reti:</span> Amministrazione Windows &amp; Linux, Virtualizzazione, Sicurezza di Rete, IoT, TCP/IP &amp; Cloud</div>
      <div><span class="c-tan">Web &amp; Programmazione:</span> JavaScript, Python, Node.js, Angular, React, API REST</div>
    `,
    cliEducation: `
      <div class="cli-item-block"><span class="c-cos">[2022 – Presente | In corso]</span> <strong>Laurea Tecnologica in Processi Gestionali</strong><br><span class="c-muted">Focus: Business Analytical Intelligence, Modellazione &amp; Ottimizzazione dei Processi, Governance &amp; Compliance.</span></div>
      <div class="cli-item-block"><span class="c-sin">[2022 – 2024 | Completato]</span> <strong>Specializzazione Post-Laurea in Reti Informatiche</strong><br><span class="c-muted">Focus: Architettura Reti Aziendali, Sicurezza, Protocolli &amp; Infrastruttura IT ad Alta Disponibilità.</span></div>
      <div class="cli-item-block"><span class="c-sin">[2015 – 2017 | Completato]</span> <strong>Laurea Tecnologica in Analisi e Sviluppo di Sistemi</strong><br><span class="c-muted">Focus: Ingegneria del Software, Architettura Sistemi Web, Database SQL &amp; Sicurezza delle Informazioni.</span></div>
      <div class="cli-item-block"><span class="c-gold">[Certificazioni &amp; Lingue]</span> Studi di Lingua Inglese (CCAA — In corso) • Eccellenza nel Servizio Clienti (V2 Consulting, 02/2021)</div>
    `,
    cliArchitectures: `
      <div><span class="c-gold">Architectures | Infrastructures | Automations</span></div>
      <div>• <span class="c-cos">DICOM Gateway Simulation Architecture</span> — Gateway DICOM/PACS su Linux/WSL2 con Docker, Python (pydicom), DCMTK e Orthanc.</div>
      <div>• <span class="c-cos">Agroindustrial Network Segmentation &amp; IaC Lab</span> — Segmentazione di rete, Terraform, Ansible, Docker e test Bash tra zone HQ, Operativa e OT.</div>
      <div>• <span class="c-cos">Web Scraper Binotto</span> — Scraper con FastAPI, Playwright, httpx, BeautifulSoup4 ed export CSV/XLSX/HTML.</div>
      <div>• <span class="c-cos">Simulazioni Cisco Packet Tracer</span> — Routing, switching, VLAN, wireless e IoT (<span class="c-sin">goto packettracer</span> o <span class="c-sin">goto architectures</span>).</div>
    `,
    cliMicroProjects: `
      <div class="cli-item-block"><span class="c-cos">1. GLB Asset Inspector</span> — Visualizzatore 3D leggero nel browser per modelli GLTF/GLB (Three.js / WebGL).<br>Repo: <a href="https://github.com/binootto/glbviewer3d" target="_blank" rel="noopener noreferrer">https://github.com/binootto/glbviewer3d</a> • Demo: <a href="https://binootto.github.io/glbviewer3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/glbviewer3d/</a></div>
      <div class="cli-item-block"><span class="c-sin">2. Interactive CLI Portfolio</span> — Terminale scuro stile macOS in React, TypeScript e mini-Python.<br>Repo: <a href="https://github.com/binootto/binootto.github.io" target="_blank" rel="noopener noreferrer">https://github.com/binootto/binootto.github.io</a> • App: <a href="https://binootto.github.io/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/</a></div>
      <div class="cli-item-block"><span class="c-tan">3. Ibitiraquire 3D Terrain &amp; Trail Lab</span> — Visualizzatore 3D interattivo di terreni e sentieri.<br>Demo: <a href="https://binootto.github.io/ibitiraquire-3d-viewer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d-viewer/</a> • STL: <a href="https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">Scarica STL</a></div>
      <div class="cli-item-block"><span class="c-cos">4. MacCleanOrganizer</span> — Organizzatore di file desktop Python con UI stile Terminale macOS (CustomTkinter).<br>Repo: <a href="https://github.com/binootto/MacCleanOrganizer" target="_blank" rel="noopener noreferrer">https://github.com/binootto/MacCleanOrganizer</a> • Sito: <a href="https://binootto.github.io/MacCleanOrganizer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/MacCleanOrganizer/</a></div>
      <div class="cli-item-block"><span class="c-sin">5. Real-Time Chat App</span> — Chat in tempo reale Node.js e WebSockets con stanze, utenti e geolocalizzazione.<br>Repo: <a href="https://github.com/Binotto/chat-app" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/chat-app</a> • Sito: <a href="https://binootto.github.io/chat-app/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/chat-app/</a></div>
      <div class="cli-item-block"><span class="c-cos">6. Task Manager API</span> — API REST multi-utente Node.js / Express con test e mock SendGrid.<br>Repo: <a href="https://github.com/Binotto/task-manager-api" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/task-manager-api</a> • Sito: <a href="https://binootto.github.io/taskmngapi/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/taskmngapi/</a></div>
      <div class="cli-item-block"><span class="c-gold">7. Choices App</span> — App decisionale modulare React con react-modal, SCSS, Webpack/Babel ed Express.<br>Repo: <a href="https://github.com/Binotto/choices-app" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/choices-app</a> • Sito: <a href="https://binootto.github.io/choicesapp/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/choicesapp/</a></div>
      <div class="cli-item-block"><span class="c-tan">8. Steam Deals Monitor Bot — Interactive HUD</span> — HUD interattivo per monitorare offerte, sconti e avvisi Steam.<br>Repo: <a href="https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD" target="_blank" rel="noopener noreferrer">https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD</a> • Sito: <a href="https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/</a></div>
    `,
    cliWoodworking3d: `<div class="cli-item-block"><span class="c-cos">1. Postazione di Lavoro Industriale (Standing Desk 3D)</span> — 2,30 m × 0,60 m × 1,03 m • luce libera 12,5 cm (6 piedi) • piano massello 4,2 cm in Garapeira Amarela e Cedrilho Vermelho • tubolare zincato 30×30 mm + verniciatura automotive nero opaco e rosso satinato.<br>Sito: <a href="https://binootto.github.io/standingdesk3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/standingdesk3d/</a> • Repo: <a href="https://github.com/binootto/standingdesk3d" target="_blank" rel="noopener noreferrer">https://github.com/binootto/standingdesk3d</a></div><br><div class="cli-item-block"><span class="c-cos">2. Panca Jatobá &amp; Roxinho (Banco Jatobá &amp; Roxinho 3D)</span> — 1,32 m × 1,00 m × 0,82 m • luce libera 7,8 cm • seduta 22,3 cm • struttura Jatobá + doghe/tavole Roxinho + 4 ruote PU arancione 52 mm + imbottitura opzionale 1,23 m Acquablock Karsten Palmares Bege.<br>Sito: <a href="https://binootto.github.io/BancoJatobaRoxinho/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/BancoJatobaRoxinho/</a> • Repo: <a href="https://github.com/binootto/BancoJatobaRoxinho" target="_blank" rel="noopener noreferrer">https://github.com/binootto/BancoJatobaRoxinho</a></div>`,
    cliTechDocs: `
      <div class="cli-item-block"><span class="c-sin">[Analista Infrastruttura]</span> <strong>04 Checklist di Diagnostica Rete e Connettività</strong> — <a href="https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade" target="_blank" rel="noopener noreferrer">https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade</a></div>
      <div class="cli-item-block"><span class="c-sin">[Analista Infrastruttura]</span> <strong>05 Architettura e Flusso Operativo</strong> — <a href="https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional" target="_blank" rel="noopener noreferrer">https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional</a></div>
      <div class="cli-item-block"><span class="c-sin">[Analista Infrastruttura]</span> <strong>06 Runbook di Audit e Hardening di Base</strong> — <a href="https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico" target="_blank" rel="noopener noreferrer">https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analista Supporto]</span> <strong>Documento di Pre-Analisi (Supporto)</strong> — <a href="https://github.com/binootto/DocPreAnalise" target="_blank" rel="noopener noreferrer">https://github.com/binootto/DocPreAnalise</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analista Supporto]</span> <strong>01 Runbook di Diagnostica e Triage N2 / N3</strong> — <a href="https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3" target="_blank" rel="noopener noreferrer">https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analista Supporto]</span> <strong>02 Matrice di Escalation e Handover</strong> — <a href="https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover" target="_blank" rel="noopener noreferrer">https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover</a></div>
      <div class="cli-item-block"><span class="c-cos">[Analista Supporto]</span> <strong>03 Base Errori Noti (KEDB)</strong> — <a href="https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB" target="_blank" rel="noopener noreferrer">https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB</a></div>
      <div class="cli-item-block"><span class="c-tan">[Analista Implementazione / Integrazioni]</span> <strong>07 Piano di Implementazione, Cronoprogramma e Go-Live</strong> — <a href="https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive" target="_blank" rel="noopener noreferrer">https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive</a></div>
    `,
    cliPlayground: `
      <div class="cli-item-block"><span class="c-cos">1. Masmorra (Puzzle)</span> — Gioco di logica in dungeon per browser.<br>Avvia: <a href="https://binootto.github.io/masmorra/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/masmorra/</a></div>
      <div class="cli-item-block"><span class="c-sin">2. Pico Paraná (Avventura)</span> — Scala la vetta più alta del Brasile meridionale.<br>Avvia: <a href="https://binootto.github.io/picoparana/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/picoparana/</a></div>
      <div class="cli-item-block"><span class="c-cos">3. Guardiana delle Araucarie (Gioco Ecologico)</span> — Riforestazione nelle foreste di araucarie del Paraná.<br>Avvia: <a href="https://binootto.github.io/gralhaazul/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/gralhaazul/</a></div>
      <div class="cli-item-block"><span class="c-tan">4. Assistente Magico 3D (WebGL)</span> — Grimorio arcano e assistente 3D interattivo.<br>Avvia: <a href="https://binootto.github.io/bruxoarcano/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/bruxoarcano/</a></div>
      <div class="cli-item-block"><span class="c-sin">5. Ibitiraquire 3D Viewer (WebGL)</span> — Esploratore topografico 3D della Serra do Ibitiraquire.<br>Avvia: <a href="https://binootto.github.io/ibitiraquire-3d-viewer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d-viewer/</a></div>
      <div class="cli-item-block"><span class="c-gold">6. Radar di Frequenza (Signal Lab)</span> — Esperimento audio e armonico interattivo su Canvas.<br>Avvia: <a href="https://binootto.github.io/thauane/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/thauane/</a></div>
      <div class="cli-item-block"><span class="c-tan">7. Malenia ASCII (Arte ASCII)</span> — Arte ASCII di Malenia da Elden Ring.<br>Avvia: <a href="https://binootto.github.io/MaleniaASCII/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/MaleniaASCII/</a></div>
    `,
    cliTopography: `
      <div><span class="c-gold">Topografia 3D // STL</span></div>
      <div class="cli-item-block"><span class="c-cos">Ibitiraquire 3D (ibitiraquire.stl)</span> — Modello topografico in mesh STL della Serra do Ibitiraquire (PR) ospitato in binootto/ibitiraquire3d.<br>GitHub: <a href="https://github.com/binootto/ibitiraquire3d/blob/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">ibitiraquire.stl</a> • RAW: <a href="https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">Scarica STL</a> • Repo: <a href="https://github.com/binootto/ibitiraquire3d" target="_blank" rel="noopener noreferrer">binootto/ibitiraquire3d</a></div>
    `,
    cliContact: `
      <div>• <span class="c-cos">Telefono / WhatsApp:</span> <a href="https://web.whatsapp.com/send?phone=5542999095468" target="_blank" rel="noopener noreferrer">+55 (42) 99909-5468</a></div>
      <div>• <span class="c-sin">LinkedIn:</span> <a href="https://www.linkedin.com/in/matheus-binotto-b944622ba/" target="_blank" rel="noopener noreferrer">linkedin.com/in/matheus-binotto-b944622ba</a></div>
      <div>• <span class="c-sin">GitHub:</span> <a href="https://github.com/Binotto" target="_blank" rel="noopener noreferrer">github.com/Binotto</a></div>
      <div>• <span class="c-tan">Gaming &amp; Gameplay (YouTube):</span> <a href="https://www.youtube.com/@binottera" target="_blank" rel="noopener noreferrer">youtube.com/@binottera</a></div>
      <div>• <span class="c-tan">Fotografia &amp; Drone:</span> <a href="https://www.instagram.com/shotsbybinotto/" target="_blank" rel="noopener noreferrer">@shotsbybinotto</a></div>
    `,
    cliSudoHire: `
      <div><span class="c-cos">[sudo] password per recruiter: ********</span></div>
      <div><span class="c-sin">✔ Permesso accordato!</span> Inizializzazione del protocollo di assunzione per <span class="c-gold">Luiz Matheus Binotto</span>...</div>
      <div style="margin-top:4px;">• Mentalità analitica + oltre 10 anni tra SaaS Sanitario, FinTech/Assicurazioni B2B &amp; Infrastruttura IT: <span class="c-cos">VERIFICATO</span></div>
      <div>• Pronto a ottimizzare processi, scrivere query SQL complesse e rilasciare soluzioni resilienti: <span class="c-cos">CONFERMATO</span></div>
      <div style="margin-top:6px;">Canali diretti sbloccati → <a href="https://web.whatsapp.com/send?phone=5542999095468" target="_blank" rel="noopener noreferrer">WhatsApp Web (+55 42 99909-5468)</a> • <a href="https://www.linkedin.com/in/matheus-binotto-b944622ba/" target="_blank" rel="noopener noreferrer">Profilo LinkedIn</a> • <a href="https://github.com/Binotto" target="_blank" rel="noopener noreferrer">GitHub</a></div>
    `,
    cliCoffee: `
      <div class="cli-ascii">      (  )   (   )  )
       ) (   )  (  (
       ( )  (    ) )
       _____________
      &lt;_____________&gt; ___
      |             |/ _ \
      |   CAFFÈ     | | | |
      |   200 OK    |_| |_|
      |             |\___/
      \_____________/</div>
      <div><span class="c-gold">Stato Sistema:</span> Trasformazione della caffeina in query SQL pulite, flussi As-Is/To-Be e web app resilienti dal 2015. ☕⚡</div>
    `,
    cliMatrixOn: `<span class="c-cos">Svegliati, Neo...</span> Tema Matrix attivato. Digita di nuovo <span class="c-cos">matrix</span> per ripristinare il tema standard.`,
    cliMatrixOff: `<span class="c-sin">Disconnesso da Matrix.</span> Tema glassmorphism cyberpunk standard ripristinato.`,
    cliPythonBanner: `<span class="c-gold">Python 3.12.0 (Console Sandbox Browser)</span> — Prova espressioni come <span class="c-cos">2 + 2</span>, <span class="c-cos">8 * (4 + 3)</span> o <span class="c-cos">print("Ciao!")</span>. Digita <span class="c-tan">exit()</span> per uscire.`,
    cliPythonExit: `<span class="c-muted">Console interattiva Python chiusa.</span>`,
    cliRmRfAlert: `<span class="c-tan">⚠️ ALLERTA CRITICA: Eliminazione dei file di sistema...</span>`,
    cliRmRfJoke: `Ops... Scherzavo! 😉 Ricostruzione della struttura...`,
    cliRmRfRestored: `<span class="c-cos">[✔] Sistema ripristinato al 100%!</span>`,
    cliGotoUsage: `Uso: <span class="c-cos">goto &lt;sezione&gt;</span> — Sezioni disponibili: <span class="c-sin">home</span>, <span class="c-sin">experience</span>, <span class="c-sin">stack</span>, <span class="c-sin">architectures</span>, <span class="c-sin">utilitytools</span>, <span class="c-sin">woodworking3d</span>, <span class="c-sin">docs</span>, <span class="c-sin">gamedev</span>, <span class="c-sin">topography</span> o <span class="c-sin">contact</span>.`,
    cliGotoSuccess: (sec: string) => `Navigazione verso <span class="c-cos">${sec}</span>...`,
    cliNotFound: (cmd: string) => `Comando non trovato: <span class="c-tan">${cmd}</span>. Digita <span class="c-cos">help</span> per vedere i comandi disponibili.`,
  },

  de: {
  archTag: '03A // Architekturen, Infrastrukturen & Automatisierung',
  archHeading: 'Architekturen | Infrastrukturen | Automatisierung',
  archSubtitle: 'Praxisnahe Infrastrukturarchitekturen, IaC-Labore, Automatisierungen und interaktive Simulationen.',
  archProjects: [
      {
        title: 'DICOM-Gateway-Simulationsarchitektur',
        badge: 'DICOM / PACS / DOCKER',
        summary: 'Containerisierte Medizinbild-Gateway-Simulation unter Linux/WSL2 mit Docker, Docker Compose, Python (pydicom), DCMTK (storescu/storescp) und Orthanc PACS.',
        stack: ['Docker', 'Python / pydicom', 'DCMTK & Orthanc', 'WSL2'],
        url: 'https://github.com/binootto/DICOM-GATEWAY-SIMULATION-ARCHITECTURE-WSL2',
        cta: 'Repository öffnen',
        siteUrl: 'https://binootto.github.io/DICOM-GATEWAY-SIMULATION-ARCHITECTURE-WSL2/',
        siteCta: 'Website öffnen',
        variant: '',
      },
      {
        title: 'Agroindustrielle Netzwerksegmentierung, Hardening & IaC',
        badge: 'TERRAFORM / ANSIBLE / IAC',
        summary: 'End-to-End-Labor mit deklarativem Provisioning (Terraform), Hardening/Baseline (Ansible), Bash-Validierung & Smoke-Tests sowie Zonensegmentierung (Zentrale, Betriebseinheit und isolierte OT-Zone mit internal = true) inklusive OT-WAN-Blockade (ignored=1) und Quoting in baseline.conf.',
        stack: ['Terraform', 'Ansible', 'Docker', 'Bash / Smoke Test'],
        url: 'https://github.com/binootto/infra-agro-iac',
        cta: 'Repository öffnen',
        siteUrl: 'https://binootto.github.io/infra-agro-iac/',
        siteCta: 'Website öffnen',
        variant: 'green',
      },
      {
        title: 'Web Scraper Binotto',
        badge: 'PYTHON / FASTAPI / PLAYWRIGHT',
        summary: 'Scraper und lokale App (z. B. 127.0.0.1:8000 unter WSL2) mit Python (.venv, pip), FastAPI, Uvicorn, Pydantic, asynchronem httpx, Playwright (Headless-Chromium mit optionaler Medienblockade), BeautifulSoup4 mit lxml, CSV- (UTF-8 BOM), XLSX- (openpyxl) und Roh-HTML-Export, HTML5, CSS3, JavaScript, Jinja2 sowie öffentlicher URL-Prüfung.',
        stack: ['Python / FastAPI', 'Playwright & httpx', 'BeautifulSoup4 / lxml', 'CSV / XLSX / Jinja2'],
        url: 'https://github.com/binootto/webscrapperbinotto',
        cta: 'Repository öffnen',
        siteUrl: 'https://binootto.github.io/webscrapperbinotto/',
        siteCta: 'Website öffnen',
        variant: 'magenta',
      },
  ],
    resumePill: 'Interaktiver Lebenslauf',
    navHome: 'Start',
    navExperience: 'Erfahrung',
    navStack: 'Stack & Ausbildung',
    navArchitectures: 'Architekturen | Infrastrukturen | Automatisierung',
    navPlayground: 'GAME DEV',
    navContact: 'Kontakt',
    heroLocation: 'Luiz Matheus Binotto • Ponta Grossa, PR, Brasilien',
    heroLine1: 'Du bist jetzt,',
    heroLine2: 'neugierig.',
    heroLine3: 'schau dich gerne weiter um',
    btnExploreText: 'Erfahrung Entdecken',
    btnStackText: 'Stack & Ausbildung',
    btnCliText: 'Terminal',
    expTag: '01 // Beruflicher Werdegang',
    experienceHeading: 'Berufserfahrung',
    expSubtitle:
      'Umfassende Laufbahn in vernetzten Cloud-Healthcare-Ökosystemen (Medcloud), B2B-Finanz- und Versicherungsmakler-Plattformen (Quiver / Dimensa TOTVS), As-Is/To-Be-Geschäftsprozessanalyse, Full-Stack-Webentwicklung und industriellem IT-Betrieb.',
    stackTag: '02 // Kompetenzen & Abschlüsse',
    stackHeading: 'Stack & Ausbildung',
    stackSubtitle:
      'Multidisziplinärer akademischer Hintergrund in Systementwicklung, Managementprozessen und Computernetzwerken kombiniert mit Datenanalyse, Governance und Full-Stack-Entwicklung.',
    microTag: '02b // Angewandte Projekte, Tools & Fallstudien',
    microHeading: 'Vibe Coding',
    microSubtitle:
      'Fokussierte Tools, Desktop Apps, 3D-/2D-Viewer und leichte Browser-Apps für schnelle Iteration und klaren praktischen Nutzen.',
    woodwork3dTag: '02b-2 // Interaktive 3D-Modelle für Industrielle Schreinerei',
    woodwork3dHeading: '3D-Schreinerei',
    woodwork3dSubtitle: 'Interaktive 3D-Ansichten maßgefertigter Möbel aus Edelholz, verzinktem Stahlprofil und realen Maßen.',
    woodwork3dItems: [
      {
        title: 'Industrielle Arbeitsstation (Standing Desk 3D)',
        badge: '2,30m × 0,60m × 1,03m // 3D WEB',
        summary: 'Robuster Standing Desk / Werkstatt-Sideboard (2,30 m × 0,60 m × 1,03 m) mit 12,5 cm Bodenfreiheit auf 6 Füßen, 4,2 cm Massivholzplatte aus Garapeira Amarela und Cedrilho Vermelho, verzinktem 30×30-mm-Vierkantrohr und Autolack in Mattschwarz sowie Seidenglanz-Industrierot.',
        specs: [
          { label: 'Maße', value: '2,30 m × 0,60 m × 1,03 m' },
          { label: 'Freiraum & Füße', value: '12,5 cm • 6 Füße (4 Ecken + 2 Mitte)' },
          { label: 'Massivplatte', value: '4,2 cm mit leichtem Überstand' },
          { label: 'Stahlrahmen', value: 'Verzinktes Profil 30×30 mm + Blech' },
        ],
        modules: [
          'Obere Ebene: 3 breite Schubladen nebeneinander unter der Platte mit mattschwarzen Rohrgriffen.',
          'Unten links: Doppeltüren mit schwarzem Rahmen, oberem Riegel, inneren Vertikalgriffen und schwarzem Rauten-Streckmetall mit Holzablage.',
          'Unten mitte: 2 übereinander liegende Schubladen mit Edelholzfronten und schwarzen Rohrgriffen.',
          'Unten rechts: Doppeltüren im Seecontainer-Stil (Wellblech) in seidenglänzendem Rot mit 4 Außenscharnieren, 2 Vertikalstangen und verzinktem Verschluss.',
          'Hybride Seiten: oberes Edelholzband bündig zu den Schubladen + zurückgesetztes mattschwarzes Blech mit 2 vertikalen Streben in 3 Feldern.',
        ],
        materials: ['Garapeira Amarela (Gelbholz)', 'Cedrilho Vermelho (Rotholz)', 'Verzinktes Profil 30×30', 'Mattschwarz & Seidenglanzrot'],
        siteUrl: 'https://binootto.github.io/standingdesk3d/',
        siteCta: '3D-Seite Öffnen',
        url: 'https://github.com/binootto/standingdesk3d',
        cta: 'Repository Ansehen',
        variant: '',
      },
      {
        title: 'Jatobá- & Roxinho-Bank (Banco Jatobá & Roxinho 3D)',
        badge: '1,32m × 1,00m × 0,82m // 3D WEB',
        summary: 'Niedrige Bank / Lounge-Sofa auf Rollen mit Massivholzrahmen aus Jatobá (14,5 cm × 4,2 cm Seiten, 3 Längsträger, geneigter Rückenrahmen) und tiefvioletten Roxinho-Leisten/-Brettern (6 Sitzleisten und 4 Rückenbretter mit schwarzen Schrauben und Unterlegscheibe), 4 mattschwarzen Lenkrollen mit 52-mm-PU-Rädern in Orange (7,8 cm Bodenfreiheit, 22,3 cm Sitzhöhe) sowie optionaler Maßpolsterung (1,23 m) aus Acquablock Karsten Palmares Bege mit Fendi-Keder und 2 Lendenkissen in Olivgrün/Moos.',
        specs: [
          { label: 'Maße', value: '1,32 m × 1,00 m × 0,82 m' },
          { label: 'Freiraum & Sitz', value: '7,8 cm Boden • 22,3 cm Sitzfläche' },
          { label: 'Rollen (4×)', value: '52 mm PU Orange + schwarzer Kern' },
          { label: 'Polster (Opt.)', value: '1,23 m • 13 cm Sitz + 11,5 cm Rücken (~10°)' },
        ],
        modules: [
          'Jatobá-Rahmen: umlaufender Sockel (14,5 cm hoch × 4,2 cm stark, Querstreben vorn/hinten), 3 innere Längsträger, geneigter Rückenrahmen (~10°) und hintere Stützstreben.',
          'Roxinho-Sitz & -Rücken: 6 Sitzleisten mit Abstand und 4 breite horizontale Rückenbretter aus natürlichem violettem/purpurfarbenem Holz mit organischer Maserung und schwarzen Schrauben mit Scheibe.',
          'Industrierollen: 4 mattschwarze Stahllenkräder an den Ecken verschraubt mit Gabeln und 52-mm-Polyurethanrollen in Orange mit schwarzem Kern.',
          'Optionale Maßpolsterung: 1,23 m Innenbreite mit 13 cm Sitzkissen, 11,5 cm Rückenkissen (~10°), wasserabweisendem Stoff Acquablock Karsten Palmares Bege, Fendi-Leinenkeder, 3 vertikalen Steppbahnen und 2 olivgrünen Lendenkissen.',
        ],
        materials: ['Jatobá-Hartholz', 'Roxinho (Purpleheart)', '52-mm-PU-Rollen Orange', 'Acquablock Karsten Palmares Bege'],
        siteUrl: 'https://binootto.github.io/BancoJatobaRoxinho/',
        siteCta: '3D-Seite Öffnen',
        url: 'https://github.com/binootto/BancoJatobaRoxinho',
        cta: 'Repository Ansehen',
        variant: 'green',
      },    ],
    docsTag: '02c // Governance, Runbooks & Betriebsvorlagen',
    docsHeading: 'Technische Doku',
    docsSubtitle:
      'Standardisierte technische Dossiers, Diagnose-Checklisten und Rollout-Leitfäden gegliedert nach Infrastruktur-Analyst, Support-Analyst und Implementierungs-/Integrations-Analyst.',
    docsAllTracksLabel: 'Alle Bereiche (8)',
    playgroundTag: '03 // Interaktive Experimente & Spiele',
    playgroundHeading: 'Playground',
    playgroundSubtitle:
      'Browser-Minispiele, 3D-WebGL-Gelände & arkane Labore sowie interaktive Signalanalysatoren auf GitHub Pages.',
    contactTag: '04 // Direkte Kanäle',
    contactHeading: 'Kontakt & Vernetzung',
    contactSubtitle:
      'Ansässig in Ponta Grossa, PR, Brasilien — Doppelte Staatsbürgerschaft (Deutsch / Europäisch & Brasilianisch). Offen für Positionen in Systemanalyse, Prozessoptimierung, IT-Governance und kreativer visueller Produktion.',
    pauseLabel: 'Pause',
    playLabel: 'Start',
    focusLabel: 'Hintergrund-Fokus',
    toastPhone: 'Telefonnummer in die Zwischenablage kopiert: ',
    toastWhatsapp: 'WhatsApp Web wird geöffnet (+55 42 99909-5468)...',
    toastVcf: 'Luiz_Matheus_Binotto.vcf heruntergeladen',
    toastFocus: 'Fokus-Modus aktiv — ziehe den Punkt direkt auf dem Einheitskreis',
    toastAlien: '🛸 Strahl aktiviert — Kontakt wird geöffnet!',
    toastJupiter: '🪐💥 JUPITER ZERSPRENGT!',
    toastBigBang: '💥 25.0x SINGULARITÄT ERREICHT — URKNALL!',
    experiences: [
{
        title: 'Support Analyst II',
        period: 'Aug 2020 — Mai 2026',
        company: 'Dimensa / TOTVS • Remote (São Paulo, SP)',
        accent: 'var(--accent-cos)',
        highlight: true,
        periodStyle: {
          color: 'var(--accent-cos)',
          background: 'rgba(0, 255, 136, 0.12)',
          borderColor: 'rgba(0, 255, 136, 0.3)',
        },
        bullets: [
          <>Spezialisierter technischer und beratender Support für geschäftskritische B2B-Finanz- und Versicherungsplattformen im N1/N2-Bereich mit tiefgreifender funktionaler und technischer Verantwortung in den Ökosystemen <strong>Quiver Plus</strong>, <strong>Quiver MAX</strong>, <strong>Quiver IN</strong> und <strong>Quiver Virtual</strong>.</>,
          <>Diagnose und Stabilisierung durchgängiger Makler-Workflows in <strong>Quiver Plus / MAX / IN / Virtual</strong> — Policen- und Antragslebenszyklus, automatisierte Verarbeitung von Versichererdateien (<em>baixa automática</em>), Provisionsabrechnung, Schadenmanagement, CRM, Maklerportale und <em>Multicálculo</em>-Integrationen — zur Reduzierung operativer Nacharbeit.</>,
          <>Durchführung von <strong>As-Is / To-Be</strong>-Prozessanalysen, Anforderungsdefinition und Engpassbeseitigung zur optimalen Abstimmung zwischen Systemlogik und Maklerbetrieb.</>,
          <>Entwicklung komplexer <strong>SQL</strong>-Abfragen zur Eingrenzung von Produktionsfehlern, Prüfung von Geschäfts- und Provisionsregeln, Erstellung operativer Berichte und sicherer Datenbereinigung.</>,
          <>Steuerung von Rollout-Meilensteinen und betreuten <em>Go-Live</em>-Übergängen inklusive Post-Cutover-Stabilisierung sowie praxisnaher Schulung von Systemanwendern und Key Usern.</>,
          <>Aufbau technischer Playbooks, Datenwörterbücher und Wissensdatenbankartikel unter <strong>ITSM / ITIL</strong>-Governance zur Beschleunigung von Analysen und SLA-Einhaltung.</>,
        ],
        tags: [
          'Quiver Plus / MAX / IN / Virtual',
          'Versicherungsmakler & Multicálculo',
          'As-Is / To-Be Prozessmodellierung',
          'SQL-Produktionsdiagnostik',
          'ERP Go-Live & Anwenderschulung',
          'ITSM / ITIL Governance',
        ],
      },
{
        title: 'Junior Systems Developer',
        period: 'Jul 2019 — Okt 2019',
        company: 'Minhas Audiências • Ponta Grossa, PR',
        accent: 'var(--accent-sin)',
        highlight: false,
        periodStyle: {},
        bullets: [
          <>Full-Stack-Entwicklung neuer Funktionen und Behebung von Produktionsfehlern auf einer juristischen SaaS-Webplattform mit <strong>Node.js</strong> im Back-End und <strong>AngularJS</strong> im Front-End.</>,
          <>Dokumentenmodellierung, Abfrageoptimierung und Sicherstellung der Datenkonsistenz in <strong>MongoDB</strong>-Collections (NoSQL).</>,
          <>Entwicklung, Integration und Wartung von <strong>RESTful APIs</strong> mit durchgängiger Auslieferung und Diagnose über Staging- und Produktionsumgebungen hinweg.</>,
        ],
        tags: ['Node.js', 'AngularJS', 'MongoDB', 'REST APIs'],
      },
{
        title: 'Junior Technical Support Analyst',
        period: 'Sep 2018 — Apr 2019',
        company: 'Medcloud • Ponta Grossa, PR',
        accent: 'var(--accent-tan)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-tan)',
          background: 'rgba(255, 0, 127, 0.1)',
          borderColor: 'rgba(255, 0, 127, 0.25)',
        },
        bullets: [
          <>Unterstützung bei <strong>PACS-Rollouts</strong> und Aufbau/Fehlersuche von <strong>DICOM-Workflows im lokalen Netzwerk (LAN)</strong>, inklusive <em>AE Title</em>, Port-/IP-Konfiguration, Kommunikationstests zwischen Modalitäten und PACS sowie Reduzierung von Übertragungsfehlern.</>,
          <>First-Line Cloud-SaaS-Support und <strong>N1/N2-Störungstriage</strong> für Kliniken und Krankenhäuser in hochverfügbaren Betriebsumgebungen.</>,
          <>Untersuchung von Verbindungsproblemen, Stammdateninkonsistenzen und Überwachung von Web-Integrationen zur Vermeidung von Workflow-Unterbrechungen.</>,
          <>Durchführung von Onboarding und praxisnahen Schulungen für Systemanwender zur reibungslosen Einführung und Reduzierung wiederkehrender Tickets.</>,
        ],
        tags: ['PACS-Rollout', 'DICOM & LAN-Workflows', 'Cloud-SaaS & N1/N2-Triage', 'Anwenderschulung'],
      },
{
        title: 'Junior IT Support',
        period: 'Apr 2018 — Sep 2018',
        company: 'Grupo Marista • Ponta Grossa, PR',
        accent: 'var(--accent-gold)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-gold)',
          background: 'rgba(255, 209, 102, 0.1)',
          borderColor: 'rgba(255, 209, 102, 0.26)',
        },
        bullets: [
          <>Präventive und korrigierende Wartung der IT-Infrastruktur, lokaler und überregionaler Netzwerke (<strong>LAN/WAN</strong>), Server und Netzwerkkomponenten zur Sicherung der Betriebsverfügbarkeit.</>,
          <>Verwaltung von Benutzerkonten, Verzeichnisrechten und Netzwerkzugriffsrichtlinien gemäß institutionellen Informationssicherheitsstandards.</>,
          <>N1/N2-Support für Hardware, Arbeitsplätze und Unternehmenssoftware in akademischen und administrativen Bereichen inklusive Geräte-Standardisierung und Asset-Tracking.</>,
          <><strong>Administrativer, logistischer und technischer Support bei schulischen Veranstaltungen und Studentenfesten</strong>, einschließlich Bereitstellung von Netzwerkinfrastruktur, Medientechnik und operativer Vor-Ort-Betreuung.</>,
        ],
        tags: ['LAN / WAN Netzwerke', 'Zugriffsverwaltung', 'IT-Asset-Lifecycle', 'Event-Logistik & IT'],
      },
{
        title: 'IT Support Assistent (Praktikant)',
        period: 'Feb 2016 — Dez 2017',
        company: 'Continental • Ponta Grossa, PR',
        accent: 'var(--accent-sin)',
        highlight: false,
        periodStyle: {},
        bullets: [
          <>First-Line N1/N2-Support für Produktionswerk und Verwaltungsbüros: Desktops, Notebooks, industrielle Datenerfassungsterminals und OS-Deployment.</>,
          <>Unterstützung bei der Shopfloor-Netzwerküberwachung, strukturierter Verkabelung und Terminal-Konnektivität unter globaler IT-Governance, Sicherheit und Audit-Compliance.</>,
          <>Initiierung und Aufbau <strong>sozialer Projekte zur Computerspende</strong>, einschließlich Hardware-Aufbereitung, sicherer Datenlöschung, OS-Installation und Bereitstellung für gemeinnützige Einrichtungen.</>,
        ],
        tags: ['Industrie- & Corporate-Support', 'Netzwerk & Verkabelung', 'Globale Compliance & Audit', 'Soziale IT-Projekte'],
      },
{
        title: 'IT Support Assistent (Praktikant)',
        period: 'Jan 2015 — Dez 2015',
        company: 'Prefeitura Municipal de Carambeí • Carambeí, PR',
        accent: 'var(--accent-cos)',
        highlight: false,
        periodStyle: {
          color: 'var(--accent-cos)',
          background: 'rgba(0, 255, 136, 0.1)',
          borderColor: 'rgba(0, 255, 136, 0.25)',
        },
        bullets: [
          <>Betreuung integrierter öffentlicher Verwaltungssysteme, lokaler Netzwerkinfrastruktur (Router, Switches und strukturierte Verkabelung), Zugriffsrechte sowie täglicher Backup-Routinen zur Sicherung der Datenkontinuität.</>,
          <>N1/N2-Support für Hardware, Betriebssysteme und Bürosoftware für Mitarbeitende verschiedener städtischer Fachabteilungen.</>,
        ],
        tags: ['Öffentliche Verwaltungssysteme', 'Router & Switches', 'Backup- & Zugriffsroutinen'],
      }
    ],
    stackSection: {
      skillsTitle: 'Technischer Stack & Kompetenzen',
      skillsBadge: 'Kernkompetenzen',
      skillGroups: [
        {
          label: 'Daten, Datenbanken & Business Intelligence',
          chips: ['SQL', 'PostgreSQL', 'NoSQL', 'MongoDB', 'Power BI', 'Excel Fortgeschritten'],
        },
        {
          label: 'Business Process Management (BPM), Governance & ERP',
          chips: ['As-Is / To-Be Prozessmodellierung', 'Prozessoptimierung', 'ITSM / ITIL', 'SLA / KPI Management', 'SAP MM'],
        },
        {
          label: 'Infrastruktur, Netzwerke & Webentwicklung',
          chips: [
            'Windows & Linux Netzwerkadministration',
            'Server-Virtualisierung',
            'Netzwerksicherheit',
            'Internet of Things (IoT)',
            'TCP/IP & Cloud-Infrastruktur',
            'JavaScript',
            'Python',
            'Node.js',
            'Angular',
            'React',
            'REST APIs',
          ],
        },
      ],
      eduTitle: 'Akademische Ausbildung',
      eduBadge: 'Abschlüsse',
      degrees: [
        {
          degree: 'Bachelor (B.Tech) in Managementprozessen',
          period: '2022 – Heute',
          status: 'Laufend',
          ongoing: true,
          focusLabel: 'Studienschwerpunkt:',
          focusText: 'Business Analytical Intelligence, Prozessmodellierung & -optimierung, Governance und Compliance.',
          highlightLabel: 'Highlight:',
          highlightText: 'Praxisnahe Anwendung von Datenanalyse zur Entscheidungsunterstützung und Steigerung der operativen Leistungsfähigkeit.',
        },
        {
          degree: 'Postgraduale Spezialisierung in Computernetzwerken',
          period: '2022 – 2024',
          status: 'Abgeschlossen',
          ongoing: false,
          focusLabel: 'Studienschwerpunkt:',
          focusText: 'Unternehmensnetzwerkarchitektur, Netzwerksicherheit, Kommunikationsprotokolle und IT-Infrastrukturmanagement.',
          highlightLabel: 'Highlight:',
          highlightText: 'Erweiterte Konnektivitätsdiagnostik, Fehlerminimierung und Verfügbarkeitssicherung in hochkritischen Umgebungen.',
        },
        {
          degree: 'Bachelor (B.Tech) in Systemanalyse & Softwareentwicklung',
          period: '2015 – 2017',
          status: 'Abgeschlossen',
          ongoing: false,
          focusLabel: 'Studienschwerpunkt:',
          focusText: 'Software Engineering, Web-Systemarchitektur, Datenbanken (SQL) und Informationssicherheit.',
          highlightLabel: 'Highlight:',
          highlightText: 'Analyse komplexer Systeme, Anwendungsintegration und Programmierlogik für Cloud- und Web-Umgebungen.',
        },
      ],
      addTitle: 'Weiterbildung & Zertifikate',
      addBadge: 'Zertifizierungen',
      additional: [
        {
          title: 'Englisch-Sprachstudium',
          meta: 'CCAA • Paraná, Brasilien',
          status: 'Laufend',
          ongoing: true,
        },
        {
          title: 'Exzellenz im Kundenservice (7 Stunden)',
          meta: '7 Std. • 02/2021 • V2 Consulting',
          status: 'Zertifiziert',
          ongoing: false,
        },
        {
          title: 'Beauftragter für Sozio-Ökologische Entwicklung (200 Stunden)',
          meta: '200 Std. • Bundesinstitut für Bildung, Wissenschaft und Technologie von Rio Grande do Sul (IFRS)',
          status: 'Zertifiziert',
          ongoing: false,
        },
        {
          title: 'Zeitmanagement und Produktivität (20 Stunden)',
          meta: '20 Std. • Päpstliche Katholische Universität von Paraná (PUCPR)',
          status: 'Zertifiziert',
          ongoing: false,
        },
        {
          title: 'H5P: Erstellung interaktiver Inhalte (45 Stunden)',
          meta: '45 Std. • Bundesuniversität von Paraná (UFPR)',
          status: 'Zertifiziert',
          ongoing: false,
        },
        {
          title: 'Hackathon Vida (48 Stunden)',
          meta: '48 Std. • Staatliche Universität Ponta Grossa (UEPG)',
          status: 'Zertifiziert',
          ongoing: false,
        },
      ],
    },
    microProjects: [

      {
        title: 'GLB-Modell-Inspektor',
        badge: 'THREE.JS / GLTF',
        summary: 'Browser-3D-Viewer zum Laden, Drehen und Beleuchten von GLTF/GLB-Modellen mit Three.js und WebGL, bereitgestellt auf GitHub Pages.',
        stack: ['Three.js', 'WebGL / GLB', 'TypeScript', 'GitHub Pages'],
        url: 'https://github.com/binootto/glbviewer3d',
        cta: 'Repository öffnen',
        siteUrl: 'https://binootto.github.io/glbviewer3d/',
        siteCta: 'Demo öffnen',
        variant: 'green',
      },
      {
        title: 'Interaktives CLI-Portfolio',
        badge: 'TERMINAL / CLI',
        summary: 'Dunkles macOS-Terminal mit React, TypeScript, HTML5 und CSS3, inklusive Tastaturkürzeln (Pfeile, Tab, Esc), Bereichsnavigation und Mini-Python.',
        stack: ['React', 'TypeScript', 'HTML5 / CSS3', 'Mini-Python'],
        url: 'https://github.com/binootto/binootto.github.io',
        cta: 'Repository öffnen',
        siteUrl: 'https://binootto.github.io/',
        siteCta: 'App starten',
        variant: 'magenta',
      },
      {
        title: 'Ibitiraquire 3D-Gelände & Routen',
        badge: '3D / STL / WEB',
        summary: '3D-Viewer für STL-Geländenetze und Etappen von Pico Paraná und Serra do Ibitiraquire mit React, TypeScript, Three.js und WebGL auf GitHub Pages.',
        stack: ['React & TypeScript', 'Three.js / STL', '3D-Gelände', 'GitHub Pages'],
        url: 'https://binootto.github.io/ibitiraquire-3d-viewer/',
        cta: 'Demo öffnen',
        siteUrl: 'https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl',
        siteCta: 'STL herunterladen',
        variant: '',
      },
      {
        title: 'MacCleanOrganizer',
        badge: 'PYTHON / DESKTOP UI',
        summary: 'Dunkler macOS-Terminal-Dateiorganisator mit Python und CustomTkinter, der Stammordner scannt, nach Endung sortiert, Überschreiben verhindert und Undo bietet.',
        stack: ['Python', 'CustomTkinter', 'Dateisystem', 'Sicheres Undo'],
        url: 'https://github.com/binootto/MacCleanOrganizer',
        cta: 'Repository öffnen',
        siteUrl: 'https://binootto.github.io/MacCleanOrganizer/',
        siteCta: 'Website öffnen',
        variant: 'green',
      },
      {
        title: 'Echtzeit-Chat-Anwendung',
        badge: 'NODE.JS / WEBSOCKETS / FRONTEND',
        summary: 'Echtzeit-Chat (Commits vom 13. Mai bis 1. Juni 2019; chat-app-master.zip, 20 Einträge, ~133 KB) mit Backend in src/index.js, src/utils/users.js und src/utils/messages.js sowie statischem Frontend in public/ (index.html, chat.html, css/styles.css, css/styles.min.css, img/chat.png, js/chat.js) für Räume, Nutzerliste, Zeitstempel, Standortfreigabe, Formular-/Button-Status, Auto-Scroll und visuellem index.html-Guide.',
        stack: ['Node.js / WebSockets', 'JavaScript (src & public)', 'HTML5 / CSS3', 'GitHub Pages'],
        url: 'https://github.com/Binotto/chat-app',
        cta: 'Repository öffnen',
        siteUrl: 'https://binootto.github.io/chat-app/',
        siteCta: 'Website öffnen',
        variant: '',
      },
      {
        title: 'Task Manager API',
        badge: 'NODE.JS / EXPRESS / REST API',
        summary: 'Multi-User-Aufgaben-Backend-API (erster Commit am 27.04.2019; Schwerpunkt bis Mai 2019; README.md-Anpassungen 2019 und 2021) mit Trennung von app.js und index.js, Ordnern db, emails, middleware, models und routers, Tests, Fixtures sowie SendGrid-Mock; geeignet für CRUD-Grundlagen und dokumentiert in index.html und README.md.',
        stack: ['Node.js / Express', 'REST-API & Tests', 'db / models / routers', 'GitHub Pages'],
        url: 'https://github.com/Binotto/task-manager-api',
        cta: 'Repository öffnen',
        siteUrl: 'https://binootto.github.io/taskmngapi/',
        siteCta: 'Website öffnen',
        variant: 'green',
      },
      {
        title: 'Choices App',
        badge: 'REACT / WEBPACK / EXPRESS',
        summary: 'Legacy-Lern-App für Entscheidungen (16.–31. Mai 2019; 128 Commits) mit React-Komponenten (Header, Action, Options, Option, AddOption, Footer), react-modal, Persistenz, SCSS/normalize.css, Babel/Webpack (mini-css-extract-plugin), Node/Express-Server, Heroku-Historie, ES6+/React-Prototypen und Modernisierungsplan.',
        stack: ['React & react-modal', 'SCSS & Webpack / Babel', 'Node.js / Express', 'GitHub Pages'],
        url: 'https://github.com/Binotto/choices-app',
        cta: 'Repository öffnen',
        siteUrl: 'https://binootto.github.io/choicesapp/',
        siteCta: 'Website öffnen',
        variant: '',
      },
      {
        title: 'Steam Deals Monitor Bot — Interactive HUD',
        badge: 'AUTOMATISIERUNG / STEAM DEALS / HUD',
        summary: 'Interaktives HUD und Monitoring-Dashboard im Telemetrie-Stil zur Überwachung von Steam-Angeboten, Rabatten und Preisalarmen.',
        stack: ['Steam Deals', 'Monitoring-Bot', 'Interaktives HUD', 'GitHub Pages'],
        url: 'https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD',
        cta: 'Repository öffnen',
        siteUrl: 'https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/',
        siteCta: 'Website öffnen',
        variant: 'magenta',
      },
    ],
    techDocTracks: [
      {
        id: 'infra',
        roleTitle: 'Infrastruktur-Analyst',
        roleBadge: 'INFRA / NETZWERKE / SICHERHEIT',
        roleSummary:
          'Netzwerk- & Konnektivitäts-Diagnose-Checkliste, Architektur & Betriebsfluss sowie Audit- und Basis-Hardening-Leitfaden.',
        docs: [
          {
            title: 'Netzwerk- & Konnektivitäts-Diagnose-Checkliste',
            badge: '04 // IT / NETZWERKE',
            summary:
              'Praxisnahe Checkliste zur Prüfung von DNS-Auflösung, Routing, Firewall-Ports, Latenz/Paketverlust und Netzwerkkonnektivität.',
            deliverables: ['TCP/IP & DNS', 'Firewall & Ports', 'Latenz & Pakete', 'Netzwerk-Check'],
            url: 'https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade',
            cta: 'Repository öffnen',
            variant: '',
          },
          {
            title: 'Architektur & Betriebsfluss',
            badge: '05 // IT / ARCHITEKTUR',
            summary:
              'Strukturierte Übersicht über Komponentenkommunikation, Betriebsflüsse, Abhängigkeiten und Ausfall-/Kontingenzpunkte.',
            deliverables: ['Betriebsfluss', 'Architektur', 'Abhängigkeiten', 'Kontingenz'],
            url: 'https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional',
            cta: 'Repository öffnen',
            variant: '',
          },
          {
            title: 'Audit- & Basis-Hardening-Leitfaden',
            badge: '06 // IT / HARDENING',
            summary:
              'Prüfleitfaden für Betriebsaudits, Zugriffshärtung, Dienstexposition, Backups und Konfigurationshygiene.',
            deliverables: ['Betriebsaudit', 'Basis-Hardening', 'Backups & Hygiene', 'Sicherheit'],
            url: 'https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico',
            cta: 'Repository öffnen',
            variant: '',
          },
        ],
      },
      {
        id: 'support',
        roleTitle: 'Support-Analyst',
        roleBadge: 'SUSTAINMENT / N2-N3 / ITSM',
        roleSummary:
          'Sustainment-Voranalyse, N2/N3-Diagnose- & Triage-Leitfaden, Eskalations-/Handover-Matrix und Known-Error-Datenbank (KEDB).',
        docs: [
          {
            title: 'Voranalyse-Dokument (Sustainment)',
            badge: 'SUSTAINMENT / VORANALYSE',
            summary:
              'Voranalyse-Dokument aus dem Sustainment-Bereich zur Strukturierung von Ticket-Triage, Ursachenanalyse, Auswirkungsbereich und Übergabe bei der Störungsbehebung.',
            deliverables: ['Ticket-Triage', 'Ursachenanalyse (RCA)', 'Auswirkungsbereich', 'N2/N3-Übergabe'],
            url: 'https://github.com/binootto/DocPreAnalise',
            cta: 'Dokument herunterladen',
            variant: 'green',
          },
          {
            title: 'N2 / N3-Diagnose- & Triage-Leitfaden',
            badge: '01 // SUPPORT / N2-N3',
            summary:
              'Schrittweiser Triage- und Diagnoseablauf für N2/N3 zu Symptomisolierung, Reproduktion, Logs/Abfragen und Auswirkungsbereich.',
            deliverables: ['N2/N3-Triage', 'Ursache (RCA)', 'Logs & Diagnose', 'Eskalation'],
            url: 'https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3',
            cta: 'Repository öffnen',
            variant: '',
          },
          {
            title: 'Eskalationsmatrix & Handover',
            badge: '02 // SUPPORT / HANDOVER',
            summary:
              'Standardisierte Matrix für Eskalation und Schicht-/Stufenübergabe ohne Verlust von Diagnosekontext.',
            deliverables: ['Eskalationsmatrix', 'Schichtübergabe', 'Nachweise', 'Nächster Schritt'],
            url: 'https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover',
            cta: 'Repository öffnen',
            variant: '',
          },
          {
            title: 'Known-Error-Datenbank (KEDB)',
            badge: '03 // SUPPORT / KEDB',
            summary:
              'Strukturierte Vorlage für bekannte Fehler mit Symptomen, Ursache, Workaround, endgültiger Behebung und Prävention.',
            deliverables: ['Bekannte Fehler (KEDB)', 'Workaround', 'Dauerhafte Lösung', 'Prävention'],
            url: 'https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB',
            cta: 'Repository öffnen',
            variant: '',
          },
        ],
      },
      {
        id: 'deployment',
        roleTitle: 'Implementierungs- / Integrations-Analyst',
        roleBadge: 'GO-LIVE / INTEGRATIONEN / UAT',
        roleSummary:
          'Implementierungsplan, Phasenzeitplan, Integrations-Checkpoints und Go-Live-Durchführung.',
        docs: [
          {
            title: 'Implementierungsplan, Zeitplan & Go-Live',
            badge: '07 // IMPLEMENTIERUNG / GO-LIVE',
            summary:
              'Strukturierter Leitfaden mit Implementierungsplan, Phasenzeitplan, Integrationsprüfung, UAT-Kriterien und Go-Live-Umstellung.',
            deliverables: ['Implementierungsplan', 'Zeitplan', 'Integrationen', 'Go-Live'],
            url: 'https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive',
            cta: 'Repository öffnen',
            variant: 'magenta',
          },
        ],
      },
    ],
    packetTracerTag: "05 // Netzwerktopologien (Cisco Packet Tracer)",
    packetTracerHeading: "Cisco Packet Tracer Simulationen",
    packetTracerSubtitle: "Gelöste Netzwerktopologien in Cisco Packet Tracer aus dem Aufbaustudium (Rechnernetze & Cloud Computing) — gegliedert in Router, Switching & Routing (5 Labs), Drahtlose Netzwerke (7 Labs) und IoT — Internet der Dinge (1 Lab).",
    packetTracerFilterAll: "Alle Topologien",
    packetTracerFilterRouting: "Router, Switching & Routing",
    packetTracerFilterWireless: "Drahtlose Netzwerke",
    packetTracerFilterIot: "IoT — Internet der Dinge",
    packetTracerCableIot: "IoT-Spezialkabel (D0/D1/D2)",
    packetTracerCableWireless: "802.11 WLAN-Verbindung",
    packetTracerInspectorTitle: "Ausgewähltes Gerät",
    packetTracerInspectorHint: "Klicken Sie auf einen Router, Switch oder PC in der Topologie, um IP, VLAN und verbundene Schnittstellen anzuzeigen.",
    packetTracerCableStraight: "Gerades Patchkabel (Straight-Through)",
    packetTracerCableCrossover: "Crossover-Kabel",
    packetTracerCableTrunk: "802.1Q-Trunk-Verbindung",
    packetTracerTopologies: [
      {
            "id": "stp-challenge",
            "discipline": "routing",
            "code": "STP-CHALLENGE",
            "title": "Spanning Tree Protocol (STP) — S3 Root-Bridge-Wahl",
            "badge": "STP-Konvergenz • L2-Redundanz",
            "summary": "Verhindert Layer-2-Schleifen in einem Ring aus drei Switches (S1, S2 und S3), in dem S2 zunächst Root Bridge war. Durch Senken der STP-Priorität von S3 auf 4096 wird S3 zur Root Bridge ('This bridge is the root'), Link S1–S3 geht in Forwarding (FWD) und der Port an S1 Richtung S2 wechselt in Alternate Blocking (Altn BLK / gelbe LED).",
            "equipment": [
                  "3x Switch L2 2960",
                  "STP-Priorität 4096",
                  "Root Bridge S3",
                  "Blockierter Port S1 (Gelb)"
            ],
            "subnets": [
                  "VLAN 1 (IEEE 802.1D STP)"
            ],
            "zones": [
                  {
                        "label": "Konvergierter STP-Ring • Root Bridge: S3 (Priorität 4096)",
                        "sublabel": "S1–S3 Forwarding (FWD) • S1–S2 Blockiert an S1 (Altn BLK)",
                        "x": 120,
                        "y": 35,
                        "w": 680,
                        "h": 455,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "BID 32769:00E0.F947.5563",
                        "kind": "switch-l2",
                        "x": 260,
                        "y": 125,
                        "vlan": "Non-Root Bridge"
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "BID 32769:0001.42AC.AA64",
                        "kind": "switch-l2",
                        "x": 660,
                        "y": 125,
                        "vlan": "Non-Root Bridge"
                  },
                  {
                        "id": "s3",
                        "label": "S3 (Root)",
                        "sublabel": "ROOT • BID 4096:000A.F3C0.8A77",
                        "kind": "switch-l2",
                        "x": 460,
                        "y": 365,
                        "vlan": "Root Bridge (Priority 4096)"
                  }
            ],
            "links": [
                  {
                        "id": "s1-s2",
                        "from": "s1",
                        "to": "s2",
                        "fromPort": "BLK",
                        "toPort": "FWD",
                        "cable": "blocked",
                        "subnet": "Altn BLK @ S1"
                  },
                  {
                        "id": "s1-s3",
                        "from": "s1",
                        "to": "s3",
                        "fromPort": "Root FWD",
                        "toPort": "Desg FWD",
                        "cable": "straight",
                        "subnet": "Forwarding (FWD)"
                  },
                  {
                        "id": "s2-s3",
                        "from": "s2",
                        "to": "s3",
                        "fromPort": "Root FWD",
                        "toPort": "Desg FWD",
                        "cable": "straight",
                        "subnet": "Forwarding (FWD)"
                  }
            ],
            "cliOutput": "S3> enable\nS3# configure terminal\nS3(config)# spanning-tree vlan 1 priority 4096\nS3(config)# end\nS3# show spanning-tree\nVLAN0001\n  Spanning tree enabled protocol ieee\n  Root ID    Priority    4097\n             Address     000a.f3c0.8a77\n             This bridge is the root\n  Bridge ID  Priority    4097  (priority 4096 sys-id-ext 1)\n             Address     000a.f3c0.8a77",
            "verificationNotes": [
                  "S3: This bridge is the root",
                  "Link S1–S3: Forwarding (FWD)",
                  "Link S1–S2: Blockiert an S1 (Gelbe LED)"
            ]
      },
      {
            "id": "rot-lab-02",
            "discipline": "routing",
            "code": "ROT-LAB-02",
            "title": "Multi-Router Dynamisches OSPF & Inter-VLAN L3 Topologie",
            "badge": "Dynamisches OSPF-Routing",
            "summary": "Erweitert das Netz um die 1941-Router R2 und R3 und ersetzt statische Routen durch dynamisches OSPF zwischen dem L3-Switch 3560-24PS und den Routern (172.16.0.0/16, 10.0.0.0/8 und 192.168.40.0/24). Sichert automatischen Routenaustausch und Ende-zu-Ende-Erreichbarkeit zwischen VLAN 10, 20, 30 und den entfernten Subnetzen.",
            "equipment": [
                  "Switch L3 3560-24PS",
                  "3x Router 1941",
                  "9x Desktop-PCs",
                  "OSPF"
            ],
            "subnets": [
                  "192.168.10.0/24",
                  "192.168.20.0/24",
                  "192.168.30.0/24",
                  "172.16.0.0/16",
                  "10.0.0.0/8",
                  "192.168.40.0/24"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 • Ports F0/1–F0/8",
                        "sublabel": "SVI 192.168.10.1 • 192.168.10.0/24",
                        "x": 18,
                        "y": 235,
                        "w": 248,
                        "h": 250,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 • Ports F0/9–F0/16",
                        "sublabel": "SVI 192.168.20.1 • 192.168.20.0/24",
                        "x": 278,
                        "y": 275,
                        "w": 248,
                        "h": 225,
                        "accent": "cos"
                  },
                  {
                        "label": "VLAN 30 • Ports F0/17–F0/24",
                        "sublabel": "SVI 192.168.30.1 • 192.168.30.0/24",
                        "x": 538,
                        "y": 235,
                        "w": 248,
                        "h": 250,
                        "accent": "tan"
                  }
            ],
            "nodes": [
                  {
                        "id": "l3",
                        "label": "L3",
                        "ip": "172.16.0.1",
                        "sublabel": "3560-24PS • Routed Port G0/1",
                        "kind": "switch-l3",
                        "x": 360,
                        "y": 75,
                        "vlan": "SVI 10 / 20 / 30"
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.2 / 10.0.0.1",
                        "sublabel": "1941 • OSPF Area 0",
                        "kind": "router",
                        "x": 610,
                        "y": 75
                  },
                  {
                        "id": "r2",
                        "label": "R2",
                        "ip": "10.0.0.2 / 192.168.40.1",
                        "sublabel": "1941 • OSPF Area 0",
                        "kind": "router",
                        "x": 835,
                        "y": 75
                  },
                  {
                        "id": "r3",
                        "label": "R3",
                        "ip": "192.168.40.2",
                        "sublabel": "1941 • OSPF Area 0",
                        "kind": "router",
                        "x": 845,
                        "y": 295
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.10.10",
                        "kind": "pc",
                        "x": 60,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.10.20",
                        "kind": "pc",
                        "x": 142,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.10.30",
                        "kind": "pc",
                        "x": 224,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.20.10",
                        "kind": "pc",
                        "x": 320,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc5",
                        "label": "PC5",
                        "ip": "192.168.20.20",
                        "kind": "pc",
                        "x": 402,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc6",
                        "label": "PC6",
                        "ip": "192.168.20.30",
                        "kind": "pc",
                        "x": 484,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc7",
                        "label": "PC7",
                        "ip": "192.168.30.10",
                        "kind": "pc",
                        "x": 580,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc8",
                        "label": "PC8",
                        "ip": "192.168.30.20",
                        "kind": "pc",
                        "x": 662,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc9",
                        "label": "PC9",
                        "ip": "192.168.30.30",
                        "kind": "pc",
                        "x": 744,
                        "y": 315,
                        "vlan": "VLAN 30"
                  }
            ],
            "links": [
                  {
                        "id": "l3-r1",
                        "from": "l3",
                        "to": "r1",
                        "fromPort": "G0/1",
                        "toPort": "G0/0",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "r1-r2",
                        "from": "r1",
                        "to": "r2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "crossover",
                        "subnet": "10.0.0.0/8"
                  },
                  {
                        "id": "r2-r3",
                        "from": "r2",
                        "to": "r3",
                        "fromPort": "G0/0",
                        "toPort": "G0/0",
                        "cable": "crossover",
                        "subnet": "192.168.40.0/24"
                  },
                  {
                        "id": "l3-pc1",
                        "from": "l3",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc2",
                        "from": "l3",
                        "to": "pc2",
                        "fromPort": "F0/2",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc3",
                        "from": "l3",
                        "to": "pc3",
                        "fromPort": "F0/3",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc4",
                        "from": "l3",
                        "to": "pc4",
                        "fromPort": "F0/9",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc5",
                        "from": "l3",
                        "to": "pc5",
                        "fromPort": "F0/10",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc6",
                        "from": "l3",
                        "to": "pc6",
                        "fromPort": "F0/11",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc7",
                        "from": "l3",
                        "to": "pc7",
                        "fromPort": "F0/17",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc8",
                        "from": "l3",
                        "to": "pc8",
                        "fromPort": "F0/18",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc9",
                        "from": "l3",
                        "to": "pc9",
                        "fromPort": "F0/19",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "rot-lab-01",
            "discipline": "routing",
            "code": "ROT-LAB-01",
            "title": "Inter-VLAN-Switching & Punkt-zu-Punkt-Uplink",
            "badge": "L3-Switching & Routing",
            "summary": "Zentralisiert das Inter-VLAN-Routing (VLAN 10, 20 und 30) auf dem Multilayer-Switch 3560-24PS über SVIs (192.168.10.1, 192.168.20.1 und 192.168.30.1) und verbindet den gerouteten Port G0/1 (172.16.0.1) mit dem Gateway-Router 1941 (172.16.0.2). Validiert lokales Subnetz-Routing und Gateway-Weiterleitung.",
            "equipment": [
                  "Switch L3 3560-24PS",
                  "Router 1941",
                  "9x Desktop-PCs",
                  "SVI Inter-VLAN"
            ],
            "subnets": [
                  "192.168.10.0/24",
                  "192.168.20.0/24",
                  "192.168.30.0/24",
                  "172.16.0.0/16"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 • Ports F0/1–F0/8",
                        "sublabel": "SVI 192.168.10.1 • 192.168.10.0/24",
                        "x": 25,
                        "y": 235,
                        "w": 275,
                        "h": 250,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 • Ports F0/9–F0/16",
                        "sublabel": "SVI 192.168.20.1 • 192.168.20.0/24",
                        "x": 322,
                        "y": 275,
                        "w": 275,
                        "h": 225,
                        "accent": "cos"
                  },
                  {
                        "label": "VLAN 30 • Ports F0/17–F0/24",
                        "sublabel": "SVI 192.168.30.1 • 192.168.30.0/24",
                        "x": 620,
                        "y": 235,
                        "w": 275,
                        "h": 250,
                        "accent": "tan"
                  }
            ],
            "nodes": [
                  {
                        "id": "l3",
                        "label": "L3",
                        "ip": "172.16.0.1",
                        "sublabel": "3560-24PS • Routed Port G0/1",
                        "kind": "switch-l3",
                        "x": 455,
                        "y": 75,
                        "vlan": "SVI 10 / 20 / 30"
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.2",
                        "sublabel": "1941 • Gateway-Router",
                        "kind": "router",
                        "x": 790,
                        "y": 75
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.10.10",
                        "kind": "pc",
                        "x": 72,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.10.20",
                        "kind": "pc",
                        "x": 162,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.10.30",
                        "kind": "pc",
                        "x": 252,
                        "y": 315,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.20.10",
                        "kind": "pc",
                        "x": 370,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc5",
                        "label": "PC5",
                        "ip": "192.168.20.20",
                        "kind": "pc",
                        "x": 460,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc6",
                        "label": "PC6",
                        "ip": "192.168.20.30",
                        "kind": "pc",
                        "x": 550,
                        "y": 355,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc7",
                        "label": "PC7",
                        "ip": "192.168.30.10",
                        "kind": "pc",
                        "x": 668,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc8",
                        "label": "PC8",
                        "ip": "192.168.30.20",
                        "kind": "pc",
                        "x": 758,
                        "y": 315,
                        "vlan": "VLAN 30"
                  },
                  {
                        "id": "pc9",
                        "label": "PC9",
                        "ip": "192.168.30.30",
                        "kind": "pc",
                        "x": 848,
                        "y": 315,
                        "vlan": "VLAN 30"
                  }
            ],
            "links": [
                  {
                        "id": "l3-r1",
                        "from": "l3",
                        "to": "r1",
                        "fromPort": "G0/1",
                        "toPort": "G0/0",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "l3-pc1",
                        "from": "l3",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc2",
                        "from": "l3",
                        "to": "pc2",
                        "fromPort": "F0/2",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc3",
                        "from": "l3",
                        "to": "pc3",
                        "fromPort": "F0/3",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc4",
                        "from": "l3",
                        "to": "pc4",
                        "fromPort": "F0/9",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc5",
                        "from": "l3",
                        "to": "pc5",
                        "fromPort": "F0/10",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc6",
                        "from": "l3",
                        "to": "pc6",
                        "fromPort": "F0/11",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc7",
                        "from": "l3",
                        "to": "pc7",
                        "fromPort": "F0/17",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc8",
                        "from": "l3",
                        "to": "pc8",
                        "fromPort": "F0/18",
                        "cable": "straight"
                  },
                  {
                        "id": "l3-pc9",
                        "from": "l3",
                        "to": "pc9",
                        "fromPort": "F0/19",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "vlan-l2-lab",
            "discipline": "routing",
            "code": "VLAN-L2-LAB",
            "title": "Layer-2-VLAN-Segmentierung & 802.1Q-Trunk",
            "badge": "L2-VLAN & Trunking",
            "summary": "Trennt Layer-2-Broadcast-Domänen zwischen zwei 2960-Switches (S1 und S2), indem PC1 und PC3 VLAN10 (192.168.0.x) und PC2 und PC4 VLAN20 (172.16.0.x) zugeordnet werden. Ein 802.1Q-Trunk auf G0/1 überträgt beide VLANs bei strikter Trennung der Subnetze.",
            "equipment": [
                  "2x Switch L2 2960",
                  "4x Desktop-PCs",
                  "802.1Q Trunk G0/1"
            ],
            "subnets": [
                  "VLAN 10 (192.168.0.0/24)",
                  "VLAN 20 (172.16.0.0/16)"
            ],
            "zones": [
                  {
                        "label": "VLAN 10 (VLAN10)",
                        "sublabel": "192.168.0.1 ↔ 192.168.0.2",
                        "x": 55,
                        "y": 24,
                        "w": 810,
                        "h": 175,
                        "accent": "sin"
                  },
                  {
                        "label": "VLAN 20 (VLAN20)",
                        "sublabel": "172.16.0.1 ↔ 172.16.0.2",
                        "x": 55,
                        "y": 305,
                        "w": 810,
                        "h": 190,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 325,
                        "y": 250,
                        "vlan": "VLAN 10 & 20"
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 595,
                        "y": 250,
                        "vlan": "VLAN 10 & 20"
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.0.1",
                        "kind": "pc",
                        "x": 145,
                        "y": 92,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "172.16.0.1",
                        "kind": "pc",
                        "x": 145,
                        "y": 378,
                        "vlan": "VLAN 20"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.0.2",
                        "kind": "pc",
                        "x": 775,
                        "y": 92,
                        "vlan": "VLAN 10"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "172.16.0.2",
                        "kind": "pc",
                        "x": 775,
                        "y": 378,
                        "vlan": "VLAN 20"
                  }
            ],
            "links": [
                  {
                        "id": "s1-s2",
                        "from": "s1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "trunk",
                        "subnet": "802.1Q-Trunk (Crossover)"
                  },
                  {
                        "id": "s1-pc1",
                        "from": "s1",
                        "to": "pc1",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc2",
                        "from": "s1",
                        "to": "pc2",
                        "fromPort": "F0/23",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc3",
                        "from": "s2",
                        "to": "pc3",
                        "fromPort": "F0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc4",
                        "from": "s2",
                        "to": "pc4",
                        "fromPort": "F0/23",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "switching-lab",
            "discipline": "routing",
            "code": "LAB-SWITCHING",
            "title": "L2/L3-Frame-Weiterleitung & ARP/ICMP-PDU-Pfad",
            "badge": "L2/L3 & ARP-Topologie",
            "summary": "Verfolgt einen Ping von PC1 (192.168.1.1/24) zu PC3 (192.168.2.1/24) im Simulationsmodus über die Prüfpunkte A, B und C durch S1, R1 und S2. Zeigt die ARP-MAC/IP-Auflösung, Layer-2-Switching bis zum Gateway R1 sowie das Umschreiben der MAC-Adressen beim Wechsel ins Zielnetz.",
            "equipment": [
                  "2x Switch L2",
                  "1x Router R1",
                  "4x Desktop-PCs",
                  "ARP / ICMP"
            ],
            "subnets": [
                  "192.168.1.0/24",
                  "192.168.2.0/24"
            ],
            "zones": [
                  {
                        "label": "LAN-Segment A • 192.168.1.0/24",
                        "sublabel": "Gateway 192.168.1.254/24",
                        "x": 30,
                        "y": 24,
                        "w": 345,
                        "h": 472,
                        "accent": "sin"
                  },
                  {
                        "label": "LAN-Segment B • 192.168.2.0/24",
                        "sublabel": "Gateway 192.168.2.254/24",
                        "x": 545,
                        "y": 24,
                        "w": 345,
                        "h": 472,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.1.1/24",
                        "kind": "pc",
                        "x": 120,
                        "y": 185
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "192.168.1.2/24",
                        "kind": "pc",
                        "x": 120,
                        "y": 385
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2",
                        "kind": "switch-l2",
                        "x": 290,
                        "y": 265
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "192.168.1.254 | .2.254",
                        "sublabel": "Inter-LAN-Gateway",
                        "kind": "router",
                        "x": 460,
                        "y": 265
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2",
                        "kind": "switch-l2",
                        "x": 630,
                        "y": 265
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "192.168.2.1/24",
                        "kind": "pc",
                        "x": 800,
                        "y": 185
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "192.168.2.2/24",
                        "kind": "pc",
                        "x": 800,
                        "y": 385
                  },
                  {
                        "id": "pdu-a",
                        "label": "PDU [A]",
                        "sublabel": "Punkt A (Quelle)",
                        "kind": "packet",
                        "x": 120,
                        "y": 62
                  },
                  {
                        "id": "pdu-b",
                        "label": "PDU [B]",
                        "sublabel": "Punkt B (Transit S1)",
                        "kind": "packet",
                        "x": 290,
                        "y": 118
                  },
                  {
                        "id": "pdu-c",
                        "label": "PDU [C]",
                        "sublabel": "Punkt C (Transit S2)",
                        "kind": "packet",
                        "x": 630,
                        "y": 118
                  }
            ],
            "links": [
                  {
                        "id": "pc1-s1",
                        "from": "pc1",
                        "to": "s1",
                        "cable": "straight"
                  },
                  {
                        "id": "pc2-s1",
                        "from": "pc2",
                        "to": "s1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-r1",
                        "from": "s1",
                        "to": "r1",
                        "cable": "straight",
                        "subnet": "192.168.1.254/24"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "cable": "straight",
                        "subnet": "192.168.2.254/24"
                  },
                  {
                        "id": "s2-pc3",
                        "from": "s2",
                        "to": "pc3",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-pc4",
                        "from": "s2",
                        "to": "pc4",
                        "cable": "straight"
                  }
            ]
      },
      {
            "id": "rsf-lab-07",
            "discipline": "wireless",
            "code": "RSF-LAB-07",
            "title": "Enterprise-WLAN mit WLC 3504, Lightweight AP, RADIUS & Isolations-ACL",
            "badge": "WLC • CAPWAP • RADIUS • ACL",
            "summary": "Vollständige Enterprise-WLAN-Architektur: Catalyst 3560-24PS PoE L3-Switch mit 802.1Q-Trunks (F0/22–F0/24) für VLAN 005 (Daten 192.168.5.0/24) und VLAN 200 (Management 192.168.200.0/24), 1941-Router (R1) mit Subinterfaces G0/1.5 und G0/1.200, DHCP für WLAN-Clients, RADIUS-Server (172.16.0.2/24, Key controladora1234), WLC 3504 mit CAPWAP-LAP und ACL zur Isolation des Steuerungsnetzes.",
            "equipment": [
                  "WLC 3504",
                  "LAP-PT (PoE)",
                  "Switch L3 3560-24PS",
                  "Router 1941",
                  "Server RADIUS",
                  "2x Laptop"
            ],
            "subnets": [
                  "VLAN 005: 192.168.5.0/24",
                  "VLAN 200: 192.168.200.0/24",
                  "AAA: 172.16.0.0/24"
            ],
            "zones": [
                  {
                        "label": "VLAN 200 • Management / Control Plane (192.168.200.0/24)",
                        "sublabel": "SVI 192.168.200.100 • ADMIN .200 • WLC .254",
                        "x": 270,
                        "y": 14,
                        "w": 630,
                        "h": 232,
                        "accent": "gold"
                  },
                  {
                        "label": "VLAN 005 • Wireless Data Plane (192.168.5.0/24)",
                        "sublabel": "Gateway R1 G0/1.5 (192.168.5.1) • R1 DHCP • Isolation ACL",
                        "x": 270,
                        "y": 256,
                        "w": 630,
                        "h": 252,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "radius",
                        "label": "RADIUS",
                        "ip": "172.16.0.2/24",
                        "sublabel": "AAA Server • Secret: controladora1234",
                        "kind": "server",
                        "x": 125,
                        "y": 65
                  },
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "172.16.0.1/24",
                        "sublabel": "G0/0 .0.1 | G0/1.5 .5.1 | G0/1.200 .200.1",
                        "kind": "router",
                        "x": 125,
                        "y": 255,
                        "vlan": "Sub G0/1.5 & G0/1.200"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "ip": "SVI 192.168.200.100/24",
                        "sublabel": "3560-24PS PoE • SVI .200.100 • Trunks F0/22-24",
                        "kind": "switch-l3",
                        "x": 535,
                        "y": 118,
                        "vlan": "VLAN 005 & 200"
                  },
                  {
                        "id": "admin",
                        "label": "ADMIN",
                        "ip": "192.168.200.200/24",
                        "sublabel": "Admin Workstation • VLAN 200 (F0/1)",
                        "kind": "pc",
                        "x": 360,
                        "y": 42,
                        "vlan": "VLAN 200"
                  },
                  {
                        "id": "wlc",
                        "label": "WLC",
                        "ip": "192.168.200.254/24",
                        "sublabel": "WLC 3504 • LAP DHCP Scope",
                        "kind": "wlc",
                        "x": 775,
                        "y": 118,
                        "vlan": "VLAN 200"
                  },
                  {
                        "id": "lap",
                        "label": "LAP",
                        "ip": "DHCP WLC (.200.x)",
                        "sublabel": "LAP-PT • PoE Powered (F0/24)",
                        "kind": "ap",
                        "x": 405,
                        "y": 315,
                        "vlan": "CAPWAP Tunnel"
                  },
                  {
                        "id": "client1",
                        "label": "CLIENT",
                        "ip": "DHCP R1 (192.168.5.x)",
                        "sublabel": "R1 DHCP (192.168.5.x) • WPA2-Enterprise",
                        "kind": "pc",
                        "x": 650,
                        "y": 285,
                        "vlan": "VLAN 005"
                  },
                  {
                        "id": "client2",
                        "label": "CLIENT2",
                        "ip": "DHCP R1 (192.168.5.x)",
                        "sublabel": "R1 DHCP (192.168.5.x) • WPA2-Enterprise",
                        "kind": "pc",
                        "x": 785,
                        "y": 365,
                        "vlan": "VLAN 005"
                  }
            ],
            "links": [
                  {
                        "id": "rad-r1",
                        "from": "radius",
                        "to": "r1",
                        "fromPort": "Fa0",
                        "toPort": "G0/0",
                        "cable": "crossover",
                        "subnet": "172.16.0.0/24"
                  },
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/1",
                        "toPort": "F0/22",
                        "cable": "trunk",
                        "subnet": "802.1Q (.5 & .200)"
                  },
                  {
                        "id": "s1-adm",
                        "from": "s1",
                        "to": "admin",
                        "fromPort": "F0/1",
                        "toPort": "Fa0",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-wlc",
                        "from": "s1",
                        "to": "wlc",
                        "fromPort": "F0/23",
                        "toPort": "Gi1",
                        "cable": "crossover",
                        "subnet": "Trunk 802.1Q"
                  },
                  {
                        "id": "s1-lap",
                        "from": "s1",
                        "to": "lap",
                        "fromPort": "F0/24",
                        "toPort": "Gi0",
                        "cable": "trunk",
                        "subnet": "PoE + Trunk"
                  },
                  {
                        "id": "lap-c1",
                        "from": "lap",
                        "to": "client1",
                        "cable": "wireless",
                        "subnet": "WPA2-Enterprise"
                  },
                  {
                        "id": "lap-c2",
                        "from": "lap",
                        "to": "client2",
                        "cable": "wireless",
                        "subnet": "802.1X / RADIUS"
                  }
            ],
            "cliOutput": "R1(config)# interface g0/1.5\nR1(config-subif)# encapsulation dot1Q 5\nR1(config-subif)# ip address 192.168.5.1 255.255.255.0\nR1(config-subif)# ip access-group BLOQUEIA_CONTROLE in\nR1(config)# interface g0/1.200\nR1(config-subif)# encapsulation dot1Q 200\nR1(config-subif)# ip address 192.168.200.1 255.255.255.0\nR1(config)# access-list 101 deny ip 192.168.5.0 0.0.0.255 192.168.200.0 0.0.0.255\nR1(config)# access-list 101 permit ip any any",
            "verificationNotes": [
                  "WLC 3504 (192.168.200.254) bound to LAP over CAPWAP",
                  "WPA2-Enterprise authentication backed by RADIUS (172.16.0.2)",
                  "Inbound ACL on G0/1.5 isolates CLIENT/CLIENT2 from VLAN 200 (ADMIN/WLC)"
            ]
      },
      {
            "id": "rsf-lab-radius",
            "discipline": "wireless",
            "code": "RSF-LAB-RADIUS",
            "title": "Enterprise-WLAN mit WPA2-Enterprise-Authentifizierung & RADIUS-Server",
            "badge": "WPA2-Enterprise • 802.1X / AES",
            "summary": "Zentralisierte AAA-WLAN-Bereitstellung: Wireless Router WR (10.1.1.1/24) ausschließlich auf 2,4 GHz (5 GHz deaktiviert), SSID 'UTFPR' mit WPA2-Enterprise (AES), DHCP ab 10.1.1.11 (100 Hosts) und GigabitEthernet-Uplink über Switch 2960 zum RADIUS-Server (10.1.1.10/24, Secret 'classe') für SM1, SM2 und TB1.",
            "equipment": [
                  "Home Router (WR)",
                  "Switch 2960",
                  "Server RADIUS",
                  "2x Smartphone",
                  "1x Tablet"
            ],
            "subnets": [
                  "10.1.1.0/24 (DHCP .11–.110)",
                  "SSID: UTFPR (2.4 GHz • WPA2-Enterprise AES)"
            ],
            "zones": [
                  {
                        "label": "2.4 GHz WLAN • SSID: UTFPR • WPA2-Enterprise (AES)",
                        "sublabel": "802.1X Auth via RADIUS (Secret: classe) • DHCP 10.1.1.11+",
                        "x": 30,
                        "y": 28,
                        "w": 465,
                        "h": 465,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "sm1",
                        "label": "SM1",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 92,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "sm2",
                        "label": "SM2",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 240,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "tb1",
                        "label": "TB1",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "DHCP Client • 802.1X Profile",
                        "kind": "mobile",
                        "x": 125,
                        "y": 388,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "wr",
                        "label": "WR",
                        "ip": "10.1.1.1/24",
                        "sublabel": "Home Router • LAN 10.1.1.1/24 • Gi",
                        "kind": "wireless-router",
                        "x": 375,
                        "y": 240,
                        "vlan": "SSID: UTFPR (2.4 GHz)"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960 • GigabitEthernet Uplink",
                        "kind": "switch-l2",
                        "x": 595,
                        "y": 240
                  },
                  {
                        "id": "radius",
                        "label": "RADIUS",
                        "ip": "10.1.1.10/24",
                        "sublabel": "RADIUS • Secret: classe",
                        "kind": "server",
                        "x": 765,
                        "y": 240
                  }
            ],
            "links": [
                  {
                        "id": "sm1-wr",
                        "from": "sm1",
                        "to": "wr",
                        "cable": "wireless",
                        "subnet": "WPA2-Enterprise"
                  },
                  {
                        "id": "sm2-wr",
                        "from": "sm2",
                        "to": "wr",
                        "cable": "wireless",
                        "subnet": "802.1X AES"
                  },
                  {
                        "id": "tb1-wr",
                        "from": "tb1",
                        "to": "wr",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-s1",
                        "from": "wr",
                        "to": "s1",
                        "fromPort": "Gi",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "10.1.1.0/24"
                  },
                  {
                        "id": "s1-rad",
                        "from": "s1",
                        "to": "radius",
                        "fromPort": "G0/2",
                        "toPort": "Fa0",
                        "cable": "straight"
                  }
            ],
            "verificationNotes": [
                  "2.4 GHz radio active with SSID UTFPR; 5 GHz bands disabled",
                  "RADIUS (10.1.1.10) validating individual credentials for SM1, SM2, and TB1",
                  "GigabitEthernet uplink between WR and S1 + DHCP 10.1.1.11/24 verified"
            ]
      },
      {
            "id": "rsf-lab-05",
            "discipline": "wireless",
            "code": "RSF-LAB-05",
            "title": "Hybrides LAN/WLAN-Netzwerk mit Home Router, DHCP & WLAN-Profilen",
            "badge": "WPA2-Personal AES • Hybrid LAN/WLAN",
            "summary": "Integration von verkabelten und drahtlosen Clients in 192.168.0.0/24: Home Router WR (192.168.0.1/24) mit SSID 'UTFPR' auf 2,4 GHz und WPA2-Personal (AES, Passwort Classe2500), DHCP ab 192.168.0.100, GigabitEthernet-Uplink zu S1, statische IP auf Admin-PC1 (192.168.0.5/24) sowie DHCP auf PC2, L1, L2, CEL1 und TBL1.",
            "equipment": [
                  "Home Router (WR)",
                  "Switch 2960",
                  "2x Desktop PC",
                  "2x Laptop",
                  "Smartphone & Tablet"
            ],
            "subnets": [
                  "192.168.0.0/24 (DHCP .100–.149)",
                  "SSID: UTFPR (2.4 GHz • WPA2-PSK AES)"
            ],
            "zones": [
                  {
                        "label": "Wired Segment • Switch 2960 (Gigabit Uplink)",
                        "sublabel": "PC1 Static 192.168.0.5/24 • PC2 via DHCP",
                        "x": 25,
                        "y": 175,
                        "w": 415,
                        "h": 325,
                        "accent": "sin"
                  },
                  {
                        "label": "2.4 GHz WLAN • SSID: UTFPR • WPA2-Personal (AES)",
                        "sublabel": "Gateway 192.168.0.1/24 • DHCP 192.168.0.100 (50 hosts)",
                        "x": 460,
                        "y": 24,
                        "w": 435,
                        "h": 476,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "wr",
                        "label": "WR",
                        "ip": "192.168.0.1/24",
                        "sublabel": "Home Router • Gateway 192.168.0.1/24",
                        "kind": "wireless-router",
                        "x": 555,
                        "y": 92,
                        "vlan": "SSID: UTFPR (2.4 GHz)"
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960 • GigabitEthernet Port",
                        "kind": "switch-l2",
                        "x": 335,
                        "y": 250
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "192.168.0.5/24",
                        "sublabel": "Admin PC • Static IP",
                        "kind": "pc",
                        "x": 125,
                        "y": 235
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wired DHCP Client",
                        "kind": "pc",
                        "x": 125,
                        "y": 385
                  },
                  {
                        "id": "cel1",
                        "label": "CEL1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "mobile",
                        "x": 785,
                        "y": 82
                  },
                  {
                        "id": "l1",
                        "label": "L1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "pc",
                        "x": 785,
                        "y": 185
                  },
                  {
                        "id": "l2",
                        "label": "L2",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "pc",
                        "x": 785,
                        "y": 290
                  },
                  {
                        "id": "tbl1",
                        "label": "TBL1",
                        "ip": "DHCP (.100+)",
                        "sublabel": "Wireless Profile • DHCP",
                        "kind": "mobile",
                        "x": 785,
                        "y": 395
                  }
            ],
            "links": [
                  {
                        "id": "wr-s1",
                        "from": "wr",
                        "to": "s1",
                        "fromPort": "Gi",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc1",
                        "from": "s1",
                        "to": "pc1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-pc2",
                        "from": "s1",
                        "to": "pc2",
                        "cable": "straight"
                  },
                  {
                        "id": "wr-cel1",
                        "from": "wr",
                        "to": "cel1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK AES"
                  },
                  {
                        "id": "wr-l1",
                        "from": "wr",
                        "to": "l1",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-l2",
                        "from": "wr",
                        "to": "l2",
                        "cable": "wireless"
                  },
                  {
                        "id": "wr-tbl1",
                        "from": "wr",
                        "to": "tbl1",
                        "cable": "wireless"
                  }
            ],
            "verificationNotes": [
                  "Administrative PC1 configured with static IP 192.168.0.5/24 on S1 (Gi)",
                  "L1 and L2 with saved wireless profiles; PC2, CEL1, and TBL1 via DHCP (.100+)",
                  "End-to-end reachability verified across wired and wireless clients"
            ]
      },
      {
            "id": "rsf-lab-04",
            "discipline": "wireless",
            "code": "RSF-LAB-04",
            "title": "Inter-BSS-Routing (UTFPR & POSREDES) mit Dual-DHCP-Pools",
            "badge": "Multi-BSS • DHCP Pools • Inter-BSS",
            "summary": "Geroutete Multi-BSS-Topologie: 1941-Router (R1) mit 10.0.0.1/8 (G0/0) und 172.16.0.1/16 (G0/1) sowie zwei DHCP-Pools. AP1 sendet 'UTFPR' (WPA2-PSK: classersf) für PC1/PC2 (Profil BSS-1) und AP2 sendet 'POSREDES' (WPA2-PSK: redes1414) für PC3/PC4 (Profil BSS-2) mit aktivem Inter-BSS-Routing.",
            "equipment": [
                  "Router 1941 (R1)",
                  "2x Switch 2960",
                  "2x AP-PT",
                  "4x Laptop (WPC300N)"
            ],
            "subnets": [
                  "BSS-1 (UTFPR): 10.0.0.0/8",
                  "BSS-2 (POSREDES): 172.16.0.0/16"
            ],
            "zones": [
                  {
                        "label": "BSS-1 • SSID: UTFPR (WPA2-PSK: classersf)",
                        "sublabel": "Subnet 10.0.0.0/8 • Gateway R1 G0/0 (10.0.0.1)",
                        "x": 30,
                        "y": 212,
                        "w": 415,
                        "h": 290,
                        "accent": "tan"
                  },
                  {
                        "label": "BSS-2 • SSID: POSREDES (WPA2-PSK: redes1414)",
                        "sublabel": "Subnet 172.16.0.0/16 • Gateway R1 G0/1 (172.16.0.1)",
                        "x": 475,
                        "y": 212,
                        "w": 415,
                        "h": 290,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "r1",
                        "label": "R1",
                        "ip": "10.0.0.1 | 172.16.0.1",
                        "sublabel": "1941 • Dual DHCP Pools",
                        "kind": "router",
                        "x": 460,
                        "y": 52
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch 2960",
                        "kind": "switch-l2",
                        "x": 237,
                        "y": 145
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch 2960",
                        "kind": "switch-l2",
                        "x": 682,
                        "y": 145
                  },
                  {
                        "id": "ap1",
                        "label": "AP1",
                        "sublabel": "AP-PT • SSID: UTFPR",
                        "kind": "ap",
                        "x": 237,
                        "y": 258,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "ap2",
                        "label": "AP2",
                        "sublabel": "AP-PT • SSID: POSREDES",
                        "kind": "ap",
                        "x": 682,
                        "y": 258,
                        "vlan": "SSID: POSREDES"
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "ip": "DHCP (10.0.0.x)",
                        "sublabel": "Profile: BSS-1 • DHCP 10.x",
                        "kind": "pc",
                        "x": 132,
                        "y": 385,
                        "vlan": "BSS-1"
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "ip": "DHCP (10.0.0.x)",
                        "sublabel": "Profile: BSS-1 • DHCP 10.x",
                        "kind": "pc",
                        "x": 342,
                        "y": 385,
                        "vlan": "BSS-1"
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "ip": "DHCP (172.16.0.x)",
                        "sublabel": "Profile: BSS-2 • DHCP 172.16.x",
                        "kind": "pc",
                        "x": 577,
                        "y": 385,
                        "vlan": "BSS-2"
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "ip": "DHCP (172.16.0.x)",
                        "sublabel": "Profile: BSS-2 • DHCP 172.16.x",
                        "kind": "pc",
                        "x": 787,
                        "y": 385,
                        "vlan": "BSS-2"
                  }
            ],
            "links": [
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/0",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "10.0.0.0/8"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "straight",
                        "subnet": "172.16.0.0/16"
                  },
                  {
                        "id": "s1-ap1",
                        "from": "s1",
                        "to": "ap1",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-ap2",
                        "from": "s2",
                        "to": "ap2",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "ap1-pc1",
                        "from": "ap1",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap1-pc2",
                        "from": "ap1",
                        "to": "pc2",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc3",
                        "from": "ap2",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap2-pc4",
                        "from": "ap2",
                        "to": "pc4",
                        "cable": "wireless"
                  }
            ],
            "cliOutput": "R1(config)# ip dhcp excluded-address 10.0.0.1\nR1(config)# ip dhcp pool BSS1_UTFPR\nR1(dhcp-config)# network 10.0.0.0 255.0.0.0\nR1(dhcp-config)# default-router 10.0.0.1\nR1(config)# ip dhcp excluded-address 172.16.0.1\nR1(config)# ip dhcp pool BSS2_POSREDES\nR1(dhcp-config)# network 172.16.0.0 255.255.0.0\nR1(dhcp-config)# default-router 172.16.0.1",
            "verificationNotes": [
                  "PC Wireless profiles saved as 'BSS-1' (PC1/PC2) and 'BSS-2' (PC3/PC4)",
                  "Dual DHCP pools active on R1 with gateway addresses excluded",
                  "Inter-BSS routing validated between 10.0.0.0/8 and 172.16.0.0/16"
            ]
      },
      {
            "id": "rsf-lab-03",
            "discipline": "wireless",
            "code": "RSF-LAB-03",
            "title": "Physische Multi-AP-Topologie & WLAN-Modul-Umbau an Laptops",
            "badge": "802.11 Physical Layer • Multi-AP",
            "summary": "Physischer Aufbau einer Dual-AP-Topologie (AP1 und AP2) an 2960-Switches (S1, S2) und 1941-Router (R1) über G0/0, G0/1 und G0/2 sowie Austausch der Ethernet-Module gegen WLAN-Adapter in allen vier Laptops (PC1–PC4).",
            "equipment": [
                  "Router 1941 (R1)",
                  "2x Switch 2960",
                  "2x AP-PT",
                  "4x Laptop (Wi-Fi NIC)"
            ],
            "subnets": [
                  "802.11 Physical & Link Layer (Pre-Addressing)"
            ],
            "zones": [
                  {
                        "label": "Multi-AP Physical Infrastructure • Cabling & Wireless NICs",
                        "sublabel": "R1 (1941) ↔ S1/S2 (2960) ↔ AP1/AP2 (AP-PT) ↔ PC1–PC4 (Wi-Fi NIC)",
                        "x": 40,
                        "y": 22,
                        "w": 840,
                        "h": 480,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "r1",
                        "label": "R1",
                        "sublabel": "Router 1941 (Physical Baseline)",
                        "kind": "router",
                        "x": 460,
                        "y": 62
                  },
                  {
                        "id": "s1",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 265,
                        "y": 162
                  },
                  {
                        "id": "s2",
                        "label": "S2",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 655,
                        "y": 162
                  },
                  {
                        "id": "ap1",
                        "label": "AP1",
                        "sublabel": "AP-PT (Port 0)",
                        "kind": "ap",
                        "x": 265,
                        "y": 268
                  },
                  {
                        "id": "ap2",
                        "label": "AP2",
                        "sublabel": "AP-PT (Port 0)",
                        "kind": "ap",
                        "x": 655,
                        "y": 268
                  },
                  {
                        "id": "pc1",
                        "label": "PC1",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 150,
                        "y": 390
                  },
                  {
                        "id": "pc2",
                        "label": "PC2",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 356,
                        "y": 390
                  },
                  {
                        "id": "pc3",
                        "label": "PC3",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 563,
                        "y": 390
                  },
                  {
                        "id": "pc4",
                        "label": "PC4",
                        "sublabel": "Laptop • Wireless Module Installed",
                        "kind": "pc",
                        "x": 770,
                        "y": 390
                  }
            ],
            "links": [
                  {
                        "id": "r1-s1",
                        "from": "r1",
                        "to": "s1",
                        "fromPort": "G0/0",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "r1-s2",
                        "from": "r1",
                        "to": "s2",
                        "fromPort": "G0/1",
                        "toPort": "G0/1",
                        "cable": "straight"
                  },
                  {
                        "id": "s1-ap1",
                        "from": "s1",
                        "to": "ap1",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "s2-ap2",
                        "from": "s2",
                        "to": "ap2",
                        "fromPort": "G0/2",
                        "toPort": "Port 0",
                        "cable": "straight"
                  },
                  {
                        "id": "ap1-pc1",
                        "from": "ap1",
                        "to": "pc1",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap1-pc2",
                        "from": "ap1",
                        "to": "pc2",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc3",
                        "from": "ap2",
                        "to": "pc3",
                        "cable": "wireless"
                  },
                  {
                        "id": "ap2-pc4",
                        "from": "ap2",
                        "to": "pc4",
                        "cable": "wireless"
                  }
            ],
            "verificationNotes": [
                  "Structured cabling verified on ports G0/0, G0/1, and G0/2 across R1, S1, and S2",
                  "Wired Ethernet NICs swapped for wireless modules in all 4 laptops",
                  "Active RF association with AP1/AP2 prepared as baseline for Lab 04"
            ]
      },
      {
            "id": "rsf-lab-02",
            "discipline": "wireless",
            "code": "RSF-LAB-02",
            "title": "Infrastrukturmodus mit WPA2-Personal, WLAN-Profilen & Gateway",
            "badge": "WPA2-PSK • Wireless Profiles • Gateway",
            "summary": "Ausbau zum gerouteten Infrastrukturmodus mit 2960-Switch und 1941-Gateway-Router (192.168.1.254/24), SSID 'UTFPR' mit WPA2-Personal (classersf) am AP-PT und gespeicherten PC-Wireless-Profilen auf PC-1, PC-2 und PC-3.",
            "equipment": [
                  "Router 1941 (Gateway)",
                  "Switch 2960",
                  "AP-PT",
                  "3x Desktop PC (WPC300N)"
            ],
            "subnets": [
                  "192.168.1.0/24 (Gateway .254 • SSID: UTFPR)"
            ],
            "zones": [
                  {
                        "label": "Infrastructure BSS • SSID: UTFPR • WPA2-Personal (classersf)",
                        "sublabel": "Subnet 192.168.1.0/24 • Gateway 192.168.1.254",
                        "x": 65,
                        "y": 170,
                        "w": 790,
                        "h": 330,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "gw",
                        "label": "GATEWAY",
                        "ip": "192.168.1.254/24",
                        "sublabel": "Router 1941 • Gateway",
                        "kind": "router",
                        "x": 710,
                        "y": 68
                  },
                  {
                        "id": "sw",
                        "label": "S1",
                        "sublabel": "Switch L2 2960",
                        "kind": "switch-l2",
                        "x": 460,
                        "y": 68
                  },
                  {
                        "id": "ap",
                        "label": "AP-PT",
                        "sublabel": "AP-PT • SSID: UTFPR (WPA2-PSK)",
                        "kind": "ap",
                        "x": 460,
                        "y": 222,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc1",
                        "label": "PC-1",
                        "ip": "192.168.1.1/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 195,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc2",
                        "label": "PC-2",
                        "ip": "192.168.1.2/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 460,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  },
                  {
                        "id": "pc3",
                        "label": "PC-3",
                        "ip": "192.168.1.3/24",
                        "sublabel": "Saved PC Wireless Profile",
                        "kind": "pc",
                        "x": 725,
                        "y": 385,
                        "vlan": "SSID: UTFPR"
                  }
            ],
            "links": [
                  {
                        "id": "sw-gw",
                        "from": "sw",
                        "to": "gw",
                        "cable": "straight",
                        "subnet": "192.168.1.254/24"
                  },
                  {
                        "id": "sw-ap",
                        "from": "sw",
                        "to": "ap",
                        "cable": "straight"
                  },
                  {
                        "id": "ap-pc1",
                        "from": "ap",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap-pc2",
                        "from": "ap",
                        "to": "pc2",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  },
                  {
                        "id": "ap-pc3",
                        "from": "ap",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "WPA2-PSK"
                  }
            ],
            "verificationNotes": [
                  "AP configured with SSID 'UTFPR' and WPA2-Personal (classersf)",
                  "Persistent connection profiles saved via PC Wireless > Profiles on all 3 PCs",
                  "End-to-end connectivity verified from wireless hosts to gateway 192.168.1.254"
            ]
      },
      {
            "id": "rsf-lab-01",
            "discipline": "wireless",
            "code": "RSF-LAB-01",
            "title": "Basis-Funkzelle (BSS) mit WLAN-Modulen & Statischer IPv4-Adressierung",
            "badge": "Basic BSS • Static Wireless0",
            "summary": "Erste Wireless-BSS-Zelle im Packet Tracer mit AP-PT und drei Desktop-PCs (PC-1, PC-2, PC-3) mit WLAN-Modulen, statischer IPv4-Konfiguration (192.168.1.1–.3/24) und Standard-Gateway 192.168.1.254.",
            "equipment": [
                  "AP-PT",
                  "3x Desktop PC",
                  "3x Wireless0 NIC"
            ],
            "subnets": [
                  "192.168.1.0/24 (Static .1–.3)"
            ],
            "zones": [
                  {
                        "label": "Basic Service Set (BSS) • Subnet 192.168.1.0/24",
                        "sublabel": "Intra-BSS Communication via AP-PT • Default Gateway: 192.168.1.254",
                        "x": 75,
                        "y": 35,
                        "w": 770,
                        "h": 455,
                        "accent": "sin"
                  }
            ],
            "nodes": [
                  {
                        "id": "ap",
                        "label": "PONTO DE ACESSO",
                        "sublabel": "AP-PT • Access Point",
                        "kind": "ap",
                        "x": 460,
                        "y": 125
                  },
                  {
                        "id": "pc1",
                        "label": "PC-1",
                        "ip": "192.168.1.1/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 195,
                        "y": 360
                  },
                  {
                        "id": "pc2",
                        "label": "PC-2",
                        "ip": "192.168.1.2/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 460,
                        "y": 360
                  },
                  {
                        "id": "pc3",
                        "label": "PC-3",
                        "ip": "192.168.1.3/24",
                        "sublabel": "Static Wireless0 • GW .254",
                        "kind": "pc",
                        "x": 725,
                        "y": 360
                  }
            ],
            "links": [
                  {
                        "id": "ap-pc1",
                        "from": "ap",
                        "to": "pc1",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  },
                  {
                        "id": "ap-pc2",
                        "from": "ap",
                        "to": "pc2",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  },
                  {
                        "id": "ap-pc3",
                        "from": "ap",
                        "to": "pc3",
                        "cable": "wireless",
                        "subnet": "802.11 RF"
                  }
            ],
            "verificationNotes": [
                  "Wireless NIC installed across all 3 desktop workstations",
                  "IPv4, 255.255.255.0 mask, and 192.168.1.254 gateway persisted on Wireless0",
                  "ICMP ping reachability validated among PC-1, PC-2, and PC-3"
            ]
      },
      {
            "id": "iot-lab-04-mqtt",
            "discipline": "iot",
            "code": "IOT-LAB-04",
            "title": "IoT-Architektur mit MCU-PT Mikrocontroller, MQTT-Broker & Klimaregelung",
            "badge": "MQTT TCP/1883 • Pub/Sub IoT",
            "summary": "End-to-End-IoT-Publish/Subscribe-Architektur in Cisco Packet Tracer (UTFPR-Labor 04): WLAN-Router WRT300N mit SSID 'RedeUTFPR' und DHCP, Server-PT (192.168.0.10/24) als MQTT-Broker (TCP 1883), MCU-PT Mikrocontroller mit Python-MQTT-Client zur Temperaturmessung an IoT0 (D0) alle ≤ 5000 ms mittels Valor_em_Celsius = float((Valor_Lido / 1024.0) * 200.0 - 100.0), Smartphone0 (192.168.0.105/24) als MQTT-Subscriber sowie ein isolierter lokaler Regelkreis (Thermostat IoT3 bei 21°C steuert Klimaanlage IoT1 an D2 und Heizung IoT2 an D1 über IoT-Kabel ohne WLAN-Anbindung).",
            "equipment": [
                  "WRT300N Wireless Router",
                  "Server-PT (MQTT Broker)",
                  "MCU-PT (Python Client)",
                  "Temperatursensor (IoT0)",
                  "Thermostat (IoT3) + Klima (IoT1) + Heizung (IoT2)",
                  "Smartphone-PT (MQTT Client)"
            ],
            "subnets": [
                  "192.168.0.0/24 (DHCP + Statisch .10)",
                  "SSID: RedeUTFPR • MQTT TCP/1883"
            ],
            "zones": [
                  {
                        "label": "Isolierter Lokaler IoT-Regelkreis (Ohne WLAN)",
                        "sublabel": "IoT-Kabel • Thermostat IoT3 (21°C) → Klima (D2) & Heizung (D1)",
                        "x": 60,
                        "y": 14,
                        "w": 800,
                        "h": 154,
                        "accent": "gold"
                  },
                  {
                        "label": "WLAN SSID: RedeUTFPR • MQTT Pub/Sub-Architektur (TCP 1883)",
                        "sublabel": "Publisher: MCU0 (Python ≤ 5000 ms) → Broker: Server0 (.10) → Subscriber: Smartphone0 (.105)",
                        "x": 25,
                        "y": 182,
                        "w": 870,
                        "h": 326,
                        "accent": "cos"
                  }
            ],
            "nodes": [
                  {
                        "id": "ac",
                        "label": "Air Conditioner (IoT1)",
                        "sublabel": "Kühlung (D0 ↔ D2)",
                        "kind": "ac",
                        "x": 175,
                        "y": 58
                  },
                  {
                        "id": "thermostat",
                        "label": "Thermostat (IoT3)",
                        "sublabel": "Sollwert: 21°C • D1/D2-Steuerung",
                        "kind": "thermostat",
                        "x": 460,
                        "y": 58
                  },
                  {
                        "id": "furnace",
                        "label": "Furnace (IoT2)",
                        "sublabel": "Heizung (D0 ↔ D1)",
                        "kind": "furnace",
                        "x": 745,
                        "y": 58
                  },
                  {
                        "id": "server",
                        "label": "Server0 (MQTT Broker)",
                        "ip": "192.168.0.10/24",
                        "sublabel": "MQTT Broker (1.3) • TCP 1883 • GW .1",
                        "kind": "server",
                        "x": 460,
                        "y": 225,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "sensor",
                        "label": "Temperature Sensor (IoT0)",
                        "sublabel": "Analog-Temp. → D0 (≤ 5000 ms)",
                        "kind": "sensor",
                        "x": 125,
                        "y": 345
                  },
                  {
                        "id": "mcu",
                        "label": "MCU0 (MCU-PT)",
                        "ip": "DHCP (192.168.0.x)",
                        "sublabel": "WLAN-Modul • Python MQTT Client",
                        "kind": "mcu",
                        "x": 310,
                        "y": 345,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "wrt",
                        "label": "Wireless Router0",
                        "ip": "192.168.0.1/24",
                        "sublabel": "WRT300N • SSID: RedeUTFPR • DHCP",
                        "kind": "wireless-router",
                        "x": 535,
                        "y": 395,
                        "vlan": "SSID: RedeUTFPR"
                  },
                  {
                        "id": "smartphone",
                        "label": "Smartphone0",
                        "ip": "192.168.0.105/24",
                        "sublabel": "MQTT Client App • Subscriber",
                        "kind": "mobile",
                        "x": 785,
                        "y": 345,
                        "vlan": "SSID: RedeUTFPR"
                  }
            ],
            "links": [
                  {
                        "id": "ac-therm",
                        "from": "ac",
                        "to": "thermostat",
                        "fromPort": "D0",
                        "toPort": "D2",
                        "cable": "iot",
                        "subnet": "IoT-Kabel (D0 ↔ D2)"
                  },
                  {
                        "id": "therm-furn",
                        "from": "thermostat",
                        "to": "furnace",
                        "fromPort": "D1",
                        "toPort": "D0",
                        "cable": "iot",
                        "subnet": "IoT-Kabel (D0 ↔ D1)"
                  },
                  {
                        "id": "sens-mcu",
                        "from": "sensor",
                        "to": "mcu",
                        "fromPort": "D0",
                        "toPort": "D0",
                        "cable": "iot",
                        "subnet": "IoT-Kabel (D0 ↔ D0)"
                  },
                  {
                        "id": "mcu-wrt",
                        "from": "mcu",
                        "to": "wrt",
                        "cable": "wireless",
                        "subnet": "MQTT Publish (TCP 1883)"
                  },
                  {
                        "id": "srv-wrt",
                        "from": "server",
                        "to": "wrt",
                        "cable": "wireless",
                        "subnet": "Broker :1883"
                  },
                  {
                        "id": "wrt-sm",
                        "from": "wrt",
                        "to": "smartphone",
                        "cable": "wireless",
                        "subnet": "MQTT Subscribe (TCP 1883)"
                  }
            ],
            "cliOutput": "# MCU0 (MCU-PT) — Global Script Project: MQTT Client (Python)\nfrom gpio import *\nfrom time import *\nimport mqtt\n\nBROKER_IP = '192.168.0.10'\nTOPIC = 'utfpr/iot/temperatura'\n\ndef main():\n    pinMode(0, IN)\n    mqtt.connect(BROKER_IP, 1883)\n    while True:\n        valor_lido = analogRead(0)\n        valor_em_celsius = float((valor_lido / 1024.0) * 200.0 - 100.0)\n        mqtt.publish(TOPIC, '{:.2f} C'.format(valor_em_celsius))\n        delay(2000)  # <= 5000 ms conforme requisito do Lab 04",
            "verificationNotes": [
                  "SSID 'RedeUTFPR' auf WRT300N, Server0 (192.168.0.10), MCU0 und Smartphone0 (192.168.0.105) aktiv",
                  "MCU0 Python-Skript berechnet Temperatur über ((Valor_Lido / 1024.0) * 200.0 - 100.0) alle ≤ 5000 ms",
                  "Sensoren und Aktoren (IoT0–IoT3) ausschließlich per IoT-Kabel verbunden, vom WLAN isoliert"
            ]
      },
      {
            "id": "iot-lab-01-gateway",
            "discipline": "iot",
            "code": "IOT-LAB-01",
            "title": "Smart-Home-IoT-Topologie mit DLC100 Home Gateway & IoT Monitor",
            "badge": "Home Gateway • IoT Monitor",
            "summary": "Drahtloses Smart-Home-IoT-Labor in Cisco Packet Tracer (UTFPR-Aufbaustudium • Lab 01): DLC100 Home Gateway (10.1.1.1/24, SSID 'HomeGateway') als WLAN-Access-Point und zentraler IoT-Server, verbunden mit Garage Door (IoT8 — 10.1.1.10/24), Thermostat (IoT9 — 10.1.1.11/24, Auto Cool 20,0°C / Auto Heat 19,0°C), Motion Detector (IoT10 — 10.1.1.12/24) sowie einem DHCP-Laptop mit IoT Monitor (10.1.1.1, admin/admin).",
            "equipment": [
                  "DLC100 Home Gateway",
                  "Garage Door (IoT8)",
                  "Thermostat (IoT9)",
                  "Motion Detector (IoT10)",
                  "Laptop (DHCP • IoT Monitor)"
            ],
            "subnets": [
                  "10.1.1.0/24 (Gateway .1 • IoT .10–.12)",
                  "SSID: HomeGateway • IoT Server"
            ],
            "zones": [
                  {
                        "label": "WLAN SSID: HomeGateway • Smart-Home-IoT-Domäne (10.1.1.0/24)",
                        "sublabel": "IoT Server: Home Gateway (10.1.1.1) • Sensoren & Aktoren + Laptop IoT Monitor",
                        "x": 55,
                        "y": 24,
                        "w": 810,
                        "h": 476,
                        "accent": "gold"
                  }
            ],
            "nodes": [
                  {
                        "id": "hgw",
                        "label": "DLC100 Home Gateway",
                        "ip": "10.1.1.1/24",
                        "sublabel": "SSID: HomeGateway • IoT Server + DHCP",
                        "kind": "wireless-router",
                        "x": 200,
                        "y": 145,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "laptop",
                        "label": "Laptop",
                        "ip": "DHCP (10.1.1.x)",
                        "sublabel": "Desktop → IoT Monitor (admin / admin)",
                        "kind": "pc",
                        "x": 200,
                        "y": 355,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "garage",
                        "label": "Garage Door (IoT8)",
                        "ip": "10.1.1.10/24",
                        "sublabel": "Aktor • Wireless0 Statisch • GW .1",
                        "kind": "garage-door",
                        "x": 725,
                        "y": 90,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "thermostat",
                        "label": "Thermostat (IoT9)",
                        "ip": "10.1.1.11/24",
                        "sublabel": "Cool 20.0°C / Heat 19.0°C • GW .1",
                        "kind": "thermostat",
                        "x": 725,
                        "y": 235,
                        "vlan": "SSID: HomeGateway"
                  },
                  {
                        "id": "motion",
                        "label": "Motion Detector (IoT10)",
                        "ip": "10.1.1.12/24",
                        "sublabel": "Sensor • Wireless0 Statisch • GW .1",
                        "kind": "motion-detector",
                        "x": 725,
                        "y": 380,
                        "vlan": "SSID: HomeGateway"
                  }
            ],
            "links": [
                  {
                        "id": "hgw-laptop",
                        "from": "hgw",
                        "to": "laptop",
                        "cable": "wireless",
                        "subnet": "802.11 • HTTP :80"
                  },
                  {
                        "id": "hgw-garage",
                        "from": "hgw",
                        "to": "garage",
                        "cable": "wireless",
                        "subnet": "IoT-Registrierung (.10)"
                  },
                  {
                        "id": "hgw-therm",
                        "from": "hgw",
                        "to": "thermostat",
                        "cable": "wireless",
                        "subnet": "IoT-Registrierung (.11)"
                  },
                  {
                        "id": "hgw-motion",
                        "from": "hgw",
                        "to": "motion",
                        "cable": "wireless",
                        "subnet": "IoT-Registrierung (.12)"
                  }
            ],
            "cliOutput": "# Packet-Tracer-Konfiguration für IoT-Geräte & Gateway (UTFPR IoT Lab 01)\nDLC100 Home Gateway:\n  LAN IPv4: 10.1.1.1 / 255.255.255.0 | WLAN SSID: HomeGateway\n\nGarage Door (IoT8) -> Config > Wireless0 & Settings:\n  IPv4: 10.1.1.10 | Maske: 255.255.255.0 | Gateway: 10.1.1.1 | IoT Server: Home Gateway\n\nThermostat (IoT9) -> Config > Wireless0 & Settings:\n  IPv4: 10.1.1.11 | Maske: 255.255.255.0 | Gateway: 10.1.1.1 | Auto Cool: 20.0 °C | Auto Heat: 19.0 °C\n\nMotion Detector (IoT10) -> Config > Wireless0 & Settings:\n  IPv4: 10.1.1.12 | Maske: 255.255.255.0 | Gateway: 10.1.1.1 | IoT Server: Home Gateway\n\nLaptop -> Desktop > IoT Monitor:\n  URL: 10.1.1.1 | Login: admin / admin -> Alle 3 IoT-Geräte registriert & aktiv",
            "verificationNotes": [
                  "Netzwerkparameter in exakter Reihenfolge (IPv4, Subnetzmaske, Standardgateway, IoT Server = Home Gateway) gespeichert",
                  "Laptop bezieht DHCP-Adresse vom DLC100 Home Gateway und meldet sich am IoT Monitor (10.1.1.1, admin/admin) an",
                  "Alle drei Wandler (Garage Door IoT8, Thermostat IoT9, Motion Detector IoT10) sind online und steuerbar"
            ]
      }
],
    cliPacketTracer: "<span class=\"c-sin\">[packettracer]</span> 13 Cisco Packet Tracer Topologien geladen: <span class=\"c-cos\">5</span> in Routing/Switching, <span class=\"c-cos\">7</span> in Drahtlose Netzwerke (WLC, RADIUS 802.1X, WPA2-PSK) und <span class=\"c-cos\">1</span> in IoT — Internet der Dinge (MCU-PT, MQTT-Broker TCP/1883). Starten mit <span class=\"c-gold\">goto packettracer</span>.",
    playgroundItems: [
      {
        title: '3D-Magie-Assistent',
        badge: 'WEBGL / THREE.JS',
        desc: 'Interaktiver 3D-Zauberer-Assistent mit Bloom, GSAP, Physik, prozeduralem Audio und integriertem Terminal.',
        url: 'https://binootto.github.io/bruxoarcano/',
        cta: 'Spiel Öffnen',
        variant: '',
      },
      {
        title: 'Ibitiraquire 3D Viewer',
        badge: '3D-GELÄNDE / STL',
        desc: 'Interaktiver topografischer 3D-Gelände-Viewer und Wander-/Camping-Routensimulator für die Serra do Ibitiraquire.',
        url: 'https://binootto.github.io/ibitiraquire-3d-viewer/',
        cta: 'Viewer Öffnen',
        variant: 'green',
      },
      {
        title: 'Hüterin der Araukarien',
        badge: 'THREE.JS / SPIEL',
        desc: 'Low-Poly-3D-Aufforstungsspiel, in dem du einen Azurblauraben (Gralha-Azul) steuerst, um Araukarien zu pflanzen und zu gießen.',
        url: 'https://binootto.github.io/gralhaazul/',
        cta: 'Spiel Öffnen',
        variant: 'magenta',
      },
      {
        title: 'Frequenz-Radar',
        badge: 'CANVAS / AUDIO',
        desc: 'Interaktives HTML5-Canvas- und Web-Audio-API-Minispiel als maßgeschneidertes kreatives Experiment.',
        url: 'https://binootto.github.io/thauane/',
        cta: 'Spiel Öffnen',
        variant: '',
      },
      {
        title: 'Masmorra',
        badge: 'PUZZLE / SPIEL',
        desc: 'Dungeon-Logik-Puzzlespiel entwickelt für den Browser.',
        url: 'https://binootto.github.io/masmorra/',
        cta: 'Spiel Öffnen',
        variant: 'green',
      },
      {
        title: 'Pico Paraná',
        badge: 'EXPEDITION / CANVAS',
        desc: 'Wander-Expeditionsspiel auf den höchsten Gipfel Südbrasiliens.',
        url: 'https://binootto.github.io/picoparana/',
        cta: 'Spiel Öffnen',
        variant: 'magenta',
      },
      {
        title: 'Malenia ASCII',
        badge: 'ASCII-KUNST / WEB',
        desc: 'ASCII-Kunstwerk von Malenia, Klinge von Miquella, aus Elden Ring.',
        url: 'https://binootto.github.io/MaleniaASCII/',
        cta: 'Experiment Öffnen',
        variant: '',
      },
    ],
    contactCards: {
      phoneTitle: 'Telefon & WhatsApp',
      phoneSub: <>Direkter Mobilkontakt für Vorstellungsgespräche, technische Gespräche und Projektanfragen: <strong>+55 (42) 99909-5468</strong>.</>,
      whatsappCta: 'Nachricht via WhatsApp Web',
      copyPhoneCta: 'Nummer Kopieren',
      linkedinTitle: 'LinkedIn-Profil',
      linkedinSub: 'Vernetze dich auf LinkedIn, um Empfehlungen, Karrieremeilensteine und berufliche Updates einzusehen.',
      linkedinCta: 'LinkedIn Öffnen',
      githubTitle: 'GitHub & Code',
      githubSub: 'Entdecke Repositories, Web-Experimente, Automatisierungsskripte und interaktive UI-Prototypen.',
      githubCta: 'GitHub Öffnen',
      photoTitle: 'Professioneller Fotograf',
      photoSub: <>Visuelles Storytelling und Multimediaproduktion mit klassischer Fotografie, Action-Aufnahmen per <strong>GoPro</strong> und zertifizierter Luftbild-Kinematografie mit <strong>DJI Air 3</strong> — inklusive Color Grading, Bildkomposition und Postproduktion.</>,
      photoCta: 'Instagram @shotsbybinotto',
      ytTitle: 'YouTube-Gaming-Kanal',
      ytSub: <>Gaming-Sessions, Walkthroughs und Gameplay-Highlights aus meinen Spielen — aufgenommen, geschnitten und geteilt auf <strong>@binottera</strong>.</>,
      ytCta: 'YouTube @binottera',
      vcfTitle: 'Digitale Visitenkarte',
      vcfSub: <>Lade eine sofort importierbare <strong>.vcf (vCard)</strong>-Datei mit Telefonnummer, Standort, LinkedIn und Profilübersicht herunter.</>,
      vcfCta: 'vCard Herunterladen (.vcf)',
    },
    cliWelcome: `Willkommen! Gib <span class="c-cos">help</span> ein und drücke <span class="c-gold">Enter</span>, um den interaktiven Lebenslauf von <span class="c-sin">Luiz Matheus Binotto</span> zu erkunden.<br><span class="c-muted">Tipps: <span class="c-gold">Tab</span> zur Autovervollständigung • <span class="c-gold">↑/↓</span> für Verlauf • <span class="c-gold">ESC</span> zum Schließen.</span>`,
    cliHelp: `
      <div><span class="c-gold">Hauptbefehle:</span></div>
      <div>• <span class="c-cos">help</span>             — Verfügbare Befehle auflisten</div>
      <div>• <span class="c-cos">whoami</span>           — Kurzprofil &amp; Zusammenfassung</div>
      <div>• <span class="c-cos">experience</span>       — Beruflicher Werdegang ( Dimensa/TOTVS usw.)</div>
      <div>• <span class="c-cos">stack</span>            — Technischer Stack, Datenbanken, BPM, Netzwerke &amp; Dev</div>
      <div>• <span class="c-cos">education</span>        — Akademische Abschlüsse &amp; Zertifizierungen</div>
      <div>• <span class="c-cos">architectures</span>    — Architectures | Infrastructures | Automations</div>
      <div>• <span class="c-cos">utilitytools</span>     — Nützliche Tools (GLB Asset Inspector, CLI Portfolio, Ibitiraquire 3D, MacCleanOrganizer, Chat App, Task Manager API, Choices App, Steam Deals HUD)</div>
      <div>• <span class="c-cos">woodworking3d</span>    — 3D-Schreinerei: Industrielle Arbeitsstation (Standing Desk 3D)</div>
      <div>• <span class="c-cos">docs</span>             — Technische Dokumentation nach Bereich (Infrastruktur, Support, Implementierung/Integrationen)</div>
      <div>• <span class="c-cos">gamedev</span>          — Game Dev: Browser-Spiele &amp; 3D-Labore (Masmorra, Pico Paraná usw.)</div>
      <div>• <span class="c-cos">topography</span>       — 3D-Topografie: STL-Höhenmodell Serra do Ibitiraquire</div>
      <div>• <span class="c-cos">contact</span>          — WhatsApp, LinkedIn, GitHub, Instagram &amp; vCard</div>
      <div>• <span class="c-cos">goto &lt;bereich&gt;</span>   — Terminal schließen &amp; zu <span class="c-sin">home</span>, <span class="c-sin">experience</span>, <span class="c-sin">stack</span>, <span class="c-sin">architectures</span>, <span class="c-sin">utilitytools</span>, <span class="c-sin">woodworking3d</span>, <span class="c-sin">docs</span>, <span class="c-sin">gamedev</span>, <span class="c-sin">topography</span> oder <span class="c-sin">contact</span> wechseln</div>
      <div>• <span class="c-cos">clear</span>            — Terminal-Ausgabe leeren</div>
      <div>• <span class="c-cos">exit</span>             — Terminal-Fenster schließen</div>
      <div style="margin-top:6px;"><span class="c-muted">💡 Psst... Neugierige entdecken auch ein paar versteckte Befehle (probiere <span class="c-tan">coffee</span>, <span class="c-tan">matrix</span>, <span class="c-tan">python</span> oder <span class="c-tan">sudo hire-me</span>).</span></div>
    `,
    cliWhoami: `
      <div><span class="c-sin">Luiz Matheus Binotto</span> <span class="c-muted">| Application Analyst I &amp; System-/Prozessanalyst</span></div>
      <div>Standort: <span class="c-gold">Ponta Grossa, PR, Brasilien</span> • Doppelte Staatsbürgerschaft (<span class="c-cos">Deutsch / Europäisch &amp; Brasilianisch</span>)</div>
      <div style="margin-top:4px;">Spezialist für Cloud-Healthcare-SaaS-Ökosysteme (EHR, RIS, PACS, TISS/TUSS), B2B-Finanz- und Versicherungsplattformen (Quiver / Dimensa TOTVS), As-Is/To-Be-Prozessoptimierung, komplexe SQL-Diagnostik, ITSM/ITIL-Governance und Full-Stack-Webentwicklung. Zudem zertifizierter Drohnenpilot (DJI Air 3) &amp; Fotograf (<span class="c-tan">@shotsbybinotto</span>).</div>
    `,
    cliExperience: `
      <div class="cli-item-block"><span class="c-cos">[Aug 2020 — Mai 2026]</span> <strong>Support Analyst II</strong> @ <span class="c-cos">Dimensa / TOTVS</span><br><span class="c-muted">Geschäftskritische B2B-Versicherungsmakler-Plattformen (Quiver Plus, MAX, IN, Virtual), Multicálculo, SQL-Diagnostik, ERP Go-Live &amp; ITSM/ITIL.</span></div>
      <div class="cli-item-block"><span class="c-sin">[Jul 2019 — Okt 2019]</span> <strong>Junior Systems Developer</strong> @ <span class="c-cos">Minhas Audiências</span><br><span class="c-muted">Full-Stack-Entwicklung einer Legal-SaaS-Plattform mit Node.js, AngularJS, MongoDB und RESTful APIs.</span></div>
      <div class="cli-item-block"><span class="c-tan">[Set 2018 — Apr 2019]</span> <strong>Analista di Supporto Tecnico Junior</strong> @ <span class="c-cos">Medcloud</span><br><span class="c-muted">Supporto implementazione PACS, flussi DICOM su rete locale (LAN), triage cloud SaaS N1/N2 e formazione utenti.</span></div>
      <div class="cli-item-block"><span class="c-gold">[Apr 2018 — Sep 2018]</span> <strong>Junior IT Support</strong> @ <span class="c-cos">Grupo Marista</span><br><span class="c-muted">LAN/WAN-Infrastruktur, Zugriffsrichtlinien und Unternehmens-Arbeitsplatzsupport.</span></div>
      <div class="cli-item-block"><span class="c-sin">[Feb 2016 — Dez 2017]</span> <strong>IT Support Assistent (Praktikant)</strong> @ <span class="c-cos">Continental</span><br><span class="c-muted">Werk- und Corporate-IT-Support, industrielle Datenerfassung, globale Compliance und soziale Computerspende-Projekte.</span></div>
      <div class="cli-item-block"><span class="c-cos">[Jan 2015 — Dez 2015]</span> <strong>IT Support Assistent (Praktikant)</strong> @ <span class="c-cos">Prefeitura Municipal de Carambeí</span><br><span class="c-muted">Öffentliche Verwaltungssysteme, Router/Switches und Backup-Routinen.</span></div>
    `,
    cliStack: `
      <div><span class="c-sin">Daten &amp; BI:</span> SQL, PostgreSQL, NoSQL, MongoDB, Power BI, Excel Fortgeschritten</div>
      <div><span class="c-cos">BPM, Governance &amp; ERP:</span> As-Is / To-Be Prozessmodellierung, Prozessoptimierung, ITSM / ITIL, SLA / KPI Management, SAP MM</div>
      <div><span class="c-gold">Infrastruktur &amp; Netzwerke:</span> Windows &amp; Linux Administration, Virtualisierung, Netzwerksicherheit, IoT, TCP/IP &amp; Cloud</div>
      <div><span class="c-tan">Web &amp; Programmierung:</span> JavaScript, Python, Node.js, Angular, React, REST APIs</div>
    `,
    cliEducation: `
      <div class="cli-item-block"><span class="c-cos">[2022 – Heute | Laufend]</span> <strong>Bachelor (B.Tech) in Managementprozessen</strong><br><span class="c-muted">Schwerpunkt: Business Analytical Intelligence, Prozessmodellierung &amp; -optimierung, Governance &amp; Compliance.</span></div>
      <div class="cli-item-block"><span class="c-sin">[2022 – 2024 | Abgeschlossen]</span> <strong>Postgraduale Spezialisierung in Computernetzwerken</strong><br><span class="c-muted">Schwerpunkt: Unternehmensnetzwerkarchitektur, Sicherheit, Protokolle &amp; hochverfügbare IT-Infrastruktur.</span></div>
      <div class="cli-item-block"><span class="c-sin">[2015 – 2017 | Abgeschlossen]</span> <strong>Bachelor (B.Tech) in Systemanalyse &amp; Softwareentwicklung</strong><br><span class="c-muted">Schwerpunkt: Software Engineering, Web-Systemarchitektur, SQL-Datenbanken &amp; Informationssicherheit.</span></div>
      <div class="cli-item-block"><span class="c-gold">[Zertifikate &amp; Sprachen]</span> Englisch-Sprachstudium (CCAA — Laufend) • Exzellenz im Kundenservice (V2 Consulting, 02/2021)</div>
    `,
    cliArchitectures: `
      <div><span class="c-gold">Architectures | Infrastructures | Automations</span></div>
      <div>• <span class="c-cos">DICOM Gateway Simulation Architecture</span> — DICOM/PACS-Gateway unter Linux/WSL2 mit Docker, Python (pydicom), DCMTK und Orthanc.</div>
      <div>• <span class="c-cos">Agroindustrial Network Segmentation &amp; IaC Lab</span> — Netzwerksegmentierung, Terraform, Ansible, Docker und Bash-Tests für HQ-, Betriebs- und OT-Zonen.</div>
      <div>• <span class="c-cos">Web Scraper Binotto</span> — Scraper mit FastAPI, Playwright, httpx, BeautifulSoup4 sowie CSV-/XLSX-/HTML-Export.</div>
      <div>• <span class="c-cos">Cisco Packet Tracer Simulationen</span> — Routing, Switching, VLANs, Wireless und IoT (<span class="c-sin">goto packettracer</span> oder <span class="c-sin">goto architectures</span>).</div>
    `,
    cliMicroProjects: `
      <div class="cli-item-block"><span class="c-cos">1. GLB Asset Inspector</span> — Leichtgewichtiger 3D-Browser-Viewer für GLTF/GLB-Modelle (Three.js / WebGL).<br>Repo: <a href="https://github.com/binootto/glbviewer3d" target="_blank" rel="noopener noreferrer">https://github.com/binootto/glbviewer3d</a> • Demo: <a href="https://binootto.github.io/glbviewer3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/glbviewer3d/</a></div>
      <div class="cli-item-block"><span class="c-sin">2. Interactive CLI Portfolio</span> — Dunkles macOS-Terminal in React, TypeScript und Mini-Python.<br>Repo: <a href="https://github.com/binootto/binootto.github.io" target="_blank" rel="noopener noreferrer">https://github.com/binootto/binootto.github.io</a> • App: <a href="https://binootto.github.io/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/</a></div>
      <div class="cli-item-block"><span class="c-tan">3. Ibitiraquire 3D Terrain &amp; Trail Lab</span> — Interaktiver 3D-Gelände- und Trail-Viewer.<br>Demo: <a href="https://binootto.github.io/ibitiraquire-3d-viewer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d-viewer/</a> • STL: <a href="https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">STL herunterladen</a></div>
      <div class="cli-item-block"><span class="c-cos">4. MacCleanOrganizer</span> — Python-Desktop-Dateiorganisator mit macOS-Terminal-UI (CustomTkinter).<br>Repo: <a href="https://github.com/binootto/MacCleanOrganizer" target="_blank" rel="noopener noreferrer">https://github.com/binootto/MacCleanOrganizer</a> • Site: <a href="https://binootto.github.io/MacCleanOrganizer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/MacCleanOrganizer/</a></div>
      <div class="cli-item-block"><span class="c-sin">5. Real-Time Chat App</span> — Echtzeit-Chat mit Node.js und WebSockets (Räume, Nutzer, Zeitstempel und Geolokalisierung).<br>Repo: <a href="https://github.com/Binotto/chat-app" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/chat-app</a> • Site: <a href="https://binootto.github.io/chat-app/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/chat-app/</a></div>
      <div class="cli-item-block"><span class="c-cos">6. Task Manager API</span> — Multi-User-REST-API mit Node.js / Express, Tests und SendGrid-Mock.<br>Repo: <a href="https://github.com/Binotto/task-manager-api" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/task-manager-api</a> • Site: <a href="https://binootto.github.io/taskmngapi/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/taskmngapi/</a></div>
      <div class="cli-item-block"><span class="c-gold">7. Choices App</span> — Modulare React-Entscheidungs-App mit react-modal, SCSS, Webpack/Babel und Express.<br>Repo: <a href="https://github.com/Binotto/choices-app" target="_blank" rel="noopener noreferrer">https://github.com/Binotto/choices-app</a> • Site: <a href="https://binootto.github.io/choicesapp/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/choicesapp/</a></div>
      <div class="cli-item-block"><span class="c-tan">8. Steam Deals Monitor Bot — Interactive HUD</span> — Interaktives HUD für Steam-Angebote, Rabatte und Benachrichtigungen.<br>Repo: <a href="https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD" target="_blank" rel="noopener noreferrer">https://github.com/binootto/SteamDealsMonitorBotInteractiveHUD</a> • Site: <a href="https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/SteamDealsMonitorBotInteractiveHUD/</a></div>
    `,
    cliWoodworking3d: `<div class="cli-item-block"><span class="c-cos">1. Industrielle Arbeitsstation (Standing Desk 3D)</span> — 2,30 m × 0,60 m × 1,03 m • 12,5 cm Bodenfreiheit (6 Füße) • 4,2 cm Massivplatte aus Garapeira Amarela und Cedrilho Vermelho • verzinktes 30×30-mm-Profil + Autolack in Mattschwarz und Seidenglanzrot.<br>Website: <a href="https://binootto.github.io/standingdesk3d/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/standingdesk3d/</a> • Repo: <a href="https://github.com/binootto/standingdesk3d" target="_blank" rel="noopener noreferrer">https://github.com/binootto/standingdesk3d</a></div><br><div class="cli-item-block"><span class="c-cos">2. Jatobá- &amp; Roxinho-Bank (Banco Jatobá &amp; Roxinho 3D)</span> — 1,32 m × 1,00 m × 0,82 m • 7,8 cm Bodenfreiheit • 22,3 cm Sitzhöhe • Jatobá-Rahmen + Roxinho-Leisten/-Bretter + 4× 52-mm-PU-Rollen Orange + optionale 1,23-m-Polsterung Acquablock Karsten Palmares Bege.<br>Website: <a href="https://binootto.github.io/BancoJatobaRoxinho/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/BancoJatobaRoxinho/</a> • Repo: <a href="https://github.com/binootto/BancoJatobaRoxinho" target="_blank" rel="noopener noreferrer">https://github.com/binootto/BancoJatobaRoxinho</a></div>`,
    cliTechDocs: `
      <div class="cli-item-block"><span class="c-sin">[Infrastruktur-Analyst]</span> <strong>04 Netzwerk- &amp; Konnektivitäts-Diagnose-Checkliste</strong> — <a href="https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade" target="_blank" rel="noopener noreferrer">https://github.com/binootto/04_TI_Checklist_Diagnostico_Rede_Conectividade</a></div>
      <div class="cli-item-block"><span class="c-sin">[Infrastruktur-Analyst]</span> <strong>05 Architektur &amp; Betriebsfluss</strong> — <a href="https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional" target="_blank" rel="noopener noreferrer">https://github.com/binootto/05_TI_Arquitetura_Fluxo_Operacional</a></div>
      <div class="cli-item-block"><span class="c-sin">[Infrastruktur-Analyst]</span> <strong>06 Audit- &amp; Basis-Hardening-Leitfaden</strong> — <a href="https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico" target="_blank" rel="noopener noreferrer">https://github.com/binootto/06_TI_Roteiro_Auditoria_Hardening_Basico</a></div>
      <div class="cli-item-block"><span class="c-cos">[Support-Analyst]</span> <strong>Voranalyse-Dokument (Sustainment)</strong> — <a href="https://github.com/binootto/DocPreAnalise" target="_blank" rel="noopener noreferrer">https://github.com/binootto/DocPreAnalise</a></div>
      <div class="cli-item-block"><span class="c-cos">[Support-Analyst]</span> <strong>01 N2 / N3-Diagnose- &amp; Triage-Leitfaden</strong> — <a href="https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3" target="_blank" rel="noopener noreferrer">https://github.com/binootto/01_Suporte_Roteiro_Diagnostico_Triagem_N2_N3</a></div>
      <div class="cli-item-block"><span class="c-cos">[Support-Analyst]</span> <strong>02 Eskalationsmatrix &amp; Handover</strong> — <a href="https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover" target="_blank" rel="noopener noreferrer">https://github.com/binootto/02_Suporte_Matriz_Escalonamento_Handover</a></div>
      <div class="cli-item-block"><span class="c-cos">[Support-Analyst]</span> <strong>03 Known-Error-Datenbank (KEDB)</strong> — <a href="https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB" target="_blank" rel="noopener noreferrer">https://github.com/binootto/03_Suporte_Base_Erros_Conhecidos_KEDB</a></div>
      <div class="cli-item-block"><span class="c-tan">[Implementierungs- / Integrations-Analyst]</span> <strong>07 Implementierungsplan, Zeitplan &amp; Go-Live</strong> — <a href="https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive" target="_blank" rel="noopener noreferrer">https://github.com/binootto/07_Implantacao_Plano_Cronograma_GoLive</a></div>
    `,
    cliPlayground: `
      <div class="cli-item-block"><span class="c-cos">1. Masmorra (Puzzle)</span> — Dungeon-Logikspiel für den Browser.<br>Starten: <a href="https://binootto.github.io/masmorra/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/masmorra/</a></div>
      <div class="cli-item-block"><span class="c-sin">2. Pico Paraná (Abenteuer)</span> — Besteige den höchsten Gipfel Südbrasiliens.<br>Starten: <a href="https://binootto.github.io/picoparana/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/picoparana/</a></div>
      <div class="cli-item-block"><span class="c-cos">3. Hüterin der Araukarien (Öko-Spiel)</span> — Aufforstung in den Araukarienwäldern von Paraná.<br>Starten: <a href="https://binootto.github.io/gralhaazul/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/gralhaazul/</a></div>
      <div class="cli-item-block"><span class="c-tan">4. 3D-Magie-Assistent (WebGL)</span> — Interaktives arkanes Zauberbuch &amp; 3D-Assistent.<br>Starten: <a href="https://binootto.github.io/bruxoarcano/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/bruxoarcano/</a></div>
      <div class="cli-item-block"><span class="c-sin">5. Ibitiraquire 3D Viewer (WebGL)</span> — Topografischer 3D-Gelände-Explorer für Ibitiraquire.<br>Starten: <a href="https://binootto.github.io/ibitiraquire-3d-viewer/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/ibitiraquire-3d-viewer/</a></div>
      <div class="cli-item-block"><span class="c-gold">6. Frequenz-Radar (Signal Lab)</span> — Interaktives Canvas- und Audio-Experiment.<br>Starten: <a href="https://binootto.github.io/thauane/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/thauane/</a></div>
      <div class="cli-item-block"><span class="c-tan">7. Malenia ASCII (ASCII-Kunst)</span> — ASCII-Kunst von Malenia aus Elden Ring.<br>Starten: <a href="https://binootto.github.io/MaleniaASCII/" target="_blank" rel="noopener noreferrer">https://binootto.github.io/MaleniaASCII/</a></div>
    `,
    cliTopography: `
      <div><span class="c-gold">3D-Topografie // STL</span></div>
      <div class="cli-item-block"><span class="c-cos">Ibitiraquire 3D (ibitiraquire.stl)</span> — Topografisches STL-Mesh-Modell der Serra do Ibitiraquire (PR) gehostet in binootto/ibitiraquire3d.<br>GitHub: <a href="https://github.com/binootto/ibitiraquire3d/blob/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">ibitiraquire.stl</a> • RAW: <a href="https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl" target="_blank" rel="noopener noreferrer">STL herunterladen</a> • Repo: <a href="https://github.com/binootto/ibitiraquire3d" target="_blank" rel="noopener noreferrer">binootto/ibitiraquire3d</a></div>
    `,
    cliContact: `
      <div>• <span class="c-cos">Telefon / WhatsApp:</span> <a href="https://web.whatsapp.com/send?phone=5542999095468" target="_blank" rel="noopener noreferrer">+55 (42) 99909-5468</a></div>
      <div>• <span class="c-sin">LinkedIn:</span> <a href="https://www.linkedin.com/in/matheus-binotto-b944622ba/" target="_blank" rel="noopener noreferrer">linkedin.com/in/matheus-binotto-b944622ba</a></div>
      <div>• <span class="c-sin">GitHub:</span> <a href="https://github.com/Binotto" target="_blank" rel="noopener noreferrer">github.com/Binotto</a></div>
      <div>• <span class="c-tan">Gaming &amp; Gameplays (YouTube):</span> <a href="https://www.youtube.com/@binottera" target="_blank" rel="noopener noreferrer">youtube.com/@binottera</a></div>
      <div>• <span class="c-tan">Fotografie &amp; Drohne:</span> <a href="https://www.instagram.com/shotsbybinotto/" target="_blank" rel="noopener noreferrer">@shotsbybinotto</a></div>
    `,
    cliSudoHire: `
      <div><span class="c-cos">[sudo] Passwort für Recruiter: ********</span></div>
      <div><span class="c-sin">✔ Berechtigung erteilt!</span> Einstellungsprotokoll für <span class="c-gold">Luiz Matheus Binotto</span> wird initialisiert...</div>
      <div style="margin-top:4px;">• Analytische Denkweise + über 10 Jahre Erfahrung in Healthcare SaaS, B2B FinTech/Versicherung &amp; IT-Infrastruktur: <span class="c-cos">VERIFIZIERT</span></div>
      <div>• Bereit, Prozesse zu optimieren, komplexe SQL-Abfragen zu schreiben und robuste Lösungen zu liefern: <span class="c-cos">BESTÄTIGT</span></div>
      <div style="margin-top:6px;">Direktkanäle freigeschaltet → <a href="https://web.whatsapp.com/send?phone=5542999095468" target="_blank" rel="noopener noreferrer">WhatsApp Web (+55 42 99909-5468)</a> • <a href="https://www.linkedin.com/in/matheus-binotto-b944622ba/" target="_blank" rel="noopener noreferrer">LinkedIn-Profil</a> • <a href="https://github.com/Binotto" target="_blank" rel="noopener noreferrer">GitHub</a></div>
    `,
    cliCoffee: `
      <div class="cli-ascii">      (  )   (   )  )
       ) (   )  (  (
       ( )  (    ) )
       _____________
      &lt;_____________&gt; ___
      |             |/ _ \
      |   KAFFEE    | | | |
      |   200 OK    |_| |_|
      |             |\___/
      \_____________/</div>
      <div><span class="c-gold">Systemstatus:</span> Verwandelt seit 2015 Koffein in saubere SQL-Abfragen, As-Is/To-Be-Workflows und resiliente Web-Apps. ☕⚡</div>
    `,
    cliMatrixOn: `<span class="c-cos">Wach auf, Neo...</span> Matrix-Design aktiviert. Gib erneut <span class="c-cos">matrix</span> ein, um das Standard-Design wiederherzustellen.`,
    cliMatrixOff: `<span class="c-sin">Von der Matrix getrennt.</span> Standard-Cyberpunk-Glass-Design wiederhergestellt.`,
    cliPythonBanner: `<span class="c-gold">Python 3.12.0 (Browser-Sandbox-REPL)</span> — Teste Ausdrücke wie <span class="c-cos">2 + 2</span>, <span class="c-cos">8 * (4 + 3)</span> oder <span class="c-cos">print("Hallo!")</span>. Gib <span class="c-tan">exit()</span> zum Beenden ein.`,
    cliPythonExit: `<span class="c-muted">Interaktive Python-Konsole beendet.</span>`,
    cliRmRfAlert: `<span class="c-tan">⚠️ KRITISCHE WARNUNG: Systemdateien werden gelöscht...</span>`,
    cliRmRfJoke: `Ups... Nur ein Scherz! 😉 Struktur wird wiederhergestellt...`,
    cliRmRfRestored: `<span class="c-cos">[✔] System zu 100 % wiederhergestellt!</span>`,
    cliGotoUsage: `Verwendung: <span class="c-cos">goto &lt;bereich&gt;</span> — Verfügbare Bereiche: <span class="c-sin">home</span>, <span class="c-sin">experience</span>, <span class="c-sin">stack</span>, <span class="c-sin">architectures</span>, <span class="c-sin">utilitytools</span>, <span class="c-sin">woodworking3d</span>, <span class="c-sin">docs</span>, <span class="c-sin">gamedev</span>, <span class="c-sin">topography</span> oder <span class="c-sin">contact</span>.`,
    cliGotoSuccess: (sec: string) => `Navigiere zu <span class="c-cos">${sec}</span>...`,
    cliNotFound: (cmd: string) => `Befehl nicht gefunden: <span class="c-tan">${cmd}</span>. Gib <span class="c-cos">help</span> ein, um verfügbare Befehle anzuzeigen.`,
  },
};

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
