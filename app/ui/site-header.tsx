"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Wordmark } from "@/app/ui/wordmark";

/**
 * Sticky top bar with the wordmark. At the top of the page it matches the home
 * page header; once the visitor scrolls it compacts (less padding, smaller
 * wordmark) over a backdrop that dissolves into the page below.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-20 w-full px-6 transition-[padding] duration-300 ease-out sm:px-12 lg:px-20 ${
        scrolled ? "py-4" : "pt-8 pb-4 sm:pt-10"
      }`}
    >
      <div
        aria-hidden
        className={`header-fade pointer-events-none absolute inset-x-0 top-0 -bottom-8 -z-10 transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
      <Link href="/" aria-label="Ojehs home" className="rise inline-block align-top">
        <Wordmark
          className={`w-auto transition-[height] duration-300 ease-out ${
            scrolled ? "h-6" : "h-8"
          }`}
        />
      </Link>
    </header>
  );
}
