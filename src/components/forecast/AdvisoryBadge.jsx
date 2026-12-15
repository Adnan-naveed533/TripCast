import { Snowflake, CloudRain, ThermometerSnowflake, Wind, CheckCircle2 } from 'lucide-react';

const BADGE_ICONS = {
  Snow: Snowflake,
  Rain: CloudRain,
  Freezing: ThermometerSnowflake,
  'Strong wind': Wind,
  'Good to travel': CheckCircle2,
};

export default function AdvisoryBadge({ type, variant }) {
  const Icon = BADGE_ICONS[type] || CheckCircle2;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${variant}`}
    >
      <Icon className="h-3 w-3 shrink-0" />
      <span>{type}</span>
    </span>
  );
}