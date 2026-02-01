const BASE_URL = 'https://opentdb.com/api.php';

const FALLBACK_QUESTIONS = [
  {
    category: "General Knowledge",
    type: "multiple",
    difficulty: "medium",
    question: "Which company was established on April 1st, 1976 by Steve Jobs, Steve Wozniak and Ronald Wayne?",
    correct_answer: "Apple",
    incorrect_answers: ["Microsoft", "Atari", "Commodore"]
  },
  {
    category: "Science: Computers",
    type: "multiple",
    difficulty: "medium",
    question: "What does CPU stand for?",
    correct_answer: "Central Processing Unit",
    incorrect_answers: ["Central Process Unit", "Computer Personal Unit", "Central Processor Unit"]
  },
  {
    category: "Geography",
    type: "multiple",
    difficulty: "medium",
    question: "What is the capital of Japan?",
    correct_answer: "Tokyo",
    incorrect_answers: ["Beijing", "Seoul", "Bangkok"]
  },
  {
    category: "History",
    type: "multiple",
    difficulty: "medium",
    question: "Who was the first President of the United States?",
    correct_answer: "George Washington",
    incorrect_answers: ["Thomas Jefferson", "Abraham Lincoln", "John Adams"]
  },
  {
    category: "Entertainment: Film",
    type: "multiple",
    difficulty: "medium",
    question: "Who directed 'Inception'?",
    correct_answer: "Christopher Nolan",
    incorrect_answers: ["Steven Spielberg", "Quentin Tarantino", "Martin Scorsese"]
  }
];

export const fetchQuestions = async (amount = 10, difficulty = 'medium', type = 'multiple') => {
  try {
    const url = `${BASE_URL}?amount=${amount}&difficulty=${difficulty}&type=${type}`;
    
    // Membuat promise timeout untuk mencegah permintaan menggantung (hanging)
    const timeout = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Permintaan habis waktu')), 5000);
    });

    const response = await Promise.race([fetch(url), timeout]);
    
    if (!response.ok) {
      throw new Error('Failed to fetch questions');
    }
    
    const data = await response.json();
    
    // Kode respons 0 berarti sukses. Kode lain (1: Tidak Ada Hasil, 2: Parameter Tidak Valid, 5: Batas Request)
    if (data.response_code !== 0) {
      console.warn(`API mengembalikan kode ${data.response_code}. Menggunakan data cadangan.`);
      // Jika API gagal (misalnya batas request terlampaui), gunakan data cadangan
      return FALLBACK_QUESTIONS;
    }
    
    return data.results;
  } catch (error) {
    console.warn("Kesalahan API, menggunakan data cadangan:", error);
    // Mengembalikan data cadangan pada setiap kesalahan jaringan atau waktu habis
    return FALLBACK_QUESTIONS;
  }
};
