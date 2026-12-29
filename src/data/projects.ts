export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: "Live" | "Course project" | "In Development" | "Team project";
  featured: boolean;
  tags: string[];
  repo: string;
  live?: string;
  image?: string;
  imageAlt?: string;
  gallery?: { src: string; alt: string; label: string }[];
  role: string;
  problem: string;
  architecture: string;
  features: string[];
  challenges: string[];
  limitations: string[];
};

export const projects: Project[] = [
  {
    slug: "fixmyarea",
    name: "FixMyArea",
    tagline: "A community platform for reporting, mapping and tracking neighbourhood issues.",
    status: "In Development",
    featured: true,
    tags: ["Next.js 16", "React 19", "PostgreSQL", "Supabase", "Leaflet", "JWT"],
    repo: "https://github.com/Daniyal-ali-code/fixmyarea",
    live: "https://fixmyarea-pk.vercel.app/",
    image: "/projects/fixmyarea-01-homepage-dark.png",
    imageAlt: "FixMyArea homepage in dark mode",
    gallery: [
      { src: "/projects/fixmyarea-01-homepage-dark.png", alt: "FixMyArea homepage in dark mode", label: "Homepage · Dark mode" },
      { src: "/projects/fixmyarea-02-homepage-light.png", alt: "FixMyArea homepage in light mode", label: "Homepage · Light mode" },
      { src: "/projects/fixmyarea-03-report-detail-resolved.png", alt: "Resolved community issue report detail", label: "Resolved report detail" },
      { src: "/projects/fixmyarea-04-all-reports-grid.png", alt: "All community reports in a grid", label: "All reports" },
      { src: "/projects/fixmyarea-06-report-an-issue-form.png", alt: "Form for submitting a neighbourhood issue", label: "Report an issue" },
      { src: "/projects/fixmyarea-07-reports-map-view.png", alt: "Map view showing submitted reports", label: "Reports map" },
      { src: "/projects/fixmyarea-08-create-account.png", alt: "Create account screen", label: "Account registration" },
      { src: "/projects/fixmyarea-09-admin-reports-manage.png", alt: "Administrator report management screen", label: "Admin · Report management" },
      { src: "/projects/fixmyarea-10-admin-city-pulse-dark.png", alt: "City Pulse analytics dashboard in dark mode", label: "Admin · City Pulse" },
      { src: "/projects/fixmyarea-11-user-profile.png", alt: "FixMyArea user profile screen", label: "User profile" },
    ],
    role: "Project group leader and developer on an academic team project.",
    problem: "Residents often have no structured way to report local problems, share their location, or see whether anything has been done about them.",
    architecture: "A Next.js App Router application with Route Handlers as its API, PostgreSQL through Supabase, JWT sessions in httpOnly cookies, and Leaflet for the map view.",
    features: [
      "Register, log in and manage a profile with bcrypt-hashed passwords",
      "Report issues with photos, location, category and a five-level severity scale",
      "Browse reports on an interactive map and filter by category and status",
      "Support reports, comment, and follow a status history with in-app notifications",
      "Admin dashboard for reviewing reports, changing status and recording resolutions",
      "Priority scoring from severity, support and age, plus potential duplicate detection by proximity and text similarity",
    ],
    challenges: [
      "Designing a report lifecycle (Reported, Under Review, In Progress, Resolved) with an audit trail of status changes",
      "Combining geographic proximity and text similarity to flag likely duplicates for human review",
    ],
    limitations: [
      "Duplicate detection is decision support; it flags candidates for review rather than deciding automatically.",
      "The repository's audit notes that live database behaviour was not exercised in that review pass.",
    ],
  },
  {
    slug: "gatekeeper",
    name: "Gatekeeper",
    tagline: "An identity and access management app with JWT sessions and role-based access control.",
    status: "Course project",
    featured: true,
    tags: ["MongoDB", "Express", "React", "Node.js", "TypeScript", "Zod", "TanStack Query"],
    repo: "https://github.com/Daniyal-ali-code/Gatekeeper",
    live: "https://gatekeeper-mu-nine.vercel.app/",
    image: "/projects/gatekeeper-10-landing-page-product-preview.png",
    imageAlt: "Gatekeeper landing page with product preview",
    gallery: [
      { src: "/projects/gatekeeper-01-user-registration.png", alt: "Gatekeeper user registration screen", label: "User registration" },
      { src: "/projects/gatekeeper-03-normal-user-dashboard.png", alt: "Standard user dashboard", label: "User dashboard" },
      { src: "/projects/gatekeeper-04-normal-user-profile.png", alt: "Standard user profile screen", label: "User profile" },
      { src: "/projects/gatekeeper-05-admin-dashboard.png", alt: "Administrator dashboard", label: "Admin dashboard" },
      { src: "/projects/gatekeeper-06-admin-user-management.png", alt: "Administrator user management screen", label: "Admin · User management" },
      { src: "/projects/gatekeeper-07-edit-user-dialog.png", alt: "Dialog for editing a user", label: "Edit user" },
      { src: "/projects/gatekeeper-08-delete-user-confirmation.png", alt: "Confirmation dialog for deleting a user", label: "Delete confirmation" },
      { src: "/projects/gatekeeper-10-landing-page-product-preview.png", alt: "Gatekeeper landing page with product preview", label: "Product landing page" },
      { src: "/projects/gatekeeper-11-about-page.png", alt: "Gatekeeper about page", label: "About page" },
    ],
    role: "Developer of this course assignment (Assignment 4: Secure Authentication and Role-Based Access Control).",
    problem: "Applications need to authenticate users and enforce different permissions for administrators, standard users and read-only viewers, with the server as the final authority.",
    architecture: "A MERN application in TypeScript. Express controllers, services and Mongoose models sit behind versioned routes. The React client uses role-based route guards, but the server makes every authorization decision.",
    features: [
      "Registration and login with bcrypt-hashed passwords (12 rounds)",
      "JWT in an httpOnly cookie, so tokens are not readable by browser JavaScript",
      "Three roles (ADMIN, USER, VIEWER) enforced by server middleware",
      "Admin user management with paginated listing and confirmed destructive actions",
      "Profile management derived from the session rather than a client-supplied ID",
      "Activity history, analytics dashboards and input validation shared with Zod",
    ],
    challenges: [
      "Keeping authorization on the server so that calling an endpoint directly is rejected even when the UI hides the page",
    ],
    limitations: [
      "This is an identity-management foundation built for an assignment, not a commercial product.",
    ],
  },
  {
    slug: "process-simulator",
    name: "Process Management Simulator",
    tagline: "An animated operating-systems simulator for the five-state process model and CPU scheduling.",
    status: "Course project",
    featured: true,
    tags: ["C++17", "Qt 6", "Qt Graphics View", "CMake", "GCC"],
    repo: "https://github.com/Daniyal-ali-code/ProcessManagementSimulator",
    image: "/projects/os-simulator-01-startup-fcfs.png",
    imageAlt: "OS Process Management Simulator startup screen using FCFS scheduling",
    gallery: [
      { src: "/projects/os-simulator-01-startup-fcfs.png", alt: "Simulator startup screen with FCFS selected", label: "Startup · FCFS" },
      { src: "/projects/os-simulator-02-demo-paused-round-robin.png", alt: "Paused Round Robin scheduling demonstration", label: "Paused demo · Round Robin" },
      { src: "/projects/os-simulator-03-simulation-complete-state-diagram.png", alt: "Completed simulation with process state diagram", label: "Completed simulation · State diagram" },
      { src: "/projects/os-simulator-04-simulation-complete-gantt-chart.png", alt: "Completed simulation with Gantt chart", label: "Completed simulation · Gantt chart" },
    ],
    role: "Developer of this operating systems university project.",
    problem: "Process states and scheduling algorithms are hard to grasp from static diagrams alone.",
    architecture: "A C++17 desktop application with Qt 6 Widgets and Graphics View, built with CMake. Simulation logic is kept separate from the UI where possible.",
    features: [
      "Five-state process model: New, Ready, Running, Waiting, Terminated",
      "FCFS, Shortest Job First and Round Robin scheduling",
      "Animated process transitions, a Gantt chart and an event log",
      "Side-by-side comparison of scheduling algorithms on the same workload",
      "Presentation mode and a built-in demo",
    ],
    challenges: [
      "Keeping the simulation logic reusable while driving an animated Qt interface",
    ],
    limitations: [
      "Built for teaching and demonstration rather than real workloads.",
    ],
  },
  {
    slug: "gestify",
    name: "Gestify",
    tagline: "A desktop app for real-time hand-gesture recognition, ASL letter classification and offline speech-to-text.",
    status: "Team project",
    featured: true,
    tags: ["Python", "MediaPipe", "TensorFlow Lite", "OpenCV", "CustomTkinter", "Faster-Whisper"],
    repo: "https://github.com/Daniyal-ali-code/gestify",
    image: "/projects/gestify-01-asl-alphabet-recognition.png",
    imageAlt: "Gestify ASL alphabet recognition interface",
    gallery: [
      { src: "/projects/gestify-01-asl-alphabet-recognition.png", alt: "Gestify ASL alphabet recognition interface", label: "ASL alphabet recognition" },
      { src: "/projects/gestify-02-gesture-recognition-attention.png", alt: "Gestify recognizing the attention gesture", label: "Gesture · Attention" },
      { src: "/projects/gestify-03-gesture-recognition-hello.png", alt: "Gestify recognizing the hello gesture", label: "Gesture · Hello" },
      { src: "/projects/gestify-04-custom-gesture-trainer.png", alt: "Gestify custom gesture trainer", label: "Custom gesture trainer" },
      { src: "/projects/gestify-05-english-speech-to-text.png", alt: "Gestify English speech-to-text interface", label: "English speech to text" },
    ],
    role: "Co-developed with Ayesha Zafar.",
    problem: "Hand-gesture interfaces need reliable live tracking, and learners need a way to train custom gestures.",
    architecture: "A Python desktop application. MediaPipe provides hand landmarks, a TFLite keypoint classifier handles the ASL alphabet, custom gestures are trained in-app, and faster-whisper runs English speech-to-text offline.",
    features: [
      "Live webcam hand tracking with four recognition modes",
      "ASL alphabet classification for A–Z using a pretrained keypoint classifier",
      "In-app training for custom static and motion gestures",
      "English-only offline speech-to-text with live captions",
      "Adjustable recognition settings and dark and light themes",
    ],
    challenges: [
      "J and Z are movement-based letters, so a single-frame classifier cannot recognize them reliably.",
    ],
    limitations: [
      "Gestify is not a complete ASL translator. It does not interpret continuous ASL sentences, grammar or facial expressions.",
      "No formal recognition accuracy is claimed; systematic benchmarking is on the project roadmap.",
      "Speech-to-text supports English only.",
    ],
  },
  {
    slug: "noteshare",
    name: "NotesShare",
    tagline: "A planned free-tier PWA for course notes, with AI questions answered from uploaded material.",
    status: "In Development",
    featured: false,
    tags: ["Cloudflare Workers", "D1", "R2", "TypeScript", "Vitest"],
    repo: "https://github.com/Daniyal-ali-code/noteshare",
    role: "Developer of this in-progress project.",
    problem: "Course notes are scattered across chats and drives, and students want to search and ask questions across them.",
    architecture: "A Cloudflare Worker backend with a D1 database and R2 file storage. Uploads use short-lived presigned URLs, and session cookies are HMAC-signed.",
    features: [
      "Login, logout and session handling with signed cookies",
      "Course and note endpoints, with presigned upload and download to R2",
      "Per-student upload limits and file-size checks",
      "Automated tests for the API (8 passing locally)",
    ],
    challenges: [
      "Designing for a $0 budget on free tiers while still enforcing upload caps and file-size limits.",
    ],
    limitations: [
      "Not deployed yet. The frontend is still planned.",
      "Login uses a self-asserted phone number and name with no verification, so it must not protect sensitive data yet.",
    ],
  },
  {
    slug: "food-recipe",
    name: "Food Recipe App",
    tagline: "A multi-page recipe website built with HTML, CSS and vanilla JavaScript.",
    status: "Team project",
    featured: false,
    tags: ["HTML5", "CSS3", "JavaScript", "localStorage"],
    repo: "https://github.com/Daniyal-ali-code/FOOD-RECIPE-APP",
    role: "Built with teammates Rafay and Muiz in my first semester.",
    problem: "A first-semester front-end project to practise responsive layout, navigation and client-side state.",
    architecture: "Static HTML pages with a shared CSS design system using variables and a dark theme, and vanilla JavaScript for form handling and localStorage.",
    features: [
      "Nine recipe pages with ingredients, steps and tools",
      "Category browsing, a custom recipe form and client-side validation",
      "Dark and light themes with saved preference",
      "Responsive layout with a mobile navigation menu",
    ],
    challenges: [],
    limitations: ["Data is stored in the browser only, with no backend."],
  },
];
