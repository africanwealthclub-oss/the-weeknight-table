/**
 * Amazon affiliate link placeholder slot.
 * No affiliate IDs or links exist yet — this box marks exactly where the
 * Amazon Associates link for the named product will go once the account
 * is approved. It is a real, visible slot, not a dead link.
 */
function BagIcon() {
  return (
    <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 7h12l1.5 13.5a1 1 0 0 1-1 1.1H5.5a1 1 0 0 1-1-1.1L6 7Z" />
      <path d="M9 10V6a3 3 0 0 1 6 0v4" />
    </svg>
  );
}

export default function AffiliateSlot({ product }: { product: string }) {
  return (
    <aside
      aria-label="Amazon affiliate link placeholder"
      className="rounded-2xl border-2 border-dashed border-gold bg-surface p-5 sm:p-6"
    >
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-terra-dark">
        <BagIcon />
        Shop this recipe
      </p>
      <p className="mt-2.5 font-display text-lg font-semibold leading-snug">
        The {product} we cook this with
      </p>
      <p className="mt-1.5 text-sm leading-6 text-muted">
        The Amazon Associates link for a {product} will appear here once the
        account is approved. As an Amazon Associate, we may earn from
        qualifying purchases.
      </p>
    </aside>
  );
}
