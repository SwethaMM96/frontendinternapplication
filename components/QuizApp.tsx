"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

// --- DATA: The Questions ---
const questions = [
  {
    id: 1,
    question: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink", "Moo-Moo"],
    answer: "Meow-Meow",
  },
  {
    id: 2,
    question: "What would you probably find in your fridge?",
    options: ["Shoes", "Ice Cream", "Books", "Cotton"],
    answer: "Ice Cream",
  },
  {
    id: 3,
    question: "Which is a color?",
    options: ["Apple", "Blue", "Car", "Dog"],
    answer: "Blue",
  },
];

export default function QuizApp() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedOption(null);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentQuestion(0);
    setShowResult(false);
    setSelectedOption(null);
  };

  return (
    // CHANGED: Background gradient to Warm Peach/Rose
    <div className="min-h-screen w-full bg-gradient-to-br from-orange-100 via-amber-50 to-rose-100 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl w-full max-w-2xl p-8 relative min-h-[500px] flex flex-col items-center justify-center overflow-hidden">
        
        {!showResult ? (
          <>
             {/* Header */}
             <div className="absolute top-8 w-full text-center">
                {/* CHANGED: Text color to Rose-900 */}
                <h1 className="font-serif text-4xl text-rose-900 italic mb-2">Test Your Knowledge</h1>
                <p className="text-gray-500 text-sm">Answer all questions to see your results</p>
             </div>
             
             {/* Progress Bar */}
             <div className="absolute top-24 w-3/4 flex gap-2">
               {questions.map((_, idx) => (
                 // CHANGED: Active color to Rose-500
                 <div key={idx} className={`h-1 flex-1 rounded-full ${idx <= currentQuestion ? 'bg-rose-500' : 'bg-gray-200'}`} />
               ))}
             </div>

             {/* Question Box */}
             {/* CHANGED: Background to Orange-100 */}
             <div className="w-full bg-orange-100 p-6 rounded-xl mt-16 mb-6 text-center shadow-inner relative z-10">
               <h2 className="text-lg font-medium text-gray-800">
                 {questions[currentQuestion].id}. {questions[currentQuestion].question}
               </h2>
             </div>

             {/* Options */}
             <div className="w-full space-y-3 mb-16 relative z-10">
               {questions[currentQuestion].options.map((opt) => (
                 <button
                   key={opt}
                   onClick={() => setSelectedOption(opt)}
                   // CHANGED: Selection colors to Orange borders/text
                   className={`w-full p-4 rounded-xl transition-all border-2 ${
                     selectedOption === opt 
                       ? "border-orange-500 bg-orange-50 text-orange-700 font-bold" 
                       : "border-transparent bg-white hover:bg-orange-50 text-gray-600"
                   }`}
                 >
                   {opt}
                 </button>
               ))}
             </div>

             {/* Navigation */}
             <div className="absolute bottom-8 right-8 flex gap-2 z-20">
               <button 
                  disabled={!selectedOption}
                  onClick={handleNext}
                  // CHANGED: Button colors to Rose theme
                  className="bg-rose-200 p-3 rounded-lg hover:bg-rose-300 disabled:opacity-50 transition-colors"
                >
                 {/* CHANGED: Arrow color */}
                 <ArrowRight className="w-6 h-6 text-rose-800" />
               </button>
             </div>

             {/* --- DECORATIONS --- */}
             
             {/* 1. Best of Luck Sticker */}
             <div className="absolute bottom-24 left-6 rotate-[-12deg] bg-white border-2 border-red-500 text-red-600 font-extrabold px-2 py-1 text-xs shadow-md z-20">
               Best of Luck!
             </div>

             

             {/* 3. Paw Print */}
             <div className="absolute bottom-4 left-6 text-7xl opacity-50 rotate-12 select-none z-10 grayscale-[0.5] hue-rotate-15">
               🐾
             </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500">
               <span className="bg-white px-4 py-1 rounded-full text-sm text-gray-500 shadow-sm mb-4">Keep Learning!</span>
               {/* CHANGED: Text color */}
               <h2 className="font-serif text-4xl text-rose-900 italic mb-4">Your Final score is</h2>
               
               {/* Result Score Box */}
               {/* CHANGED: Border color */}
               <div className="w-full border-2 border-rose-300 p-2 mb-4 text-center">
                  <span className="font-serif text-3xl text-rose-900 italic">Your Final score is</span>
               </div>
               
               {/* CHANGED: Score text color */}
               <div className="text-8xl font-serif text-rose-900 mb-8 flex items-start">
                 {Math.round((score / questions.length) * 100)}
                 <span className="text-4xl mt-2">%</span>
               </div>
               
               {/* CHANGED: Restart button color */}
               <button onClick={restartQuiz} className="bg-orange-200 hover:bg-orange-300 text-orange-900 px-8 py-3 rounded-full font-medium transition-colors">
                 Start Again
               </button>
          </div>
        )}
      </div>
    </div>
  );
}