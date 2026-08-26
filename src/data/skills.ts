import { SkillCategory } from '../types';

export const skillsData: SkillCategory[] = [
  {
    category: "Dasturlash Tillari",
    skills: [
      { name: "TypeScript / Node.js", level: "Expert", iconName: "typescript", description: "Strict typing, event loop mastery, async design" },
      { name: "Python", level: "Expert", iconName: "python", description: "FastAPI, Django, AsyncIO, Data pipelines" },
      { name: "Go (Golang)", level: "Advanced", iconName: "golang", description: "Goroutines, high concurrency microservices" },
      { name: "SQL & PL/pgSQL", level: "Expert", iconName: "sql", description: "Complex indexing, query plan tuning, triggers" },
      { name: "Rust", level: "Exploring", iconName: "rust", description: "Memory safety, WASM modules, CLI utilities" },
    ]
  },
  {
    category: "Backend & Arxitektura",
    skills: [
      { name: "FastAPI / Express / NestJS", level: "Expert", iconName: "server", description: "REST, GraphQL, gRPC, Clean/Hexagonal Architecture" },
      { name: "Microservices & Event-Driven", level: "Expert", iconName: "network", description: "Domain-Driven Design (DDD), Saga pattern, CQRS" },
      { name: "Apache Kafka / RabbitMQ", level: "Advanced", iconName: "layers", description: "Message queues, idempotency, distributed stream processing" },
      { name: "WebSockets & WebRTC", level: "Expert", iconName: "zap", description: "Real-time communication, low-latency live streaming" },
    ]
  },
  {
    category: "Ma'lumotlar Bazasi & Kesh",
    skills: [
      { name: "PostgreSQL", level: "Expert", iconName: "database", description: "Partitioning, JSONB queries, connection pooling, replication" },
      { name: "Redis", level: "Expert", iconName: "database", description: "Caching strategies, distributed locks, pub/sub, rate limiting" },
      { name: "MongoDB", level: "Advanced", iconName: "database", description: "Aggregation pipelines, sharding, document models" },
      { name: "ClickHouse / Elasticsearch", level: "Advanced", iconName: "search", description: "Analytics at scale, full-text search engine" },
    ]
  },
  {
    category: "DevOps, Cloud & Xavfsizlik",
    skills: [
      { name: "Docker & Containerization", level: "Expert", iconName: "box", description: "Multi-stage builds, rootless containers, optimization" },
      { name: "Kubernetes (K8s)", level: "Advanced", iconName: "cpu", description: "Deployments, Ingress controllers, Helm charts" },
      { name: "CI/CD & GitHub Actions", level: "Expert", iconName: "git-merge", description: "Automated test suites, security scans, zero-downtime deploy" },
      { name: "Linux / Nginx / Cloudflare", level: "Expert", iconName: "terminal", description: "Reverse proxy, SSL/TLS, DDoS mitigation, caching layers" },
      { name: "AWS / Google Cloud", level: "Advanced", iconName: "cloud", description: "S3, EC2, CloudFront, Lambda serverless, VPC networks" },
    ]
  },
  {
    category: "Frontend & UI Texnologiyalari",
    skills: [
      { name: "React 18+ / Next.js", level: "Expert", iconName: "layout", description: "App Router, Server Components, SSR/SSG, Hooks" },
      { name: "Tailwind CSS & Framer Motion", level: "Expert", iconName: "feather", description: "Design systems, responsive interfaces, micro-animations" },
      { name: "State Management (Zustand/Redux)", level: "Expert", iconName: "shield", description: "Predictable state architecture, optimistic updates" },
    ]
  }
];
