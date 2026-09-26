import { WorkLogItem } from "@/types";

export const currentWorkItems: WorkLogItem[] = [
  {
    status: "Exploring",
    title: "Spring Boot Microservice Refactoring & Test Suites",
    focusArea: "Backend Robustness",
    description:
      "Deepening enterprise patterns in Spring Boot: writing integration test suites with JUnit 5 & Mockito, standardizing exception handler middleware, and refining JPA query performance for scheduling workloads.",
    technologies: ["Spring Boot", "Java 17+", "JUnit 5", "PostgreSQL", "Hibernate/JPA"],
  },
  {
    status: "In Progress",
    title: "Offline-First Mobile Synchronization",
    focusArea: "Client Architecture",
    description:
      "Investigating sync conflict resolution strategies and local SQLite caching layers in Flutter to support reliable mobile data capture in low-connectivity environments.",
    technologies: ["Flutter", "Dart", "SQLite / Drift", "REST APIs"],
  },
  {
    status: "Iterating",
    title: "System Design & Production Deployment Automation",
    focusArea: "DevOps & Infrastructure",
    description:
      "Setting up reproducible CI/CD pipelines with GitHub Actions for automated linting, test execution, containerized Docker builds, and automated cloud deployments.",
    technologies: ["Docker", "GitHub Actions", "FastAPI"],
  },
];
