'use client';

import { useEffect, useState } from "react";
import { Camera, Eye, Download } from "lucide-react";

interface BuktiPelanggaranProps {
  data: {
    bukti_foto?: string;
  };
}

export default function BuktiPelanggaran({ data }: BuktiPelanggaranProps) {

  const [fileSize, setFileSize] = useState("-");

  const handleDownload = () => {
    if (!data.bukti_foto) return;

    const link = document.createElement("a");
    link.href = data.bukti_foto;
    link.download = "bukti-pelanggaran.jpg";
    link.click();
  };

  useEffect(() => {
    const fetchFileSize = async () => {
      if (!data.bukti_foto) return;
  
      try {
        const response = await fetch(data.bukti_foto);
  
        const blob = await response.blob();
  
        const sizeKB = (blob.size / 1024).toFixed(2);
  
        setFileSize(`${sizeKB} KB`);
      } catch (error) {
        console.error("Gagal ambil ukuran file:", error);
      }
    };
  
    fetchFileSize();
  }, [data.bukti_foto]);

  return (
    <div className="card bukti-container">

      <h3 className="bukti-title">
        <Camera size={18} /> Bukti Pelanggaran
      </h3>

      {data.bukti_foto ? (
        <div className="bukti-content">

          {/* Image */}
          <img
            src={data.bukti_foto}
            alt="Bukti Pelanggaran"
            className="bukti-image"
            onError={(e) => {
              console.log("Gagal load gambar");
              console.log(data.bukti_foto);
            }}
          />

          {/* Action */}
          <div className="bukti-actions">
            <button
              className="bukti-btn"
              onClick={() => window.open(data.bukti_foto, "_blank")}
            >
              <Eye size={16} />
              Lihat Full
            </button>

            <button
              className="bukti-btn bukti-btn-download"
              onClick={handleDownload}
            >
              <Download size={16} />
              Unduh
            </button>
          </div>

          {/* Info */}
          <div className="bukti-info">
            <p className="bukti-info-label">Info File</p>
            <p className="bukti-info-text">
              Diunggah pada: -
            </p>
            <p className="bukti-info-text">
              Ukuran File: {fileSize}
            </p>
          </div>

        </div>
      ) : (
        <div className="bukti-empty">
          <Camera size={40} className="bukti-empty-icon" />
          <p>Belum ada foto bukti diunggah</p>
          <span className="bukti-empty-sub">
            Foto akan muncul jika dilampirkan saat input data
          </span>
        </div>
      )}

    </div>
  );
}