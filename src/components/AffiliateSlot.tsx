/**
 * Amazon affiliate link placeholder slot.
 * No affiliate IDs or links exist yet — this box marks exactly where the
 * Amazon Associates link for the named product will go once the account
 * is approved. It is a real, visible slot, not a dead link.
 */
export default function AffiliateSlot({ product }: { product: string }) {
  return (
    <aside
      aria-label="Amazon affiliate link placeholder"
      className="rounded-2xl border-2 border-dashed border-gold bg-surface p-5"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-terra-dark">
        Shop this recipe
      </p>
      <p className="mt-2 font-display text-lg font-semibold leading-snug">
        The {product} we cook this with
      </p>
      <p className="mt-1 text-sm leading-6 text-muted">
        [Affiliate link slot — Amazon Associates link for a {product} goes
        here once the account is approved. As an Amazon Associate, we may earn
        from qualifying purchases.]
      </p>
    </aside>
  );
}
