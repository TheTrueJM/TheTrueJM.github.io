import { Achievement, Project, SkillCategory, TimelineEntry } from "./types";


export const HERO_DATA = {
  name: "Joshua Malinao",
  title: "Junior Software Engineer",
  tagline: "Crafting intuitive user-centric solutions with technical precision."
};

export const ABOUT_DATA = {
  paragraphs: [
    "I'm a Junior Software Engineer and an Information Technology Graduate (Computer Science) from QUT, where I graduated with Distinction as a University Medallist (GPA 7.0), with recognitions including the QUT Excellence Scholarship, two Excellence Prizes, and membership within the College of Excellence. My programming journey has been complemented by hands-on professional experience, from implementing curriculum and conducting quality assurance on a cloud-based learning platform at Aubot Academy, to now migrating a large legacy backend to ASP.NET Core for an Australian-founded EdTech company. Volunteering as a peer learning facilitator for fellow STEM students also gave me a practical understanding of how technology serves real users.",
    "My approach to development centres on building systems that put people first. Whether it's designing a study group matching platform for university students, creating a rental property discovery tool for the Australian market, or prototyping an IoT device for fitness tracking, I focus on the intersection of technical robustness and thoughtful user experience. I believe the best software cannot just be well-engineered, but it must be intuitive, accessible, and genuinely useful.",
    "Outside of code, I'm drawn to creative expression in all forms, with video games, film, art, and writing shaping the way I approach the design and storytelling of digital products. I also have a long-standing interest in filmmaking and video editing, which has taught me the value of patience, iteration, and attention to detail. As I currently stand, my day-to-day work lives in ASP.NET Core, where I'm continuing to grow as a backend and cloud engineer while working towards postgraduate study."
  ]
};

export const PROJECTS_DATA: Project[] = [
  {
    title: "Study Mates",
    year: "Jan - Nov 2026",
    description: [
      "A real-time web application that simplifies the process of forming study groups within university classes. Tutors host shared sessions for students to join and input their individual expectations around teamwork, such as academic performance and availability. A custom-built matching algorithm then automatically assigns students into compatible study groups based on mutual expectations. Students are given a brief socialisation period to discuss and assess each other's potential as future teammates.",
      "Developed with a Flask backend and React frontend, the application leverages WebSockets (via Socket.IO) to handle live session communication, ensuring updates are synced across all connected users. Tutorial sessions progress through three key stages: lobby, group assignment, and discussion time. This process enables students to receive their group, relocate to it, and converse with their assigned teammates.",
      "Developed as a side project, leading a team of 4 developers and establishing structured workflows and task delegations to ensure efficient delivery, while making significant contributions to the backend implementation and frontend integration. The prototype was trialed within real QUT university units, reaching 250+ students over a 2-week pilot period."
    ],
    media: [
      { type: "image", label: "Tutorial Lobby - Tutor", url: "/images/projects/study-mates/study-mates-tutor-1.png" },
      { type: "image", label: "Group Assignments - Tutor", url: "/images/projects/study-mates/study-mates-tutor-2.png" },
      { type: "image", label: "Discussion Topics - Tutor", url: "/images/projects/study-mates/study-mates-tutor-3.png" },
      { type: "image", label: "Personal Expectations - Student", url: "/images/projects/study-mates/study-mates-student-1.png" },
      { type: "image", label: "Group Assignment - Student", url: "/images/projects/study-mates/study-mates-student-2.png" },
      { type: "image", label: "Discussion Time - Student", url: "/images/projects/study-mates/study-mates-student-3.png" }
    ],
    tags: ["Python", "Flask", "React", "Socket.IO", "SQLite"],
    links: [
      { label: "GitHub", url: "https://github.com/TheTrueJM/study-mates-prototype", icon: "code" },
      { label: "Live Site", url: "https://study-mates-deployment.vercel.app/", icon: "application" }
    ]
  },
  {
    title: "ScriptScore",
    year: "Oct - Nov 2026",
    description: [
      "A serverless Python autograder platform where learners submit code solutions and receive automated verdicts within seconds. The system grades submissions asynchronously in isolated sandboxes, separating user requests from system workers using an intermediary queue to handle demand efficiently.",
      "Built entirely on AWS serverless cloud services including ECS for container workers, Lambda functions for API handling, DynamoDB for submission tracking, S3 for code and test suites storage, CloudFront for edge caching of problem catalogs, and ElastiCache Memcached for verdict reuse. Implements auto-scaling based on queue demand rather than CPU utilisation, scaling from zero tasks when idle to five under load.",
      "Developed independently over 1 month as an academic project. Implemented the complete serverless architecture including grader sandbox with multi-layer security (identity drop, secrets scrubbing, resource limits, audit hook tripwire), asynchronous workflow with conditional writes for idempotent results, and edge/in-memory caching optimisations."
    ],
    media: [
      // { type: "video", label: "System Demonstration Video", url: "https://www.youtube.com/embed/" },
      { type: "image", label: "Coding Problem", url: "/images/projects/scriptscore/scriptscore-1.png" },
      { type: "image", label: "Correct Submission", url: "/images/projects/scriptscore/scriptscore-2.png" },
      { type: "image", label: "Invalid Submission", url: "/images/projects/scriptscore/scriptscore-3.png" },
      { type: "image", label: "Author Publishing", url: "/images/projects/scriptscore/scriptscore-4.png" }
    ],
    tags: ["AWS", "Docker", "Python", "JavaScript", "ECS", "Lambda", "CloudFront", "DynamoDB", "SQS"],
    links: [
      { label: "Architecture Report", url: "/media/scriptscore-architecture-report.pdf", icon: "document" }
    ]
  },
  {
    title: "Lookr Rentals",
    year: "Apr - May 2026",
    description: [
      "A full-stack rental property discovery platform for the Australian market, enabling renters to browse, search, and rate rental properties across all states and territories. Users can filter listings by location, price, and amenities, explore individual properties with interactive maps, and contribute 5-star ratings to help other renters make informed decisions.",
      "The backend Express server is built with Node.js and Knex.js (MySQL), exposing a RESTful API with OpenAPI 3.1 documentation and Swagger UI. JWT-based authentication handles user registration and login with bcrypt password hashing. The frontend React client uses Vite for building, React Router for navigation, Tailwind CSS and Material UI for styling, AG Grid for searchable data tables, and Pigeon Maps for property location visualisation.",
      "Developed independently over 6 weeks as an academic project. Implemented the complete full-stack architecture including database schema design, API endpoints, authentication flow, protected routes, and responsive UI."
    ],
    media: [
      { type: "image", label: "Homepage", url: "/images/projects/lookr-rentals/lookr-rentals-1.png" },
      { type: "image", label: "Rentals Search", url: "/images/projects/lookr-rentals/lookr-rentals-2.png" },
      { type: "image", label: "Rental Details", url: "/images/projects/lookr-rentals/lookr-rentals-3.png" },
      { type: "image", label: "User Ratings", url: "/images/projects/lookr-rentals/lookr-rentals-4.png" }
    ],
    tags: ["Node.js", "React", "Express", "MySQL", "OpenAPI", "Tailwind CSS", "Material UI"],
    links: [
      { label: "GitHub", url: "https://github.com/TheTrueJM/lookr-rentals", icon: "code" }
    ]
  },
  {
    title: "Bodyweight Exercise Tracker",
    year: "October 2025",
    description: [
      "A machine learning powered Human Activity Recognition (HAR) wearable device designed to automatically detect and track bodyweight exercises including push-ups, sit-ups, and squats. Unlike conventional fitness wearables that focus on cardio metrics, this system uses inertial measurement unit (IMU) sensor data to identify exercise types and count repetitions in real time, eliminating the need for manual workout logging or camera-based tracking systems.",
      "Built on a 3-tiered IoT architecture, the prototype uses an Arduino Nano 33 IoT worn on the user's upper back to capture acceleration data via its integrated IMU. Data is transmitted via Bluetooth Low Energy (BLE) to a Raspberry Pi edge device for preprocessing, feature extraction, and inference using a SVM (RBF Kernel) classification model achieving 97.64% accuracy. Detected exercise events and repetition counts are stored in MongoDB Atlas for session review and future model training.",
      "Collected and labelled a dataset of 1,208 samples per exercise across 6 participants with varying body types and fitness levels. Achieved a repetition counting error margin of ±1-2 repetitions and real-time inference latency of 1-1.5 seconds per detected exercise."
    ],
    media: [
      { type: "image", label: "Arduino Sensor, Raspberry Pi Processor, and Battery Pack", url: "/images/projects/exercise-tracker/devices.JPG" },
      { type: "image", label: "Wearable Device Setup", url: "/images/projects/exercise-tracker/wearable.JPG" }
    ],
    tags: ["Python", "C++", "MongoDB", "Raspberry Pi", "Arduino", "Machine Learning (SciKit)"],
    links: [
      { label: "GitHub", url: "https://github.com/TheTrueJM/bodywieght-exercise-tracker", icon: "code" }
    ]
  },
  {
    title: "Quiz Whiz",
    year: "Mar - May 2025",
    description: [
      "An interactive desktop application featuring an integrated AI tutor that adapts to each user's learning needs, including education level, study area, and learning style. Users can engage in free-form conversations with the AI on any subject, then request the AI to dynamically generate quizzes based on their chat history. Quizzes support multiple question types including multiple-choice and true/false, with iterative answering and instant feedback.",
      "The application uses SQLite to store persistent chat history and quiz results, alongside secure user authentication with encrypted passwords. The UI is built using JavaFX, featuring multiple screens for navigating between chats, quizzes, AI settings, and user profiles.",
      "Collaborated as part of a 6-person academic team over 10 weeks using agile methodologies. Served as key backend developer, designing the database schema, implementing chat session management functionality, and acting as the primary code reviewer for all team contributions."
    ],
    media: [
      { type: "image", label: "Python Coding Chat", url: "/images/projects/quiz-whiz/quiz-whiz-1.png" },
      { type: "image", label: "AI Tutor Chat Setup", url: "/images/projects/quiz-whiz/quiz-whiz-2.png" },
      { type: "image", label: "Multi-Choice Quiz Question", url: "/images/projects/quiz-whiz/quiz-whiz-3.png" },
      { type: "image", label: "Quiz Question Results", url: "/images/projects/quiz-whiz/quiz-whiz-4.png" },
      { type: "image", label: "Quiz Attempt History", url: "/images/projects/quiz-whiz/quiz-whiz-5.png" }
    ],
    tags: ["Java", "JavaFX", "Maven", "SQLite", "Ollama"],
    links: [
      { label: "GitHub", url: "https://github.com/TheTrueJM/CAB302-Quiz-Whiz", icon: "code" }
    ]
  },
  {
    title: "Film Reserve",
    year: "Feb 2025",
    description: [
      "A full-stack cinema reservation system that allows users to browse upcoming movies and theatre showtimes, enabling users to discover and reserve specific seats for their preferred screening.",
      "The backend implements a RESTful API with JWT-based authentication and role-based access control. Regular users can manage their reservations while admins can add new movies and schedule future showtimes. The application supports configurable database backends via environment variables and integrates with The Movie Database (TMDB) API to import up-to-date movie metadata.",
      "Built entirely with Python, Flask, SQLite, and vanilla JavaScript on the frontend. Demonstrates proficiency in CRUD operations, session management, responsive UI design, and the complete software development lifecycle from planning to deployment."
    ],
    media: [
      { type: "image", label: "All Movies", url: "/images/projects/film-reserve/film-reserve-1.png" },
      { type: "image", label: "All Showtimes", url: "/images/projects/film-reserve/film-reserve-2.png" },
      { type: "image", label: "Upcoming Movie Showtimes", url: "/images/projects/film-reserve/film-reserve-3.png" },
      { type: "image", label: "Reserve Theatre Seats", url: "/images/projects/film-reserve/film-reserve-4.png" }
    ],
    tags: ["Python", "Flask", "JWT","JavaScript", "SQLite"],
    links: [
      { label: "GitHub", url: "https://github.com/TheTrueJM/MovieReservationSystem", icon: "code" }
    ]
  },
  {
    title: "Geometric Run",
    year: "Nov 2020",
    description: [
      "A platformer game featuring 10 progressively challenging levels, each introducing unique mechanics that keep the gameplay fresh and engaging. The game progressively teaches players new abilities before incorporating them into later, more complex challenges.",
      "Key mechanics include moving platforms, swinging ropes, teleportation portals, speed pads, gravity flips, and additional surprises! Designed with a focus on level progression and player experience, ensuring each new concept is introduced in a controlled environment before being tested in complex scenarios.",
      "Developed independently in GameMaker Studio 2, demonstrating early interest in game design, logic programming, and interactive experience creation. This project represents the foundation of my passion for building engaging, user-centric applications."
    ],
    media: [
      { type: "video", label: "Gameplay Video", url: "https://www.youtube.com/embed/h3I9AmmKdZc" },
      { type: "image", label: "Platforms Gameplay", url: "/images/projects/geometric-run/gameplay-1.png" },
      { type: "image", label: "Enemies Gameplay", url: "/images/projects/geometric-run/gameplay-2.png" },
      { type: "image", label: "Inverse Gravity Gameplay ", url: "/images/projects/geometric-run/gameplay-3.png" },
      { type: "image", label: "Speedy Gameplay ", url: "/images/projects/geometric-run/gameplay-4.png" }
    ],
    tags: ["GameMaker Studio 2"],
    links: [
      { label: "GitHub", url: "https://github.com/TheTrueJM/Geometric-Run", icon: "code" },
      { label: "Play Online", url: "https://digisoln.com/play/2020%20platform/Geometric%20Run/", icon: "game" }
    ]
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Languages",
    icon: "code",
    skills: [
      {label: "Python", icon: "python"},
      {label: "C", icon: "c"},
      {label: "C#", icon: "csharp"},
      {label: "Java", icon: "java"},
      {label: "JavaScript", icon: "javascript"},
      {label: "HTML/CSS", icon: "html"},
      {label: "x86 Assembly", icon: ""},
    ]
  },
  {
    title: "Frameworks & Libraries",
    icon: "framework",
    skills: [
      {label: "Flask", icon: "flask"},
      {label: "React", icon: "react"},
      {label: "Node.js", icon: "nodejs"},
      {label: "Express.js", icon: "nodejs"},
      {label: "Next.js", icon: "nextjs"},
      {label: "ASP.NET Core", icon: "dotnet"},
      {label: "Entity Framework Core", icon: "dotnet"},
      {label: "Tailwind", icon: "tailwind"},
      {label: "Bootstrap", icon: "bootstrap"},
    ]
  },
  {
    title: "Databases & Storage",
    icon: "database",
    skills: [
      {label: "MySQL", icon: "mysql"},
      {label: "SQLite", icon: "sqlite"},
      {label: "MongoDB", icon: "mongdb"},
      {label: "Redis", icon: "redis"},
      {label: "Amazon DynamoDB", icon: "dynamodb"},
      {label: "Amazon S3", icon: "s3"},
    ]
  },
  {
    title: "Platforms & Infrastructure",
    icon: "platforms",
    skills: [
      {label: "AWS", icon: "aws"},
      {label: "Linux", icon: "linux"},
      {label: "Docker", icon: "docker"},
      {label: "Virtual Machines", icon: ""},
      {label: "Raspberry Pi", icon: "raspberry-pi"},
      {label: "Arduino", icon: "arduino"},
    ]
  },
  {
    title: "Architectures & Patterns",
    icon: "architecture",
    skills: [
      {label: "REST APIs", icon: ""},
      {label: "OOP / SOLID", icon: ""},
      {label: "MVC", icon: ""},
      {label: "Serverless", icon: ""},
      {label: "Event-Driven", icon: ""},
    ]
  },
  {
    title: "Developer Tools",
    icon: "tools",
    skills: [
      {label: "Git", icon: "git"},
      {label: "GitHub", icon: "github"},
      {label: "VS Code", icon: "visual-studio-code"},
      {label: "Visual Studio", icon: "visual-studio"},
      {label: "IntelliJ", icon: "intellij-idea"},
      {label: "Postman", icon: "postman"},
      {label: "Insomnia", icon: "insomnia"},
      {label: "Figma", icon: "figma"},
      {label: "Claude Code", icon: "claude"},
      {label: "LM Studio", icon: "lmstudio"},
      {label: "Ollama", icon: "ollama"},
    ]
  },
  {
    title: "Workplace Software",
    icon: "workplace",
    skills: [
      {label: "Google Workspace", icon: "google-icon"},
      {label: "Microsoft Office", icon: "microsoft"},
      {label: "OverLeaf (LaTeX)", icon: "overleaf"},
      {label: "Adobe Photoshop", icon: "photoshop"},
      {label: "Adobe Premiere Pro", icon: "premiere-pro"},
      {label: "DaVinci Resolve", icon: "davinci-resolve"},
    ]
  },
  {
    title: "Soft Skills",
    icon: "soft-skills",
    skills: [
      {label: "Problem-Solving", icon: ""},
      {label: "Fast Learner", icon: ""},
      {label: "Communication", icon: ""},
      {label: "Collaboration (Agile)", icon: ""},
      {label: "Leadership", icon: ""},
      {label: "Initiative", icon: ""},
      {label: "Adaptability", icon: ""},
      {label: "Curiosity", icon: ""},
      {label: "Time Management", icon: ""},
      {label: "Organisation", icon: ""},
      {label: "Attention to Detail", icon: ""},
    ]
  }
];

export const EDUCATION_DATA: TimelineEntry[] = [
  {
    role: "Bachelor of Information Technology (Computer Science) with Distinction",
    organization: "QUT (Queensland University of Technology)",
    period: "February 2024 - November 2026",
    location: "Gardens Point Campus, Brisbane, QLD, Australia",
    description: [
      "Grade: 7.0 GPA (High Distinction) | WAM: 93%",
      "Minor in IoT and Mobile Technologies",
      "Key coursework includes Software Development, Systems Programming, Cloud Computing, Algorithms and Complexity, Microprocessors and Digital Systems, Applied Internet of Things, User Experience Fundamentals, Cyber Security",
      "Member of the QUT College of Excellence"
    ]
  },
  {
    role: "Senior Secondary School - Year 12 (Queensland Certificate of Education)",
    organization: "St Benedict's College",
    period: "January 2018 - November 2023",
    location: "Mango Hill, Moreton Bay Region, QLD, Australia",
    description: [
      "Grade: 99.20 ATAR",
      "Subjects include Digital Solutions, Specialist Mathematics, Mathematical Methods, Physics, General English, Religion & Ethics"
    ]
  }
];

export const EXPERIENCE_DATA: TimelineEntry[] = [
  {
    role: "Junior Software Engineer",
    organization: "Australian-Founded EdTech Company",
    period: "November 2026 - Present",
    location: "Brisbane, QLD, Australia",
    description: [
      "Migrating the core backend web service (650+ functions) powering the company's education products from legacy ASP.NET and LINQ-to-SQL to ASP.NET Core and Entity Framework Core.",
      "Working within a two-developer backend team under the mentorship of a senior engineer, delivering modernisation work against the live production service."
    ]
  },
  {
    role: "Software Engineer Intern",
    organization: "Aubot Academy",
    period: "November 2025 - February 2026 (4 Months)",
    location: "Australia (Remote)",
    description: [
      "Implemented the organisation's Java-based IT curriculum into a cloud-based Learning Management System (LMS) using internal APIs via Postman, delivering 250+ functional content modules and coding exercises.",
      "Conducted rigorous user-testing and quality assurance across 750+ LMS lessons and exercises, identifying, reproducing, and documenting bugs to support timely issue resolution and improve the platform's user experience.",
      "Generated, reviewed, and enhanced programming curriculum and exercises across Python, C, Assembly, and JavaScript, contributing to comprehensive, accurate, and age-appropriate learning materials.",
      "Mentored beginner student developers during the organisation's inaugural coding workshop, promoting learning outcomes while collecting real-user feedback on the platform."
    ]
  },
  {
    role: "Volunteer Peer Learning Facilitator",
    organization: "QUT's STIMulate Learning Support Program",
    period: "March 2025 - October 2026 (2 Years)",
    location: "Brisbane, QLD, Australia",
    description: [
      "Volunteered 100+ hours over two years supporting students in understanding STEM-related course concepts by clearly explaining content and guiding them through practical problem-solving approaches.",
      "Facilitated one-on-one and small group sessions to reinforce learning objectives and encourage active participation.",
      "Communicated complex ideas in accessible ways, tailoring explanations to meet diverse learning styles and needs.",
      "Promoted critical thinking by motivating students to analyse problems, explore alternative strategies, and discover their own solutions."
    ]
  }
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    title: "QUT University Medal",
    organization: "QUT (Queensland University of Technology)",
    date: "December 2026",
    kind: "award",
    description: "Awarded for exceptional academic performance in the Bachelor of Information Technology (Computer Science) - with Distinction (GPA 7.0, WAM 93%).",
    link: { label: "Photo", url: "/media/qut-graduation-medal.jpeg", icon: "photo" }
  },
  {
    title: "QUT Excellence Prize (Academic)",
    organization: "QUT (Queensland University of Technology)",
    date: "2025 & 2026 (2 Years)",
    kind: "award",
    description: "Recognises students who maintain a continuous GPA of 7.0 throughout their current course of study."
  },
  {
    title: "QUT Executive Deans' Commendation for Academic Excellence",
    organization: "QUT (Queensland University of Technology)",
    date: "2024 - 2026 (6 Semesters)",
    kind: "award",
    description: "Awarded for achieving a GPA of 6.5 or higher in a semester of the Bachelor of Information Technology, received in each of the six semesters studied."
  },
  {
    title: "Peer Leadership Program",
    organization: "QUT (Queensland University of Technology)",
    date: "June 2026",
    kind: "certification",
    description: "Role-readiness training and in-service professional learning for peer leaders at QUT.",
    link: { label: "Certificate", url: "/media/qut-peer-leadership-certificate.pdf", icon: "document" }
  },
  {
    title: "CS50x: Introduction to Computer Science",
    organization: "Harvard University CS50",
    date: "July 2024",
    kind: "certification",
    description: "Completed ten problem sets and one final project across C, Python, SQL, algorithms, data structures, memory management, and software engineering.",
    link: { label: "Certificate", url: "https://certificates.cs50.io/fe412d0a-02b2-46ef-8c77-4db2e11ad1b3", icon: "document" }
  },
  {
    title: "CS50P: Introduction to Programming with Python",
    organization: "Harvard University CS50",
    date: "June 2024",
    kind: "certification",
    description: "Completed nine problem sets and one final project covering Python programming, testing, OOP, and software design.",
    link: { label: "Certificate", url: "https://certificates.cs50.io/6814ed04-b2c9-4e4f-b3b6-bf54384446c1", icon: "document" }
  },
  {
    title: "QUT Excellence Scholarship (Academic)",
    organization: "QUT (Queensland University of Technology)",
    date: "January 2024",
    kind: "award",
    description: "Awarded for outstanding academic achievement at high school, on commencement of the degree."
  },
  {
    title: "Year 12 Highest Achievement (x4 Subjects)",
    organization: "St Benedict's College, Mango Hill",
    date: "November 2023",
    kind: "award",
    description: "Awarded for the highest academic achievement in Specialist Mathematics, Digital Solutions, Physics, and Religion and Ethics."
  },
  {
    title: "Academic Gold Award",
    organization: "St Benedict's College, Mango Hill",
    date: "November 2023",
    kind: "award",
    description: "Awarded for excellence in academic achievement across Year 12, recognised with the College Academic Gold medal.",
    link: { label: "Medal", url: "/media/st-benedicts-academic-gold-medal.jpg", icon: "photo" }
  },
  {
    title: "Diligence Gold Award",
    organization: "St Benedict's College, Mango Hill",
    date: "2018 - 2023 (Years 7-12)",
    kind: "award",
    description: "Awarded for achieving consistent effort and diligence in every subject since Year 7.",
    link: { label: "Medal", url: "/media/st-benedicts-diligence-gold-medal.jpg", icon: "photo" }
  },
  {
    title: "Certificate for Excellence in Physics",
    organization: "Australian Institute of Physics (Queensland Branch)",
    date: "October 2023",
    kind: "award",
    description: "Recognises outstanding performance in Senior Physics, conferred by the Institute's Queensland Branch.",
    link: { label: "Certificate", url: "/media/aip-excellence-in-physics-certificate.pdf", icon: "document" }
  }
];

export const FOOTER_DATA = {
  action: "Let's Connect",
  name: "Joshua Malinao",
  year: "2026-2027",
  tagline: "Built with technical precision.",
  contacts: [
      {label: "Email", url: "mailto:joshua.malinao@proton.me", icon: "mail"},
      {label: "LinkedIn", url: "https://linkedin.com/in/joshua-malinao/", icon: "linkedin"},
      {label: "GitHub", url: "https://github.com/TheTrueJM", icon: "code"},
      {label: "Resume", url: "/resume.pdf", icon: "document"},
  ]
};
