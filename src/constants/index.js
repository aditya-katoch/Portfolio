const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio", // was "Finder"
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "References", // was "Safari"
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery", // was "Photos"
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive", // was "Trash"
    icon: "trash.png",
    canOpen: false,
  },
];

const blogPosts = [
  {
    id: 1,
    title:
      "TypeScript",
    image: "/images/blog1.png",
    link: "https://www.typescriptlang.org/docs/",
  },
  {
    id: 2,
    title: "React.js",
    image: "/images/React.png",
    link: "https://react.dev/learn",
  },
  {
    id: 3,
    title: "GSAP",
    image: "/images/blog3.png",
    link: "https://gsap.com/docs/v3/",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["React.js", "Javascript"],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS", "Sass", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express",],
  },
  {
    category: "Database",
    items: ["MongoDB"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "Vite"],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/aditya-katoch",
  },
  {
    id: 2,
    text: "Gmail",
    icon: "/icons/gmail.svg",
    bg: "#4bcb63",
    link: "https://mail.google.com/mail/?view=cm&fs=1&to=akatoch366@gmail.com",
  },
  {
    id: 3,
    text: "Twitter/X",
    icon: "/icons/twitter.svg",
    bg: "#ff866b",
    link: "https://x.com/Aditya_katoch1",
  },
  {
    id: 4,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/aditya-katoch-23b94526b/",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/Aditya1.png",
  },
  {
    id: 2,
    img: "/images/Aditya2.png",
  },
  {
    id: 3,
    img: "/images/Aditya3.png",
  },
  {
    id: 4,
    img: "/images/Aditya4.png",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: "AI Chatbot Application",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-5 left-5", // icon position inside Finder
      windowPosition: "top-[5vh] left-5", // optional: Finder window position
      children: [
        {
          id: 1,
          name: "Chatbot.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Developed a full-stack AI Chatbot web application using the MERN stack, inspired by ChatGPT and Google Gemini.",
            "Built a robust Express.js backend with CORS, dotenv, and Mongoose for secure database connectivity and configuration management.",
            "Utilized Google Gemini AI model through the OpenAI React package to generate intelligent text-based responses.",
            "Integrated ImageKit API for AI-driven image generation based on user prompts.",
            "Designed a credit-based system allowing users to generate text and images using available credits, with an option to purchase more via an integrated payment system.",
            "Implemented a responsive and interactive React frontend ensuring seamless user experience and realtime AI interactions.",
          ],
        },
        {
          id: 2,
          name: "chatbot.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://quick-gpt-frontend-topaz.vercel.app/",
          position: "top-10 right-20",
        }
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "Tour & Travel site",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-40 right-80",
      windowPosition: "top-[28vh] left-35 ",
      children: [
        {
          id: 1,
          name: "tour&travel.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          description: [
            "Developed and deployed a responsive multi-page website for a tour and travel company using HTML , JavaScript, and Tailwind CSS.",
            "Designed clean UI layouts and ensured cross-device responsiveness for a seamless user experience.",
            "Integrated interactive features to improve user engagement and site functionality.",
            "Collaborated with the design team to align the site’s visuals with the brand identity.",
            "Collaborated in continuous client-side iterations and deployment through Vercel, ensuring seamless updates and bug-free releases.",
          ],
        },
        {
          id: 2,
          name: "tour&travel.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://www.infinitetrails.in/",
          position: "top-20 left-20",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "Movie Explorer",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-80",
      windowPosition: "top-[12vh] right-15",
      children: [
        {
          id: 1,
          name: "MovieExplorer.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            `Movie Explorer built with React and Tailwind CSS, powered by the TMDB API. Discover trending, popular, and top-rated movies with a modern interface.`
          ],
        },
        {
          id: 2,
          name: "movies.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://movie-explorer-7ken.vercel.app/",
          position: "top-10 right-20",
        },
      ],
    },

    // ▶ Project 4
    {
      id: 8,
      name: "Real-Time-Multiplayer-Chess-Game",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-60 left-80",
      windowPosition: "top-[55vh] left-5",
      children: [
        {
          id: 1,
          name: "Chess.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            `
This is a real-time Chess Game Web App built with Node.js, Express, and WebSockets to enable multiplayer gameplay. The backend uses Express.js and Socket.io for seamless real-time communication, while the frontend is built with JavaScript, HTML, and CSS. The game logic is implemented in JavaScript, allowing players to make moves dynamically.`
          ],
        },
        {
          id: 2,
          name: "chess.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/aditya-katoch/Real-Time-Multiplayer-Chess-Game",
          position: "top-10 right-20",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 9,
      name: "CanvasMotion",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-75 left-8",
      windowPosition: "top-[40vh] right-28",
      children: [
        {
          id: 1,
          name: "CanvasMotion.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            `About
A React project demonstrating smooth scroll-driven animations using GSAP and ScrollTrigger. It preloads image sequences and renders them on a canvas to create a cinematic frame-by-frame animation effect tied to scroll progress. Built with React, Tailwind CSS, and GSAP.`
          ],
        },
        {
          id: 2,
          name: "CanvasMotion.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://react-gsap-scroll-animation.vercel.app/",
          position: "top-10 right-20",
        },
      ],
    },

  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-20 left-5",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/Aditya1.jpg",
      description: [
        "Hey! I’m Aditya 👋, a web developer who enjoys building sleek, interactive websites that actually work well.",
        `Enthusiastic and detail-oriented developer with a strong foundation in React.js, JavaScript, HTML, CSS,
Tailwind CSS, along with working knowledge of Node.js, Express.js, and MongoDB for building and
integrating backend services. Skilled in creating responsive, user-friendly web interfaces, developing
RESTful APIs, and collaborating with cross-functional teams. Passionate about modern UI/UX design trends,
performance optimization, and scalable web application development. Currently pursuing B.Tech in
Information Technology, graduating in 2026, and eager to contribute to impactful projects while
continuously expanding technical skills across the web development ecosystem.`
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };