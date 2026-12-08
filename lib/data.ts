export const siteConfig = {
  name: "Aayush Regmi",
  role: "Frontend Developer",
  location: "Kathmandu, Nepal",
  email: "aayushregmi477@gmail.com",
  github: "https://github.com/Regs10",
  linkedin: "https://www.linkedin.com/in/regmi-aayush",
  description:
    "Portfolio of Aayush Regmi, a frontend developer from Kathmandu building clean, responsive interfaces with React, Next.js and Tailwind CSS.",
};

export const navLinks = [
  { label: "HOME", href: "#home" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "SKILLS", href: "#skills" },
  { label: "CONTACT", href: "#contact" },
];

export interface Project {
  title: string;
  description: string;
  year: string;
  /** Where the row links to. Swap for your Vercel URL when you have it. */
  link: string;
  /** Hover preview image in /public. Replace with real screenshots. */
  image: string;
  stack: string[];
}

export const projects: Project[] = [
  {
    title: "PODAB",
    description:
      "A responsive interface focused on clean layout design and modern component styling.",
    year: "2025",
    link: "https://fifth-project-sage.vercel.app/",
    image: "/projects/podab.png",
    stack: ["Next.js", "Mantine UI", "Tailwind CSS"],
  },
  {
    title: "MovieStream",
    description:
      "A movie browsing app with real-time data fetching and search, powered by the TMDB API.",
    year: "2025",
    link: "https://moviestreamtime10.vercel.app/",
    image: "/projects/moviestream.png",
    stack: ["Next.js", "React", "Tailwind CSS", "TMDB API"],
  },
];

export interface TimelineItem {
  period: string;
  title: string;
  place?: string;
  description?: string;
}

export const experience: TimelineItem[] = [
  {
    period: "May 2025 – Sep 2025",
    title: "Frontend Intern",
    place: "Hami Nepal · On-site",
    description:
      "Worked on the official Hami Nepal web application, building and improving user-facing modules with Next.js, React, Tailwind CSS and Mantine UI. Practised responsive layouts and UI animations using Tailwind utility classes.",
  },
];

export const education: TimelineItem[] = [
  {
    period: "2021 – 2025",
    title: "Bachelor of Computer Application",
  },
  {
    period: "2017 – 2019",
    title: "+2 Science",
    place: "White House College",
  },
  {
    period: "Certification",
    title: "AWS Academy Cloud Foundations",
  },
];
