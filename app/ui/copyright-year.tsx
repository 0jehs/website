import { cacheLife } from "next/cache";

/**
 * The current year, computed on the server and cached for a day.
 *
 * With Cache Components on, reading `new Date()` directly in a page fails the
 * prerender. Inside "use cache" it's allowed: the page stays static and the
 * year refreshes within a day of New Year.
 */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
