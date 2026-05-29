"use client";

import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import GlassCard from "@/components/GlassCard";
import Button from "@/components/Button";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
}

export default function RAGChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/rag/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: input }),
      });

      if (response.ok && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "",
        };

        setMessages((prev) => [...prev, assistantMessage]);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.content) {
                  assistantMessage.content += data.content;
                  setMessages((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1] = assistantMessage;
                    return updated;
                  });
                }
              } catch (e) {
                // Skip parsing errors
              }
            }
          }
        }
      }
    } catch (error) {
      console.log("[v0] Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            "Sorry, I encountered an error. Please try again later.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Sidebar />

      <main className="ml-64 p-8 flex flex-col h-screen">
        <Header
          title="RAG Chat"
          subtitle="Chat with your documents powered by AI"
        />

        {/* Chat Messages */}
        <motion.div
          className="flex-1 overflow-y-auto mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="space-y-4 pr-4">
            {messages.length === 0 ? (
              <GlassCard className="text-center py-12">
                <div className="text-4xl mb-4">💬</div>
                <p className="text-foreground-secondary mb-4">
                  Start a conversation with your documents
                </p>
                <p className="text-sm text-foreground-secondary">
                  Ask questions and get answers powered by your uploaded documents
                </p>
              </GlassCard>
            ) : (
              messages.map((message, i) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <GlassCard
                    className={`max-w-xl ${
                      message.role === "user"
                        ? "bg-gradient-to-r from-accent-primary/20 to-accent-secondary/20 border-accent-primary"
                        : "bg-surface-glass"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.content}</p>
                    {message.sources && message.sources.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-border-color">
                        <p className="text-xs text-foreground-secondary mb-2">
                          Sources:
                        </p>
                        <div className="space-y-1">
                          {message.sources.map((source, idx) => (
                            <p key={idx} className="text-xs text-accent-primary">
                              📄 {source}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </GlassCard>
                </motion.div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>
        </motion.div>

        {/* Input Form */}
        <motion.form
          onSubmit={handleSendMessage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about your documents..."
            disabled={loading}
            className="flex-1"
          />
          <Button type="submit" disabled={!input.trim() || loading}>
            {loading ? "Thinking..." : "Send"}
          </Button>
        </motion.form>
      </main>
    </div>
  );
}
