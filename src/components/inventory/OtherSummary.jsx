import { OTHER_GROUPS } from '../../lib/data/other.js';
import { itemsByGroup } from '../../lib/other.js';
import { formatCompact, formatCompactFull } from '../../lib/format.js';

export default function OtherSummary({ other, customItems = [] }) {
  const groupsWithItems = OTHER_GROUPS.map((group) => {
    const items = itemsByGroup(group.key, customItems).filter(
      (item) => (Number(other?.[item.key]) || 0) > 0,
    );
    return { ...group, items };
  }).filter((g) => g.items.length > 0);

  if (groupsWithItems.length === 0) {
    return <p className="text-sm text-muted">No items tracked yet.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {groupsWithItems.map((group) => (
        <div key={group.key}>
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">
            {group.label}
          </div>
          <dl className="mt-1 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
            {group.items.map((item) => {
              const count = Number(other[item.key]) || 0;
              return (
                <div
                  key={item.key}
                  className="flex items-baseline justify-between gap-2 border-b border-line py-0.5 text-sm"
                >
                  <dt className="text-fg/80">{item.label}</dt>
                  <dd
                    className="tabular-nums text-fg"
                    title={formatCompactFull(count)}
                  >
                    {formatCompact(count)}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      ))}
    </div>
  );
}
