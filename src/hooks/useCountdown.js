import { useEffect, useState } from "react";

// Remaining time is always computed from the target timestamp (never decremented),
// so it stays correct after a tab has been inactive.
export default function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now());
  const [startedPast] = useState(() => target !== null && target <= Date.now());

  useEffect(() => {
    if (target === null || target <= Date.now()) return undefined;
    const id = setInterval(() => {
      const n = Date.now();
      setNow(n);
      if (n >= target) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (target === null) return { status: "invalid" };
  const diff = Math.max(0, target - now);
  if (diff === 0) return { status: "completed", alreadyPast: startedPast };
  const s = Math.floor(diff / 1000);
  return {
    status: "counting",
    days: Math.floor(s / 86400),
    hours: Math.floor(s / 3600) % 24,
    minutes: Math.floor(s / 60) % 60,
    seconds: s % 60
  };
}
