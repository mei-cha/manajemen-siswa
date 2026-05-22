'use client';

import { supabase } from "@/lib/supabase";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, Plus, MoreHorizontal, Eye, Edit2, Trash2 } from "lucide-react";

import AddPelanggaranDialog from "./AddPelanggaranDialog";
import EditPelanggaranDialog from "./EditPelanggaranDialog";
import { Pelanggaran } from "@/types/pelanggaran";

interface PelanggaranTableProps {
  data?: Pelanggaran[];
}

const initialForm = {
  student_id: "",
  search_siswa: "", // 🔥 TAMBAH INI
  type: "",
  tingkat: "",
  poin: 0,
  tanggal: "",
  status: "Aktif",
  lokasi: "",
  deskripsi: "",
  bukti_foto: null,
};
export default function PelanggaranTable({ data = [] }: PelanggaranTableProps) {

  const router = useRouter();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 5000); // 5 detik
  
    return () => clearTimeout(timer);
  }, [search]);

  const getQRCodeUrl = (id: string) => {
    const detailUrl = `http://localhost:3000/violation/${id}`;

    return `https://api.qrserver.com/v1/create-qr-code/?size=70x70&data=${encodeURIComponent(detailUrl)}`;
  };

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const [formData, setFormData] = useState<any>(initialForm);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // 🔥 STATE SISWA
  const [siswaList, setSiswaList] = useState<any[]>([]);

  // 🔥 FETCH SISWA
  useEffect(() => {
    const fetchSiswa = async () => {
      const { data } = await supabase
        .from("students")
        .select("id, name, nis");

      setSiswaList(data || []);
    };

    fetchSiswa();
  }, []);

  // 🔍 FILTER
  const filteredData = (data || []).filter((item) =>
    `${item.nama_siswa} ${item.jenis_pelanggaran}`
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase())
  );

  // ✏️ FORM
  const handleFormChange = (key: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  };

  const handleEditChange = (key: string, value: any) => {
    setSelectedItem((prev: any) =>
      prev ? { ...prev, [key]: value } : prev
    );
  };

  // 🔥 UPDATE
  const handleEditSubmit = async () => {
    if (!selectedItem) return;

    const { error } = await supabase
      .from("violations")
      .update({
        type: selectedItem.type,
        level: selectedItem.tingkat?.toLowerCase(),
        points: selectedItem.poin,
        date: selectedItem.tanggal,
        location: selectedItem.lokasi,
        description: selectedItem.deskripsi,
        status: selectedItem.status === "Aktif" ? "aktif" : "selesai",
      })
      .eq("id", selectedItem.id);

    if (error) {
      console.error(error);
      alert("Gagal update");
      return;
    }

    alert("Berhasil update");
    setIsEditOpen(false);
    window.location.reload();
  };

  const handleAddSubmit = async () => {
  try {
    if (!formData.student_id) {
      alert("Pilih siswa dulu!");
      return;
    }

    if (!formData.tanggal) {
      alert("Tanggal wajib diisi!");
      return;
    }

    if (!formData.type) {
      alert("Jenis pelanggaran wajib diisi!");
      return;
    }

    if (!formData.poin) {
      alert("Poin wajib diisi!");
      return;
    }

    const imageUrl = formData.bukti_foto;

    const { error } = await supabase
      .from("violations")
      .insert({
        student_id: formData.student_id,
        type: formData.type,
        level: formData.tingkat?.toLowerCase(),
        points: Number(formData.poin),
        date: formData.tanggal,
        location: formData.lokasi,
        description: formData.deskripsi,
        status: "aktif",
        proof_image: imageUrl,
      });

    if (error) {
      console.error(error);
      alert("Gagal tambah data");
      return;
    }

    
    alert("Berhasil update");
    setIsEditOpen(false);
    window.location.reload();

  } catch (err) {
    console.error(err);
    alert("Terjadi kesalahan");
  }
};

  const handleDetail = (id: string) => {
    router.push(`/violation/${id}`);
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

    const handleDelete = async (id: string) => {
      const { error } = await supabase
        .from("violations")
        .delete()
        .eq("id", id);
    
      if (error) {
        console.error(error);
        alert("Gagal hapus data");
        return;
      }
    
      alert("Berhasil hapus data");
      window.location.reload();
    };

  return (
    <div className="pelanggaran-table">

      {/* HEADER */}
      <div className="pelanggaran-toolbar">
        <div className="pelanggaran-search">
          <Search size={16} />
          <input
            placeholder="Cari nama atau pelanggaran..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          className="pelanggaran-btn-add"
          onClick={() => {
            setFormData(initialForm);
            setIsAddOpen(true);
          }}
        >
          <Plus size={16} /> Tambah
        </button>
      </div>

      {/* TABLE */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>NO</th>
              <th>NAMA</th>
              <th>KELAS</th>
              <th>JENIS</th>
              <th>STATUS</th>
              <th>POIN</th>
              <th>QR</th>
              <th>AKSI</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item, index) => (
              <tr key={item.id}>
                <td>{startIndex + index + 1}</td>
                <td>{item.nama_siswa}</td>
                <td>{item.kelas}</td>
                <td>{item.jenis_pelanggaran}</td>
                <td>
                  <span className={`pelanggaran-status ${item.status === "Aktif" ? "active" : "done"}`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <span className="pelanggaran-poin">{item.poin}</span>
                </td>
                <td className="p-4">
                  <img
                    src={getQRCodeUrl(item.id)}
                    alt="QR"
                    className="w-8 h-8"
                  />
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn-icon" onClick={() => handleDetail(item.id)}>
                      <Eye size={16} />
                    </button>
                    <button className="btn-icon" onClick={() => {
                      setSelectedItem(item);
                      setIsEditOpen(true);
                    }}>
                      <Edit2 size={16} />
                    </button>
                    <button className="btn-icon" onClick={() => handleDelete(item.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>  
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-pagination">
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

      <AddPelanggaranDialog
        open={isAddOpen}
        setOpen={setIsAddOpen}
        data={{ ...formData, siswaList }}
        onChange={handleFormChange}
        onSubmit={handleAddSubmit}
      />


      {/* 🔥 KIRIM SISWA KE FORM */}
      <EditPelanggaranDialog
        open={isEditOpen}
        setOpen={setIsEditOpen}
        data={{ ...selectedItem, siswaList }} // 🔥 INI FIX NYA
        onChange={handleEditChange}
        onSubmit={handleEditSubmit}
      />
    </div>
  );
}