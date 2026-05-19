// components/dashboard/GenderRatioChart.tsx
'use client';

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { PieChart as PieChartIcon } from "lucide-react";

// Warna untuk masing-masing bagian (Biru untuk Laki-laki, Pink untuk Perempuan)
const COLORS = ["#3b82f6", "#ec4899"];

interface GenderRatioChartProps {
  data: { name: string; value: number }[];
}

export default function GenderRatioChart({ data }: GenderRatioChartProps) {
  return (
    // Panggil class "card" andalan kita
    <div className="card">
      
      {/* Pengganti CardHeader & CardTitle */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        paddingBottom: '16px', 
        marginBottom: '16px',
        borderBottom: '1px solid var(--border-color)' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <PieChartIcon size={20} color="#10b981" />
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, margin: 0, color: 'var(--text-main)' }}>
            Jenis Kelamin
          </h3>
        </div>
        
        {/* Pengganti Badge (Cuma span dikasih border) */}
        <span style={{ 
          fontSize: '0.75rem', 
          padding: '4px 10px', 
          borderRadius: '16px', 
          border: '1px solid var(--border-color)', 
          color: 'var(--text-muted)' 
        }}>
          Total Ratio
        </span>
      </div>

      {/* Area Recharts (Trik minHeight biar terminal gak teriak -1) */}
      <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
              label={({ name, percent }) => `${name} (${((percent || 0) * 100).toFixed(0)}%)`}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]} 
                  stroke="none" 
                />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
            />
            <Legend verticalAlign="bottom" iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}