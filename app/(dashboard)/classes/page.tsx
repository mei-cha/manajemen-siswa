'use client';

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import KelasTable from "@/components/kelas/KelasTable";

export type Kelas = {
  id: string;
  nama_kelas: string;
};

export default function KelasPage() {
  const [dataKelas, setDataKelas] = useState<Kelas[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 FETCH DATA
  const fetchKelas = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("classes")
      .select("*")
      .order("name", { ascending: true });

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    const mapped: Kelas[] = (data || []).map((item: any) => ({
      id: item.id,
      nama_kelas: item.name,
    }));

    setDataKelas(mapped);
    setLoading(false);
  };

  useEffect(() => {
    fetchKelas();
  }, []);

  return (
    <div className="page-container">

      <div className="page-header">
        <h1>Data Kelas</h1>
        <p>Manajemen daftar kelas</p>
      </div>

      {loading ? (
        <div className="kelas-skeleton">

          {/* top action */}
          <div className="kelas-skeleton-top">
            <div className="skeleton-search"></div>
            <div className="skeleton-button"></div>
          </div>

          {/* table */}
          <div className="skeleton-table">

            <div className="skeleton-row header"></div>

            <div className="skeleton-row"></div>
            <div className="skeleton-row"></div>
            <div className="skeleton-row"></div>
            <div className="skeleton-row"></div>
            <div className="skeleton-row"></div>

          </div>

        </div>
      ) : (
        <KelasTable data={dataKelas} refreshData={fetchKelas} />
      )}

    </div>
  );
}