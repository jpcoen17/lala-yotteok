"use client";
interface BadgeProps {
  children: React.ReactNode;
  variant?: "red" | "yellow" | "pink" | "brown";
}
export function Badge({ children, variant = "red" }: BadgeProps) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
}
