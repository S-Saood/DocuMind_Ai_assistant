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

function LeftPanel({documents}) {
  return (
    <div>
      {/* LEFT: PDF Workspace */}
        <section className="flex min-h-0 flex-col border-b border-white/[0.08] md:border-b-0 md:border-r">

          {/* Panel Header */}
          <div className="flex h-[70px] shrink-0 items-center justify-between border-b border-white/[0.06] px-5 sm:px-7">
            <div>
              <h2 className="text-sm font-semibold">PDF Workspace</h2>
              <p className="mt-1 text-[11px] text-gray-500">
                Upload and manage your documents
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.05] text-gray-400">
              <FileText size={18} />
            </div>
          </div>

          {/* Upload Content */}
          <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-7">

            <div className="mb-5">
              <h3 className="text-sm font-medium">Upload Documents</h3>
              <p className="mt-1 text-xs text-gray-500">
                Add PDFs to your AI knowledge base.
              </p>
            </div>

            {/* Upload Area */}
            <div className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.16] bg-[#101010] p-5 text-center transition hover:border-lime-400/50 hover:bg-lime-400/[0.02]">

              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#1b1b1b] text-lime-400">
                <UploadCloud size={25} />
              </div>

              <h3 className="text-sm font-medium text-gray-200">
                Drag and drop your PDF here
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                or browse files from your device
              </p>

              <button className="mt-5 flex items-center gap-2 rounded-lg bg-lime-400 px-5 py-2.5 text-xs font-semibold text-black transition hover:bg-lime-300">
                <Plus size={15} />
                Browse Files
              </button>

              <p className="mt-4 text-[10px] text-gray-600">
                PDF only · Maximum 10 MB
              </p>
            </div>

            {/* Uploaded Documents */}
            <div className="mt-8">

              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold">
                    Uploaded Documents
                  </h3>
                  <p className="mt-1 text-[11px] text-gray-500">
                    Your knowledge base
                  </p>
                </div>

                <span className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[10px] text-gray-400">
                  {documents.length} files
                </span>
              </div>

              <div className="space-y-2">

                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#111111] p-3"
                  >

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-400/10 text-red-400">
                      <FileText size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-gray-200">
                        {doc.name}
                      </p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        {doc.size}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-full bg-lime-400/[0.08] px-2 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
                      <span className="text-[10px] text-lime-400">
                        {doc.status}
                      </span>
                    </div>

                    <button className="ml-1 text-gray-600 transition hover:text-red-400">
                      <Trash2 size={15} />
                    </button>

                  </div>
                ))}

              </div>
            </div>

            {/* Processing Info */}
            <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#111111] p-4">
              <div className="flex items-center gap-2">
                <Sparkles size={15} className="text-lime-400" />
                <p className="text-xs font-medium text-gray-300">
                  RAG Processing
                </p>
              </div>

              <p className="mt-2 text-[11px] leading-relaxed text-gray-500">
                Your PDFs will be converted into text, split into chunks,
                embedded and stored in Pinecone for semantic search.
              </p>
            </div>

          </div>
        </section>
    </div>
  )
}

export default LeftPanel