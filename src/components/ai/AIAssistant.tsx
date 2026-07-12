'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

const QUICK_ACTIONS = [
  'Get Cost Estimate',
  'Our Services',
  'Book Consultation',
  'Contact Us',
] as const;

const INITIAL_MESSAGE: Message = {
  id: 'initial',
  role: 'bot',
  content:
    "Welcome to AVIS Construction! I'm your AI assistant. How can I help you today? Feel free to ask about our services, get cost estimates, or book a consultation.",
  timestamp: new Date(),
};

function generateId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-2 px-4 py-1">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F]">
        <Bot className="h-4 w-4 text-white" />
      </div>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border-l-2 border-[#D4AF37] bg-white/70 px-4 py-3 shadow-sm backdrop-blur-sm dark:bg-white/10">
        <span className="sr-only">AI is typing</span>
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#D4AF37]" style={{ animationDelay: '0ms' }} />
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#D4AF37]" style={{ animationDelay: '150ms' }} />
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#D4AF37]" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      const viewport = scrollRef.current.querySelector(
        '[data-slot="scroll-area-viewport"]'
      ) as HTMLElement | null;
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      // Small delay to let animation finish
      const timer = setTimeout(() => inputRef.current?.focus(), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isTyping) return;

      const userMessage: Message = {
        id: generateId(),
        role: 'user',
        content: text.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setInput('');
      setIsTyping(true);

      try {
        const res = await fetch('/api/ai-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text.trim() }),
        });

        const data = await res.json();
        const botMessage: Message = {
          id: generateId(),
          role: 'bot',
          content:
            data.response ??
            "I apologize, I couldn't process that. Please contact us directly at miteshpl@gmail.com.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
      } catch {
        const errorMessage: Message = {
          id: generateId(),
          role: 'bot',
          content:
            "I'm sorry, I'm having trouble connecting right now. Please reach out to us at miteshpl@gmail.com or call +977-01-4785123.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsTyping(false);
      }
    },
    [isTyping]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleQuickAction = (action: string) => {
    const presetMessages: Record<string, string> = {
      'Get Cost Estimate':
        'I would like to get a cost estimate for a construction project. Can you help me with that?',
      'Our Services':
        'What construction services does AVIS Construction offer?',
      'Book Consultation':
        'I would like to book a consultation with AVIS Construction.',
      'Contact Us':
        'How can I contact AVIS Construction?',
    };
    sendMessage(presetMessages[action] ?? action);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] text-white shadow-lg transition-shadow hover:shadow-[0_0_24px_rgba(212,175,55,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
      >
        {/* Subtle pulse ring */}
        {!isOpen && (
          <span className="absolute inset-0 animate-ping rounded-full bg-[#D4AF37] opacity-20" />
        )}
        <Bot className="h-6 w-6 relative z-10" />
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-16 right-0 flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-white shadow-2xl dark:bg-[#1a1a2e] sm:bottom-[68px] z-[60]"
            style={{ width: 380, maxHeight: 500 }}
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between bg-gradient-to-r from-[#D4AF37] to-[#E8C547] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white leading-tight">
                    AVIS AI Assistant
                  </h3>
                  <p className="text-[11px] text-white/80">Online • Ready to help</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Area */}
            <ScrollArea
              ref={scrollRef}
              className="flex-1 px-2 py-3"
              style={{ minHeight: 240 }}
            >
              <div className="flex flex-col gap-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2 px-2 ${
                      msg.role === 'user' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    {/* Avatar */}
                    {msg.role === 'bot' && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F]">
                        <Bot className="h-3.5 w-3.5 text-white" />
                      </div>
                    )}

                    {/* Bubble */}
                    <div
                      className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
                        msg.role === 'user'
                          ? 'rounded-tr-sm bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white'
                          : 'rounded-tl-sm border-l-2 border-[#D4AF37] bg-white/70 text-gray-800 backdrop-blur-sm dark:bg-white/10 dark:text-gray-200'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                      <p
                        className={`mt-1 text-[10px] ${
                          msg.role === 'user'
                            ? 'text-white/60'
                            : 'text-gray-400 dark:text-gray-500'
                        }`}
                      >
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>

                    {/* User avatar */}
                    {msg.role === 'user' && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                        <span className="text-xs font-semibold">You</span>
                      </div>
                    )}
                  </div>
                ))}
                {isTyping && <TypingIndicator />}
              </div>
            </ScrollArea>

            {/* Quick Actions */}
            {messages.length <= 2 && !isTyping && (
              <div className="flex shrink-0 flex-wrap gap-2 border-t border-gray-100 px-4 py-2.5 dark:border-gray-800">
                {QUICK_ACTIONS.map((action) => (
                  <button
                    key={action}
                    onClick={() => handleQuickAction(action)}
                    className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 px-3 py-1.5 text-[11px] font-medium text-[#B8941F] transition-colors hover:bg-[#D4AF37]/15 hover:border-[#D4AF37]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] dark:text-[#E8C547] dark:bg-[#D4AF37]/10"
                  >
                    {action}
                  </button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <form
              onSubmit={handleSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-gray-100 bg-gray-50/80 px-4 py-3 dark:border-gray-800 dark:bg-[#16162a]/80"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                disabled={isTyping}
                className="flex-1 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none transition-colors focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 disabled:opacity-50 dark:border-gray-700 dark:bg-[#1e1e38] dark:text-gray-200 dark:placeholder-gray-500"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white shadow-sm transition-all hover:shadow-md disabled:opacity-40 disabled:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}