import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, RotateCcw, Trophy, ArrowRight } from 'lucide-react';
import { quizQuestions } from '../data/electionData';

export default function QuizPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState([]);

  const question = quizQuestions[currentQ];

  const handleSelect = (idx) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    const correct = idx === question.correctAnswer;
    if (correct) setScore(s => s + 1);
    setAnswers(prev => [...prev, { questionId: question.id, selected: idx, correct }]);
  };

  const handleNext = () => {
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ(q => q + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQ(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setFinished(false);
    setAnswers([]);
  };

  const pct = Math.round((score / quizQuestions.length) * 100);

  if (finished) {
    return (
      <div className="page-container min-h-screen flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="neu-card p-10 text-center max-w-md w-full">
          {/* Trophy icon — neumorphic inset circle */}
          <div
            className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
            style={{
              background: '#151525',
              boxShadow: `inset 4px 4px 10px #111122, inset -4px -4px 10px #252545, 0 0 20px ${
                pct >= 80 ? 'rgba(16, 185, 129, 0.2)' : pct >= 50 ? 'rgba(251, 191, 36, 0.2)' : 'rgba(251, 113, 133, 0.2)'
              }`,
            }}
          >
            <Trophy className={`w-10 h-10 ${pct >= 80 ? 'text-accent-teal' : pct >= 50 ? 'text-accent-amber' : 'text-accent-rose'}`} />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">
            {pct >= 80 ? 'Excellent!' : pct >= 50 ? 'Good Job!' : 'Keep Learning!'}
          </h2>
          <p className="text-gray-400 mb-6">
            You scored <span className="font-bold text-primary-300">{score}/{quizQuestions.length}</span> ({pct}%)
          </p>

          {/* Results list */}
          <div className="space-y-2 mb-8">
            {answers.map((a, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                {a.correct ? <CheckCircle className="w-4 h-4 text-accent-teal" /> : <XCircle className="w-4 h-4 text-accent-rose" />}
                <span className="text-gray-400 text-left flex-1">Q{i + 1}: {quizQuestions[i].question.slice(0, 50)}...</span>
              </div>
            ))}
          </div>

          <button onClick={handleRestart} id="quiz-restart" className="btn-primary flex items-center gap-2 mx-auto">
            <RotateCcw className="w-4 h-4" /> Try Again
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page-container min-h-screen pb-12">
      <div className="max-w-2xl mx-auto px-4 pt-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="section-title mb-3">Test Your <span className="gradient-text">Knowledge</span></h1>
          <p className="section-subtitle mx-auto">See how well you understand the election process.</p>
        </motion.div>

        {/* Progress bar — neumorphic inset track */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Question {currentQ + 1} of {quizQuestions.length}</span>
            <span>{score} correct</span>
          </div>
          <div className="neu-progress-track">
            <motion.div
              animate={{ width: `${((currentQ + (showResult ? 1 : 0)) / quizQuestions.length) * 100}%` }}
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(to right, #4f46e5, #22d3ee)',
                boxShadow: '0 0 10px rgba(99, 102, 241, 0.3)',
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div key={currentQ} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="neu-card p-8 mb-6">
              <h2 className="text-xl font-semibold text-white mb-6">{question.question}</h2>
              <div className="space-y-3">
                {question.options.map((opt, i) => {
                  // Determine styling based on state
                  let style = {};
                  let textColor = 'text-gray-300';
                  let letterStyle = {};

                  if (showResult) {
                    if (i === question.correctAnswer) {
                      style = {
                        background: '#151525',
                        boxShadow: 'inset 3px 3px 8px #111122, inset -3px -3px 8px #252545, 0 0 15px rgba(16, 185, 129, 0.2)',
                        border: '1px solid rgba(16, 185, 129, 0.4)',
                      };
                      letterStyle = { background: 'linear-gradient(135deg, #10b981, #14b8a6)', color: 'white', boxShadow: '0 0 10px rgba(16, 185, 129, 0.3)' };
                    } else if (i === selected && i !== question.correctAnswer) {
                      style = {
                        background: '#151525',
                        boxShadow: 'inset 3px 3px 8px #111122, inset -3px -3px 8px #252545, 0 0 15px rgba(251, 113, 133, 0.2)',
                        border: '1px solid rgba(251, 113, 133, 0.4)',
                      };
                      letterStyle = { background: 'linear-gradient(135deg, #ef4444, #f87171)', color: 'white', boxShadow: '0 0 10px rgba(251, 113, 133, 0.3)' };
                    } else {
                      style = {
                        background: '#1a1a2e',
                        boxShadow: 'none',
                        border: '1px solid rgba(255, 255, 255, 0.03)',
                        opacity: 0.4,
                      };
                      letterStyle = { background: '#151525', boxShadow: 'inset 2px 2px 4px #111122, inset -2px -2px 4px #252545' };
                      textColor = 'text-gray-600';
                    }
                  } else {
                    style = {
                      background: '#1e1e34',
                      boxShadow: '4px 4px 10px #111122, -4px -4px 10px #252545',
                      border: '1px solid rgba(255, 255, 255, 0.03)',
                    };
                    letterStyle = { background: '#151525', boxShadow: 'inset 2px 2px 4px #111122, inset -2px -2px 4px #252545' };
                  }

                  return (
                    <motion.button
                      key={i}
                      onClick={() => handleSelect(i)}
                      id={`option-${i}`}
                      whileHover={!showResult ? { scale: 1.01 } : {}}
                      whileTap={!showResult ? { scale: 0.99 } : {}}
                      className={`w-full text-left flex items-center gap-3 p-4 rounded-2xl transition-all duration-200 ${textColor}`}
                      style={style}
                      disabled={showResult}
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 text-gray-400"
                        style={letterStyle}
                      >
                        {String.fromCharCode(65 + i)}
                      </div>
                      <span className="text-sm">{opt}</span>
                      {showResult && i === question.correctAnswer && <CheckCircle className="w-5 h-5 text-accent-teal ml-auto" />}
                      {showResult && i === selected && i !== question.correctAnswer && <XCircle className="w-5 h-5 text-accent-rose ml-auto" />}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Explanation — neumorphic card with accent border */}
            {showResult && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="neu-card p-6 mb-6" style={{
                  borderLeft: '3px solid rgba(99, 102, 241, 0.5)',
                }}>
                  <p className="text-sm text-gray-400">
                    <strong className="text-white">Explanation:</strong> {question.explanation}
                  </p>
                </div>
              </motion.div>
            )}

            {showResult && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                <button onClick={handleNext} id="next-question" className="btn-primary flex items-center gap-2 mx-auto">
                  {currentQ < quizQuestions.length - 1 ? (<>Next Question <ArrowRight className="w-4 h-4" /></>) : (<>View Results <Trophy className="w-4 h-4" /></>)}
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
