import { useEffect, useState } from "react";

const start = new Date("2018-05-11T16:30:00+05:30").getTime();

function getElapsed() {
  const diff = Math.max(Date.now() - start, 0);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

export default function TimeSince() {
  const [elapsed, setElapsed] = useState(getElapsed());

  useEffect(() => {
    const timer = setInterval(() => setElapsed(getElapsed()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown-grid">
      {Object.entries(elapsed).map(([unit, value]) => (
        <div className="countdown-unit" key={unit}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{unit}</span>
        </div>
      ))}
    </div>
  );
}
