import React, { useState } from "react";
import { HarvestRecord, StatusFilter } from "../types";
import { Search, Filter, Download, CheckCircle, AlertTriangle, Info, ExternalLink } from "lucide-react";

interface HarvestResultsTableProps {
  records: HarvestRecord[];
  onSelectRecord: (record: HarvestRecord) => void;
  activeDirectory: string;
}

export const HarvestResultsTable: React.FC<HarvestResultsTableProps> = ({
  records,
  onSelectRecord,
  activeDirectory,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");

  const filtered = records.filter((rec) => {
    const matchesFilter =
      statusFilter === "ALL" ? true : rec.status === statusFilter;
    const matchesSearch =
      !searchTerm ||
      rec.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.hash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.isrc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.iswc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(records, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `harvester_output_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full shadow-lg">
      {/* Top Section */}
      <div className="p-3.5 border-b border-slate-800 bg-slate-900/90 flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300">
            Live Harvest Results
          </h2>
          <span className="text-[11px] font-mono bg-slate-800 text-emerald-400 border border-slate-700/50 px-2 py-0.5 rounded-full">
            {filtered.length} {filtered.length === 1 ? "file" : "files"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search path, hash, artist..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 rounded pl-8 pr-3 py-1 focus:outline-none focus:border-slate-600 w-48 sm:w-56"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex bg-slate-950 border border-slate-800 rounded p-0.5 font-mono text-[10px]">
            <button
              onClick={() => setStatusFilter("ALL")}
              className={`px-2 py-0.5 rounded transition ${
                statusFilter === "ALL"
                  ? "bg-slate-800 text-white font-semibold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              ALL
            </button>
            <button
              onClick={() => setStatusFilter("GREEN")}
              className={`px-2 py-0.5 rounded transition flex items-center gap-1 ${
                statusFilter === "GREEN"
                  ? "bg-emerald-950 text-emerald-400 border border-emerald-800/50 font-semibold"
                  : "text-slate-400 hover:text-emerald-400"
              }`}
            >
              <CheckCircle className="w-2.5 h-2.5" />
              GREEN
            </button>
            <button
              onClick={() => setStatusFilter("PENDING")}
              className={`px-2 py-0.5 rounded transition flex items-center gap-1 ${
                statusFilter === "PENDING"
                  ? "bg-amber-950 text-amber-400 border border-amber-800/50 font-semibold"
                  : "text-slate-400 hover:text-amber-400"
              }`}
            >
              <AlertTriangle className="w-2.5 h-2.5" />
              PENDING
            </button>
          </div>

          {/* Export button */}
          <button
            onClick={exportJSON}
            className="p-1.2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800 rounded transition cursor-pointer"
            title="Export Records to JSON"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Directory path bar */}
      <div className="px-3.5 py-1.5 bg-slate-950/70 border-b border-slate-800/80 text-[10px] font-mono text-slate-500 flex justify-between items-center">
        <span className="truncate">DIRECTORY: <span className="text-slate-400">{activeDirectory}</span></span>
        <span className="text-slate-600 hidden sm:inline">Rule: GREEN if no ISRC & ISWC, PENDING if code exists</span>
      </div>

      {/* Table Container */}
      <div className="flex-grow overflow-auto min-h-[220px]">
        {filtered.length === 0 ? (
          <div className="h-full min-h-[180px] flex flex-col items-center justify-center p-6 text-center text-slate-500 font-mono text-xs">
            <Info className="w-6 h-6 mb-2 text-slate-600" />
            <p>No audio records found matching query.</p>
            <p className="text-[10px] text-slate-600 mt-1">Try clearing filters or click "Run Scan" above.</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="text-[10px] font-mono uppercase text-slate-500 bg-slate-900/80 sticky top-0 z-10 border-b border-slate-800">
              <tr>
                <th className="p-2.5 border-b border-slate-800">File Path / Title</th>
                <th className="p-2.5 border-b border-slate-800">Artist</th>
                <th className="p-2.5 border-b border-slate-800">SHA-256 (5MB)</th>
                <th className="p-2.5 border-b border-slate-800">ISRC / ISWC</th>
                <th className="p-2.5 border-b border-slate-800 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="text-xs font-mono">
              {filtered.map((record, index) => {
                const isGreen = record.status === "GREEN";
                return (
                  <tr
                    key={index}
                    onClick={() => onSelectRecord(record)}
                    className="border-b border-slate-800/50 hover:bg-slate-800/40 cursor-pointer transition group"
                  >
                    <td className="p-2.5 text-slate-300 max-w-[220px] truncate">
                      <div className="font-medium text-slate-200 group-hover:text-emerald-400 transition flex items-center gap-1.5">
                        <span className="truncate">{record.path.split("/").pop()}</span>
                        <ExternalLink className="w-3 h-3 text-slate-600 opacity-0 group-hover:opacity-100 transition shrink-0" />
                      </div>
                      {record.title && (
                        <div className="text-[10px] text-slate-500 truncate">
                          "{record.title}"
                        </div>
                      )}
                    </td>

                    <td className="p-2.5 text-slate-400 max-w-[120px] truncate">
                      {record.artist || <span className="text-slate-600 italic">Unknown</span>}
                    </td>

                    <td className="p-2.5 text-slate-500 font-mono text-[11px] max-w-[130px] truncate">
                      {record.hash ? `${record.hash.substring(0, 16)}...` : "—"}
                    </td>

                    <td className="p-2.5 text-[10px]">
                      {record.isrc || record.iswc ? (
                        <div className="space-y-0.5">
                          {record.isrc && (
                            <div className="text-amber-400/90 font-mono">
                              ISRC: {record.isrc}
                            </div>
                          )}
                          {record.iswc && (
                            <div className="text-blue-400/90 font-mono">
                              ISWC: {record.iswc}
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-slate-600 italic">None</span>
                      )}
                    </td>

                    <td className="p-2.5 text-center">
                      {isGreen ? (
                        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider inline-flex items-center gap-1">
                          <CheckCircle className="w-2.5 h-2.5" />
                          GREEN
                        </span>
                      ) : (
                        <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider inline-flex items-center gap-1">
                          <AlertTriangle className="w-2.5 h-2.5" />
                          PENDING
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
