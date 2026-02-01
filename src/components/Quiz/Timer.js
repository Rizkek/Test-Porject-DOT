import React, { useEffect } from 'react';
import { useQuiz } from '../../context/QuizContext';
import { formatTime } from '../../utils/helpers';

const Timer = () => {
  const { secondsRemaining, totalTime, tick, status } = useQuiz();
  // Menghapus logika state maxTime lokal


  useEffect(() => {
    if (status !== 'active') return;

    const id = setInterval(() => {
      tick();
    }, 1000);

    return () => clearInterval(id);
  }, [status, tick]);

  // Menghitung stroke dashoffset untuk kemajuan melingkar
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  // Gunakan totalTime (atau fallback ke secondsRemaining jika 0/undefined untuk mencegah NaN)
  const max = totalTime || secondsRemaining || 1; 
  const progress = Math.max(0, secondsRemaining / max);
  const strokeDashoffset = circumference - (progress * circumference);
  
  const isUrgent = secondsRemaining < 10;
  const colorClass = isUrgent ? 'text-red-500' : 'text-green-500';
  const strokeColor = isUrgent ? '#ef4444' : '#22c55e';

  return (
    <div className="relative flex items-center justify-center w-16 h-16">
        {/* Lingkaran SVG untuk Progres */}
        <svg className="absolute inset-0 transform -rotate-90 w-full h-full" viewBox="0 0 50 50">
            <circle
                cx="25"
                cy="25"
                r={radius}
                stroke="#e2e8f0"
                strokeWidth="4"
                fill="none"
            />
            <circle
                cx="25"
                cy="25"
                r={radius}
                stroke={strokeColor}
                strokeWidth="4"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-linear"
            />
        </svg>
        
        {/* Teks di tengah */}
        <div className={`flex flex-col items-center justify-center z-10 ${colorClass} font-bold text-sm`}>
             <span>{formatTime(secondsRemaining)}</span>
        </div>
    </div>
  );
};

export default Timer;
