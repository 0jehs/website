import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  type Project,
  PROJECTS,
  type ProjectStatus,
} from "@/app/projects/data";
import { SiteFooter } from "@/app/ui/site-footer";
import { PAGE_TITLE_ID, SiteHeader } from "@/app/ui/site-header";

export const metadata: Metadata = {
  title: "Projects — Ojehs",
  description: "Ventures and experiments from the Ojehs bench.",
};

const STATUS_LABEL: Record<ProjectStatus, string> = {
  active: "Active",
  building: "Building",
  paused: "Paused",
  exited: "Exited",
  failed: "Failed",
};

export default function Projects() {
  return (
    <>
      <SiteHeader title="Projects" />

      <div className="flex min-h-dvh flex-col px-6 sm:px-12 lg:px-20">
        <main className="w-full flex-1 pt-16 pb-24 sm:pt-24">
          <div
            className="rise flex items-end justify-between gap-6"
            style={{ animationDelay: "80ms" }}
          >
            <h1
              id={PAGE_TITLE_ID}
              className="text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-none tracking-[-0.04em]"
            >
              Projects
            </h1>
            <p className="pb-1 font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {String(PROJECTS.length).padStart(2, "0")} on the bench
            </p>
          </div>

          <ol className="mt-12 border-t border-foreground/12 sm:mt-16">
            {PROJECTS.map((project, i) => (
              <ProjectRow key={project.name} project={project} index={i} />
            ))}
          </ol>
        </main>
      </div>

      <SiteFooter />
    </>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const meta: [string, React.ReactNode][] = [
    ["Lead", project.lead],
    ["Status", <Status key="status" status={project.status} />],
    ["Started", project.started ?? "—"],
    ["Category", project.category ?? "—"],
  ];

  return (
    <li
      className="rise grid gap-x-10 gap-y-6 border-b border-foreground/12 py-10 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[3rem_minmax(0,1.1fr)_minmax(0,1fr)] md:py-12"
      style={{ animationDelay: `${160 + index * 80}ms` }}
    >
      {
        /* Mobile: number, name, details, website (source order).
          md+: website moves back under the description, details span both rows. */
      }
      <span className="font-mono text-xs text-muted md:col-start-1 md:row-start-1 md:pt-3">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="md:col-start-2 md:row-start-1">
        <h2 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
          {project.name}
        </h2>
        <p className="mt-3 max-w-lg text-lg leading-snug text-muted">
          {project.description}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-x-10 gap-y-6 self-start md:col-start-3 md:row-span-2 md:row-start-1 md:pt-2">
        {meta.map(([label, value]) => (
          <div key={label}>
            <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.10em] text-muted">
              {label}
            </dt>
            <dd className="mt-1 text-sm">{value}</dd>
          </div>
        ))}
      </dl>

      {project.website && (
        <a
          href={project.website}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary h-10 justify-self-start px-4 text-sm md:col-start-2 md:row-start-2"
        >
          {new URL(project.website).hostname.replace(/^www\./, "")}
          <ArrowUpRight
            aria-hidden
            className="arrow-up-right size-4"
            strokeWidth={1.75}
          />
        </a>
      )}
    </li>
  );
}

function Status({ status }: { status: ProjectStatus }) {
  const dot = status === "active"
    ? "bg-relay"
    : status === "building"
    ? "border border-relay"
    : "bg-muted/50";

  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative flex size-2">
        {status === "active" && (
          <span className="status-ping absolute inset-0 rounded-full bg-relay" />
        )}
        <span className={`relative size-2 rounded-full ${dot}`} />
      </span>
      <span className={status === "failed" ? "text-muted line-through" : ""}>
        {STATUS_LABEL[status]}
      </span>
    </span>
  );
}
