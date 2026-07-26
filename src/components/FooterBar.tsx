import React, { useState, useEffect } from "react";

export const FooterBar: React.FC = () => {
  const [mem, setMem] = useState("42.4MB");
  const [cpu, setCpu] = useState("1.2%");

  useEffect(() => {
    const interval = setInterval(() => {
      setMem((41.8 + Math.random() * 2.5).toFixed(1) + "MB");
      setCpu((0.8 + Math.random() * 1.5).toFixed(1) + "%");
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-slate-500 border-t border-slate-800 pt-3 gap-2">
      <div className="flex gap-4">
        <span>MEM_USAGE: <span className="text-slate-300">{mem}</span></span>
        <span>CPU_LOAD: <span className="text-slate-300">{cpu}</span></span>
        <span>IO_WAIT: <span className="text-slate-300">0.1ms</span></span>
      </div>
      <div className="flex items-center gap-2 uppercase tracking-wider">
        <span className="text-emerald-400 font-semibold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          ONLINE
        </span>
        <span className="text-slate-700">|</span>
        <span className="text-slate-400">Node: local-harvester-01</span>
      </div>
    </footer>
  );
};
