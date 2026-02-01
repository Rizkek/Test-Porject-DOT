import React, { useState, useEffect } from 'react';

const educationalFacts = [
  "Did you know? The University of Al-Qarawiyyin is the oldest existing, and continually operating educational institution in the world.",
  "Learning is the only thing the mind never exhausts, never fears, and never regrets.",
  "The beautiful thing about learning is that no one can take it away from you.",
  "Education is not the learning of facts, but the training of the mind to think.",
  "90% of what you learn is through practice and teaching others."
];

const LoadingSpinner = () => {
    const [fact, setFact] = useState("");

    useEffect(() => {
        setFact(educationalFacts[Math.floor(Math.random() * educationalFacts.length)]);
    }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 w-full max-w-2xl mx-auto">
      {/* Skeleton Structure */}
      <div className="w-full space-y-6 animate-pulse">
        {/* Header Skeleton */}
        <div className="flex justify-between items-center bg-slate-200 rounded-xl p-4 h-20 w-full">
            <div className="h-6 bg-slate-300 rounded w-1/3"></div>
            <div className="h-10 w-10 bg-slate-300 rounded-full"></div>
        </div>

        {/* Progress Bar Skeleton */}
        <div className="h-4 bg-slate-200 rounded-full w-full"></div>

        {/* Content Skeleton */}
        <div className="bg-slate-200 rounded-2xl h-64 w-full"></div>
        
        {/* Buttons Skeleton */}
        <div className="space-y-3 pt-6">
            <div className="h-14 bg-slate-200 rounded-xl w-full"></div>
            <div className="h-14 bg-slate-200 rounded-xl w-full"></div>
        </div>
      </div>

      <div className="mt-8 text-center max-w-md animate-fade-in">
        <p className="text-slate-400 font-medium text-sm uppercase tracking-widest mb-2">Did you know?</p>
        <p className="text-slate-600 font-medium italic">"{fact}"</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
