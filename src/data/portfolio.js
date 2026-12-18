
export const portfolio = {
  name: "Johannes Christian Pratama Sitorus",
  headline: "D3 Teknologi Informasi",

  github: "https://github.com/johannessitorus",

  shortBio:
    "My projects include academic project management software and Android app testing with Appium.",

  about:
    "I study Information Technology at the Institute of Technology Del. My projects include a system for managing academic submissions and reviews, and automated tests for the Agaminong Android app.",

  education: {
    program: "D3 Teknologi Informasi",
    institution: "Institute of Technology Del",
  },

  profileImage: "/images/profile.jpg",

  // ===========================
  // SKILLS & TECHNOLOGIES
  // ===========================

  skills: [
    {
      category: "Programming Languages",
      technologies: [
        "Python",
        "JavaScript",
        "Java",
        "PHP",
        "C",
        "Go",
        "SQL",
        "Dart",
        "TypeScript",
      ],
    },
    {
      category: "Frontend Development",
      technologies: [
        "React",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "RESTful API",
        "TypeScript",
        "Bootstrap",
      ],
    },
    {
      category: "Backend Development",
      technologies: [
        "Node.js",
        "Express.js",
      ],
    },
    {
      category: "Database",
      technologies: [
        "MySQL",
        "PostgreSQL",
        "SQLite",
      ],
    },
    {
      category: "Data & AI",
      technologies: [
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Seaborn",
        "Scikit-learn",
        "NLTK",
        "TensorFlow",
      ],
    },
    {
      category: "Tools & DevOps",
      technologies: [
        "Git",
        "GitHub",
        "Docker",
        "Linux",
        "AWS",
        "Docker Compose",
      ],
    },
  ],

  // ===========================
  // FEATURED PROJECTS
  // ===========================

  projects: [
    {
      slug: "critic-agent-self-debugging",
      title: "Critic Agent Mechanism for self-Debugging",
      description:
        "A research project that verifies LLM-generated Laravel CRUD controllers using static analysis and automated tests, then feeds failure evidence back to the model for code revision.",
      category: "AI & Software Engineering",
      technologies: ["Python", "Qwen2.5-7B", "Ollama", "Laravel", "PHPUnit", "Docker"],
      images: [
        {
          src: "/images/projects/critic_agent/web_pemasaran.png",
          alt: "Critic Agent project website",
          label: "Project Website",
        },
        {
          src: "/images/projects/critic_agent/demo.png",
          alt: "Critic Agent demonstration",
          label: "Demo",
        },
      ],
      github: "https://github.com/josuaajait/tugas_akhir_kel_3",
      repositoryUrl: "https://github.com/josuaajait/tugas_akhir_kel_3",
      demo: "",
    },
    {
      slug: "oil-palm-ripeness-detection",
      title: "Oil Palm Ripeness Detection",
      description:
        "A cross-domain object detection benchmark comparing RF-DETR, YOLO11, and YOLOv8 for oil palm fresh fruit bunch ripeness across mill and plantation datasets.",
      category: "Computer Vision",
      status: "INPROGRESS",
      technologies: ["Python", "PyTorch", "RF-DETR", "YOLO11", "YOLOv8", "Google Colab"],
      images: [],
      github: "https://github.com/GabeSimanjuntak/benchmark-tbs-rf-detr-vs-yolo",
      repositoryUrl: "https://github.com/GabeSimanjuntak/benchmark-tbs-rf-detr-vs-yolo",
      demo: "",
    },
    {
      slug: "giliran",
      title: "GILIRAN",
      description:
        "An employee shift scheduling and handover management system with shift swap requests, conflict validation, supervisor approvals, and handover reports.",
      category: "Full Stack",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Laravel", "PostgreSQL", "Playwright"],
      images: [
        {
          src: "/images/projects/GILIRAN/loginpage.png",
          alt: "GILIRAN - Login Page",
          label: "Login Page",
        },
        {
          src: "/images/projects/GILIRAN/home.png",
          alt: "GILIRAN - Home Page",
          label: "Home Page",
        },
        {
          src: "/images/projects/GILIRAN/kelola.png",
          alt: "GILIRAN - Kelola Usaha",
          label: "Kelola Usaha",
        },
      ],
      github: "https://github.com/johannessitorus/GILIRAN",
      repositoryUrl: "https://github.com/johannessitorus/GILIRAN",
      demo: "",
    },
  ],

  // ===========================
  // CERTIFICATIONS
  // ===========================

  certifications: [
    {
      id: "freecodecamp-python",
      provider: "freeCodeCamp",
      title: "Python",
      issued: "2026-11-26",
      type: "Developer Certification",
      credentialUrl:
        "https://freecodecamp.org/certification/fcc-876e5dc5-9c5c-4029-8f5e-c9d36b1387ed/python-v9",
      image: "/images/portofolio/freecodecamp-python.png",
    },
    {
      id: "oracle-oci-foundations",
      provider: "Oracle",
      title: "Oracle Cloud Infrastructure Certified Foundations Associate",
      issued: "2026-11-24",
      expires: "2028-11-24",
      type: "Professional Certification",
      credentialUrl: "",
      image: "/images/portofolio/oracle-oci-foundations.webp",
    },
    {
      id: "freecodecamp-relational-database",
      provider: "freeCodeCamp",
      title: "Relational Database",
      issued: "2026-11-16",
      type: "Developer Certification",
      credentialUrl:
        "https://freecodecamp.org/certification/fcc-876e5dc5-9c5c-4029-8f5e-c9d36b1387ed/relational-databases-v9",
      image: "/images/portofolio/freecodecamp-relationaldatabase.png",
    },
    {
      id: "oracle-agentic-ai",
      provider: "Oracle",
      title: "Agentic AI Certified Foundations Associate",
      issued: "2026-09-21",
      expires: "2028-09-21",
      type: "Professional Certification",
      credentialUrl: "",
      image:
        "/images/portofolio/oracle-agentic-ai.webp",
    },
    {
      id: "oracle-oci-ai",
      provider: "Oracle",
      title:
        "Oracle Cloud Infrastructure Certified AI Foundations Associate",
      issued: "2026-09-29",
      expires: "2028-09-29",
      type: "Professional Certification",
      credentialUrl: "",
      image:
        "/images/portofolio/oracle-oci-ai.webp",
    },
    {
      id: "ibm-ai-literacy",
      provider: "IBM SkillsBuild",
      title: "AI Literacy",
      issued: "2026-11-05",
      type: "Digital Badge",
      credentialUrl:
        "https://www.credly.com/go/TOxWG3CY",
      image:
        "/images/portofolio/ibm-ai-literacy.webp",
    },
    {
      id: "aws-generative-ai",
      provider: "AWS Academy",
      title: "Generative AI Foundations",
      issued: "2026-11-03",
      type: "Training Badge",
      credentialUrl:
        "https://www.credly.com/badges/80872d2e-cbb8-4d08-9604-a25a5daa8010",
      image:
        "/images/portofolio/aws-generative-ai.webp",
    },
    {
      id: "aws-ai-practice-exam",
      provider: "AWS Training & Certification",
      title:
        "Official Practice Exam: AWS Certified AI Practitioner (AIF-C01)",
      issued: "2026-11-04",
      type: "Practice Exam Completion",
      credentialUrl: "",
      image:
        "/images/portofolio/aws-ai-practice-exam.webp",
    },
    {
      id: "dicoding-cloud-genai",
      provider: "Dicoding",
      title: "Belajar Dasar Cloud dan Gen AI di AWS",
      issued: "2026-10-12",
      expires: "2029-10-12",
      type: "Course Completion",
      credentialUrl:
        "https://www.dicoding.com/certificates/2VX3VRL2QPYQ",
      image:
        "/images/portofolio/dicoding-cloud-genai.webp",
    },
    {
      id: "dicoding-machine-learning",
      provider: "Dicoding",
      title: "Belajar Machine Learning untuk Pemula",
      issued: "2026-10-13",
      expires: "2029-10-13",
      type: "Course Completion",
      credentialUrl:
        "https://www.dicoding.com/certificates/81P2KN6GQXOY",
      image:
        "/images/portofolio/dicoding-machine-learning.webp",
    },
    {
      id: "dicoding-python",
      provider: "Dicoding",
      title: "Memulai Pemrograman dengan Python",
      issued: "2026-10-12",
      expires: "2029-10-12",
      type: "Course Completion",
      credentialUrl:
        "https://www.dicoding.com/certificates/L4PQW19L4PO1",
      image:
        "/images/portofolio/dicoding-python.webp",
    },
    {
      id: "dicoding-kiro",
      provider: "Dicoding",
      title: "Spec-Driven Development dengan Kiro",
      issued: "2026-09-18",
      expires: "2029-09-18",
      type: "Course Completion",
      credentialUrl:
        "https://www.dicoding.com/certificates/ERZR7KNVMZYV",
      image:
        "/images/portofolio/dicoding-kiro.webp",
    },
    {
      id: "myskill-frontend",
      provider: "MySkill",
      title: "Frond-End Development Introduction",
      issued: "2025-06-17",
      type: "Course Completion",
      credentialUrl: "",
      image:
        "/images/portofolio/myskill-frontend.webp",
    },
    {
      id: "myskill-internet",
      provider: "MySkill",
      title: "Internet Introduction",
      issued: "2025-06-17",
      type: "Course Completion",
      credentialUrl: "",
      image:
        "/images/portofolio/myskill-internet.webp",
    },
  ],

  // ===========================
  // CONTACT INFORMATION
  // ===========================


linkedin: "https://www.linkedin.com/in/johannes-christian-pratama-sitorus-861986310/",
instagram: "https://www.instagram.com/xhcrstj/",
email: "",

};
