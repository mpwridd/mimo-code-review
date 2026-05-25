"use client";

import React from "react";

type Mode = "review" | "generate" | "explain" | "debug";

interface ModeSelectorProps {
  selected: Mode;
  onChange: (mode: Mode) => void;
}

const modes: { id: Mode; label: string; icon: string; description: string }[] = [
  {
    id: "review",
    label: "Code Review",
    icon: "🔍",
    description: "Analyze code quality, find bugs, and get improvement suggestions",
  },
  {
    id: "generate",
    label: "Generate",
    icon: "⚡",
    description: "Generate code from natural language descriptions",
  },
  {
    id: "explain",
    label: "Explain",
    icon: "📖",
    description: "Get detailed explanations of how code works",
  },
  {
    id: "debug",
    label: "Debug",
    icon: "🐛",
    description: "Identify and fix bugs in your code",
  },
];

export default function ModeSelector({ selected, onChange }: ModeSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => onChange(mode.id)}
          className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 ${
            selected === mode.id
              ? "border-accent-blue bg-dark-700 shadow-lg shadow-accent-blue/10 scale-[1.02]"
              : "border-dark-600 bg-dark-800 hover:border-dark-500 hover:bg-dark-700"
          }`}
        >
          <span className="text-2xl">{mode.icon}</span>
          <span
            className={`text-sm font-medium ${
              selected === mode.id ? "text-accent-blue" : "text-dark-300"
            }`}
          >
            {mode.label}
          </span>
          <span className="text-xs text-dark-500 text-center leading-tight hidden md:block">
            {mode.description}
          </span>
        </button>
      ))}
    </div>
  );
}

export { type Mode };
