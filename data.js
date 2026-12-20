/* ==========================================================
   EDIT THIS FILE ONLY.  Everything on the site is built from it.
   Content below comes from Md Naqui Ahmad's resume.
   ========================================================== */
window.PORTFOLIO = {
  demo: false,

  name: "Md Naqui Ahmad",
  short: "Naqui",
  initials: "MNA",
  photo: "photo.jpg",
  email: "naquiahmad173@gmail.com",
  links: {
    github: "https://github.com/NaquiAhmad",
    linkedin: "https://www.linkedin.com/in/md-naqui-ahmad-50ba25a3/",
    cv: "Resume_Md_Naqui_Ahmad.docx"
  },

  availability: "Open to Python and data engineering opportunities",
  roles: ["Python Developer", "Data Engineer", "Automation Engineer", "Cloud Data Pipelines"],
  intro: "Python Developer and Data Engineer with 9+ years in IT. I build serverless data pipelines on AWS and GCP, FastAPI services and automation for healthcare and finance, with clean code and reliable reports.",

  floats: [
    { t: "Python", s: "5+ years, data engineering" },
    { t: "Cloud", s: "AWS and GCP pipelines" },
    { t: "APIs", s: "FastAPI, Django" },
    { t: "Domains", s: "Healthcare, Finance" }
  ],

  marquee: ["Python", "Pandas", "PySpark", "FastAPI", "Django", "AWS Lambda", "AWS Glue", "Athena", "GCP BigQuery", "SQL", "PostgreSQL", "Docker", "GitLab", "ETL", "PowerShell"],

  stats: [
    { v: 9, s: "+", l: "years in IT" },
    { v: 5, s: "+", l: "years Python and data engineering" },
    { v: 3, s: "", l: "companies" },
    { v: 12, s: "", l: "projects delivered" }
  ],

  facts: [
    ["Current role", "Python Developer & Data Engineer, Cognizant"],
    ["Experience", "9+ years in IT, 5+ in Python and data engineering"],
    ["Core stack", "Python, Pandas, PySpark, FastAPI, Django"],
    ["Also strong in", "AWS and GCP data pipelines, SQL databases, automation"],
    ["Previous roles", "CitiusTech (healthcare), Wipro (IT services)"],
    ["Domains", "Healthcare, Finance, Automation"],
    ["Location", "India (IST, UTC+5:30)"],
    ["Education", "MCA, Acharya Institute of Technology (VTU), 2015"]
  ],

  looking: {
    text: "Teams that need dependable Python engineering: data pipelines, backend services and automation that run without babysitting.",
    bullets: [
      "Senior Python or data engineer roles",
      "Cloud data pipeline and automation projects (AWS, GCP)",
      "Healthcare and finance domain work"
    ]
  },

  companies: ["Cognizant", "CitiusTech Healthcare Technology", "Wipro Limited"],

  ask: [
    { q: "What is your strongest stack?", a: "Python first. Pandas and PySpark for data, FastAPI and Django for services, SQL databases underneath, and AWS or GCP to run it all. I've worked with Python professionally for 5+ years inside 9+ years in IT." },
    { q: "Do you build cloud data pipelines?", a: "Yes. At Cognizant I built Omnium Automation, a serverless pipeline on AWS Lambda, S3, Glue and Athena, and now a data validation and lineage platform on GCP using GCS and BigQuery, with GenAI workflows on top." },
    { q: "Which domains have you worked in?", a: "Healthcare at CitiusTech, including a medical-imaging AI app that processes DICOM CT images, plus finance and banking operations and large-scale IT automation at Wipro." },
    { q: "What kind of automation have you done?", a: "L1 and L2 ticket automation with ServiceNow, Holmes Orchestrator, REST APIs and Paramiko; server reconciliation, disk and health checks; and business process automation scripts for multiple clients." },
    { q: "What are you learning right now?", a: "I'm pursuing my AWS certification and working with GenAI in data lineage workflows, so cloud data engineering keeps getting deeper." },
    { q: "Are you available right now?", a: "Open to Python and data engineering opportunities. Use the Get in touch button or email me and tell me what you're building." }
  ],

  /* items: [label, keywords matched against project tags to count usage] */
  skills: [
    {
      id: "python", short: "Python", label: "Python & Data",
      desc: "My core work since 2018: Python applications, data processing, refactoring and automation.",
      items: [["Python", ["python"]], ["Pandas", ["pandas"]], ["PySpark", ["pyspark"]], ["OOPs", ["oops"]], ["Unittest", ["unittest"]], ["Pydicom / DICOM", ["dicom"]]]
    },
    {
      id: "backend", short: "Backend", label: "Backend & APIs",
      desc: "Services that take a payload, validate it, process it and respond predictably.",
      items: [["FastAPI", ["fastapi"]], ["Django", ["django"]], ["REST APIs", ["rest"]], ["Swagger", ["swagger"]], ["RabbitMQ", ["rabbitmq"]], ["Postman", ["postman"]]]
    },
    {
      id: "cloud", short: "Cloud", label: "Cloud & Pipelines",
      desc: "Serverless ETL and validation on AWS and GCP, with automated reports and notifications.",
      items: [["AWS Lambda", ["lambda"]], ["AWS S3", ["s3"]], ["AWS Glue & Athena", ["glue", "athena"]], ["GCP GCS & BigQuery", ["gcs", "bigquery"]], ["ETL & data pipelines", ["etl", "data pipeline"]], ["GenAI workflows", ["genai"]]]
    },
    {
      id: "db", short: "Databases", label: "Databases",
      desc: "Querying, validating and modelling data across SQL engines.",
      items: [["SQL", ["sql"]], ["MS SQL Server", ["ms sql"]], ["MySQL", ["mysql"]], ["Oracle 19", ["oracle"]], ["PostgreSQL", ["postgres"]]]
    },
    {
      id: "automation", short: "Tools", label: "Automation & Tools",
      desc: "Scripts and orchestration that remove repetitive operations work.",
      items: [["PowerShell", ["powershell"]], ["Shell scripting", ["shell"]], ["Git & GitLab", ["git"]], ["Docker", ["docker"]], ["Holmes / HPOO / Edison", ["holmes", "hpoo", "edison"]], ["ServiceNow", ["servicenow"]]]
    }
  ],

  experience: [
    {
      when: "Aug 2024 – Present", place: "IT services & consulting",
      role: "Python Developer & Data Engineer", org: "Cognizant",
      bullets: [
        "Building a serverless data validation and lineage platform on GCP (GCS, BigQuery) that validates Ab Initio workflow metadata and integrates with GenAI workflows.",
        "Delivered Omnium Automation: an AWS Lambda, S3, Glue and Athena pipeline that validates CSV/JSON data and posts results to internal systems.",
        "Automated validation reports and stakeholder email notifications for audit and monitoring."
      ],
      tags: ["Python", "Pandas", "AWS Lambda", "Glue", "Athena", "GCS", "BigQuery", "GitLab"]
    },
    {
      when: "Feb 2022 – Feb 2024", place: "Healthcare technology",
      role: "Python Developer", org: "CitiusTech Healthcare Technology",
      bullets: [
        "Built the AI StrokeSuite app on FastAPI: it takes Edison Orchestrator payloads, queues them and matches series IDs to DICOM images for AI processing.",
        "Integrated with GE's PACIFIC platform and returned AI results to the orchestrator, saving outputs to NFS.",
        "Trained in the healthcare domain: HL7, FHIR, medical imaging, Azure Databricks and PySpark."
      ],
      tags: ["Python", "FastAPI", "DICOM", "Pydicom", "RabbitMQ", "Docker", "GitLab"]
    },
    {
      when: "Sep 2015 – Jan 2022", place: "IT services",
      role: "Network Support Engineer to Python Automation Developer", org: "Wipro Limited",
      bullets: [
        "Started in banking ITSM operations (L1), then moved into automation and Python development.",
        "Built L1/L2 ticket automation and resolution tools with ServiceNow, Holmes Orchestrator, REST APIs and Paramiko.",
        "Delivered reconciliation, disk expansion, pre/post-check and business process automation for multiple clients."
      ],
      tags: ["Python", "PowerShell", "ServiceNow", "REST API", "Django", "SQL"]
    },
    {
      when: "2015", place: "India",
      role: "Master of Computer Applications (MCA)", org: "Acharya Institute of Technology, VTU",
      bullets: [
        "Python learning continued with a Udemy Python course (2018).",
        "AWS certification: in progress."
      ],
      tags: ["MCA", "Python", "AWS (pursuing)"]
    }
  ],

  /* cat = filter chip, areas = skill ids used (drives "Used in N projects") */
  projects: [
    { title: "Data Lineage Platform", when: "2025 – now", sub: "Cognizant · Aug 2025 – present", cat: "Data Engineering",
      areas: ["python", "cloud", "db", "automation"],
      desc: "Serverless data validation and lineage on GCP for Ab Initio workflows.",
      summary: "Designed and developed a serverless data validation and lineage platform on Google Cloud Platform. It automates extraction, transformation and validation of metadata from Ab Initio workflows, compares results with downstream system responses and produces detailed validation reports.",
      bullets: [
        "Built a serverless pipeline on Google Cloud Storage to orchestrate ETL workflows.",
        "Extracted and transformed CSV/JSON metadata from Ab Initio processes.",
        "Applied schema-based validation, column-level filtering and data quality checks with Python and Pandas.",
        "Generated unique transformation metadata for validated records and integrated outputs with GenAI workflows.",
        "Validated processed data in BigQuery against source systems and downstream responses.",
        "Automated CSV validation reports and stakeholder email notifications for monitoring and audit tracking."
      ],
      tags: ["Python", "OOPs", "Pandas", "SQL", "GCS", "BigQuery", "GitLab", "GenAI", "ETL"] },

    { title: "Omnium Automation", when: "2024 – 2025", sub: "Cognizant · Aug 2024 – Jul 2025", cat: "Data Engineering",
      areas: ["python", "cloud", "db", "backend"],
      desc: "Serverless AWS pipeline that validates S3 data and reports discrepancies.",
      summary: "Developed a serverless data validation pipeline using AWS Lambda, Glue and Athena. It automates extraction, transformation and validation of CSV/JSON data from S3, compares it with system responses and delivers detailed reports by email.",
      bullets: [
        "Triggered AWS Lambda on file upload events in S3 to orchestrate ETL workflows.",
        "Used AWS Glue to read and transform CSV/JSON files with column-level filtering and schema-based validation.",
        "Generated unique codes for each validated record and posted output to internal systems (ERAM and Global Browser).",
        "Queried processed data with Amazon Athena to validate against source data and external system responses.",
        "Produced CSV validation reports with Pandas and emailed them to stakeholders through Lambda."
      ],
      tags: ["Python", "OOPs", "SQL", "Pandas", "Swagger", "Git", "AWS Lambda", "S3", "Glue", "Athena", "ETL"] },

    { title: "AI StrokeSuite Application", when: "2022", sub: "CitiusTech · Apr – Dec 2022", cat: "Python & APIs",
      areas: ["python", "backend", "automation"],
      desc: "FastAPI service that feeds CT images to an AI algorithm via Edison Orchestrator.",
      summary: "Built an application that connects with the Edison Orchestrator, takes the metadata payload, processes CT images and integrates with GE's PACIFIC platform (Edison Orchestrator and Algorithm Orchestrator with GE PACS, non-GE PACS and Edison Health Link).",
      bullets: [
        "Developed the app to take metadata input from the Edison Orchestrator payload.",
        "Queued the payload and matched series IDs against the NFS list of DICOM images.",
        "Validated serialized JSON data against schemas and filtered DICOM files by criteria.",
        "Passed data to the AI algorithm, returned the response to the orchestrator and saved results to NFS."
      ],
      tags: ["Python", "DICOM", "Pandas", "FastAPI", "Pydicom", "RabbitMQ", "Docker", "Edison Orchestrator", "GitLab", "Postman"] },

    { title: "L1 & L2 Tickets Automation", when: "2021 – 2022", sub: "Wipro · May 2021 – Jan 2022", cat: "Automation",
      areas: ["python", "automation", "backend"],
      desc: "Auto-resolves ServiceNow alerts by connecting to servers and updating work notes.",
      summary: "A tool that connects to servers and fetches data when an alert fires in ServiceNow, then updates the ticket with the findings.",
      bullets: [
        "Gathered client requirements for data capture on servers and CSV/Excel input.",
        "Built workflows connecting one input to another and schemas to validate outputs.",
        "Created data pipelines, data models and migrations.",
        "Captured data on servers and updated ServiceNow work notes automatically."
      ],
      tags: ["Python", "REST API", "Holmes Orchestrator", "ETL", "Data pipeline", "NMS", "Paramiko", "Netconf", "ServiceNow"] },

    { title: "MS-Reconciliation, Disk Expansion & Oracle Checks", when: "2021", sub: "Wipro · Jan – Apr 2021", cat: "Automation",
      areas: ["python", "automation", "db"],
      desc: "Reconciles server data from Excel/CSV into a clean, unique-per-server view.",
      summary: "A tool that synchronized Excel/CSV data from servers, then transformed and loaded it into an extendable solution that opened up data mining and business analysis.",
      bullets: [
        "Built the app to take input from various sources.",
        "Enabled reconciliation of data from one source to another.",
        "Created logic to remove duplicates and provide unique data per server in FQDN format."
      ],
      tags: ["Python", "REST API", "Holmes Orchestrator"] },

    { title: "Business Process Automation", when: "2020", sub: "Wipro · Sep – Dec 2020", cat: "Automation",
      areas: ["python", "automation", "db"],
      desc: "Turns use cases from multiple clients into automation scripts.",
      summary: "A tool that gathers use cases from multiple clients, then develops and delivers scripts to automate each task.",
      bullets: [
        "Understood requirements directly from clients and walked through each step and prerequisite on calls.",
        "Prepared design documents and workflows.",
        "Developed the use cases and delivered the results."
      ],
      tags: ["Python", "Unix Shell Scripting", "PowerShell", "HTML", "SQL"] },

    { title: "Blog Clone", when: "2018 – 2019", sub: "Wipro · Apr 2018 – Dec 2019", cat: "Python & APIs",
      areas: ["python", "backend", "automation"],
      desc: "Multi-user Django blog platform connected to the internal social network.",
      summary: "A multi-user blog where a super admin can add multiple blogs on one platform, connected to the organization's internal social network to capture reviews and comments.",
      bullets: [
        "Connected GitHub and LinkedIn platforms to fetch raw data.",
        "Captured user comments and published data on an internal dashboard.",
        "Unit tested components and wrote technical documentation."
      ],
      tags: ["Python", "Django", "JavaScript", "CSS", "HTML", "jQuery"] },

    { title: "High Disk Utilization Automation", when: "2020", sub: "Wipro · May – Aug 2020", cat: "Automation",
      areas: ["automation", "db"],
      desc: "Checks servers' disk usage, reboots above threshold and emails the owners.",
      summary: "Logs into servers to check disk utilization. Above the threshold it reboots the server and emails the responsible group with system and status details.",
      bullets: [
        "Analyzed requirements and designed the steps and workflow.",
        "Developed an app that connects to multiple servers to find space-hungry processes and log details."
      ],
      tags: ["PowerShell", "HTML", "SQL", "Holmes Orchestrator"] },

    { title: "Health Check-Up Automation", when: "2020", sub: "Wipro · Jan – Apr 2020", cat: "Automation",
      areas: ["automation", "db"],
      desc: "Pulls ServiceNow tickets, runs server health checks and updates work notes.",
      summary: "Fetches tickets from ServiceNow, connects to the corresponding servers to pull health reports, emails the assignment group and updates the result in ServiceNow work notes.",
      bullets: [
        "Created design documents and workflow from client walkthroughs.",
        "Developed and unit tested the application, then deployed it to production."
      ],
      tags: ["PowerShell", "HTML", "SQL", "Holmes Orchestrator", "ServiceNow"] },

    { title: "Network Ticket Enrichment", when: "2017 – 2018", sub: "Wipro · Jan 2017 – Mar 2018", cat: "Automation",
      areas: ["automation", "db"],
      desc: "Enriches network tickets by running L1 commands on alert servers.",
      summary: "Pulls network tickets from ServiceNow, connects to the alert servers to run L1 commands, gathers the information and updates the tickets.",
      bullets: [
        "Reviewed requirements and clarified steps with the client.",
        "Unit tested components and developed technical documentation.",
        "Developed and configured the application in production."
      ],
      tags: ["PowerShell", "Shell Scripting", "SQL", "Holmes Orchestrator", "ServiceNow"] },

    { title: "Email Ticket Enrichment", when: "2016", sub: "Wipro · Oct – Dec 2016", cat: "Automation",
      areas: ["automation", "db"],
      desc: "Filters unique ticket numbers and hands them to the application team.",
      summary: "A process that filters unique ticket numbers and transfers them to the email automation team.",
      bullets: [
        "Developed the workflow and filtered unique ticket numbers.",
        "Unit tested components and developed technical documentation."
      ],
      tags: ["PowerShell", "Shell Scripting", "SQL", "HPOO Studio"] },

    { title: "Banking ITSM Support (L1)", when: "2015 – 2016", sub: "Wipro · Oct 2015 – Sep 2016", cat: "Automation",
      areas: ["automation"],
      desc: "Monitored banking tickets, gave RCA and resolutions and closed incidents.",
      summary: "Monitored multiple types of tickets on the Infosys Finacle application, provided RCA and resolutions to the client and closed incidents.",
      bullets: [
        "Learned banking ITSM operations and escalation timelines for P1 to P4.",
        "Routed incidents between application teams and worked with customers to resolve them."
      ],
      tags: ["Infosys Finacle", "ITSM"] },

    /* ---- GitHub repositories (edit the summaries once you decide what to highlight) ---- */
    { title: "API Product Registration", when: "GitHub", sub: "Open source · github.com/NaquiAhmad", cat: "GitHub",
      areas: ["backend"],
      desc: "API project for product registration. Source code is public on GitHub.",
      summary: "A public repository from my GitHub profile focused on an API for product registration.",
      bullets: ["Browse the full source, structure and commit history on GitHub."],
      tags: ["API", "GitHub"], link: "https://github.com/NaquiAhmad/APIProductRegistration" },

    { title: "AWS Data Sync (Alt)", when: "GitHub", sub: "Open source · github.com/NaquiAhmad", cat: "GitHub",
      areas: ["cloud"],
      desc: "AWS data synchronization project. Source code is public on GitHub.",
      summary: "A public repository from my GitHub profile about syncing data on AWS.",
      bullets: ["Browse the full source, structure and commit history on GitHub."],
      tags: ["AWS", "Data sync", "GitHub"], link: "https://github.com/NaquiAhmad/AWS_DATA_SYNC_Alt" },

    { title: "Alt AWS Data Sync", when: "GitHub", sub: "Open source · github.com/NaquiAhmad", cat: "GitHub",
      areas: ["cloud"],
      desc: "A second AWS data synchronization variant. Source code is public on GitHub.",
      summary: "A public repository from my GitHub profile, a companion variant of the AWS data sync work.",
      bullets: ["Browse the full source, structure and commit history on GitHub."],
      tags: ["AWS", "Data sync", "GitHub"], link: "https://github.com/NaquiAhmad/AltAWSData_Sync1" }
  ],

  quote: { text: "A keen eye for detail and a commitment to delivering excellence.", by: "Md Naqui Ahmad, from his resume summary" },

  awards: [
    { icon: "🎓", t: "MCA, Acharya Institute of Technology (VTU)", o: "2015" },
    { icon: "🐍", t: "Udemy Python certification", o: "2018" },
    { icon: "☁️", t: "AWS Certification", o: "In progress" }
  ],

  process: [
    { t: "Understand", d: "Go through the requirements with the client and clarify every step and prerequisite." },
    { t: "Design", d: "Write the design documents and workflow before any code." },
    { t: "Develop & test", d: "Build in Python, unit test the components and document them." },
    { t: "Deploy & support", d: "Release to production, monitor, and automate the reports and alerts." }
  ]
};
