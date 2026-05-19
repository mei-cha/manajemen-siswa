'use client';

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Calendar } from "lucide-react";

const COLORS = ["#3b82f6", "#8bc5f6", "#f59e0b", "#10b981", "#eb5c64"];

interface BirthYearProps {
  data: any[];
}

export default function BirthYearDistribution({ data }: BirthYearProps) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="chart-card">
      {/* HEADER */}
      <div className="chart-header">
        <div className="chart-title">
          <Calendar size={18} color="#3b82f6" />
          <span>Distribusi Tahun Kelahiran Siswa</span>
        </div>

        <span className="chart-subtitle">
          {data.length} Tahun
        </span>
      </div>

      {/* CHART */}
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f0f0f0"
            />

            <XAxis
              dataKey="year"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#888" }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#888" }}
            />

            <Tooltip
              cursor={{ fill: "#f9fafb" }}
              contentStyle={{
                borderRadius: "8px",
                border: "none",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
            />

            <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={60}>
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* LEGEND */}
      <div className="chart-legend">
        {data.map((item, index) => {
          const percent = total
            ? ((item.count / total) * 100).toFixed(1)
            : 0;

          return (
            <div key={index} className="chart-legend-item">
              <div className="chart-legend-top">
                <div
                  className="chart-dot"
                  style={{
                    backgroundColor: COLORS[index % COLORS.length],
                  }}
                />
                <span>Tahun {item.year}</span>
              </div>

              <div className="chart-legend-bottom">
                <span className="chart-count">{item.count}</span>
                <span className="chart-percent">
                  ({percent}%)
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}