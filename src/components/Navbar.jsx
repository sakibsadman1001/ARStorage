import React, { useState } from "react";
import { Search, LogOut } from "lucide-react";

export default function Navbar({ user, onSignOut, searchQuery, setSearchQuery }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={styles.nav}>
      {/* Logo */}
      <div style={styles.logo}>
        <svg width="28" height="28" viewBox="0 0 87.3 78" xmlns="http://www.w3.org/2000/svg">
          <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/>
          <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47"/>
          <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/>
          <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/>
          <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/>
          <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 27h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/>
        </svg>
        <span style={styles.logoText}>Drive</span>
      </div>

      {/* Search */}
      <div style={styles.searchWrap}>
        <Search size={18} color="#5f6368" style={{ flexShrink: 0 }} />
        <input
          style={styles.searchInput}
          placeholder="Search in Drive"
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