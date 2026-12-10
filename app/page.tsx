import Link from "next/link";
import { Background } from "@/app/ui/background";
import { CopyrightYear } from "@/app/ui/copyright-year";
import { Wordmark } from "@/app/ui/wordmark";

export default function Home() {
  return (
    <>
      {/* Hero: exactly one screen tall; content anchored to the bottom. */}
      <section className="relative isolate flex h-dvh min-h-[36rem] flex-col px-6 sm:px-12 lg:px-20">
        <Background />

        {
          /* Layout wrappers ignore the pointer so the globe behind stays
            draggable; only the content itself (sized to fit) takes input. */
        }
        <header className="rise pointer-events-none pt-8 sm:pt-10">
          <Wordmark className="pointer-events-auto h-8 w-auto" />
        </header>

        <main className="pointer-events-none flex flex-1 flex-col items-start justify-end pb-16 sm:pb-20 lg:pb-24">
          <h1
            className="rise pointer-events-auto text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-none tracking-[-0.04em]"
            style={{ animationDelay: "80ms" }}
          >
            Break things
          </h1>

          <p
            className="rise pointer-events-auto mt-5 max-w-lg text-xl leading-snug text-muted sm:text-2xl"
            style={{ animationDelay: "180ms" }}
          >
            Holding company and experimentation bench of the family&rsquo;s
            entrepreneurial ambitions.
          </p>

          <nav
            className="rise pointer-events-auto mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "280ms" }}
          >
            <Link href="/projects" className="btn btn-primary">
              See projects
            </Link>
          </nav>
        </main>
      </section>

      <footer className="px-6 py-4 font-mono text-xs text-muted sm:px-12 lg:px-20">
        © <CopyrightYear /> The Ojehs Corporation
      </footer>
    </>
  );
}
