import React, { useState } from "react";
import { Search, LogOut } from "lucide-react";

export default function Navbar({ user, onSignOut, searchQuery, setSearchQuery }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={styles.nav}>
      {/* Logo */}
      <div style={styles.logo}>
        <img src="/logo.png" alt="ARS Logo" style={{ width: 36, height: 36, objectFit: "contain" }} />
        <span style={styles.logoText}>ARS</span>
      </div>

      {/* Search */}
      <div style={styles.searchWrap}>
        <Search size={18} color="#5f6368" style={{ flexShrink: 0 }} />
        <input
          style={styles.searchInput}
          placeholder="Search in ARS"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* User avatar */}
      <div style={{ position: "relative" }}>
        <img
          src={user?.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || "User")}&background=1a73e8&color=fff`}
          alt="avatar"
          style={styles.avatar}
          onClick={() => setMenuOpen((p) => !p)}
          title={user?.displayName}
        />
        {menuOpen && (
          <div style={styles.menu}>
            <div style={styles.menuUser}>
              <strong style={{ fontSize: 14 }}>{user?.displayName}</strong>
              <span style={{ fontSize: 12, color: "#5f6368" }}>{user?.email}</span>
            </div>
            <hr style={{ border: "none", borderTop: "1px solid #e8eaed", margin: "4px 0" }} />
            <button style={styles.menuItem} onClick={() => { setMenuOpen(false); onSignOut(); }}>
              <LogOut size={16} /> Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

const styles = {
  nav: {
    height: 64,
    display: "flex",
    alignItems: "center",
    gap: 16,
    padding: "0 16px",
    borderBottom: "1px solid #e8eaed",
    background: "#fff",
    flexShrink: 0,
  },
  logo: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0, minWidth: 200 },
  logoText: { fontSize: 22, fontFamily: "'Google Sans', sans-serif", color: "#5f6368" },
  searchWrap: {
    flex: 1, maxWidth: 720,
    display: "flex", alignItems: "center", gap: 12,
    background: "#f1f3f4", borderRadius: 24,
    padding: "10px 20px",
  },
  searchInput: {
    flex: 1, border: "none", background: "transparent",
    outline: "none", fontSize: 16, color: "#202124",
  },
  avatar: { width: 36, height: 36, borderRadius: "50%", cursor: "pointer", display: "block" },
  menu: {
    position: "absolute", right: 0, top: 44, width: 260,
    background: "#fff", border: "1px solid #dadce0", borderRadius: 8,
    boxShadow: "0 2px 10px rgba(0,0,0,.15)", zIndex: 100,
    overflow: "hidden",
  },
  menuUser: { padding: "16px 16px 12px", display: "flex", flexDirection: "column", gap: 2 },
  menuItem: {
    width: "100%", textAlign: "left", padding: "10px 16px",
    display: "flex", alignItems: "center", gap: 12,
    color: "#202124", cursor: "pointer",
    transition: "background .15s",
    fontSize: 14,
  },
};