'use client';

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

import { Pelanggaran } from "@/types/pelanggaran";

import PelanggaranTable from "@/components/pelanggaran/PelanggaranTable";
import FilterTable from "@/components/pelanggaran/FilterTable";
import ExportTable from "@/components/pelanggaran/ExportTable";

export default function PelanggaranPage() {
  const [dataPelanggaran, setDataPelanggaran] = useState<Pelanggaran[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 FIX: cuma pakai SATU tanggal
  const [filter, setFilter] = useState({
    date: "",
    status: "all",
    level: "all",
  });

  const handleResetFilter = () => {
    setFilter({
      date: "",
      status: "all",
      level: "all",
    });
  };

  // 🔥 FETCH DATA (TIDAK DIUBAH)
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("violations")
        .select(`
          id,
          type,
          level,
          points,
          status,
          date,
          students (
            name,
            nis,
            classes:classes!students_class_id_fkey (
              name
            )
          )
        `);

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      const mapped: Pelanggaran[] = (data || []).map((item: any) => ({
        id: item.id,
        student_id: item.student_id, // ✅ TAMBAH INI DOANG
      
        nama_siswa: item.students?.name || "-",
        nis: item.students?.nis || "-",
        kelas:
          item.students?.classes?.name ||
          item.students?.classes?.[0]?.name ||
          "-",
        jenis_pelanggaran: item.type,
        tingkat: item.level,
        poin: item.points,
        tanggal: item.date,
        status: item.status === "aktif" ? "Aktif" : "Selesai",
      }));
      setDataPelanggaran(mapped);
      setLoading(false);
    };

    fetchData();
  }, []);

  
  const filteredData = dataPelanggaran.filter((item) => {
    if (filter.date) {
      if (!item.tanggal) return false;

      const dbDate = item.tanggal.split("T")[0];
      if (dbDate !== filter.date) return false;
    }

    if (filter.status !== "all") {
      if (item.status !== filter.status) return false;
    }

    if (filter.level !== "all") {
      if (item.tingkat !== filter.level) return false;
    }

    return true;
  });

  return (
    <div className="page-container">

      <div className="page-header">
        <h1>Data Pelanggaran</h1>
        <p>Rekapitulasi dan manajemen kedisiplinan siswa</p>
      </div>

      <FilterTable
        filter={filter}
        setFilter={setFilter}
        onReset={handleResetFilter}
      />

      
      <div className="card">
        {loading ? (
          <div className="pelanggaran-skeleton">

            {/* FILTER */}
            <div className="skeleton-filter-card">
              <div className="skeleton-filter"></div>
              <div className="skeleton-filter"></div>
              <div className="skeleton-filter small"></div>
            </div>

            {/* EXPORT */}
            <div className="skeleton-export">
              <div className="skeleton-export-btn"></div>
              <div className="skeleton-export-btn"></div>
            </div>

            {/* SEARCH + BUTTON */}
            <div className="skeleton-topbar">
              <div className="skeleton-search"></div>
              <div className="skeleton-button"></div>
            </div>

            {/* TABLE */}
            <div className="skeleton-table">

              <div className="skeleton-row header"></div>

              <div className="skeleton-row"></div>
              <div className="skeleton-row"></div>
              <div className="skeleton-row"></div>
              <div className="skeleton-row"></div>
              <div className="skeleton-row"></div>

            </div>

            {/* PAGINATION */}
            <div className="skeleton-pagination">
              <div className="skeleton-page-btn"></div>
              <div className="skeleton-page-text"></div>
              <div className="skeleton-page-btn"></div>
            </div>

          </div>
        ) : (
          <>
            <ExportTable data={filteredData} />
            <PelanggaranTable data={filteredData} />
          </>
        )}
      </div>

    </div>
  );
}