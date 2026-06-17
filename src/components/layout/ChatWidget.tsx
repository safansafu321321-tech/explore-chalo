"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Minimize2,
  Sparkles,
  Phone,
  Mail,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  CHAT_QUICK_START,
  getChatbotResponse,
  type ChatMessage,
} from "@/lib/chatbot-knowledge";
import { cn } from "@/lib/utils";
import { useChatOptional } from "@/components/layout/ChatContext";

function renderMarkdownLinks(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-cream-50">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (href.startsWith("/")) {
        return (
          <Link
            key={i}
            href={href}
            className="text-gold-400 underline underline-offset-2 hover:text-gold-300"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold-400 underline underline-offset-2 hover:text-gold-300"
        >
          {label}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function createMessage(
  role: "user" | "assistant",
  content: string,
  quickReplies?: string[]
): ChatMessage {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    role,
    content,
    timestamp: new Date(),
    quickReplies,
  };
}

const WELCOME = createMessage(
  "assistant",
  `Hello! I'm the **${siteConfig.name}** assistant. Ask me about holiday packages, flights, hotels, destination weddings, events, visa support, or pricing.\n\nHow can I help you plan your next journey?`,
  CHAT_QUICK_START
);

export function ChatWidget() {
  const chatCtx = useChatOptional();
  const [localOpen, setLocalOpen] = useState(false);
  const open = chatCtx ? chatCtx.open : localOpen;
  const setOpen = chatCtx
    ? (v: boolean) => (v ? chatCtx.openChat() : chatCtx.closeChat())
    : setLocalOpen;
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing, scrollToBottom]);

  useEffect(() => {
    if (open && !minimized) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open, minimized]);

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || typing) return;

      setMessages((prev) => [...prev, createMessage("user", trimmed)]);
      setInput("");
      setTyping(true);

      const delay = 600 + Math.min(trimmed.length * 20, 1200);
      setTimeout(() => {
        const { reply, quickReplies } = getChatbotResponse(trimmed);
        setMessages((prev) => [
          ...prev,
          createMessage("assistant", reply, quickReplies),
        ]);
        setTyping(false);
        if (!open || minimized) setUnread((u) => u + 1);
      }, delay);
    },
    [typing, open, minimized]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <AnimatePresence>
        {open && !minimized && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className={cn(
              "fixed z-50 flex flex-col bg-navy-950 border border-cream-50/10 shadow-2xl shadow-navy-950/50 overflow-hidden",
              "bottom-24 right-4 sm:right-6",
              "w-[calc(100vw-2rem)] sm:w-[400px]",
              "h-[min(600px,calc(100vh-7rem))] rounded-2xl"
            )}
          >
            <div className="flex items-center justify-between px-4 py-3.5 bg-navy-900 border-b border-cream-50/10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                  <Sparkles size={18} className="text-gold-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-cream-50">
                    {siteConfig.name} Assistant
                  </p>
                  <p className="text-[11px] text-cream-50/50 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online — replies instantly
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  className="p-2 text-cream-50/50 hover:text-cream-50 rounded-lg hover:bg-cream-50/5 transition-colors"
                  aria-label="Minimize chat"
                >
                  <Minimize2 size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setMinimized(false);
                  }}
                  className="p-2 text-cream-50/50 hover:text-cream-50 rounded-lg hover:bg-cream-50/5 transition-colors"
                  aria-label="Close chat"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
                      msg.role === "user"
                        ? "bg-gold-500 text-navy-950 rounded-br-md"
                        : "bg-navy-800 text-cream-50/90 rounded-bl-md border border-cream-50/5"
                    )}
                  >
                    {msg.role === "assistant"
                      ? renderMarkdownLinks(msg.content)
                      : msg.content}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="bg-navy-800 border border-cream-50/5 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-2 h-2 rounded-full bg-gold-500/60 animate-bounce"
                        style={{ animationDelay: `${i * 150}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {messages[messages.length - 1]?.quickReplies && !typing && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {messages[messages.length - 1].quickReplies!.map((reply) => (
                    <button
                      key={reply}
                      type="button"
                      onClick={() => sendMessage(reply)}
                      className="px-3 py-1.5 text-xs rounded-full border border-gold-500/30 text-gold-400 hover:bg-gold-500/10 transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="shrink-0 border-t border-cream-50/10 bg-navy-900/80">
              <div className="flex items-center gap-3 px-4 py-2 border-b border-cream-50/5">
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="flex items-center gap-1.5 text-[11px] text-cream-50/50 hover:text-gold-400 transition-colors"
                >
                  <Phone size={12} />
                  Call
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-1.5 text-[11px] text-cream-50/50 hover:text-gold-400 transition-colors"
                >
                  <Mail size={12} />
                  Email
                </a>
                <Link
                  href="/contact"
                  className="flex items-center gap-1.5 text-[11px] text-cream-50/50 hover:text-gold-400 transition-colors ml-auto"
                >
                  Full enquiry form →
                </Link>
              </div>
              <form onSubmit={handleSubmit} className="flex items-center gap-2 p-3">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about packages, weddings, flights..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-navy-800 border border-cream-50/10 text-sm text-cream-50 placeholder:text-cream-50/30 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  className="w-10 h-10 rounded-xl bg-gold-500 flex items-center justify-center text-navy-950 hover:bg-gold-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
                  aria-label="Send message"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {open && minimized && (
        <motion.button
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={() => setMinimized(false)}
          className="fixed bottom-24 right-4 sm:right-6 z-50 px-4 py-2 rounded-full bg-navy-900 border border-gold-500/30 text-sm text-gold-400 shadow-lg hover:bg-navy-800 transition-colors"
        >
          Continue chat…
        </motion.button>
      )}

      <motion.button
        onClick={() => {
          if (open && !minimized) {
            setOpen(false);
          } else {
            setOpen(true);
            setMinimized(false);
            setUnread(0);
          }
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 3, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-4 sm:right-6 z-50 w-14 h-14 bg-gold-500 rounded-full flex items-center justify-center shadow-lg shadow-gold-500/30 hover:shadow-xl hover:shadow-gold-500/40 transition-shadow group"
        aria-label="Open chat assistant"
      >
        <span className="absolute inset-0 rounded-full bg-gold-500 animate-pulse-ring opacity-60" />
        <MessageCircle size={26} className="text-navy-950 relative z-10" />
        {unread > 0 && !open && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-navy-950 border-2 border-gold-500 text-[10px] font-bold text-gold-400 flex items-center justify-center">
            {unread}
          </span>
        )}
      </motion.button>
    </>
  );
}
