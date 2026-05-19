'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { Activity } from "lucide-react";

interface Props {
  data: {
    month: string;
    aktif: number;
    selesai: number;
  }[];
}

export default function TrenPelanggaranChart({ data = [] }: Props) {

  if (!data.length) {
    return (
      <div className="card">
        <div className="card-title">
          <Activity size={18} />
          <span>Tren Pelanggaran</span>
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
        <Activity size={18} />
        <span>Tren Pelanggaran</span>
      </div>

      {/* Chart */}
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <AreaChart data={data}>

            <defs>
              {/* 🔴 Aktif */}
              <linearGradient id="colorAktif" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>

              {/* 🟢 Selesai */}
              <linearGradient id="colorSelesai" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="month" />
            <YAxis />

            <Tooltip />

            {/* 🔴 Aktif */}
            <Area
              type="monotone"
              dataKey="aktif"
              stroke="#ef4444"
              fill="url(#colorAktif)"
              strokeWidth={3}
            />

            {/* 🟢 Selesai */}
            <Area
              type="monotone"
              dataKey="selesai"
              stroke="#22c55e"
              fill="url(#colorSelesai)"
              strokeWidth={3}
            />

          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: 20,
        fontSize: 14
      }}>
        <span style={{ color: "#ef4444" }}>● Aktif</span>
        <span style={{ color: "#22c55e" }}>● Selesai</span>
      </div>

    </div>
  );
}