'use client';

import React from "react";
import { User, Calendar, MapPin, AlertCircle } from "lucide-react";

interface InfoSiswaProps {
  data: any;
}

export default function InfoSiswa({ data }: InfoSiswaProps) {
  return (
    <div className="card">
      <div className="info-container-top">
        
        {/* Profil */}
        <div className="info-profile">
          <div className="info-avatar">
            <User size={32} />
          </div>

          <div>
            <h2>{data.nama_siswa}</h2>
            <p className="info-muted">NIS: {data.nis}</p>

            <div style={{ marginTop: "6px", display: "flex", gap: "6px" }}>
              <span
                className={`info-badge ${
                  data.tingkat === "Berat"
                    ? "info-badge-red"
                    : "info-badge-gray"
                }`}
              >
                {data.tingkat}
              </span>

              <span className="info-badge info-badge-green-outline">
                {data.status}
              </span>
            </div>
          </div>
        </div>

        {/* Statistik */}
        <div className="info-stats">
          <div>
            <p className="info-label">Poin Pelanggaran</p>
            <p className="info-value info-value-red">
              {data.poin} Poin
            </p>
          </div>

          <div>
            <p className="info-label">Kelas</p>
            <p className="info-value">{data.kelas}</p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="info-bottom">
        
        <div>
          <div className="info-row">
            <AlertCircle size={16} />
            <b>Jenis:</b> {data.jenis_pelanggaran}
          </div>

          <div className="info-row">
            <Calendar size={16} />
            <b>Tanggal:</b> {data.tanggal}
          </div>

          <div className="info-row">
            <MapPin size={16} />
            <b>Lokasi:</b> {data.lokasi}
          </div>
        </div>

        <div>
          <p className="info-label">Deskripsi:</p>
          <p className="info-description">
            "{data.deskripsi || "Tidak ada deskripsi tambahan"}"
          </p>
        </div>

      </div>
    </div>
  );
}