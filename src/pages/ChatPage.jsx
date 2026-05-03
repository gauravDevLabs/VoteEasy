import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, Bot, User, Loader2, Sparkles, RotateCcw } from 'lucide-react';

const suggestedQuestions = [
  'How do I register to vote?',
  'What is the Electoral College?',
  'How are votes counted?',
  'What ID do I need to vote?',
  'Explain the campaign phase',
  'What happens on Election Day?',
];

// Simple markdown renderer for chat messages
function renderMarkdown(text) {
  const lines = text.split('\n');
  const elements = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Empty line → spacing
    if (line.trim() === '') {
      elements.push(<div key={key++} className="h-2" />);
      continue;
    }

    // Numbered list items (e.g., "1. **bold** text")
    const numberedMatch = line.match(/^(\d+)\.\s+(.*)/);
    if (numberedMatch) {
      elements.push(
        <div key={key++} className="flex gap-2 ml-1 mb-1">
          <span className="text-primary-400 font-semibold flex-shrink-0">{numberedMatch[1]}.</span>
          <span>{renderInline(numberedMatch[2])}</span>
        </div>
      );
      continue;
    }

    // Bullet points (• or - or *)
    const bulletMatch = line.match(/^[\s]*[•\-\*]\s+(.*)/);
    if (bulletMatch) {
      elements.push(
        <div key={key++} className="flex gap-2 ml-3 mb-1">
          <span className="text-accent-cyan flex-shrink-0 mt-0.5">•</span>
          <span>{renderInline(bulletMatch[1])}</span>
        </div>
      );
      continue;
    }

    // Regular line
    elements.push(
      <p key={key++} className="mb-1">{renderInline(line)}</p>
    );
  }

  return elements;
}

// Render inline formatting (**bold**, *italic*, `code`)
function renderInline(text) {
  if (!text) return text;

  const parts = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    // Bold: **text**
    const boldMatch = remaining.match(/^(.*?)\*\*(.+?)\*\*(.*)/s);
    if (boldMatch) {
      if (boldMatch[1]) parts.push(<span key={key++}>{boldMatch[1]}</span>);
      parts.push(<strong key={key++} className="font-semibold text-white">{boldMatch[2]}</strong>);
      remaining = boldMatch[3];
      continue;
    }

    // No more formatting found
    parts.push(<span key={key++}>{remaining}</span>);
    break;
  }

  return parts;
}

export default function ChatPage() {
  const location = useLocation();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! 👋 I\'m your **VoteEasy** election guide, powered by AI. Ask me anything about voting, registration, campaigns, or how elections work. I\'m here to help you understand democracy!' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (location.state?.initialMessage) {
      handleSend(location.state.initialMessage);
      window.history.replaceState({}, '');
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;

    const userMsg = { role: 'user', content: msg };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });

      if (!res.ok) throw new Error('Failed to get response');
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'I apologize, but I\'m having trouble connecting right now. Here are some things I can help with:\n\n• **Voter Registration** — Learn how to register and check deadlines\n• **Election Timeline** — Understand the phases from campaign to results\n• **Voting Methods** — In-person, mail-in, and early voting options\n• **Electoral College** — How presidential elections work in the US\n\nPlease try asking again in a moment!',
      }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend();
  };

  const handleReset = () => {
    setMessages([{ role: 'assistant', content: 'Chat cleared! ✨ Ask me anything about the election process.' }]);
  };

  return (
    <div className="page-container min-h-screen flex flex-col">
      <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col px-4 pt-6 pb-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
          <div className="neu-badge mb-3">
            <Sparkles className="w-4 h-4 text-accent-cyan" />
            Powered by Groq AI
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Ask About Elections</h1>
          <p className="text-sm text-gray-500">Get clear, simple answers about the election process</p>
        </motion.div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 min-h-0">
          {messages.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl gradient-bg flex items-center justify-center text-white flex-shrink-0 mt-1" style={{
                  boxShadow: '3px 3px 8px #111122, -3px -3px 8px #252545, 0 0 10px rgba(99, 102, 241, 0.15)',
                }}>
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div className={`max-w-[80%] ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
                <div className="text-sm leading-relaxed">
                  {msg.role === 'assistant' ? renderMarkdown(msg.content) : <p className="whitespace-pre-wrap">{msg.content}</p>}
                </div>
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 flex-shrink-0 mt-1" style={{
                  background: '#1e1e34',
                  boxShadow: '3px 3px 8px #111122, -3px -3px 8px #252545',
                }}>
                  <User className="w-4 h-4" />
                </div>
              )}
            </motion.div>
          ))}
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-8 h-8 rounded-xl gradient-bg flex items-center justify-center text-white flex-shrink-0" style={{
                boxShadow: '3px 3px 8px #111122, -3px -3px 8px #252545, 0 0 10px rgba(99, 102, 241, 0.15)',
              }}>
                <Bot className="w-4 h-4" />
              </div>
              <div className="chat-bubble-ai flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-primary-400" />
                <span className="text-sm text-gray-500">Thinking...</span>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions — neumorphic pills */}
        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                id={`suggestion-${i}`}
                className="px-3 py-2 rounded-xl text-xs font-medium text-primary-300 transition-all duration-200"
                style={{
                  background: '#1e1e34',
                  boxShadow: '3px 3px 8px #111122, -3px -3px 8px #252545',
                  border: '1px solid rgba(99, 102, 241, 0.12)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '3px 3px 8px #111122, -3px -3px 8px #252545, 0 0 10px rgba(99, 102, 241, 0.15)';
                  e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '3px 3px 8px #111122, -3px -3px 8px #252545';
                  e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.12)';
                }}
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input area */}
        <div className="flex gap-2">
          <button
            onClick={handleReset}
            id="reset-chat"
            className="p-3 rounded-xl text-gray-500 transition-all duration-200"
            title="Reset chat"
            style={{
              background: '#1e1e34',
              boxShadow: '3px 3px 8px #111122, -3px -3px 8px #252545',
            }}
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <form onSubmit={handleSubmit} className="flex-1 flex gap-2">
            <input
              ref={inputRef}
              id="chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              disabled={loading}
              className="input-field flex-1"
            />
            <button
              type="submit"
              id="chat-send"
              disabled={loading || !input.trim()}
              className="btn-primary px-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
