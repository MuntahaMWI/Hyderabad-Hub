import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, X, MessageSquare, CornerDownLeft, Volume2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AIConciergeProps {
  currentTab: string;
  globalSearch?: string;
}

export const AIConcierge: React.FC<AIConciergeProps> = ({ currentTab, globalSearch }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string; date: string }[]>([
    {
      role: 'assistant',
      text: "👋 **Salamat!** I am your **Hyderabad Hub AI Assistant**.\n\nAsk me anything about local jobs, restaurants, medical emergencies, tourist sights (like Pacco Qillo or Rani Bagh), or where to find the best Rabri in town!",
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  // Auto-fill input if globalSearch updates and user clicks "Ask AI"
  const handleQuickQuestion = async (question: string) => {
    setIsOpen(true);
    await sendMessage(question);
  };

  const sendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    if (!textToSend) setInput('');

    const userMsg = {
      role: 'user' as const,
      text,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch('/api/gemini/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text, currentTab })
      });
      const data = await response.json();
      
      const assistantMsg = {
        role: 'assistant' as const,
        text: data.text || "I apologize, I am having trouble fetching local recommendations right now. Please try again.",
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg = {
        role: 'assistant' as const,
        text: "⚠️ **Offline Mode / Connection Lost**\n\nCould not communicate with the Hyderabad Hub AI server. Please verify your internet connection or check the dev server log.",
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    { label: '🎂 Bombay Bakery Info', q: 'Tell me about Bombay Bakery in Hyderabad' },
    { label: '🗺️ Pacco Qillo History', q: 'Tell me about Pacco Qillo history and location' },
    { label: '🩺 Best Pediatrician', q: 'Recommend a good pediatrician or clinic in Qasimabad' },
    { label: '💼 How to get local jobs?', q: 'Suggest top hiring sectors or jobs in Hyderabad right now' }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Trigger Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            layoutId="ai-widget"
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 px-4 py-3 bg-stone-900 text-white rounded-full shadow-2xl hover:bg-amber-600 transition-all border border-stone-800"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Sparkles className="text-amber-400 animate-pulse" size={18} />
            <span className="text-xs font-semibold tracking-wider uppercase font-sans">Ask AI Assistant</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main AI Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            layoutId="ai-widget"
            className="w-80 sm:w-96 h-[500px] bg-white rounded-2xl border border-stone-200 shadow-2xl flex flex-col overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
          >
            {/* Header */}
            <div className="bg-stone-900 px-4 py-3 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-amber-500 rounded-lg">
                  <Sparkles size={14} className="text-stone-900" />
                </div>
                <div>
                  <h3 className="text-xs font-bold font-sans">Hyderabad AI Concierge</h3>
                  <p className="text-[9px] text-stone-400 font-mono">Grounding context: {currentTab}</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-stone-800 rounded-lg text-stone-400 hover:text-white transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/50">
              {messages.map((msg, index) => (
                <div 
                  key={index}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div 
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-amber-600 text-white rounded-br-none'
                        : 'bg-white text-stone-800 border border-stone-200 rounded-bl-none shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-stone-400 mt-1 px-1 font-mono">{msg.date}</span>
                </div>
              ))}
              
              {loading && (
                <div className="flex items-center gap-2 text-stone-400 text-xs italic pl-1">
                  <Sparkles size={12} className="text-amber-500 animate-spin" />
                  <span>AI is thinking about Hyderabad...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length === 1 && (
              <div className="p-3 bg-white border-t border-stone-100 grid grid-cols-2 gap-1.5 shrink-0">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickQuestion(s.q)}
                    className="text-[10px] text-left text-stone-600 bg-stone-50 hover:bg-amber-50 hover:text-amber-700 p-2 rounded-xl transition-all border border-stone-100 leading-tight"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Bar */}
            <div className="p-3 bg-white border-t border-stone-200 shrink-0">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about jobs, places, history..."
                  className="flex-1 bg-stone-100 border border-stone-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 text-stone-800"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="p-2 bg-stone-900 text-white hover:bg-amber-600 rounded-xl disabled:bg-stone-100 disabled:text-stone-300 transition-all"
                >
                  <Send size={14} />
                </button>
              </form>
              <div className="flex items-center gap-1 mt-1.5 text-[9px] text-stone-400 font-mono">
                <CornerDownLeft size={8} />
                <span>Powered by gemini-3.5-flash</span>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
