export interface Project {
    id: number;
    title: string;
    description: string;
    tech: string[];
    github: string;
    live: string;
}

const data: Project[] = [
    {
        id: 1,
        title: "Trading Tool Website",
        description: "E-commerce platform for admin and user interaction across multiple programming languages. Led as fullstack team leader, responsible for architecture, API design, and deployment pipeline.",
        tech: ["NextJS", "NestJS", "PostgreSQL", "Docker", "AWS"],
        github: "https://github.com/sonminhnguyen",
        live: "#",
    },
    {
        id: 2,
        title: "LeetCode Clone",
        description: "Coding practice platform supporting multiple languages via Piston API. Built database schemas, REST APIs with full Swagger documentation, unit tests, and interactive UI components.",
        tech: ["NextJS", "NodeJS", "PostgreSQL", "Docker", "Piston API"],
        github: "https://github.com/sonminhnguyen",
        live: "#",
    },
    {
        id: 3,
        title: "KSTU University Chatbot",
        description: "Admin dashboard and chatbot (KSTU-Bot) for Vkontakte managing student-teacher communication, exam reminders, and document requests. Diploma project — scored 5/5, deployed on AWS.",
        tech: ["ReactJS", "NodeJS", "PostgreSQL", "AWS", "Docker", "VK API"],
        github: "https://github.com/sonminhnguyen",
        live: "https://nminhson-diplom.up.railway.app/",
    },
    {
        id: 4,
        title: "Stock Analysis App",
        description: "Web application for finding and analyzing stock market data with interactive visualizations, trend detection, and portfolio tracking.",
        tech: ["Python", "Pandas", "Matplotlib", "NodeJS"],
        github: "https://github.com/sonminhnguyen",
        live: "https://nminhson.up.railway.app/apps/stockApp",
    },
];

export default data;
