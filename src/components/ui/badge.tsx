"use client";

interface BadgeProps {
  t: string;
  c: string;
  b: string;
}

export function Badge({ t, c, b }: BadgeProps) {
  return (
    <span
      style={{ color: c, background: b }}
      className="inline-block px-[7px] py-[2px] rounded-full text-[10px] font-semibold whitespace-nowrap"
    >
      {t}
    </span>
  );
}
