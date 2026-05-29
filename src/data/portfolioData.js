// ============================================================
// SINGLE SOURCE OF TRUTH — Portfolio & Resume Data
// ============================================================
// Update this file once and BOTH your portfolio website
// AND your downloadable resume will reflect the changes.
// ============================================================

const portfolioData = {

  // ──────────────────────────────────────────────
  // PERSONAL / CONTACT
  // ──────────────────────────────────────────────
  personal: {
    fullName: "Shaikh Yusuf Yunus",
    title: "ServiceNow Developer | Full Stack Developer",
    email: "yusufshaikh200209@gmail.com",
    phone: "+91 7498547550",
    location: "Ahmednagar, Maharashtra, India",
    linkedin: "https://www.linkedin.com/in/yusuf-shaikh-188136292/",
    linkedinLabel: "linkedin.com/in/yusuf-shaikh-188136292",
    instagram: "https://www.instagram.com/yusuflogixx",
    youtube: "https://www.youtube.com/@yusuflogix",
    portfolio: "https://yusufshaikh-portfolio.netlify.app",
  },

  // ──────────────────────────────────────────────
  // PROFESSIONAL SUMMARY (for resume)
  // ──────────────────────────────────────────────
  summary:
    "ServiceNow Developer with hands-on experience in ITSM modules, scripting, and workflow automation. Skilled in creating Business Rules, Client Scripts, UI Policies, and Flow Designer automation with a strong understanding of Incident, Problem, and Change Management. Also experienced in full-stack web development using Python, Django, HTML, CSS, JavaScript, and MySQL. Currently pursuing M.C.A. and seeking a growth-oriented organization to apply and expand technical skills.",

  // ──────────────────────────────────────────────
  // SKILLS
  // ──────────────────────────────────────────────
  skills: {
    serviceNow: [
      { name: "ITSM Modules (Incident, Problem, Change)", level: "88%" },
      { name: "Business Rules & Client Scripts", level: "85%" },
      { name: "Flow Designer & Workflow Automation", level: "82%" },
      { name: "Service Catalog & Record Producers", level: "80%" },
      { name: "SLA, Notifications & ACL", level: "80%" },
      { name: "Form Customization & UI Policies", level: "83%" },
    ],
    technical: [
      { name: "HTML & CSS", level: "95%" },
      { name: "JavaScript", level: "85%" },
      { name: "Python (Django Framework)", level: "85%" },
      { name: "MySQL & GlideRecord", level: "80%" },
      { name: "Bootstrap", level: "88%" },
      { name: "Git (Basic)", level: "70%" },
    ],
    soft: [
      "Effective Communication",
      "Problem-Solving",
      "Team Collaboration",
      "Adaptability & Flexibility",
      "Time Management",
      "Continuous Learning",
    ],
  },

  // ──────────────────────────────────────────────
  // EXPERIENCE
  // ──────────────────────────────────────────────
  experience: [
    {
      role: "Full Stack Python Developer",
      company: "Arham IT Solution",
      companyNote: "",
      period: "2026 – Present",
      location: "Ahmednagar, Maharashtra",
      color: "var(--primary-color)",
      emoji: "💻",
      points: [
        "Developing and maintaining web applications using Python and Django framework",
        "Working on a School Management System (teacher attendance, salary management, admin dashboards)",
        "Integrating HTML, CSS, and JavaScript templates with Django backend",
        "Implementing database operations using Django ORM for efficient data handling",
        "Debugging and optimizing backend logic for attendance tracking, payroll, and reports",
        "Creating and modifying views, models, and templates to improve system functionality",
        "Collaborating with team members to convert UI templates into dynamic web pages",
      ],
    },
    {
      role: "Accounts & Administrative Executive",
      company: "Sarkar Enterprises",
      companyNote: "Authorized Distribution Hub of Hindustan Coca-Cola",
      period: "2021 – 2025",
      location: "Ahmednagar, Maharashtra",
      color: "#6366f1",
      emoji: "📊",
      points: [
        "Handled end-to-end accounting operations using Tally ERP",
        "Managed stock and inventory records (inward, outward, balance tracking)",
        "Prepared sales invoices, billing reports, and daily entries",
        "Worked as the sole computer operator and office administrator for 4 years",
        "Maintained accurate documentation and financial reports",
        "Coordinated with vendors, delivery staff, and internal team",
      ],
    },
  ],

  // ──────────────────────────────────────────────
  // PROJECTS
  // ──────────────────────────────────────────────
  projects: {
    featured: [
      {
        title: "Edunovaa – Smart School Management",
        description:
          "A comprehensive SaaS platform for digitizing school administration, including attendance, fees, and reporting.",
        tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python", "Django", "MySQL"],
        link: "https://edunovaa-portfolio.netlify.app",
        github: "#",
        image: "/images/edunovaa.png",
      },
      {
        title: "Full-Stack E-Commerce Platform",
        description:
          "An online marketplace with product listings, shopping cart, and secure checkout architecture built with Python and Django.",
        tags: ["Python", "Django", "HTML/CSS", "MySQL"],
        link: "https://yusufshaikhaits.pythonanywhere.com/",
        github: "#",
        image: "/images/ecommerce.png",
      },
      {
        title: "OPD Care v3.0",
        description:
          "A robust desktop application for medical clinics to manage patient history and outpatient appointments.",
        tags: ["Python", "MySQL", "Desktop App"],
        link: "#",
        github: "https://github.com/aniruddha-aits/OPD-Care-v3.0",
        image: "/images/opdcare.png",
      },
    ],
    serviceNow: {
      title: "ServiceNow ITSM Automation Project",
      description:
        "A hands-on personal project demonstrating real-world ITSM workflows in ServiceNow. Developed Incident and Service Request flows, Business Rules for auto-assignment and prioritization, SLA policies, approval workflows, and user role management. Completed to build practical skills and understanding of real-world ITSM processes.",
      tags: ["ServiceNow", "Flow Designer", "Business Rules", "ITSM", "ACL", "SLA", "GlideRecord"],
      emoji: "⚙️",
      color: "#22c55e",
      highlights: [
        "Incident & Service Request workflows via Flow Designer",
        "Business Rules for auto-assignment & prioritization",
        "Service Catalog items & Record Producers",
        "SLA policies, notifications & approval workflows",
        "User role management & ACL configuration",
        "Form customization, UI Policies & Client Scripts",
      ],
    },
  },

  // ──────────────────────────────────────────────
  // EDUCATION
  // ──────────────────────────────────────────────
  education: [
    {
      degree: "M.C.A. (Master of Computer Applications)",
      institution: "Institute of Management Studies, Career Development and Research",
      location: "Ahmednagar, Maharashtra",
      period: "2024 – 2026",
      color: "var(--primary-color)",
      emoji: "🎓",
      status: "Ongoing",
    },
    {
      degree: "B.A. (Political Science)",
      institution: "B.P.H.E Society's Ahmednagar College",
      location: "Ahmednagar, India",
      period: "2021 – 2024",
      color: "#6366f1",
      emoji: "📚",
      status: "Completed",
    },
    {
      degree: "HSC (Science)",
      institution: "B.P.H.E Society's Ahmednagar College",
      location: "Ahmednagar, Maharashtra",
      period: "2019 – 2021",
      color: "#06b6d4",
      emoji: "📖",
      status: "Completed",
    },
    {
      degree: "SSC",
      institution: "Saint Saviour's High School and Junior College",
      location: "Ahmednagar, India",
      period: "2018 – 2019",
      color: "#22c55e",
      emoji: "🏫",
      status: "Completed",
    },
  ],

  // ──────────────────────────────────────────────
  // CERTIFICATIONS (add as you earn them)
  // ──────────────────────────────────────────────
  certifications: [
    {
      title: "ServiceNow Certified System Administrator (CSA)",
      issuer: "ServiceNow",
      date: "In Progress",
    },
  ],

  // ──────────────────────────────────────────────
  // ABOUT PAGE STATS
  // ──────────────────────────────────────────────
  stats: [
    { value: "4+", label: "Years Work Experience" },
    { value: "2+", label: "Projects Delivered" },
    { value: "10+", label: "ServiceNow Modules" },
    { value: "8+", label: "Technologies Known" },
  ],
};

export default portfolioData;
