import React, { useState } from "react";
import { HarvestRecord } from "../types";
import { X, Plus, Music, Sparkles } from "lucide-react";

interface AddTestFileModalProps {
  onAddRecord: (record: HarvestRecord) => void;
  onClose: () => void;
}

export const AddTestFileModal: React.FC<AddTestFileModalProps> = ({ onAddRecord, onClose }) => {
  const [filename, setFilename] = useState("unreleased_session_v2.wav");
  const [folder, setFolder] = useState("/Volumes/AudioArchive/2026_Studio/");
  const [title, setTitle] = useState("Unreleased Studio Jam");
  const [artist, setArtist] = useState("Subtle Frequencies");
  const [isrc, setIsrc] = useState("");
  const [iswc, setIswc] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const path = `${folder.endsWith("/") ? folder : folder + "/"}${filename}`;

    // Compute mock SHA-256 string for demo
    const randomHex = Array.from({ length: 64 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join("");

    const hasCodes = bool(isrc.trim() || iswc.trim());
    const status: "GREEN" | "PENDING" = hasCodes ? "PENDING" : "GREEN";

    const newRec: HarvestRecord = {
      path,
      hash: randomHex,
      status,
      title: title.trim(),
      artist: artist.trim(),
      isrc: isrc.trim(),
      iswc: iswc.trim(),
    };

    onAddRecord(newRec);
    onClose();
  };

  function bool(val: any): boolean {
    return Boolean(val);
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-lg w-full p-6 shadow-2xl relative font-sans text-slate-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4 border-b border-slate-800 pb-3">
          <div className="p-2.5 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800">
            <Music className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Add Test Audio File Record
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Test harvester ISRC/ISWC status classification
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 font-mono text-xs">
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2">
              <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1">
                Folder Directory
              </label>
              <input
                type="text"
                value={folder}
                onChange={(e) => setFolder(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded p-2 focus:outline-none focus:border-slate-600"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1">
                Filename (.wav/.mp3)
              </label>
              <input
                type="text"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded p-2 focus:outline-none focus:border-slate-600"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1">
                Track Title Tag
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded p-2 focus:outline-none focus:border-slate-600"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1">
                Artist Name Tag
              </label>
              <input
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded p-2 focus:outline-none focus:border-slate-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 bg-slate-950/60 p-3 rounded border border-slate-800">
            <div>
              <label className="block text-[10px] text-amber-400/90 uppercase tracking-wider mb-1">
                ISRC Tag (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. USX9Y2600001"
                value={isrc}
                onChange={(e) => setIsrc(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-amber-300 rounded p-2 focus:outline-none focus:border-amber-700"
              />
            </div>
            <div>
              <label className="block text-[10px] text-blue-400/90 uppercase tracking-wider mb-1">
                ISWC Tag (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. T-034524681-1"
                value={iswc}
                onChange={(e) => setIswc(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-blue-300 rounded p-2 focus:outline-none focus:border-blue-700"
              />
            </div>
          </div>

          <div className="p-2.5 bg-slate-950 rounded border border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
            <span>Resulting Status:</span>
            <span
              className={`font-bold px-2 py-0.5 rounded ${
                isrc.trim() || iswc.trim()
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              }`}
            >
              {isrc.trim() || iswc.trim() ? "PENDING (Flagged)" : "GREEN (Clean)"}
            </span>
          </div>

          <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-mono font-bold rounded bg-emerald-600 hover:bg-emerald-500 text-slate-950 transition cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
              Add Audio Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
