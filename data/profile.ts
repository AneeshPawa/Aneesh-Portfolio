import { Profile } from "@/lib/types";

/**
 * All site content lives here. Edit this file to change copy, add/remove
 * experience entries, skills, or projects — no need to touch components.
 */
export const profile: Profile = {
  name: "Aneesh Pawa",
  role: "Software Engineer",
  tagline:
    "Full-Stack Software Engineer with 2 years of experience building scalable web applications using React.js, Next.js, and Node.js. Experienced in delivering AI-powered products, conversational interfaces, and end-to-end user experiences at scale.",
  openToWork: true,
  avatar: "/images/avatar.jpg", // drop a photo in public/images and uncomment
  email: "yashpppt1@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/aneesh-pawa-7011131ba" },
    { label: "GitHub", href: "https://github.com/AneeshPawa" },
    { label: "LeetCode", href: "https://leetcode.com/AneeshPawa_02/" },
  ],
  experience: [
    {
      role: "Software Engineer",
      company: "CoRover.AI",
      period: "Aug 2024 — Present",
      type: "Full-time",
      description:
        "Led the development and revamp of Ask Disha, IRCTC's AI-powered booking platform serving 20,000+ users. Built full-stack features spanning React.js/Next.js frontends and Node.js REST APIs, including LLM-powered booking flows, payment integrations, and multilingual conversational experiences using BharatGPT and Google Gemini — improving payment success rates from 70% to 85% with reliable transaction handling across web and mobile.",
    },
    {
      role: "Frontend Developer Intern",
      company: "JP Tokyo",
      period: "Jan 2024 — Jun 2024",
      type: "Internship",
      description:
        "Built a web-based Attendance Management System using React.js and Chakra UI, including attendance tracking, status views, and reporting workflows. Developed reusable, accessible UI components and resolved cross-browser rendering bugs to improve performance and consistency.",
    },
  ],
  skills: [
    {
      name: "Frontend & Languages",
      icon: "web",
      accent: "primary",
      skills: ["JavaScript", "TypeScript", "C++", "React.js", "Next.js", "Redux / Redux Toolkit", "Tailwind CSS"],
    },
    {
      name: "Backend & APIs",
      icon: "dns",
      accent: "secondary",
      skills: ["Node.js", "Express.js", "REST APIs", "Payment Gateways", "LLM Integration"],
    },
    {
      name: "Databases & Cloud",
      icon: "database",
      accent: "tertiary",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "AWS (EC2, S3)", "Docker"],
    },
    {
      name: "Tools",
      icon: "build",
      accent: "outline",
      skills: ["Git", "Bitbucket", "Postman", "VS Code", "Jira"],
    },
  ],
  projects: [
    {
      title: "Ask Disha",
      company: "CoRover.AI",
      description:
        "Revamped Ask Disha, IRCTC's AI-powered booking assistant, by rebuilding core booking, PNR status, and cancellation experiences. Integrated BharatGPT and Google Gemini to power conversational workflows and implemented secure payment and booking APIs for a seamless user experience.",
      tags: ["React.js", "REST APIs", "BharatGPT", "Gemini", "TypeScript", "Redux"],
      image: "/images/img1.png",
    },
    {
      title: "École des Ponts Business School",
      company: "CoRover.AI",
      description:
        "Built a full-stack conversational AI platform for prospective students, combining a React and TypeScript frontend with a Node.js backend. Developed real-time chat and voice interactions, managed complex application state, and delivered scalable APIs for a responsive user experience.",
      tags: ["React.js", "TypeScript", "Redux Toolkit", "Node.js", "Express.js"],
      image: "/images/img2.png",
    },
    {
      title: "AMI Registration",
      company: "CoRover.AI",
      description:
        "Developed a multilingual conversational registration platform supporting 13 Indian languages. Designed backend services, registration workflows, and chatbot state management while ensuring reliable validation, error handling, and seamless onboarding experiences.",
      tags: ["React.js", "Node.js", "Express.js", "Material UI", "Conversational AI"],
      image: "/images/img3.png",
    },
  ],
};
