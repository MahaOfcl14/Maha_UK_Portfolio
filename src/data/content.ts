/**
 * All the words, numbers and links on the site live in this file.
 * Edit here; no need to touch any component.
 */

export const site = {
  name: "Mahalakshmi Manohar",
  title: "Graduate Software Engineer",
  fullTitle: "Graduate Software Engineer | Full-Stack Developer",
  location: "London, United Kingdom",
  email: "itzmemaha1417@gmail.com",
  github: "https://github.com/MahaOfcl14",
  githubUser: "MahaOfcl14",
  linkedin: "https://www.linkedin.com/in/mahalakshmi-manohar-12080b242/",
  leetcode: "https://leetcode.com/u/mahalakshmi1417/",
  hackerrank: "https://www.hackerrank.com/profile/Mahalakshmi82100",
  oldPortfolio: "https://mahalakshmimanohar.netlify.app/",
  availability: "Open to Graduate & Junior Software Engineering Opportunities",
  description:
    "Mahalakshmi Manohar is a London-based graduate software engineer and full-stack developer working with React, Next.js, Node.js and MongoDB.",
  // Set to false to hide the visa note in the contact section.
  showVisaNote: true,
  visaNote:
    "I am currently in the UK on a Student visa and am happy to discuss my future work authorisation timeline with recruiters.",
};

export const hero = {
  heading: "Building Digital Experiences Through Code.",
  support: "I turn ideas into scalable, functional and user-focused software.",
};

export const about = {
  heading: "I build full-stack products and measure what they do.",
  body: [
    "I studied Information Technology at A.V.C. College of Engineering and now live in London, where my MSc in Digital Marketing and Advertising is with the University of Hull.",
    "My core work is React, Next.js, Node.js, Express and MongoDB. Running client campaigns alongside it taught me to ask a second question after “does it work?”: “is anyone better off for it?”",
  ],
};

export const metrics = [
  { value: 4, suffix: "", label: "Full-stack projects" },
  { value: 3, suffix: "", label: "Projects with live demos" },
  { value: 3, suffix: "", label: "Engineering and STEM internships" },
  { value: 450, suffix: "+", label: "Coding problems solved" },
  { value: 5, suffix: "", label: "Client growth campaigns" },
  { value: 8.03, suffix: "", decimals: 2, label: "B.Tech CGPA" },
];

export type Project = {
  id: "codesync" | "ecommerce" | "jobs" | "crypto";
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  contribution: string;
  stack: string[];
  github?: string; // remove or leave undefined to show "Code available on request"
  demo?: string;
};

export const projects: Project[] = [
  {
    id: "codesync",
    title: "CodeSync",
    category: "Next.js, real-time collaboration",
    description:
      "A remote interview platform that brings video calls, screen sharing, a code editor and interview scheduling into one app.",
    problem: "Teams jump between different tools to talk, share screens and collaborate.",
    solution: "One application for the whole session, with separate interviewer and candidate roles.",
    features: ["Video calling", "Screen sharing", "Monaco code editor", "Interview scheduling", "Clerk authentication", "Role-based access"],
    contribution: "Designed and developed the entire stack.",
    stack: ["Next.js", "React", "TypeScript", "Convex", "Stream Video", "Clerk", "Tailwind CSS", "Vercel"],
    github: "https://github.com/MahaOfcl14/codesync",
    demo: "https://codesync-umber.vercel.app/",
  },
  {
    id: "ecommerce",
    title: "MERN E-commerce Store",
    category: "MERN, e-commerce, payments",
    description: "A full-stack store with shopping, payments and order management.",
    problem: "A store needs a smooth path for shoppers and a separate, protected workspace for the people running it.",
    solution: "A React storefront and a React admin app on one Express and MongoDB API.",
    features: ["User authentication", "Stripe payments", "Order tracking", "Admin dashboard", "Cloudinary image uploads"],
    contribution: "Built the application end to end.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Stripe", "Cloudinary", "Tailwind CSS"],
    github: "https://github.com/MahaOfcl14/Forever-Ecommerce",
  },
  {
    id: "jobs",
    title: "Job Portal",
    category: "MERN, search and filtering",
    description: "A responsive job portal that helps job seekers discover relevant opportunities.",
    problem: "Relevant roles are hard to find in a long, undifferentiated list of openings.",
    solution: "API-backed job listings that can be narrowed with search and filters, on any screen size.",
    features: ["Job listings", "Search", "Filtering", "Responsive layouts", "API integration"],
    contribution: "Developed the frontend, API integration and filtering functionality.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Vercel"],
    // The repository wasn't publicly reachable when this site was built.
    // Once it's public, add: github: "https://github.com/MahaOfcl14/job-portal",
    demo: "https://job-portal-client-chi-six.vercel.app/",
  },
  {
    id: "crypto",
    title: "CryptoPlace",
    category: "React, live API integration",
    description: "A cryptocurrency tracker with live market information and interactive charts.",
    problem: "Raw market API responses are dense and hard to scan or compare.",
    solution: "A searchable market view over CoinGecko data, with a chart page for each coin.",
    features: ["100 coins searchable", "CoinGecko API", "Interactive charts", "Search filtering", "Market information"],
    contribution: "Built the user interface and API integration.",
    stack: ["React", "CoinGecko API", "Google Charts", "React Router", "Vite", "Vercel"],
    github: "https://github.com/MahaOfcl14/Cryptoplace",
    demo: "https://cryptoplace-virid.vercel.app/",
  },
];

export const webWork = [
  {
    title: "Desi QnA",
    points: ["Responsive website section", "Google reCAPTCHA integration", "Authentication system"],
    stack: "HTML, CSS, JavaScript, Bootstrap, PHP, MySQL",
    href: "https://materiallibrary.org/",
  },
  {
    title: "Vayuratha Drone Store",
    points: ["Drone e-commerce platform", "Collaborated with the design team", "JWT authentication"],
    stack: "React, Tailwind CSS, Node.js",
    href: "https://vayuratha.com/",
  },
  {
    title: "Client Conversion Websites",
    points: ["Shopify and WordPress websites", "Construction, real estate, beauty, e-commerce and EdTech clients", "GA4, Google Tag Manager and Meta Pixel integrations"],
    stack: "Shopify, WordPress, GA4, GTM, Meta Pixel",
    href: "https://mahalakshmimanohar.netlify.app/",
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript ES6+", "Python", "C++", "SQL", "HTML5", "CSS3"] },
  { group: "Frontend", items: ["TypeScript", "React.js", "Next.js", "Redux", "Context API", "Tailwind CSS", "Material UI", "Shadcn UI", "Bootstrap"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT", "Clerk"] },
  { group: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL", "DBMS fundamentals"] },
  { group: "Payments and integrations", items: ["Stripe", "Cloudinary", "Postman"] },
  { group: "Tools", items: ["Git", "GitHub", "Vercel", "Netlify", "Chrome DevTools", "VS Code"] },
  { group: "Analytics", items: ["GA4", "Google Tag Manager", "Meta Pixel", "Looker Studio"] },
];

export type Role = { period: string; title: string; place: string; detail: string };

/**
 * ADD YOUR INTERNSHIPS HERE, copied from your CV. Example:
 * { period: "Jun 2024 – Aug 2024", title: "Job title", place: "Employer", detail: "What you did, in one or two sentences." },
 * While this list is empty the site shows a short neutral summary instead.
 */
export const internships: Role[] = [];

export const freelance = {
  title: "Freelance website development",
  detail:
    "Shopify and WordPress websites for clients in construction, real estate, beauty, e-commerce and EdTech, including GA4, Google Tag Manager and Meta Pixel integrations.",
};

export const education = [
  { period: "2026–2027", title: "MSc Digital Marketing and Advertising", place: "University of Hull, London", detail: "" },
  { period: "2021–2025", title: "B.Tech Information Technology", place: "A.V.C. College of Engineering", detail: "CGPA 8.03" },
];

export const achievements = [
  { value: "450+", label: "Coding problems solved" },
  { value: "5-star", label: "HackerRank coder" },
  { value: "Top 2%", label: "Specialist and Achiever badges" },
];

export const certifications = [
  { name: "Full Stack Web Development with MERN Stack and GenAI", issuer: "Udemy" },
  { name: "SQL", issuer: "HackerRank" },
  { name: "Python", issuer: "HackerRank" },
  { name: "Git and GitHub", issuer: "Spoken Tutorial, IIT Bombay, May 2025" },
];

export const growth = {
  heading: "Beyond Code: Building for Real-World Impact",
  intro:
    "Alongside engineering, I run freelance digital marketing campaigns. It has trained me to start from the business problem, watch how people actually behave, and check the data before calling something done. These are marketing results, kept separate from my software work.",
  campaigns: [
    { client: "Commercial interiors and construction", headline: "138", unit: "high-intent enquiries", more: ["$115K+ opportunities", "Long-term client partnership"] },
    { client: "Real estate", headline: "26", unit: "property calls", more: ["$0.44 per call", "Reported 20x ROI"] },
    { client: "Beauty", headline: "311", unit: "high-intent conversations", more: ["$0.29 per conversation"] },
    { client: "Wood-pressed oil", headline: "52", unit: "leads in under 12 days", more: ["$0.60 per lead"] },
    { client: "EdTech", headline: "38", unit: "qualified leads", more: ["$0.24 per lead"] },
  ],
  tools: ["Meta Ads", "TikTok Ads", "GA4", "Google Tag Manager", "Meta Pixel", "Shopify", "WordPress"],
  note: "Figures are as reported from client campaigns.",
};

export const contact = {
  heading: "Let's Build Something Meaningful.",
  support: "I'm interested in building impactful software, solving engineering problems and collaborating with ambitious teams.",
};

export const nav = [
  ["home", "Home"], ["about", "About"], ["projects", "Projects"], ["experience", "Experience"],
  ["skills", "Skills"], ["achievements", "Achievements"], ["contact", "Contact"],
] as const;
