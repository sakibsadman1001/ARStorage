import React from "react";
import { LayoutGrid, List, Upload } from "lucide-react";
import FileCard from "./FileCard";

export default function FileGrid({ folders, files, loading, view, setView, onOpenFolder, onDeleteFile, onDeleteFolder, onUpload }) {
  const isEmpty = !loading && folders.length === 0 && files.length === 0;

  return (
    <div>
      {/* Toolbar */}
      <div style={styles.toolbar}>
        <span style={styles.sectionTitle}>
          {folders.length + files.length > 0
            ? `${folders.length + files.length} item${folders.length + files.length !== 1 ? "s" : ""}`
            : "My Drive"}
        </span>
        <div style={styles.viewToggle}>
          <button style={{ ...styles.toggleBtn, background: view === "list" ? "#e8f0fe" : "transparent" }} onClick={() => setView("list")}>
            <List size={18} color={view === "list" ? "#1a73e8" : "#5f6368"} />
          </button>
          <button style={{ ...styles.toggleBtn, background: view === "grid" ? "#e8f0fe" : "transparent" }} onClick={() => setView("grid")}>
            <LayoutGrid size={18} color={view === "grid" ? "#1a73e8" : "#5f6368"} />
          </button>
        </div>
      </div>

      {loading ? (
        <div style={styles.center}>
          <div style={styles.spinner} />
        </div>
      ) : isEmpty ? (
        <div style={styles.empty}>
          <svg width="120" height="90" viewBox="0 0 120 90" fill="none">
            <rect x="10" y="20" width="100" height="65" rx="6" fill="#f1f3f4" stroke="#dadce0" strokeWidth="2"/>
            <rect x="10" y="20" width="45" height="12" rx="6" fill="#dadce0"/>
            <path d="M55 55 L65 65 L85 45" stroke="#1a73e8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p style={{ fontSize: 16, color: "#5f6368", marginTop: 16 }}>Drop files here or use the upload button</p>
          <button style={styles.uploadBtn} onClick={onUpload}>
            <Upload size={16} /> Upload files
          </button>
        </div>
      ) : (
        <>
          {folders.length > 0 && (
            <div style={styles.section}>
              <p style={styles.sectionLabel}>Folders</p>
              <div style={view === "grid" ? styles.grid : styles.list}>
                {folders.map((folder) => (
                  <FileCard
                    key={folder.id}
                    item={folder}
                    isFolder
                    view={view}
                    onOpen={() => onOpenFolder(folder)}
                    onDelete={() => onDeleteFolder(folder)}
                  />
                ))}
              </div>
            </div>
          )}

          {files.length > 0 && (
            <div style={styles.section}>
              <p style={styles.sectionLabel}>Files</p>
              <div style={view === "grid" ? styles.grid : styles.list}>
                {files.map((file) => (
                  <FileCard
                    key={file.id}
                    item={file}
                    isFolder={false}
                    view={view}
                    onDelete={() => onDeleteFile(file)}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

const styles = {
  toolbar: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  sectionTitle: { fontSize: 14, color: "#5f6368" },
  viewToggle: { display: "flex", gap: 4 },
  toggleBtn: { padding: 6, borderRadius: 6, cursor: "pointer", display: "flex", transition: "background .15s" },
  center: { display: "flex", justifyContent: "center", padding: 64 },
  spinner: {
    width: 40, height: 40, border: "3px solid #e8eaed",
    borderTop: "3px solid #1a73e8", borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  empty: { display: "flex", flexDirection: "column", alignItems: "center", padding: "64px 0", gap: 8 },
  uploadBtn: {
    marginTop: 8, padding: "10px 24px", borderRadius: 24,
    background: "#1a73e8", color: "#fff", fontSize: 14, fontWeight: 500,
    display: "flex", alignItems: "center", gap: 8, cursor: "pointer",
  },
  section: { marginBottom: 24 },
  sectionLabel: { fontSize: 11, fontWeight: 500, color: "#5f6368", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 },
  list: { display: "flex", flexDirection: "column", gap: 2 },
};

// Inject spinner keyframe
const styleEl = document.createElement("style");
styleEl.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
document.head.appendChild(styleEl);
