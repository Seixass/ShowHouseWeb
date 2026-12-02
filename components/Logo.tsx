export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`display inline-flex items-baseline gap-1 text-2xl ${className}`} aria-label="Hype House">
      <span className="text-volt">HYPE</span>
      <span className="text-white">HOUSE</span>
      <span className="ml-0.5 h-2 w-2 rounded-full bg-magenta shadow-[0_0_12px_#FF1F7D]" />
    </span>
  );
}
