import type { Metadata } from "next";
import Link from "next/link";
import { Background } from "@/app/ui/background";

export const metadata: Metadata = {
  title: "Projects — Ojehs",
};

export default function Projects() {
  return (
    <div className="relative isolate flex min-h-dvh flex-1 flex-col items-start justify-center px-6 sm:px-12 lg:px-20">
      <Background />
      <h1 className="rise text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-none tracking-[-0.04em]">
        Projects
      </h1>
      <p
        className="rise mt-6 max-w-xl text-lg text-muted"
        style={{ animationDelay: "120ms" }}
      >
        Coming soon.
      </p>
      <Link
        href="/"
        className="rise btn btn-secondary mt-10"
        style={{ animationDelay: "220ms" }}
      >
        <span className="arrow">←</span> Back
      </Link>
    </div>
  );
}
