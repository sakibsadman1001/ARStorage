import React, { useState, useRef, useEffect } from "react";
import { FolderPlus, X } from "lucide-react";

export default function NewFolderModal({ onCreate, onClose }) {
  const [name, setName] = useState("Untitled folder");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.select();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) onCreate(name.trim());
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <FolderPlus size={20} color="#1a73e8" />
            <h2 style={styles.title}>New folder</h2>
          </div>
          <button style={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            style={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Folder name"
            autoFocus
          />
          <div style={styles.actions}>
            <button type="button" style={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" style={styles.createBtn} disabled={!name.trim()}>Create</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,.4)",
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200,
  },
  modal: {
    background: "#fff", borderRadius: 16, padding: 24,
    width: 400, maxWidth: "90vw",
    boxShadow: "0 8px 40px rgba(0,0,0,.2)",
  },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  headerLeft: { display: "flex", alignItems: "center", gap: 10 },
  title: { fontSize: 18, fontWeight: 400, fontFamily: "'Google Sans', sans-serif", color: "#202124" },
  closeBtn: { padding: 4, borderRadius: 4, cursor: "pointer", color: "#5f6368", display: "flex" },
  input: {
    width: "100%", padding: "12px 14px",
    border: "1px solid #dadce0", borderRadius: 8,
    fontSize: 14, color: "#202124", outline: "none",
    transition: "border-color .2s",
    marginBottom: 20,
    boxSizing: "border-box",
  },
  actions: { display: "flex", justifyContent: "flex-end", gap: 8 },
  cancelBtn: {
    padding: "10px 20px", borderRadius: 20, fontSize: 14, fontWeight: 500,
    color: "#1a73e8", background: "transparent", cursor: "pointer",
    fontFamily: "'Google Sans', sans-serif",
  },
  createBtn: {
    padding: "10px 20px", borderRadius: 20, fontSize: 14, fontWeight: 500,
    color: "#fff", background: "#1a73e8", cursor: "pointer",
    fontFamily: "'Google Sans', sans-serif",
    opacity: 1, transition: "opacity .15s",
  },
};
