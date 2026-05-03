import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, MessageCircle, HelpCircle, Search, ArrowRight, ClipboardCheck, Megaphone, Vote, BarChart3, ChevronDown, X, Info } from 'lucide-react';
import { faqs, electionSteps } from '../data/electionData';

const quickActions = [
  {
    to: '/guide',
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Learn Steps',
    desc: 'Step-by-step election guide',
    gradient: 'from-emerald-500 to-teal-400',
    glow: 'rgba(45, 212, 191, 0.2)',
  },
  {
    to: '/chat',
    icon: <MessageCircle className="w-6 h-6" />,
    title: 'Ask AI',
    desc: 'Get instant answers',
    gradient: 'from-primary-600 to-primary-400',
    glow: 'rgba(99, 102, 241, 0.2)',
  },
  {
    to: '/quiz',
    icon: <HelpCircle className="w-6 h-6" />,
    title: 'Take Quiz',
    desc: 'Test your knowledge',
    gradient: 'from-purple-600 to-violet-400',
    glow: 'rgba(167, 139, 250, 0.2)',
  },
];

const stepIcons = { ClipboardCheck, Megaphone, Vote, BarChart3 };

/* ─── Skeleton shimmer blocks ─── */
function SkeletonCard() {
  return (
    <div className="neu-card p-6 animate-pulse">
      <div className="w-12 h-12 rounded-xl bg-neu-deep mb-4" style={{ boxShadow: 'inset 2px 2px 6px #111122, inset -2px -2px 6px #252545' }} />
      <div className="h-4 w-3/4 rounded bg-neu-deep mb-2" />
      <div className="h-3 w-1/2 rounded bg-neu-deep" />
    </div>
  );
}

function SkeletonTimeline() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="neu-card p-5 animate-pulse">
          <div className="w-12 h-12 rounded-xl bg-neu-deep mx-auto mb-3" style={{ boxShadow: 'inset 2px 2px 6px #111122, inset -2px -2px 6px #252545' }} />
          <div className="h-3 w-1/3 rounded bg-neu-deep mx-auto mb-2" />
          <div className="h-4 w-2/3 rounded bg-neu-deep mx-auto mb-2" />
          <div className="h-3 w-1/2 rounded bg-neu-deep mx-auto" />
        </div>
      ))}
    </div>
  );
}

/* ─── Onboarding Tooltip ─── */
function OnboardingTooltip({ onDismiss }) {
  const steps = [
    { icon: <BookOpen className="w-5 h-5" />, title: 'Learn Steps', desc: 'Understand the 4 phases of every election', color: 'text-accent-teal' },
    { icon: <MessageCircle className="w-5 h-5" />, title: 'Ask AI', desc: 'Get instant answers about anything election-related', color: 'text-primary-400' },
    { icon: <HelpCircle className="w-5 h-5" />, title: 'Take Quiz', desc: 'Test your knowledge with interactive questions', color: 'text-accent-violet' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 max-w-sm w-full"
    >
      <div className="neu-card p-6 relative" style={{
        boxShadow: '8px 8px 20px #111122, -8px -8px 20px #252545, 0 0 25px rgba(99, 102, 241, 0.15)',
        border: '1px solid rgba(99, 102, 241, 0.15)',
      }}>
        <button
          onClick={onDismiss}
          className="absolute top-3 right-3 p-1 rounded-lg text-gray-500 hover:text-gray-300 transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center" style={{
            boxShadow: '2px 2px 6px #111122, -2px -2px 6px #252545',
          }}>
            <Info className="w-4 h-4 text-white" />
          </div>
          <h3 className="font-semibold text-white text-sm">How to use VoteEasy</h3>
        </div>

        <div className="space-y-3 mb-4">
          {steps.map((s, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`${s.color} mt-0.5`}>{s.icon}</div>
              <div>
                <div className="text-xs font-semibold text-white">{s.title}</div>
                <div className="text-xs text-gray-500">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onDismiss}
          className="w-full py-2 rounded-xl text-xs font-semibold text-primary-300 transition-all duration-200"
          style={{
            background: '#151525',
            boxShadow: 'inset 2px 2px 6px #111122, inset -2px -2px 6px #252545',
          }}
        >
          Got it, let's go!
        </button>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate loading for skeleton effect
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Show onboarding if first visit
    const hasSeenOnboarding = localStorage.getItem('voteeasy-onboarding-seen');
    if (!hasSeenOnboarding) {
      const timer = setTimeout(() => setShowOnboarding(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismissOnboarding = () => {
    setShowOnboarding(false);
    localStorage.setItem('voteeasy-onboarding-seen', 'true');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate('/chat', { state: { initialMessage: query.trim() } });
  };

  return (
    <div className="page-container min-h-screen pb-12">
      {/* Onboarding tooltip */}
      <AnimatePresence>
        {showOnboarding && <OnboardingTooltip onDismiss={dismissOnboarding} />}
      </AnimatePresence>

      {/* Hero / Search section */}
      <section className="relative pt-12 pb-8 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full" style={{
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, transparent 70%)',
          }} />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-title mb-3">
            How can we help you <span className="gradient-text">understand elections</span>?
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section-subtitle mx-auto mb-8">
            Ask anything about the election process, explore our guides, or test your knowledge.
          </motion.p>

          {/* Search bar — neumorphic inset */}
          <motion.form onSubmit={handleSearch} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto relative">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary-400 transition-colors" />
              <input
                id="search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask anything about elections..."
                className="input-field pl-12 pr-36 py-4 text-base"
              />
              <button type="submit" id="search-submit" className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-2.5 px-5 text-sm flex items-center gap-1.5">
                Ask AI <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* Quick Actions — neumorphic cards (with skeleton loading) */}
      <section className="px-4 pb-10">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-5">
          {loading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            quickActions.map((action, i) => (
              <motion.div key={action.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }}>
                <Link to={action.to} id={`action-${action.title.toLowerCase().replace(/\s/g, '-')}`}>
                  <div className="neu-card-hover p-6 group">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`} style={{
                      boxShadow: `4px 4px 10px #111122, -4px -4px 10px #252545, 0 0 15px ${action.glow}`,
                    }}>
                      {action.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-1">{action.title}</h3>
                    <p className="text-sm text-gray-500">{action.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* Election Timeline */}
      <section className="px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-2 text-center">Election Timeline at a Glance</h2>
          <p className="text-gray-500 text-center mb-8">Four key phases every voter should know</p>
          {loading ? (
            <SkeletonTimeline />
          ) : (
            <div className="relative">
              {/* Connecting line */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 rounded-full" style={{
                background: 'linear-gradient(to right, #10b981, #6366f1, #a78bfa)',
                opacity: 0.4,
              }} />
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10">
                {electionSteps.map((step, i) => {
                  const Icon = stepIcons[step.icon];
                  return (
                    <motion.div key={step.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }}>
                      <Link to="/guide" state={{ activeStep: i }}>
                        <div className="neu-card-hover p-5 text-center group">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mx-auto mb-3 group-hover:scale-110 transition-transform`} style={{
                            boxShadow: '4px 4px 10px #111122, -4px -4px 10px #252545',
                          }}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="text-xs font-bold text-primary-400 mb-1">STEP {step.id}</div>
                          <h3 className="font-semibold text-white text-sm mb-1">{step.shortTitle}</h3>
                          <p className="text-xs text-gray-500">{step.timeline}</p>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section — neumorphic accordions */}
      <section className="px-4 pb-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-2 text-center">Frequently Asked Questions</h2>
          <p className="text-gray-500 text-center mb-8">Quick answers to common questions about voting</p>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.05 }}>
                <div className="neu-card overflow-hidden">
                  <button
                    id={`faq-${i}`}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-white/[0.02]"
                  >
                    <span className="font-medium text-white pr-4">{faq.question}</span>
                    <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }}>
                      <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    </motion.div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: openFaq === i ? 'auto' : 0,
                      opacity: openFaq === i ? 1 : 0,
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-sm text-gray-400 leading-relaxed pt-4" style={{
                      borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                    }}>
                      {faq.answer}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
