// Project catalog migrated from the original portfolio. Edit your content here.

export const projectIntro = {
  "title": "“Why isn’t there something that does this already?”",
  "paragraphs": [
    "Most of my projects start with that question.",
    "Sometimes there is, and sometimes I just don’t like how it works. Somewhere between looking for a solution and wondering how difficult it would be to build one myself, I inevitably end up opening VS Code.",
    "I’m particularly drawn to automation, simplifying unnecessarily complicated processes, and finding creative applications for technology. My projects give me an opportunity to explore new languages, experiment with unfamiliar tools, and build things that I actually want to use.",
    "Occasionally, I even save more time than I spent building them."
  ]
}

export const projectCategories = [
  "All Projects",
  "Backend",
  "Automation",
  "Web Development",
  "Python"
]

export const projects = [
  {
    "id": "C1",
    "title": "Town of Jamestown Website",
    "status": "",
    "categories": [
      "Web Development"
    ],
    "hook": "A town website has to answer real questions. When’s the next meeting? Where’s that notice I saw last week?",
    "description": [
      "I built a custom WordPress municipal website for Jamestown, Colorado, with an emphasis on accessible public information and straightforward navigation.",
      "Developed searchable, paginated content feeds, structured navigation, and Google Calendar integration. The site retrieves content through the WordPress REST API and formats it for desktop and mobile devices."
    ],
    "tech": [
      "WordPress",
      "PHP",
      "JavaScript",
      "HTML",
      "CSS",
      "REST API"
    ],
    "links": [
      {
        "label": "Visit Website",
        "url": "https://jamestownco.org/"
      }
    ],
    "short": "Municipal web development"
  },
{
  "id": "C2",
  "title": "Understudy",
  "status": "",
  "categories": [
    "Python",
    "Machine Learning",
    "Computer Vision",
    "Automation"
  ],
  "hook": "Technically Art.",
  "description": [
    "Understudy is a free, offline, AI-assisted creative studio built for artists who engrave glass, metal, and ceramic or practice pyrography. I started building it because I wanted greater artistic control over the process of transforming photographs into usable stencils.",

    "The application combines classical computer vision, digital image processing, and machine learning to explore contour extraction, background removal, detail simplification, tonal separation, and artistic stylization.",

    "I curate paired photograph-to-stencil training datasets, experiment with local model fine-tuning using LoRA, and evaluate model performance across different artistic styles, subject categories, and levels of detail.",

    "Understudy's modular architecture encompasses stencil generation, image editing, dataset preparation, model training, checkpoint benchmarking, artistic quality assessment, batch processing, and print preparation.",

    "The project also extends into multilayer engraving through Fourth Wall, an exploration of physical depth, lighting, transparency, and parallax, alongside a lightweight Android implementation.",

    "My goal is to bring machine learning into traditional craftsmanship without sacrificing artistic control, privacy, or accessibility. No subscriptions, advertisements, API keys, or dependency on cloud-based image processing."
  ],
  "tech": [
    "Python",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Digital Image Processing",
    "LoRA Fine-Tuning",
    "FLUX",
    "ONNX Runtime",
    "Pillow",
    "NumPy",
    "Dataset Engineering",
    "Model Benchmarking",
    "Local AI Inference",
    "pytest",
    "React",
    "Android",
    "Git"
  ],
    "links": [
      {
        "label": "Explore Understudy",
        "url": "https://understudyitstechnically.art/"
      },
      {
        "label": "Fourth Wall interactive demo",
        "url": "https://fourthwall.understudyitstechnically.art/"
      }
    ],
    "short": "Offline stencil application"
  },
  {
    "id": "C3",
    "title": "Top Shelf Roles",
    "status": "",
    "categories": [
      "Backend",
      "Web Development",
      "Automation"
    ],
    "hook": "I got tired of hunting for backend jobs across a dozen open tabs. So I built a dashboard.",
    "description": [
      "Top Shelf Roles gathers listings through web scraping and external APIs, ranks them against job requirements, and allows users to filter opportunities by job title, company, and location.",
      "Integrated OpenAI to analyze job postings and generate tailored résumés and cover letters, with additional functionality for PDF exporting and relational data management."
    ],
    "tech": [
      "Ruby on Rails",
      "PostgreSQL",
      "ActiveRecord",
      "Nokogiri",
      "OpenAI API",
      "REST APIs",
      "JSON",
      "Bootstrap",
      "HTML",
      "CSS",
      "RSpec",
      "Postman",
      "Git",
      "Heroku"
    ],
    "links": [
      {
        "label": "View Repository",
        "url": "https://github.com/mel-langhoff/topshelfroles"
      }
    ],
    "short": "Job search automation"
  },
  {
    "id": "C4",
    "title": "Pimp My Res",
    "status": "",
    "categories": [
      "Backend",
      "Web Development",
      "Automation"
    ],
    "hook": "Because manually tailoring a résumé for every single job application is a special kind of hell.",
    "description": [
      "A Ruby on Rails automation platform that scrapes backend engineering job postings and generates customized résumés using Nokogiri, OpenAI, and custom API integrations.",
      "I designed modular services for extracting job requirements, generating résumé content, and exporting PDFs. Relational data models organize professional experience and job requirements."
    ],
    "tech": [
      "Ruby on Rails",
      "PostgreSQL",
      "Nokogiri",
      "OpenAI API",
      "REST APIs",
      "ActiveRecord",
      "HTML",
      "CSS",
      "Bootstrap",
      "RSpec",
      "Postman",
      "CI/CD",
      "Git"
    ],
    "links": [
      {
        "label": "View Repository",
        "url": "https://github.com/mel-langhoff/coolio_toolios"
      }
    ],
    "short": "Résumé automation"
  },
  {
    "id": "C5",
    "title": "Professional API",
    "status": "",
    "categories": [
      "Backend",
      "Automation"
    ],
    "hook": "How many times should I have to type the same employment history? Once seems reasonable.",
    "description": [
      "I built a Rails API that stores professional experience in PostgreSQL and serves it as structured JSON.",
      "Designed RESTful endpoints and relational data models using ActiveRecord to support automated résumé generation, formatting, and customization across external applications."
    ],
    "tech": [
      "Ruby on Rails",
      "PostgreSQL",
      "ActiveRecord",
      "REST APIs",
      "JSON",
      "RSpec",
      "Git"
    ],
    "links": [
      {
        "label": "View Repository",
        "url": "https://github.com/mel-langhoff/professional_api"
      }
    ],
    "short": "Structured professional data"
  },
  {
    "id": "C6",
    "title": "Personal Portfolio",
    "status": "",
    "categories": [
      "Web Development"
    ],
    "hook": "You’re looking at it.",
    "description": [
      "An interactive React and Vite portfolio featuring a custom soda vending machine, animated navigation, randomized bottle trajectories, and a collection of my professional and creative work.",
      "Originally built in Ruby on Rails with ActiveRecord and PostgreSQL, I migrated the interface to React and Vite for a streamlined, responsive frontend. Each section is an individually designed beverage campaign, with interactive bottle labels, a résumé dispenser, and a searchable project selection panel."
    ],
    "tech": [
      "React",
      "Vite",
      "JavaScript",
      "HTML",
      "CSS",
      "React Router",
      "Motion",
      "Three.js",
      "Git",
      "Vercel"
    ],
    "links": [
      {
        "label": "Original Rails repository",
        "url": "https://github.com/mel-langhoff/resume"
      }
    ],
    "short": "Interactive portfolio"
  },
  {
    "id": "C7",
    "title": "Mental Health & Recovery Platform",
    "status": "Private Project",
    "categories": [
      "Web Development",
      "Python"
    ],
    "hook": "How do you make information easier to find when someone is overwhelmed?",
    "description": [
      "An exploration of how technology, psychology, philosophy, and creative writing can intersect to support mental health and addiction recovery.",
      "Originally designed and developed as a Ruby on Rails application exploring bipolar disorder, substance use, and recovery through the perspective of an individual navigating co-occurring mental health conditions. I migrated the site to a Python and Jinja2 static website generator that preserves its content, navigation and design.",
      "Developed interactive coping tools, personalized relapse prevention resources, and educational content incorporating psychological frameworks, mindfulness practices, and philosophical perspectives.",
      "Designed the information architecture and user interface with particular consideration for cognitive accessibility, emotional states, and the challenges of navigating complex information during periods of distress.",
      "Combined my backgrounds in linguistics, software engineering, and creative expression to explore the relationship between language, user experience, and interactive storytelling."
    ],
    "tech": [
      "Python",
      "Jinja2",
      "JSON",
      "JavaScript",
      "HTML",
      "CSS",
      "Git",
      "Vercel"
    ],
    "links": [],
    "short": "Cognitive accessibility"
  },
  {
    "id": "C8",
    "title": "Inside Wants Out: Sentenced to Sentences",
    "status": "In Development",
    "categories": [
      "Python"
    ],
    "hook": "How does the way someone writes about themselves change over the course of incarceration?",
    "description": [
      "A longitudinal computational linguistic analysis of incarceration, self-perception, and personal growth.",
      "I’m developing a computational linguistics study using Python to examine changes in language and self-perception across a chronological collection of journal entries.",
      "The planned analysis will examine pronoun usage, verb tense, lexical patterns, and recurring themes over time, combining quantitative text analysis with qualitative interpretation.",
      "One question I want to explore is whether language shifts from describing what happened to imagining what comes next."
    ],
    "tech": [
      "Python",
      "Computational Linguistics",
      "Text Analysis",
      "Longitudinal Research",
      "Data Analysis"
    ],
    "links": [],
    "short": "Computational linguistics"
  }
]
