'use client';

import React, { useState, useEffect } from "react";
import { Search, Plus, Edit2, Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Kelas } from "@/types"

import AddKelasDialog from "./AddKelasDialog";
import EditKelasDialog from "./EditKelasDialog";
import ConfirmDeleteDialog from "@/components/layout/DeleteDialog";


interface Props {
  data?: Kelas[];
  refreshData: () => void;
}

export default function KelasTable({ data = [], refreshData }: Props) {
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 5000) // 5 detik
  
    return () => clearTimeout(timer)
  }, [search])

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [selectedKelas, setSelectedKelas] = useState<Kelas | null>(null);
  const [formData, setFormData] = useState({ nama_kelas: "" });

  // 🔍 FILTER
  const filteredData = data.filter((item) =>
    item.nama_kelas.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // ✅ ADD
  const handleAdd = async () => {
    if (!formData.nama_kelas) return alert("Nama kelas wajib diisi");

    const { error } = await supabase.from("classes").insert({
      name: formData.nama_kelas,
    });

    if (error) {
      console.error(error);
      return alert("Gagal tambah kelas");
    }

    setIsAddOpen(false);
    refreshData();
  };

  // ✅ EDIT
  const handleEdit = async () => {
    if (!selectedKelas) return;

    const { error } = await supabase
      .from("classes")
      .update({
        name: selectedKelas.nama_kelas,
      })
      .eq("id", selectedKelas.id);

    if (error) {
      console.error(error);
      return alert("Gagal update kelas");
    }

    setIsEditOpen(false);
    refreshData();
  };

  // ✅ DELETE
  const handleDelete = async () => {
    if (!selectedKelas) return;

    const { error } = await supabase
      .from("classes")
      .delete()
      .eq("id", selectedKelas.id);

    if (error) {
      console.error(error);
      return alert("Gagal hapus kelas");
    }

    setIsDeleteOpen(false);
    refreshData();
  };

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const totalPages = Math.ceil(
    filteredData.length / itemsPerPage
  );

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const paginatedData =
    filteredData.slice(
      startIndex,
      startIndex + itemsPerPage
    );


  return (
    <div className="kelas-table">

      {/* TOOLBAR */}
      <div className="kelas-toolbar">
        <div className="kelas-search">
          <Search size={16} />
          <input
            placeholder="Cari kelas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          className="kelas-btn-add"
          onClick={() => {
            setFormData({ nama_kelas: "" });
            setIsAddOpen(true);
          }}
        >
          <Plus size={16} /> Tambah
        </button>
      </div>

      {/* TABLE */}
      <div className="kelas-table-wrapper">
        <table>
          <thead>
            <tr>
              <th style={{ width: "80px" }}>NO</th>
              <th>NAMA KELAS</th>
              <th style={{ width: "200px", textAlign: "center" }}>AKSI</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              paginatedData.map((item, index) => (
                <tr key={item.id}>
                  <td style={{ textAlign: "center" }}>{startIndex + index + 1}</td>
                  <td>{item.nama_kelas}</td>
                  <td>
                    <div className="kelas-actions">

                      <button
                        className="kelas-btn-edit"
                        onClick={() => {
                          setSelectedKelas(item);
                          setIsEditOpen(true);
                        }}
                      >
                        <Edit2 size={14} />
                      </button>

                      <button
                        className="kelas-btn-delete"
                        onClick={() => {
                          setSelectedKelas(item);
                          setIsDeleteOpen(true);
                        }}
                      >
                        <Trash2 size={14} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="kelas-empty">
                  {search ? "Tidak ditemukan." : "Belum ada data."}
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
      <AddKelasDialog
        open={isAddOpen}
        setOpen={setIsAddOpen}
        data={formData}
        onChange={(k, v) => setFormData({ ...formData, [k]: v })}
        onSubmit={handleAdd}
      />

      <EditKelasDialog
        open={isEditOpen}
        setOpen={setIsEditOpen}
        data={selectedKelas}
        onChange={(k, v) =>
          setSelectedKelas(prev =>
            prev ? { ...prev, [k]: v } : null
          )
        }
        onSubmit={handleEdit}
      />

      <ConfirmDeleteDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
        title="Hapus Kelas?"
        description={`Yakin hapus ${selectedKelas?.nama_kelas}?`}
      />
    </div>
  );
}