'use client';

import React from "react";
import { Loader2 } from "lucide-react";
import FormFieldsPelanggaran from "./FormFieldsPelanggaran";
import { compressImage } from "./compressImage";

interface AddPelanggaranDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  data: any;
  onChange: (key: string, value: any) => void;
  onSubmit: () => void;
  loading?: boolean;
}

export default function AddPelanggaranDialog({
  open,
  setOpen,
  data,
  onChange,
  onSubmit,
  loading = false,
}: AddPelanggaranDialogProps) {
  if (!open) return null;

  return (
    <div
      className="pelanggaran-dialog-overlay"
      onClick={() => setOpen(false)}
    >
      <div
        className="pelanggaran-dialog-box"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="pelanggaran-dialog-title">
          Tambah Pelanggaran Siswa
        </h2>

        {/* FORM */}
        <div className="pelanggaran-dialog-content">
          <FormFieldsPelanggaran
            data={data}
            onChange={onChange}
          />
        </div>

        {/* FOOTER */}
        <div className="pelanggaran-dialog-actions">
          <button
            className="pelanggaran-btn-cancel"
            onClick={() => setOpen(false)}
            disabled={loading}
          >
            Batal
          </button>

          <button
            className="pelanggaran-btn-primary"
            onClick={onSubmit}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="spin" />
                Menyimpan...
              </>
            ) : (
              "Simpan Data"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}