'use client'

import React, { useState, useEffect } from "react"
import { Edit2, Trash2, Plus } from "lucide-react"
import { supabase } from "@/lib/supabase"
import type { Siswa, Kelas } from "@/types"

import AddSiswaDialog from "@/components/siswa/AddSiswaDialog"
import EditSiswaDialog from "@/components/siswa/EditSiswaDialog"
import ConfirmDeleteDialog from "@/components/layout/DeleteDialog"

interface Props {
  data?: Siswa[]
  kelas: Kelas[]
  refreshData: () => void
}

export default function SiswaTable({ data = [], kelas, refreshData }: Props) {

  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 5000) // 5 detik
  
    return () => clearTimeout(timer)
  }, [search])

  const [filterKelas, setFilterKelas] = useState<string>("all") 

  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 5

  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  const [selectedSiswa, setSelectedSiswa] = useState<any>(null)
  const [formData, setFormData] = useState<any>({})

  // 🔍 FILTER (FIX TOTAL)
  const filteredData = data.filter((item) => {
    const matchSearch =
    item.nama.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    item.nis.includes(debouncedSearch)

    const matchKelas =
      filterKelas === "all" ||
      item.kelas_id?.toString() === filterKelas // 🔥 FIX PENTING

    return matchSearch && matchKelas
  })

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage

  const paginatedData = filteredData.slice(startIndex, endIndex)

  // 🔧 HANDLE FORM
  const handleChange = (key: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [key]: value,
    }))
  }

  // ADD
  const handleAdd = async () => {
    if (!formData.nama || !formData.nis || !formData.kelas_id) {
      alert("Semua field wajib diisi")
      return
    }

    const { error } = await supabase.from("students").insert({
      name: formData.nama,
      nis: formData.nis,
      class_id: formData.kelas_id,
      gender: formData.gender,
      birth_date: formData.tanggal_lahir,
    })

    if (error) {
      console.warn(error)
      alert(error.message)
      return
    }

    setIsAddOpen(false)
    refreshData()
  }

  // EDIT
  const handleEdit = async () => {
    if (!formData.id) return

    const { error } = await supabase
      .from("students")
      .update({
        name: formData.nama,
        nis: formData.nis,
        class_id: formData.kelas_id,
        gender: formData.gender,
        birth_date: formData.tanggal_lahir,
      })
      .eq("id", formData.id)

    if (error) {
      console.warn(error)
      alert(error.message)
      return
    }

    setIsEditOpen(false)
    refreshData()
  }

  // DELETE
  const handleDelete = async () => {
    if (!selectedSiswa) return

    const { error } = await supabase
      .from("students")
      .delete()
      .eq("id", selectedSiswa.id)

    if (error) {
      console.warn(error)
      alert(error.message)
      return
    }

    setIsDeleteOpen(false)
    refreshData()
  }

  return (
    <div className="siswa-table">

      {/* TOOLBAR */}
      <div className="kelas-toolbar">

  {/* LEFT */}
  <div className="kelas-search">
    <input
      placeholder="Cari nama atau NIS..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>

  {/* RIGHT */}
  <button
    className="kelas-btn-add"
    onClick={() => setIsAddOpen(true)}
  >
    <Plus size={16} /> Tambah
  </button>

</div>

      {/* TABLE */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>NIS</th>
              <th>Kelas</th>
              <th>Gender</th>
              <th>Tanggal Lahir</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              paginatedData.map((item, index) => (
                <tr key={item.id}>
                  <td>{startIndex + index + 1}</td>
                  <td>{item.nama}</td>
                  <td>{item.nis}</td>
                  <td>{item.nama_kelas}</td>
                  <td>{item.gender}</td>
                  <td>{item.tanggal_lahir}</td>
                  <td>

                    <button
                      className="btn-edit"
                      onClick={() => {
                        setSelectedSiswa(item)
                        setFormData(item)
                        setIsEditOpen(true)
                      }}
                    >
                      <Edit2 size={14} />
                    </button>

                    <button
                      className="btn-delete"
                      onClick={() => {
                        setSelectedSiswa(item)
                        setIsDeleteOpen(true)
                      }}
                    >
                      <Trash2 size={14} />
                    </button>

                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="empty">
                  Tidak ada data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>


      <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
            marginTop: "16px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            style={{
              padding: "8px 12px",
              borderRadius: "6px",
              border: "1px solid #e5e7eb",
              cursor: "pointer",
            }}
          >
            Prev
          </button>

          <span>
            Halaman {currentPage} / {totalPages || 1}
          </span>

          <button
            onClick={() =>
              setCurrentPage((prev) =>
                Math.min(prev + 1, totalPages)
              )
            }
            disabled={currentPage === totalPages || totalPages === 0}
            style={{
              padding: "8px 12px",
              borderRadius: "6px",
              border: "1px solid #e5e7eb",
              cursor: "pointer",
            }}
          >
            Next
          </button>
        </div>
    
      {/* DIALOG */}
      <AddSiswaDialog
        open={isAddOpen}
        setOpen={setIsAddOpen}
        data={formData}
        onChange={handleChange}
        onSubmit={handleAdd}
        kelas={kelas}
      />

      <EditSiswaDialog
        open={isEditOpen}
        setOpen={setIsEditOpen}
        data={formData}
        onChange={handleChange}
        onSubmit={handleEdit}
        kelas={kelas}
      />

      <ConfirmDeleteDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
      />

    </div>
  )
}