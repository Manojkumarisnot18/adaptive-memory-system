import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ nextReview }) => {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(nextReview).getTime() - Date.now();
      setTimeLeft(Math.max(0, Math.floor(difference / 1000)));
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [nextReview]);

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const isDue = timeLeft === 0;

  return (
    <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest leading-none transition-colors duration-300 ${isDue ? 'text-red-600 animate-pulse-light' : 'text-[#4b5563]'}`}>
      <span className="leading-none">
        {isDue ? '⚡ Ready Now' : `⏳ ${formatTime(timeLeft)} remaining`}
      </span>
    </div>
  );
};

export default CountdownTimer;
