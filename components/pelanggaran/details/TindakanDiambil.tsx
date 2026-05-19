'use client';

import React from "react";
import { ShieldCheck, FileText, Calendar, Edit3 } from "lucide-react";

interface TindakanDiambilProps {
  data: {
    tindakan?: string;
    tanggal_tindak_lanjut?: string;
    catatan?: string;
  };
}

export default function TindakanDiambil({ data }: TindakanDiambilProps) {
  return (
    <div className="card tindakan-container">

      {/* HEADER */}
      <div className="tindakan-header">
        <div className="tindakan-title">
          <ShieldCheck size={18} color="#16a34a" />
          <span>Tindakan yang Diambil</span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="tindakan-content">

        {/* GRID */}
        <div className="tindakan-grid">

          {/* TINDAKAN */}
          <div className="tindakan-group">
            <div className="tindakan-label">
              <FileText size={12} />
              <span>Sanksi / Tindakan</span>
            </div>
            <div className="tindakan-box">
              {data.tindakan || "Belum ada tindakan yang dicatat"}
            </div>
          </div>

          {/* TANGGAL */}
          <div className="tindakan-group">
            <div className="tindakan-label">
              <Calendar size={12} />
              <span>Tanggal Tindak Lanjut</span>
            </div>
            <div className="tindakan-box">
              {data.tanggal_tindak_lanjut || "-"}
            </div>
          </div>

        </div>

        {/* CATATAN */}
        <div className="tindakan-group">
          <div className="tindakan-label">
            <Edit3 size={12} />
            <span>Catatan</span>
          </div>
          <div className="tindakan-note">
            {data.catatan
              ? `"${data.catatan}"`
              : "Tidak ada catatan tambahan."}
          </div>
        </div>

        {/* BUTTON */}
        <div className="tindakan-action">
          <button className="tindakan-btn">
            <Edit3 size={16} />
            Update Tindakan
          </button>
        </div>

      </div>
    </div>
  );
}