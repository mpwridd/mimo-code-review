"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      className="prose prose-invert max-w-none"
      components={{
        code({ node, inline, className, children, ...props }: any) {
          const match = /language-(\w+)/.exec(className || "");
          const language = match ? match[1] : "";

          if (!inline && language) {
            return (
              <div className="relative group my-4">
                <div className="flex items-center justify-between bg-dark-700 px-4 py-2 rounded-t-lg border border-dark-600 border-b-0">
                  <span className="text-xs text-dark-400 font-mono">
                    {language}
                  </span>
                  <button
                    onClick={() =>
                      navigator.clipboard.writeText(
                        String(children).replace(/\n$/, "")
                      )
                    }
                    className="text-xs text-dark-400 hover:text-accent-blue transition-colors opacity-0 group-hover:opacity-100"
                  >
                    Copy
                  </button>
                </div>
                <SyntaxHighlighter
                  style={oneDark}
                  language={language}
                  PreTag="div"
                  customStyle={{
                    margin: 0,
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: 0,
                    backgroundColor: "#161b22",
                    border: "1px solid #30363d",
                    borderTop: "none",
                    padding: "1rem",
                  }}
                  {...props}
                >
                  {String(children).replace(/\n$/, "")}
                </SyntaxHighlighter>
              </div>
            );
          }

          return (
            <code
              className="bg-dark-700 text-accent-purple px-1.5 py-0.5 rounded text-sm font-mono"
              {...props}
            >
              {children}
            </code>
          );
        },
        h1({ children }) {
          return (
            <h1 className="text-2xl font-bold text-dark-200 mb-4 mt-6">
              {children}
            </h1>
          );
        },
        h2({ children }) {
          return (
            <h2 className="text-xl font-semibold text-dark-200 mb-3 mt-5 border-b border-dark-600 pb-2">
              {children}
            </h2>
          );
        },
        h3({ children }) {
          return (
            <h3 className="text-lg font-medium text-accent-blue mb-2 mt-4">
              {children}
            </h3>
          );
        },
        ul({ children }) {
          return <ul className="list-disc list-inside space-y-1 my-3 text-dark-300">{children}</ul>;
        },
        ol({ children }) {
          return <ol className="list-decimal list-inside space-y-1 my-3 text-dark-300">{children}</ol>;
        },
        li({ children }) {
          return <li className="text-dark-300 leading-relaxed">{children}</li>;
        },
        p({ children }) {
          return <p className="text-dark-300 leading-relaxed my-2">{children}</p>;
        },
        strong({ children }) {
          return <strong className="text-dark-200 font-semibold">{children}</strong>;
        },
        em({ children }) {
          return <em className="text-accent-purple italic">{children}</em>;
        },
        blockquote({ children }) {
          return (
            <blockquote className="border-l-4 border-accent-blue pl-4 my-4 text-dark-400 italic bg-dark-800 py-2 pr-4 rounded-r">
              {children}
            </blockquote>
          );
        },
        a({ href, children }) {
          return (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-blue hover:underline"
            >
              {children}
            </a>
          );
        },
        hr() {
          return <hr className="border-dark-600 my-6" />;
        },
        table({ children }) {
          return (
            <div className="overflow-x-auto my-4">
              <table className="min-w-full border border-dark-600 rounded-lg overflow-hidden">
                {children}
              </table>
            </div>
          );
        },
        th({ children }) {
          return (
            <th className="bg-dark-700 px-4 py-2 text-left text-dark-200 font-semibold border-b border-dark-600">
              {children}
            </th>
          );
        },
        td({ children }) {
          return (
            <td className="px-4 py-2 border-b border-dark-600 text-dark-300">
              {children}
            </td>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
