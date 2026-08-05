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
    technologies: ["React.js", "JavaScript", "CSS", "Node.js", "AI API"],
    githubUrl: "https://github.com/",
    liveUrl: "https://example.com/",
    category: "AI",
    status: "Completed",
    featured: true,
    image: "",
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
    image: "",
    order: 2,
  },
  {
    id: "smart-irrigation",
    title: "Smart Irrigation Monitor",
    tagline: "IoT soil sensors that decide when a farm actually needs water.",
    description:
      "A low-cost IoT sensor network that reads soil moisture, temperature, and humidity to recommend precise irrigation timing, cutting water waste on small farms.",
    problem:
      "Small farms often over- or under-water crops because irrigation is done on a fixed schedule instead of actual soil conditions.",
    solution:
      "Deployed ESP32-based soil sensors that stream readings to a dashboard, which computes an irrigation recommendation and can trigger a relay-controlled pump.",
    features: [
      "Live soil moisture & temperature dashboard",
      "Threshold-based auto irrigation trigger",
      "Historical trend charts",
      "SMS alerts for extreme readings",
    ],
    technologies: ["Python", "ESP32", "MQTT", "React.js"],
    githubUrl: "https://github.com/",
    liveUrl: "",
    category: "IoT",
    status: "Completed",
    featured: false,
    image: "",
    order: 3,
  },
  {
    id: "handwriting-digit-classifier",
    title: "Handwritten Digit Classifier",
    tagline: "A CNN that reads your handwriting, live, in the browser.",
    description:
      "A convolutional neural network trained on MNIST, deployed to the browser so anyone can draw a digit and get an instant prediction with confidence scores.",
    problem:
      "Wanted a hands-on project to actually understand CNNs end-to-end instead of just reading about them — training, exporting, and deploying to a real interface.",
    solution:
      "Trained a small CNN in PyTorch, exported it to ONNX, and ran inference client-side so predictions are instant with no server round trip.",
    features: [
      "Draw-to-predict canvas",
      "Live confidence bar chart",
      "Client-side inference (ONNX Runtime Web)",
      "97.8% test accuracy",
    ],
    technologies: ["Python", "PyTorch", "ONNX", "React.js"],
    githubUrl: "https://github.com/",
    liveUrl: "https://example.com/",
    category: "ML",
    status: "Completed",
    featured: false,
    image: "",
    order: 4,
  },
];

export default sampleProjects;
