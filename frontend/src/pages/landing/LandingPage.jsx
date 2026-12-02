import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock3,
  FolderOpen,
  ListChecks,
  TriangleAlert,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import PublicFooter from "@/components/common/PublicFooter";

const SLIDE_DURATION = 4000;

const sampleTasks = [
  {
    title: "Map the site pages",
    owner: "Maya",
    status: "Done",
    icon: CheckCircle2,
    color: "text-success",
  },
  {
    title: "Design the homepage",
    owner: "Leo",
    status: "In progress",
    icon: Clock3,
    color: "text-primary",
  },
  {
    title: "Review the mobile layout",
    owner: "Sam",
    status: "To do",
    icon: Circle,
    color: "text-text-secondary",
  },
];

const metrics = [
  {
    label: "Total Tasks",
    value: "3",
    icon: ListChecks,
    color: "bg-amber-50 text-amber-700",
  },
  {
    label: "Total Members",
    value: "3",
    icon: Users,
    color: "bg-primary-light text-primary",
  },
  {
    label: "Completion",
    value: "33.33%",
    icon: CheckCircle2,
    color: "bg-green-50 text-green-700",
  },
  {
    label: "Overdue Tasks",
    value: "2",
    icon: TriangleAlert,
    color: "bg-red-50 text-red-700",
  },
];

const taskStatuses = [
  { label: "To Do", count: 2, color: "bg-slate-400" },
  { label: "In Progress", count: 0, color: "bg-primary" },
  { label: "Done", count: 1, color: "bg-success" },
];

const priorities = [
  {
    label: "High",
    count: 2,
    color: "border-red-100 bg-red-50 text-red-700",
  },
  {
    label: "Medium",
    count: 1,
    color: "border-amber-100 bg-amber-50 text-amber-700",
  },
  {
    label: "Low",
    count: 0,
    color: "border-green-100 bg-green-50 text-green-700",
  },
];

const teamMembers = [
  { role: "Project Manager", assigned: 0, completed: 0 },
  { role: "Project Owner", assigned: 1, completed: 0 },
  { role: "Project Member", assigned: 2, completed: 1 },
];

function ProgressBar({ percent, color = "bg-success" }) {
  return (
    <div
      aria-hidden="true"
      className="h-1.5 overflow-hidden rounded-full bg-surface-secondary"
    >
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

function ProjectPreview() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-border pb-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
          <FolderOpen size={22} aria-hidden="true" />
        </span>

        <div>
          <p className="text-xs font-medium text-text-secondary">
            Example project
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-text">
            Website redesign
          </h2>
        </div>
      </div>

      <ul className="flex flex-1 flex-col divide-y divide-border">
        {sampleTasks.map(({ title, owner, status, icon: Icon, color }) => (
          <li
            key={title}
            className="flex flex-1 items-center gap-3 py-4 sm:gap-4"
          >
            <Icon
              size={20}
              className={`shrink-0 ${color}`}
              aria-hidden="true"
            />

            <div className="min-w-0">
              <p className="text-sm font-semibold text-text">{title}</p>
              <p className="mt-1 text-xs text-text-secondary">
                {owner} · {status}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AnalyticsPreview() {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-text-secondary">
          Example analytics
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-text sm:text-2xl">
          Synergy Sphere Development
        </h2>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
          <span className="rounded-full bg-red-50 px-2.5 py-1 font-semibold text-red-700">
            High priority
          </span>
          <span className="inline-flex items-center gap-1.5 text-text-secondary">
            <CalendarDays size={14} aria-hidden="true" />
            Deadline Dec 31, 2026
          </span>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-2.5">
        {metrics.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="relative rounded-xl border border-border px-3 py-3 sm:px-4"
          >
            <dt className="pr-7 text-xs font-medium text-text-secondary">
              {label}
              <span
                className={`absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-lg ${color}`}
              >
                <Icon size={14} aria-hidden="true" />
              </span>
            </dt>
            <dd className="mt-2 text-2xl font-bold tracking-tight text-text tabular-nums">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-4 border-t border-border pt-4 @sm:grid-cols-2">
        <section>
          <h3 className="text-sm font-semibold text-text">Task Status</h3>

          <ul className="mt-3 space-y-2.5">
            {taskStatuses.map(({ label, count, color }) => (
              <li key={label}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-text-secondary">{label}</span>
                  <span className="font-semibold text-text">{count}</span>
                </div>
                <ProgressBar percent={(count / 3) * 100} color={color} />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-text">
            Project Completion
          </h3>
          <p className="my-2 text-2xl font-bold tracking-tight text-text">
            33.33%
          </p>
          <ProgressBar percent={33.33} />
          <p className="mt-2 text-xs leading-5 text-text-secondary">
            1 completed · 2 remaining
          </p>
        </section>
      </div>
    </div>
  );
}

function TeamPreview() {
  return (
    <div className="space-y-5">
      <section>
        <p className="text-xs font-medium text-text-secondary">
          Synergy Sphere Development
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-text sm:text-2xl">
          Task Priority
        </h2>

        <dl className="mt-4 grid grid-cols-3 gap-2">
          {priorities.map(({ label, count, color }) => (
            <div
              key={label}
              className={`rounded-xl border px-2.5 py-3 sm:px-3 ${color}`}
            >
              <dt className="text-xs font-medium">{label} priority</dt>
              <dd className="mt-1 text-2xl font-bold tracking-tight text-text">
                {count}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-text">Team Performance</h3>

        <ul className="mt-1 divide-y divide-border">
          {teamMembers.map(({ role, assigned, completed }) => {
            const percent = assigned
              ? Math.round((completed / assigned) * 100)
              : 0;

            return (
              <li key={role} className="py-3 last:pb-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-text">{role}</span>
                  <span className="text-xs font-semibold text-text-secondary">
                    {percent}%
                  </span>
                </div>

                <p className="mb-2 mt-1 text-xs leading-5 text-text-secondary">
                  {assigned} assigned · {completed} completed ·{" "}
                  {assigned - completed} pending
                </p>

                <ProgressBar percent={percent} />
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

const slides = [
  { name: "Project", component: ProjectPreview },
  { name: "Analytics", component: AnalyticsPreview },
  { name: "Team", component: TeamPreview },
];

function ProjectSlideshow() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [timerReset, setTimerReset] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    function handleChange(event) {
      setReduceMotion(event.matches);
    }

    preference.addEventListener("change", handleChange);
    return () => preference.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [reduceMotion, timerReset]);

  function selectSlide(index) {
    setActiveSlide(index);
    setTimerReset((current) => current + 1);
  }

  return (
    <section
      aria-label="SynSphere project previews"
      aria-roledescription="carousel"
      className="min-w-0"
    >
      <div className="rounded-3xl border border-primary/10 bg-primary-light p-2.5 sm:p-3.5">
        <div className="@container grid overflow-hidden rounded-2xl border border-border bg-surface shadow-sm [perspective:1200px]">
          {slides.map(({ name, component: Slide }, index) => {
            const active = index === activeSlide;

            return (
              <div
                key={name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${name}, ${index + 1} of ${slides.length}`}
                aria-hidden={!active}
                className={`col-start-1 row-start-1 min-w-0 origin-center bg-surface p-4 transition-[opacity,transform] duration-700 ease-out sm:p-5 motion-reduce:transition-none ${
                  active
                    ? "z-10 opacity-100 [transform:rotateY(0deg)_translateX(0)]"
                    : "pointer-events-none opacity-0 [transform:rotateY(-9deg)_translateX(12px)]"
                }`}
              >
                <Slide />
              </div>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Choose a preview"
          className="mt-2.5 flex flex-wrap items-center justify-center gap-1 sm:gap-2"
        >
          {slides.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === activeSlide}
              onClick={() => selectSlide(index)}
              className="rounded-lg px-3.5 py-2 text-sm leading-5 font-semibold text-text-secondary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-pressed:bg-surface aria-pressed:text-primary aria-pressed:shadow-sm sm:px-4"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link to="/" className="text-xl font-bold tracking-tight text-text">
            Syn<span className="text-primary">Sphere</span>
          </Link>

          <nav className="flex items-center gap-2">
            <Link
              to="/login"
              className="rounded-button px-4 py-2 text-sm font-medium text-primary"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-button bg-primary px-4 py-2 text-sm font-medium !text-white transition-colors duration-200 hover:bg-primary-hover"
            >
              Sign Up
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 py-14 md:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
        <section>
          <h1 className="max-w-lg text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
            See what your team is{" "}
            <span className="text-primary">working on.</span>
          </h1>

          <p className="mt-5 max-w-md text-lg leading-8 text-text-secondary">
            Plan the work, share the load, and see how close your team is to the
            finish line.
          </p>

          <Link
            to="/login"
            className="mt-7 inline-flex items-center gap-3 rounded-button bg-primary px-6 py-3 text-sm font-semibold !text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Get Started
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>

        <ProjectSlideshow />
      </main>

      <PublicFooter />
    </div>
  );
}