import React from "react";
import { Sliders, Code, FileText, CheckCircle2 } from "lucide-react";

interface ScannerConfigCardProps {
  onOpenCode: () => void;
}

export const ScannerConfigCard: React.FC<ScannerConfigCardProps> = ({ onOpenCode }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between shadow-lg h-full">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
          <Sliders className="w-3.5 h-3.5 text-emerald-400" />
          Scanner Config
        </h2>
        <button
          onClick={onOpenCode}
          className="text-[10px] font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded cursor-pointer transition"
        >
          <Code className="w-3 h-3" />
          View Python Code
        </button>
      </div>

      <div className="grid grid-cols-2 gap-y-2.5 text-[11px] font-mono">
        <div className="text-slate-500">Python Version:</div>
        <div className="text-slate-200 font-semibold flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          3.11.4
        </div>

        <div className="text-slate-500">Library:</div>
        <div className="text-slate-300">mutagen 1.46</div>

        <div className="text-slate-500">Hash Algo:</div>
        <div className="text-slate-300">SHA-256</div>

        <div className="text-slate-500">Chunk Limit:</div>
        <div className="text-slate-300">5,242,880 B (5MB)</div>

        <div className="text-slate-500">Extensions:</div>
        <div className="text-slate-300 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 inline-block text-[10px]">
          .mp3, .wav, .flac
        </div>

        <div className="text-slate-500">Status Rule:</div>
        <div className="text-emerald-400 text-[10px]">GREEN (No ISRC/ISWC)</div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-800 text-[10px] font-mono text-slate-500 flex justify-between items-center">
        <span>Script: harvester.py</span>
        <span className="text-slate-400">SHA256 5MB Standard</span>
      </div>
    </div>
  );
};
