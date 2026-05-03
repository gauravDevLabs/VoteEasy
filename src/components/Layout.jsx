import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { Vote, Heart } from 'lucide-react';
import Navbar from './Navbar';

function Footer() {
  return (
    <footer className="relative mt-auto" style={{
      background: '#151525',
      boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.2), 0 -1px 0 rgba(255, 255, 255, 0.02)',
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl gradient-bg flex items-center justify-center" style={{
                boxShadow: '3px 3px 8px #111122, -3px -3px 8px #252545',
              }}>
                <Vote className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Vote<span className="gradient-text">Easy</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 max-w-xs">
              Your AI-powered guide to understanding democracy. Learn, ask, and test your election knowledge.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2">
              {[
                { to: '/guide', label: 'Step-by-Step Guide' },
                { to: '/chat', label: 'AI Assistant' },
                { to: '/quiz', label: 'Election Quiz' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-gray-500 hover:text-primary-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">About</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              VoteEasy is a non-partisan educational tool built to help citizens understand the election process. 
              We do not endorse any candidates or parties.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3" style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.04)',
        }}>
          <p className="text-xs text-gray-600">
            © 2026 VoteEasy — Built for democracy education
          </p>
          <p className="text-xs text-gray-600 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-accent-rose" /> for PromptWars Hackathon
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const location = useLocation();
  const isLanding = location.pathname === '/';
  const isChat = location.pathname === '/chat';

  return (
    <div className="page-container flex flex-col min-h-screen">
      {!isLanding && <Navbar />}
      <main className={`flex-1 ${!isLanding ? 'pt-16' : ''}`}>
        <Outlet />
      </main>
      {/* Show footer on all pages except landing and chat (chat has its own full-height layout) */}
      {!isLanding && !isChat && <Footer />}
    </div>
  );
}
