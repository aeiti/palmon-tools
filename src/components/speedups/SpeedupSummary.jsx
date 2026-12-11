import { CATEGORIES } from '../../lib/data/speedups.js';
import {
  categoryTotalMinutes,
  categoryTotalWithUniversal,
} from '../../lib/speedups.js';
import { formatDHM } from '../../lib/time.js';

export default function SpeedupSummary({ inventory }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-muted">
            <th className="py-1 pr-2 text-left font-medium">Category</th>
            <th className="px-2 py-1 text-right font-medium">Owned</th>
            <th className="px-2 py-1 text-right font-medium">+ Universal</th>
          </tr>
        </thead>
        <tbody>
          {CATEGORIES.map((c) => {
            const own = categoryTotalMinutes(inventory[c.key]);
            const withU = categoryTotalWithUniversal(inventory, c.key);
            return (
              <tr key={c.key} className="border-t border-line">
                <td className="py-1.5 pr-2 font-medium text-fg/80">
                  {c.label}
                </td>
                <td className="px-2 py-1.5 text-right tabular-nums text-fg">
                  {formatDHM(own)}
                </td>
                <td className="px-2 py-1.5 text-right tabular-nums text-fg">
                  {c.key === 'universal' ? (
                    <span className="text-muted">—</span>
                  ) : (
                    formatDHM(withU)
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
