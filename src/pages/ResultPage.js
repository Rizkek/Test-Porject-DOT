import React, { useEffect, useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, XCircle, Share2, Trophy, RotateCcw, Download, Star } from 'lucide-react';
import { decodeHtml } from '../utils/helpers';

const ResultPage = () => {
  const { questions, answers, resetQuiz } = useQuiz();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [animatedScore, setAnimatedScore] = useState(0);

  const total = questions.length;
  
  // Menghitung statistik
  let correct = 0;
  questions.forEach((q, index) => {
    if (answers[index] === q.correct_answer) {
      correct++;
    }
  });

  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  
  // Menentukan Tema Hasil
  const isHighClick = percentage >= 80;
  const isGood = percentage >= 50 && percentage < 80;
  
  let resultTheme = {
      color: 'blue',
      title: "Keep Going!",
      bg: 'bg-blue-500', 
      text: 'text-blue-500',
      shadow: 'shadow-blue-200'
  };

  if (isHighClick) {
      resultTheme = {
          color: 'yellow',
          title: "LEGENDARY!",
          bg: 'bg-yellow-400',
          text: 'text-yellow-500',
          shadow: 'shadow-yellow-200'
      };
  } else if (isGood) {
      resultTheme = {
          color: 'green',
          title: "WELL DONE!",
          bg: 'bg-green-500',
          text: 'text-green-500',
          shadow: 'shadow-green-200'
      };
  }

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const stepTime = Math.abs(Math.floor(duration / percentage));
    
    if (percentage === 0) return;

    const timer = setInterval(() => {
      start += 1;
      setAnimatedScore(start);
      if (start === percentage) clearInterval(timer);
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [percentage]);

  if (total === 0) {
      return (
          <div className="min-h-screen bg-quizizz-pattern flex items-center justify-center p-4">
               <button onClick={() => navigate('/')} className="bg-white text-slate-800 font-bold py-3 px-6 rounded-2xl">Go Home</button>
          </div>
      )
  }

  const handleRetake = () => {
    resetQuiz();
    navigate('/'); 
  };

  const handleDownload = () => {
    const date = new Date().toLocaleDateString();
    let content = `NGAGAR.ID QUIZ RESULT\n`;
    content += `Date: ${date}\n`;
    content += `Score: ${correct}/${total} (${percentage}%)\n`;
    content += `Performance: ${resultTheme.title}\n\n`;
    content += `----------------------------------------\n\n`;
    
    questions.forEach((q, index) => {
        const userAnswer = answers[index];
        const isCorrect = userAnswer === q.correct_answer;
        content += `Q${index + 1}: ${decodeHtml(q.question)}\n`;
        content += `Your Answer: ${decodeHtml(userAnswer || 'Skipped')} ${isCorrect ? '(Correct)' : '(Incorrect)'}\n`;
        if (!isCorrect) {
            content += `Correct Answer: ${decodeHtml(q.correct_answer)}\n`;
        }
        content += `\n`;
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `quiz-result-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-quizizz-pattern flex items-center justify-center p-4 relative overflow-hidden py-12">
       {/* Konfeti untuk skor tinggi */}
       {isHighClick && (
         <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {[...Array(30)].map((_, i) => (
                <div key={i} className={`absolute w-4 h-4 rounded-full bg-yellow-300 animate-confetti-${i % 3}`} 
                     style={{ left: `${Math.random() * 100}%`, top: '-20px', animationDelay: `${Math.random() * 1.5}s` }}></div>
            ))}
         </div>
       )}

      <div className="w-full max-w-2xl relative z-10 flex flex-col gap-6">
        
        {/* Judul Kemenangan */}
        <div className="text-center animate-bounce-in">
            <div className="relative inline-block">
                 <h1 className={`text-5xl md:text-6xl font-black text-white italic tracking-wider drop-shadow-[0_5px_5px_rgba(0,0,0,0.3)] transform -rotate-2`}>
                   {resultTheme.title}
                 </h1>
                 <Star className="absolute -top-8 -right-8 text-yellow-300 animate-spin-slow drop-shadow-lg" size={48} fill="currentColor" />
                 <Star className="absolute -bottom-4 -left-8 text-yellow-300 animate-pulse drop-shadow-lg" size={32} fill="currentColor" />
            </div>
        </div>

        {/* Kartu Utama */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl border-b-8 border-slate-200 overflow-hidden">
            
            {/* Bagian Skor */}
            <div className="bg-slate-50 p-8 flex flex-col items-center justify-center border-b-2 border-slate-100 relative">
                 <div className="relative w-48 h-48 flex items-center justify-center">
                      {/* Lingkaran Dekorasi */}
                      <div className={`absolute inset-0 rounded-full border-[12px] opacity-20 border-${resultTheme.color}-500`}></div>
                      
                      <div className="text-center z-10">
                          <span className={`block text-6xl font-black ${resultTheme.text}`}>{animatedScore}%</span>
                          <span className="text-slate-400 font-bold text-sm tracking-widest uppercase">Accuracy</span>
                      </div>
                 </div>
                 
                 <div className="flex gap-4 mt-6 w-full max-w-sm">
                      <div className="flex-1 bg-green-100 rounded-2xl p-4 flex flex-col items-center text-green-700">
                          <CheckCircle size={28} className="mb-1" />
                          <span className="font-black text-2xl">{correct}</span>
                          <span className="text-xs font-bold uppercase opacity-70">Correct</span>
                      </div>
                      <div className="flex-1 bg-red-100 rounded-2xl p-4 flex flex-col items-center text-red-700">
                          <XCircle size={28} className="mb-1" />
                          <span className="font-black text-2xl">{total - correct}</span>
                          <span className="text-xs font-bold uppercase opacity-70">Incorrect</span>
                      </div>
                 </div>
            </div>

            {/* Tinjauan Jawaban (Daftar sederhana) */}
            <div className="p-6 md:p-8 max-h-80 overflow-y-auto custom-scrollbar">
                <h3 className="text-lg font-black text-slate-700 mb-4 uppercase tracking-wider flex items-center gap-2">
                    <RotateCcw size={20} /> Review Answers
                </h3>
                <div className="space-y-3">
                    {questions.map((q, idx) => {
                        const userAnswer = answers[idx];
                        const isCorrect = userAnswer === q.correct_answer;
                        if (!userAnswer) return null;
                        
                        return (
                            <div key={idx} className={`p-4 rounded-2xl border-2 ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} flex gap-4 items-start`}>
                                <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                                    {isCorrect ? <CheckCircle size={14} /> : <XCircle size={14} />}
                                </div>
                                <div>
                                    <p className="font-bold text-slate-700 text-sm mb-1" dangerouslySetInnerHTML={{ __html: q.question }}></p>
                                    {!isCorrect && (
                                        <p className="text-xs font-bold text-slate-500">
                                            Correct answer: <span className="text-green-600">{decodeHtml(q.correct_answer)}</span>
                                        </p>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Tombol Bagian Bawah */}
            <div className="p-6 border-t-2 border-slate-100 grid grid-cols-2 gap-4">
                 <button 
                    onClick={handleDownload} 
                    className="group relative w-full h-14 outline-none focus:ring-4 focus:ring-slate-200 rounded-2xl active:scale-[0.98] transition-transform"
                >
                    <div className="absolute inset-0 bg-slate-400 rounded-2xl translate-y-2"></div>
                    <div className="relative bg-slate-200 h-full rounded-2xl flex items-center justify-center gap-2 text-slate-600 font-black text-lg group-hover:-translate-y-1 group-active:translate-y-2 transition-all duration-150 border-2 border-slate-300 border-b-0">
                        <Download size={20} /> Download
                    </div>
                </button>

                 <button 
                    onClick={handleRetake} 
                    className="group relative w-full h-14 outline-none focus:ring-4 focus:ring-indigo-200 rounded-2xl active:scale-[0.98] transition-transform"
                >
                    <div className="absolute inset-0 bg-indigo-700 rounded-2xl translate-y-2"></div>
                    <div className="relative bg-indigo-500 h-full rounded-2xl flex items-center justify-center gap-2 text-white font-black text-lg group-hover:-translate-y-1 group-active:translate-y-2 transition-all duration-150 border-2 border-indigo-400 border-b-0">
                        <RotateCcw size={20} /> Play Again
                    </div>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
