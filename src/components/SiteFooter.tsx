import Image from "next/image";
import Link from "next/link";
import { BOARDS } from "@/data/recipes";

export default function SiteFooter() {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        {/* Column weights follow the content, not symmetry: brand 4 (its
            tagline needs the room), Explore 2 (three short links), Boards 6
            (eight links in two columns — the longest name, "One-Pot
            Dinners & Casseroles" ≈ 196px, fits a 212px column at lg).
            Below lg the footer is two columns with Boards spanning both,
            so the list is two-across from 640px up and single-column only
            on a phone. Every link is a 44px target (was 32px). */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3" aria-label="The Weeknight Table — home">
              <Image
                src="/profile-picture.jpg"
                alt=""
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="size-11 rounded-full border border-cream/30 object-cover"
              />
              <span className="font-display text-xl font-semibold">The Weeknight Table</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-cream/80">
              Quick, dreamy recipes for busy home cooks — dinner in 30 minutes
              or less. New recipes every week.
            </p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gold">Explore</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link className="inline-flex min-h-11 items-center transition-colors hover:text-cream hover:underline" href="/recipes">
                  All recipes
                </Link>
              </li>
              <li>
                <Link className="inline-flex min-h-11 items-center transition-colors hover:text-cream hover:underline" href="/about">
                  About the table
                </Link>
              </li>
              <li>
                <Link className="inline-flex min-h-11 items-center transition-colors hover:text-cream hover:underline" href="/#newsletter">
                  Get the weekly menu
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Recipe boards" className="sm:col-span-2 lg:col-span-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gold">Boards</h2>
            <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              {/* Was BOARDS.slice(0, 6): two boards were unreachable from the
                  footer for no reason. All eight are listed now. */}
              {BOARDS.map((board) => (
                <li key={board.slug}>
                  <Link
                    className="inline-flex min-h-11 items-center transition-colors hover:text-cream hover:underline"
                    href={`/boards/${board.slug}`}
                  >
                    {board.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {/* Row only at lg: at 768–1023px the copyright (≈380px) and the
            disclosure (≈430px) cannot sit side by side in 720px without
            an awkward wrap, so they stack until lg (976px of room). */}
        <div className="mt-12 flex flex-col gap-3 border-t border-cream/20 pt-6 text-xs text-cream/70 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <p>© 2026 The Weeknight Table. All recipes tested in a real weeknight kitchen.</p>
          <p className="lg:max-w-[28rem] lg:text-right">
            As an Amazon Associate, we may earn from qualifying purchases made
            through links on this site.
          </p>
        </div>
      </div>
    </footer>
  );
}
