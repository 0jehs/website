"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Wordmark } from "@/app/ui/wordmark";

/** Id the page's <h1> must carry for the header to know when it's scrolled away. */
export const PAGE_TITLE_ID = "page-title";

/**
 * Sticky top bar with the wordmark. Once the visitor scrolls, a backdrop fades
 * in that dissolves into the page below. When `title` is given and the page's
 * heading (#page-title) has scrolled under the bar, the title appears after
 * the wordmark as a breadcrumb.
 */
export function SiteHeader({ title }: { title?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [showTitle, setShowTitle] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const heading = title ? document.getElementById(PAGE_TITLE_ID) : null;
    if (!heading) return;
    // Treat the heading as gone once it passes under the ~56px header.
    const observer = new IntersectionObserver(
      ([entry]) =>
        setShowTitle(
          !entry.isIntersecting && entry.boundingClientRect.top < 0,
        ),
      { rootMargin: "-56px 0px 0px 0px" },
    );
    observer.observe(heading);
    return () => observer.disconnect();
  }, [title]);

  return (
    <header className="sticky top-0 z-20 w-full px-6 py-4 sm:px-12 lg:px-20">
      <div
        aria-hidden
        className={`header-fade pointer-events-none absolute inset-x-0 top-0 -bottom-8 -z-10 transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="rise flex items-center gap-2">
        <Link href="/" aria-label="Ojehs home" className="inline-block">
          <Wordmark className="h-6 w-auto" />
        </Link>
        {title && (
          <span
            aria-hidden={!showTitle}
            className={`flex items-center gap-2 text-[0.9375rem] font-normal text-muted transition-[opacity,transform] duration-300 ease-out ${
              showTitle
                ? "translate-x-0 opacity-100"
                : "pointer-events-none -translate-x-1 opacity-0"
            }`}
          >
            <ChevronRight aria-hidden className="size-3.5 opacity-60" />
            {title}
          </span>
        )}
      </div>
    </header>
  );
}
