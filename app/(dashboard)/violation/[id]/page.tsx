'use client';

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, Loader2 } from "lucide-react";

import { supabase } from "@/lib/supabase";

import InfoSiswa from "@/components/pelanggaran/details/InfoSiswa";
import BuktiPelanggaran from "@/components/pelanggaran/details/BuktiPelanggaran";
import TindakanDiambil from "@/components/pelanggaran/details/TindakanDiambil";

export default function DetailPelanggaranPage() {
  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [dataDetail, setDataDetail] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!params?.id) return;

      setLoading(true);

      const { data, error } = await supabase
        .from("violations")
        .select(`
          *,
          students (
            name,
            nis,
            classes (
              name
            )
          )
        `)
        .eq("id", params.id)
        .single();

      if (error) {
        console.error("Error fetch detail:", error);
        setLoading(false);
        return;
      }

      const mapped = {
        id: data.id,
        nama_siswa: data.students?.name || "-",
        nis: data.students?.nis || "-",
        kelas: data.students?.classes?.name || "-",
        jenis_pelanggaran: data.type,
        tingkat:
          data.level === "ringan"
            ? "Ringan"
            : data.level === "sedang"
            ? "Sedang"
            : "Berat",
        poin: data.points,
        tanggal: data.date,
        lokasi: data.location,
        deskripsi: data.description,
        status: data.status === "aktif" ? "Aktif" : "Selesai",

        bukti_foto: data.proof_image,
        tindakan: "-",
        tanggal_tindak_lanjut: "-",
        catatan: "-",
      };

      setDataDetail(mapped);
      setLoading(false);
    };

    fetchData();
  }, [params]);

  // LOADING
  if (loading) {
    return (
      <div className="page-loading">
        <Loader2 size={32} className="spin" />
        <p>Memuat detail data...</p>
      </div>
    );
  }

  // KALAU DATA NULL
  if (!dataDetail) {
    return (
      <div className="page-container">
        <p>Data tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="page-container">

      {/* HEADER */}
      <div className="detail-header">
        <button
          className="btn-icon"
          onClick={() => router.back()}
        >
          <ChevronLeft size={18} />
        </button>

        <h1 className="detail-title">
          Detail Pelanggaran
        </h1>
      </div>

      {/* CONTENT */}
      <div className="detail-content">
        <InfoSiswa data={dataDetail} />
        <BuktiPelanggaran data={dataDetail} />
        <TindakanDiambil data={dataDetail} />
      </div>

    </div>
  );
}