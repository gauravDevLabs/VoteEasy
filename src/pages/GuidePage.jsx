import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, Megaphone, Vote, BarChart3, CheckCircle2, Lightbulb, Clock } from 'lucide-react';
import { electionSteps } from '../data/electionData';

const stepIcons = { ClipboardCheck, Megaphone, Vote, BarChart3 };

export default function GuidePage() {
  const location = useLocation();
  const [activeStep, setActiveStep] = useState(location.state?.activeStep ?? 0);

  const step = electionSteps[activeStep];
  const Icon = stepIcons[step.icon];

  return (
    <div className="page-container min-h-screen pb-12">
      <div className="max-w-5xl mx-auto px-4 pt-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="section-title mb-3">Election Process <span className="gradient-text">Step by Step</span></h1>
          <p className="section-subtitle mx-auto">Follow the four key phases of the election process from start to finish.</p>
        </motion.div>

        {/* Step selector tabs — neumorphic */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {electionSteps.map((s, i) => {
            const SIcon = stepIcons[s.icon];
            return (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveStep(i)}
                id={`step-tab-${i}`}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                  activeStep === i ? 'text-white' : 'text-gray-400'
                }`}
                style={activeStep === i ? {
                  background: `linear-gradient(135deg, ${s.color.includes('emerald') ? '#10b981, #14b8a6' : s.color.includes('orange') ? '#f97316, #f59e0b' : s.color.includes('primary') ? '#4f46e5, #60a5fa' : '#9333ea, #8b5cf6'})`,
                  boxShadow: '4px 4px 10px #111122, -4px -4px 10px #252545, 0 0 15px rgba(99, 102, 241, 0.2)',
                } : {
                  background: '#1e1e34',
                  boxShadow: '4px 4px 10px #111122, -4px -4px 10px #252545',
                }}
              >
                <SIcon className="w-4 h-4" />
                <span className="hidden sm:inline">{s.shortTitle}</span>
                <span className="sm:hidden">Step {s.id}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div key={activeStep} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main content card */}
              <div className="lg:col-span-2">
                <div className="neu-card p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white`} style={{
                      boxShadow: '4px 4px 10px #111122, -4px -4px 10px #252545',
                    }}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-primary-400 mb-1">STEP {step.id} OF 4</div>
                      <h2 className="text-2xl font-bold text-white">{step.title}</h2>
                    </div>
                  </div>
                  <p className="text-gray-400 mb-8 text-base leading-relaxed">{step.description}</p>

                  <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">What to do</h3>
                  <div className="space-y-3">
                    {step.details.map((detail, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                        className="flex items-start gap-3 p-3 rounded-xl transition-colors hover:bg-white/[0.02]"
                      >
                        <CheckCircle2 className="w-5 h-5 text-accent-teal mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-300">{detail}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                {/* Timeline card */}
                <div className="neu-card p-6" style={{
                  borderLeft: '3px solid',
                  borderImage: `linear-gradient(to bottom, ${step.color.includes('emerald') ? '#10b981' : step.color.includes('orange') ? '#f97316' : step.color.includes('primary') ? '#6366f1' : '#9333ea'}, transparent) 1`,
                }}>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-5 h-5 text-primary-400" />
                    <h3 className="font-semibold text-white text-sm">Timeline</h3>
                  </div>
                  <p className="text-sm text-gray-400">{step.timeline}</p>
                </div>

                {/* Pro Tip card */}
                <div className="neu-card p-6" style={{
                  borderLeft: '3px solid rgba(251, 191, 36, 0.5)',
                }}>
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-5 h-5 text-accent-amber" />
                    <h3 className="font-semibold text-white text-sm">Pro Tip</h3>
                  </div>
                  <p className="text-sm text-gray-400">{step.tip}</p>
                </div>

                {/* Progress tracker */}
                <div className="neu-card p-6">
                  <h3 className="font-semibold text-white text-sm mb-4">Progress</h3>
                  <div className="space-y-3">
                    {electionSteps.map((s, i) => (
                      <div key={s.id} className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                            i <= activeStep ? 'text-white' : 'text-gray-600'
                          }`}
                          style={i <= activeStep ? {
                            background: `linear-gradient(135deg, ${s.color.includes('emerald') ? '#10b981, #14b8a6' : s.color.includes('orange') ? '#f97316, #f59e0b' : s.color.includes('primary') ? '#4f46e5, #60a5fa' : '#9333ea, #8b5cf6'})`,
                            boxShadow: '2px 2px 6px #111122, -2px -2px 6px #252545',
                          } : {
                            background: '#151525',
                            boxShadow: 'inset 2px 2px 4px #111122, inset -2px -2px 4px #252545',
                          }}
                        >
                          {s.id}
                        </div>
                        <span className={`text-sm ${i <= activeStep ? 'text-white font-medium' : 'text-gray-600'}`}>
                          {s.shortTitle}
                        </span>
                        {i < activeStep && <CheckCircle2 className="w-4 h-4 text-accent-teal ml-auto" />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
                id="prev-step"
              >
                ← Previous
              </button>
              <button
                onClick={() => setActiveStep(Math.min(3, activeStep + 1))}
                disabled={activeStep === 3}
                className="btn-primary disabled:opacity-30 disabled:cursor-not-allowed"
                id="next-step"
              >
                Next Step →
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
