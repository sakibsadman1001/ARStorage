import React, { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setError("Sign-in failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoRow}>
          <img src="/logo.png" alt="ARS Logo" style={{ width: 56, height: 56, objectFit: "contain" }} />
        </div>

        <h1 style={styles.heading}>Sign in to ARS</h1>
        <p style={styles.sub}>All-Rounded Storage Solution</p>

        {error && <p style={styles.error}>{error}</p>}

        <button style={styles.googleBtn} onClick={handleGoogleLogin} disabled={loading}>
          {!loading && (
            <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
              <path d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 6.293C4.672 4.166 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
          )}
          {loading ? "Signing in…" : "Sign in with Google"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #f8f9fa 0%, #e8f0fe 100%)",
  },
  card: {
    background: "#fff",
    borderRadius: 24,
    padding: "48px 56px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,.12), 0 8px 32px rgba(26,115,232,.08)",
    maxWidth: 420,
    width: "90%",
  },
  logoRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 24,
  },
  logoText: {
    fontSize: 32,
    fontFamily: "'Google Sans', sans-serif",
    color: "#202124",
    fontWeight: 400,
  },
  heading: {
    fontSize: 24,
    fontWeight: 400,
    fontFamily: "'Google Sans', sans-serif",
    color: "#202124",
    marginBottom: 8,
  },
  sub: {
    color: "#5f6368",
    marginBottom: 32,
    fontSize: 14,
  },
  error: {
    color: "#d93025",
    background: "#fce8e6",
    padding: "10px 16px",
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 13,
  },
  googleBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    width: "100%",
    padding: "12px 24px",
    border: "1px solid #dadce0",
    borderRadius: 24,
    background: "#fff",
    color: "#3c4043",
    fontSize: 14,
    fontWeight: 500,
    fontFamily: "'Google Sans', sans-serif",
    cursor: "pointer",
    transition: "background .15s, box-shadow .15s",
  },
};