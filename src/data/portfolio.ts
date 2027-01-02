import type {
  CertificateItem,
  EducationItem,
  ExperienceItem,
  Locale,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const PROFILE = {
  fullName: 'Jhonny Coello',
  firstName: 'Jhonny',
  lastName: 'Coello',
  handle: 'JhonnyC2004',
  location: 'Guayaquil, Ecuador',
  locationShort: 'Ecuador · Guayaquil',
  email: 'jhonnyc2004@outlook.com',
  githubUrl: 'https://github.com/JhonnyC2004',
  linkedinUrl: 'https://www.linkedin.com/in/jhonny-coello',
  // Access Key público de Web3Forms para envío directo desde el formulario
  web3formsKey: '7479aa89-c609-4499-9ab7-f600f35b6fc5',
  // O alternativamente tu endpoint de https://formspree.io/ (ej. https://formspree.io/f/xxxxxxxx)
  formspreeEndpoint: '',
  whatsappUrl:
    'https://wa.me/593967533006?text=Hola%20Jhonny%2C%20vi%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20conversar%20contigo.',
  // CV PDFs reales en español e inglés (cambia automáticamente según el idioma activo)
  cvUrls: {
    es: './cv/Jhonny_Coello_CV_ES.pdf',
    en: './cv/Jhonny_Coello_CV_EN.pdf',
  } as Record<Locale, string>,
};

export const UI_COPY: Record<
  Locale,
  {
    nav: {
      about: string;
      skills: string;
      journey: string;
      education: string;
      projects: string;
      contact: string;
      downloadCv: string;
      backHome: string;
      backToTop: string;
      openMenu: string;
      closeMenu: string;
      enableMusic: string;
      muteMusic: string;
    };
    hero: {
      eyebrow: string;
      badge: string;
      summary: string;
      highlights: string[];
      primaryCta: string;
      secondaryCta: string;
      scrollHint: string;
    };
    about: {
      badge: string;
      scanLabel: string;
      mission: string;
      pillarsTitle: string;
      pillars: string[];
      quote: string;
    };
    skills: {
      title: string;
      subtitle: string;
    };
    journey: {
      title: string;
      bio: string;
      experienceTitle: string;
      currentBadge: string;
      educationTitle: string;
      languagesBadge: string;
      certificatesTitle: string;
      certificatesSubtitle: string;
      filterAll: string;
      filterBootcamps: string;
      filterAi: string;
      filterCloud: string;
      filterDev: string;
      viewPdf: string;
      viewCredential: string;
      featuredCredentialLabel: string;
      openFullImage: string;
      verifiedBadge: string;
      showAllCerts: string;
      showLessCerts: string;
    };
    projects: {
      badge: string;
      title: string;
      subtitle: string;
      projectLabel: string;
      viewProject: string;
      myRoleTitle: string;
      achievementsTitle: string;
      nextProject: string;
      backAll: string;
    };
    contact: {
      title: string;
      subtitle: string;
      col1Title: string;
      col1Text: string;
      col2Title: string;
      col2Text: string;
      formName: string;
      formNamePlaceholder: string;
      formEmail: string;
      formEmailPlaceholder: string;
      formReason: string;
      reasonOptions: { value: string; label: string }[];
      formMessage: string;
      formMessagePlaceholder: string;
      sendButton: string;
      sendingButton: string;
      directEmailButton: string;
      sentSuccess: string;
      notConfigured: string;
      sendError: string;
    };
    footer: {
      quote: string;
      copyright: string;
    };
  }
> = {
  es: {
    nav: {
      about: 'SOBRE MÍ',
      skills: 'HABILIDADES',
      journey: 'TRAYECTORIA',
      education: 'EDUCACIÓN',
      projects: 'PROYECTOS',
      contact: 'CONTACTO',
      downloadCv: 'DESCARGAR CV',
      backHome: 'Volver al inicio',
      backToTop: 'Volver arriba',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      enableMusic: 'Activar música de fondo',
      muteMusic: 'Desactivar música de fondo',
    },
    hero: {
      eyebrow: 'Arquitectura de Software · Full-Stack & Cloud',
      badge: 'FULL-STACK & CLOUD',
      summary:
        'Diseño y construyo productos donde la arquitectura pesa más que el ruido: límites claros, nombres honestos y sistemas que se pueden leer con calma.',
      highlights: [
        'Arquitectura limpia y mantenible',
        'Sistemas Full-Stack & Cloud',
        'Productos pensados para escalar',
      ],
      primaryCta: 'VER PROYECTOS',
      secondaryCta: 'DESCARGAR CV',
      scrollHint: 'Desplázate para explorar',
    },
    about: {
      badge: 'PERFIL · SCAN',
      scanLabel: 'ANÁLISIS DE ARQUITECTURA',
      mission:
        'Pensar despacio antes de escribir sigue siendo la única optimización que de verdad escala.',
      pillarsTitle: 'ENFOQUE TÉCNICO',
      pillars: [
        'Arquitectura & Backend',
        'Frontend & Mobile',
        'Cloud & Contenedores',
        'Pruebas & Documentación',
      ],
      quote: 'Primero la forma; el resto es consecuencia.',
    },
    skills: {
      title: 'Mis habilidades',
      subtitle:
        'Tecnologías y prácticas con las que diseño, construyo, pruebo y despliego sistemas en producción.',
    },
    journey: {
      title: 'Trayectoria',
      bio: 'Desarrollo aplicaciones web, plataformas internas y servicios backend con TypeScript, React, Angular, Node.js, Python y PostgreSQL. Combino diseño de dominio, pruebas automatizadas y despliegues reproducibles en Docker y AWS para entregar software confiable de principio a fin.',
      experienceTitle: 'Experiencia y Proyectos',
      currentBadge: 'ACTUAL',
      educationTitle: 'Educación',
      languagesBadge: 'Idiomas · Español (Nativo) · Inglés (Avanzado)',
      certificatesTitle: 'Certificados y Bootcamps',
      certificatesSubtitle:
        'Formación continua en Ingeniería de IA, agentes, Cloud (AWS / Azure), DevOps y desarrollo full-stack.',
      filterAll: 'Todos',
      filterBootcamps: 'Bootcamps',
      filterAi: 'IA & Agentes',
      filterCloud: 'Cloud & DevOps',
      filterDev: 'Desarrollo & Git',
      viewPdf: 'Ver PDF',
      viewCredential: 'Ver credencial',
      featuredCredentialLabel: 'CREDENCIAL DESTACADA · MICROSOFT',
      openFullImage: 'Abrir imagen completa',
      verifiedBadge: 'Acreditado',
      showAllCerts: 'Ver los 27 certificados',
      showLessCerts: 'Mostrar destacados',
    },
    projects: {
      badge: 'SELECCIONADOS',
      title: 'Proyectos',
      subtitle:
        'Cuatro sistemas reales desarrollados de extremo a extremo: desde plataformas corporativas en producción hasta arquitecturas offline-first y gestión operativa.',
      projectLabel: 'Proyecto',
      viewProject: 'Ver proyecto',
      myRoleTitle: 'Mi rol',
      achievementsTitle: 'Aportes y logros',
      nextProject: 'Siguiente proyecto',
      backAll: 'Ver todos los proyectos',
    },
    contact: {
      title: 'Hablemos de lo que sigue',
      subtitle:
        'Si buscas rigor técnico, arquitectura clara y ejecución completa, conversemos sobre tu equipo o proyecto.',
      col1Title: 'Oportunidades laborales',
      col1Text:
        'Roles Full-Stack, Backend o Arquitectura Frontend en equipos que valoren la calidad del código.',
      col2Title: 'Proyectos y consultoría',
      col2Text:
        'Diseño de sistemas web, APIs, migraciones de plataformas internas y productos digitales.',
      formName: 'NOMBRE',
      formNamePlaceholder: 'Tu nombre o empresa',
      formEmail: 'EMAIL',
      formEmailPlaceholder: 'tu@correo.com',
      formReason: 'MOTIVO DEL CONTACTO',
      reasonOptions: [
        { value: 'job', label: 'Oportunidad laboral' },
        { value: 'project', label: 'Proyecto o consultoría' },
        { value: 'collab', label: 'Colaboración técnica' },
      ],
      formMessage: 'MENSAJE',
      formMessagePlaceholder: 'Cuéntame brevemente qué tienes en mente...',
      sendButton: 'ENVIAR MENSAJE',
      sendingButton: 'ENVIANDO...',
      directEmailButton: 'WHATSAPP',
      sentSuccess: 'Mensaje enviado correctamente. Llegará directo a mi correo y te responderé muy pronto.',
      notConfigured:
        'Falta conectar la clave gratuita de Web3Forms o el endpoint de Formspree en portfolio.ts. Mientras tanto puedes escribirme directo por WhatsApp.',
      sendError: 'No se pudo enviar en este momento. Intenta de nuevo en unos segundos o escríbeme por WhatsApp.',
    },
    footer: {
      quote:
        '«Soy el relojero que ha inventado el mecanismo, porque invierto mi tiempo en que aprendan a medirlo.» — JC',
      copyright: '© 2026 Jhonny Coello · Guayaquil, Ecuador',
    },
  },
  en: {
    nav: {
      about: 'ABOUT',
      skills: 'SKILLS',
      journey: 'JOURNEY',
      education: 'EDUCATION',
      projects: 'PROJECTS',
      contact: 'CONTACT',
      downloadCv: 'DOWNLOAD CV',
      backHome: 'Back to home',
      backToTop: 'Back to top',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      enableMusic: 'Enable background music',
      muteMusic: 'Mute background music',
    },
    hero: {
      eyebrow: 'Software Architecture · Full-Stack & Cloud',
      badge: 'FULL-STACK & CLOUD',
      summary:
        'I design and build products where architecture outweighs noise: clear boundaries, honest naming, and systems you can read calmly.',
      highlights: [
        'Clean, maintainable architecture',
        'Full-Stack & Cloud systems',
        'Products engineered to scale',
      ],
      primaryCta: 'VIEW PROJECTS',
      secondaryCta: 'DOWNLOAD CV',
      scrollHint: 'Scroll to explore',
    },
    about: {
      badge: 'PROFILE · SCAN',
      scanLabel: 'ARCHITECTURE ANALYSIS',
      mission:
        'Thinking slowly before writing code remains the only optimization that truly scales.',
      pillarsTitle: 'TECHNICAL FOCUS',
      pillars: [
        'Architecture & Backend',
        'Frontend & Mobile',
        'Cloud & Containers',
        'Testing & Documentation',
      ],
      quote: 'Form first; everything else is consequence.',
    },
    skills: {
      title: 'My skills',
      subtitle:
        'Technologies and engineering practices I use to design, build, test, and deploy reliable production software.',
    },
    journey: {
      title: 'Journey',
      bio: 'I build web applications, internal corporate platforms, and backend services using TypeScript, React, Angular, Node.js, Python, and PostgreSQL. I pair domain-driven structure with automated testing and reproducible Docker & AWS deployments.',
      experienceTitle: 'Experience & Work',
      currentBadge: 'CURRENT',
      educationTitle: 'Education',
      languagesBadge: 'Languages · Spanish (Native) · English (Advanced)',
      certificatesTitle: 'Certifications & Bootcamps',
      certificatesSubtitle:
        'Continuous training across AI Engineering, agentic workflows, Cloud (AWS / Azure), DevOps, and full-stack development.',
      filterAll: 'All',
      filterBootcamps: 'Bootcamps',
      filterAi: 'AI & Agents',
      filterCloud: 'Cloud & DevOps',
      filterDev: 'Development & Git',
      viewPdf: 'View PDF',
      viewCredential: 'View credential',
      featuredCredentialLabel: 'FEATURED CREDENTIAL · MICROSOFT',
      openFullImage: 'Open full image',
      verifiedBadge: 'Verified',
      showAllCerts: 'Show all 27 certificates',
      showLessCerts: 'Show highlights',
    },
    projects: {
      badge: 'SELECTED',
      title: 'Projects',
      subtitle:
        'Four end-to-end systems covering enterprise CRM platforms, offline-first media PWAs, SLA service operations, and developer productivity.',
      projectLabel: 'Project',
      viewProject: 'View project',
      myRoleTitle: 'My role',
      achievementsTitle: 'Contributions & achievements',
      nextProject: 'Next project',
      backAll: 'Back to all projects',
    },
    contact: {
      title: "Let's talk about what's next",
      subtitle:
        'If you value clear architecture, reliable delivery, and thoughtful engineering, let us connect.',
      col1Title: 'Career opportunities',
      col1Text:
        'Full-Stack, Backend, or Frontend Architecture roles in teams that care deeply about craft.',
      col2Title: 'Projects & consulting',
      col2Text:
        'Web systems design, layered APIs, internal platform modernization, and digital products.',
      formName: 'NAME',
      formNamePlaceholder: 'Your name or company',
      formEmail: 'EMAIL',
      formEmailPlaceholder: 'you@company.com',
      formReason: 'REASON FOR CONTACT',
      reasonOptions: [
        { value: 'job', label: 'Career opportunity' },
        { value: 'project', label: 'Project or consulting' },
        { value: 'collab', label: 'Technical collaboration' },
      ],
      formMessage: 'MESSAGE',
      formMessagePlaceholder: 'Tell me briefly what you have in mind...',
      sendButton: 'SEND MESSAGE',
      sendingButton: 'SENDING...',
      directEmailButton: 'WHATSAPP',
      sentSuccess: 'Message sent successfully. It went straight to my inbox and I will reply soon.',
      notConfigured:
        'Web3Forms access key or Formspree endpoint is not configured yet in portfolio.ts. You can reach me directly on WhatsApp meanwhile.',
      sendError: 'Could not send right now. Please try again in a moment or reach out via WhatsApp.',
    },
    footer: {
      quote:
        '“I am the watchmaker who invented the mechanism, because I invest my time in teaching them how to measure it.” — JC',
      copyright: '© 2026 Jhonny Coello · Guayaquil, Ecuador',
    },
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: { es: 'Lenguajes y fundamentos', en: 'Languages & foundations' },
    items: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'SQL', icon: 'sql' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'Bash', icon: 'bash' },
    ],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend y mobile', en: 'Frontend & mobile' },
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Angular', icon: 'angular' },
      { name: 'Angular Material', icon: 'material' },
      { name: 'Flutter', icon: 'flutter' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Vite', icon: 'vite' },
      { name: 'RxJS / Signals', icon: 'rxjs' },
      { name: 'Three.js', icon: 'threejs' },
    ],
  },
  {
    id: 'backend',
    title: { es: 'Backend y APIs', en: 'Backend & APIs' },
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express', icon: 'express' },
      { name: 'Flask', icon: 'flask' },
      { name: 'APIs REST', icon: 'rest' },
      { name: 'Prisma ORM', icon: 'prisma' },
      { name: 'OpenAPI / Swagger', icon: 'openapi' },
      { name: 'SSE & HTTP Range', icon: 'sse' },
    ],
  },
  {
    id: 'data',
    title: { es: 'Datos y persistencia', en: 'Data & persistence' },
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'Offline / LocalStorage', icon: 'storage' },
    ],
  },
  {
    id: 'infra',
    title: { es: 'Cloud e infraestructura', en: 'Cloud & infrastructure' },
    items: [
      { name: 'AWS (ECS)', icon: 'aws' },
      { name: 'Docker', icon: 'docker' },
      { name: 'GitHub Actions', icon: 'actions' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Nginx', icon: 'nginx' },
    ],
  },
  {
    id: 'method',
    title: { es: 'Calidad y método', en: 'Testing & methodology' },
    items: [
      { name: 'Vitest', icon: 'vitest' },
      { name: 'Playwright', icon: 'playwright' },
      { name: 'Pytest', icon: 'pytest' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Arquitectura por capas', icon: 'architecture' },
      { name: 'ADRs & Contratos', icon: 'docs' },
      { name: 'Obsidian', icon: 'obsidian' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ecuaconexion',
    organization: 'Ecuaconexión S.A.',
    current: true,
    period: { es: '2025 – Presente', en: '2025 – Present' },
    engagement: { es: 'Rol corporativo', en: 'Enterprise role' },
    role: {
      es: 'Desarrollador Full-Stack · Plataforma Alice',
      en: 'Full-Stack Developer · Alice Platform',
    },
    location: 'Guayaquil, Ecuador',
    logo: 'ecuaconexion',
    highlights: {
      es: [
        'Evolución del ecosistema Alice: API Flask por capas (controllers, services, repository, models) y frontend en Angular 18 standalone.',
        'Desarrollo y mantenimiento de flujos críticos de CRM de ventas, auditorías operativas, comisiones y control laboral biométrico.',
        'Estandarización de calidad con pruebas de borde en Pytest, revisiones QA previas a release y contratos documentados.',
        'Operación de despliegues continuos hacia AWS ECS y entornos on-premise contenerizados con Docker.',
      ],
      en: [
        'Evolving the Alice ecosystem: layered Flask API (controllers, services, repository, models) paired with an Angular 18 standalone frontend.',
        'Building and maintaining mission-critical sales CRM, operational audits, commissions, and biometric workforce modules.',
        'Standardizing code quality with Pytest edge-case testing, pre-release QA gates, and explicit API contracts.',
        'Supporting automated deployments to AWS ECS and containerized on-premise Docker environments.',
      ],
    },
  },
  {
    id: 'aws-ug-bootcamp',
    organization: 'Universidad de Guayaquil · AWS Cloud Bootcamp',
    period: { es: 'Nov 2026', en: 'Nov 2026' },
    engagement: { es: 'Arquitectura Cloud', en: 'Cloud Architecture' },
    role: {
      es: 'Arquitectura Cloud e Infraestructura Serverless',
      en: 'Cloud Architecture & Serverless Infrastructure',
    },
    location: 'Guayaquil, Ecuador',
    logo: 'ug',
    highlights: {
      es: [
        'Diseño y despliegue de APIs REST (GET/POST, CORS y Amazon API Gateway) con arquitecturas Serverless en AWS Lambda (Python + Boto3) y DynamoDB.',
        'Contenerización de aplicaciones con Docker, publicación de imágenes en Amazon ECR y despliegue automatizado en Elastic Beanstalk.',
      ],
      en: [
        'Designed and deployed REST APIs (GET/POST, CORS, Amazon API Gateway) and Serverless AWS Lambda functions in Python (Boto3) backed by DynamoDB.',
        'Containerized applications with Docker, published images to Amazon ECR, and automated production deployments on Elastic Beanstalk.',
      ],
    },
  },
  {
    id: 'microsoft-agents-league',
    organization: 'Microsoft Agents League Hackathon',
    period: { es: 'Sep 2026', en: 'Sep 2026' },
    engagement: { es: 'Participación e Innovación', en: 'Hackathon & Innovation' },
    role: {
      es: 'Arquitectura de Agente Académico de IA',
      en: 'Academic AI Agent Architecture',
    },
    location: 'Guayaquil, Ecuador',
    logo: 'microsoft',
    highlights: {
      es: [
        'Diseño, arquitectura y propuesta técnica de un agente de IA académico inteligente para la orientación universitaria.',
        'Implementación de flujos conversacionales automatizados y validación de competencias en Microsoft AI Skills Fest (2026).',
      ],
      en: [
        'Designed, architected, and proposed an intelligent academic AI agent for university student guidance.',
        'Implemented automated conversational workflows and validated advanced AI skills through Microsoft AI Skills Fest (2026).',
      ],
    },
  },
  {
    id: 'comuna-plus',
    organization: 'Comuna+ · Gestión de Comités Barriales',
    period: { es: 'Jun 2026', en: 'Jun 2026' },
    engagement: { es: 'Producto Mobile & UX/UI', en: 'Mobile Product & UX/UI' },
    role: {
      es: 'Diseño de Producto, Arquitectura de Flujos y Usabilidad',
      en: 'Product Design, Flow Architecture & Usability',
    },
    location: 'Guayaquil, Ecuador',
    linkUrl:
      'https://www.figma.com/design/hejCp8SOPgz2GWiqigIvKA/Proyecto-UX-2?node-id=125-64&p=f&t=MWwvpaIGhwVtOiyD-0',
    linkLabel: {
      es: 'Ver prototipo en Figma',
      en: 'View Figma prototype',
    },
    highlights: {
      es: [
        'Diseño de aplicación móvil con arquitectura de acceso adaptable para dos roles: vecino y directiva/presidente.',
        'Sistema de diseño, inventario completo de pantallas y mockups de alta fidelidad en Figma.',
        'Evaluación heurística con Heurio y planificación de pruebas de usabilidad con Maze y cuestionario UEQ.',
      ],
      en: [
        'Designed a mobile neighborhood committee platform with an adaptable dual-role login architecture (resident and board member/president).',
        'Built a cohesive design system, full screen inventory, and high-fidelity Figma prototypes.',
        'Conducted heuristic evaluations with Heurio and structured usability testing with Maze and the UEQ framework.',
      ],
    },
  },
  {
    id: 'independent',
    organization: 'Desarrollo Independiente & Open Source',
    current: true,
    period: { es: '2023 – Presente', en: '2023 – Present' },
    engagement: { es: 'Productos propios', en: 'Independent engineering' },
    role: {
      es: 'Arquitecto & Desarrollador Full-Stack',
      en: 'Full-Stack Architect & Developer',
    },
    location: 'Guayaquil, Ecuador',
    highlights: {
      es: [
        'Diseño de productos end-to-end como SoundVault (PWA de streaming autorizado y offline-first) y FlowDesk (productividad en Angular).',
        'Definición explícita de arquitectura mediante ADRs, especificaciones UX, contratos OpenAPI y separación estricta de dominios.',
        'Implementación de seguridad práctica: CSRF, límites de carga, máquinas de estado auditadas y pruebas unitarias/integración/E2E.',
        'Construcción de interfaces enfocadas en legibilidad, rendimiento fluido y mantenimiento sostenible a largo plazo.',
      ],
      en: [
        'Designing end-to-end products such as SoundVault (authorized offline-first media PWA) and FlowDesk (developer productivity in Angular).',
        'Authoring explicit technical architecture through ADRs, UX specifications, OpenAPI contracts, and strict domain boundaries.',
        'Implementing pragmatic security: CSRF protection, upload bounds, audited state machines, and unit/integration/E2E test suites.',
        'Crafting interfaces focused on readability, smooth performance, and long-term maintainability.',
      ],
    },
  },
  {
    id: 'it-ecuador',
    organization: 'IT Ecuador · IKEA',
    period: { es: 'May – Oct 2022', en: 'May – Oct 2022' },
    engagement: { es: 'Pasantía profesional', en: 'Internship' },
    role: {
      es: 'Desarrollador de Software · Pasantía',
      en: 'Software Developer · Internship',
    },
    location: 'Guayaquil, Ecuador',
    logo: 'ikea',
    highlights: {
      es: [
        'Integración en entornos reales de desarrollo en producción aplicando estándares de calidad de software.',
        'Control de versiones colaborativo con Git y optimización de flujos de código en equipo.',
      ],
      en: [
        'Integrated into production development environments applying software quality standards.',
        'Managed collaborative version control with Git and streamlined team code workflows.',
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'ug',
    degree: {
      es: 'Ingeniería de Software',
      en: 'Software Engineering',
    },
    institution: 'Universidad de Guayaquil',
    period: { es: '2023 – 2028', en: '2023 – 2028' },
    location: 'Guayaquil, Ecuador',
    status: { es: 'En curso', en: 'In progress' },
    completed: false,
    highlight: {
      es: 'Miembro de Proyecto Células de Alto Rendimiento',
      en: 'Member of the High-Performance Cells Project',
    },
    logo: 'ug',
  },
  {
    id: 'franciscano-salitre',
    degree: {
      es: 'Bachiller en Contabilidad',
      en: 'High School Diploma in Accounting',
    },
    institution: 'Unidad Educativa Franciscano Salitre',
    period: { es: '2016 – 2022', en: '2016 – 2022' },
    location: 'Guayaquil, Ecuador',
    status: { es: 'Finalizado', en: 'Completed' },
    completed: true,
    highlight: {
      es: 'Estructuración, depuración y análisis de datos financieros mediante Excel avanzado y ERPs para toma de decisiones.',
      en: 'Financial data structuring, auditing, and reporting with advanced Excel and ERP systems for decision-making.',
    },
    logo: 'school',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ai-skills-fest-2026',
    title: {
      es: 'Microsoft AI Skills Fest 2026',
      en: 'Microsoft AI Skills Fest 2026',
    },
    issuer: 'Microsoft',
    date: { es: 'Oct 2026', en: 'Oct 2026' },
    category: 'ai',
    pdfUrl: './images/ai-skills-fest-2026.png',
  },
  {
    id: 'agentes-ia-mouredev',
    title: {
      es: 'Desarrollo con IA: Programa con Agentes',
      en: 'AI Development: Building with Agents',
    },
    issuer: 'MoureDev · BIG school',
    date: { es: 'Dic 2026', en: 'Dec 2026' },
    category: 'ai',
    isBootcamp: true,
    pdfUrl: './certificates/desarrollo-agentes-ia-mouredev.pdf',
  },
  {
    id: 'bootcamp-aws-ai',
    title: {
      es: 'Bootcamp de AWS AI Practitioner',
      en: 'AWS AI Practitioner Bootcamp',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'ai',
    isBootcamp: true,
    pdfUrl: './certificates/bootcamp-aws-ai-practitioner.pdf',
  },
  {
    id: 'bootcamp-devops',
    title: {
      es: 'Bootcamp de DevOps (+34 h)',
      en: 'DevOps Bootcamp (34+ hrs)',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'cloud',
    isBootcamp: true,
    pdfUrl: './certificates/bootcamp-devops.pdf',
  },
  {
    id: 'bootcamp-agentes-kiro',
    title: {
      es: 'Bootcamp Desarrollo basado en Agentes con Kiro',
      en: 'Agent-Driven Software Development Bootcamp with Kiro',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'ai',
    isBootcamp: true,
    pdfUrl: './certificates/bootcamp-agentes-kiro.pdf',
  },
  {
    id: 'bootcamp-aws-fundamentos',
    title: {
      es: 'Bootcamp de Fundamentos de AWS',
      en: 'AWS Fundamentals Bootcamp',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'cloud',
    isBootcamp: true,
    pdfUrl: './certificates/bootcamp-fundamentos-aws.pdf',
  },
  {
    id: 'bootcamp-sc-900',
    title: {
      es: 'Bootcamp SC-900 · Seguridad y Cumplimiento Cloud',
      en: 'SC-900 Bootcamp · Cloud Security & Compliance',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'cloud',
    isBootcamp: true,
    pdfUrl: './certificates/bootcamp-sc-900.pdf',
  },
  {
    id: 'claude-code',
    title: {
      es: 'Desarrollo de Software con Claude Code',
      en: 'Software Development with Claude Code',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'ai',
    pdfUrl: './certificates/curso-claude-code.pdf',
  },
  {
    id: 'docker-pro',
    title: {
      es: 'Curso Profesional de Docker',
      en: 'Professional Docker Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'cloud',
    pdfUrl: './certificates/curso-docker.pdf',
  },
  {
    id: 'kubernetes-pro',
    title: {
      es: 'Curso Profesional de Kubernetes',
      en: 'Professional Kubernetes Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'cloud',
    pdfUrl: './certificates/curso-kubernetes.pdf',
  },
  {
    id: 'typescript-pro',
    title: {
      es: 'Curso Profesional de TypeScript',
      en: 'Professional TypeScript Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'dev',
    pdfUrl: './certificates/curso-typescript.pdf',
  },
  {
    id: 'react-pro',
    title: {
      es: 'Curso Profesional de React',
      en: 'Professional React Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'dev',
    pdfUrl: './certificates/curso-react.pdf',
  },
  {
    id: 'nodejs-pro',
    title: {
      es: 'Curso Profesional de Node.js',
      en: 'Professional Node.js Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'dev',
    pdfUrl: './certificates/curso-nodejs.pdf',
  },
  {
    id: 'langchain',
    title: {
      es: 'LangChain: Framework de IA para Desarrolladores',
      en: 'LangChain: AI Framework for Developers',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'ai',
    pdfUrl: './certificates/curso-langchain.pdf',
  },
  {
    id: 'ai-engineer-python',
    title: {
      es: 'Fundamentos de Ingeniero IA con Python',
      en: 'AI Engineer Fundamentals with Python',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'ai',
    pdfUrl: './certificates/curso-ingeniero-ia-python.pdf',
  },
  {
    id: 'openai-api',
    title: {
      es: 'Cómo Consumir la API de OpenAI',
      en: 'Consuming the OpenAI API',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'ai',
    pdfUrl: './certificates/curso-openai-api.pdf',
  },
  {
    id: 'prompt-engineering',
    title: {
      es: 'Curso de Ingeniería de Prompts',
      en: 'Prompt Engineering Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'ai',
    pdfUrl: './certificates/curso-ingenieria-prompts.pdf',
  },
  {
    id: 'ia-csharp-azure',
    title: {
      es: 'Apps de Inteligencia Artificial con C# y Azure',
      en: 'AI Applications with C# and Azure',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'ai',
    pdfUrl: './certificates/curso-ia-csharp-azure.pdf',
  },
  {
    id: 'mapa-ai-engineer',
    title: {
      es: 'Inauguración y Mapa del AI Engineer',
      en: 'AI Engineer Roadmap & Foundations',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'ai',
    pdfUrl: './certificates/mapa-ai-engineer.pdf',
  },
  {
    id: 'vscode-copilot',
    title: {
      es: 'Visual Studio Code y GitHub Copilot',
      en: 'Visual Studio Code & GitHub Copilot',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'dev',
    pdfUrl: './certificates/curso-vscode-copilot.pdf',
  },
  {
    id: 'deploy-servidores',
    title: {
      es: 'Curso Profesional de Deploy en Servidores',
      en: 'Professional Server Deployment Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'cloud',
    pdfUrl: './certificates/curso-deploy-servidores.pdf',
  },
  {
    id: 'fundamentos-aws',
    title: {
      es: 'Curso de Fundamentos de AWS',
      en: 'AWS Fundamentals Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'cloud',
    pdfUrl: './certificates/curso-fundamentos-aws.pdf',
  },
  {
    id: 'fundamentos-azure',
    title: {
      es: 'Curso de Fundamentos de Azure',
      en: 'Microsoft Azure Fundamentals Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'cloud',
    pdfUrl: './certificates/curso-fundamentos-azure.pdf',
  },
  {
    id: 'fin-semana-cloud',
    title: {
      es: 'Fin de Semana Cloud',
      en: 'Cloud Architecture Weekend',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'cloud',
    pdfUrl: './certificates/fin-de-semana-cloud.pdf',
  },
  {
    id: 'github-a-fondo',
    title: {
      es: 'Curso a Fondo de GitHub',
      en: 'GitHub In-Depth Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'dev',
    pdfUrl: './certificates/curso-github-a-fondo.pdf',
  },
  {
    id: 'git-pro',
    title: {
      es: 'Curso Profesional de Git',
      en: 'Professional Git Course',
    },
    issuer: 'Código Facilito',
    date: { es: 'Nov 2026', en: 'Nov 2026' },
    category: 'dev',
    pdfUrl: './certificates/curso-git.pdf',
  },
  {
    id: 'intro-prog-ft',
    title: {
      es: 'Introducción a la Programación (30 h)',
      en: 'Introduction to Programming (30 hrs)',
    },
    issuer: 'Fundación Telefónica Ecuador',
    date: { es: 'Abr 2022', en: 'Apr 2022' },
    category: 'dev',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'alice-ecuaconexion',
    index: '01',
    title: {
      es: 'Alice · Plataforma Corporativa',
      en: 'Alice · Enterprise Platform',
    },
    shortDescription: {
      es: 'Ecosistema interno de Ecuaconexión que unifica CRM de ventas, auditorías, cálculo de comisiones y control biométrico en una sola plataforma.',
      en: 'Internal enterprise suite for Ecuaconexión unifying sales CRM, operational audits, commissions, and biometric workforce tracking.',
    },
    evidenceLines: {
      es: [
        'API Flask por capas + Angular 18',
        'Despliegue continuo en AWS ECS y Docker',
        'CRM, auditorías y módulo biométrico',
      ],
      en: [
        'Layered Flask API + Angular 18',
        'Continuous delivery on AWS ECS & Docker',
        'Sales CRM, audits & biometric module',
      ],
    },
    accentColor: '#0D339E',
    accentSoft: '#EBF0FA',
    badgeTag: 'ALICE · ENTERPRISE',
    stack: [
      { name: 'Angular 18' },
      { name: 'TypeScript', highlight: '#1D4ED8' },
      { name: 'Python · Flask', highlight: '#0F766E' },
      { name: 'Angular Material' },
      { name: 'AWS ECS', highlight: '#C2410C' },
      { name: 'Docker' },
    ],
    overview: {
      es: 'Alice centraliza la operación comercial y laboral de Ecuaconexión integrando múltiples servicios (API de ventas, API biométrica y servicio de correo) detrás de una interfaz corporativa modular.',
      en: 'Alice centralizes commercial and workforce operations at Ecuaconexión by coordinating multiple services (sales API, biometric API, and mail service) behind a modular Angular interface.',
    },
    disclaimer: {
      es: 'Por confidencialidad empresarial, el código fuente y los datos operativos no son públicos; las vistas presentadas representan la arquitectura funcional del sistema.',
      en: 'Due to corporate confidentiality, source code and operational data remain private; showcased visuals represent the system architecture.',
    },
    caseHeadline: {
      es: 'Operación comercial, auditoría y biometría bajo estándares estrictos',
      en: 'Commercial operations, audits, and biometrics under strict engineering standards',
    },
    caseSummary: {
      es: 'Se consolidó una arquitectura en capas desacopladas y un flujo disciplinado de ramas (feat → release/QA → master) con despliegue automático a producción y pruebas de borde sobre reglas críticas de negocio.',
      en: 'Established a decoupled layered architecture and disciplined branching workflow (feat → release/QA → master) with automated production deployments and edge-case tests on business-critical rules.',
    },
    kpis: [
      {
        value: { es: '3 APIs', en: '3 APIs' },
        label: { es: 'Ventas, biométrico y correo integrados', en: 'Sales, biometric & mail integrated' },
      },
      {
        value: { es: '4 capas', en: '4 layers' },
        label: { es: 'Controllers, services, repository y models', en: 'Controllers, services, repository & models' },
      },
      {
        value: { es: 'AWS + On-Prem', en: 'AWS + On-Prem' },
        label: { es: 'Despliegue híbrido con ECS y Docker', en: 'Hybrid delivery with ECS & Docker' },
      },
      {
        value: { es: 'QA Gate', en: 'QA Gate' },
        label: { es: 'Validación estricta en permisos y comisiones', en: 'Strict QA gates on permissions & commissions' },
      },
    ],
    stages: [
      {
        index: '01',
        title: { es: 'Problema', en: 'Problem' },
        body: {
          es: 'El crecimiento de reglas comerciales (permisos por perfil, comisiones, metas y trazabilidad biométrica) exigía evitar lógica duplicada, proteger contratos entre frontend y backend y reducir riesgos en cada despliegue.',
          en: 'Growing business rules (role permissions, commissions, targets, and biometric tracking) required eliminating duplicated logic, protecting frontend-backend contracts, and minimizing release risk.',
        },
      },
      {
        index: '02',
        title: { es: 'Intervención', en: 'Intervention' },
        body: {
          es: 'Separación estricta por capas en la API Flask, migración progresiva de paneles hacia Angular 18 standalone + Angular Material, pruebas en Pytest sobre casos borde y pipelines automatizados en GitHub Actions hacia AWS ECS.',
          en: 'Strict layered boundaries in the Flask API, progressive panel migration to Angular 18 standalone + Angular Material, Pytest edge-case coverage, and automated GitHub Actions pipelines to AWS ECS.',
        },
      },
      {
        index: '03',
        title: { es: 'Estado', en: 'Status' },
        body: {
          es: 'Plataforma en producción y evolución continua, con documentación técnica viva, flujos de QA reproducibles y migración activa de módulos del panel de asesores.',
          en: 'In active production and continuous evolution, backed by living technical documentation, repeatable QA checks, and ongoing advisor panel modernization.',
        },
      },
    ],
    myRole: {
      es: 'Desarrollo full-stack en backend Flask y frontend Angular 18, mantenimiento de contratos entre servicios, migración de módulos internos y aseguramiento de calidad previa a producción.',
      en: 'Full-stack development across Flask backend and Angular 18 frontend, service contract maintenance, internal module migration, and pre-production quality assurance.',
    },
    achievements: {
      es: [
        'Mantenimiento de separación limpia controllers → services → repository → models sin duplicación de reglas.',
        'Cobertura de pruebas de borde en permisos por perfil, ventas, comisiones y metas.',
        'Integración centralizada de servicios corporativos (ventas, biométrico y notificaciones por correo).',
        'Alineación del flujo de entregas con QA automatizado y despliegues seguros a AWS ECS.',
      ],
      en: [
        'Maintained clean controllers → services → repository → models separation without duplicated business rules.',
        'Added edge-case test coverage for role permissions, sales workflows, commissions, and targets.',
        'Centralized integrations across sales, biometric hardware API, and corporate email services.',
        'Aligned release workflows with structured QA checks and reliable AWS ECS deployments.',
      ],
    },
    mockupVariant: 'alice',
  },
  {
    slug: 'soundvault',
    index: '02',
    title: {
      es: 'SoundVault · PWA de Música',
      en: 'SoundVault · Personal Music PWA',
    },
    shortDescription: {
      es: 'PWA de música personal sin anuncios con streaming HTTP Range de contenido autorizado, descargas offline reales y sincronización móvil.',
      en: 'Ad-free personal music PWA featuring authorized HTTP Range streaming, true offline downloads, and mobile packaging.',
    },
    evidenceLines: {
      es: [
        'Monorepo React + Express + PostgreSQL',
        'Streaming HTTP Range y motor de audio desacoplado',
        'Upload seguro con CSRF y pruebas aisladas',
      ],
      en: [
        'React + Express + PostgreSQL monorepo',
        'HTTP Range streaming & decoupled AudioEngine',
        'CSRF-protected uploads & isolated test DB',
      ],
    },
    accentColor: '#C2410C',
    accentSoft: '#FFF3E8',
    badgeTag: 'SOUNDVAULT · PWA',
    stack: [
      { name: 'React', highlight: '#0369A1' },
      { name: 'TypeScript', highlight: '#1D4ED8' },
      { name: 'Node.js · Express' },
      { name: 'PostgreSQL', highlight: '#0F766E' },
      { name: 'Prisma' },
      { name: 'Docker' },
    ],
    externalUrl: 'https://github.com/JhonnyC2004/SoundVault',
    externalLabel: { es: 'VER REPOSITORIO EN GITHUB', en: 'VIEW GITHUB REPOSITORY' },
    overview: {
      es: 'SoundVault nace como una plataforma personal de audio enfocada en la propiedad del catálogo: solo reproduce demos libres de derechos o contenido subido con confirmación explícita de licencia, sin raspar servicios de terceros.',
      en: 'SoundVault is built around catalog ownership: it streams only royalty-free demos or user-uploaded audio with explicit rights confirmation, without scraping third-party services.',
    },
    caseHeadline: {
      es: 'Audio fluido y arquitectura desacoplada pensada desde contratos',
      en: 'Smooth audio playback backed by contract-first architecture',
    },
    caseSummary: {
      es: 'Diseñado como un monorepo con documentación normativa separada en UX y contratos técnicos. En el cliente, AudioEngine y PlayerService actúan como singletons desacoplados observables mediante hooks.',
      en: 'Engineered as a monorepo with normative UX and technical contracts. On the client, AudioEngine and PlayerService run as decoupled singletons observed cleanly via React hooks.',
    },
    kpis: [
      {
        value: { es: 'Range 206', en: 'Range 206' },
        label: { es: 'Streaming progresivo con salto instantáneo', en: 'Progressive streaming with instant seek' },
      },
      {
        value: { es: 'Offline', en: 'Offline' },
        label: { es: 'Arquitectura PWA + Capacitor móvil', en: 'PWA architecture + mobile Capacitor sync' },
      },
      {
        value: { es: 'CSRF + Límites', en: 'CSRF + Bounds' },
        label: { es: 'Subida privada fuera del webroot', en: 'Private uploads stored outside webroot' },
      },
      {
        value: { es: 'CC0 Seed', en: 'CC0 Seed' },
        label: { es: 'Catálogo sintético reproducible e idempotente', en: 'Idempotent synthetic demo catalog' },
      },
    ],
    stages: [
      {
        index: '01',
        title: { es: 'Problema', en: 'Problem' },
        body: {
          es: 'Las apps de música convencionales acoplan el reproductor a la interfaz, dependen de anuncios y rara vez resuelven bien la persistencia offline ni el control de licencias sobre archivos propios.',
          en: 'Conventional media web apps tightly couple audio elements to React views, rely on ads, and rarely handle offline persistence or strict upload governance cleanly.',
        },
      },
      {
        index: '02',
        title: { es: 'Intervención', en: 'Intervention' },
        body: {
          es: 'Monorepo TypeScript con API Express + Prisma + PostgreSQL, endpoints de streaming HTTP Range, carga segura con Argon2/CSRF y un motor de reproducción singleton (AudioEngine + PlayerService) desacoplado de las vistas.',
          en: 'TypeScript monorepo with Express + Prisma + PostgreSQL API, HTTP Range streaming endpoints, secure upload pipeline with CSRF & size/duration limits, and a decoupled singleton AudioEngine.',
        },
      },
      {
        index: '03',
        title: { es: 'Estado', en: 'Status' },
        body: {
          es: 'Base full-stack operativa con catálogo, búsqueda, historial, subida privada, pruebas de integración contra PostgreSQL aislado y sincronización lista para Android/iOS con Capacitor.',
          en: 'Operational full-stack foundation with catalog, search, history, private uploads, isolated PostgreSQL integration tests, and Capacitor mobile sync targets.',
        },
      },
    ],
    myRole: {
      es: 'Concepción completa del producto, especificación UX y técnica, arquitectura del monorepo, implementación de API/streaming, diseño del motor de audio y suite de pruebas.',
      en: 'End-to-end product conception, UX & technical specifications, monorepo architecture, streaming API implementation, decoupled audio engine, and test suite.',
    },
    achievements: {
      es: [
        'Desacoplamiento total del elemento de audio mediante AudioEngine, PlayerService y hook usePlayerStore.',
        'Protección de uploads privados con sesión, CSRF, confirmación de derechos, rate limiting y almacenamiento fuera del webroot.',
        'Pruebas de integración automatizadas contra una instancia PostgreSQL dedicada de testing en Docker.',
        'Documentación normativa completa de UX, modelo de datos, seguridad y backlog por fases.',
      ],
      en: [
        'Decoupled audio playback completely from UI views via AudioEngine, PlayerService, and usePlayerStore.',
        'Hardened private audio uploads with session auth, CSRF checks, rights confirmation, rate limits, and storage outside webroot.',
        'Built automated integration tests running against an isolated Docker PostgreSQL test profile.',
        'Authored full normative documentation spanning UX flows, data model, security, and phased backlog.',
      ],
    },
    mockupVariant: 'soundvault',
  },
  {
    slug: 'servigest',
    index: '03',
    title: {
      es: 'ServiGest · Mesa de Servicio SLA',
      en: 'ServiGest · SLA Service Desk',
    },
    shortDescription: {
      es: 'Plataforma web para gestionar solicitudes de servicio técnico, asignar especialistas según capacidad y controlar plazos SLA en vivo.',
      en: 'Web platform to orchestrate technical service requests, assign specialists by capacity, and monitor SLA deadlines live.',
    },
    evidenceLines: {
      es: [
        'Máquina de estados explícita y auditada',
        'Control de SLA por prioridad + alertas SSE',
        'Vitest, Supertest y E2E con Playwright',
      ],
      en: [
        'Explicit audited state machine',
        'Priority-based SLA rules + live SSE alerts',
        'Vitest, Supertest & Playwright E2E suite',
      ],
    },
    accentColor: '#0F766E',
    accentSoft: '#E9F7F5',
    badgeTag: 'SERVIGEST · OPS',
    stack: [
      { name: 'React + Vite', highlight: '#0369A1' },
      { name: 'TypeScript', highlight: '#1D4ED8' },
      { name: 'Tailwind · shadcn/ui' },
      { name: 'Node.js · Express' },
      { name: 'PostgreSQL · Prisma', highlight: '#0F766E' },
      { name: 'Playwright' },
    ],
    overview: {
      es: 'ServiGest sustituye el seguimiento informal por correo o llamadas con un registro único auditado para 4 roles (Coordinador, Técnico, Cliente y Administrador), garantizando que ninguna solicitud se pierda ni venza sin visibilidad.',
      en: 'ServiGest replaces fragmented phone and email tracking with a single audited workflow across 4 roles (Coordinator, Technician, Client, and Admin) so no service ticket slips past its SLA.',
    },
    caseHeadline: {
      es: 'Asignación inteligente y cumplimiento de SLA controlado en backend',
      en: 'Rule-enforced technician assignment and backend-calculated SLAs',
    },
    caseSummary: {
      es: 'Toda transición sigue una máquina de estados estricta con historial inmutable. El backend calcula los plazos SLA (4h crítica, 8h alta, 24h media, 72h baja) y notifica en tiempo real vía Server-Sent Events (SSE).',
      en: 'Every transition follows an explicit state machine with full audit trails. The backend enforces SLA windows (4h critical, 8h high, 24h medium, 72h low) and broadcasts live updates over Server-Sent Events (SSE).',
    },
    kpis: [
      {
        value: { es: '4 roles', en: '4 roles' },
        label: { es: 'Coordinador, técnico, cliente y admin', en: 'Coordinator, technician, client & admin' },
      },
      {
        value: { es: '4h – 72h', en: '4h – 72h' },
        label: { es: 'Reglas SLA calculadas en el backend', en: 'Backend-enforced SLA priority windows' },
      },
      {
        value: { es: 'SSE en vivo', en: 'Live SSE' },
        label: { es: 'Notificaciones en tiempo real sin polling', en: 'Real-time in-app notifications without polling' },
      },
      {
        value: { es: '3 niveles', en: '3 test tiers' },
        label: { es: 'Unitarias, integración y Playwright E2E', en: 'Unit, integration & Playwright E2E' },
      },
    ],
    stages: [
      {
        index: '01',
        title: { es: 'Problema', en: 'Problem' },
        body: {
          es: 'Las solicitudes técnicas atendidas por correo o llamadas generan asignaciones desbalanceadas, pérdida de trazabilidad y vencimientos silenciosos de plazos comprometidos con clientes.',
          en: 'Technical requests handled over email and phone lead to overloaded technicians, zero auditability, and silent SLA breaches.',
        },
      },
      {
        index: '02',
        title: { es: 'Intervención', en: 'Intervention' },
        body: {
          es: 'Plataforma full-stack con máquina de estados auditable, asignación restringida a especialidad y carga disponible, contrato OpenAPI + Swagger UI, eventos en vivo por SSE y semillas demo realistas.',
          en: 'Full-stack platform featuring an auditable state machine, specialty & workload-gated assignment, OpenAPI + Swagger docs, live SSE notifications, and realistic demo seeds.',
        },
      },
      {
        index: '03',
        title: { es: 'Estado', en: 'Status' },
        body: {
          es: 'Sistema completo y defendido como proyecto integrador en la Universidad de Guayaquil (2026), respaldado por pruebas automatizadas de backend, componentes y flujos E2E.',
          en: 'Completed capstone platform at Universidad de Guayaquil (2026), verified end-to-end with backend, component, and Playwright E2E suites.',
        },
      },
    ],
    myRole: {
      es: 'Arquitectura full-stack, modelado de estados y reglas SLA en PostgreSQL/Prisma, desarrollo de interfaces orientadas al coordinador en React + Tailwind y automatización de pruebas.',
      en: 'Full-stack architecture, state-machine and SLA modeling in PostgreSQL/Prisma, coordinator-focused React + Tailwind UI, and automated testing.',
    },
    achievements: {
      es: [
        'Máquina de estados completa (registrada → aprobada → asignada → en proceso ⇄ pendiente → resuelta → cerrada + reapertura auditada).',
        'Validación en backend de especialidad y carga máxima del técnico antes de permitir cualquier asignación.',
        'Contrato OpenAPI (YAML) y Swagger UI sincronizados con la API REST en Express.',
        'Cobertura integral combinando Vitest, Supertest, Testing Library y Playwright.',
      ],
      en: [
        'Implemented full ticket lifecycle state machine with audited reopening and cancellation rules.',
        'Enforced technician specialty and maximum workload checks directly in backend domain logic.',
        'Published OpenAPI (YAML) contract and Swagger UI aligned with the Express REST API.',
        'Delivered multi-tier test automation using Vitest, Supertest, Testing Library, and Playwright.',
      ],
    },
    mockupVariant: 'servigest',
  },
  {
    slug: 'flowdesk',
    index: '04',
    title: {
      es: 'FlowDesk · Productividad Dev',
      en: 'FlowDesk · Developer Productivity',
    },
    shortDescription: {
      es: 'Aplicación web de productividad para desarrolladores con gestión de proyectos, tablero Kanban interactivo, métricas y temporizador Pomodoro.',
      en: 'Developer productivity web app combining project management, interactive Kanban board, progress metrics, and a Pomodoro timer.',
    },
    evidenceLines: {
      es: [
        'Angular standalone + Signals + CDK',
        'Fronteras estrictas core / features / shared',
        'Persistencia local + pruebas con Vitest',
      ],
      en: [
        'Angular standalone + Signals + CDK',
        'Strict core / features / shared boundaries',
        'LocalStorage persistence + Vitest tests',
      ],
    },
    accentColor: '#5B21B6',
    accentSoft: '#F3EEFF',
    badgeTag: 'FLOWDESK · ANGULAR',
    stack: [
      { name: 'Angular', highlight: '#B91C1C' },
      { name: 'TypeScript Strict', highlight: '#1D4ED8' },
      { name: 'Angular Signals' },
      { name: 'Angular CDK' },
      { name: 'CSS Variables' },
      { name: 'Vitest', highlight: '#4D7C0F' },
    ],
    externalUrl: 'https://github.com/JhonnyC2004/FlowDesk',
    externalLabel: { es: 'VER REPOSITORIO EN GITHUB', en: 'VIEW GITHUB REPOSITORY' },
    overview: {
      es: 'FlowDesk está diseñado para desarrolladores independientes y estudiantes de ingeniería que buscan organizar proyectos, mover tareas en Kanban y medir sesiones de foco profundo sin fricción ni cuentas obligatorias.',
      en: 'FlowDesk is crafted for independent developers and engineering students to organize projects, track Kanban workflows, and run deep-focus Pomodoro sessions without account friction.',
    },
    caseHeadline: {
      es: 'Simplicidad deliberada y arquitectura modular en Angular moderno',
      en: 'Deliberate simplicity powered by modern modular Angular',
    },
    caseSummary: {
      es: 'Construido con Angular standalone, Signals reactivos y Angular CDK sobre una separación estricta donde el dominio vive en core y las funcionalidades nunca se acoplan directamente entre sí.',
      en: 'Built with standalone Angular, reactive Signals, and Angular CDK on top of strict domain separation where core holds state and feature slices remain independent.',
    },
    kpis: [
      {
        value: { es: 'Signals', en: 'Signals' },
        label: { es: 'Estado reactivo limpio y predecible', en: 'Predictable fine-grained reactivity' },
      },
      {
        value: { es: 'Kanban CDK', en: 'CDK Kanban' },
        label: { es: 'Interacciones fluidas sin dependencias pesadas', en: 'Smooth drag interactions without bloat' },
      },
      {
        value: { es: '0 backend', en: 'Zero backend' },
        label: { es: 'Persistencia local instantánea en navegador', en: 'Instant browser persistence via LocalStorage' },
      },
      {
        value: { es: 'ADRs', en: 'ADRs' },
        label: { es: 'Decisiones y auditorías técnicas documentadas', en: 'Documented architecture decisions & audits' },
      },
    ],
    stages: [
      {
        index: '01',
        title: { es: 'Problema', en: 'Problem' },
        body: {
          es: 'Muchas herramientas de productividad fragmentan tareas, tablero y foco (Pomodoro) en aplicaciones distintas o añaden complejidad innecesaria para flujos individuales.',
          en: 'Many productivity tools split tasks, Kanban boards, and Pomodoro focus across separate apps or overwhelm solo workflows with enterprise noise.',
        },
      },
      {
        index: '02',
        title: { es: 'Intervención', en: 'Intervention' },
        body: {
          es: 'Arquitectura frontend estricta (core / features / shared), sistema de diseño basado en variables CSS nativas, datos iniciales de demostración y pruebas unitarias con Vitest.',
          en: 'Strict frontend architecture (core / features / shared), design tokens built with native CSS variables, seeded demo workspace, and unit tests in Vitest.',
        },
      },
      {
        index: '03',
        title: { es: 'Estado', en: 'Status' },
        body: {
          es: 'MVP en evolución activa con requisitos, arquitectura, ADRs y bitácora de auditorías versionados directamente en el repositorio.',
          en: 'Actively evolving MVP with versioned requirements, architecture specs, ADRs, and continuous review logs inside the repository.',
        },
      },
    ],
    myRole: {
      es: 'Autor principal: definición de requerimientos, decisiones arquitectónicas (ADRs), implementación de módulos Angular standalone y aseguramiento de calidad con TypeScript estricto y Vitest.',
      en: 'Lead author: requirements engineering, ADRs, standalone Angular feature implementation, and strict TypeScript + Vitest quality enforcement.',
    },
    achievements: {
      es: [
        'Aislamiento estricto del dominio en src/app/core sin dependencias cruzadas entre features.',
        'Integración de tablero Kanban (Angular CDK), dashboard de progreso y temporizador Pomodoro en un solo flujo.',
        'Sistema visual consistente construido con variables CSS nativas sin overhead de frameworks pesados.',
        'Flujo disciplinado de verificación (typecheck app, typecheck tests, Vitest y revisión de diffs).',
      ],
      en: [
        'Enforced strict domain isolation under src/app/core with zero cross-feature coupling.',
        'Unified Angular CDK Kanban board, progress dashboard, and Pomodoro focus timer in one coherent experience.',
        'Engineered a clean token-driven interface using native CSS variables without framework bloat.',
        'Maintained disciplined verification pipelines across strict TypeScript checks, Vitest, and review logs.',
      ],
    },
    mockupVariant: 'flowdesk',
  },
];
