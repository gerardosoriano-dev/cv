/* exported profile */
const profile = {
  name: 'Juan Gerardo Soriano Soto',
  location: 'Monterrey, MX',
  email: 'contact@gerardosoriano.dev',
  linkedin: 'linkedin.com/in/gerardosoriano97',
  github: 'github.com/gerardosoriano97',
  portfolio: 'gerardosoriano.dev',
  school: 'Universidad Autónoma de Nuevo León (UANL)',
  skills: [
    'Ruby, Ruby on Rails, PostgreSQL, Sidekiq',
    'REST APIs, webhooks, Stripe, Merge HRIS, Singular',
    'RSpec, Docker, Git, GitHub, Datadog, Claude Code',
    'PHP, Symfony, Laravel, C#, .NET, JavaScript, Angular',
  ],
  en: {
    headline: 'Senior Backend Software Engineer · Ruby on Rails',
    summary:
      'Backend engineer with 8+ years in software development, including six years building Everlance’s mileage reimbursement platform. I design Rails APIs, optimize PostgreSQL queries and lead projects from technical design through production.',
    print: 'Print / PDF',
    headings: ['Professional experience', 'Technical skills', 'Education'],
    labels: ['Backend', 'Integrations', 'Testing & tools', 'Other technologies'],
    degree: 'Bachelor’s degree in Multimedia and Digital Animation (2018)',
    jobs: [
      [
        'Motus',
        'Jul 2025 – Present',
        'Senior Software Engineer (Contractor)',
        [
          'Led backend design and rollout of a hybrid reimbursement program in Rails. Combined fixed and variable rates with per-mile payments and defined how each trip counts toward a pay period.',
          'Added Canadian dollar support to the reimbursement engine integration and refined US rate calculations.',
          'Implemented subscription limits on the busiest API endpoint. Restored access to trip history automatically when users upgraded and tracked conversions in Mixpanel.',
          'Coordinated the migration of payment attribution to Singular across Stripe, Google Play and the App Store. Defined technical requirements with Product and reviewed AI-generated code.',
          'Upgraded the Stripe Ruby SDK from 5.55 to 19.6 while preserving the API version and retry behavior.',
        ],
      ],
      [
        'Everlance',
        'Mar 2020 – Jun 2025',
        'Engineer → Intermediate Engineer (Jun 2021) → Senior Engineer (Jun 2022)',
        [
          'Led the Merge HRIS integration, replacing recurring CSV uploads with daily employee synchronization using Sidekiq batch jobs and configurable filters in PostgreSQL.',
          'Fixed tax report failures for large teams and helped automate mileage reports and reimbursement calculations.',
          'Defined APIs with web, iOS and Android teams, reviewed code and mentored new engineers.',
        ],
      ],
      [
        'Doctu',
        'Jan 2019 – Mar 2020',
        'Product Owner & Web Developer Lead',
        ['Led web development and maintenance, estimated engineering effort and planned releases.'],
      ],
      [
        'CDIS',
        'Nov 2017 – Sep 2018',
        'Software Developer',
        [
          'Built backend features with C#, .NET and LINQ, wrote NUnit tests and developed Angular interfaces.',
        ],
      ],
    ],
    detailHeading: 'Selected engineering work',
    earlier: 'Earlier experience',
    details: [
      [
        'Subscription access and trip history',
        'Designed the trip access lifecycle around a limit set by Product. The system distinguished between restricted trips eligible for restoration and expired trips marked for soft deletion.',
      ],
      [
        'Employee filtering and synchronization',
        'Stored source records in PostgreSQL to support department and email filters with individual overrides. Processed records in batches. Added team membership checks to the Merge HRIS sync, blocking updates to accounts outside the syncing team and logging conflicts in Datadog for follow-up.',
      ],
      [
        'Performance and testing',
        'Used EXPLAIN ANALYZE to investigate slow queries and tested the HR integration with large datasets. Wrote RSpec tests covering models, services, webhooks and endpoints.',
      ],
      [
        'Technical design and delivery',
        'Worked with Product to define requirements, documented design alternatives in English and divided projects into milestones. Coordinated technical reviews and production deployments.',
      ],
      [
        'Spec-driven development',
        'Used Claude Code and an internal Motus tool for the Singular migration. Agreed on expected behavior with Product and engineering teams and reviewed the generated implementation.',
      ],
    ],
    internship: [
      'Grupo Milenio',
      'Aug 2016 – Feb 2017',
      'Web Development Intern',
      ['Built Symfony backend features and UI components with Backbone.js and Bootstrap.'],
    ],
    graduate: 'Graduate coursework in Information Security Engineering (4 of 6 terms completed)',
    subjects: 'Cryptography, access control and database security.',
    languages: 'Spanish (native) · English (professional working proficiency)',
    languageHeading: 'Languages',
    training: 'Professional development',
    courses: [
      'PostgreSQL — Platzi, 2026',
      'Introduction to DevOps — EDteam, 2025',
      'Fundamentals of High-Concurrency Architecture (audio course) — Platzi, 2024',
      'Docker Fundamentals — Platzi, 2024',
    ],
  },
  es: {
    headline: 'Ingeniero de software backend senior · Ruby on Rails',
    summary:
      'Ingeniero de backend con más de 8 años en desarrollo de software, seis de ellos en Everlance. Diseño APIs en Rails, optimizo consultas en PostgreSQL y lidero proyectos desde el diseño técnico hasta producción.',
    print: 'Imprimir / PDF',
    headings: ['Experiencia profesional', 'Tecnologías', 'Formación'],
    labels: ['Backend', 'Integraciones', 'Pruebas y herramientas', 'Otras tecnologías'],
    degree: 'Licenciatura en Multimedia y Animación Digital (2018)',
    jobs: [
      [
        'Motus',
        'Jul 2025 – Actualidad',
        'Ingeniero de software senior (contratista)',
        [
          'Lideré el diseño y lanzamiento del backend en Rails de un programa que combina tarifas fijas y variables con pagos por milla. Definí cómo contabilizar cada viaje en su periodo de pago.',
          'Integré el cálculo de reembolsos en dólares canadienses y mejoré el cálculo de tarifas para EE. UU.',
          'Implementé límites de acceso en el endpoint de mayor tráfico. Al activar Premium, los usuarios recuperaban automáticamente su historial de viajes. Medimos la conversión con Mixpanel.',
          'Coordiné la migración a Singular para atribuir pagos de Stripe, Google Play y App Store. Definí requisitos técnicos con Producto y revisé el código generado con IA.',
          'Actualicé la gema de Stripe de 5.55 a 19.6 sin cambiar la versión de la API ni las reglas de reintento.',
        ],
      ],
      [
        'Everlance',
        'Mar 2020 – Jun 2025',
        'Engineer → Intermediate Engineer (jun 2021) → Senior Engineer (jun 2022)',
        [
          'Lideré la integración con Merge HRIS y sustituí las cargas recurrentes de CSV por una sincronización diaria de empleados con procesamiento por lotes en Sidekiq y filtros configurables en PostgreSQL.',
          'Resolví fallos del reporte fiscal anual en equipos grandes y colaboré en la automatización de los reportes de kilometraje y el cálculo de reembolsos.',
          'Definí contratos de API con los equipos web, iOS y Android, revisé código y orienté a nuevos ingenieros.',
        ],
      ],
      [
        'Doctu',
        'Ene 2019 – Mar 2020',
        'Product Owner y líder de desarrollo web',
        [
          'Lideré el desarrollo y mantenimiento de aplicaciones web, estimé esfuerzos y planifiqué entregas.',
        ],
      ],
      [
        'CDIS',
        'Nov 2017 – Sep 2018',
        'Desarrollador de software',
        [
          'Desarrollé funcionalidades con C#, .NET y LINQ, pruebas con NUnit e interfaces con Angular.',
        ],
      ],
    ],
    detailHeading: 'Proyectos y decisiones técnicas',
    earlier: 'Experiencia anterior',
    details: [
      [
        'Suscripciones y acceso a viajes',
        'Diseñé el ciclo de acceso al historial de viajes según el límite definido por Producto. El sistema distinguía entre viajes restringidos que podían recuperarse y viajes vencidos sujetos a borrado lógico.',
      ],
      [
        'Filtros y sincronización de empleados',
        'Guardamos los registros de origen en PostgreSQL para admitir filtros por departamento o correo y excepciones individuales. Procesé registros por lotes. Incorporé una validación de pertenencia al equipo en la sincronización con Merge HRIS. Bloqueé las actualizaciones a cuentas ajenas al equipo y registré los conflictos en Datadog para darles seguimiento.',
      ],
      [
        'Rendimiento y pruebas',
        'Usé EXPLAIN ANALYZE para investigar consultas lentas y probé la integración con grandes volúmenes de datos. Escribí pruebas de modelos, servicios, webhooks y endpoints con RSpec.',
      ],
      [
        'Diseño técnico y entregas',
        'Trabajé con Producto para definir requisitos, documenté alternativas en inglés y dividí proyectos en entregas. Coordiné revisiones técnicas y despliegues en producción.',
      ],
      [
        'Desarrollo guiado por especificaciones',
        'En la migración a Singular utilicé Claude Code y una herramienta interna de Motus. Definí el comportamiento esperado con Producto y los equipos de ingeniería y revisé la implementación generada.',
      ],
    ],
    internship: [
      'Grupo Milenio',
      'Ago 2016 – Feb 2017',
      'Practicante de desarrollo web',
      [
        'Desarrollé funcionalidades con Symfony y componentes de interfaz con Backbone.js y Bootstrap.',
      ],
    ],
    graduate:
      'Estudios de maestría en Ingeniería en Seguridad de la Información (4 de 6 tetramestres cursados)',
    subjects: 'Criptografía, control de acceso y seguridad en bases de datos.',
    languages: 'Español (nativo) · Inglés (uso profesional)',
    languageHeading: 'Idiomas',
    training: 'Formación continua',
    courses: [
      'PostgreSQL — Platzi, 2026',
      'Introducción a DevOps — EDteam, 2025',
      'Fundamentos de Arquitectura de Alta Concurrencia (audiocurso) — Platzi, 2024',
      'Docker: Fundamentos — Platzi, 2024',
    ],
  },
}
