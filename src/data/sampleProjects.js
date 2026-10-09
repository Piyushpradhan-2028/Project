// Sample/seed data. This is only used the very first time the app runs
// (when no data exists yet in storage). Replace or delete entries freely —
// see the "Adding your own projects" section in README.md.

const sampleProjects = [
  {
    id: "ai-interview-coach",
    title: "AI Interview Coach",
    tagline: "Practice interviews, sharpen your English, land the offer.",
    description:
      "An AI-powered platform that helps students practice technical and HR interviews in a low-pressure environment, then get instant feedback on clarity, structure, and fluency.",
    problem:
      "Most students freeze in real interviews because their first real practice happens during the actual interview. There was no safe, always-available space to rehearse.",
    solution:
      "Built a conversational practice interface where an AI interviewer asks role-specific questions, listens to responses, and returns structured feedback on communication and content — available any time, with no scheduling needed.",
    features: [
      "Role-specific question banks (SDE, Data, HR)",
      "Real-time speech-to-text transcription",
      "AI feedback on clarity, filler words & structure",
      "Progress tracking across sessions",
    ],
    technologies: ["React.js", "JavaScript", "CSS" , "AI API"],
    githubUrl: "https://github.com/Piyushpradhan-2028/interview-coach",
    liveUrl: "https://interview-cracker-1.netlify.app/",
    category: "AI",
    status: "Completed",
    featured: true,
    image: "https://i.pinimg.com/originals/0f/4f/87/0f4f872e00c0b8e9e7917b62878283ff.jpg",
    order: 1,
  },
  {
    id: "WIKITALE",
    title: "WIKITALE",
    tagline: "Turn any Wikipedia article into a story you actually want to read.",
    description:
      "Wiki Story is a web app that turns Wikipedia knowledge into an easy-to-read story format. Instead of long, dense articles, users get a simple, engaging way to learn about a topic.",
    problem:
      "Wikipedia articles are long and text-heavy, so many readers find it hard to stay engaged or quickly understand a topic.",
    solution:
      "A responsive web app that fetches Wikipedia content and presents it as a short, story-style experience that is quick and enjoyable to read.",
    features: [
      "Convert long wikipedia story to short",
      "Converting intresting animation ",
      "AI feedback on clarity, filler words & structure",
      "pregress will improve",
    ],
    technologies: ["HTML", "JavaScript", "CSS" , "the Wikipedia API" , "responsive web design" , "Netlify for hosting" , "AI API"],
    githubUrl: "https://github.com/Piyushpradhan-2028/Wikipedia-to-story",
    liveUrl: "https://wikipedia-story.netlify.app/",
    category: "Web",
    status: "Completed",
    featured: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_2d1e36ZHXPoOF_3RyA-U_VKqARz4nXCJa13MzVGU4g&s=10",
    order: 1,
  },
  {
    id: "HOLOGRAM",
    title: "HOLOGRAM",
    tagline: "Shows the all parts of the thing",
    description:
      "Hologram 3D is a web app that shows 80 detailed 3D models (cars, bikes, war vehicles and guns) as glowing dotted holograms. You control them with hand gestures through your webcam, or with a mouse, to rotate, zoom, move and “explode” a model into its internal parts.",
    problem:
      "Exploring the internal parts of complex objects like vehicles usually needs expensive hardware, physical models or keyboard-and-mouse software that feels unnatural",
    solution:
      "A browser-based holographic viewer that renders each model as a GPU-drawn dot cloud and uses real-time hand tracking for touch-free control, with no special hardware beyond a webcam.",
    features: [
      "Know deelpy about any thing",
      "Real-world vechile and many more",
      "AI on clarity, filler parts & structure",
      "Nmaed all the component parts",
    ],
    technologies: ["React","vite","Three.js","JavaScript", "CSS" , "HTML5 Canvas" , "MediaPipe Hand Landmarker"],
    githubUrl: "https://github.com/Piyushpradhan-2028/interview-coach",
    liveUrl: "https://holo-gram.netlify.app/",
    category: "Web",
    status: "Completed",
    featured: true,
    image: "https://www.shutterstock.com/shutterstock/videos/3751238303/thumb/4.jpg?ip=x480",
    order: 1,
  },
  {
    id: "campus-connect",
    title: "Campus Connect",
    tagline: "A social hub for club events and student communities.",
    description:
      "A campus-wide event and community platform where students discover clubs, RSVP to events, and chat with organizers — replacing scattered WhatsApp groups and paper flyers.",
    problem:
      "Event discovery on campus was fragmented across a dozen WhatsApp groups and posters, so turnout was unpredictable and students missed things they cared about.",
    solution:
      "Centralized every club's events into one searchable feed with reminders, RSVPs, and a lightweight admin panel for organizers to post updates.",
    features: [
      "Event feed with filters by club & category",
      "One-tap RSVP with calendar sync",
      "Organizer dashboard for posting events",
      "Push notifications for reminders",
    ],
    technologies: ["React.js", "Node.js", "MongoDB", "Express"],
    githubUrl: "https://github.com/",
    liveUrl: "https://example.com/",
    category: "Web",
    status: "In Progress",
    featured: true,
    image: "https://easy-peasy.ai/cdn-cgi/image/quality=80,format=auto,width=700/https://media.easy-peasy.ai/27feb2bb-aeb4-4a83-9fb6-8f3f2a15885e/2c1a55a2-9aad-4c6d-9318-6de65c898e36.png",
    order: 2,
  },
  {
    id: "SIGNAL DESK",
    title: "SIGNAL DESK",
    tagline: "A simple decision-support terminal that turns financial data into clear and understandable signals.",
    description:
      "Signal Desk is a web-based tool for analyzing stocks and IPOs using factors such as valuation, growth, momentum, volatility, and subscription demand.It combines these factors into a 0–100 score with a simple verdict to make analysis easier.",
    problem:
      "Investors often need to check many financial factors before evaluating a stock or IPO, making the process time-consuming and confusing.There is a need for a simple tool that organizes these factors and provides a structured view instead of relying only on guesswork.",
    solution:
      "Signal Desk combines important stock and IPO indicators using a fixed weighted scoring system and converts them into an easy-to-understand result.It helps users perform a quick first-pass analysis while reminding them that the result is not financial advice or a guarantee of future performance",
    features: [
      "Analyzes important factors like valuation, growth, momentum, volatility, and IPO subscription data to generate a 0–100 score.",
      "Presents the analysis through clear scores, verdicts, and factor breakdowns so users can understand the results quickly.",

    ],
    technologies: ["Python", "React.js", "HTMML", "CSS"],
    githubUrl: "https://github.com/Piyushpradhan-2028/Stock-and-Ipo-analysis-terminal",
    liveUrl: "https://stock-and-ipo-analysis.netlify.app/",
    category: "ML",
    status: "Completed",
    featured: false,
    image: "https://th.bing.com/th/id/OIP.Kfa1lJHzX5j_hgFfrNNHlgAAAA?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    order: 3,
  },
  {
    id: "India 3D Map Explorer",
    title: "India 3D Map Explorer",
    tagline: "",
    description:
      "An interactive, Google-Earth-style 3D map of India, built with React, Vite, and MapLibre GL JS, using only free, open, keyless geographic data and services — no API keys, no signup, no billing account required to run it.",
    problem:
      "",
    solution:
      "No, and this project deliberately does not use one. Every feature — search, directions, measurement, state exploration, layer toggles — is either (a) computed client-side or (b) fetched fresh from a public API on demand. There is no user account system, no saved trips, and no server-generated content that would need persistent storage. Adding MongoDB (and the Node/Express backend it would require) would add deployment",
    features: [
      "Travel through out the world",
      "Explore new places",
      "Proper root for travel",
      "3D navigation",
    ],
    technologies: ["Python", "Javascript", "CSS", "HTML" , "React.js"],
    githubUrl: "https://github.com/Piyushpradhan-2028/location",
    liveUrl: "https://explorethemap.netlify.app/",
    category: "Web",
    status: "Completed",
    featured: false,
    image: "https://tse1.mm.bing.net/th/id/OIP.tg-m9ox8_Vn_FhFDRebIJQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    order: 4,
  },
];

export default sampleProjects;
