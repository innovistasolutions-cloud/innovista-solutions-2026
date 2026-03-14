import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Minimize2, Bot } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Streamdown } from "streamdown";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const WELCOME_MESSAGE: Message = {
  role: "assistant",
  content: `Hey — I'm **Nova**, Innovista's Lead Operations Specialist.

I've helped car wash operators across Southern California recover hundreds of thousands in lost revenue. I know the patterns: churn spikes, flat capture rates, throughput bottlenecks.

What's the biggest operational challenge you're dealing with right now?`,
};

const SUGGESTED_QUESTIONS = [
  "How do I reduce membership churn?",
  "What's a good member capture rate?",
  "How do I increase cars per hour?",
  "What is a Site Performance Audit?",
];

export default function NovaChat() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { isAuthenticated } = useAuth();

  const chatMutation = trpc.nova.chat.useMutation();

  useEffect(() => {
    if (open && !minimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, minimized]);

  useEffect(() => {
    if (open && !minimized) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open, minimized]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    setShowSuggestions(false);

    const userMsg: Message = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
        const result = await chatMutation.mutateAsync({
          messages: newMessages.map((m) => ({ role: m.role, content: String(m.content) })),
        });
      setMessages([...newMessages, { role: "assistant", content: String(result.content) }]);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: "I'm having a connection issue. Try again in a moment — or reach out directly at info@innovistasolutions.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] shadow-[0_0_24px_oklch(78%_0.17_196/0.5)] flex items-center justify-center hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-[oklch(78%_0.17_196)] focus:ring-offset-2 focus:ring-offset-[oklch(13%_0.055_242)]"
        aria-label="Open Nova AI chat assistant"
      >
        <MessageCircle size={24} className="text-[oklch(13%_0.055_242)]" aria-hidden="true" />
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 w-[360px] rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.5)] border border-[oklch(78%_0.17_196/0.2)] flex flex-col transition-all duration-200 ${
        minimized ? "h-14" : "h-[520px]"
      }`}
      role="dialog"
      aria-label="Nova AI chat"
      aria-modal="true"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-[oklch(18%_0.07_242)] to-[oklch(20%_0.08_242)] border-b border-white/8 px-4 py-3 flex items-center gap-3 flex-shrink-0">
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center">
            <Bot size={18} className="text-[oklch(13%_0.055_242)]" aria-hidden="true" />
          </div>
          <span
            className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[oklch(68%_0.22_145)] border-2 border-[oklch(18%_0.07_242)]"
            aria-label="Online"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold text-sm leading-none">Nova</p>
          <p className="text-[oklch(78%_0.17_196)] text-xs mt-0.5">Operations Specialist · Innovista</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMinimized(!minimized)}
            className="w-7 h-7 rounded-lg hover:bg-white/8 flex items-center justify-center transition-colors focus:outline-none focus:ring-1 focus:ring-white/30"
            aria-label={minimized ? "Expand chat" : "Minimize chat"}
          >
            <Minimize2 size={14} className="text-white/60" aria-hidden="true" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="w-7 h-7 rounded-lg hover:bg-white/8 flex items-center justify-center transition-colors focus:outline-none focus:ring-1 focus:ring-white/30"
            aria-label="Close chat"
          >
            <X size={14} className="text-white/60" aria-hidden="true" />
          </button>
        </div>
      </div>

      {!minimized && (
        <>
          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-[oklch(15%_0.06_242)]"
            role="log"
            aria-live="polite"
            aria-label="Chat messages"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} gap-2`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center flex-shrink-0 mt-0.5" aria-hidden="true">
                    <Bot size={14} className="text-[oklch(13%_0.055_242)]" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] text-[oklch(13%_0.055_242)] font-medium rounded-br-sm"
                      : "bg-[oklch(20%_0.07_242)] text-white/85 rounded-bl-sm border border-white/6"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <Streamdown>{msg.content}</Streamdown>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-start gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <Bot size={14} className="text-[oklch(13%_0.055_242)]" />
                </div>
                <div className="bg-[oklch(20%_0.07_242)] rounded-2xl rounded-bl-sm px-4 py-3 border border-white/6" aria-label="Nova is typing">
                  <div className="flex gap-1.5" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-[oklch(78%_0.17_196)] animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Suggested questions */}
            {showSuggestions && messages.length === 1 && (
              <div className="space-y-2 pt-1">
                <p className="text-white/35 text-xs px-1">Quick questions:</p>
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="block w-full text-left text-xs text-white/70 bg-[oklch(20%_0.07_242)] hover:bg-[oklch(78%_0.17_196/0.1)] hover:text-[oklch(78%_0.17_196)] border border-white/8 hover:border-[oklch(78%_0.17_196/0.3)] rounded-xl px-3.5 py-2.5 transition-all"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Auth prompt for non-logged-in users after 3 messages */}
            {!isAuthenticated && messages.length >= 5 && (
              <div className="bg-[oklch(78%_0.17_196/0.08)] border border-[oklch(78%_0.17_196/0.2)] rounded-xl p-3 text-center">
                <p className="text-white/70 text-xs mb-2">Sign in to save your conversation and access the Client Portal.</p>
                <a
                  href={getLoginUrl()}
                  className="inline-block text-xs font-bold text-[oklch(13%_0.055_242)] bg-gradient-to-r from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] px-3 py-1.5 rounded-lg"
                >
                  Sign In
                </a>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="bg-[oklch(18%_0.07_242)] border-t border-white/8 p-3 flex-shrink-0">
            <div className="flex items-center gap-2 bg-[oklch(22%_0.07_242)] rounded-xl border border-white/10 focus-within:border-[oklch(78%_0.17_196/0.5)] transition-colors px-3 py-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Nova about your operation..."
                className="flex-1 bg-transparent text-white text-sm placeholder-white/30 focus:outline-none"
                aria-label="Message to Nova"
                disabled={loading}
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                className="w-7 h-7 rounded-lg bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 transition-transform focus:outline-none focus:ring-1 focus:ring-[oklch(78%_0.17_196)]"
                aria-label="Send message"
              >
                <Send size={13} className="text-[oklch(13%_0.055_242)]" aria-hidden="true" />
              </button>
            </div>
            <p className="text-white/25 text-[0.6rem] text-center mt-2">
              Nova is an AI assistant. For complex engagements,{" "}
              <a href="/contact" className="underline hover:text-white/50 transition-colors">
                speak with our team
              </a>.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
