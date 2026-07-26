import React, { useState } from "react";
import { X, Copy, Check, Download, FileCode, Terminal } from "lucide-react";

interface CodeViewerModalProps {
  code: string;
  onClose: () => void;
}

export const CodeViewerModal: React.FC<CodeViewerModalProps> = ({ code, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/x-python" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "harvester.py";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const lines = code.split("\n");

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-4xl w-full h-[85vh] flex flex-col shadow-2xl relative font-sans text-slate-200">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-950 rounded-t-xl flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FileCode className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-sm font-bold font-mono text-white">harvester.py</h3>
              <p className="text-[10px] text-slate-500 font-mono">
                Python 3.11 • Mutagen & SHA-256 (5MB Chunk) Harvester
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-2.5 py-1 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied!" : "Copy Code"}</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1 px-2.5 py-1 text-xs font-mono rounded bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download harvester.py</span>
            </button>

            <button
              onClick={onClose}
              className="text-slate-500 hover:text-slate-300 p-1.5 rounded-lg hover:bg-slate-800 transition cursor-pointer ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Code Content View */}
        <div className="flex-grow overflow-auto p-4 bg-black font-mono text-xs leading-relaxed text-slate-300">
          <div className="table w-full">
            {lines.map((line, idx) => (
              <div key={idx} className="table-row hover:bg-slate-900/60 transition">
                <span className="table-cell select-none text-right pr-4 text-slate-600 w-12 text-[10px]">
                  {idx + 1}
                </span>
                <span className="table-cell whitespace-pre font-mono text-[11px] text-slate-200">
                  {line}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-800 bg-slate-950 rounded-b-xl flex justify-between items-center text-[10px] font-mono text-slate-500">
          <span>Target Runtime: Python 3.11</span>
          <span>Status rule: GREEN if no ISRC/ISWC else PENDING</span>
        </div>
      </div>
    </div>
  );
};
