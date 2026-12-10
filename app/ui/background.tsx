import { Globe } from "@/app/ui/globe";

/**
 * Hero backdrop: a large dotted globe on the right with arcs pulsing between
 * cities. On small screens it sits behind the text, faded so copy stays legible.
 */
export function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute top-[42%] left-1/2 w-[150vw] -translate-x-1/2 -translate-y-1/2 opacity-40 sm:top-1/2 sm:left-auto sm:-right-[12vmin] sm:w-[min(115vmin,72vw)] sm:translate-x-0 sm:opacity-100">
        <Globe className="pointer-events-auto w-full" />
      </div>
    </div>
  );
}
