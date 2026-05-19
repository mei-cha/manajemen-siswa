'use client'

import ReCAPTCHA from "react-google-recaptcha"
import type { CSSProperties } from "react"
import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff
} from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] =
    useState("")
  const [confirmPassword, setConfirmPassword] =
    useState("")

  const [showPass, setShowPass] =
    useState(false)

  const [showConfirm, setShowConfirm] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  const [captchaToken, setCaptchaToken] =
    useState<string | null>(null)

  const handleCaptcha = (
    token: string | null
  ) => {
    setCaptchaToken(token)
  }

  // VALIDASI EMAIL
  const validateEmail = (
    email: string
  ) => {
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    return emailRegex.test(email)
  }

  const handleRegister = async () => {

    // VALIDASI KOSONG
    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      alert("Semua field wajib diisi")
      return
    }

    // VALIDASI EMAIL
    if (!validateEmail(email)) {
      alert("Format email tidak valid")
      return
    }

    // VALIDASI PASSWORD
    if (password !== confirmPassword) {
      alert("Password tidak sama")
      return
    }

    // VALIDASI CAPTCHA
    if (!captchaToken) {
      alert(
        "Silakan centang reCAPTCHA terlebih dahulu"
      )
      return
    }

    setLoading(true)

    const { error } =
      await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            nama: name,
          },
        },
      })

    if (error) {
      alert(error.message)
      setLoading(false)
      return
    }

    alert(
      "Berhasil daftar! Silakan login."
    )

    router.push("/login")
  }

  return (
    <div style={container}>
      <div style={card}>

        {/* AVATAR */}
        <div style={avatarWrapper}>
          <div style={avatar}>
            <User
              size={28}
              color="white"
            />
          </div>
        </div>

        <h1 style={title}>
          Create Account
        </h1>

        <p style={subtitle}>
          Join us today! It takes only
          a few steps.
        </p>

        {/* NAME */}
        <div style={inputWrapper}>
          <User
            size={18}
            style={icon}
          />

          <input
            type="text"
            required
            disabled={loading}
            placeholder="Your full name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            style={input}
          />
        </div>

        {/* EMAIL */}
        <div style={inputWrapper}>
          <Mail
            size={18}
            style={icon}
          />

          <input
            type="email"
            required
            disabled={loading}
            placeholder="Your email address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={input}
          />
        </div>

        {/* PASSWORD */}
        <div style={inputWrapper}>
          <Lock
            size={18}
            style={icon}
          />

          <input
            type={
              showPass
                ? "text"
                : "password"
            }
            required
            disabled={loading}
            placeholder="Your password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            style={input}
          />

          <button
            type="button"
            disabled={loading}
            onClick={() =>
              setShowPass(!showPass)
            }
            style={eye}
          >
            {showPass ? (
              <EyeOff size={16} />
            ) : (
              <Eye size={16} />
            )}
          </button>
        </div>

        {/* CONFIRM PASSWORD */}
        <div style={inputWrapper}>
          <Lock
            size={18}
            style={icon}
          />

          <input
            type={
              showConfirm
                ? "text"
                : "password"
            }
            required
            disabled={loading}
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
            style={input}
          />

          <button
            type="button"
            disabled={loading}
            onClick={() =>
              setShowConfirm(
                !showConfirm
              )
            }
            style={eye}
          >
            {showConfirm ? (
              <EyeOff size={16} />
            ) : (
              <Eye size={16} />
            )}
          </button>
        </div>

        {/* CAPTCHA */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "16px",
            marginBottom: "8px",
            opacity: loading ? 0.6 : 1,
            pointerEvents: loading
              ? "none"
              : "auto",
          }}
        >
          <ReCAPTCHA
            sitekey={
              process.env
                .NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
              ""
            }
            onChange={handleCaptcha}
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={handleRegister}
          disabled={loading}
          style={{
            ...button,
            opacity: loading ? 0.6 : 1,
            cursor: loading
              ? "not-allowed"
              : "pointer",
          }}
        >
          {loading
            ? "Loading..."
            : "Register"}
        </button>

        {/* FOOTER */}
        <p style={footer}>
          Sudah punya akun?{" "}
          <span
            onClick={() =>
              !loading &&
              router.push("/login")
            }
            style={link}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  )
}

/* ================= STYLE ================= */

const container: CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f9fafb",
}

const card: CSSProperties = {
  width: "100%",
  maxWidth: "420px",
  background: "white",
  padding: "32px",
  borderRadius: "14px",
  boxShadow:
    "0 6px 25px rgba(0,0,0,0.08)",
}

const avatarWrapper: CSSProperties = {
  display: "flex",
  justifyContent: "center",
  marginBottom: "16px",
}

const avatar: CSSProperties = {
  width: "64px",
  height: "64px",
  borderRadius: "50%",
  background: "#3b82f6",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow:
    "0 6px 16px rgba(59,130,246,0.3)",
}

const title: CSSProperties = {
  textAlign: "center",
  fontSize: "22px",
  fontWeight: "bold",
}

const subtitle: CSSProperties = {
  textAlign: "center",
  fontSize: "13px",
  color: "#6b7280",
  marginBottom: "20px",
}

const inputWrapper: CSSProperties = {
  position: "relative",
  marginBottom: "12px",
}

const icon: CSSProperties = {
  position: "absolute",
  top: "50%",
  left: "10px",
  transform: "translateY(-50%)",
  color: "#9ca3af",
}

const input: CSSProperties = {
  width: "100%",
  padding: "10px 36px 10px 34px",
  borderRadius: "8px",
  border: "1px solid #e5e7eb",
  outline: "none",
  background: "#f9fafb",
  boxSizing: "border-box",
}

const eye: CSSProperties = {
  position: "absolute",
  right: "10px",
  top: "50%",
  transform: "translateY(-50%)",
  cursor: "pointer",
  color: "#9ca3af",
  background: "transparent",
  border: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}

const button: CSSProperties = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#2563eb",
  color: "white",
  marginTop: "10px",
  fontWeight: 500,
  transition: "0.2s ease",
}

const footer: CSSProperties = {
  textAlign: "center",
  marginTop: "12px",
  fontSize: "14px",
}

const link: CSSProperties = {
  color: "#2563eb",
  cursor: "pointer",
}