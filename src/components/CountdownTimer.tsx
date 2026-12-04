import React, { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

const TARGET_DATE = new Date('2027-05-08T10:00:00+08:00').getTime();

function computeTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.isPast) {
    return (
      <div className="text-center py-4">
        <p className="font-display text-2xl text-[#241710]">
          Alhamdulillah · The Celebration Has Begun
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div
      className="w-full max-w-2xl mx-auto border border-[#8B6636]/25 bg-[#FAF6EE]/95 rounded-lg px-4 py-4 sm:px-8 sm:py-5"
      aria-label="Wedding countdown timer"
    >
      <div className="grid grid-cols-4 divide-x divide-[#8B6636]/20 text-center">
        {units.map((unit) => (
          <div key={unit.label} className="px-2 sm:px-4">
            <div className="font-display text-2xl sm:text-4xl font-semibold text-[#241710] tabular-nums leading-none">
              {unit.value}
            </div>
            <div className="mt-1.5 text-xs sm:text-[13px] text-[#5A4030] tracking-wide">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
