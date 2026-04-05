import type { Profile, Stat, SkillCategory, Project, TimelineEntry, SocialLink } from "@/types";

export const profile: Profile = {
  name: "Dinesh Wayaman",
  title: "Mobile Engineer · Flutter · React Native",
  tagline:
    "I build polished, high-performance mobile apps and full-stack products for clients across 10+ countries. Colombo-based, remote-ready.",
  bio: "I'm a Flutter and React Native specialist with 5+ years of freelance experience delivering cross-platform mobile apps and full-stack web solutions. I've shipped 50+ apps — from fintech and e-commerce to health-tech and SaaS — working remotely with clients from the US, UK, Europe, and Asia. I write about mobile engineering and share open-source tools at speedicode.com.",
  email: "hello@dineshwayaman.com",
  location: "Colombo, Sri Lanka",
  available: true,
};

export const stats: Stat[] = [
  { value: "5+", label: "Years Experience" },
  { value: "50+", label: "Apps Shipped" },
  { value: "10+", label: "Countries Served" },
  { value: "100%", label: "Remote" },
];

export const skills: SkillCategory[] = [
  {
    category: "Mobile",
    skills: [
      { name: "Flutter" },
      { name: "React Native" },
      { name: "Dart" },
      { name: "Swift" },
      { name: "Kotlin" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Zustand" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js" },
      { name: "Django" },
      { name: "FastAPI" },
      { name: "Laravel" },
      { name: "REST / GraphQL" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "Firebase" },
      { name: "MongoDB" },
      { name: "Supabase" },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "AWS" },
      { name: "Google Cloud" },
      { name: "Docker" },
      { name: "CI/CD" },
      { name: "Vercel" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git & GitHub" },
      { name: "Figma" },
      { name: "Xcode" },
      { name: "Android Studio" },
      { name: "Stripe SDK" },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "fintrack",
    name: "FinTrack — Personal Finance App",
    description:
      "A Flutter-based personal finance tracker with real-time budget analytics, bank sync via Plaid, and offline-first architecture. Shipped to 10 k+ users on iOS and Android.",
    clientLocation: "United States",
    stack: ["Flutter", "Dart", "Node.js", "PostgreSQL", "Plaid API"],
    duration: "4 months",
    featured: true,
  },
  {
    id: "shopmate",
    name: "ShopMate — E-Commerce Platform",
    description:
      "React Native storefront with Stripe checkout, push notifications, and an admin dashboard built in Next.js. Reduced client's cart abandonment rate by 28%.",
    clientLocation: "United Kingdom",
    stack: ["React Native", "Next.js", "Node.js", "MongoDB", "Stripe"],
    duration: "3 months",
    featured: true,
  },
  {
    id: "healthpulse",
    name: "HealthPulse — Telehealth App",
    description:
      "HIPAA-compliant Flutter app with live video consultations (Agora SDK), EHR integration, and an appointment scheduling engine built on Django + PostgreSQL.",
    clientLocation: "Canada",
    stack: ["Flutter", "Django", "PostgreSQL", "Agora SDK", "AWS"],
    duration: "6 months",
    featured: true,
  },
  {
    id: "propwise",
    name: "PropWise — Real Estate Listings",
    description:
      "Cross-platform React Native app with map-based property search, mortgage calculator, and agent communication portal. Deployed to 3 regional markets.",
    clientLocation: "Australia",
    stack: ["React Native", "FastAPI", "PostgreSQL", "Google Maps API"],
    duration: "3 months",
  },
  {
    id: "learnly",
    name: "Learnly — EdTech Learning Platform",
    description:
      "Flutter LMS with video streaming, quiz engine, progress tracking, and in-app purchases. Integrated with Firebase for real-time data sync and notifications.",
    clientLocation: "Germany",
    stack: ["Flutter", "Firebase", "Node.js", "Stripe"],
    duration: "5 months",
  },
  {
    id: "logistix",
    name: "Logistix — Fleet Management SaaS",
    description:
      "Multi-tenant SaaS with a React Native driver app and a Next.js web dashboard. Features real-time GPS tracking, route optimization, and delivery confirmation.",
    clientLocation: "UAE",
    stack: ["React Native", "Next.js", "Laravel", "MySQL", "Google Maps API"],
    duration: "4 months",
  },
];

export const timeline: TimelineEntry[] = [
  {
    year: "2019",
    title: "Started freelancing",
    description:
      "Launched my freelance career building Android apps in Kotlin for local Sri Lankan businesses. First client: a food delivery startup in Colombo.",
    geography: "Sri Lanka",
  },
  {
    year: "2020",
    title: "Picked up Flutter & cross-platform",
    description:
      "Adopted Flutter early (v1.12) and never looked back. Delivered my first international project — a fitness tracker for a UK-based startup.",
    geography: "UK & Sri Lanka",
  },
  {
    year: "2021",
    title: "Expanded to React Native & full-stack",
    description:
      "Added React Native and Node.js to the toolkit. Joined Toptal and started working with US and European clients on larger engagements.",
    geography: "US · EU · Sri Lanka",
  },
  {
    year: "2022",
    title: "50+ apps milestone",
    description:
      "Shipped my 50th app — a telemedicine platform for a Canadian health startup. Established a systematic cross-platform development workflow.",
    geography: "Canada · Asia",
  },
  {
    year: "2023",
    title: "Launched speedicode.com",
    description:
      "Started publishing Flutter and React Native tutorials at speedicode.com to give back to the community. Grew to 5 k+ monthly readers in 6 months.",
    geography: "Remote",
  },
  {
    year: "2024",
    title: "Full-stack SaaS specialization",
    description:
      "Broadened scope to full-stack SaaS products, combining mobile apps with Next.js dashboards and cloud infrastructure for end-to-end delivery.",
    geography: "UAE · EU · US",
  },
  {
    year: "2025",
    title: "10+ countries served",
    description:
      "Reached the milestone of serving clients across 10+ countries. Deepened expertise in performance optimization and accessibility for global markets.",
    geography: "Global",
  },
  {
    year: "2026",
    title: "Open to new projects",
    description:
      "Actively taking on new freelance engagements. Focused on Flutter, React Native, and full-stack Next.js projects with ambitious teams.",
    geography: "Remote",
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    url: "https://github.com/dineshwayaman",
    icon: "github",
  },
  {
    label: "LinkedIn",
    url: "https://linkedin.com/in/dineshwayaman",
    icon: "linkedin",
  },
  {
    label: "Blog",
    url: "https://speedicode.com",
    icon: "website",
  },
];
