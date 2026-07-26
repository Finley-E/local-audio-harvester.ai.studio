import React, { useState } from "react";
import { HarvestRecord } from "../types";
import { X, Copy, Check, CheckCircle, AlertTriangle, Hash, Music, ShieldCheck } from "lucide-react";

interface DetailModalProps {
  record: HarvestRecord | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ record, onClose }) => {
  if (!record) return null;

  const [copiedHash, setCopiedHash] = useState(false);
  const [copiedPath, setCopiedPath] = useState(false);

  const copyToClipboard = (text: string, type: "hash" | "path") => {
    navigator.clipboard.writeText(text);
    if (type === "hash") {
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    } else {
      setCopiedPath(true);
      setTimeout(() => setCopiedPath(false), 2000);
    }
  };

  const isGreen = record.status === "GREEN";

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-xl w-full p-6 shadow-2xl relative font-sans text-slate-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4 border-b border-slate-800 pb-4">
          <div className="p-2.5 rounded-lg bg-slate-800 text-emerald-400 border border-slate-700">
            <Music className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">
              {record.title || record.path.split("/").pop()}
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Artist: <span className="text-slate-200">{record.artist || "Unknown"}</span>
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs font-mono">
          {/* Status badge */}
          <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-0.5">
                ISRC / ISWC HARVEST STATUS
              </span>
              <div className="flex items-center gap-2">
                {isGreen ? (
                  <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded text-xs font-bold tracking-wider inline-flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                    GREEN (CLEAN)
                  </span>
                ) : (
                  <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded text-xs font-bold tracking-wider inline-flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    PENDING (FLAGGED)
                  </span>
                )}
              </div>
            </div>
            <div className="text-right text-[10px] text-slate-400 max-w-[200px]">
              {isGreen
                ? "No ISRC/ISWC codes detected in Mutagen tags."
                : "ISRC or ISWC identifier detected."}
            </div>
          </div>

          {/* SHA-256 Hash */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center gap-1">
                <Hash className="w-3 h-3 text-emerald-400" />
                SHA-256 Hash (First 5MB Chunk)
              </span>
              <button
                onClick={() => copyToClipboard(record.hash, "hash")}
                className="text-slate-400 hover:text-emerald-400 text-[10px] flex items-center gap-1 transition cursor-pointer"
              >
                {copiedHash ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copiedHash ? "Copied" : "Copy Hash"}
              </button>
            </div>
            <p className="text-slate-300 font-mono break-all text-[11px] bg-black/50 p-2 rounded border border-slate-900">
              {record.hash || "N/A"}
            </p>
          </div>

          {/* File Path */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest">
                File Path
              </span>
              <button
                onClick={() => copyToClipboard(record.path, "path")}
                className="text-slate-400 hover:text-emerald-400 text-[10px] flex items-center gap-1 transition cursor-pointer"
              >
                {copiedPath ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copiedPath ? "Copied" : "Copy Path"}
              </button>
            </div>
            <p className="text-slate-300 font-mono break-all text-[11px] bg-black/50 p-2 rounded border border-slate-900">
              {record.path}
            </p>
          </div>

          {/* Extracted Metadata Grid */}
          <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block">ISRC Tag</span>
              <span className="text-slate-200 font-bold">
                {record.isrc ? record.isrc : <span className="text-slate-600 font-normal">None</span>}
              </span>
            </div>

            <div>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block">ISWC Tag</span>
              <span className="text-slate-200 font-bold">
                {record.iswc ? record.iswc : <span className="text-slate-600 font-normal">None</span>}
              </span>
            </div>

            <div>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Track Title</span>
              <span className="text-slate-300">
                {record.title || <span className="text-slate-600">Untagged</span>}
              </span>
            </div>

            <div>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Artist Name</span>
              <span className="text-slate-300">
                {record.artist || <span className="text-slate-600">Untagged</span>}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-mono font-medium rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
