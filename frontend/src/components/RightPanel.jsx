import React from "react";
import {
  Sparkles,
  UploadCloud,
  FileText,
  File,
  Send,
  Trash2,
  Plus,
  Bot,
  User,
  Paperclip,
  MessageSquare,
} from "lucide-react";

function RightPanel() {
  return (
    <div>
       {/* RIGHT: AI Chat */}
        <section className="flex min-h-0 flex-col">

          {/* Chat Header */}
          <div className="flex h-[70px] shrink-0 items-center justify-between border-b border-white/[0.06] px-5 sm:px-7">

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400">
                <Bot size={19} />
              </div>

              <div>
                <h2 className="text-sm font-semibold">AI Assistant</h2>
                <p className="mt-1 text-[10px] text-gray-500">
                  Ask questions about your PDFs
                </p>
              </div>
            </div>

            <button className="flex items-center gap-2 rounded-lg border border-white/[0.08] px-3 py-2 text-[11px] text-gray-400 transition hover:bg-white/[0.05]">
              <Plus size={14} />
              New Chat
            </button>

          </div>

          {/* Conversation */}
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-5 sm:p-7">

            {/* Welcome */}
            <div className="mx-auto mb-8 mt-5 max-w-sm text-center">

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-400/10 bg-lime-400/[0.06] text-lime-400">
                <Sparkles size={25} />
              </div>

              <h2 className="text-xl font-semibold tracking-tight">
                Ask your documents
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                Upload your PDFs and start asking questions.
                I'll find relevant information and provide answers
                with document references.
              </p>
            </div>

            {/* Example Questions */}
            <div className="mx-auto w-full max-w-md">

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-gray-600">
                Try asking
              </p>

              <div className="grid gap-2">

                {[
                  "Summarize my uploaded documents",
                  "What are the key points in this PDF?",
                  "Find important information from my documents",
                ].map((question) => (
                  <button
                    key={question}
                    className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#111111] px-4 py-3 text-left text-xs text-gray-400 transition hover:border-lime-400/30 hover:text-white"
                  >
                    {question}
                    <MessageSquare size={14} className="shrink-0 text-gray-600" />
                  </button>
                ))}

              </div>
            </div>

          </div>

          {/* Message Input */}
          <div className="shrink-0 border-t border-white/[0.06] p-4 sm:p-6">

            <div className="mx-auto max-w-2xl">

              <div className="flex items-end gap-2 rounded-xl border border-white/[0.10] bg-[#121212] p-2 transition focus-within:border-lime-400/40">

                <button className="mb-1 p-2 text-gray-500 transition hover:text-lime-400">
                  <Paperclip size={18} />
                </button>

                <textarea
                  rows="1"
                  placeholder="Ask anything about your documents..."
                  className="max-h-32 min-h-[38px] flex-1 resize-none bg-transparent px-1 py-2.5 text-xs text-white outline-none placeholder:text-gray-600"
                />

                <button className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-lime-400 text-black transition hover:bg-lime-300">
                  <Send size={16} />
                </button>

              </div>

              <p className="mt-3 text-center text-[10px] text-gray-600">
                DocuMind AI can make mistakes. Verify important information with your source documents.
              </p>

            </div>
          </div>

        </section>
    </div>
  )
}

export default RightPanel