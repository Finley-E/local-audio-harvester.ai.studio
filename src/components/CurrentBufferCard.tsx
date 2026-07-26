import React from "react";
import { Cpu, Check, Activity, Clock } from "lucide-react";

interface CurrentBufferCardProps {
  isScanning: boolean;
}

export const CurrentBufferCard: React.FC<CurrentBufferCardProps> = ({ isScanning }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between shadow-lg h-full">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-blue-400" />
          Current Buffer
        </h2>
        <span className="text-[10px] font-mono text-slate-500">PIPELINE_V3</span>
      </div>

      <div className="space-y-3 font-mono">
        <div className="flex justify-between items-center bg-slate-950/50 p-2 rounded border border-slate-800/80">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
            <span className="text-xs text-slate-300">Hashing Chunk [5MB]</span>
          </div>
          <span className="text-[10px] font-bold text-blue-400 bg-blue-950/60 border border-blue-800/40 px-1.5 py-0.5 rounded">
            PROCESSED
          </span>
        </div>

        <div className="flex justify-between items-center bg-slate-950/50 p-2 rounded border border-slate-800/80">
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${isScanning ? "bg-amber-400 animate-ping" : "bg-emerald-400"}`}></div>
            <span className="text-xs text-slate-300">Mutagen Tag Extractor</span>
          </div>
          <span
            className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
              isScanning
                ? "text-amber-400 bg-amber-950/60 border-amber-800/40"
                : "text-emerald-400 bg-emerald-950/60 border-emerald-800/40"
            }`}
          >
            {isScanning ? "ACTIVE" : "READY"}
          </span>
        </div>

        <div className="flex justify-between items-center bg-slate-950/50 p-2 rounded border border-slate-800/80">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-500"></div>
            <span className="text-xs text-slate-300">JSON Serialization</span>
          </div>
          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-1.5 py-0.5 rounded">
            COMPLETED
          </span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-800/80 flex justify-between items-center text-[10px] font-mono text-slate-500">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3 text-slate-600" />
          Chunk Speed: ~1.4ms
        </span>
        <span className="flex items-center gap-1 text-slate-400">
          <Activity className="w-3 h-3 text-emerald-500" />
          5.24 MB / Block
        </span>
      </div>
    </div>
  );
};
