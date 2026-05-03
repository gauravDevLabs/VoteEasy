import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Vote, ArrowRight, Sparkles, Shield, BookOpen } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="page-container min-h-screen flex flex-col relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft ambient glows */}
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full animate-float" style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)',
        }} />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full animate-float" style={{
          animationDelay: '3s',
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.06) 0%, transparent 70%)',
        }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full" style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.04) 0%, transparent 60%)',
        }} />

        {/* Subtle dot grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(99, 102, 241, 0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="neu-badge">
            <Sparkles className="w-4 h-4 text-accent-cyan" />
            AI-Powered Election Education
          </div>
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
          <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center animate-glow" style={{
            boxShadow: '6px 6px 14px #111122, -6px -6px 14px #252545, 0 0 30px rgba(99, 102, 241, 0.3)',
          }}>
            <Vote className="w-10 h-10 text-white" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold text-center mb-4 text-balance"
        >
          <span className="text-white">Vote</span>
          <span className="gradient-text">Easy</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-gray-400 text-center max-w-lg mb-10 text-balance"
        >
          Your AI-powered guide to understanding the election process — step by step, question by question.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <Link to="/home" id="get-started-btn">
            <button className="btn-primary flex items-center gap-2 text-lg px-8 py-4">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
          <Link to="/guide" id="learn-steps-btn">
            <button className="btn-secondary flex items-center gap-2 text-lg px-8 py-4">
              <BookOpen className="w-5 h-5" />
              Learn the Steps
            </button>
          </Link>
        </motion.div>

        {/* Feature highlights — neumorphic cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl w-full"
        >
          {[
            {
              icon: <BookOpen className="w-5 h-5" />,
              title: 'Step-by-Step Guide',
              desc: 'From registration to results',
              color: 'text-accent-teal',
              glow: 'rgba(45, 212, 191, 0.15)',
            },
            {
              icon: <Sparkles className="w-5 h-5" />,
              title: 'AI Assistant',
              desc: 'Ask anything about elections',
              color: 'text-primary-400',
              glow: 'rgba(99, 102, 241, 0.15)',
            },
            {
              icon: <Shield className="w-5 h-5" />,
              title: 'Test Your Knowledge',
              desc: 'Interactive quiz questions',
              color: 'text-accent-cyan',
              glow: 'rgba(34, 211, 238, 0.15)',
            },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
              className="neu-card p-5 text-center"
            >
              <div className={`w-10 h-10 rounded-xl ${feature.color} flex items-center justify-center mx-auto mb-3`} style={{
                background: '#1a1a2e',
                boxShadow: `inset 2px 2px 6px #111122, inset -2px -2px 6px #252545, 0 0 8px ${feature.glow}`,
              }}>
                {feature.icon}
              </div>
              <h3 className="font-semibold text-white text-sm mb-1">
                {feature.title}
              </h3>
              <p className="text-xs text-gray-500">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center py-6 text-xs text-gray-600"
      >
        Built for democracy education • VoteEasy 2026
      </motion.footer>
    </div>
  );
}
