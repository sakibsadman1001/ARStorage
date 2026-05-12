import React from "react";
import { Plus, Upload, HardDrive, Star, Trash2, Clock } from "lucide-react";

export default function Sidebar({ onNewFolder, onUploadFile, onGoHome }) {
  return (
    <aside style={styles.sidebar}>
      {/* New button */}
      <div style={styles.newBtnWrap}>
        <button style={styles.newBtn} onClick={() => {}}>
          <Plus size={20} />
          <span>New</span>
          {/* Dropdown hint */}
        </button>
        {/* Inline actions below New button */}
        <div style={styles.quickActions}>
          <button style={styles.quickBtn} onClick={onUploadFile}>
            <Upload size={15} color="#1a73e8" /> Upload file
          </button>
          <button style={styles.quickBtn} onClick={onNewFolder}>
            <Plus size={15} color="#1a73e8" /> New folder
          </button>
        </div>
      </div>

      <nav style={styles.nav}>
        <SidebarItem icon={<HardDrive size={18} />} label="My Drive" active onClick={onGoHome} />
        <SidebarItem icon={<Clock size={18} />} label="Recent" />
        <SidebarItem icon={<Star size={18} />} label="Starred" />
        <SidebarItem icon={<Trash2 size={18} />} label="Trash" />
      </nav>

      {/* Storage indicator */}
      <div style={styles.storageSection}>
        <div style={styles.storageBar}>
          <div style={styles.storageFill} />
        </div>
        <p style={styles.storageText}>Storage</p>
        <p style={styles.storageSmall}>Using Firebase free tier (5 GB)</p>
      </div>
    </aside>
  );
}

function SidebarItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        ...styles.navItem,
        background: active ? "#e8f0fe" : "transparent",
        color: active ? "#1a73e8" : "#202124",
        fontWeight: active ? 500 : 400,
      }}
    >
      <span style={{ color: active ? "#1a73e8" : "#5f6368" }}>{icon}</span>
      {label}
    </button>
  );
}

const styles = {
  sidebar: {
    width: 220,
    flexShrink: 0,
    padding: "16px 8px",
    display: "flex",
    flexDirection: "column",
    gap: 4,
    borderRight: "1px solid #e8eaed",
    background: "#fff",
    overflow: "auto",
  },
  newBtnWrap: { marginBottom: 8 },
  newBtn: {
    display: "flex", alignItems: "center", gap: 12,
    padding: "12px 20px", borderRadius: 24,
    boxShadow: "0 1px 3px rgba(60,64,67,.3), 0 4px 8px 3px rgba(60,64,67,.15)",
    background: "#fff", color: "#202124",
    fontSize: 14, fontWeight: 500, fontFamily: "'Google Sans', sans-serif",
    width: "100%", cursor: "pointer",
    transition: "box-shadow .2s, background .2s",
    marginBottom: 8,
  },
  quickActions: { display: "flex", flexDirection: "column", gap: 2, paddingLeft: 4 },
  quickBtn: {
    display: "flex", alignItems: "center", gap: 8,
    padding: "8px 12px", borderRadius: 8,
    background: "transparent", color: "#1a73e8",
    fontSize: 13, cursor: "pointer",
    transition: "background .15s",
    textAlign: "left",
  },
  nav: { display: "flex", flexDirection: "column", gap: 2 },
  navItem: {
    display: "flex", alignItems: "center", gap: 12,
    padding: "8px 12px", borderRadius: 24,
    fontSize: 14, cursor: "pointer",
    transition: "background .15s",
    textAlign: "left", width: "100%",
  },
  storageSection: { marginTop: "auto", padding: "16px 8px" },
  storageBar: { height: 4, background: "#e8eaed", borderRadius: 2, marginBottom: 8, overflow: "hidden" },
  storageFill: { width: "12%", height: "100%", background: "#1a73e8", borderRadius: 2 },
  storageText: { fontSize: 13, color: "#202124", marginBottom: 2 },
  storageSmall: { fontSize: 11, color: "#5f6368" },
};