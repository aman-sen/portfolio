export const personal = {
  name: "Aman Sen",
  tagline: "Full-Stack Developer",
  location: "Bhagalpur, Bihar",
  email: "asen15334@gmail.com",
  phone: "764-499-4471",
  github: "https://github.com/aman-sen",
  linkedin: "https://linkedin.com/in/aman-sen143",
  college: "Indian Institute of Information Technology, Manipur",
  degree: "B.Tech Computer Science Engineering",
  cpi: "8.06/10.0",
  batch: "Aug 2023 – Aug 2027",
  bio: "I build real-time systems and full-stack applications that solve meaningful problems. Currently pursuing B.Tech CSE at IIIT Manipur, I'm focused on backend architecture, scalable APIs, and seamless user experiences.",
  heroHeadlines: [
    "Full-Stack Developer",
    "Real-Time Systems Builder",
    "MERN Stack Engineer",
    "Open Source Contributor",
  ],
};

export const skills = [
  {
    category: "Languages",
    icon: "Code2",
    items: ["C", "C++", "Python", "JavaScript"],
  },
  {
    category: "Frontend",
    icon: "Layout",
    items: ["React", "HTML5", "CSS3", "Responsive Design"],
  },
  {
    category: "Backend",
    icon: "Server",
    items: ["Node.js", "Express.js", "RESTful APIs", "WebRTC", "Socket.io"],
  },
  {
    category: "Databases",
    icon: "Database",
    items: ["MongoDB", "MySQL"],
  },
  {
    category: "Tools & DevOps",
    icon: "Terminal",
    items: ["Git", "GitHub", "Linux", "macOS", "Agile Development"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Real-Time Video Conference App",
    tagline: "Production-grade WebRTC communication platform",
    description:
      "Architected a full-stack video conferencing solution from scratch — not a tutorial clone. Engineered peer-to-peer audio/video communication supporting multiple concurrent users with low-latency streaming and a 95% connection success rate.",
    period: "Aug 2024 – Oct 2024",
    stack: ["WebRTC", "Socket.io", "Node.js", "Express.js"],
    highlights: [
      "95% connection success rate across varying network conditions",
      "Signaling server handling ICE candidate exchange & session management",
      "Dynamic room creation with secure code-based joining",
      "Live text chat & participant management built-in",
    ],
    challenges:
      "Handling NAT traversal and ICE candidate negotiation across different network environments while keeping latency minimal.",
    github: "https://github.com/aman-sen",
    demo: null,
    featured: true,
    color: "#00d46a",
  },
  {
    id: 2,
    title: "Phone Book Management System",
    tagline: "Full-stack MERN contact management platform",
    description:
      "Built a production-ready MERN application for contact management — featuring optimized database queries, a clean Material-UI interface, and a well-structured RESTful API with proper middleware and validation.",
    period: "Apr 2024 – Jun 2024",
    stack: ["React", "Express.js", "MongoDB", "REST API"],
    highlights: [
      "CRUD operations with optimized MongoDB queries & indexing",
      "RESTful API with middleware validation and error handling",
      "Advanced search filters and bulk operations",
      "Data export capabilities for enhanced productivity",
    ],
    challenges:
      "Designing an efficient MongoDB schema with proper indexing to reduce average query response time at scale.",
    github: "https://github.com/aman-sen",
    demo: null,
    featured: false,
    color: "#6366f1",
  },
];

export const experience = [
  {
    id: 1,
    role: "General Secretary, Hostel Affairs",
    org: "IIIT Manipur",
    period: "Oct 2025 – Present",
    type: "Leadership",
    points: [
      "Elected student leader representing 500+ hostel residents",
      "Facilitating communication between students and administration",
      "Coordinating logistics for hostel-wide activities and resource management",
      "Collaborating with administration to implement student-focused facility improvements",
    ],
    icon: "Users",
  },
  {
    id: 2,
    role: "Campus Ambassador",
    org: "TRYST, IIT Delhi",
    period: "Feb 2024 – Apr 2024",
    type: "Ambassador",
    points: [
      "Promoted IIT Delhi's flagship tech fest across Bihar-region colleges",
      "Executed social media campaigns generating 500+ engagements",
      "Received certificate of recognition for completing responsibilities effectively",
    ],
    icon: "Megaphone",
  },
  {
    id: 3,
    role: "B.Tech Computer Science Engineering",
    org: "Indian Institute of Information Technology, Manipur",
    period: "Aug 2023 – Aug 2027",
    type: "Education",
    points: [
      "CPI: 8.06/10.0",
      "Coursework: Data Structures, OOP, Operating Systems, Web Development",
      "Active member of Coding Club and Google Developer Groups (GDG)",
    ],
    icon: "GraduationCap",
  },
];

export const coursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Operating Systems",
  "Web Development",
  "Database Management",
];
