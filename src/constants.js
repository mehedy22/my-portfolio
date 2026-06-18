// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import redis from "./assets/tech_logo/redis.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import azure from "./assets/tech_logo/Microsoft_Azure.png";
import docker from "./assets/tech_logo/docker.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import beData from "./assets/company_logo/Be-Data.jpeg";
import jasper from "./assets/tech_logo/jaspersoft-logo.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import springbootLogo from "./assets/tech_logo/springboot.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import cppLogo from "./assets/tech_logo/cpp.png";
import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";
import gitLogo from "./assets/tech_logo/git.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import postgreLogo from "./assets/tech_logo/postgre.png";
import codemen from "./assets/company_logo/code-men.webp";
import technonext from "./assets/company_logo/TN_logo.jpeg";

// Education Section Logo's
import cuet from "./assets/education_logo/cuet-logo.png";
import mmc from "./assets/education_logo/mmc-logonew.png";
import bm from "./assets/education_logo/bm.webp";

// Project Section Logo's
import jobsforcuetian from "./assets/work_logo/jobscuetian.png";
import patientmanagement from "./assets/work_logo/patient-management.png";
import employeemanagement from "./assets/work_logo/employee-management.png";

export const SkillsInfo = [
  {
    title: "Backend",
    skills: [
      { name: "Java", logo: javaLogo },
      { name: "Spring Boot", logo: springbootLogo },
      { name: "PostgreSQL", logo: postgreLogo },
      { name: "Redis", logo: redis },
      { name: "MySQL", logo: mysqlLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
      { name: "C++", logo: cppLogo },
      { name: "JavaScript", logo: javascriptLogo },
    ],
  },
  {
    title: "Tools & Cloud",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "Docker", logo: docker },
      { name: "Postman", logo: postmanLogo },
      { name: "Azure", logo: azure },
      { name: "JasperSoft", logo: jasper },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: technonext,
    role: "Junior Software Engineer",
    company: "TechnoNext Software Ltd.",
    date: "December 2025 – Present",
    desc: "Played a key role in building a production-grade ridesharing platform using Java and Spring Boot. Designed and implemented components of Vehicle Onboarding and Fleet Enrollment workflows with document verification. Developed real-time ETA calculation capabilities leveraging traffic, driver location, and road restriction data. Built driver session management with automatic inactivity detection across concurrent devices. Implemented Redis caching for vehicle metadata and Kafka event publishing for real-time state synchronization across microservices. Collaborated on the architecture and delivery of scalable backend services.",
    skills: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Apache Kafka",
      "Redis",
      "gRPC",
      "WebClient",
      "QueryDSL",
    ],
  },
  {
    id: 1,
    img: beData,
    role: "Junior Software Engineer",
    company: "Be Data Solutions Limited",
    date: "February 2025 – November 2025",
    desc: "Contributed to the development of LeaseDrop AI, an intelligent lease document analysis system using OCR, LLMs, and RAG architecture. Implemented Google Gemini AI integration for automated clause identification, financial obligation extraction, and lease summarization. Developed key features in NPS ERP's CRM module, including lead-to-opportunity conversion, contact deduplication, and a dynamic quotation builder with Gmail OAuth2 integration. Built core components of a multi-tenant Authentication Service using JWT, Azure AD SSO, and Stripe subscription billing while collaborating with the engineering team.",
    skills: [
      "Java",
      "Spring Boot",
      "Redis",
      "WebSocket",
      "Microsoft Azure",
      "JasperReports",
      "Stripe",
      "Kafka",
      "SQL Server",
    ],
  },
  {
    id: 2,
    img: codemen,
    role: "Intern Backend Engineer",
    company: "Codemen Solutions Ltd.",
    date: "December 2024 – January 2025",
    desc: "Worked on API development and database management using JavaScript, SQL, and Postman. Gained experience with the Elsa Framework for workflow automation and orchestration, contributing to scalable, high-performance web applications and seamless system integration.",
    skills: [
      "API Development",
      "JavaScript",
      "SQL",
      "Postman",
      "Elsa Framework",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: cuet,
    school: "Chittagong University of Engineering and Technology",
    date: "February 2019 – June 2024",
    grade: "3.38 / 4.00",
    desc: "Completed BSc in Computer Science and Engineering with a strong focus on software development, system design, data structures, algorithms, DBMS, computer networks, and information security. Explored Machine Learning, Compiler Design, and Digital Systems alongside hands-on experience in microservices and distributed systems.",
    degree: "Bachelor of Science in Computer Science and Engineering",
  },
  {
    id: 1,
    img: mmc,
    school: "Govt. M. M. College, Jashore",
    date: "July 2016 – May 2018",
    grade: "5.00 / 5.00",
    desc: "Completed Higher Secondary Certificate (HSC) in Science with a perfect GPA. Built a strong foundation in Physics, Chemistry, and Mathematics which inspired the pursuit of Computer Science.",
    degree: "Higher Secondary Certificate (HSC)",
  },
  {
    id: 2,
    img: bm,
    school: "Jhikargacha B. M. Secondary School, Jashore",
    date: "January 2011 – March 2016",
    grade: "5.00 / 5.00",
    desc: "Completed Secondary School Certificate (SSC) with a perfect GPA. Developed a strong interest in science and mathematics that formed the foundation for later studies in engineering.",
    degree: "Secondary School Certificate (SSC)",
  },
];

export const projects = [
  {
    id: 0,
    title: "Patient Monitoring System",
    description:
      "A production-grade healthcare management system built on microservices architecture. Features JWT-secured API Gateway, gRPC inter-service communication, Kafka-based event streaming, and isolated PostgreSQL databases per service. Containerized with Docker for cloud-ready AWS deployment. Includes patient record management, real-time analytics, and OpenAPI documentation.",
    image: patientmanagement,
    tags: ["Java", "Spring Boot", "Microservices", "PostgreSQL", "Kafka", "gRPC", "Docker", "AWS", "JWT"],
    github: "https://github.com/flop-signing/Patient-Management-Application",
    webapp: "https://github.com/flop-signing/Patient-Management-Application",
  },
  {
    id: 1,
    title: "Jobs for CUETian",
    description:
      "A full-stack job search platform specifically for CUET alumni and students. Users can search by location, job type, and preferences with role-based access control and secure authentication. Features job-saving, application status tracking, and job activity insights.",
    image: jobsforcuetian,
    tags: ["Java", "Spring Boot", "Thymeleaf", "MySQL", "Spring Security"],
    github: "https://github.com/flop-signing/jobsForCUETian?tab=readme-ov-file",
    webapp: "https://github.com/flop-signing/jobsForCUETian?tab=readme-ov-file",
  },
  {
    id: 2,
    title: "Employee Management System",
    description:
      "A Spring Boot web application providing full CRUD functionality for employee records. Demonstrates integration of Spring Boot with Thymeleaf, Hibernate, and a relational database with clean MVC architecture.",
    image: employeemanagement,
    tags: ["Java", "Spring Boot", "Thymeleaf", "Hibernate"],
    github: "https://github.com/flop-signing/Employee-CRUD",
    webapp: "https://github.com/flop-signing/Employee-CRUD",
  },
];
