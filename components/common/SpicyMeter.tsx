"use client";
interface SpicyMeterProps { level: 0 | 1 | 2 | 3; }
export function SpicyMeter({ level }: SpicyMeterProps) {
  if (level === 0) return null;
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1,2,3].map(i => <span key={i} style={{ fontSize: 12, opacity: i <= level ? 1 : 0.2 }}>🌶️</span>)}
    </div>
  );
}
