import React, { useState } from 'react';
import { useQuiz } from '../../context/QuizContext';
import { decodeHtml } from '../../utils/helpers';
import { Check, ThumbsUp, Sparkles } from 'lucide-react';

const QuestionCard = () => {
  const { questions, currentIndex, submitAnswer } = useQuiz();
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(null); // 'correct' (benar) atau 'incorrect' (salah)
  
  const question = questions[currentIndex];
  
  const handleOptionClick = (option) => {
    setSelectedOption(option);
    
    // Memeriksa kebenaran untuk umpan balik instan
    const isCorrect = option === question.correct_answer;
    setShowFeedback(isCorrect ? 'correct' : 'incorrect');

    setTimeout(() => {
        submitAnswer(option);
        setSelectedOption(null);
        setShowFeedback(null);
    }, 1200); 
  };
  
  if (!question) return null;

  // Warna untuk opsi jawaban
  const optionColors = [
      { bg: 'bg-red-500', border: 'border-red-700', shadow: 'bg-red-700', text: 'text-white', icon: 'A' },
      { bg: 'bg-blue-500', border: 'border-blue-700', shadow: 'bg-blue-700', text: 'text-white', icon: 'B' },
      { bg: 'bg-yellow-400', border: 'border-yellow-600', shadow: 'bg-yellow-600', text: 'text-slate-900', icon: 'C' },
      { bg: 'bg-green-500', border: 'border-green-700', shadow: 'bg-green-700', text: 'text-white', icon: 'D' }
  ];

  return (
    <div className="relative w-full max-w-4xl mx-auto px-4">
        {/* Lapisan (Overlay) Umpan Balik */}
        {showFeedback === 'correct' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
                <div className="animate-bounce-in bg-green-500 text-white px-12 py-8 rounded-[3rem] shadow-2xl flex flex-col items-center gap-4 transform scale-110 border-8 border-white">
                    <ThumbsUp size={80} fill="currentColor" className="animate-wiggle" />
                    <span className="font-black text-4xl tracking-wider">CORRECT!</span>
                </div>
                {/* Konfeti */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className={`absolute w-4 h-4 rounded-full bg-yellow-300 animate-confetti-${i % 3}`} 
                             style={{ left: `${Math.random() * 100}%`, top: '-10px', animationDelay: `${Math.random() * 0.5}s` }}></div>
                    ))}
                </div>
            </div>
        )}

         {showFeedback === 'incorrect' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
                <div className="animate-bounce-in bg-red-500 text-white px-12 py-8 rounded-[3rem] shadow-2xl flex flex-col items-center gap-4 transform scale-110 border-8 border-white">
                     <span className="text-6xl">❌</span>
                    <span className="font-black text-4xl tracking-wider">OOPS!</span>
                </div>
            </div>
        )}

        <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-2xl border-b-8 border-slate-200">
            {/* Kepala Pertanyaan */}
            <div className="flex justify-between items-center mb-6">
                 <span className="bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-extrabold tracking-wide uppercase flex items-center gap-2">
                     {decodeHtml(question.category)}
                 </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-black text-slate-800 leading-tight mb-10 text-center">
                {decodeHtml(question.question)}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {question.allAnswers.map((option, index) => {
                const color = optionColors[index % 4];
                const isSelected = selectedOption === option;
                
                return (
                <button
                    key={index}
                    className={`group relative w-full text-left p-0 rounded-3xl transition-transform duration-100 ease-out active:scale-95 outline-none focus:ring-4 focus:ring-slate-300
                    ${isSelected ? 'z-10' : 'z-0'}
                    `}
                    onClick={() => handleOptionClick(option)}
                    disabled={selectedOption !== null}
                >
                    {/* Lapisan Bayangan (Kedalaman 3D) */}
                    <div className={`absolute inset-0 rounded-3xl ${color.shadow} translate-y-2`}></div>

                    {/* Lapisan Konten */}
                    <div className={`relative px-6 py-8 rounded-3xl border-2 border-b-0 flex items-center justify-between transition-all duration-100 h-full
                        ${color.bg} ${color.border}
                        ${isSelected ? 'translate-y-2' : '-translate-y-0 group-hover:-translate-y-0.5'}
                    `}>
                         <div className="flex items-center gap-4">
                            {/* Ikon Bentuk */}
                            <div className="w-10 h-10 bg-black/10 rounded-xl flex items-center justify-center text-white/90 font-black text-lg shadow-inner">
                                {color.icon}
                            </div>
                            <span className={`font-bold text-xl md:text-2xl leading-snug shadow-sm ${color.text === 'text-white' ? 'drop-shadow-md' : ''} ${color.text}`}>
                                {decodeHtml(option)}
                            </span>
                         </div>
                        
                         {/* Indikator Pilihan */}
                         {isSelected && <div className="bg-white/20 p-2 rounded-full"><Check size={28} className="text-white" strokeWidth={4} /></div>}
                    </div>
                </button>
                );
            })}
            </div>
        </div>
    </div>
  );
};

export default QuestionCard;
