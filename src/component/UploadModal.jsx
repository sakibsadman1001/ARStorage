import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, FileText } from "lucide-react";

export default function UploadModal({ onUpload, onClose }) {
  const onDrop = useCallback((acceptedFiles) => {
    onUpload(acceptedFiles);
    onClose();
  }, [onUpload, onClose]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({ onDrop });

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <Upload size={20} color="#1a73e8" />
            <h2 style={styles.title}>Upload files</h2>
          </div>
          <button style={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <div
          {...getRootProps()}
          style={{
            ...styles.dropzone,
            background: isDragActive ? "#e8f0fe" : "#f8f9fa",
            borderColor: isDragActive ? "#1a73e8" : "#dadce0",
          }}
        >
          <input {...getInputProps()} />
          <Upload size={36} color={isDragActive ? "#1a73e8" : "#9aa0a6"} />
          <p style={styles.dropText}>
            {isDragActive ? "Drop files here…" : "Drag & drop files here"}
          </p>
          <p style={styles.dropSub}>or</p>
          <button style={styles.browseBtn} type="button">Browse files</button>
        </div>

        {acceptedFiles.length > 0 && (
          <div style={styles.fileList}>
            {acceptedFiles.map((f) => (
              <div key={f.name} style={styles.fileRow}>
                <FileText size={16} color="#5f6368" />
                <span style={styles.fileName}>{f.name}</span>
                <span style={styles.fileSize}>{(f.size / 1024).toFixed(1)} KB</span>
              </div>
            ))}
          </div>
        )}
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
    width: 480, maxWidth: "90vw",
    boxShadow: "0 8px 40px rgba(0,0,0,.2)",
  },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  headerLeft: { display: "flex", alignItems: "center", gap: 10 },
  title: { fontSize: 18, fontWeight: 400, fontFamily: "'Google Sans', sans-serif", color: "#202124" },
  closeBtn: { padding: 4, borderRadius: 4, cursor: "pointer", color: "#5f6368", display: "flex" },
  dropzone: {
    border: "2px dashed #dadce0", borderRadius: 12,
    padding: "40px 24px", textAlign: "center",
    cursor: "pointer", transition: "background .2s, border-color .2s",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
  },
  dropText: { fontSize: 15, color: "#202124", fontWeight: 500 },
  dropSub: { fontSize: 13, color: "#9aa0a6" },
  browseBtn: {
    padding: "10px 24px", borderRadius: 20,
    background: "#1a73e8", color: "#fff",
    fontSize: 14, fontWeight: 500, cursor: "pointer",
    fontFamily: "'Google Sans', sans-serif",
  },
  fileList: { marginTop: 16, display: "flex", flexDirection: "column", gap: 6 },
  fileRow: {
    display: "flex", alignItems: "center", gap: 10,
    padding: "8px 12px", background: "#f8f9fa", borderRadius: 8,
  },
  fileName: { flex: 1, fontSize: 13, color: "#202124", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  fileSize: { fontSize: 12, color: "#9aa0a6", flexShrink: 0 },
};
