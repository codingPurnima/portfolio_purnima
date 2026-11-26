import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "ai-artisan",
    title: "AI Artisan Digital Business Manager & Discovery Platform",
    tagline: "AI‑driven platform enabling traditional artisans to digitize catalogs, manage products, and reach customers.",
    category: "Full-Stack Web & Mobile",
    status: "Active",
    stack: {
      frontend: ["Flutter", "Flutter Web"],
      backend: ["FastAPI (Python)"],
      database: ["Supabase (PostgreSQL)"],
      authOrTools: ["Gemini API", "Cloudinary AI image enhancement", "Supabase Auth"],
    },
    overview:
      "A comprehensive digital solution that empowers artisans to create AI‑generated product descriptions, enhance images, and manage inventory via voice assistants, while offering a marketplace for customers to discover artisan products.",
    implementedFeatures: [
      "AI‑generated product descriptions and catalog content",
      "AI‑powered image enhancement using Cloudinary",
      "Voice‑based assistant for product workflow management",
      "Full product lifecycle: creation, editing, publishing, drafting, archiving",
      "Customer‑facing marketplace for browsing artisan offerings",
      "Artisan dashboard for product management and customer discovery",
    ],
    technicalHighlights: [
      "Integrated Gemini API for natural‑language generation of product copy",
      "Supabase backend provides PostgreSQL storage, authentication, and file hosting",
      "Unified Flutter codebase targets mobile and web platforms",
      "FastAPI provides performant REST endpoints for marketplace operations",
    ],
    // No screenshots available yet
    // packageOrRepo: {
    //   // Repositories are private; links omitted
    // },
  },
  {
    id: "docappoint",
    title: "DocAppoint",
    tagline: "Doctor appointment scheduling engine with slot conflict validation and multi-backend iterations.",
    category: "Mobile & Backend",
    status: "Active",
    stack: {
      frontend: ["Flutter"],
      backend: ["FastAPI (Python)", "Spring Boot (Java Migration)"],
      database: ["PostgreSQL", "MySQL"],
      authOrTools: ["Role-Based Access Control", "Collision Management"],
    },
    overview:
      "A clinical appointment scheduling application built to coordinate patient bookings with physician availability, featuring strict slot collision prevention.",
    implementedFeatures: [
      "Role-based user experiences with dedicated workflows for doctors and patients",
      "Real-time slot availability lookup and appointment scheduling",
      "Strict booking conflict validation preventing double-booking of doctors or time overlaps",
      "Self-service appointment cancellation and dynamic status tracking (Booked, Cancelled, Completed)",
      "Sequential token generation for managing clinic consultation order",
      "Complete backend migration and rework from Python (FastAPI) to Java (Spring Boot)",
    ],
    technicalHighlights: [
      "Structured transaction-level booking logic to ensure atomic slot reservation without race conditions",
      "Migrated backend service from FastAPI to enterprise Spring Boot architecture while preserving Flutter client contract compatibility",
      "Designed schemas across PostgreSQL and MySQL for optimal query performance during doctor slot lookups",
    ],
    packageOrRepo: {
      frontendGithubUrl: "https://github.com/codingPurnima/doc_appoint_frontend",
      backendGithubUrl: "https://github.com/codingPurnima/doc_appoint_backend"
    },
    screenshots: [
      { src: "/projects/docappoint/Login.jpeg", alt: "DocAppoint common login window for all users" },
      { src: "/projects/docappoint/SlotGeneration.jpeg", alt: "DocAppoint slot generation dialog with time and duration" },
      { src: "/projects/docappoint/DoctorSlots.jpeg", alt: "DocAppoint slots status on doctor end" },
      { src: "/projects/docappoint/DoctorProfile.jpeg", alt: "DocAppoint doctor profile with all booked, cancelled or completed appointments" },
      // { src: "/projects/docappoint/AvailableSlots.jpeg", alt: "DocAppoint schedule view showing slot-based availability and consultation timing for patients" },
      { src: "/projects/docappoint/Booking.jpeg", alt: "DocAppoint appointment booking on patient end" },
      {src: "/projects/docappoint/PatientProfile.jpeg", alt: "DocAppoint patient profile with their booked, cancelled or completed appointments"}
    ],
  },
  {
    id: "retrostack",
    title: "RetroStack",
    tagline: "Retro phone-inspired box stacking mobile game with custom physics and difficulty tuning.",
    category: "Mobile Game",
    status: "Completed MVP",
    stack: {
      frontend: ["Flutter", "Flame Engine"],
      authOrTools: ["Android Release Signing", "Local Persistence"],
    },
    overview:
      "A 2D arcade mobile game inspired by vintage handheld phone interfaces. Players balance and stack rising blocks under progressively stricter dynamics, with tactile on-screen controls and persistent local scoring.",
    implementedFeatures: [
      "Core box-stacking gameplay with custom physics calculations and balance detection",
      "Dynamic difficulty progression with progressive block acceleration and tighter tolerances",
      "Retro phone-inspired interface featuring D-pad and on-screen tactile navigation",
      "Game state management: pause, resume, audio toggle, and difficulty selection controls",
      "Offline local high-score persistence without network dependency",
      "Complete Android production build, keystore configuration, and release signing",
    ],
    technicalHighlights: [
      "Engineered game loop updates and collision bounds using Flutter's Flame game engine",
      "Fine-tuned physics coefficients to balance responsiveness with challenging stack stability",
      "Packaged and signed as an independent Android release: com.naagardev.retrostack",
    ],
    packageOrRepo: {
      // packageName: "com.naagardev.retrostack",
      frontendGithubUrl: "https://github.com/codingPurnima/Retro_Stack",
    },
    screenshots: [
      { src: "/projects/retrostack/Start.jpeg", alt: "RetroStack Start screen" },
      { src: "/projects/retrostack/Game.jpeg", alt: "RetroStack arcade gameplay showing blocks being stacked on the retro phone-inspired screen" },
      { src: "/projects/retrostack/Menu.jpeg", alt: "RetroStack main menu with D-pad navigation, sound toggle, and local high-score display" },
      { src: "/projects/retrostack/Pause.jpeg", alt: "RetroStack game pause overlay" },
    ],
  },
  {
    id: "mandiram",
    title: "Mandiram",
    tagline: "Community and devotional platform with role-based access, event registration, and waitlisting.",
    category: "Mobile & Backend",
    status: "Completed MVP",
    stack: {
      frontend: ["Flutter"],
      backend: ["FastAPI (Python)"],
      database: ["PostgreSQL"],
      authOrTools: ["Firebase Authentication"],
    },
    overview:
      "A community platform designed for organizing gatherings, managing participant capacity, and keeping community members synchronized with event updates and announcements.",
    implementedFeatures: [
      "Firebase Authentication integration with email verification and forgot-password recovery",
      "Role-based authorization distinguishing regular community members from administrative organizers",
      "Event registration workflow with automated waitlist assignment when capacity is reached",
      "In-app notifications system alerting attendees to schedule updates and registration confirmations",
      "Administrative management dashboard and API endpoints for event creation, capacity controls, and attendee lists",
    ],
    technicalHighlights: [
      "Designed normalized PostgreSQL schemas to enforce event registration limits and queue orders",
      "Implemented asynchronous FastAPI REST endpoints for efficient request handling and data retrieval",
      "Synchronized Firebase client auth tokens with relational backend role permissions",
    ],
    packageOrRepo: {
      frontendGithubUrl: "https://github.com/codingPurnima/temple_frontend",
      backendGithubUrl:"https://github.com/codingPurnima/temple_backend"
    },
    screenshots: [
      { src: "/projects/mandiram/Splash.jpeg", alt: "Mandiram splash screen" },
      { src: "/projects/mandiram/Home.jpeg", alt: "Mandiram home screen" },
      { src: "/projects/mandiram/Drawer.jpeg", alt: "Mandiram drawer showing all available options to user" },
      { src: "/projects/mandiram/Content.jpeg", alt: "Mandiram content page" },
      { src: "/projects/mandiram/Quote.jpeg", alt: "Mandiram shareable quote" },
      { src: "/projects/mandiram/Admin.jpeg", alt: "Mandiram admin dashboard for organizers to manage events, members, and notifications" },
    ],
  },
  {
    id: "smart-hostel-attendance",
    title: "Smart Hostel Attendance",
    tagline: "Multi-factor attendance verification system using face recognition, Wi-Fi SSID validation, and warden workflows.",
    category: "Full-Stack Web & Mobile",
    status: "Completed MVP",
    stack: {
      frontend: ["Flutter (Android MVP)", "Flutter Web (Warden Portal)"],
      backend: ["FastAPI (Python)"],
      database: ["PostgreSQL (Neon)"],
      authOrTools: ["JWT Authentication", "OpenCV / Face Embeddings"],
    },
    overview:
      "An operational multi-factor attendance verification system built to eliminate proxy attendance in student accommodation. Combines biometric face verification with physical network presence checks.",
    implementedFeatures: [
      "Dual-client architecture: Android mobile application for students and Flutter Web dashboard for wardens",
      "Multi-factor verification pipeline matching face embeddings via OpenCV alongside authorized hostel Wi-Fi SSID validation",
      "Backend-enforced daily attendance time windows with automated cutoff rules",
      "Student attendance record history and real-time status logging",
      "Structured leave application submission and administrative approval workflow",
      "Warden-side API endpoints for daily audit logs, leave management, and student verification status",
    ],
    technicalHighlights: [
      "Implemented a two-tier verification check (biometric match + local Wi-Fi validation) preventing remote location spoofing",
      "Engineered cross-platform Flutter codebases sharing business logic between mobile and web dashboard targets",
      "Configured secure stateless JWT token lifecycles with role-guarded backend endpoints",
    ],
    packageOrRepo: {
      frontendGithubUrl: "https://github.com/codingPurnima/hostel_attendance_frontend",
      backendGithubUrl: "https://github.com/codingPurnima/hostel_attendance_backend",
    },
    screenshots: [
      { src: "/projects/smart-hostel-attendance/main.webp", alt: "Smart Hostel Attendance biometric verification screen showing face embedding match and verification score" },
      { src: "/projects/smart-hostel-attendance/verification.webp", alt: "Smart Hostel Attendance Wi-Fi SSID validation check preventing remote attendance spoofing" },
      { src: "/projects/smart-hostel-attendance/dashboard.webp", alt: "Smart Hostel Attendance warden web portal showing daily attendance audit log and leave request management" },
    ],
  },
];
