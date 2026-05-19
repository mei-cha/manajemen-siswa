'use client'

import React, { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import SiswaTable from "@/components/siswa/SiswaTable"

export type Siswa = {
  id: string
  nama: string
  nis: string
  kelas_id: string
  gender: string
  tanggal_lahir: string
  nama_kelas: string
}

export type Kelas = {
  id: string
  nama_kelas: string
}

export default function SiswaPage() {
  const [siswa, setSiswa] = useState<Siswa[]>([])
  const [kelas, setKelas] = useState<Kelas[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    setLoading(true)

    // 🔥 JOIN students + classes
    const { data, error } = await supabase
      .from("students")
      .select(`
        id,
        name,
        nis,
        class_id,
        gender,
        birth_date,
        classes (
          name
        )
      `)

    if (error) {
      console.error(error)
      setLoading(false)
      return
    }

    // 🔥 mapping siswa
    const mappedSiswa: Siswa[] = (data || []).map((item: any) => ({
      id: item.id,
      nama: item.name,
      nis: item.nis,
      kelas_id: item.class_id,
      gender: item.gender,
      tanggal_lahir: item.birth_date,
      nama_kelas: item.classes?.name || "-",
    }))

    // 🔥 ambil kelas juga
    const { data: kelasData } = await supabase
      .from("classes")
      .select("*")

    const mappedKelas: Kelas[] = (kelasData || []).map((k: any) => ({
      id: k.id,
      nama_kelas: k.name,
    }))

    setSiswa(mappedSiswa)
    setKelas(mappedKelas)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="page-container">

      <div className="page-header">
        <h1>Data Siswa</h1>
        <p>Manajemen data murid</p>
      </div>

      {loading ? (
        <div className="siswa-skeleton">

          {/* top action */}
          <div className="siswa-skeleton-top">

            <div className="skeleton-left">
              <div className="skeleton-search"></div>
              <div className="skeleton-filter"></div>
            </div>

            <div className="skeleton-button"></div>

          </div>

          {/* table */}
          <div className="skeleton-table">

            <div className="skeleton-row header"></div>

            <div className="skeleton-row"></div>
            <div className="skeleton-row"></div>
            <div className="skeleton-row"></div>
            <div className="skeleton-row"></div>
            <div className="skeleton-row"></div>
            <div className="skeleton-row"></div>

          </div>

        </div>
      ) : (
        <SiswaTable 
          data={siswa} 
          kelas={kelas}
          refreshData={fetchData}
        />
      )}

    </div>
  )
}