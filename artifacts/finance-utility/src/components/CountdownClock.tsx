import React, { useEffect, useState } from "react";
import { differenceInSeconds } from "date-fns";
import { useT } from "../hooks/useT";

export function CountdownClock({ targetDate }: { targetDate: Date }) {
  const t = useT();
  const [timeLeft, setTimeLeft] = useState<{ d: number; h: number; m: number; s: number } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = differenceInSeconds(targetDate, now);
      if (diff <= 0) {
        setTimeLeft({ d: 0, h: 0, m: 0, s: 0 });
        return;
      }
      const d = Math.floor(diff / (3600 * 24));
      const h = Math.floor((diff % (3600 * 24)) / 3600);
      const m = Math.floor((diff % 3600) / 60);
      const s = diff % 60;
      setTimeLeft({ d, h, m, s });
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) return null;

  return (
    <div className="flex gap-4 items-center">
      {[
        { val: timeLeft.d, label: t("countdown.days") },
        { val: timeLeft.h, label: t("countdown.hours") },
        { val: timeLeft.m, label: t("countdown.mins") },
        { val: timeLeft.s, label: t("countdown.secs") },
      ].map(({ val, label }) => (
        <div key={label} className="flex flex-col items-center">
          <span className="text-2xl font-bold">{val}</span>
          <span className="text-xs text-muted-foreground uppercase">{label}</span>
        </div>
      ))}
    </div>
  );
}
