'use client';

import { ShieldAlert } from "lucide-react";

interface SeverityDistributionProps {
  data?: {
    ringan: number;
    sedang: number;
    berat: number;
  };
}

export default function TingkatPelanggaranChart({ data }: SeverityDistributionProps) {
  
  // fallback kalau belum ada data dari backend
  const severity = data || {
    ringan: 36,
    sedang: 25,
    berat: 8,
  };

  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      
      {/* Header */}
      <div className="card-title">
        <ShieldAlert size={18} />
        <span>Tingkat Pelanggaran</span>
      </div>

      {/* List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

        {/* Ringan */}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
            <span>Ringan</span>
          </div>
          <strong>{severity.ringan}</strong>
        </div>

        {/* Sedang */}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#3b82f6" }} />
            <span>Sedang</span>
          </div>
          <strong>{severity.sedang}</strong>
        </div>

        {/* Berat */}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
            <span>Berat</span>
          </div>
          <strong>{severity.berat}</strong>
        </div>

      </div>

    </div>
  );
}