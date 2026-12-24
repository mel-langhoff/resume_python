// Content synchronized with the supplied December 2026 résumé PDF.
// The interests list is supplemental portfolio content retained from the previous page.
export const profile = 'Hands-on, bilingual technical leader bridging enterprise software delivery and full-stack development. Experienced in ERP and SaaS implementations for Fortune 500 clients, global SAP cloud migrations, and Agile delivery. Combines cross-functional leadership with technical expertise in workflow automation, REST APIs, and AI-enabled applications using Python, Ruby on Rails, and React.'

export const coreSkills = [
  'Technical project & product management',
  'Agile delivery',
  'ERP & SaaS implementations',
  'Python',
  'Ruby on Rails',
  'React',
  'REST APIs & PostgreSQL',
  'Computer vision & local ML inference',
  'Workflow automation',
  'English & Spanish'
]

export const experience = [
  {
    company: 'Mountainview Consulting',
    role: 'Technical Project Management Consultant',
    location: 'Remote',
    date: 'September 2024 – Present',
    bullets: [
      'Deliver technical consulting and software development initiatives across Ruby on Rails applications, RESTful API integrations, microservices, and business process automation.',
      'Develop Ruby-based automation and integrate internal APIs to streamline authentication workflows, contributing to a 12% increase in engineering velocity.',
      'Translate client requirements into actionable technical deliverables, independently coordinating implementation, troubleshooting, and delivery within established software architectures.'
    ]
  },
  {
    company: 'Turing School of Software & Design',
    role: 'Backend Engineering Certification',
    location: 'Remote',
    date: 'October 2023 – September 2024',
    bullets: [
      'Completed an intensive 1,500-hour software engineering program at an ACCET-accredited institution, specializing in Ruby on Rails, PostgreSQL, REST APIs, object-oriented programming, test-driven development with RSpec, and CI/CD workflows.'
    ]
  },
  {
    company: 'Xcel Energy',
    role: 'IT Project Manager (Contract)',
    location: 'Remote',
    date: 'July 2022 – July 2023',
    bullets: [
      'Streamlined delivery processes by automating Jira workflows and introducing standardized Agile practices, reducing project lifecycles by 10%.',
      'Led system architecture and energy savings initiative projects, improving team operational efficiency by 26% through Agile coordination and delivery improvements.',
      'Designed and implemented Jira onboarding and training materials to accelerate employee adoption and standardize project management practices.'
    ]
  },
  {
    company: 'Sling TV',
    role: 'Program Manager (Contract)',
    location: 'Denver, CO',
    date: 'February 2022 – July 2022',
    bullets: [
      'Managed rollout of Agile/Scrum delivery frameworks across Dish Media and Sling TV teams to streamline IT and advertising project execution.',
      'Improved team productivity by 15% by building custom Rally reporting dashboards to track real-time delivery metrics.'
    ]
  },
  {
    company: 'Crocs',
    role: 'SAP Project Manager (Contract)',
    location: 'Niwot, CO',
    date: 'September 2019 – April 2020',
    bullets: [
      'Led day-to-day execution of a global SAP HANA Enterprise Cloud migration, coordinating 45 cross-functional contributors across engineering, infrastructure, business operations, and external vendors.',
      'Managed enterprise testing, including UAT, integration testing, regression testing, defect resolution, and stakeholder sign-offs, while coordinating cutover planning and production readiness.',
      'Oversaw project schedules, technical dependencies, risk mitigation, vendor deliverables, and executive reporting across international teams to support enterprise modernization and security objectives.'
    ]
  },
  {
    company: 'Sovos Compliance',
    role: 'Technical Project Manager',
    location: 'Atlanta, GA',
    date: 'April 2017 – January 2019',
    bullets: [
      'Managed up to 25 concurrent ERP and SaaS implementations for Fortune 500 clients during the rollout of new Mexican tax regulations, achieving 94% on-time delivery from project initiation through production deployment.',
      'Translated complex tax legislation into technical requirements, configured SAP systems, mapped XML data, and troubleshot integration issues alongside developers and client tax departments.',
      'Led predominantly Spanish-language client engagements, technical training, user acceptance testing, and post-production support, contributing to a 34% increase in client satisfaction.'
    ]
  }
]

export const projects = [
  {
    title: 'Understudy Product Suite',
    role: 'Developer & Product Owner',
    items: [
      {
        name: 'Understudy',
        description: 'Developing an offline, AI-assisted Windows desktop application using computer vision, configurable image transformations, and local ML inference to generate customizable, print-ready stencils while owning product requirements, architecture, and feature prioritization.',
        tech: ['Python', 'ONNX Runtime', 'NumPy', 'Pillow'],
        links: [{ label: 'Repository', url: 'https://github.com/mel-langhoff/understudy' }]
      },
      {
        name: 'Fourth Wall',
        description: 'Developed an AI-assisted desktop application for multilayer engraving design, incorporating depth estimation, image segmentation, automated layer distribution, interactive parallax visualization, and adaptive learning.',
        tech: ['Python', 'PySide6', 'NumPy', 'Pillow', 'pytest'],
        links: [
          { label: 'Live web demo', url: 'https://fourthwall.understudyitstechnically.art/' },
          { label: 'Repository', url: 'https://github.com/mel-langhoff/fourth_wall' }
        ]
      },
      {
        name: 'Backstage',
        description: 'Architecting a modular machine learning pipeline with reusable Python components for automated dataset preparation, image validation, artistic style analysis, and comparative image processing, applying test-driven development to support custom model training and evaluation.',
        tech: ['Python', 'pytest', 'ML Pipelines'],
        links: [{ label: 'Repository', url: 'https://github.com/mel-langhoff/backstage' }]
      },
      {
        name: 'Technically Art',
        description: 'Designed and launched a responsive product website featuring reusable UI components, interactive galleries, and custom animations; independently managed frontend architecture, production deployment, domain configuration, and DNS management.',
        tech: ['React', 'Vite', 'JavaScript', 'Vercel', 'Namecheap'],
        links: [
          { label: 'Website', url: 'https://understudyitstechnically.art/' },
          { label: 'Repository', url: 'https://github.com/mel-langhoff/technically_art' }
        ]
      }
    ]
  },
  {
    title: 'Top Shelf Roles',
    role: 'Full-Stack Developer',
    items: [
      {
        name: 'Top Shelf Roles',
        description: 'Developed and deployed a Ruby on Rails application integrating Nokogiri web scraping, REST APIs, and OpenAI to aggregate job postings, rank opportunities, and generate tailored résumés and cover letters, utilizing PostgreSQL, ActiveRecord, PDF generation, Bootstrap, RSpec, and Postman.',
        tech: [],
        links: [{ label: 'Repository', url: 'https://github.com/mel-langhoff/topshelfroles' }]
      }
    ]
  }
]

export const education = [
  {
    school: 'University of Wisconsin–Madison',
    degrees: ['Bachelor of Arts in Linguistics', 'Bachelor of Arts in Spanish'],
    location: 'Madison, WI',
    date: 'May 2016'
  }
]

// Detailed portfolio skills inventory. Active research and experimentation are labeled separately.
export const skillCategories = [
  {
    "id": "project-management",
    "title": "Technical Project & Program Management",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "Methodologies",
        "items": "Agile project management, Scrum, Kanban, Waterfall, hybrid project management, software development life cycle (SDLC), project lifecycle management, program management, project management office (PMO) operations"
      },
      {
        "name": "Planning & execution",
        "items": "Project scoping, scheduling, resource allocation, budget management, milestone tracking, dependency management, risk management, issue resolution, change management, release management, cutover planning, implementation planning"
      },
      {
        "name": "Agile delivery",
        "items": "Sprint planning, backlog management and refinement, user stories, acceptance criteria, sprint retrospectives, daily stand-ups, cross-functional coordination, Agile transformation, continuous improvement"
      },
      {
        "name": "Reporting & analytics",
        "items": "Key performance indicators (KPIs), operational metrics, performance dashboards, automated reporting, delivery metrics, data-driven decision making, process analysis, project status reporting, executive reporting"
      },
      {
        "name": "Technical delivery",
        "items": "Enterprise software delivery, SaaS implementation, technical consulting, project portfolio management, multi-project coordination, cross-functional leadership, vendor coordination, engineering velocity, technical dependencies, system architecture initiatives, deployment readiness, global delivery, executive communication"
      }
    ]
  },
  {
    "id": "product-management",
    "title": "Product Management & Business Analysis",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "Product management",
        "items": "Product lifecycle management, product roadmaps, feature prioritization, requirements gathering, business and technical requirements, requirements documentation, stakeholder alignment, product delivery"
      },
      {
        "name": "Product development",
        "items": "Product ownership, product requirements, feature scoping, feature prioritization, feature backlog, technical roadmaps, software architecture decisions, iterative development, proof of concept, MVP development, release planning, product launch"
      },
      {
        "name": "Business analysis",
        "items": "Business process mapping, workflow analysis, process optimization, business requirements, functional requirements, technical requirements, requirements validation, business-to-technical translation, user experience requirements, stakeholder discovery"
      },
      {
        "name": "Independent product delivery",
        "items": "End-to-end product ownership, technical feasibility assessment, implementation coordination, technical troubleshooting, deployment, domain configuration, user-facing documentation, iterative product improvement"
      }
    ]
  },
  {
    "id": "software-languages",
    "title": "Programming Languages & Backend Development",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "Languages & scripting",
        "items": "Python, Ruby, JavaScript, JSX, PHP, SQL, Bash, HTML5, CSS3"
      },
      {
        "name": "Python development",
        "items": "Python modules, Python packages, pip, virtual environments (venv), Flask, Jinja2, pytest, Pillow, NumPy, pandas, ONNX Runtime, ImageIO, PySide6, Python scripting, file processing, command-line development"
      },
      {
        "name": "Backend development",
        "items": "Ruby on Rails, ActiveRecord, Action Mailer, RESTful architecture, Model-View-Controller (MVC), object-oriented programming (OOP), service objects, application architecture, server-side development"
      },
      {
        "name": "Ruby frameworks & libraries",
        "items": "Rails, Nokogiri, RSpec, ActiveRecord, Action Mailer, ERB, Bundler, Hotwire, Turbo, Importmap"
      },
      {
        "name": "Ruby libraries & tooling (project experience)",
        "items": "pg, Faraday, Jbuilder, Puma, importmap-rails, turbo-rails, stimulus-rails, rspec-rails, shoulda-matchers, Capybara, SimpleCov, WebMock, VCR, Faker, Pry, rubocop-rails, dotenv-rails, letter_opener"
      },
      {
        "name": "Application patterns",
        "items": "Modular architecture, MVC architecture, object-oriented programming (OOP), service objects, reusable components, configuration-driven workflows, separation of concerns, testable code, backend services, static site generation"
      }
    ]
  },
  {
    "id": "frontend",
    "title": "Frontend Development & Interactive Web Design",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "Frameworks & libraries",
        "items": "React, React Router, Vite, JSX, JavaScript, Motion (motion/react), Bootstrap, Turbo, Hotwire, HTML, CSS"
      },
      {
        "name": "React development",
        "items": "Functional components, React hooks, useState, useEffect, useRef, useMemo, component composition, reusable UI components, props, event handling, client-side routing, controlled forms, conditional rendering, data-driven interfaces"
      },
      {
        "name": "Responsive design",
        "items": "CSS Grid, Flexbox, responsive layouts, media queries, mobile-first considerations, viewport-relative sizing, fluid typography, responsive navigation, touch interactions, overflow management, breakpoint testing"
      },
      {
        "name": "Interactive interfaces",
        "items": "Motion animations, CSS keyframes, animation sequencing, randomized trajectories, animated navigation, interactive galleries, image lightboxes, zoom and pan, accordions, searchable interfaces, filter controls, loading states, error states"
      },
      {
        "name": "Web experiences & optimization",
        "items": "Keyboard navigation, accessible labels, focus states, reduced-motion preferences, semantic HTML, lazy-loaded images, WebP assets, image thumbnails, static asset optimization, code-splitting concepts, Formspree form integration"
      },
      {
        "name": "Frontend & UI",
        "items": "HTML5, CSS3, JavaScript, Bootstrap, responsive web design, WordPress theming, DOM manipulation, event-driven programming, CSS animations, interactive web design, user interface design"
      }
    ]
  },
  {
    "id": "api-data",
    "title": "API Engineering, Databases & Automation",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "Databases & data modeling",
        "items": "PostgreSQL, SQL, relational database design, data modeling, database migrations, object-relational mapping (ORM), data validation, query development, database relationships"
      },
      {
        "name": "API development & integration",
        "items": "REST APIs, WordPress REST API, OpenAI API, JSON, XML, HTTP requests, API authentication, endpoint development, third-party integrations, data extraction and transformation, API testing, Postman"
      },
      {
        "name": "Automation & web scraping",
        "items": "Nokogiri, HTML parsing, web scraping, workflow automation, automated reporting, document and PDF generation, data aggregation, data processing pipelines, AI-assisted content generation"
      },
      {
        "name": "API & integration tools",
        "items": "RESTful APIs, JSON, XML, Jbuilder, Nokogiri, OpenAI API, Faraday, Postman, authentication workflows, internal API integrations, microservices, API response processing, endpoint design"
      },
      {
        "name": "Data pipelines",
        "items": "PostgreSQL, ActiveRecord, SQL, relational data modeling, structured data, schema design, data validation, ETL-style data transformation, dataset preparation, batch processing, file organization, CSV, JSON metadata, pandas, data aggregation"
      },
      {
        "name": "Document automation",
        "items": "Résumé generation, cover letter generation, PDF generation and export, structured professional data, document formatting, template-driven outputs, job posting extraction, requirements extraction, automated reporting"
      }
    ]
  },
  {
    "id": "computer-vision",
    "title": "Computer Vision & Digital Image Processing",
    "learning": false,
    "label": "",
    "description": "Tools, techniques, and product workflows used across Understudy, Fourth Wall, and Backstage.",
    "groups": [
      {
        "name": "Python imaging & inference",
        "items": "Pillow, NumPy, ONNX Runtime, ImageIO, local ML inference, Machine Learning Inference, array-based image representation, configurable image transformations, digital image processing, image segmentation, depth estimation"
      },
      {
        "name": "Image operations",
        "items": "Grayscale conversion, brightness adjustment, contrast adjustment, inversion, image resizing, thresholding, contour extraction, edge detection, binary image processing, stencil generation, detail simplification, masking, background removal"
      },
      {
        "name": "Artistic image workflows",
        "items": "Photo-to-stencil conversion, print-ready stencil design, line definition, tonal separation, negative space, artistic style analysis, image comparison, image validation, preprocessing, engraving-friendly image transformations"
      },
      {
        "name": "Multilayer design",
        "items": "Layer distribution, multilayer engraving design, interactive parallax visualization, depth-aware composition, image segmentation, transparent media, layer alignment, lighting and depth visualization"
      },
      {
        "name": "Offline architecture",
        "items": "Local image processing, offline desktop application architecture, batch image transformation, file import and export, reproducible image workflows, local data storage, privacy-conscious application design"
      }
    ]
  },
  {
    "id": "ai-ml",
    "title": "AI, Machine Learning & Dataset Engineering",
    "learning": false,
    "label": "",
    "description": "Applied AI development and the data preparation and evaluation workflows I am developing for the Understudy product suite.",
    "groups": [
      {
        "name": "Applied AI & inference",
        "items": "OpenAI API, ONNX Runtime, local model inference, AI-assisted applications, model integration, AI-assisted document generation, prompt design, image transformation pipelines, structured AI outputs"
      },
      {
        "name": "Dataset engineering",
        "items": "Paired photo-to-stencil datasets, dataset curation, dataset preparation, image validation, captioning, metadata design, consistent file naming, source-target pairing, artistic style categorization, image preprocessing, training data organization, dataset quality review"
      },
      {
        "name": "ML pipeline development",
        "items": "Reusable Python components, modular ML pipelines, test-driven pipeline development, automated data preparation, batch processing, comparative image processing, artistic style analysis, evaluation workflows, reproducible experiments"
      },
      {
        "name": "Model evaluation projects",
        "items": "Stencil quality assessment, manual artistic ratings, checkpoint benchmarking, visual comparison reports, model comparison, image quality criteria, regression testing, model output review"
      }
    ]
  },
  {
    "id": "desktop-mobile",
    "title": "Desktop & Mobile Application Development",
    "learning": false,
    "label": "",
    "description": "Windows desktop and Android project work; mobile development is an evolving part of Understudy.",
    "groups": [
      {
        "name": "Desktop applications",
        "items": "Python desktop software, PySide6, graphical user interfaces (GUI), local file processing, image import and export, offline applications, configurable image processing, Windows application development, file dialogs, application state management"
      },
      {
        "name": "Android project work",
        "items": "Android application development, Gradle, Android project structure, Android Debug Bridge (ADB) workflows, APK builds, device installation, unit testing workflows, mobile UI, performance-conscious feature design"
      },
      {
        "name": "Cross-platform product design",
        "items": "Desktop-first architecture, lightweight mobile implementations, offline creative tools, platform-specific packaging, local inference considerations, touch-friendly controls, UI consistency across devices"
      }
    ]
  },
  {
    "id": "engineering-qa",
    "title": "Software Engineering, Testing & Quality Assurance",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "Software engineering",
        "items": "Object-oriented programming, modular architecture, separation of concerns, design patterns, code refactoring, exception handling, debugging, input validation, software documentation, version control, dependency management"
      },
      {
        "name": "Testing & quality assurance",
        "items": "Test-driven development (TDD), RSpec, unit testing, integration testing, regression testing, API testing, automated testing, user acceptance testing (UAT), test planning, defect tracking, quality assurance"
      },
      {
        "name": "Testing frameworks & workflows",
        "items": "pytest, RSpec, Postman, automated unit tests, parameterized test cases, test fixtures, test-driven development (TDD), integration testing, regression testing, API testing, user acceptance testing (UAT), test reports, build verification"
      },
      {
        "name": "Quality engineering & release readiness",
        "items": "QA coordination, defect triage, defect resolution, test case design, integration validation, regression planning, stakeholder sign-offs, production readiness, release validation, acceptance criteria, reproducible bug reports"
      },
      {
        "name": "Engineering practices",
        "items": "Modular design, code organization, version control, source management, reusable components, debugging, exception handling, input validation, environment configuration, technical documentation, maintainability, software lifecycle management"
      }
    ]
  },
  {
    "id": "devops",
    "title": "Git, DevOps, Hosting & Web Infrastructure",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "DevOps & deployment",
        "items": "Git, GitHub, Git Bash, CI/CD, Heroku, application deployment, production configuration, environment variables, dependency management, application logging, production troubleshooting"
      },
      {
        "name": "Web infrastructure",
        "items": "Domain management, DNS configuration, custom domain integration, SSL/TLS certificates, HTTPS, SMTP, IMAP, MX records, SPF, DKIM, DMARC, email integration, web hosting configuration"
      },
      {
        "name": "Source control & command line",
        "items": "Git, GitHub, Git Bash, Bash, branch management, commits, remotes, merge workflows, repository organization, .gitignore, Git submodule troubleshooting, command-line deployment, terminal workflows"
      },
      {
        "name": "Build & deployment",
        "items": "Vite production builds, npm, Node.js tooling, Docker, CI/CD, Heroku, Vercel, Vercel CLI, frontend deployment, static builds, prebuilt deployment packaging, build output, environment variables, deployment troubleshooting"
      },
      {
        "name": "Domains & analytics",
        "items": "Namecheap, Cloudflare, DNS records, custom domains, HTTPS, SSL/TLS, web analytics, Cloudflare Web Analytics, Google Search Console, domain verification, redirects, clean URLs, robots.txt, XML sitemaps, canonical URLs, Open Graph metadata, social sharing previews, search engine optimization (SEO)"
      }
    ]
  },
  {
    "id": "enterprise",
    "title": "Enterprise Systems, SAP & Business Technology",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "Enterprise applications",
        "items": "SAP FI, SAP SD, SAP ERP, SAP HANA, SAP HANA Enterprise Cloud, Salesforce, ServiceNow, enterprise resource planning (ERP), software as a service (SaaS)"
      },
      {
        "name": "Enterprise implementations",
        "items": "Cloud migration, on-premises to cloud migration, enterprise software implementation, systems integration, ERP integration, business systems analysis, technical implementation, data migration planning, solution design"
      },
      {
        "name": "Financial technology & compliance",
        "items": "Electronic invoicing (eInvoicing), electronic accounting (eAccounting), tax compliance software, accounts payable solutions, payment receipts (Complemento de Pagos), international tax compliance implementations"
      },
      {
        "name": "Business operations",
        "items": "Business process improvement, workflow optimization, strategic planning, operational efficiency, vendor management, client relationship management, stakeholder management, business process analysis, organizational change management"
      },
      {
        "name": "Enterprise program delivery",
        "items": "ERP & SaaS Implementations, SAP HANA Cloud Migration, global SAP HANA Enterprise Cloud migration, enterprise cloud migration, technical dependencies, vendor deliverables, UAT, integration testing, regression testing, cutover planning, rollout planning, production deployment"
      },
      {
        "name": "Tax compliance integrations",
        "items": "Mexican tax compliance, eInvoicing, eAccounting, accounts payable, payment receipts (Complemento de Pagos), XML data mapping, SAP configuration, electronic compliance implementation, technical requirements translation, integration troubleshooting"
      }
    ]
  },
  {
    "id": "tools",
    "title": "Development, Productivity & Collaboration Tools",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "Development environment",
        "items": "Visual Studio Code, Git, GitHub, Git Bash, Postman, pip, npm, Bundler, Python virtual environments, Docker, local development servers, Windows, command-line tools"
      },
      {
        "name": "Project management",
        "items": "Jira, Confluence, Asana, Rally, Smartsheet, Trello, Miro, ServiceNow"
      },
      {
        "name": "Enterprise & collaboration",
        "items": "Salesforce, SAP, SharePoint, Slack, Microsoft Office, Microsoft Teams, Google Workspace"
      },
      {
        "name": "Web development & hosting",
        "items": "WordPress, WordPress REST API, Vercel, Heroku, Namecheap, Cloudflare, Formspree, Google Calendar integration, DNS management, GitHub repositories"
      },
      {
        "name": "Planning & reporting tools",
        "items": "Jira workflows, Jira dashboards, Confluence documentation, Rally dashboards, Asana, Smartsheet, Miro, Trello, ServiceNow, Salesforce, SharePoint, Microsoft Teams, Slack, Excel, Google Workspace"
      }
    ]
  },
  {
    "id": "languages-communication",
    "title": "Languages, Linguistics, Communication & Education",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "Languages",
        "items": "English (native), Spanish (full professional proficiency)"
      },
      {
        "name": "Linguistics",
        "items": "Applied linguistics, syntax, semantics, morphology, phonetics, phonology, discourse analysis, language acquisition, sociolinguistics"
      },
      {
        "name": "Communication",
        "items": "Bilingual client management, English–Spanish translation, cross-cultural communication, technical writing, business communication, technical documentation, requirements translation, stakeholder presentations, cross-functional leadership"
      },
      {
        "name": "Training & education",
        "items": "Instructional design, curriculum development, employee training, technical training, teaching English as a foreign language (TEFL), individualized instruction, workshop facilitation, educational technology"
      },
      {
        "name": "Bilingual technical delivery",
        "items": "English (Native), Spanish (Full Professional Proficiency), Spanish-language client engagements, bilingual technical training, requirements interpretation, cross-cultural communication, international stakeholder coordination, user onboarding, technical writing"
      }
    ]
  },
  {
    "id": "creative-design",
    "title": "Creative Practice, Digital Design & Craftsmanship",
    "learning": false,
    "label": "",
    "description": "",
    "groups": [
      {
        "name": "Digital design",
        "items": "Interactive web design, user experience (UX) design, user interface (UI) design, information architecture, digital illustration, visual storytelling, creative coding, image processing, digital stencil design"
      },
      {
        "name": "Traditional & applied arts",
        "items": "Hand engraving, glass engraving, ceramic engraving, metal engraving, pyrography, woodburning, bone pyrography, stippling, portraiture, mixed media, custom artwork, precision rotary tool operation"
      },
      {
        "name": "Engraving & pyrography",
        "items": "Dremel rotary engraving, hand-engraved glass, ceramic engraving, metal engraving, wood pyrography, bone pyrography, portrait engraving, stippling, contour linework, tonal interpretation, stencil transfer, custom artwork, layered engraving"
      },
      {
        "name": "Creative technology",
        "items": "Digital image processing, photograph-to-stencil workflows, creative coding, mixed media, original portfolio concepts, interactive gallery design, product branding, responsive visual storytelling, digital print preparation, artist-focused software design"
      }
    ]
  },
  {
    "id": "linguistic-research",
    "title": "Computational Linguistics, NLP & Data Science",
    "learning": true,
    "label": "Research in development · Inside Wants Out",
    "description": "Methods and libraries I am exploring for a longitudinal computational linguistics study. This is a research and learning inventory, not a claim of production experience with every library.",
    "groups": [
      {
        "name": "Python development",
        "items": "Python, pip, virtual environments (venv), pytest, Jupyter Notebook (exploring)"
      },
      {
        "name": "Data & visualization libraries",
        "items": "pandas, NumPy, SciPy, Matplotlib, Seaborn, statsmodels"
      },
      {
        "name": "Language & machine learning libraries",
        "items": "NLTK, spaCy, scikit-learn, textstat, WordCloud"
      },
      {
        "name": "Data analysis",
        "items": "Exploratory data analysis (EDA), data cleaning, preprocessing, manipulation and aggregation, feature extraction, pattern recognition, descriptive statistics, statistical analysis, longitudinal data analysis, time-series analysis, data visualization"
      },
      {
        "name": "Computational linguistics & NLP",
        "items": "Corpus linguistics, natural language processing, text mining, text preprocessing, tokenization, lemmatization, part-of-speech tagging, sentiment analysis, lexical diversity, word frequency analysis, n-gram analysis, concordance analysis, syntactic and semantic analysis, linguistic feature extraction, regular expressions (regex)"
      },
      {
        "name": "Machine learning & AI",
        "items": "Feature engineering, TF-IDF vectorization, text classification, clustering, similarity scoring, large language model (LLM) integration, prompt engineering, AI-assisted document generation"
      },
      {
        "name": "Research methods",
        "items": "Quantitative, qualitative and mixed-methods research, longitudinal research, corpus construction, comparative analysis, research design, data interpretation, reproducible research"
      },
      {
        "name": "Research project workflow",
        "items": "Longitudinal text analysis, chronological journal corpus, pronoun usage, verb tense, lexical patterns, self-perception analysis, thematic analysis, quantitative text analysis, qualitative interpretation"
      }
    ]
  },
  {
    "id": "ml-research",
    "title": "Machine Learning Training & Advanced Computer Vision",
    "learning": true,
    "label": "Active technical exploration · Understudy",
    "description": "Techniques, libraries, and experiments under investigation for custom model training, stencil quality, and local processing. These are not presented as fully mastered or released features.",
    "groups": [
      {
        "name": "Model training experiments",
        "items": "FLUX, LoRA fine-tuning, paired image datasets, training data preparation, checkpoint comparison, artistic style conditioning, local model experimentation, model selection, custom model evaluation"
      },
      {
        "name": "Computer vision research",
        "items": "Classical computer vision, adaptive thresholding, Canny edge detection, contour detection, feature extraction, morphological operations, Gaussian blur, noise reduction, image filtering, edge-preserving detail reduction, image convolution"
      },
      {
        "name": "Libraries and tools under exploration",
        "items": "OpenCV (opencv-python), SciPy, scikit-image, Matplotlib, Numba, llvmlite, NetworkX, scikit-learn, PyInstaller, ReportLab"
      },
      {
        "name": "Applied foundations",
        "items": "Linear algebra, matrix operations, multidimensional arrays, coordinate geometry, numerical computing, mathematical morphology, descriptive statistics"
      },
      {
        "name": "Deployment research",
        "items": "Local model optimization, ONNX model benchmarking, resource-aware inference, lightweight mobile models, reproducible training experiments, Windows executable packaging"
      }
    ]
  }
]

export const interests = ['Coding', 'cooking', 'cycling', 'glass engraving', 'languages', 'literature', 'snowshoeing']
