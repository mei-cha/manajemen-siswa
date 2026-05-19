'use client'

import React from "react"
import FormFields from "@/components/layout/FormFields"
import type { Kelas } from "@/types"


interface EditSiswaDialogProps {
  open: boolean
  setOpen: (open: boolean) => void
  data: any
  onChange: (key: string, value: string | number) => void
  onSubmit: () => void
  kelas: Kelas[]
}

export default function EditSiswaDialog({
  open,
  setOpen,
  data,
  onChange,
  onSubmit,
  kelas,
}: EditSiswaDialogProps) {

  if (!open) return null // 🔥 pengganti Dialog

  return (
    <div className="dialog-overlay">

      <div className="dialog-box" style={{ width: "400px" }}>

        {/* TITLE */}
        <h2 className="dialog-title">
          Edit Data Siswa
        </h2>

        {/* FORM (reuse) */}
        <FormFields
          data={data}
          onChange={onChange}
          kelas={kelas}
        />

        {/* ACTION */}
        <div className="dialog-actions" style={{ marginTop: "16px" }}>
          <button
            className="btn-cancel"
            onClick={() => setOpen(false)}
          >
            Batal
          </button>

          <button
            className="btn-edit"
            onClick={onSubmit}
          >
            Update Data
          </button>
        </div>

      </div>
    </div>
  )
}