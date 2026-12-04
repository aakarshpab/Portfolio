PROFILE = {
    "name": "Aakarsh Pab",
    "location": "Noida, India",
    "email": "aakarshpab142@gmail.com",
    "phone": "+91 9955629996",
    "github_url": "https://github.com/aakarshpab",
    "linkedin_url": "https://www.linkedin.com/in/aakarsh-pab-763b29251/",
    "summary": (
        "Computer Science and Data Science graduate passionate about software "
        "development and building real-world solutions. Hands-on experience "
        "developing REST APIs, backend applications, and real-time IoT solutions "
        "using Python, Django, FastAPI, Node.js, and SQL, with strong grounding "
        "in OOP, and data analysis."
    ),
}

EXPERIENCES = [
    {
        "index": "01.1",
        "role": "Software Developer Intern",
        "company": "Triazine Software Private Limited",
        "period": "Sep 2026 – Present",
        "status": "ACTIVE",
        "stack": ["Python", "Django", "REST APIs"],
        "highlights": [
            "Contributing to the design and development of backend services and REST APIs as part of the engineering team.",
            "Writing clean, maintainable code and collaborating with the team through Git-based code reviews.",
        ],
    },
    {
        "index": "01.2",
        "role": "Tech Intern",
        "company": "TIF Labs Pvt. Ltd",
        "period": "May 2025 – Jul 2025",
        "status": "COMPLETED",
        "stack": ["Node.js", "PostgreSQL", "React.js", "FastAPI", "MQTT"],
        "highlights": [
            "Built a real-time IoT monitoring dashboard with Node.js, MQTT, PostgreSQL, and REST APIs for industrial sensor tracking.",
            "Designed a scalable backend supporting real-time data ingestion, CSV logging, and database storage.",
            "Implemented automated email alerts on critical sensor thresholds, improving monitoring reliability.",
        ],
    },
]

PROJECTS = [
    {
        "counter": "01/03",
        "code": "01 // PRJ_ETB",
        "specCode": "// ARCHITECTURE_SPEC :: 01/03",
        "title": "Event & Ticket Booking API",
        "subtitle": "Transactional REST & AI Service",
        "summary": (
            "Scalable REST API with token authentication, role-based access control, "
            "row-level inventory locking, and a Gemini AI chat endpoint."
        ),
        "repoShort": "GitHub: E&TB API",
        "repoLabel": "View E&TB API on GitHub ↗",
        "repoUrl": "https://github.com/aakarshpab",
        "stack": ["Python", "Django REST Framework", "Swagger/OpenAPI", "Gemini API"],
        "metrics": [
            {"label": "CONCURRENCY", "value": "Row-Level Locking"},
            {"label": "CANCELLATION", "value": "24h Stock Restore"},
            {"label": "DOCS", "value": "Swagger / OpenAPI"},
        ],
        "flow": (
            "[Client] -> [Token Auth + RBAC] -> [select_for_update() Lock] -> [Ticket Stock / 24h Refund]\n"
            "                 \\-> [Rate Throttle + Swagger/OpenAPI]  \\-> [Gemini AI Chat + History]"
        ),
        "bullets": [
            "Scalable REST API with token authentication and role-based access control for organizers, attendees, and admins to publish events and book tickets.",
            "Transactional ticket booking with row-level locking inventory management, a 24-hour cancellation window restoring stock, and per-event sales & revenue stats.",
            "Search, filtering, pagination, per-user rate throttling, standardized error handling, Swagger/OpenAPI docs, and an AI chat endpoint with saved conversations.",
        ],
    },
    {
        "counter": "02/03",
        "code": "02 // PRJ_EPMS",
        "specCode": "// ARCHITECTURE_SPEC :: 02/03",
        "title": "Employee Project Management System",
        "subtitle": "Modular Relational Django App",
        "summary": (
            "Django web application to manage employees and projects, structured "
            "into modular apps with relational ORM persistence."
        ),
        "repoShort": "GitHub: EPMS",
        "repoLabel": "View EPMS on GitHub ↗",
        "repoUrl": "https://github.com/aakarshpab",
        "stack": ["Python", "Django", "SQLite"],
        "metrics": [
            {"label": "STRUCTURE", "value": "Modular Django Apps"},
            {"label": "PERSISTENCE", "value": "Django ORM + SQLite"},
            {"label": "DOMAIN", "value": "Workforce & Tasks"},
        ],
        "flow": "[Django Views] -> [Core App + Projects App] -> [Django ORM Models] -> [SQLite Persistence]",
        "bullets": [
            "Django web application to manage employees and projects, structured into modular apps for core and project management features.",
            "Relational data models persisted via Django ORM with SQLite.",
        ],
    },
    {
        "counter": "03/03",
        "code": "03 // PRJ_CITY",
        "specCode": "// ARCHITECTURE_SPEC :: 03/03",
        "title": "CityMatch – Urban Livability Recommendation System",
        "subtitle": "ML Spatial Clustering (<50ms)",
        "summary": (
            "Neighborhood recommendation platform analyzing 72 Delhi wards with "
            "K-Means, Random Forest, Streamlit, and Folium."
        ),
        "repoShort": "GitHub",
        "repoLabel": "View GitHub Profile ↗",
        "repoUrl": "https://github.com/aakarshpab",
        "stack": ["Python", "NumPy", "Scikit-learn", "Streamlit", "Folium"],
        "metrics": [
            {"label": "DATASET", "value": "72 Delhi Neighborhoods"},
            {"label": "MODELS", "value": "K-Means + Random Forest"},
            {"label": "LATENCY", "value": "Sub-50ms Response"},
        ],
        "flow": (
            "[72 Delhi Wards Env/Traffic CSV] -> [Pandas + NumPy] -> [K-Means + Random Forest]\n"
            "                                                          \\-> [Streamlit + Folium Map (<50ms)]"
        ),
        "bullets": [
            "Neighborhood recommendation platform analyzing 72 Delhi neighborhoods using environmental and traffic datasets.",
            "Applied K-Means clustering and Random Forest regression using Python, Pandas, NumPy, and Scikit-learn.",
            "Built an interactive Streamlit dashboard with Folium visualization achieving sub-50ms response latency.",
        ],
    },
]

SKILL_GROUPS = [
    {"index": "01", "category": "Languages", "items": ["Python", "PySpark"]},
    {
        "index": "02",
        "category": "Backend & APIs",
        "items": ["Django REST Framework", "REST APIs", "RESTful API Design", "JWT Authentication", "MQTT"],
    },
    {"index": "03", "category": "Databases", "items": ["SQL", "PostgreSQL", "MySQL", "SQLite", "MongoDB"]},
    {"index": "04", "category": "Tools & DevOps", "items": ["Git", "GitHub", "Swagger/OpenAPI", "Postman"]},
    {"index": "05", "category": "Data Science & ML", "items": ["Pandas", "Scikit-learn", "NumPy", "Seaborn"]},
    {
        "index": "06",
        "category": "Core Strengths",
        "items": ["Problem Solving", "Leadership", "Agile Collaboration", "Cross-functional Communication"],
    },
]

EDUCATION = [
    {
        "degree": "B.Tech in Computer Science Engineering(Data Science)",
        "period": "2022 – 2026",
        "institution": "Amity University Uttar Pradesh, Noida",
        "detail": "CGPA: 7.40/10",
    },
    {
        "degree": "XII (CBSE)",
        "period": "2022",
        "institution": "Vikas Vidyalaya, Ranchi",
        "detail": "Senior Secondary",
    },
]

CERTIFICATIONS = [
    {"title": "Data Analytics Job Simulation", "issuer": "Tata iQ (Forage)"},
    {"title": "Python for Data Science", "issuer": "NPTEL"},
]

ACHIEVEMENTS = [
    {
        "role": "Marketing Team Head",
        "org": "Brainstorm Club",
        "period": "2023 – 2024",
        "description": "Digital campaigns for engagement growth.",
    },
    {
        "role": "Technical Volunteer",
        "org": "Smart India Hackathon",
        "period": "Jan 2024",
        "description": "Software debugging and hardware/networking support.",
    },
]