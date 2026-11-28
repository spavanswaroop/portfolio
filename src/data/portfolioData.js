export const personalInfo = {
  name: "Pavan Swaroop Sunkara",
  shortName: "Pavan Swaroop",
  title: "Software Engineer & Problem Solver",
  tagline: "Turning Complex Algorithms into Resilient, Scalable Systems",
  location: "Andhra Pradesh, India",
  email: "spavanswaroop@gmail.com",
  phone: "+91 9347356252",
  github: "https://github.com/spavanswaroop",
  leetcode: "https://leetcode.com/u/IRnb0OudWo/",
  linkedin: "https://www.linkedin.com/in/pavan-swaroop-sunkara/",
  resumePdf: "assets/resume.pdf",
  photo: "assets/images/about/me.jpg",
  summary: "Information Technology undergraduate at Vignan's Foundation for Science, Technology and Research (CGPA: 8.37) with strong foundations in Java, Data Structures & Algorithms, and Object-Oriented Programming. Experienced in database-driven web applications, microservices, debugging, and algorithmic problem-solving. Familiar with Spring Boot, REST APIs, Git, and software development practices.",
  stats: [
    { label: "LeetCode Solved", value: 150, suffix: "+", desc: "Data Structures & Algorithms in Java" },
    { label: "B.Tech CGPA", value: 8.37, suffix: "", desc: "Information Technology, Vignan's" },
    { label: "Faculty Served", value: 500, suffix: "+", desc: "Through University LMS Platform" },
    { label: "Full-Stack Platforms", value: 2, suffix: "+", desc: "Production & Microservices Systems" }
  ]
};

export const techStack = [
  { name: "Java (Core & OOP)", icon: "assets/images/tech/java.svg", category: "Languages" },
  { name: "Spring Boot", icon: "assets/images/tech/spring.svg", category: "Backend" },
  { name: "React.js", icon: "assets/images/tech/react.svg", category: "Frontend" },
  { name: "MySQL & DBMS", icon: "assets/images/tech/mysql.svg", category: "Database" },
  { name: "Python", icon: "assets/images/tech/python.svg", category: "Languages" },
  { name: "FastAPI", icon: "assets/images/tech/fastapi.svg", category: "Backend" },
  { name: "LeetCode DSA", icon: "assets/images/tech/leetcode.png", category: "Problem Solving" },
  { name: "Git & GitHub", icon: "assets/images/tech/git.svg", category: "Tools" },
  { name: "REST APIs & Postman", icon: "assets/images/tech/postman.svg", category: "Tools" },
  { name: "PHP", icon: "assets/images/tech/php.svg", category: "Backend" },
  { name: "JavaScript (ES6+)", icon: "assets/images/tech/javascript.svg", category: "Languages" },
  { name: "C Language", icon: "assets/images/tech/c.svg", category: "Languages" }
];

export const competencies = [
  {
    num: "01",
    title: "Full-Stack & Microservices Architecture",
    desc: "Architecting multi-tier distributed applications using React, Spring Boot, and FastAPI. Specializing in clean RESTful API design, modular service boundaries, and role-based access control workflows.",
    skills: ["React", "Spring Boot", "FastAPI", "REST APIs", "Microservices"]
  },
  {
    num: "02",
    title: "Data Structures & Algorithms (Java)",
    desc: "Rigorous problem-solving acumen with 150+ LeetCode problems solved using Java. Adept in graph traversal (BFS/DFS), dynamic programming, tree manipulation, binary search, and Big-O complexity minimization.",
    skills: ["Java", "Recursion", "Trees & Graphs", "Dynamic Programming", "Big-O"]
  },
  {
    num: "03",
    title: "Database Engineering & SQL Optimization",
    desc: "Designing normalized relational schemas and tuning MySQL queries to maximize indexing efficiency, slash latency, and seamlessly manage transactional integrity across 500+ concurrent faculty users.",
    skills: ["MySQL", "Schema Design", "Query Optimization", "Indexing", "ACID"]
  },
  {
    num: "04",
    title: "Data Quality & Automated Analytics",
    desc: "Developing data evaluation pipelines in Python using Pandas and NumPy. Incorporating Pearson correlation matrices and Q-Metric scoring algorithms to rapidly detect outliers, missing values, and anomalies.",
    skills: ["Python", "Pandas", "NumPy", "Pearson Correlation", "Q-Metric Engine"]
  }
];

export const projects = [
  {
    id: "datalens",
    title: "DataLens - Microservices & Data Quality Platform",
    subtitle: "React • Spring Boot • FastAPI • Python • Pandas • NumPy",
    category: "Microservices",
    description: "Built a comprehensive 3-tier microservices platform using React, Spring Boot, and FastAPI with secure authentication and high-throughput CSV processing. Created interactive dashboards with Pearson correlation analysis and engineered a Python-based data-quality engine using Pandas and NumPy to detect missing values, duplicates, and outliers through Q-Metric scoring.",
    image: "assets/images/blog/datalens-preview.svg",
    github: "https://github.com/spavanswaroop/DataLense",
    tags: ["React", "Spring Boot", "FastAPI", "Python", "Pandas", "NumPy", "Microservices"],
    highlights: ["3-Tier Microservices", "Q-Metric Scoring Engine", "Pearson Correlation", "CSV Chunk Processing"]
  },
  {
    id: "lms",
    title: "University Leave Management System (LMS)",
    subtitle: "PHP • MySQL • HTML5 • CSS3 • JavaScript",
    category: "Full Stack",
    description: "Developed a database-driven leave management system supporting 500+ faculty members with robust role-based authentication. Optimized MySQL queries to boost data retrieval efficiency and built responsive interfaces for seamless leave application, tracking, and multi-tier approval workflows.",
    image: "assets/images/blog/lms-preview.svg",
    github: "https://github.com/spavanswaroop/Leave_Management_System",
    tags: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "Role-Based Auth"],
    highlights: ["500+ Active Faculty", "Role-Based Authentication", "Optimized MySQL Queries", "Multi-tier Approvals"]
  },
  {
    id: "leetcode",
    title: "150+ LeetCode DSA Solutions & Problem Solving",
    subtitle: "Java • Data Structures • Algorithms • Big-O Complexity",
    category: "Algorithms",
    description: "Solved 150+ Data Structures and Algorithms problems on LeetCode primarily using Java. Demonstrates deep understanding of algorithm design, Big-O time and space complexity, Arrays, Sliding Window, Trees, Graphs, and Dynamic Programming.",
    image: "assets/images/blog/leetcode-preview.svg",
    github: "https://github.com/spavanswaroop",
    live: "https://leetcode.com/u/IRnb0OudWo/",
    tags: ["Java", "Algorithms", "Data Structures", "LeetCode", "Big-O"],
    highlights: ["150+ Problems Solved", "Java OpenJDK 21", "Optimal Time/Space", "Handle: IRnb0OudWo"]
  },
  {
    id: "portfolio",
    title: "Modern Interactive React Portfolio",
    subtitle: "React • Vite • Lucide Icons • Responsive UI",
    category: "Frontend",
    description: "A high-performance personal developer portfolio built with React and Vite. Features dark-mode aesthetics inspired by leading creative portfolios, smooth interactive components, responsive navigation, and direct resume access.",
    image: "assets/images/blog/portfolio-preview.svg",
    github: "https://github.com/spavanswaroop/portfolio",
    tags: ["React", "Vite", "Responsive Design", "Modern UI", "Dark Theme"],
    highlights: ["Fast Vite Bundler", "Fully Mobile Responsive", "Interactive State", "Smooth Layout"]
  }
];

export const experienceData = [
  {
    role: "Technology Development Research Honors",
    type: "In-House Internship",
    period: "Aug 2026 – Present",
    org: "Research Honors Program",
    points: [
      "Developed and debugged application interfaces using HTML, CSS, JavaScript, and JSP.",
      "Tested and validated application features, resolving UI inconsistencies and improving application stability.",
      "Collaborated with team members to implement and enhance features across application modules."
    ]
  },
  {
    role: "B.Tech in Information Technology",
    type: "Degree Program (CGPA: 8.37)",
    period: "2023 – 2027",
    org: "Vignan's Foundation for Science, Technology and Research",
    points: [
      "Currently pursuing B.Tech with an academic record of 8.37 CGPA.",
      "Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems (DBMS), and Computer Networks.",
      "Applied theoretical concepts into high-impact full-stack software and database platforms."
    ]
  }
];

export const certificationsData = [
  {
    title: "Cambridge English Entry Level Certificate",
    issuer: "Cambridge Assessment English",
    detail: "ESOL International – B1 (Score: 158)",
    desc: "Recognized for high-proficiency professional English communication, collaborative dialogue, and technical writing."
  },
  {
    title: "Java Programming - Beginner to Expert",
    issuer: "Technical Certification",
    detail: "Core Java & OOP Specialization",
    desc: "Comprehensive mastery of Java syntax, OOP design principles, collections framework, exception handling, and backend development."
  },
  {
    title: "Lead – Techno Races & Sports",
    issuer: "National-Level Fest (2026)",
    detail: "Leadership & Technical Coordination",
    desc: "Led end-to-end planning, team communication, and execution of technical events in coordination with multi-disciplinary student teams."
  }
];
