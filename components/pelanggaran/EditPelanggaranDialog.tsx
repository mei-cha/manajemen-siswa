'use client';

import React from "react";
import { Loader2 } from "lucide-react";
import FormFieldsPelanggaran from "./FormFieldsPelanggaran";

interface Props {
  open: boolean;
  setOpen: (open: boolean) => void;
  data: any;
  onChange: (key: string, value: any) => void;
  onSubmit: () => void;
  loading?: boolean;
}

export default function EditPelanggaranDialog({
  open,
  setOpen,
  data,
  onChange,
  onSubmit,
  loading = false,
}: Props) {
  if (!open) return null;

  return (
    <div className="pelanggaran-dialog-overlay" onClick={() => setOpen(false)}>
      <div className="pelanggaran-dialog-box" onClick={(e) => e.stopPropagation()}>

        <h2>Edit Pelanggaran</h2>

        <FormFieldsPelanggaran data={data} onChange={onChange} />

        <div className="pelanggaran-dialog-actions">

          <button
            className="pelanggaran-btn-cancel"
            onClick={() => setOpen(false)}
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
                Updating...
              </>
            ) : (
              "Update"
            )}
          </button>

        </div>

      </div>
    </div>
  );
}
