"use client";

import React, { useState, useRef, useEffect } from "react";
import CodeEditor from "@/components/CodeEditor";
import ModeSelector, { type Mode } from "@/components/ModeSelector";
import MarkdownRenderer from "@/components/MarkdownRenderer";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Home() {
  const [code, setCode] = useState("");
  const [mode, setMode] = useState<Mode>("review");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async () => {
    if (isLoading) return;
    if (!code.trim() && !input.trim()) return;

    const userMessage = input.trim() || `Please ${mode} this code.`;
    setInput("");
    setIsLoading(true);

    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: userMessage }],
          mode,
          code: code.trim() || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") continue;

              try {
                const parsed = JSON.parse(data);
                assistantMessage += parsed.content;
                setMessages((prev) => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = {
                    role: "assistant",
                    content: assistantMessage,
                  };
                  return newMessages;
                });
              } catch {
                // Skip invalid JSON
              }
            }
          }
        }
      }
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `**Error:** ${error.message || "Failed to get response. Please try again."}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setInput("");
  };

  const getPlaceholder = () => {
    switch (mode) {
      case "review":
        return "Ask about specific aspects of the code review...";
      case "generate":
        return "Describe what code you want me to generate...";
      case "explain":
        return "Ask specific questions about the code...";
      case "debug":
        return "Describe the error or unexpected behavior...";
      default:
        return "Type your message...";
    }
  };

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Header */}
      <header className="border-b border-dark-600 bg-dark-800/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center animate-pulse-glow">
              <span className="text-lg">{"</>"}</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-dark-200">
                AI Code Assistant
              </h1>
              <p className="text-xs text-dark-400">
                Powered by Mimo V2.5 Pro
              </p>
            </div>
          </div>
          <button
            onClick={clearChat}
            className="px-4 py-2 text-sm text-dark-400 hover:text-dark-200 border border-dark-600 rounded-lg hover:bg-dark-700 transition-colors"
          >
            Clear Chat
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Mode Selector */}
        <section>
          <h2 className="text-sm font-medium text-dark-400 mb-3 uppercase tracking-wider">
            Select Mode
          </h2>
          <ModeSelector selected={mode} onChange={setMode} />
        </section>

        {/* Code Editor */}
        <section>
          <h2 className="text-sm font-medium text-dark-400 mb-3 uppercase tracking-wider">
            Code Input
          </h2>
          <CodeEditor code={code} onChange={setCode} />
        </section>

        {/* Chat Messages */}
        {messages.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-sm font-medium text-dark-400 uppercase tracking-wider">
              Analysis
            </h2>
            <div className="bg-dark-800 rounded-xl border border-dark-600 p-6 max-h-[600px] overflow-y-auto">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`mb-6 animate-fade-in ${
                    msg.role === "user"
                      ? "border-l-2 border-accent-blue pl-4"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${
                        msg.role === "user"
                          ? "bg-accent-blue/20 text-accent-blue"
                          : "bg-accent-purple/20 text-accent-purple"
                      }`}
                    >
                      {msg.role === "user" ? "You" : "Mimo V2.5 Pro"}
                    </span>
                  </div>
                  {msg.role === "assistant" ? (
                    <MarkdownRenderer content={msg.content} />
                  ) : (
                    <p className="text-dark-300">{msg.content}</p>
                  )}
                </div>
              ))}
              {isLoading &&
                messages[messages.length - 1]?.role === "user" && (
                  <div className="flex items-center gap-2 text-dark-400 animate-pulse">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-accent-blue rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-accent-blue rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="w-2 h-2 bg-accent-blue rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                    <span className="text-sm">Analyzing...</span>
                  </div>
                )}
              <div ref={messagesEndRef} />
            </div>
          </section>
        )}

        {/* Input Area */}
        <section className="sticky bottom-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSubmit()}
              placeholder={getPlaceholder()}
              disabled={isLoading}
              className="flex-1 bg-dark-800 border border-dark-600 rounded-xl px-4 py-3 text-dark-200 placeholder-dark-500 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30 transition-all disabled:opacity-50"
            />
            <button
              onClick={handleSubmit}
              disabled={isLoading || (!code.trim() && !input.trim())}
              className="px-6 py-3 bg-gradient-to-r from-accent-blue to-accent-purple text-white font-medium rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <span>Send</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </>
              )}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
