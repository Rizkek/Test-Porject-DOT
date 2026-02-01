import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { fetchQuestions as fetchQuestionsApi } from '../services/api';
import { shuffleArray } from '../utils/helpers';

const QuizContext = createContext(null);

const initialState = {
  status: 'idle',
  questions: [],
  currentIndex: 0,
  answers: {},
  secondsRemaining: 0,
  totalTime: 0, // Melacak total waktu asli
  error: null,
};


function quizReducer(state, action) {
  switch (action.type) {
    case 'DATA_RECEIVED':
      return {
        ...state,
        questions: action.payload,
        status: 'active',
        secondsRemaining: action.totalTime,
        totalTime: action.totalTime, // Menyimpannya ke state
      };
    case 'DATA_FAILED':
      return { ...state, status: 'error', error: action.payload };
    case 'START_LOADING':
      return { ...state, status: 'loading', error: null };
    case 'NEW_ANSWER':
      const newAnswers = { ...state.answers, [state.currentIndex]: action.payload };
      const isLastQuestion = state.currentIndex === state.questions.length - 1;
      
      if (isLastQuestion) {
          return {
              ...state,
              answers: newAnswers,
              status: 'finished',
          }
      }

      return {
        ...state,
        answers: newAnswers,
        currentIndex: state.currentIndex + 1,
      };
    case 'TICK':
        if (state.secondsRemaining <= 0) {
            return { ...state, status: 'finished', secondsRemaining: 0 };
        }
      return { ...state, secondsRemaining: state.secondsRemaining - 1 };
    case 'RESUME_STATE':
        return { ...state, ...action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const init = (initialState) => {
  const savedState = localStorage.getItem('quiz_state');
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      if (parsed.status === 'active' || parsed.status === 'finished') {
          return { ...initialState, ...parsed };
      }
    } catch (e) {
      localStorage.removeItem('quiz_state');
    }
  }
  return initialState;
};

export const QuizProvider = ({ children }) => {
  const [state, dispatch] = useReducer(quizReducer, initialState, init);

  useEffect(() => {
    if (state.status !== 'idle') {
      localStorage.setItem('quiz_state', JSON.stringify(state));
    }
  }, [state]);

  const startQuiz = async (config = {}) => {
    // Konfigurasi default
    const finalConfig = { 
        amount: 5, 
        difficulty: 'medium', 
        type: 'multiple', 
        timePerQuestion: 30, // Default 30 detik
        ...config 
    };

    dispatch({ type: 'START_LOADING' });
    try {
      const data = await fetchQuestionsApi(finalConfig.amount, finalConfig.difficulty, finalConfig.type);
      
      const processedData = data.map(q => ({
          ...q,
          allAnswers: shuffleArray([...q.incorrect_answers, q.correct_answer])
      }));

      // Menghitung total waktu
      const totalTime = processedData.length * finalConfig.timePerQuestion;

      dispatch({ 
          type: 'DATA_RECEIVED', 
          payload: processedData,
          totalTime: totalTime
      });
    } catch (err) {
      console.error(err);
      dispatch({ type: 'DATA_FAILED', payload: 'Failed to load questions. Please check your internet connection.' });
    }
  };

  const submitAnswer = (answer) => {
    dispatch({ type: 'NEW_ANSWER', payload: answer });
  };

  const tick = useCallback(() => {
      dispatch({ type: 'TICK' });
  }, []);

  const resetQuiz = () => {
      localStorage.removeItem('quiz_state');
      dispatch({ type: 'RESET' });
  };

  return (
    <QuizContext.Provider value={{ ...state, startQuiz, submitAnswer, tick, resetQuiz }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => useContext(QuizContext);
