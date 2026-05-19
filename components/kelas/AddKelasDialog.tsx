'use client';

import React from "react";

interface AddKelasDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  data: any;
  onChange: (key: string, value: string) => void;
  onSubmit: () => void;
}

export default function AddKelasDialog({
  open,
  setOpen,
  data,
  onChange,
  onSubmit,
}: AddKelasDialogProps) {
  if (!open) return null;

  return (
    <div
      className="kelas-dialog-overlay"
      onClick={() => setOpen(false)}
    >
      <div
        className="kelas-dialog-box"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="kelas-dialog-title">
          Tambah Kelas Baru
        </h2>

        <div className="kelas-dialog-form">
          <div className="kelas-dialog-group">
            <label htmlFor="nama_kelas">Nama Kelas</label>
            <input
              id="nama_kelas"
              type="text"
              placeholder="Contoh: XI RPL 1"
              value={data.nama_kelas || ""}
              onChange={(e) =>
                onChange("nama_kelas", e.target.value)
              }
            />
          </div>
        </div>

        <div className="kelas-dialog-actions">
          <button
            className="kelas-btn-cancel"
            onClick={() => setOpen(false)}
          >
            Batal
          </button>

          <button
            className="kelas-btn-primary"
            onClick={onSubmit}
          >
            Simpan Kelas
          </button>
        </div>
      </div>
    </div>
  );
}