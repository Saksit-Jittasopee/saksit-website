"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: userText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, { role: "user", content: userText }],
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader available");

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "",
      };

      setMessages((prev) => [...prev, assistantMessage]);

      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (line.startsWith("0:")) {
            const text = line.slice(2).replace(/^"(.+)"$/, "$1");
            assistantMessage.content += text;
          }
        }

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMessage.id
              ? { ...m, content: assistantMessage.content }
              : m
          )
        );
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="fixed bottom-5 left-5 z-[9997] flex flex-col items-start">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mb-3 w-[340px] max-w-[calc(100vw-2.5rem)] bg-white dark:bg-[#111114] rounded-xl shadow-2xl border border-zinc-300 dark:border-zinc-800 overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-[#111111] dark:bg-[#16161A] text-white border-b border-zinc-800 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-md bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[#3B82F6] dark:text-[#60A5FA]">
                  <Terminal size={14} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm tracking-tight leading-none">
                    Ask Saksit&apos;s Bot
                  </h3>
                  <p className="font-mono text-[10px] text-zinc-400 mt-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    {isLoading ? "PROCESSING..." : "ONLINE · PORTFOLIO Q&A"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-md transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>

            {/* Message Feed */}
            <div className="h-[270px] overflow-y-auto card-scroll p-4 bg-[#F7F6F2] dark:bg-[#0C0C0E] space-y-3">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center px-4">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-2">
                    // READY
                  </span>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Ask anything about Saksit&apos;s projects, skills, or experience.
                  </p>
                </div>
              )}

              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[84%] px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#111111] dark:bg-white text-white dark:text-[#09090B] rounded-xl rounded-br-xs font-medium"
                        : "bg-white dark:bg-[#16161A] border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl rounded-bl-xs"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {isLoading && messages[messages.length - 1]?.role === "user" && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-[#16161A] border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 rounded-xl font-mono text-xs text-zinc-400">
                    typing...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-2.5 bg-white dark:bg-[#111114] border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills..."
                className="flex-1 px-3 py-2 bg-[#F4F3EF] dark:bg-[#18181C] border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:border-[#0055FF] dark:focus:border-[#3B82F6] outline-none text-[#111111] dark:text-white placeholder:text-zinc-400 transition-colors"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-9 h-9 rounded-lg bg-[#111111] dark:bg-white text-white dark:text-[#09090B] hover:bg-[#0055FF] dark:hover:bg-[#2563EB] dark:hover:text-white disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shrink-0"
                aria-label="Send message"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="h-11 px-4 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#111111] dark:bg-white text-white dark:text-[#09090B] hover:bg-[#0055FF] dark:hover:bg-[#2563EB] dark:hover:text-white hover:border-[#0055FF] shadow-lg flex items-center gap-2 font-mono text-xs font-medium tracking-wide transition-colors cursor-pointer"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <>
            <X size={16} />
            <span>CLOSE</span>
          </>
        ) : (
          <>
            <MessageSquare size={15} />
            <span>ASK BOT</span>
          </>
        )}
      </motion.button>
    </div>
  );
}
