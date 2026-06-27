// ─────────────────────────────────────────────────────────
// PERSONAL INFO — edit this block with your own details
// ─────────────────────────────────────────────────────────
export const PROFILE = {
  name: "Sachin",
  title: "BCA (Artificial Intelligence & Machine Learning) Student",
  university: "Galgotias University",
  graduation: "2027",
  location: "New Delhi, India",
  email: "Sachin25.code@gmail.com",
  github: "https://github.com/Sachinnp25",
  linkedin: "https://www.linkedin.com/in/sachin-pal-1378a4290/",
  resumeUrl: "/SachinResume.pdf",
  objective:
    "I am passionate about Artificial Intelligence, Machine Learning, Software Development, and Data Science. I enjoy building intelligent applications, modern web experiences, and solving real-world problems through technology. I am currently looking for Software Engineering, AI, Machine Learning, and Data Science internship opportunities.",
};
export const TYPEWRITER_PHRASES = [
  "intelligent applications.",
  "machine learning models.",
  "modern web experiences.",
  "real-world solutions.",
];

// ─────────────────────────────────────────────────────────
// SKILLS — grouped by category, level is 0-100 for the bar fill
// ─────────────────────────────────────────────────────────
export const SKILLS = {
  languages: [
    { name: "Python", level: 88 },
    { name: "Java", level: 70 },
    { name: "C", level: 60 },
    { name: "C++", level: 58 },
    { name: "SQL", level: 72 },
  ],
  web: [
    { name: "React", level: 78 },
    { name: "HTML / CSS", level: 82 },
    { name: "JavaScript", level: 75 },
    { name: "Firebase", level: 74 },
    { name: "Node.js (basics)", level: 50 },
  ],
  aiml: [
    { name: "Machine Learning", level: 80 },
    { name: "Scikit-learn", level: 76 },
    { name: "Pandas / NumPy", level: 78 },
    { name: "Matplotlib", level: 68 },
    { name: "MySQL / SQLite", level: 70 },
  ],
};

// ─────────────────────────────────────────────────────────
// PROJECTS — add image, github, demo links as you build them
// ─────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: "echoweb",
    title: "EchoWeb",
    description:
      "A real-time chat application built with React and Firebase — live messaging, authentication, and a fully responsive layout.",
    tags: ["React", "Firebase", "Auth"],
    github: "https://github.com/Sachinnp25", // TODO
    demo: "", // TODO: add live demo URL if deployed
    caseStudy:
      "EchoWeb is a real-time chat application built to explore Firebase's realtime database alongside React's component model. It supports user authentication, live message syncing across clients, and a responsive layout that adapts from mobile to desktop. The goal was to understand how state, sockets, and UI stay in sync under real usage.",
  },
  {
    id: "crop-yield",
    title: "Crop Yield Prediction",
    description:
      "A machine learning model using Scikit-learn and Pandas to predict agricultural crop yield from historical and environmental data.",
    tags: ["Python", "Scikit-learn", "Pandas"],
    github: "https://github.com/Sachinnp25/crop-yield-prediction", // TODO
    demo: "",
    caseStudy:
      "A supervised learning project that predicts agricultural crop yield based on historical and environmental features. Built with Pandas for data wrangling, Scikit-learn for model training and evaluation, and Matplotlib to visualize feature importance and prediction accuracy. The focus was on the full pipeline — cleaning, feature engineering, training, and interpreting results.",
  },
  {
    id: "colorgrid",
    title: "ColorGrid",
    description:
      "An Android application built with Java in Android Studio — a grid-based color puzzle game with clean, native UI.",
    tags: ["Java", "Android Studio"],
    github: "https://github.com/Sachinnp25", // TODO
    demo: "",
    caseStudy:
      "ColorGrid is a native Android puzzle game built in Java using Android Studio. It explores grid-based logic, touch interaction, and clean native UI design without external frameworks — a hands-on way to learn the Android SDK and activity lifecycle.",
  },
];

// ─────────────────────────────────────────────────────────
// EDUCATION TIMELINE
// ─────────────────────────────────────────────────────────
export const TIMELINE = [
  {
    year: "2024",
    title: "Started BCA — AI & ML",
    desc: "Began my Bachelor's in Computer Applications, specializing in Artificial Intelligence and Machine Learning at Galgotias University.",
  },
  {
    year: "2025",
    title: "Android development",
    desc: "Picked up Java and Android Studio, building native mobile applications and exploring mobile UI/UX patterns.",
  },
  {
    year: "2026",
    title: "Machine learning projects",
    desc: "Applied Scikit-learn, Pandas, and NumPy to real datasets — building predictive models end to end.",
  },
  {
    year: "2027",
    title: "Graduation",
    desc: "Completing my degree and looking for a full-time or internship role in software, AI, or data science.",
  },
];

// ─────────────────────────────────────────────────────────
// ACHIEVEMENTS / STATS — counters, shown with animated count-up
// ─────────────────────────────────────────────────────────
export const ACHIEVEMENTS = [
  { count: 6, label: "ML coursework modules completed", icon: "brain" },
  { count: 1, label: "Android app shipped", icon: "device" },
  { count: 3, label: "Personal projects built end-to-end", icon: "layers" },
  { count: 100, label: "% committed to learning, always", suffix: "%", icon: "star" },
];

export const ABOUT_STATS = [
  { count: 3, label: "Projects shipped" },
  { count: 2027, label: "Graduation year" },
  { count: 12, label: "Tools & languages" },
];
