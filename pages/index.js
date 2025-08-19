import { useState, useEffect } from "react";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date("2025-12-31T23:59:59").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-center p-6">
      <h1 className="text-5xl font-bold mb-6">🚀 naks.io is Launching Soon!</h1>
      <p className="text-lg mb-10">Stay tuned! We’re working hard to launch something amazing.</p>

      <div className="grid grid-cols-4 gap-6 text-2xl font-semibold">
        <div>
          <p>{timeLeft.days}</p>
          <span className="text-sm">Days</span>
        </div>
        <div>
          <p>{timeLeft.hours}</p>
          <span className="text-sm">Hours</span>
        </div>
        <div>
          <p>{timeLeft.minutes}</p>
          <span className="text-sm">Minutes</span>
        </div>
        <div>
          <p>{timeLeft.seconds}</p>
          <span className="text-sm">Seconds</span>
        </div>
      </div>
    </main>
  );
}
