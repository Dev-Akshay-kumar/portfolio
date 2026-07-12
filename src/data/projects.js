// Auto-populated from the GitHub API (Dev-Akshay-kumar). Links, tech stacks,
// and titles are real; descriptions/key-features for the major projects come
// from the README. `live` is "#" when no deployed demo exists.

// Screenshot images live in src/assets/<folder>/ and are matched to projects below.
const imageModules = import.meta.glob("../assets/*/*.png", {
  eager: true,
  import: "default",
});

// folder name on disk -> project id
const folderByProject = {
  "Trade-Spark": "TradeSpark",
  "All_IN_ONE_CHAT": "ALL_IN_ONE_CHAT",
  wanderLust: "wanderLust",
  "Calculator.github.io": "calculator",
  Simon_say_game: "simson_game",
  sky_kitchen: "sky_kitchen",
  spotify: "spotify clone",
  "hack-the-web": "HacktheWeb",
  "healthcare-plus": "Healthcare-plus",
  portfolio: "Portfolio",
  "Zerodha_clone": "zerodha_Clone",
};

function getImages(projectId) {
  const folder = folderByProject[projectId];
  if (!folder) return [];
  return Object.keys(imageModules)
    .filter((path) => path.includes(`/assets/${folder}/`))
    .sort((a, b) => a.localeCompare(b))
    .map((path) => imageModules[path]);
}

const rawProjects = [
  {
    id: "Trade-Spark",
    title: "TradeSpark – Stock Trading Platform",
    description:
      "A full-stack stock trading platform inspired by Zerodha, featuring secure authentication, portfolio tracking, holdings management, order management, and interactive market dashboards.",
    keyfeatures: [
      "Secure user authentication",
      "Portfolio & holdings management",
      "Order management system",
      "Interactive market dashboards",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Chart.js"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2", "Image 3"],
    live: "https://trade-spark-sooty.vercel.app",
    github: "https://github.com/Dev-Akshay-kumar/Trade-Spark",
  },
  {
    id: "healthcare-plus",
    title: "Healthcare Plus – Hospital Management System",
    description:
      "A full-stack Hospital Management System built during a hackathon with separate Admin and Patient portals to streamline hospital operations.",
    keyfeatures: [
      "OPD Queue Management",
      "Appointment Scheduling",
      "Bed & Inventory Management",
      "Patient Records",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    contributors: ["Akshay Mahato", "Hackathon Team"],
    gallery: ["Image 1", "Image 2", "Image 3"],
    live: "#",
    github: "https://github.com/Dev-Akshay-kumar/healthcare-plus",
  },
  {
    id: "hack-the-web",
    title: "Hack The Web – College Tech Club Site",
    description:
      "A modern, responsive technical club website built for a college-level website design competition using Next.js, TypeScript, and shadcn/ui.",
    keyfeatures: [
      "Responsive & accessible UI",
      "shadcn/ui component system",
      "Performant Next.js architecture",
      "Tailwind CSS styling",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2"],
    live: "#",
    github: "https://github.com/Dev-Akshay-kumar/hack-the-web",
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio showcasing my projects, skills, and development journey.",
    keyfeatures: ["Responsive design", "Project showcase", "Smooth UI/UX"],
    tech: ["React", "Tailwind CSS", "Vite"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2", "Image 3"],
    live: "https://dev-akshay-kumar.github.io/portfolio/",
    github: "https://github.com/Dev-Akshay-kumar/portfolio",
  },
  {
    id: "wanderLust",
    title: "WanderLust – Vacation Rental Platform",
    description:
      "A full-stack vacation rental booking platform with property listings, reviews, and user accounts.",
    keyfeatures: [
      "Property listings & detail pages",
      "User authentication",
      "Reviews & ratings",
    ],
    tech: ["JavaScript", "EJS", "CSS", "Node.js", "Express.js", "MongoDB"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2", "Image 3"],
    live: "https://wander-lust-inky-one.vercel.app/",
    github: "https://github.com/Dev-Akshay-kumar/wanderLust",
  },
  {
    id: "Zerodha_clone",
    title: "Zerodha Clone",
    description:
      "A front-end clone of the Zerodha trading dashboard focused on layout, charts, and responsive UI.",
    keyfeatures: ["Trading dashboard UI", "Responsive layout", "Chart components"],
    tech: ["JavaScript", "HTML", "CSS"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2"],
    live: "https://zerodha-clone-seven-ashy.vercel.app",
    github: "https://github.com/Dev-Akshay-kumar/Zerodha_clone",
  },
  {
    id: "All_IN_ONE_CHAT",
    title: "All-In-One Chat",
    description:
      "A real-time chat application bringing multiple messaging needs into one clean, responsive interface.",
    keyfeatures: ["Real-time messaging", "Clean responsive UI"],
    tech: ["HTML", "JavaScript"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2"],
    live: "https://all-in-one-chat-jade.vercel.app",
    github: "https://github.com/Dev-Akshay-kumar/All_IN_ONE_CHAT",
  },
  {
    id: "Simon_say_game",
    title: "Simon Says Game",
    description:
      "A memory game where players repeat an expanding sequence of colors and sounds.",
    keyfeatures: ["Sequential memory gameplay", "Sound & color feedback"],
    tech: ["JavaScript", "HTML", "CSS"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2"],
    live: "http://dev-akshay-kumar.github.io/Simon_say_game/",
    github: "https://github.com/Dev-Akshay-kumar/Simon_say_game",
  },
  {
    id: "sky_kitchen",
    title: "Sky Kitchen",
    description: "A restaurant website showcasing the menu and a clean ordering UI.",
    keyfeatures: ["Menu showcase", "Responsive design"],
    tech: ["CSS", "HTML"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2"],
    live: "https://dev-akshay-kumar.github.io/sky_kitchen/",
    github: "https://github.com/Dev-Akshay-kumar/sky_kitchen",
  },
  {
    id: "spotify",
    title: "Spotify Clone",
    description:
      "A front-end Spotify UI clone focused on the music player layout and styling.",
    keyfeatures: ["Music player UI", "Responsive layout"],
    tech: ["HTML", "CSS"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2"],
    live: "https://dev-akshay-kumar.github.io/spotify/",
    github: "https://github.com/Dev-Akshay-kumar/spotify",
  },
  {
    id: "Calculator.github.io",
    title: "Calculator",
    description: "A simple, responsive calculator web app with keyboard support.",
    keyfeatures: ["Basic arithmetic operations", "Keyboard support"],
    tech: ["HTML", "CSS", "JavaScript"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2"],
    live: "https://dev-akshay-kumar.github.io/Calculator.github.io/",
    github: "https://github.com/Dev-Akshay-kumar/Calculator.github.io",
  },
  {
    id: "Landing-Page",
    title: "Landing Page",
    description: "A clean, responsive product landing page template.",
    keyfeatures: ["Responsive layout", "Modern sections"],
    tech: ["CSS", "HTML"],
    contributors: ["Akshay Mahato"],
    gallery: ["Image 1", "Image 2"],
    live: "https://dev-akshay-kumar.github.io/",
    github: "https://github.com/Dev-Akshay-kumar/Landing-Page",
  },
];

export const projects = rawProjects.map((p) => ({
  ...p,
  images: getImages(p.id),
}));
