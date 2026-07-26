import React from "react";
import { ScanStats } from "../types";
import { CheckCircle, AlertTriangle, FileAudio } from "lucide-react";

interface ScanningSummaryCardProps {
  stats: ScanStats;
}

export const ScanningSummaryCard: React.FC<ScanningSummaryCardProps> = ({ stats }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between shadow-lg h-full">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
          <FileAudio className="w-3.5 h-3.5 text-emerald-400" />
          Scanning Summary
        </h2>
        <span className="text-[10px] font-mono text-slate-500">INDEX_METRICS</span>
      </div>

      <div className="my-2">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-4xl font-bold text-white tracking-tight font-mono">
              {stats.totalFiles.toLocaleString()}
            </div>
            <div className="text-[10px] text-slate-500 uppercase mt-1 tracking-wider font-mono">
              Files Indexed
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-emerald-500 font-mono">
              {stats.greenPercentage}%
            </div>
            <div className="text-[10px] text-slate-500 uppercase mt-1 tracking-wider font-mono">
              Green Status
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 h-2 rounded-full mt-4 overflow-hidden flex">
          <div
            className="bg-emerald-500 h-full transition-all duration-500"
            style={{ width: `${stats.greenPercentage}%` }}
          ></div>
          <div
            className="bg-amber-500 h-full transition-all duration-500"
            style={{ width: `${100 - stats.greenPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Breakdowns */}
      <div className="grid grid-cols-2 gap-2 mt-2 pt-3 border-t border-slate-800/80 font-mono text-[11px]">
        <div className="flex items-center gap-1.5 bg-slate-950/60 p-2 rounded border border-slate-800">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <div>
            <div className="text-slate-200 font-bold">{stats.greenCount}</div>
            <div className="text-[9px] text-slate-500">No ISRC/ISWC</div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950/60 p-2 rounded border border-slate-800">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <div>
            <div className="text-slate-200 font-bold">{stats.pendingCount}</div>
            <div className="text-[9px] text-slate-500">Flagged Codes</div>
          </div>
        </div>
      </div>
    </div>
  );
};
