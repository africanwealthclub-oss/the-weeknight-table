import Image from "next/image";
import Link from "next/link";
import { BOARDS } from "@/data/recipes";

export default function SiteFooter() {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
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
          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gold">Explore</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link className="inline-flex min-h-8 items-center hover:underline" href="/recipes">
                  All recipes
                </Link>
              </li>
              <li>
                <Link className="inline-flex min-h-8 items-center hover:underline" href="/about">
                  About the table
                </Link>
              </li>
              <li>
                <Link className="inline-flex min-h-8 items-center hover:underline" href="/#newsletter">
                  Get the weekly menu
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Recipe boards">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gold">Boards</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {/* Was BOARDS.slice(0, 6): two boards were unreachable from the
                  footer for no reason. All eight are listed now. */}
              {BOARDS.map((board) => (
                <li key={board.slug}>
                  <Link
                    className="inline-flex min-h-8 items-center hover:underline"
                    href={`/boards/${board.slug}`}
                  >
                    {board.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-cream/20 pt-6 text-xs text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 The Weeknight Table. All recipes tested in a real weeknight kitchen.</p>
          <p>
            As an Amazon Associate, we may earn from qualifying purchases made
            through links on this site.
          </p>
        </div>
      </div>
    </footer>
  );
}
