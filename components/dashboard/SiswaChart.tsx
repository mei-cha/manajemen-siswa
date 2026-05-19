'use client';
import { Users } from "lucide-react";
import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from "recharts";

interface Props {
  data?: {
    name: string;
    laki: number;
    perempuan: number;
  }[];
}

export default function SiswaChart({ data = [] }: Props) {

  if (!data.length) {
    return (
      <div className="card">
        <h3>Siswa per Kelas</h3>
        <span style={{ color: "#6b7280", fontSize: 14 }}>
          Tidak ada data
        </span>
      </div>
    );
  }

  return (
    <div className="card" style={{ flex: 2, minWidth: '300px' }}>
      
      <div className="chart-header">
      <div className="chart-title">
        <Users size={18} />
        <span>Siswa per Kelas</span>
      </div>
        <div className="chart-subtitle">
          Gender Distribution
        </div>
      </div>

      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />

            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />

            <Tooltip 
              cursor={{ fill: '#f9fafb' }} 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} 
            />

            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />

            <Bar dataKey="laki" name="Laki-laki" fill="#3b82f6" radius={4} barSize={35} />
            <Bar dataKey="perempuan" name="Perempuan" fill="#ec4899" radius={4} barSize={35} />

          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}