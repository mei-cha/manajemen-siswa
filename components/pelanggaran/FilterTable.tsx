'use client';

import React from "react";
import { RotateCcw } from "lucide-react";

interface FilterTableProps {
  filter: any;
  setFilter: (filter: any) => void;
  onReset: () => void;
}

export default function FilterTable({
  filter,
  setFilter,
  onReset,
}: FilterTableProps) {
  return (
    <div className="pelanggaran-filter">

      {/* 🔥 TANGGAL (SATU DOANG) */}
      <div className="pelanggaran-filter-group">
        <label>Tanggal</label>
        <input
          type="date"
          value={filter.date || ""}
          onChange={(e) =>
            setFilter({ ...filter, date: e.target.value })
          }
        />
      </div>

      {/* STATUS */}
      <div className="pelanggaran-filter-group">
        <label>Status</label>
        <select
          value={filter.status || "all"}
          onChange={(e) =>
            setFilter({ ...filter, status: e.target.value })
          }
        >
          <option value="all">Semua Status</option>
          <option value="Aktif">Aktif</option>
          <option value="Selesai">Selesai</option>
        </select>
      </div>

  
      {/* TINGKAT */}
      <div className="pelanggaran-filter-group">
        <label>Tingkat</label>

        <div className="pelanggaran-filter-inline">
          <select
            value={filter.level || "all"}
            onChange={(e) =>
              setFilter({ ...filter, level: e.target.value })
            }
          >
            <option value="all">Semua Tingkat</option>
            <option value="ringan">Ringan</option>
            <option value="sedang">Sedang</option>
            <option value="berat">Berat</option>
          </select>

          <button
            className="pelanggaran-filter-reset"
            onClick={onReset}
            title="Reset Filter"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

    </div>
  );
}