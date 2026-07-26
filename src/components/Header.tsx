import React, { useState, useEffect } from "react";
import { Terminal, Play, RefreshCw, Code, PlusCircle } from "lucide-react";

interface HeaderProps {
  isScanning: boolean;
  onRunScan: () => void;
  onOpenCode: () => void;
  onOpenAddModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isScanning,
  onRunScan,
  onOpenCode,
  onOpenAddModal,
}) => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toTimeString().split(" ")[0] + "." + String(now.getMilliseconds()).padStart(3, "0"));
    };
    updateTime();
    const interval = setInterval(updateTime, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-800 pb-4 gap-4">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            LOCAL <span className="text-emerald-500">HARVESTER</span>
          </h1>
          <span className="text-xs font-mono bg-slate-800 border border-slate-700/60 px-2 py-0.5 rounded text-slate-400">
            v3.11.0-STABLE
          </span>
        </div>
        <p className="text-slate-400 text-xs mt-1">
          Python 3.11 Filesystem Audio Indexer & ISRC/ISWC Tag Status Verifier
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
          title="Simulate custom audio metadata input"
        >
          <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span>+ Add Audio Tag</span>
        </button>

        <button
          onClick={onOpenCode}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
          title="View harvester.py source code"
        >
          <Code className="w-3.5 h-3.5 text-blue-400" />
          <span>harvester.py</span>
        </button>

        <button
          onClick={onRunScan}
          disabled={isScanning}
          className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-semibold rounded bg-emerald-600 hover:bg-emerald-500 text-slate-950 transition cursor-pointer disabled:opacity-50"
        >
          {isScanning ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-slate-950" />
          )}
          <span>{isScanning ? "SCANNING..." : "RUN SCAN"}</span>
        </button>

        <div className="hidden sm:flex gap-6 text-right border-l border-slate-800 pl-4 ml-1">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-0.5 font-mono">
              Scanner Status
            </div>
            <div className="flex items-center gap-1.5 font-mono text-xs text-emerald-400 font-medium">
              <div
                className={`w-2 h-2 rounded-full ${
                  isScanning ? "bg-amber-400 animate-ping" : "bg-emerald-500 animate-pulse"
                }`}
              ></div>
              {isScanning ? "EXECUTING_PYTHON" : "ACTIVE_SCANNING"}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-0.5 font-mono">
              System Time
            </div>
            <div className="font-mono text-xs text-slate-300 min-w-[90px]">{time || "14:22:09.412"}</div>
          </div>
        </div>
      </div>
    </header>
  );
};
