import { 
  Code2, 
  Palette, 
  Smartphone, 
  Globe, 
  Database,
  Layout,
  Terminal,
  Cpu
} from "lucide-react";

export const siteData = {
  hero: {
    name: "John Doe",
    role: "Full Stack Developer",
    tagline: "Building digital products, brands, and experience.",
    description: "I am a skilled software developer with experience in TypeScript, React, Node.js, and modern web technologies. I love creating beautiful and scalable applications.",
  },
  about: {
    title: "About Me",
    subtitle: "A brief introduction about who I am and what I do.",
    description: "I'm a passionate software engineer focused on crafting clean and user-friendly experiences. I build accessible, inclusive products and digital experiences for a variety of clients.",
    stats: [
      { id: 1, text: "Years Experience", value: "5+" },
      { id: 2, text: "Projects Completed", value: "50+" },
      { id: 3, text: "Happy Clients", value: "30+" },
    ]
  },
  skills: {
    title: "My Skills",
    subtitle: "Technologies and tools I use to build things.",
    categories: [
      {
        title: "Frontend Development",
        icon: Layout,
        items: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "TypeScript", "Vue.js"]
      },
      {
        title: "Backend Core",
        icon: Terminal,
        items: ["Node.js", "Express.js", "Python", "Django", "GraphQL", "REST APIs"]
      },
      {
        title: "Database & Cloud",
        icon: Database,
        items: ["PostgreSQL", "MongoDB", "Redis", "AWS", "Firebase", "Docker"]
      },
      {
        title: "Other Tools",
        icon: Cpu,
        items: ["Git", "GitHub Actions", "Vercel", "Figma", "Jest", "Postman"]
      }
    ]
  },
  projects: [
    {
      id: 1,
      name: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with Next.js, Stripe, and Sanity.",
      tags: ["Next.js", "TailwindCSS", "Stripe"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
      link: "#",
      github: "#"
    },
    {
      id: 2,
      name: "AI SaaS Dashboard",
      description: "Analytics dashboard powered by AI using React and Recharts.",
      tags: ["React", "TypeScript", "OpenAI"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      link: "#",
      github: "#"
    },
    {
      id: 3,
      name: "Finance App Mobile",
      description: "Cross-platform mobile application for personal finance tracking.",
      tags: ["React Native", "Firebase", "Redux"],
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1000&auto=format&fit=crop",
      link: "#",
      github: "#"
    }
  ],
  freelance: {
    title: "Freelance Services",
    subtitle: "What I can do for you",
    services: [
      {
        id: 1,
        title: "Web Development",
        description: "Modern, responsive, and performant web applications built with the latest technologies.",
        icon: Globe
      },
      {
        id: 2,
        title: "Mobile App Development",
        description: "Cross-platform mobile applications for iOS and Android.",
        icon: Smartphone
      },
      {
        id: 3,
        title: "UI/UX Design",
        description: "Beautiful and intuitive user interfaces designed in Figma.",
        icon: Palette
      },
      {
        id: 4,
        title: "Backend Architecture",
        description: "Scalable and secure backend systems and APIs.",
        icon: Code2
      }
    ]
  },
  timeline: [
    {
      id: 1,
      title: "Senior Frontend Engineer",
      company: "Tech Corp",
      date: "2021 - Present",
      description: "Leading the frontend team, architecting scalable React applications, and mentoring junior developers."
    },
    {
      id: 2,
      title: "Full Stack Developer",
      company: "Digital Agency",
      date: "2019 - 2021",
      description: "Built and maintained numerous client websites and web applications using the MERN stack."
    },
    {
      id: 3,
      title: "Junior Developer",
      company: "Startup Inc",
      date: "2017 - 2019",
      description: "Assisted in the development of the core product and fixed bugs."
    }
  ],
  contact: {
    title: "Get in Touch",
    subtitle: "Have a question or want to work together?",
    email: "hello@johndoe.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA"
  },
  socials: [
    { name: "GitHub", url: "#", icon: "github" },
    { name: "LinkedIn", url: "#", icon: "linkedin" },
    { name: "Twitter", url: "#", icon: "twitter" }
  ]
};
