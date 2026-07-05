import {
  IoPeopleOutline,
  IoSearchOutline,
  IoCloudUploadOutline,
  IoShieldCheckmarkOutline,
} from "react-icons/io5";
import { SiReact, SiTypescript, SiVite, SiTailwindcss } from "react-icons/si";

const features = [
  {
    icon: IoPeopleOutline,
    title: "StudentOS",
    description: "Add, edit, and delete student records with a polished dashboard interface.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: IoSearchOutline,
    title: "Search & Filter",
    description: "Instant search and live course filtering across cards and table views.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: IoCloudUploadOutline,
    title: "Local Persistence",
    description: "All data syncs automatically to browser local storage via Context API.",
    color: "bg-success/10 text-success",
  },
  {
    icon: IoShieldCheckmarkOutline,
    title: "Form Validation",
    description: "Built-in validation with floating labels and animated feedback.",
    color: "bg-warning/10 text-warning",
  },
];

const techStack = [
  { icon: SiReact, name: "React 19" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiTailwindcss, name: "Tailwind CSS" },
  { icon: SiVite, name: "Vite" },
];

const About = () => {
  return (
    <div className="mx-auto max-w-7xl animate-fade-in space-y-6">
      <div>
        <p className="text-sm font-medium text-accent">About</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-text-primary">
          StudentOS
        </h1>
        <p className="mt-3 max-w-2xl text-text-secondary">
          A portfolio-quality SaaS dashboard built with React, TypeScript, and Tailwind CSS. Featuring a sophisticated violet and burnt orange color palette for a premium,
          distinctive look.
        </p>
      </div>

      <section>
        <h2 className="mb-6 text-lg font-semibold text-text-primary">Features</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, description, color }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-surface p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl ${color}`}>
                <Icon className="text-xl" />
              </div>
              <h3 className="font-semibold text-text-primary">{title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-lg font-semibold text-text-primary">Technology Stack</h2>
        <div className="flex flex-wrap gap-3">
          {techStack.map(({ icon: Icon, name }) => (
            <div
              key={name}
              className="inline-flex items-center gap-2 rounded-2xl border border-border bg-surface px-5 py-3 text-sm font-medium text-text-primary shadow-md transition-all duration-300 hover:border-primary/30"
            >
              <Icon className="text-lg" />
              {name}
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-2xl border border-border bg-surface p-6 shadow-lg">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xl font-bold text-white shadow-lg">
            DV
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Developer
            </p>
            <h3 className="mt-1 text-lg font-semibold text-text-primary">
              StudentOS
            </h3>
            <p className="mt-2 text-sm text-text-secondary">
              Built as a portfolio-quality React TypeScript project with Tailwind CSS,
              inspired by Linear, Notion, and Vercel Dashboard aesthetics.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <span className="rounded-full border border-border bg-background px-4 py-1.5 text-xs font-medium text-text-secondary">
          Version 1.0.0
        </span>
        <div className="flex gap-6 text-sm text-text-secondary">
          <a href="https://github.com" className="transition-all duration-300 hover:text-primary">
            Documentation
          </a>
          <a href="https://github.com" className="transition-all duration-300 hover:text-primary">
            Support
          </a>
          <a href="https://github.com" className="transition-all duration-300 hover:text-primary">
            Privacy
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
