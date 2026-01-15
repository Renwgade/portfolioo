import { Database, Server, Code, Globe, Cpu } from "lucide-react";

export const personalInfo = {
  name: "Renitto R Perinchery",
  role: "Software Intern",
  bio: "Driven Software Intern with experience in full-stack web development using Python, Django, Flask, and React. Passionate about problem-solving and collaborating with teams to build high-quality applications.",
  email: "renittoperinchery@gmail.com",
  phone: "+916235679479",
  location: "Thrissur, Kerala",
  github: "https://github.com/Renwgade",
  linkedin: "#",
};

export const skills = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "HTML/CSS", "SQL"],
    icon: Code,
  },
  {
    category: "Frameworks & Libraries",
    items: ["Django", "Flask", "React", "Redux", "Next.js", "Tailwind", "Bootstrap"],
    icon: Globe,
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Redis"],
    icon: Database,
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "Postman", "Swagger/OpenAPI", "Docker", "Linux", "CI/CD", "Figma"],
    icon: Server,
  },
  {
    category: "Backend Skills",
    items: ["REST APIs", "Authentication (JWT)", "API Documentation", "Error Handling", "Testing Basics"],
    icon: Cpu,
  },
];

export const projects = [
  {
    title: "Pharmaceutical Inventory Management System",
    description: "Developed a system to help pharmacies track and manage drug inventory. Integrates MySQL for efficient data storage and allows users to search for medications and view stock levels via a user-friendly interface.",
    tech: ["Django", "MySQL", "React"],
    metrics: ["Efficient Data Storage", "User-friendly Interface"],
    link: "https://github.com/Renwgade",
    image: "/ales-nesetril-Im7lZjxeLhg-unsplash.jpg",
  },
  {
    title: "Weight Management Application",
    description: "Built an application to help users track fitness goals, monitor weight progress, and maintain a healthy lifestyle. Features weight logging and progress charts.",
    tech: ["Flask", "MongoDB", "Bootstrap"],
    metrics: ["Responsive UI", "Progress Visualization"],
    link: "https://github.com/Renwgade",
    image: "/david-schultz-6LIqs_kKu3c-unsplash.jpg",
  },
  {
    title: "Task Management API",
    description: "A robust RESTful API for managing daily tasks. Supports CRUD operations, user authentication, and task categorization.",
    tech: ["Flask", "MongoDB", "RESTful API"],
    metrics: ["Secure Auth", "CRUD Operations"],
    link: "https://github.com/Renwgade",
  },
];

export const experience = [
  {
    company: "St. Aloysius College, Elthuruth",
    role: "B.Sc Mathematics Student",
    period: "May 2024",
    description: "Graduated with a Bachelor Of Science In Mathematics from Calicut University, Kerala, India.",
  },
  {
    company: "Self-Initiated",
    role: "Software Intern / Developer",
    period: "Present",
    description: "Building full-stack applications, learning new technologies like React and Django, and working on personal projects to solve real-world problems.",
  },
];
