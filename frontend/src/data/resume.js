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

// Six skills categories and listed tools from the supplied PDF; subdivided
// for the existing searchable accordion without adding extra qualifications.
export const skillCategories = [
  {
    id: 'languages-frameworks',
    title: 'Languages & Frameworks',
    groups: [
      { name: 'Languages & backend', items: 'Python, Ruby, Ruby on Rails, ActiveRecord, PHP, Flask' },
      { name: 'Frontend & desktop', items: 'JavaScript, React, JSX, Vite, PySide6, HTML, CSS, Bootstrap' }
    ]
  },
  {
    id: 'apis-data-ai',
    title: 'APIs, Data, Computer Vision & AI/ML',
    groups: [
      { name: 'Data & integration', items: 'PostgreSQL, SQL, Relational Data Modeling, REST APIs, JSON, XML, OpenAI API, Nokogiri, Jbuilder, Web Scraping, Data Transformation, Workflow Automation' },
      { name: 'Computer vision & ML', items: 'ONNX Runtime, NumPy, pandas, Pillow, Machine Learning Inference, Dataset Preparation, Image Processing, Image Segmentation, Depth Estimation' }
    ]
  },
  {
    id: 'engineering-devops',
    title: 'Software Engineering & DevOps',
    groups: [
      { name: 'Engineering & quality', items: 'OOP, TDD, MVC Architecture, Modular Architecture, Systems Integration, Technical Documentation, RSpec, pytest, Postman' },
      { name: 'Deployment & infrastructure', items: 'Git, GitHub, Docker, CI/CD, Heroku, Vercel, Cloudflare' }
    ]
  },
  {
    id: 'project-product',
    title: 'Project & Product Management',
    groups: [
      { name: 'Methods & delivery', items: 'Agile, Scrum, Kanban, Waterfall, SDLC, Sprint Planning, Release Management' },
      { name: 'Planning & leadership', items: 'Product Roadmaps, Feature Prioritization, Requirements Gathering, Risk Management, Stakeholder Management, Vendor Management, Budget Management, Change Management' }
    ]
  },
  {
    id: 'enterprise',
    title: 'Enterprise Systems & Platforms',
    groups: [
      { name: 'Enterprise systems', items: 'ERP & SaaS Implementations, SAP HANA Cloud Migration, Salesforce, ServiceNow, SharePoint, WordPress' },
      { name: 'Project tools', items: 'Jira, Confluence, Rally, Asana, Miro, Smartsheet' }
    ]
  },
  {
    id: 'spoken-languages',
    title: 'Languages',
    groups: [
      { name: 'English', items: 'Native' },
      { name: 'Spanish', items: 'Full Professional Proficiency' }
    ]
  }
].map(category => ({ learning: false, label: '', description: '', ...category }))

export const interests = ['Coding', 'cooking', 'cycling', 'glass engraving', 'languages', 'literature', 'snowshoeing']
