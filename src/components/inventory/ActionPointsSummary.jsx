import { OTHER_ITEMS } from '../../lib/data/other.js';
import { apTotal } from '../../lib/other.js';
import { formatCompact, formatCompactFull } from '../../lib/format.js';

// Headline combined Action Points total, with a one-line note of the
// denominations it was summed from. The per-item counts also appear in the
// Other Inventory card; here they only explain the total.
export default function ActionPointsSummary({ other }) {
  const total = apTotal(other);
  const parts = OTHER_ITEMS.filter(
    (i) => typeof i.ap === 'number' && (Number(other?.[i.key]) || 0) > 0,
  ).map((i) => `${formatCompact(Number(other[i.key]) || 0)} × ${i.label}`);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-muted">Total Action Points</span>
        <span
          className="text-2xl font-semibold tabular-nums text-fg"
          title={formatCompactFull(total)}
        >
          {formatCompact(total)}
        </span>
      </div>
      {parts.length > 0 && (
        <p className="text-xs text-muted">From {parts.join(' + ')}.</p>
      )}
    </div>
  );
}
