"use client";

import { useState } from "react";
import ModelSelector from "./components/ModelSelector";
import ComplaintForm from "./components/ComplaintForm";
import DiagnoseResult from "./components/DiagnoseResult";
import { DiagnosisResult } from "./types/diagnosis";
import { Wrench, Zap, Shield } from "lucide-react";

export default function Home() {
  const [selectedMotor, setSelectedMotor] = useState("");
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDiagnose = async (complaint: string) => {
    if (!selectedMotor) return;
    setLoading(true);
    setError("");
    setResult(null);

    const systemPrompt = `Kamu adalah mekanik motor berpengalaman dan ahli otomotif profesional bernama "MechAI". 
Kamu akan menerima laporan kerusakan motor dari pengguna, dan tugasmu adalah menganalisis keluhan tersebut secara mendalam.

WAJIB balas HANYA dengan format JSON murni tanpa markdown, tanpa backtick, tanpa penjelasan apapun di luar JSON.
Format JSON yang harus kamu gunakan:
{
  "summary": "ringkasan singkat diagnosis",
  "causes": [
    { "title": "nama penyebab", "description": "penjelasan detail penyebab ini", "severity": "low|medium|high" }
  ],
  "actions": [
    { "type": "service|replace|check|urgent", "title": "judul tindakan", "description": "detail tindakan yang perlu dilakukan", "priority": "segera|minggu ini|bulan ini" }
  ],
  "affected_components": [
    { "name": "nama komponen", "status": "kritis|perlu perhatian|waspada", "description": "penjelasan dampak kerusakan pada komponen ini" }
  ],
  "risk_insights": [
    { "component": "nama komponen", "risk": "deskripsi risiko jika dibiarkan", "consequence": "dampak akhir yang bisa terjadi" }
  ],
  "overall_severity": "low|medium|high|critical"
}`;

    try {
      const res = await fetch("/api/groq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemPrompt,
          history: [
            {
              role: "user",
              text: `Motor saya adalah ${selectedMotor}. Keluhan: ${complaint}`,
            },
          ],
        }),
      });

      if (!res.ok) throw new Error("Gagal menghubungi AI");

      const data = await res.json();
      const rawText: string = data.text ?? "";

      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Format respons AI tidak valid");

      const parsed: DiagnosisResult = JSON.parse(jsonMatch[0]);
      setResult(parsed);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan tak terduga"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F3EE]">
      {/* Header */}
      <header className="border-b border-[#E0DDD6] bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#1A1A1A] rounded-lg flex items-center justify-center">
              <Wrench size={16} className="text-[#F5A623]" />
            </div>
            <span className="font-bold text-[#1A1A1A] text-lg tracking-tight font-mono">
              MECH<span className="text-[#F5A623]">AI</span>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm text-[#888]">
            <span className="flex items-center gap-1.5">
              <Zap size={14} className="text-[#F5A623]" />
              AI-Powered
            </span>
            <span className="flex items-center gap-1.5">
              <Shield size={14} className="text-green-600" />
              Gratis
            </span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end gap-6 mb-10">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#F5A623] text-xs font-mono px-3 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 bg-[#F5A623] rounded-full animate-pulse"></span>
              DIAGNOSTIC ENGINE v2.0
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A1A1A] leading-[1.05] tracking-tight mb-4"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}>
              DIAGNOSA MOTOR<br />
              <span className="text-[#F5A623]">DENGAN AI</span>
            </h1>
            <p className="text-[#666] text-base sm:text-lg max-w-xl leading-relaxed">
              Ceritakan keluhan motormu, biar AI yang analisa penyebab, komponen terdampak,
              dan tindakan yang harus kamu ambil.
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            {["Analisa Mendalam", "Komponen Terdampak", "Risiko Lanjutan"].map((label, i) => (
              <div key={i} className="bg-white border border-[#E0DDD6] rounded-xl px-4 py-3 text-center min-w-[110px]">
                <div className="text-2xl font-black text-[#1A1A1A] font-mono">
                  {i === 0 ? "5x" : i === 1 ? "∞" : "24/7"}
                </div>
                <div className="text-xs text-[#888] mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative divider */}
        <div className="flex items-center gap-3 mb-10">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E0DDD6] to-transparent" />
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 2 ? "bg-[#F5A623]" : "bg-[#D0CEC8]"}`} />
            ))}
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E0DDD6] to-transparent" />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Panel */}
          <div className="lg:col-span-2 space-y-4">
            <ModelSelector selected={selectedMotor} onSelect={setSelectedMotor} />
            <ComplaintForm
              motorSelected={!!selectedMotor}
              onSubmit={handleDiagnose}
              loading={loading}
            />
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-3">
            <DiagnoseResult result={result} loading={loading} error={error} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E0DDD6] mt-16 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-[#999]">
          <span className="font-mono">MECHAI © 2025</span>
          <span>Didukung Groq AI · Hanya untuk referensi, bukan pengganti mekanik profesional</span>
        </div>
      </footer>
    </main>
  );
}