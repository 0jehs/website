import Image from "next/image";

/** Ojehs wordmark from the brand files; inverted to light in dark mode. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/brand/ojehs-wordmark-black.svg"
      alt="Ojehs"
      width={2589}
      height={1076}
      loading="eager"
      className={`dark:invert ${className}`}
    />
  );
}
