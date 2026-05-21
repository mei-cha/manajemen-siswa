'use client';

import React from "react";
import { UploadCloud } from "lucide-react";
import { compressImage } from "./compressImage";

  interface FormFieldsPelanggaranProps {
    data: any;
    onChange: (key: string, value: any) => void;
  }

  const TINGKAT_OPTIONS = ["ringan", "sedang", "berat"] as const;
  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  

  export default function FormFieldsPelanggaran({
    data,
    onChange,
  }: FormFieldsPelanggaranProps) {

    const handleFileChange = async (
      e: React.ChangeEvent<HTMLInputElement>
    ) => {
      try {
        const file = e.target.files?.[0];
    
        if (!file) return;
    
        console.log(
          "ORIGINAL:",
          (file.size / 1024 / 1024).toFixed(2),
          "MB"
        );
    
        const compressedFile = await compressImage(file);
    
        console.log(
          "COMPRESSED:",
          (compressedFile.size / 1024 / 1024).toFixed(2),
          "MB"
        );
    
        const formData = new FormData();
        formData.append("file", compressedFile);

        const response = await fetch("/api/image-pipeline", {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Upload gagal");
        }

        console.log("FINAL WEBP:", result);

        // simpan hasil final dari server
        onChange("bukti_foto", result.imageUrl);
    
      } catch (error) {
        console.error("ERROR COMPRESS:", error);
    
        alert("Gagal memproses gambar");
      }
    };

  const filteredSiswa = (data.siswaList || [])
    .filter((s: any) =>
      s.name.toLowerCase().includes((data.search_siswa || "").toLowerCase())
    )
    .slice(0, 5);

  return (
    <div className="pelanggaran-form">

      {/* SISWA + JENIS */}
      <div className="pelanggaran-form-grid">

        {/* 🔥 AUTOCOMPLETE SISWA */}
        <div className="pelanggaran-form-group">
          <label>Siswa</label>

          <div style={{ position: "relative" }}>
            <input
              placeholder="Ketik nama siswa..."
              value={data.search_siswa || ""}
              onChange={(e) => {
                onChange("search_siswa", e.target.value);
                onChange("student_id", "");
              }}
            />

            {/* DROPDOWN */}
            {data.search_siswa && filteredSiswa.length > 0 && (
              <div className="pelanggaran-autocomplete">
                {filteredSiswa.map((siswa: any) => (
                  <div
                    key={siswa.id}
                    className="autocomplete-item"
                    onClick={() => {
                      onChange("student_id", siswa.id);
                      onChange("search_siswa", `${siswa.name} (${siswa.nis})`);
                    }}
                  >
                    {siswa.name} ({siswa.nis})
                  </div>
                ))}
              </div>
            )}
          </div>

          {!data.student_id && data.search_siswa && (
            <small style={{ color: "red" }}>
              Pilih siswa dari daftar
            </small>
          )}
        </div>

        {/* JENIS */}
        <div className="pelanggaran-form-group">
          <label>Jenis</label>

          <input
            type="text"
            placeholder="Contoh: Terlambat"
            value={data.type || ""}
            onChange={(e) => onChange("type", e.target.value)}
          />
        </div>

      </div>

      {/* TINGKAT + POIN */}
      <div className="pelanggaran-form-grid">
        <div className="pelanggaran-form-group">
          <label>Tingkat</label>
          <select
            value={data.tingkat || ""}
            onChange={(e) => onChange("tingkat", e.target.value)}
          >
            <option value="">Pilih Tingkat</option>
            {TINGKAT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="pelanggaran-form-group">
          <label>Poin</label>
          <input
            type="number"
            value={data.poin || ""}
            onChange={(e) =>
              onChange("poin", parseInt(e.target.value) || 0)
            }
          />
        </div>
      </div>

      {/* TANGGAL + LOKASI */}
      <div className="pelanggaran-form-grid">
        <div className="pelanggaran-form-group">
          <label>Tanggal</label>
          <input
            type="date"
            value={data.tanggal || ""}
            onChange={(e) => onChange("tanggal", e.target.value)}
          />
        </div>

        <div className="pelanggaran-form-group">
          <label>Lokasi</label>
          <input
            value={data.lokasi || ""}
            onChange={(e) => onChange("lokasi", e.target.value)}
          />
        </div>
      </div>

      {/* DESKRIPSI */}
      <div className="pelanggaran-form-group">
        <label>Deskripsi</label>
        <textarea
          value={data.deskripsi || ""}
          onChange={(e) => onChange("deskripsi", e.target.value)}
        />
      </div>

      {/* UPLOAD */}
      <div className="pelanggaran-form-group">
        <label>Foto Bukti</label>

        <div className="pelanggaran-upload">

          {!data.bukti_foto ? (
            <UploadCloud size={32} />
          ) : (
            <img
              src={data.bukti_foto}
              alt="Preview"
              style={{
                width: 160,
                height: 160,
                objectFit: "cover",
                borderRadius: 12,
              }}
            />
          )}

          <input
            type="file"
            onChange={handleFileChange}
            accept="image/*"
          />
        </div>
      </div>

    </div>
  );
}