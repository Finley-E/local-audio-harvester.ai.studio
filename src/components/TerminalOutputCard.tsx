import React, { useState } from "react";
import { Terminal, Copy, Check, Play, Trash2, Code } from "lucide-react";
import { HarvestRecord } from "../types";

interface TerminalOutputCardProps {
  records: HarvestRecord[];
  rawOutput: string;
  isScanning: boolean;
  onRunScan: () => void;
  onClear: () => void;
}

export const TerminalOutputCard: React.FC<TerminalOutputCardProps> = ({
  records,
  rawOutput,
  isScanning,
  onRunScan,
  onClear,
}) => {
  const [copied, setCopied] = useState(false);
  const [showRawText, setShowRawText] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(rawOutput || JSON.stringify(records, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-black border border-slate-800 rounded-xl p-4 font-mono text-[11px] leading-relaxed overflow-hidden flex flex-col justify-between shadow-lg h-full">
      <div className="flex justify-between items-center pb-2 border-b border-slate-900 mb-2">
        <div className="flex items-center gap-2 text-slate-400">
          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-xs font-bold text-slate-300">Terminal & Harvester Output</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRawText(!showRawText)}
            className="text-[10px] text-slate-400 hover:text-slate-200 px-2 py-0.5 rounded bg-slate-900 border border-slate-800 transition cursor-pointer"
          >
            {showRawText ? "Formatted View" : "Raw Stdout"}
          </button>

          <button
            onClick={handleCopy}
            className="text-slate-400 hover:text-slate-200 p-1 rounded hover:bg-slate-900 transition cursor-pointer"
            title="Copy Terminal Logs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={onClear}
            className="text-slate-500 hover:text-red-400 p-1 rounded hover:bg-slate-900 transition cursor-pointer"
            title="Clear Output Log"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-grow overflow-auto font-mono max-h-[160px] space-y-1.5 pr-1">
        <div className="text-slate-500 flex items-center gap-1.5">
          <span className="text-emerald-500 font-bold">$</span>
          <span>python3 harvester.py /Volumes/AudioArchive/</span>
          {isScanning && (
            <span className="inline-block w-2 h-3 bg-emerald-400 animate-pulse ml-1"></span>
          )}
        </div>

        {showRawText ? (
          <pre className="text-slate-300 whitespace-pre-wrap text-[10px] bg-slate-950 p-2 rounded border border-slate-900">
            {rawOutput || "No stdout output logged yet. Run scan to capture stdout."}
          </pre>
        ) : (
          records.map((rec, idx) => {
            const isGreen = rec.status === "GREEN";
            const jsonLine = JSON.stringify({
              path: rec.path,
              hash: rec.hash ? `${rec.hash.substring(0, 16)}...` : "",
              status: rec.status,
              isrc: rec.isrc || undefined,
              iswc: rec.iswc || undefined,
            });

            return (
              <div
                key={idx}
                className={`transition ${
                  isGreen ? "text-emerald-400/90 hover:text-emerald-300" : "text-amber-400/90 hover:text-amber-300"
                }`}
              >
                {jsonLine}
              </div>
            );
          })
        )}

        <div className="text-slate-600 animate-pulse pt-1">_</div>
      </div>

      <div className="pt-2 border-t border-slate-900 flex justify-between items-center text-[10px] text-slate-500">
        <span>Exit code: 0 (SUCCESS)</span>
        <button
          onClick={onRunScan}
          disabled={isScanning}
          className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 cursor-pointer disabled:opacity-50"
        >
          <Play className="w-3 h-3 fill-emerald-400" />
          Re-run Python Harvester
        </button>
      </div>
    </div>
  );
};
