import { ElementBadge } from '../components/palmon/Badges.jsx';
import CounterWheel from '../components/palmon/CounterWheel.jsx';
import ToolPageHeader from '../components/ui/ToolPageHeader.jsx';
import { ELEMENTS } from '../lib/data/palmon.js';
import {
  COUNTER_BONUS,
  ELEMENT_MATCHUPS,
  SAME_ELEMENT_BONUS,
} from '../lib/data/elements.js';

const COUNT_ROWS = Object.entries(SAME_ELEMENT_BONUS.byCount)
  .map(([count, pct]) => ({ count: Number(count), pct }))
  .sort((a, b) => a.count - b.count);

export default function TypeChart() {
  return (
    <div className="flex flex-col gap-6">
      <ToolPageHeader
        title="Type Chart"
        subtitle="How the four elements counter each other, and the squad bonuses that follow. One cycle: Water beats Fire beats Earth beats Electric beats Water."
      />

      <section className="flex flex-col gap-3">
        <div>
          <h2 className="h-section">Counter cycle</h2>
          <p className="text-subtle">
            Each element beats exactly one other and loses to exactly one.
            Countering deals {COUNTER_BONUS.damageDealtPct > 0 ? '+' : ''}
            {COUNTER_BONUS.damageDealtPct}% damage and takes{' '}
            {COUNTER_BONUS.damageTakenPct}% damage against the element it beats.
          </p>
        </div>

        <div className="panel p-4 sm:px-6">
          <CounterWheel />
          <p className="mt-2 text-center text-xs text-muted">
            Each arrow points from the element to the one it beats.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ELEMENTS.map((el) => {
            const matchup = ELEMENT_MATCHUPS[el.key];
            if (!matchup) return null;
            return (
              <li key={el.key} className="panel p-3">
                <div className="mb-2">
                  <ElementBadge element={el.key} />
                </div>
                <dl className="flex flex-col gap-1 text-sm">
                  <div className="flex items-center gap-2">
                    <dt className="w-16 text-muted">Beats</dt>
                    <dd>
                      <ElementBadge element={matchup.counters} />
                    </dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <dt className="w-16 text-muted">Loses to</dt>
                    <dd>
                      <ElementBadge element={matchup.counteredBy} />
                    </dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <div>
          <h2 className="h-section">Same-element squad bonus</h2>
          <p className="text-subtle">
            Deploying several Palmon of one element in a squad of seven adds a
            percentage to all three stats ({SAME_ELEMENT_BONUS.stats.join(', ')}
            ). One or two give nothing — the reason to build mono-element rather
            than balanced.
          </p>
        </div>

        <section className="panel">
          <ul className="panel-body divide-y divide-line">
            {COUNT_ROWS.map(({ count, pct }) => (
              <li
                key={count}
                className="flex items-baseline justify-between gap-4 px-3 py-2"
              >
                <span className="text-sm text-fg">
                  {count} of one element
                </span>
                <span className="text-sm font-semibold tabular-nums text-fg">
                  +{pct}%
                </span>
              </li>
            ))}
          </ul>
        </section>
      </section>
    </div>
  );
}
