'use client'

import React from "react"
import { AlertTriangle } from "lucide-react"

interface DeleteDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title?: string
  description?: string
}

export default function DeleteDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Yakin Hapus Data?",
  description = "Tindakan ini tidak bisa dibatalkan. Data akan dihapus secara permanen.",
}: DeleteDialogProps) {

  if (!isOpen) return null // 🔥 ini pengganti Dialog open

  return (
    <div className="dialog-overlay">

      <div className="dialog-box">

        {/* ICON */}
        <div className="dialog-icon">
          <AlertTriangle size={24} />
        </div>

        {/* TITLE */}
        <h2 className="dialog-title">{title}</h2>

        {/* DESC */}
        <p className="dialog-desc">{description}</p>

        {/* ACTION */}
        <div className="dialog-actions">
          <button className="btn-cancel" onClick={onClose}>
            Batal
          </button>

          <button className="btn-danger" onClick={onConfirm}>
            Ya, Hapus
          </button>
        </div>

      </div>
    </div>
  )
}