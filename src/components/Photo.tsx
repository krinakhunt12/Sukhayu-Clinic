import Icon from "./Icon";

/** Placeholder "photo" - swap for <Image src=... /> when you have real photography. */
export default function Photo({ hue = 205, icon = "stethoscope", label, className = "", initials }: {
  hue?: number; icon?: string; label?: string; className?: string; initials?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${hue} 70% 82%), hsl(${hue + 20} 65% 58%))` }}
      role="img" aria-label={label ?? "Clinic image placeholder"}
    >
      <div className="absolute -right-10 -top-10 hex h-48 w-48 bg-white/15" />
      <div className="absolute -bottom-14 -left-10 hex h-56 w-56 bg-white/10" />
      <div className="absolute inset-0 grid place-items-center text-white/90">
        {initials ? <span className="text-5xl font-light tracking-wide">{initials}</span> : <Icon name={icon} className="h-16 w-16" strokeWidth={1.1} />}
      </div>
    </div>
  );
}
