'use client'

import React from "react"

interface FormFieldsProps {
  data: any
  onChange: (key: string, value: string) => void
  kelas: any[]
}

export default function FormFields({ data, onChange, kelas }: FormFieldsProps) {
  return (
    <div className="form-fields">

      {/* NAMA */}
      <div className="form-group">
        <label htmlFor="nama">Nama Lengkap</label>
        <input
          id="nama"
          type="text"
          placeholder="Masukkan nama lengkap"
          value={data.nama || ""}
          onChange={(e) => onChange("nama", e.target.value)}
        />
      </div>

      {/* NIS */}
      <div className="form-group">
        <label htmlFor="nis">NIS</label>
        <input
          id="nis"
          type="text"
          placeholder="Masukkan NIS"
          value={data.nis || ""}
          onChange={(e) => onChange("nis", e.target.value)}
        />
      </div>

      {/* KELAS */}
      <div className="form-group">
        <label>Kelas</label>
        <select
          value={data.kelas_id?.toString() || ""}
          onChange={(e) => onChange("kelas_id", e.target.value)}
        >
          <option value="">Pilih Kelas</option>
          {kelas.map((item) => (
            <option key={item.id} value={item.id}>
              {item.nama_kelas}
            </option>
          ))}
        </select>
      </div>

      {/* GENDER (🔥 FIX UTAMA) */}
      <div className="form-group">
        <label>Jenis Kelamin</label>
        <select
          value={data.gender || ""}
          onChange={(e) => onChange("gender", e.target.value)}
        >
          <option value="">Pilih Jenis Kelamin</option>

          {/* 👇 VALUE = L / P (INI YANG DIKIRIM KE DB) */}
          <option value="L">Laki-laki</option>
          <option value="P">Perempuan</option>
        </select>
      </div>

      {/* TANGGAL LAHIR */}
      <div className="form-group">
        <label htmlFor="tanggal_lahir">Tanggal Lahir</label>
        <input
          id="tanggal_lahir"
          type="date"
          value={data.tanggal_lahir || ""}
          onChange={(e) => onChange("tanggal_lahir", e.target.value)}
        />
      </div>

    </div>
  )
}