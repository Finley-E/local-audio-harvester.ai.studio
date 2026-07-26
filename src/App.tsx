import React, { useState, useEffect } from "react";
import { HarvestRecord, ScanStats } from "./types";
import { Header } from "./components/Header";
import { HarvestResultsTable } from "./components/HarvestResultsTable";
import { ScanningSummaryCard } from "./components/ScanningSummaryCard";
import { CurrentBufferCard } from "./components/CurrentBufferCard";
import { TerminalOutputCard } from "./components/TerminalOutputCard";
import { ScannerConfigCard } from "./components/ScannerConfigCard";
import { DetailModal } from "./components/DetailModal";
import { CodeViewerModal } from "./components/CodeViewerModal";
import { AddTestFileModal } from "./components/AddTestFileModal";
import { FooterBar } from "./components/FooterBar";

const INITIAL_MOCK_RECORDS: HarvestRecord[] = [
  {
    path: "/Volumes/AudioArchive/2026_Archive/master_v1_final.wav",
    hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    status: "GREEN",
    title: "Master Studio Mix V1",
    artist: "Acoustic Elements",
    isrc: "",
    iswc: "",
  },
  {
    path: "/Volumes/AudioArchive/2026_Archive/midnight_drive_radio.mp3",
    hash: "f827d002b8d002e8a1f827d002b8d002e8a1f827d002b8d002e8a1f827d002b8",
    status: "PENDING",
    title: "Midnight Drive",
    artist: "Synthwave Collective",
    isrc: "USX9Y2600001",
    iswc: "",
  },
  {
    path: "/Volumes/AudioArchive/2026_Archive/synth_loop_34.flac",
    hash: "9a117b3c2e117b3c2e9a117b3c2e117b3c2e9a117b3c2e9a117b3c2e9a117b3c",
    status: "GREEN",
    title: "Analog Pulse Loop 34",
    artist: "Modular Beats",
    isrc: "",
    iswc: "",
  },
  {
    path: "/Volumes/AudioArchive/2026_Archive/vocal_hook_dry.wav",
    hash: "bc891a027bc891a027bc891a027bc891a027bc891a027bc891a027bc891a027b",
    status: "GREEN",
    title: "Dry Vocal Stems",
    artist: "Aura Solo",
    isrc: "",
    iswc: "",
  },
  {
    path: "/Volumes/AudioArchive/2026_Archive/unreleased_banger.flac",
    hash: "d44e55f1d44e55f1d44e55f1d44e55f1d44e55f1d44e55f1d44e55f1d44e55f1",
    status: "PENDING",
    title: "Acoustic Drift",
    artist: "Solar Trio",
    isrc: "GBAYE0601234",
    iswc: "T-034524681-1",
  },
];

export default function App() {
  const [records, setRecords] = useState<HarvestRecord[]>(INITIAL_MOCK_RECORDS);
  const [rawOutput, setRawOutput] = useState<string>("");
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [selectedRecord, setSelectedRecord] = useState<HarvestRecord | null>(null);
  const [codeModalOpen, setCodeModalOpen] = useState<boolean>(false);
  const [addModalOpen, setAddModalOpen] = useState<boolean>(false);
  const [codeContent, setCodeContent] = useState<string>("");
  const [activeDirectory, setActiveDirectory] = useState<string>("/Volumes/AudioArchive/2026_Archive/");

  // Load harvester.py code from backend endpoint
  useEffect(() => {
    fetch("/api/harvester/code")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.code) {
          setCodeContent(data.code);
        }
      })
      .catch(() => {
        // Fallback default
      });
  }, []);

  const runPythonScan = async () => {
    setIsScanning(true);
    try {
      const response = await fetch("/api/harvester/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folderPath: "" }),
      });
      const data = await response.json();
      if (data.rawOutput) {
        setRawOutput(data.rawOutput);
      }
      if (data.records && data.records.length > 0) {
        setRecords(data.records);
      }
    } catch (err: any) {
      console.error("Scan trigger error:", err);
    } finally {
      setIsScanning(false);
    }
  };

  const handleAddRecord = (newRec: HarvestRecord) => {
    setRecords((prev) => [newRec, ...prev]);
  };

  const handleClearOutput = () => {
    setRawOutput("");
  };

  // Compute stats
  const totalFiles = records.length;
  const greenCount = records.filter((r) => r.status === "GREEN").length;
  const pendingCount = totalFiles - greenCount;
  const greenPercentage = totalFiles > 0 ? Math.round((greenCount / totalFiles) * 100) : 100;

  const stats: ScanStats = {
    totalFiles,
    greenCount,
    pendingCount,
    greenPercentage,
    avgHashTimeMs: 1.4,
  };

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-200 font-sans p-3 sm:p-5 md:p-6 flex flex-col gap-4">
      {/* Top Header */}
      <Header
        isScanning={isScanning}
        onRunScan={runPythonScan}
        onOpenCode={() => setCodeModalOpen(true)}
        onOpenAddModal={() => setAddModalOpen(true)}
      />

      {/* Bento Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-grow">
        {/* Main Results Table (Large Centerpiece - 8 cols) */}
        <div className="lg:col-span-8 lg:row-span-2 min-h-[360px]">
          <HarvestResultsTable
            records={records}
            onSelectRecord={(rec) => setSelectedRecord(rec)}
            activeDirectory={activeDirectory}
          />
        </div>

        {/* Scanning Summary Card (4 cols) */}
        <div className="lg:col-span-4 h-full min-h-[200px]">
          <ScanningSummaryCard stats={stats} />
        </div>

        {/* Current Processing Buffer Card (4 cols) */}
        <div className="lg:col-span-4 h-full min-h-[200px]">
          <CurrentBufferCard isScanning={isScanning} />
        </div>

        {/* Terminal / Console Log (8 cols) */}
        <div className="lg:col-span-8 min-h-[220px]">
          <TerminalOutputCard
            records={records}
            rawOutput={rawOutput}
            isScanning={isScanning}
            onRunScan={runPythonScan}
            onClear={handleClearOutput}
          />
        </div>

        {/* Scanner Config Card (4 cols) */}
        <div className="lg:col-span-4 min-h-[220px]">
          <ScannerConfigCard onOpenCode={() => setCodeModalOpen(true)} />
        </div>
      </div>

      {/* Footer Status Bar */}
      <FooterBar />

      {/* Inspector Modal */}
      <DetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
      />

      {/* harvester.py Code Viewer Modal */}
      {codeModalOpen && (
        <CodeViewerModal
          code={codeContent}
          onClose={() => setCodeModalOpen(false)}
        />
      )}

      {/* Add Test File Record Modal */}
      {addModalOpen && (
        <AddTestFileModal
          onAddRecord={handleAddRecord}
          onClose={() => setAddModalOpen(false)}
        />
      )}
    </div>
  );
}
