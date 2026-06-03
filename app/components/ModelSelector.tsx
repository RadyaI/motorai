"use client";

import { useState } from "react";
import { ChevronDown, Bike } from "lucide-react";

const MOTOR_BRANDS = [
  {
    brand: "Honda",
    models: ["Honda Beat", "Honda Vario 125", "Honda Vario 160", "Honda PCX 160", "Honda Scoopy", "Honda ADV 160", "Honda CB150R", "Honda CBR150R", "Honda Revo", "Honda Blade"],
  },
  {
    brand: "Yamaha",
    models: ["Yamaha NMAX", "Yamaha Aerox 155", "Yamaha Mio M3", "Yamaha Freego", "Yamaha Xmax 250", "Yamaha MT-15", "Yamaha R15", "Yamaha Fazzio", "Yamaha Gear 125", "Yamaha Jupiter"],
  },
  {
    brand: "Suzuki",
    models: ["Suzuki Nex II", "Suzuki Address", "Suzuki Burgman Street", "Suzuki GSX-R150", "Suzuki GSX-S150"],
  },
  {
    brand: "Kawasaki",
    models: ["Kawasaki KLX 150", "Kawasaki W175", "Kawasaki Z125", "Kawasaki Ninja 250", "Kawasaki Ninja ZX-25R", "Kawasaki Versys-X 250"],
  },
  {
    brand: "TVS",
    models: ["TVS Ntorq 125", "TVS Apache RTR 200 4V"],
  },
];

interface Props {
  selected: string;
  onSelect: (motor: string) => void;
}

export default function ModelSelector({ selected, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = MOTOR_BRANDS.map((b) => ({
    ...b,
    models: b.models.filter((m) =>
      m.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((b) => b.models.length > 0);

  return (
    <div className="bg-white border border-[#E0DDD6] rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 bg-[#FFF3DC] rounded-lg flex items-center justify-center">
          <Bike size={14} className="text-[#F5A623]" />
        </div>
        <div>
          <p className="text-xs font-semibold text-[#888] uppercase tracking-widest">Langkah 1</p>
          <h2 className="text-sm font-bold text-[#1A1A1A]">Pilih Model Motor</h2>
        </div>
      </div>

      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between px-4 py-3 bg-[#F5F3EE] hover:bg-[#EDEAE3] border border-[#E0DDD6] rounded-xl text-sm transition-colors"
        >
          <span className={selected ? "text-[#1A1A1A] font-medium" : "text-[#AAA]"}>
            {selected || "Pilih motor kamu..."}
          </span>
          <ChevronDown
            size={16}
            className={`text-[#888] transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#E0DDD6] rounded-xl shadow-lg z-20 overflow-hidden">
            <div className="p-2 border-b border-[#F0EDE6]">
              <input
                type="text"
                placeholder="Cari motor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F5F3EE] rounded-lg outline-none placeholder:text-[#BBB] text-[#1A1A1A]"
                autoFocus
              />
            </div>
            <div className="max-h-64 overflow-y-auto">
              {filtered.map((group) => (
                <div key={group.brand}>
                  <div className="px-3 py-1.5 text-xs font-bold text-[#888] uppercase tracking-widest bg-[#FAFAF8] sticky top-0">
                    {group.brand}
                  </div>
                  {group.models.map((model) => (
                    <button
                      key={model}
                      onClick={() => {
                        onSelect(model);
                        setOpen(false);
                        setSearch("");
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-[#FFF8EC] transition-colors ${
                        selected === model
                          ? "bg-[#FFF8EC] text-[#F5A623] font-semibold"
                          : "text-[#333]"
                      }`}
                    >
                      {model}
                    </button>
                  ))}
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="px-4 py-6 text-center text-sm text-[#AAA]">
                  Motor tidak ditemukan
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {selected && (
        <div className="mt-3 flex items-center gap-2 text-xs text-green-700 bg-green-50 border border-green-100 rounded-lg px-3 py-2">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
          Motor dipilih: <span className="font-semibold">{selected}</span>
        </div>
      )}
    </div>
  );
}