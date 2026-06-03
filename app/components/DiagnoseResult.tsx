"use client";

import { DiagnosisResult, Severity } from "../types/diagnosis";
import {
  AlertTriangle,
  CheckCircle2,
  Settings,
  Cpu,
  ShieldAlert,
  Wrench,
  RotateCcw,
  Eye,
  Zap,
  Clock,
  Loader2,
  Bot,
} from "lucide-react";

interface Props {
  result: DiagnosisResult | null;
  loading: boolean;
  error: string;
}

const severityConfig: Record<Severity | "critical", { label: string; color: string; bg: string; border: string }> = {
  low: { label: "Rendah", color: "text-green-700", bg: "bg-green-50", border: "border-green-200" },
  medium: { label: "Sedang", color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200" },
  high: { label: "Tinggi", color: "text-orange-700", bg: "bg-orange-50", border: "border-orange-200" },
  critical: { label: "Kritis!", color: "text-red-700", bg: "bg-red-50", border: "border-red-200" },
};

const actionTypeConfig: Record<string, { icon: React.ReactNode; color: string }> = {
  service: { icon: <Settings size={14} />, color: "text-blue-600" },
  replace: { icon: <RotateCcw size={14} />, color: "text-orange-600" },
  check: { icon: <Eye size={14} />, color: "text-purple-600" },
  urgent: { icon: <Zap size={14} />, color: "text-red-600" },
};

const priorityConfig: Record<string, { color: string; bg: string }> = {
  "segera": { color: "text-red-700", bg: "bg-red-50" },
  "minggu ini": { color: "text-amber-700", bg: "bg-amber-50" },
  "bulan ini": { color: "text-blue-700", bg: "bg-blue-50" },
};

const statusConfig: Record<string, { color: string; dot: string }> = {
  "kritis": { color: "text-red-600", dot: "bg-red-500" },
  "perlu perhatian": { color: "text-amber-600", dot: "bg-amber-500" },
  "waspada": { color: "text-orange-600", dot: "bg-orange-400" },
};

export default function DiagnoseResult({ result, loading, error }: Props) {
  if (loading) {
    return (
      <div className="bg-white border border-[#E0DDD6] rounded-2xl p-8 flex flex-col items-center justify-center min-h-[400px] gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-[#F5F3EE] border-t-[#F5A623] animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Bot size={20} className="text-[#F5A623]" />
          </div>
        </div>
        <div className="text-center">
          <p className="font-bold text-[#1A1A1A] mb-1">AI sedang menganalisa...</p>
          <p className="text-sm text-[#888]">Memproses keluhan dan mengidentifikasi penyebab kerusakan</p>
        </div>
        <div className="flex gap-2 mt-2">
          {["Analisa keluhan", "Identifikasi komponen", "Kalkulasi risiko"].map((step, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-[#888] bg-[#F5F3EE] rounded-full px-3 py-1.5">
              <Loader2 size={10} className="animate-spin" />
              {step}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white border border-red-200 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[300px] gap-3">
        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
          <AlertTriangle size={20} className="text-red-500" />
        </div>
        <p className="font-bold text-[#1A1A1A]">Terjadi Kesalahan</p>
        <p className="text-sm text-[#888] text-center max-w-xs">{error}</p>
        <p className="text-xs text-[#BBB]">Coba lagi beberapa saat</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="bg-white border border-dashed border-[#D0CEC8] rounded-2xl p-8 flex flex-col items-center justify-center min-h-[400px] gap-4 text-center">
        <div className="w-16 h-16 bg-[#F5F3EE] rounded-2xl flex items-center justify-center">
          <Wrench size={28} className="text-[#C8C5BE]" />
        </div>
        <div>
          <p className="font-bold text-[#1A1A1A] mb-1">Hasil Diagnosa Muncul di Sini</p>
          <p className="text-sm text-[#888] max-w-xs">
            Pilih motor dan ceritakan keluhan kamu, lalu klik "Diagnosa Sekarang"
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2 w-full max-w-xs">
          {["Penyebab Kerusakan", "Tindakan Perbaikan", "Komponen Terdampak", "Insight Risiko"].map((label, i) => (
            <div key={i} className="bg-[#F5F3EE] rounded-xl p-3 text-xs text-[#AAA] text-center">
              {label}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const sv = severityConfig[result.overall_severity] ?? severityConfig.medium;

  return (
    <div className="space-y-4">
      {/* Summary Banner */}
      <div className={`rounded-2xl p-5 border ${sv.border} ${sv.bg}`}>
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 size={16} className={sv.color} />
              <span className={`text-xs font-bold uppercase tracking-widest ${sv.color}`}>
                Hasil Diagnosa
              </span>
            </div>
            <p className="text-[#1A1A1A] font-medium text-sm leading-relaxed">{result.summary}</p>
          </div>
          <div className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold border ${sv.border} ${sv.color} ${sv.bg} whitespace-nowrap`}>
            Severity: {sv.label}
          </div>
        </div>
      </div>

      {/* Causes */}
      <Section icon={<AlertTriangle size={14} className="text-amber-500" />} title="Kemungkinan Penyebab" count={result.causes?.length}>
        <div className="space-y-3">
          {result.causes?.map((cause, i) => {
            const s = severityConfig[cause.severity] ?? severityConfig.low;
            return (
              <div key={i} className="flex gap-3">
                <div className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${s.bg} ${s.color} border ${s.border}`}>
                  {i + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-semibold text-[#1A1A1A]">{cause.title}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${s.bg} ${s.color} border ${s.border}`}>
                      {s.label}
                    </span>
                  </div>
                  <p className="text-xs text-[#666] leading-relaxed">{cause.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Actions */}
      <Section icon={<Settings size={14} className="text-blue-500" />} title="Tindakan yang Disarankan" count={result.actions?.length}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {result.actions?.map((action, i) => {
            const at = actionTypeConfig[action.type] ?? actionTypeConfig.check;
            const pr = priorityConfig[action.priority] ?? priorityConfig["bulan ini"];
            return (
              <div key={i} className="bg-[#F5F3EE] border border-[#E0DDD6] rounded-xl p-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={at.color}>{at.icon}</span>
                  <span className="text-sm font-semibold text-[#1A1A1A] flex-1">{action.title}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${pr.bg} ${pr.color}`}>
                    {action.priority}
                  </span>
                </div>
                <p className="text-xs text-[#666] leading-relaxed">{action.description}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Affected Components */}
      <Section icon={<Cpu size={14} className="text-purple-500" />} title="Komponen Terdampak" count={result.affected_components?.length}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {result.affected_components?.map((comp, i) => {
            const st = statusConfig[comp.status] ?? statusConfig["waspada"];
            return (
              <div key={i} className="bg-white border border-[#E0DDD6] rounded-xl p-3">
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${st.dot}`} />
                  <span className="text-sm font-semibold text-[#1A1A1A]">{comp.name}</span>
                  <span className={`ml-auto text-xs font-medium ${st.color}`}>{comp.status}</span>
                </div>
                <p className="text-xs text-[#666] leading-relaxed">{comp.description}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Risk Insights */}
      <Section icon={<ShieldAlert size={14} className="text-red-500" />} title="Insight Risiko Lanjutan" count={result.risk_insights?.length}>
        <div className="space-y-3">
          {result.risk_insights?.map((risk, i) => (
            <div key={i} className="border-l-2 border-red-300 pl-4">
              <div className="flex items-center gap-2 mb-1">
                <Clock size={12} className="text-[#888]" />
                <span className="text-xs font-semibold text-[#888] uppercase tracking-wide">{risk.component}</span>
              </div>
              <p className="text-sm text-[#333] leading-relaxed mb-1">
                <span className="font-medium text-red-600">Risiko: </span>{risk.risk}
              </p>
              <p className="text-xs text-[#666]">
                <span className="font-medium">Dampak: </span>{risk.consequence}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({
  icon,
  title,
  count,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-[#E0DDD6] rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 bg-[#F5F3EE] rounded-lg flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-sm font-bold text-[#1A1A1A]">{title}</h3>
        {count !== undefined && (
          <span className="ml-auto text-xs font-mono bg-[#F5F3EE] text-[#888] px-2 py-0.5 rounded-full">
            {count} item
          </span>
        )}
      </div>
      {children}
    </div>
  );
}