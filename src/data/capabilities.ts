import { Capability } from "@/types";

export const capabilities: Capability[] = [
  {
    domain: "Cross-Platform Mobile Development",
    summary:
      "Building performant, responsive client applications in Flutter for mobile and web. Experience spans state management, custom 2D canvas/game loops, and Android release preparation.",
    technologies: ["Flutter", "Dart", "Flame Engine", "Android SDK", "REST Client Integration"],
    concreteExamples: [
      "Custom game loop physics, sprite collision bounds, and D-pad controls in RetroStack",
      "Multi-target Flutter codebases supporting Android student clients and Web administrative portals",
      "Client-side form validation, token storage, and responsive UI flows across diverse screen densities",
    ],
  },
  {
    domain: "REST APIs & Backend Engineering",
    summary:
      "Designing clean, documented, and resilient API architectures with relational databases. Pragmatic focus on data integrity, stateless authentication, and clean service layers.",
    technologies: ["FastAPI", "Python", "Spring Boot", "Java", "PostgreSQL", "MySQL", "JWT"],
    concreteExamples: [
      "Asynchronous REST services with strict schema validation in Python (FastAPI)",
      "Re-architecting and migrating service endpoints to Spring Boot while maintaining mobile contract parity",
      "Relational schema design with foreign key constraints, indexes, and atomic slot reservation transactions",
    ],
  },
  {
    domain: "Operational Systems & Verification",
    summary:
      "Developing software for practical workflows where physical validation and business rules matter: multi-role permissions, biometric verification, and administrative audit trails.",
    technologies: ["OpenCV", "Face Embeddings", "Wi-Fi Validation", "Role-Based Access Control", "Firebase Auth"],
    concreteExamples: [
      "Two-factor physical check pipeline combining computer vision face embeddings with local Wi-Fi SSID checks",
      "Enforcing time-windowed attendance rules and administrative leave approval state machines",
      "Queue token sequencing and automated waitlist transitions upon capacity exhaustion",
    ],
  },
];
