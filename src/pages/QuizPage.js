import React, { useEffect } from 'react';
import { useQuiz } from '../context/QuizContext';
import { useNavigate } from 'react-router-dom';
import QuestionCard from '../components/Quiz/QuestionCard';
import ProgressBar from '../components/UI/ProgressBar';
import Timer from '../components/Quiz/Timer';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import ErrorMessage from '../components/UI/ErrorMessage';
import Button from '../components/UI/Button';

const QuizPage = () => {
  const { status, questions, currentIndex, startQuiz, error } = useQuiz();
  const navigate = useNavigate();

  useEffect(() => {
    if (status === 'finished') {
      navigate('/result');
    }
  }, [status, navigate]);

  useEffect(() => {
    if (status === 'idle') {
      startQuiz();
    }
  }, [status, startQuiz]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <LoadingSpinner />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
        <div className="w-full max-w-md">
          <ErrorMessage message={error} />
          <Button onClick={() => startQuiz()} className="w-full">Try Again</Button>
        </div>
      </div>
    );
  }

  if (status === 'active' && questions.length > 0) {
    return (
      <div className="min-h-screen bg-quizizz-pattern flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Latar Belakang Bentuk Mengambang */}
        <div className="quiz-shape shape-triangle" style={{ top: '10%', left: '10%' }}></div>
        <div className="quiz-shape shape-circle" style={{ top: '20%', right: '15%' }}></div>
        <div className="quiz-shape shape-squiggle" style={{ bottom: '15%', left: '20%' }}></div>
        <div className="quiz-shape shape-circle" style={{ bottom: '10%', right: '30%' }}></div>
        <div className="quiz-shape shape-triangle" style={{ top: '60%', left: '5%' }}></div>

        <div className="w-full max-w-5xl z-10 flex flex-col min-h-[90vh]">
          {/* Bagian Kepala (Header) */}
          <header className="flex justify-between items-center mb-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border-b-4 border-slate-200">
            <div className="flex items-center gap-3">
               <div className="bg-indigo-600 text-white p-2 rounded-lg">
                 <span className="font-black text-lg">Q</span>
               </div>
               <h1 className="text-xl font-bold text-slate-800 tracking-tight">Quiz Challenge</h1>
            </div>
            <Timer />
          </header>

          {/* Bagian Progres */}
          <div className="mb-8 px-2">
            <ProgressBar current={currentIndex + 1} total={questions.length} />
          </div>
          
          {/* Area Pertanyaan Utama */}
          <main className="flex-1 flex flex-col justify-center items-center w-full">
            <QuestionCard />
          </main>
        </div>
      </div>
    );
  }

  return null;
};

export default QuizPage;
