'use client'

import {
  useState,
  CSSProperties,
} from "react"

import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react"

export default function LoginPage() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] =
    useState("")

  const [loading, setLoading] =
    useState(false)

  const [showPassword, setShowPassword] =
    useState(false)

  // VALIDASI EMAIL
  const validateEmail = (email: string) => {
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    return emailRegex.test(email)
  }

  const handleLogin = async () => {
    // VALIDASI KOSONG
    if (!email || !password) {
      alert("Email dan password wajib diisi")
      return
    }

    // VALIDASI FORMAT EMAIL
    if (!validateEmail(email)) {
      alert("Format email tidak valid")
      return
    }

    setLoading(true)

    setLoading(true)

try {
  console.log("EMAIL:", email)
  console.log(
    "SUPABASE URL:",
    process.env.NEXT_PUBLIC_SUPABASE_URL
  )

  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password,
    })

  console.log("DATA:", data)
  console.log("ERROR:", error)

  if (error) {
    if (
      error.message.includes(
        "Email not confirmed"
      )
    ) {
      alert("Email belum diverifikasi")
    } else if (
      error.message.includes(
        "Invalid login credentials"
      )
    ) {
      alert("Email atau password salah")
    } else {
      alert(error.message)
    }

    setLoading(false)
    return
  }

  window.location.href = "/"
} catch (err) {
  console.error("FETCH ERROR:", err)

  alert(
    "Gagal connect ke Supabase. Cek console."
  )

  setLoading(false)
}

    window.location.href = "/"
  }


  
  return (
    <div style={containerStyle}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleLogin()
        }}
        style={cardStyle}
      >
        <h1 style={titleStyle}>Login</h1>

        {/* EMAIL */}
        <div style={inputWrapper}>
          <Mail
            size={18}
            style={iconStyle}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            disabled={loading}
            autoComplete="email"
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={inputStyle}
          />
        </div>

        {/* PASSWORD */}
        <div style={inputWrapper}>
          <Lock
            size={18}
            style={iconStyle}
          />

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="Password"
            value={password}
            required
            disabled={loading}
            autoComplete="current-password"
            onChange={(e) =>
              setPassword(e.target.value)
            }
            style={{
              ...inputStyle,
              paddingRight: "40px",
            }}
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            style={eyeButtonStyle}
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          style={{
            ...buttonStyle,
            opacity: loading ? 0.6 : 1,
            cursor: loading
              ? "not-allowed"
              : "pointer",
          }}
        >
          {loading
            ? "Loading..."
            : "Login"}
        </button>

        {/* FOOTER */}
        <p style={footerText}>
          Belum punya akun?{" "}
          <span
            onClick={() =>
              !loading &&
              router.push("/register")
            }
            style={linkStyle}
          >
            Daftar
          </span>
        </p>
      </form>
    </div>
  )
}

/* ================= STYLES ================= */

const containerStyle: CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f9fafb",
}

const cardStyle: CSSProperties = {
  width: "100%",
  maxWidth: "400px",
  background: "white",
  padding: "32px",
  borderRadius: "12px",
  boxShadow:
    "0 4px 20px rgba(0,0,0,0.08)",
}

const titleStyle: CSSProperties = {
  textAlign: "center",
  fontSize: "24px",
  fontWeight: "bold",
  marginBottom: "24px",
}

const inputWrapper: CSSProperties = {
  position: "relative",
  marginBottom: "12px",
}

const iconStyle: CSSProperties = {
  position: "absolute",
  top: "50%",
  left: "10px",
  transform: "translateY(-50%)",
  color: "#9ca3af",
}

const inputStyle: CSSProperties = {
  width: "100%",
  padding: "10px 10px 10px 34px",
  borderRadius: "6px",
  border: "1px solid #e5e7eb",
  outline: "none",
  boxSizing: "border-box",
}

const eyeButtonStyle: CSSProperties = {
  position: "absolute",
  right: "10px",
  top: "50%",
  transform: "translateY(-50%)",
  background: "transparent",
  border: "none",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#6b7280",
}

const buttonStyle: CSSProperties = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "none",
  background: "#2563eb",
  color: "white",
  fontWeight: 500,
  transition: "0.2s ease",
}

const footerText: CSSProperties = {
  textAlign: "center",
  marginTop: "12px",
  fontSize: "14px",
}

const linkStyle: CSSProperties = {
  color: "#2563eb",
  cursor: "pointer",
}