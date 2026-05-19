'use client';

import { ClipboardList } from "lucide-react";

interface Props {
  data?: { name: string; count: number }[];
}

const COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6"];

export default function TipePelanggaranChart({ data = [] }: Props) {

  if (!data.length) {
    return (
      <div className="card">
        <div className="card-title">
          <ClipboardList size={18} />
          <span>Jenis Pelanggaran</span>
        </div>
        <span style={{ fontSize: 14, color: "#6b7280" }}>
          Tidak ada data
        </span>
      </div>
    );
  }

  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      
      {/* Header */}
      <div className="card-title">
        <ClipboardList size={18} />
        <span>Jenis Pelanggaran</span>
      </div>

      {/* List */}
      {data.map((v, i) => {
        const percentage = total ? (v.count / total) * 100 : 0;

        return (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: COLORS[i % COLORS.length]
                }} />
                <span>{v.name}</span>
              </div>
              <span>{v.count}</span>
            </div>

            <div style={{
              height: 6,
              background: "#eee",
              borderRadius: 4,
              overflow: "hidden"
            }}>
              <div style={{
                width: `${percentage}%`,
                backgroundColor: COLORS[i % COLORS.length],
                height: "100%"
              }} />
            </div>

          </div>
        );
      })}

      {/* Footer */}
      <div style={{
        marginTop: 10,
        paddingTop: 10,
        borderTop: "1px solid var(--border-color)",
        display: "flex",
        justifyContent: "space-between",
        fontSize: 13
      }}>
        <span>Total pelanggaran</span>
        <strong>{total}</strong>
      </div>

    </div>
  );
}