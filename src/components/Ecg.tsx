export default function Ecg({ className = "", stroke = "var(--color-brand)", width = 120 }: { className?: string; stroke?: string; width?: number }) {
  return (
    <svg viewBox="0 0 120 24" width={width} height={width / 5} className={className} aria-hidden fill="none">
      <path d="M0 12 H34 L40 4 L48 22 L56 1 L62 16 L67 12 H120" stroke="rgb(0 0 0 / .08)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path className="ecg" pathLength={1} d="M0 12 H34 L40 4 L48 22 L56 1 L62 16 L67 12 H120" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
