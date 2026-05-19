'use client';

import React from "react";

interface EditKelasDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  data: any;
  onChange: (key: string, value: string) => void;
  onSubmit: () => void;
}

export default function EditKelasDialog({
  open,
  setOpen,
  data,
  onChange,
  onSubmit,
}: EditKelasDialogProps) {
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
          Edit Data Kelas
        </h2>

        <div className="kelas-dialog-form">
          <div className="kelas-dialog-group">
            <label htmlFor="edit_nama_kelas">Nama Kelas</label>
            <input
              id="edit_nama_kelas"
              type="text"
              placeholder="Masukkan nama kelas"
              value={data?.nama_kelas || ""}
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
            className="kelas-btn-edit"
            onClick={onSubmit}
          >
            Update Kelas
          </button>
        </div>
      </div>
    </div>
  );
}