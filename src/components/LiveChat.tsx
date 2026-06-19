"use client"; // Runs on browser since visitors type chat messages!

/**
 * WELCOME TO THE CONCIERGE CHAT (LiveChat.tsx)!
 * 
 * What is this file?
 * Imagine you walk into a 5-star luxury hotel, and a friendly concierge in a suit welcomes you.
 * This component adds that luxury experience online! A floating chat button in the corner
 * opens up a luxury chat window. An automated AI Concierge assistant welcomes the visitor and answers
 * questions about booking, tracking, or connects them to a real human technician.
 * 
 * How does it work?
 * 1. We display a floating button in the bottom-left corner.
 * 2. Clicking it toggles a state `isOpen` to open the chat window.
 * 3. We maintain an array of messages in a React state `messages`.
 * 4. When a user clicks a button or types a question, we add their message and trigger a simulated reply
 *    from our assistant "Concierge AI" after a 800ms delay!
 */

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, User, Bot, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "bot",
      text: "Welcome to AutoElite Garage Concierge. I am your personal service assistant. How can I elevate your driving experience today?",
      timestamp: "Just now",
    },
  ]);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Automatically scrolls to the bottom of the chat list whenever a new message is added
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  // Sends user message and schedules a bot reply
  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const newMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText("");

    // Simulate bot response after a short delay!
    setTimeout(() => {
      let botResponse = "I have received your request. Our master technician is reviewing it and will connect with you shortly.";
      
      const cleanText = text.toLowerCase();
      if (cleanText.includes("book") || cleanText.includes("appointment")) {
        botResponse = "To book a service, please visit our booking page at autoelitegarage.com/booking. You can select your vehicle class and reserve a date.";
      } else if (cleanText.includes("track") || cleanText.includes("status")) {
        botResponse = "You can track your vehicle's live workshop status on our home page tracker! Use tracking ticket codes 'ELITE-911' or 'SPEED-R8' to see a live demonstration.";
      } else if (cleanText.includes("hour") || cleanText.includes("open")) {
        botResponse = "We are open Monday to Saturday from 8:00 AM to 6:00 PM. We are closed on Sundays for track days!";
      } else if (cleanText.includes("price") || cleanText.includes("cost")) {
        botResponse = "You can get an instant pricing estimate using our Interactive Cost Estimator on the home page! It handles various vehicle classes and service bundles.";
      }

      const botMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: "bot",
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    }, 850);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  return (
    <>
      {/* 1. FLOATING CHAT BUTTON (Bottom-Left) */}
      <div className="fixed bottom-6 left-6 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-racing-red text-white shadow-[0_4px_20px_rgba(225,29,72,0.4)] border-0 cursor-pointer"
          aria-label="Open support chat"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        </motion.button>
      </div>

      {/* 2. CHAT WINDOW BOX */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50, x: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50, x: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-22 left-6 z-50 w-[340px] h-[450px] glass-card rounded-2xl border border-white/10 flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Chat Header */}
            <div className="p-4 bg-luxury-grey border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="relative h-8 w-8 rounded-full bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center text-accent-gold">
                  <Bot className="h-4 w-4" />
                  <Sparkles className="absolute h-2 w-2 text-rose-500 top-0 right-0 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-display font-bold uppercase tracking-wider text-white">Concierge Concierge</h4>
                  <div className="flex items-center space-x-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-slate-400">Online & Ready</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chat Body (Scrollable Messages Area) */}
            <div className="flex-grow p-4 overflow-y-auto space-y-3.5 scrollbar-thin scrollbar-thumb-luxury-grey">
              {messages.map((msg) => {
                const isBot = msg.sender === "bot";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 max-w-[85%] ${isBot ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                  >
                    {/* Tiny avatar */}
                    <div className={`h-6 w-6 rounded-full shrink-0 flex items-center justify-center border text-[10px] ${
                      isBot ? "bg-accent-gold/10 border-accent-gold/20 text-accent-gold" : "bg-white/10 border-white/10 text-white"
                    }`}>
                      {isBot ? <Bot className="h-3 w-3" /> : <User className="h-3 w-3" />}
                    </div>

                    {/* Chat Bubble text */}
                    <div>
                      <div className={`p-3 rounded-xl text-xs leading-relaxed ${
                        isBot 
                          ? "bg-luxury-grey/85 text-slate-300 border border-white/5 rounded-tl-none" 
                          : "bg-racing-red text-white rounded-tr-none"
                      }`}>
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-slate-500 mt-1 block px-1">{msg.timestamp}</span>
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Actions checklist */}
            <div className="px-4 py-2 border-t border-white/5 bg-luxury-black/35 flex flex-wrap gap-1.5">
              <button 
                onClick={() => sendMessage("How do I book an appointment?")}
                className="text-[10px] bg-luxury-grey border border-white/5 px-2 py-1 rounded-full text-slate-300 hover:border-accent-gold hover:text-white"
              >
                📅 Book Service
              </button>
              <button 
                onClick={() => sendMessage("Where is my car? Let me track it.")}
                className="text-[10px] bg-luxury-grey border border-white/5 px-2 py-1 rounded-full text-slate-300 hover:border-accent-gold hover:text-white"
              >
                🔍 Track Car
              </button>
              <button 
                onClick={() => sendMessage("What are your business hours?")}
                className="text-[10px] bg-luxury-grey border border-white/5 px-2 py-1 rounded-full text-slate-300 hover:border-accent-gold hover:text-white"
              >
                ⏰ Hours
              </button>
            </div>

            {/* Chat Input */}
            <form onSubmit={handleFormSubmit} className="p-3 border-t border-white/5 bg-luxury-charcoal/90 flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-grow px-3 py-2 text-xs bg-luxury-grey border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-gold/45"
              />
              <button
                type="submit"
                className="btn-gold flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-0 cursor-pointer"
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
