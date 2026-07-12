// Skills data — edit levels/icons here to update the Skills section.
// `icon` must match a key in the techIcons map inside
// components/Skills/Skills.jsx (e.g. react, node, mongodb). `level` is 0–100.

export const skillGroups = [
  {
    category: "Frontend",
    icon: "Code2",
    items: [
      { name: "React.js", icon: "react", level: 90 },
      { name: "JavaScript (ES6+)", icon: "javascript", level: 85 },
      { name: "HTML5", icon: "html5", level: 95 },
      { name: "CSS3", icon: "css3", level: 90 },
      { name: "Tailwind CSS", icon: "tailwind", level: 88 },
      { name: "Vite", icon: "vite", level: 80 },
    ],
  },
  {
    category: "Backend",
    icon: "Server",
    items: [
      { name: "Node.js", icon: "node", level: 82 },
      { name: "Express.js", icon: "express", level: 80 },
      { name: "MongoDB", icon: "mongodb", level: 78 },
      { name: "REST APIs", icon: "rest", level: 85 },
      { name: "JWT Authentication", icon: "jwt", level: 75 },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "Wrench",
    items: [
      { name: "Git & GitHub", icon: "github", level: 90 },
      { name: "VS Code", icon: "vscode", level: 92 },
      { name: "npm", icon: "npm", level: 85 },
      { name: "Postman", icon: "postman", level: 80 },
      { name: "Vercel", icon: "vercel", level: 78 },
      { name: "Render", icon: "render", level: 75 },
    ],
  },
];
