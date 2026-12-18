import React from 'react'

import {
  Sparkles,
  Paperclip,
  Send,
  FileText,
  Globe,
  Plus
} from "lucide-react";

function Navbar() {
  return (
    <div>
      {/* Header */}
      <header className="flex h-[65px] shrink-0 items-center justify-between border-b border-white/[0.08] px-5 sm:px-8">

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime-400 text-black">
            <Sparkles size={19} />
          </div>

          <div>
            <h1 className="text-[17px] font-bold">
              DocuMind<span className="text-lime-400">.</span>
            </h1>
            <p className="text-[10px] text-gray-500">
              AI DOCUMENT ASSISTANT
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-lime-400/10 bg-lime-400/[0.06] px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
          <span className="text-[11px] text-lime-300">
            AI Workspace
          </span>
        </div>

      </header>
    </div>
  )
}

export default Navbar