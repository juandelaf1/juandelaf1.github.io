export const UI = {
  en: {
    nav: {
      projects: 'Projects',
      approach: 'Approach',
      about: 'About',
      engineering: 'Engineering',
      experiments: 'Experiments',
      building: 'Building',
      resume: 'Resume (PDF)',
    },
    footer: {
      role: 'Data & AI Engineer',
      tagline: 'Building reliable data and AI solutions close to real business problems.',
      resume: 'Resume (PDF)',
    },
    hero: {
      position: 'Data & AI Engineer',
      eyebrow: 'Madrid, Spain · Remote-friendly · Open to opportunities',
      tagline:
        'I build reliable software and intelligent data products that turn messy, real-world data into practical solutions and decisions teams can trust.',
      differentiator:
        'Pipelines, APIs, data models, AI applications, and decision systems — designed from the business problem out, with testing, validation, evaluation, and clear trade-offs.',
      tags: ['Data Engineering', 'Analytics Engineering', 'Applied AI', 'Backend & APIs'],
      ctaWork: 'View selected work',
      ctaContact: 'Contact',
      ctaViewCV: 'View CV',
      ctaResume: 'Download CV (PDF)',
      ctaGithub: 'GitHub',
      profileTitle: 'Profile',
      profile: [
        { label: 'Based in', value: 'Madrid, Spain · Remote' },
        { label: 'Focus', value: 'Data products end to end: ingestion, pipelines, APIs and interfaces' },
        { label: 'Stack', value: 'Python · SQL · FastAPI · DuckDB · dbt · Docker · TypeScript' },
        { label: 'Building', value: 'DataScope and Golden Forecast' },
      ],
    },
    home: {
      selectedWorkKicker: 'Case studies',
      selectedWork: 'Selected work',
      selectedWorkLede:
        'Four case studies from the full portfolio, each with architecture, a runnable demo and verified evidence.',
      capabilitiesKicker: 'What I do',
      capabilitiesHeading: 'From raw data to reliable products',
      capabilitiesLede:
        'Four areas where I design, build and test systems end to end.',
      capabilities: [
        {
          path: '/projects/datascope',
          title: 'Data & Analytics Engineering',
          description:
            'Pipelines, data contracts and analytical models built for decisions, with quality gates and tests from ingestion to marts.',
          proof:
            'DataScope — 96 tests, 6 dbt/DuckDB marts, 5,479 curated records; DashLogistics — 112 tests.',
          linkLabel: 'Case study',
        },
        {
          path: '/projects/asesoria',
          title: 'Applied AI & LLM Systems',
          description:
            'Retrieval, validation and human-in-the-loop workflows that keep LLM output grounded, auditable and useful.',
          proof:
            'AsesorIA — 584 tests, grounded citations; CASE — 868 tests, decision workspace with human review.',
          linkLabel: 'Case study',
        },
        {
          path: '/projects/sky-cast',
          title: 'Climate & Decision APIs',
          description:
            'Versioned APIs and geospatial analysis that turn hazard and route data into explainable risk and cost penalties.',
          proof:
            'SkyCast — 2 versioned contracts, 23 test modules; GeoRisk Finder — 41,162 H3 grid cells.',
          linkLabel: 'Case study',
        },
        {
          path: '/approach/05-production-reliability',
          title: 'Delivery & Reliability',
          description:
            'Dockerized services, CI on every push and clear boundaries: every claim maps to a repository, a test run or a live demo.',
          proof:
            'RASPAL — published on PyPI as raspal 0.6.1; Golden Forecast — live ML dashboard on Render.',
          linkLabel: 'Read principle',
        },
      ],
      evidenceKicker: 'Verifiable',
      evidenceHeading: 'Evidence',
      evidenceLede:
        'Every figure below is traceable to a public repository, a CI run or a live demo.',
      evidence: [
        {
          value: '2',
          label: 'Live public demos',
          detail: 'DataScope salary analytics (static site) and Golden Forecast gold ML dashboard on Render.',
        },
        {
          value: '1,660',
          label: 'Automated tests',
          detail: 'AsesorIA 584 · CASE 868 · DataScope 96 · DashLogistics 112.',
        },
        {
          value: '0.6.1',
          label: 'RASPAL on PyPI',
          detail: 'Published as raspal with Docker publishing, tests and a documentation site.',
        },
        {
          value: '7',
          label: 'CI repositories',
          detail:
            'GitHub Actions on AsesorIA, CASE, DataScope, DashLogistics, SkyCast, GeoRisk Finder and impact-fx.',
        },
      ],
      approachKicker: 'How I work',
      approachHeading: 'Engineering discipline from problem to production',
      approachLede:
        'A sample of the five principles behind every project — each grounded in real repositories, not theory.',
      approachLink: 'Read principle',
      approachAll: 'See all five principles',
      ctaKicker: 'Contact',
      ctaHeading: "Let's build reliable data and AI products.",
      ctaText:
        'Open to Data & AI Engineer roles and collaborations where engineering quality, data rigor and business context matter.',
      ctaContact: 'Email me',
      ctaLinkedin: 'LinkedIn',
    },
    projects: {
      title: 'Projects',
      lede:
        'Case studies with architecture, trade-offs, demos and verified results. Each link opens a full write-up or the public repository.',
      caseStudies: 'Case studies',
      featured: 'Featured',
      aiEngineering: 'AI & Engineering',
      dataSystems: 'Data, Climate & Decision',
      otherProjects: 'Other projects',
      caseStudyLink: 'Case study →',
      repository: 'Repository',
      liveDemo: 'Live demo',
      categories: {
        Climate: 'Climate',
        Logistics: 'Logistics',
        'AI/ML': 'AI/ML',
        Analytics: 'Analytics',
        Decision: 'Decision',
        Integration: 'Integration',
      },
      status: {
        production: 'Production',
        development: 'Development',
        archived: 'Archived',
      },
      experimentStatus: {
        exploratory: 'Exploratory',
        completed: 'Completed',
        archived: 'Archived',
      },
      note:
        'Also see experiments for exploratory work, building for in-progress products, and engineering notes for production patterns.',
      noteExperiments: 'experiments',
      noteBuilding: 'building',
      noteEngineering: 'engineering notes',
    },
    approach: {
      title: 'Approach',
      lede:
        'Five principles that shape every data system I build. Each one is grounded in a real project — not theory.',
      principle: 'Principle',
    },
    about: {
      title: 'About',
      sections: {
        beforeData: 'Before data engineering',
        today: 'Today',
        lookingFor: "What I'm looking for",
      },
    },
    resume: {
      print: 'Print / Save as PDF',
      backToSite: 'Back to portfolio',
    },
    caseStudy: {
      backToProjects: 'All projects',
      viewRepository: 'View Repository',
      liveDemo: 'Live Demo',
      documentation: 'Documentation',
      tocLabel: 'On this page',
      runLocally: 'Run locally',
      toc: {
        demo: 'Demo',
        context: 'Context',
        challenges: 'Challenges',
        solution: 'Solution',
        implementation: 'Implementation',
        tradeOffs: 'Trade-offs',
        reliability: 'Reliability',
        results: 'Results',
        lessons: 'Lessons Learned',
      },
    },
    building: {
      milestones: 'Milestones',
      next: 'Next',
      status: {
        planning: 'Planning',
        building: 'Building',
        testing: 'Testing',
        live: 'Live',
      },
    },
    language: {
      switch: 'Español',
      label: 'Language',
    },
  },
  es: {
    nav: {
      projects: 'Proyectos',
      approach: 'Enfoque',
      about: 'Sobre mí',
      engineering: 'Ingeniería',
      experiments: 'Experimentos',
      building: 'En construcción',
      resume: 'CV (PDF)',
    },
    footer: {
      role: 'Data & AI Engineer',
      tagline: 'Construyendo soluciones de datos e IA fiables cerca de problemas reales de negocio.',
      resume: 'CV (PDF)',
    },
    hero: {
      position: 'Data & AI Engineer',
      eyebrow: 'Madrid, España · Disponible en remoto · Abierto a oportunidades',
      tagline:
        'Construyo software fiable y productos de datos inteligentes que convierten datos reales y desordenados en soluciones prácticas y decisiones en las que los equipos pueden confiar.',
      differentiator:
        'Pipelines, APIs, modelos de datos, aplicaciones de IA y sistemas de decisión — diseñados desde el problema de negocio, con testing, validación, evaluación y trade-offs claros.',
      tags: ['Data Engineering', 'Analytics Engineering', 'Applied AI', 'Backend & APIs'],
      ctaWork: 'Ver proyectos seleccionados',
      ctaContact: 'Contactar',
      ctaViewCV: 'Ver CV',
      ctaResume: 'Descargar CV (PDF)',
      ctaGithub: 'GitHub',
      profileTitle: 'Perfil',
      profile: [
        { label: 'Ubicación', value: 'Madrid, España · Remoto' },
        { label: 'Enfoque', value: 'Productos de datos de extremo a extremo: ingesta, pipelines, APIs e interfaces' },
        { label: 'Stack', value: 'Python · SQL · FastAPI · DuckDB · dbt · Docker · TypeScript' },
        { label: 'En construcción', value: 'DataScope y Golden Forecast' },
      ],
    },
    home: {
      selectedWorkKicker: 'Casos de estudio',
      selectedWork: 'Proyectos seleccionados',
      selectedWorkLede:
        'Cuatro casos de estudio del portfolio completo, cada uno con arquitectura, demo ejecutable y evidencia verificada.',
      capabilitiesKicker: 'Qué hago',
      capabilitiesHeading: 'De datos crudos a productos fiables',
      capabilitiesLede:
        'Cuatro áreas en las que diseño, construyo y pruebo sistemas de extremo a extremo.',
      capabilities: [
        {
          path: '/projects/datascope',
          title: 'Ingeniería de Datos y Analítica',
          description:
            'Pipelines, contratos de datos y modelos analíticos diseñados para decidir, con controles de calidad y tests desde la ingesta hasta los marts.',
          proof:
            'DataScope — 96 tests, 6 marts dbt/DuckDB, 5.479 registros curados; DashLogistics — 112 tests.',
          linkLabel: 'Caso de estudio',
        },
        {
          path: '/projects/asesoria',
          title: 'IA Aplicada y Sistemas LLM',
          description:
            'Recuperación, validación y flujos con revisión humana que mantienen la salida del LLM fundamentada, auditable y útil.',
          proof:
            'AsesorIA — 584 tests, citas fundamentadas; CASE — 868 tests, espacio de decisión con revisión humana.',
          linkLabel: 'Caso de estudio',
        },
        {
          path: '/projects/sky-cast',
          title: 'APIs de Clima y Decisión',
          description:
            'APIs versionadas y análisis geoespacial que convierten datos de peligro y rutas en penalizaciones de riesgo y coste explicables.',
          proof:
            'SkyCast — 2 contratos versionados, 23 módulos de test; GeoRisk Finder — 41.162 celdas H3.',
          linkLabel: 'Caso de estudio',
        },
        {
          path: '/approach/05-production-reliability',
          title: 'Entrega y Fiabilidad',
          description:
            'Servicios dockerizados, CI en cada push y límites claros: cada afirmación se corresponde con un repositorio, una ejecución de tests o una demo en vivo.',
          proof:
            'RASPAL — publicado en PyPI como raspal 0.6.1; Golden Forecast — dashboard ML en vivo en Render.',
          linkLabel: 'Leer principio',
        },
      ],
      evidenceKicker: 'Verificable',
      evidenceHeading: 'Evidencia',
      evidenceLede:
        'Cada cifra siguiente es trazable a un repositorio público, una ejecución de CI o una demo en vivo.',
      evidence: [
        {
          value: '2',
          label: 'Demos públicas en vivo',
          detail: 'DataScope analítica salarial (sitio estático) y Golden Forecast dashboard ML del oro en Render.',
        },
        {
          value: '1.660',
          label: 'Tests automatizados',
          detail: 'AsesorIA 584 · CASE 868 · DataScope 96 · DashLogistics 112.',
        },
        {
          value: '0.6.1',
          label: 'RASPAL en PyPI',
          detail: 'Publicado como raspal con publicación Docker, tests y sitio de documentación.',
        },
        {
          value: '7',
          label: 'Repositorios con CI',
          detail:
            'GitHub Actions en AsesorIA, CASE, DataScope, DashLogistics, SkyCast, GeoRisk Finder e impact-fx.',
        },
      ],
      approachKicker: 'Cómo trabajo',
      approachHeading: 'Disciplina de ingeniería del problema a producción',
      approachLede:
        'Una muestra de los cinco principios detrás de cada proyecto, cada uno apoyado en repositorios reales y no en teoría.',
      approachLink: 'Leer principio',
      approachAll: 'Ver los cinco principios',
      ctaKicker: 'Contacto',
      ctaHeading: 'Construyamos productos de datos e IA fiables.',
      ctaText:
        'Abierto a oportunidades como Data & AI Engineer y colaboraciones donde importan la calidad de ingeniería, el rigor con los datos y el contexto de negocio.',
      ctaContact: 'Escríbeme',
      ctaLinkedin: 'LinkedIn',
    },
    projects: {
      title: 'Proyectos',
      lede:
        'Casos de estudio con arquitectura, trade-offs, demos y resultados verificados. Cada enlace abre un análisis completo o el repositorio público.',
      caseStudies: 'Casos de estudio',
      featured: 'Destacado',
      aiEngineering: 'IA e Ingeniería',
      dataSystems: 'Datos, Clima y Decisión',
      otherProjects: 'Otros proyectos',
      caseStudyLink: 'Caso de estudio →',
      repository: 'Repositorio',
      liveDemo: 'Demo en vivo',
      categories: {
        Climate: 'Clima',
        Logistics: 'Logística',
        'AI/ML': 'IA/ML',
        Analytics: 'Analítica',
        Decision: 'Decisión',
        Integration: 'Integración',
      },
      status: {
        production: 'Producción',
        development: 'Desarrollo',
        archived: 'Archivado',
      },
      experimentStatus: {
        exploratory: 'Exploratorio',
        completed: 'Completado',
        archived: 'Archivado',
      },
      note:
        'Ver también experimentos para trabajo exploratorio, en construcción para productos en desarrollo, y notas de ingeniería para patrones de producción.',
      noteExperiments: 'experimentos',
      noteBuilding: 'en construcción',
      noteEngineering: 'notas de ingeniería',
    },
    approach: {
      title: 'Enfoque',
      lede:
        'Cinco principios que moldean cada sistema de datos que construyo. Cada uno está basado en un proyecto real — no en teoría.',
      principle: 'Principio',
    },
    about: {
      title: 'Sobre mí',
      sections: {
        beforeData: 'Antes de la ingeniería de datos',
        today: 'Hoy',
        lookingFor: 'Lo que busco',
      },
    },
    resume: {
      print: 'Imprimir / Guardar como PDF',
      backToSite: 'Volver al portfolio',
    },
    caseStudy: {
      backToProjects: 'Todos los proyectos',
      viewRepository: 'Ver repositorio',
      liveDemo: 'Demo en vivo',
      documentation: 'Documentación',
      tocLabel: 'En esta página',
      runLocally: 'Ejecutar en local',
      toc: {
        demo: 'Demo',
        context: 'Contexto',
        challenges: 'Desafíos',
        solution: 'Solución',
        implementation: 'Implementación',
        tradeOffs: 'Compromisos',
        reliability: 'Fiabilidad',
        results: 'Resultados',
        lessons: 'Lecciones aprendidas',
      },
    },
    building: {
      milestones: 'Hitos',
      next: 'Siguiente',
      status: {
        planning: 'Planificación',
        building: 'En desarrollo',
        testing: 'En pruebas',
        live: 'En vivo',
      },
    },
    language: {
      switch: 'English',
      label: 'Idioma',
    },
  },
} as const;

export type Locale = keyof typeof UI;
export type UIStrings = typeof UI.en;

export function getUI(locale: Locale): UIStrings {
  return UI[locale] as UIStrings;
}
