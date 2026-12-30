import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

const TARGET_TIMESTAMP = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();

function computeCountdown(nowMs: number): CountdownState {
  const diff = TARGET_TIMESTAMP - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, arrived: false };
}

export function useCountdown(): CountdownState {
  const [state, setState] = useState<CountdownState>(() => computeCountdown(Date.now()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setState(computeCountdown(Date.now()));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return state;
}
