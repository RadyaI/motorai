"use client";

import { useState } from "react";
import { MessageSquare, Send, Loader2, Lightbulb } from "lucide-react";

const EXAMPLE_COMPLAINTS = [
  "Motor susah dinyalakan saat pagi, harus kick berkali-kali",
  "Suara mesin kasar dan ada bunyi tek-tek saat gas dibuka",
  "Rem depan terasa keras dan tidak pakem",
  "Motor boros bensin, biasanya 1 liter 40km sekarang jadi 25km",
  "Lampu indikator oli menyala terus meski oli baru diganti",
];

interface Props {
  motorSelected: boolean;
  onSubmit: (complaint: string) => void;
  loading: boolean;
}

export default function ComplaintForm({ motorSelected, onSubmit, loading }: Props) {
  const [complaint, setComplaint] = useState("");

  const handleSubmit = () => {
    if (!complaint.trim() || !motorSelected || loading) return;
    onSubmit(complaint.trim());
  };

  return (
    <div className="bg-white border border-[#E0DDD6] rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 bg-[#EEF4FF] rounded-lg flex items-center justify-center">
          <MessageSquare size={14} className="text-[#3B7FE1]" />
        </div>
        <div>
          <p className="text-xs font-semibold text-[#888] uppercase tracking-widest">Langkah 2</p>
          <h2 className="text-sm font-bold text-[#1A1A1A]">Ceritakan Keluhan</h2>
        </div>
      </div>

      <textarea
        value={complaint}
        onChange={(e) => setComplaint(e.target.value)}
        placeholder={
          motorSelected
            ? "Ceritakan keluhan motormu secara detail... Semakin detail, semakin akurat diagnosanya!"
            : "Pilih motor dulu ya di langkah 1 👆"
        }
        disabled={!motorSelected}
        rows={5}
        className="w-full px-4 py-3 text-sm bg-[#F5F3EE] border border-[#E0DDD6] rounded-xl outline-none resize-none placeholder:text-[#BBB] text-[#1A1A1A] disabled:opacity-50 disabled:cursor-not-allowed focus:border-[#F5A623] focus:bg-white transition-colors leading-relaxed"
      />

      {/* Example hints */}
      {motorSelected && !complaint && (
        <div className="mt-3">
          <div className="flex items-center gap-1.5 text-xs text-[#888] mb-2">
            <Lightbulb size={12} />
            <span>Contoh keluhan:</span>
          </div>
          <div className="flex flex-col gap-1.5">
            {EXAMPLE_COMPLAINTS.slice(0, 3).map((ex, i) => (
              <button
                key={i}
                onClick={() => setComplaint(ex)}
                className="text-left text-xs text-[#555] bg-[#F5F3EE] hover:bg-[#FFF8EC] hover:text-[#F5A623] border border-[#E8E5DE] rounded-lg px-3 py-2 transition-colors"
              >
                "{ex}"
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Char count */}
      {complaint && (
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-[#BBB]">{complaint.length} karakter</span>
          {complaint.length < 20 && (
            <span className="text-xs text-amber-500">Minimal 20 karakter untuk hasil akurat</span>
          )}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={!motorSelected || !complaint.trim() || complaint.length < 10 || loading}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#333] disabled:bg-[#D0CEC8] disabled:cursor-not-allowed text-white font-semibold text-sm py-3 px-6 rounded-xl transition-colors"
      >
        {loading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            AI sedang menganalisa...
          </>
        ) : (
          <>
            <Send size={16} />
            Diagnosa Sekarang
          </>
        )}
      </button>
    </div>
  );
}