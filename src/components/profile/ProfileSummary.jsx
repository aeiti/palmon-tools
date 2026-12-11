import { formatProfileValue, formatServer } from '../../lib/profile.js';

function DetailChip({ label, display }) {
  if (display === '') return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-line/70 px-2 py-0.5 text-xs text-fg ring-1 ring-line">
      <span className="text-muted">{label}</span>
      <span className="font-medium text-fg">{display}</span>
    </span>
  );
}

export default function ProfileSummary({ profile }) {
  if (!profile) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <DetailChip label="IGN" display={formatProfileValue(profile.ign)} />
      <DetailChip label="Server" display={formatServer(profile.server)} />
      <DetailChip label="Guild" display={formatProfileValue(profile.guild)} />
      <DetailChip label="Level" display={formatProfileValue(profile.level)} />
      <DetailChip label="VIP" display={formatProfileValue(profile.vip)} />
      <DetailChip label="Power" display={formatProfileValue(profile.power)} />
      <DetailChip label="Kills" display={formatProfileValue(profile.kills)} />
    </div>
  );
}
