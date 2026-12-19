import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    threejs,
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "citadel",
      title: "Projects",
    },
    {
      id: "work",
      title: "Work",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  
  const services = [
    {
      title: "Web Developer",
      icon: web,
    },
    {
      title: "Technical Support",
      icon: mobile,
    },
    {
      title: "Cloud Security",
      icon: backend,
    },
    {
      title: "Embedded Systems",
      icon: creator,
    },
  ];
  
  const technologies = [
    {
      name: "HTML 5",
      icon: html,
    },
    {
      name: "CSS 3",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "TypeScript",
      icon: typescript,
    },
    {
      name: "React JS",
      icon: reactjs,
    },
    {
      name: "Redux Toolkit",
      icon: redux,
    },
    {
      name: "Tailwind CSS",
      icon: tailwind,
    },
    {
      name: "Node JS",
      icon: nodejs,
    },
    {
      name: "MongoDB",
      icon: mongodb,
    },
    {
      name: "Three JS",
      icon: threejs,
    },
    {
      name: "git",
      icon: git,
    },
    {
      name: "figma",
      icon: figma,
    },
    {
      name: "docker",
      icon: docker,
    },
  ];
  
  const experiences = [
    {
      title: "IT Support Specialist", company_name: "JAMLEA (Pty) Ltd", date: "May 2026 – Present",
      points: ["Support Windows workstations and troubleshoot Microsoft 365, Outlook and OneDrive remotely.",
        "Review account activity and strengthen sign-in security with multi-factor authentication.",
        "Designed a daily reporting platform for employees, the workshop manager and directors."]
    },
    {
      title: "Freelance Web Developer", company_name: "Self-employed", date: "September 2024 – June 2025",
      points: ["Built responsive websites using React, JavaScript and CSS. Tested layouts across browsers and refined them with clients."]
    },
    {
      title: "Administration & Sales Assistant", company_name: "Delsie Farming", date: "April 2020 – September 2022",
      points: ["Maintained client records, supported sales and monitored poultry house temperatures."]
    },
  ];

  export { services, technologies, experiences };
