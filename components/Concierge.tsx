import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToConcierge } from '../services/geminiService';
import { ChatMessage } from '../types';
import { INITIAL_CHAT_MESSAGE } from '../constants';
import { Button } from './Button';

export const Concierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'init', role: 'model', text: INITIAL_CHAT_MESSAGE, timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await sendMessageToConcierge(userMsg.text);

    const modelMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, modelMsg]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-terracotta text-white p-4 rounded-full shadow-2xl border-2 border-white hover:bg-tropical-teal transition-colors duration-300"
        aria-label="Open Concierge"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] bg-vintage-paper rounded-lg shadow-2xl z-50 border border-dark-wood/20 overflow-hidden flex flex-col h-[500px]">
          {/* Header */}
          <div className="bg-tropical-teal p-4 flex items-center justify-between border-b-2 border-terracotta">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-vintage-paper flex items-center justify-center text-tropical-teal font-serif font-bold text-xl border-2 border-terracotta">
                C
              </div>
              <div>
                <h3 className="text-white font-serif text-lg leading-none">The Curator</h3>
                <p className="text-white/70 text-xs uppercase tracking-wider">Your Digital Host</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-sand/20">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-lg text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-tropical-teal text-white rounded-br-none'
                      : 'bg-white text-dark-wood border border-stone-200 rounded-bl-none shadow-sm font-serif'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-lg border border-stone-200 text-stone-400 text-xs italic font-serif">
                  Reviewing the archives...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-stone-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about our history..."
                className="flex-1 border border-stone-300 p-2 rounded-md focus:outline-none focus:border-tropical-teal font-sans text-sm bg-vintage-paper"
              />
              <Button onClick={handleSend} className="px-3 py-2 text-xs" variant="primary">
                Send
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};