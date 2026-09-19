import React, { useState } from "react";
import { Folder, Download, Trash2, MoreVertical, FileText, Image, Film, Music, FileCode, File } from "lucide-react";
import { format } from "date-fns";

function getFileIcon(type) {
  if (!type) return <File size={20} color="#5f6368" />;
  if (type.startsWith("image/")) return <Image size={20} color="#4285f4" />;
  if (type.startsWith("video/")) return <Film size={20} color="#ea4335" />;
  if (type.startsWith("audio/")) return <Music size={20} color="#fbbc04" />;
  if (type === "application/pdf") return <FileText size={20} color="#ea4335" />;
  if (type.includes("word") || type.includes("document")) return <FileText size={20} color="#4285f4" />;
  if (type.includes("sheet") || type.includes("excel")) return <FileText size={20} color="#34a853" />;
  if (type.includes("javascript") || type.includes("html") || type.includes("css") || type.includes("json")) return <FileCode size={20} color="#ff6d00" />;
  return <FileText size={20} color="#5f6368" />;
}

function formatSize(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(ts) {
  if (!ts) return "";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return format(d, "MMM d, yyyy");
}

export default function FileCard({ item, isFolder, view, onOpen, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = (e) => {
    e.stopPropagation();
    setMenuOpen((p) => !p);
  };

  const handleDownload = (e) => {
    e.stopPropagation();
    setMenuOpen(false);
    if (item.url) window.open(item.url, "_blank");
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    setMenuOpen(false);
    onDelete();
  };

  const isImage = item.type?.startsWith("image/") && item.url;

  if (view === "list") {
    return (
      <div style={styles.listItem} onClick={isFolder ? onOpen : undefined}>
        <div style={styles.listIcon}>
          {isFolder ? <Folder size={20} fill="#5f9dfc" color="#5f9dfc" /> : getFileIcon(item.type)}
        </div>
        <span style={{ ...styles.listName, flex: 1 }}>{item.name}</span>
        <span style={styles.listMeta}>{isFolder ? "" : formatSize(item.size)}</span>
        <span style={styles.listMeta}>{formatDate(item.createdAt)}</span>
        <div style={{ position: "relative" }}>
          <button style={styles.moreBtn} onClick={handleMenuToggle}><MoreVertical size={16} /></button>
          {menuOpen && (
            <div style={styles.menu}>
              {!isFolder && <button style={styles.menuItem} onClick={handleDownload}><Download size={14} /> Download</button>}
              <button style={{ ...styles.menuItem, color: "#d93025" }} onClick={handleDelete}><Trash2 size={14} /> Delete</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.card} onClick={isFolder ? onOpen : undefined} title={item.name}>
      {/* Thumbnail area */}
      <div style={styles.thumb}>
        {isFolder
          ? <Folder size={40} fill="#5f9dfc" color="#5f9dfc" />
          : isImage
            ? <img src={item.url} alt={item.name} style={styles.thumbImg} />
            : getFileIcon(item.type)
        }
      </div>
      {/* Footer */}
      <div style={styles.cardFooter}>
        <div style={styles.cardName}>{item.name}</div>
        <div style={{ position: "relative" }}>
          <button style={styles.moreBtn} onClick={handleMenuToggle}><MoreVertical size={16} /></button>
          {menuOpen && (
            <div style={{ ...styles.menu, right: 0, bottom: "auto", top: 28 }}>
              {!isFolder && <button style={styles.menuItem} onClick={handleDownload}><Download size={14} /> Download</button>}
              <button style={{ ...styles.menuItem, color: "#d93025" }} onClick={handleDelete}><Trash2 size={14} /> Delete</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  // Grid card
  card: {
    border: "1px solid #dadce0", borderRadius: 8,
    background: "#fff", overflow: "hidden",
    cursor: "pointer", transition: "box-shadow .2s, border-color .2s",
    position: "relative",
  },
  thumb: {
    height: 120, display: "flex", alignItems: "center", justifyContent: "center",
    background: "#f8f9fa", borderBottom: "1px solid #e8eaed",
  },
  thumbImg: { width: "100%", height: "100%", objectFit: "cover" },
  cardFooter: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "10px 12px", gap: 8,
  },
  cardName: { fontSize: 13, color: "#202124", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 },
  // List item
  listItem: {
    display: "flex", alignItems: "center", gap: 12,
    padding: "8px 12px", borderRadius: 8,
    cursor: "pointer", transition: "background .15s",
    position: "relative",
  },
  listIcon: { flexShrink: 0, display: "flex" },
  listName: { fontSize: 14, color: "#202124", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  listMeta: { fontSize: 13, color: "#5f6368", flexShrink: 0, minWidth: 80, textAlign: "right" },
  // Shared
  moreBtn: {
    padding: 4, borderRadius: 4, cursor: "pointer",
    color: "#5f6368", display: "flex", transition: "background .15s",
  },
  menu: {
    position: "absolute", right: 0, width: 160,
    background: "#fff", border: "1px solid #dadce0", borderRadius: 8,
    boxShadow: "0 2px 10px rgba(0,0,0,.15)", zIndex: 50,
    overflow: "hidden", bottom: "100%",
  },
  menuItem: {
    width: "100%", padding: "10px 16px", textAlign: "left",
    display: "flex", alignItems: "center", gap: 10,
    fontSize: 13, cursor: "pointer", color: "#202124",
    transition: "background .15s",
  },
};
