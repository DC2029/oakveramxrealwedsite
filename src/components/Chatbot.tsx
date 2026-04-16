import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, User, Bot, Loader2, Minimize2 } from 'lucide-react';
import { chatWithGemini } from '../services/gemini';
import { motion, AnimatePresence } from 'motion/react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<{ role: 'user' | 'model', content: string }[]>([
    { role: 'model', content: "¡Hola! Soy el asistente experto de Oakveramx. ¿En qué proyecto de carpintería estás pensando hoy? Pregúntame sobre closets, bares, cocinas o nuestros materiales." }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [history, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || loading) return;

    const userMessage = message.trim();
    setMessage('');
    setHistory(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    const response = await chatWithGemini(history, userMessage);
    setHistory(prev => [...prev, { role: 'model', content: response }]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 z-[60] bg-wood text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group"
        >
          <MessageSquare size={28} />
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-charcoal text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 pointer-events-none">
            Asesoría Virtual
          </span>
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-[60] w-[380px] h-[550px] bg-rich-black border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden shadow-wood/10"
          >
            {/* Header */}
            <div className="bg-charcoal p-5 border-bottom border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-wood/20 rounded-full flex items-center justify-center text-wood">
                    <Bot size={22} />
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-tight">Oakvera Boss</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">En línea ahora</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <Minimize2 size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {history.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-wood/10 text-wood' : 'bg-charcoal text-gray-500'}`}>
                      {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                      ? 'bg-wood text-white rounded-tr-none' 
                      : 'bg-charcoal text-gray-300 rounded-tl-none border border-white/5'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-full bg-charcoal flex items-center justify-center text-gray-500">
                      <Bot size={16} />
                    </div>
                    <div className="bg-charcoal p-4 rounded-2xl rounded-tl-none border border-white/5">
                      <Loader2 size={16} className="animate-spin text-wood" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 bg-charcoal border-t border-white/10">
              <div className="flex items-center gap-2 bg-rich-black/50 border border-white/10 rounded-full px-4 py-1">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe tu proyecto..."
                  className="flex-1 bg-transparent py-3 text-sm focus:outline-none placeholder:text-gray-600"
                />
                <button 
                  type="submit" 
                  disabled={loading || !message.trim()}
                  className="p-2 text-wood hover:scale-110 disabled:opacity-50 disabled:scale-100 transition-all"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
