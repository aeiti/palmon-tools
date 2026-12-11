import {
  CATEGORIES,
  DENOMINATIONS,
  categorySupportsDenomination,
} from '../../lib/data/speedups.js';
import StepperInput from '../ui/StepperInput.jsx';

export default function InventoryGrid({ inventory, onChange }) {
  return (
    <div className="panel overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-surface text-fg/80">
          <tr>
            <th className="px-3 py-2 text-left font-medium">Category</th>
            {DENOMINATIONS.map((d) => (
              <th
                key={d.key}
                className="px-2 py-2 text-center font-medium tabular-nums"
              >
                {d.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="panel-body">
          {CATEGORIES.map((c) => (
            <tr key={c.key} className="border-t border-line">
              <td className="px-3 py-2 font-medium text-fg">
                {c.label}
              </td>
              {DENOMINATIONS.map((d) => {
                const supported = categorySupportsDenomination(c.key, d.key);
                return (
                  <td key={d.key} className="px-1 py-1.5">
                    {supported ? (
                      <StepperInput
                        value={inventory[c.key][d.key]}
                        onChange={(value) => onChange(c.key, d.key, value)}
                        className="h-8 w-full min-w-[6rem]"
                        ariaLabel={`${c.label} ${d.label} speedups`}
                      />
                    ) : (
                      <div className="text-center text-muted/70">—</div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
