'use client';

import { Award } from "lucide-react";

interface TopViolatorsListProps {
  data?: {
    name: string;
    count: number;
  }[];
}

export default function TopPelanggaranChart({ data = [] }: TopViolatorsListProps) {

  if (!data.length) {
    return (
      <div className="card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="card-title">
          <Award size={18} />
          <span>Pelanggaran Terbanyak</span>
        </div>

        <span style={{ fontSize: 14, color: "#6b7280" }}>
          Tidak ada data
        </span>
      </div>
    );
  }

  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Header */}
      <div className="card-title">
        <Award size={18} />
        <span>Pelanggaran Terbanyak</span>
      </div>

      {/* List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {data.map((item, index) => (
          <div key={index} style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              
              <div style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: "#fee2e2",
                color: "#dc2626",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 600
              }}>
                {index + 1}
              </div>

              <span style={{ fontSize: 14 }}>
                {item.name}
              </span>
            </div>

            <div style={{
              background: "#ef4444",
              color: "white",
              padding: "4px 10px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 600
            }}>
              {item.count}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}