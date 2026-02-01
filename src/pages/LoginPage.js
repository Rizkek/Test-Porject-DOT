import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useQuiz } from '../context/QuizContext';
import { useNavigate } from 'react-router-dom';
import { Play, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const { login } = useAuth();
  const { startQuiz } = useQuiz();
  const navigate = useNavigate();
  
  const [config, setConfig] = useState({
      amount: 5,
      difficulty: 'medium',
      timePerQuestion: 30
  });

  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validasi Sederhana
    const trimmedName = username.trim();
    
    if (trimmedName.length < 3) {
        setError('Nama harus memiliki minimal 3 karakter.');
        return;
    }

    // Regex: Hanya huruf dan angka (alphanumeric)
    if (!/^[a-zA-Z0-9 ]+$/.test(trimmedName)) {
        setError('Nama hanya boleh berisi huruf dan angka.');
        return;
    }

    if (trimmedName) {
      await login('user@test.com', trimmedName, 'student'); // Nilai default untuk kuis sederhana
      startQuiz(config);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-quizizz-pattern flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dekorasi Latar Belakang */}
      <div className="quiz-shape shape-triangle" style={{ top: '10%', left: '10%' }}></div>
      <div className="quiz-shape shape-circle" style={{ top: '20%', right: '15%' }}></div>
      <div className="quiz-shape shape-squiggle" style={{ bottom: '15%', left: '20%' }}></div>
      
      <div className="w-full max-w-md relative z-10 animate-fade-in">
        <div className="text-center mb-8">
            <h1 className="text-5xl font-black text-white mb-2 drop-shadow-md tracking-tighter italic transform -rotate-2">
                QUIZ TIME!
            </h1>
        </div>

        <div className="bg-white rounded-[2rem] p-8 shadow-2xl border-b-8 border-slate-200 ring-4 ring-white/20">
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-xl border border-red-200 text-sm font-bold text-center animate-pulse">
                {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-2">
                <label className="block text-slate-500 font-bold text-sm uppercase tracking-wider ml-1">
                    Enter your name to start
                </label>
                <div className="relative group">
                    <input 
                    type="text" 
                    className="w-full px-6 py-5 bg-slate-50 border-4 border-slate-200 rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-0 outline-none transition-all font-black text-xl text-slate-700 placeholder:text-slate-300 text-center"
                    placeholder="e.g. SuperPlayer" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    autoFocus
                    />
                    <div className="absolute inset-x-0 bottom-0 h-2 bg-black/5 rounded-b-xl pointer-events-none"></div>
                </div>
            </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="block text-slate-500 font-bold text-xs uppercase tracking-wider">Questions</label>
                        <select 
                            value={config.amount}
                            onChange={(e) => setConfig({...config, amount: Number(e.target.value)})}
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl font-bold text-slate-700 outline-none focus:border-indigo-500"
                        >
                            <option value={5}>5 Questions</option>
                            <option value={10}>10 Questions</option>
                            <option value={15}>15 Questions</option>
                            <option value={20}>20 Questions</option>
                        </select>
                    </div>
                     <div className="space-y-2">
                        <label className="block text-slate-500 font-bold text-xs uppercase tracking-wider">Difficulty</label>
                        <select 
                            value={config.difficulty}
                            onChange={(e) => setConfig({...config, difficulty: e.target.value})}
                             className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl font-bold text-slate-700 outline-none focus:border-indigo-500"
                        >
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                     <label className="block text-slate-500 font-bold text-xs uppercase tracking-wider">Time per Question</label>
                     <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
                        {[15, 30, 60].map(time => (
                            <button
                                key={time}
                                type="button"
                                onClick={() => setConfig({...config, timePerQuestion: time})}
                                className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${
                                    config.timePerQuestion === time 
                                    ? 'bg-white shadow-md text-indigo-600' 
                                    : 'text-slate-400 hover:text-slate-600'
                                }`}
                            >
                                {time}s
                            </button>
                        ))}
                     </div>
                </div>

            <button 
                type="submit" 
                className="group relative w-full h-20 outline-none focus:ring-4 focus:ring-green-300 rounded-2xl active:scale-[0.98] transition-transform"
            >
                <div className="absolute inset-0 bg-green-700 rounded-2xl translate-y-2"></div>
                <div className="relative bg-green-500 h-full rounded-2xl flex items-center justify-center gap-3 text-white font-black text-2xl tracking-wider group-hover:-translate-y-1 group-active:translate-y-2 transition-all duration-150 border-4 border-green-400 border-b-0">
                    <Play fill="currentColor" size={28} />
                    PLAY NOW
                    <ArrowRight strokeWidth={4} size={28} />
                </div>
            </button>
          </form>
        </div>
        
        <p className="text-center text-white/50 text-xs font-bold mt-8 uppercase tracking-widest">
            Enter the arena & challenge yourself
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
