"use client";

import React from "react";

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  language?: string;
}

export default function CodeEditor({
  code,
  onChange,
  language = "javascript",
}: CodeEditorProps) {
  const lineCount = code.split("\n").length;

  return (
    <div className="relative rounded-lg overflow-hidden border border-dark-600 bg-dark-800">
      <div className="flex items-center justify-between px-4 py-2 bg-dark-700 border-b border-dark-600">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-accent-red opacity-80" />
            <div className="w-3 h-3 rounded-full bg-accent-orange opacity-80" />
            <div className="w-3 h-3 rounded-full bg-accent-green opacity-80" />
          </div>
          <span className="text-xs text-dark-400 ml-2 font-mono">
            {language}
          </span>
        </div>
        <button
          onClick={() => onChange("")}
          className="text-xs text-dark-400 hover:text-dark-200 transition-colors px-2 py-1 rounded hover:bg-dark-600"
        >
          Clear
        </button>
      </div>
      <div className="flex">
        <div className="flex flex-col py-3 px-2 bg-dark-900 text-dark-500 text-right select-none border-r border-dark-600 min-w-[3rem]">
          {Array.from({ length: Math.max(lineCount, 10) }, (_, i) => (
            <span key={i + 1} className="text-xs leading-6 font-mono">
              {i + 1}
            </span>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste your code here..."
          spellCheck={false}
          className="flex-1 bg-dark-800 text-dark-200 p-3 font-mono text-sm leading-6 resize-none focus:outline-none focus:ring-0 min-h-[300px] placeholder-dark-500"
          rows={Math.max(lineCount, 10)}
        />
      </div>
    </div>
  );
}
