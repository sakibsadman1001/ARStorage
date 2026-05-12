import React, { useState, useEffect, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import {
  collection, addDoc, getDocs, deleteDoc, doc,
  query, where, orderBy, serverTimestamp
} from "firebase/firestore";
import {
  ref, uploadBytesResumable, getDownloadURL, deleteObject
} from "firebase/storage";
import { signOut } from "firebase/auth";
import { db, storage, auth } from "../firebase";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import FileGrid from "../components/FileGrid";
import NewFolderModal from "../components/NewFolderModal";

export default function Drive({ user }) {
  const [files, setFiles] = useState([]);
  const [folders, setFolders] = useState([]);
  const [currentFolder, setCurrentFolder] = useState(null); // null = root
  const [breadcrumbs, setBreadcrumbs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState([]);
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [view, setView] = useState("grid"); // "grid" | "list"
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      // Fetch folders
      const foldersQ = query(
        collection(db, "folders"),
        where("uid", "==", user.uid),
        where("parent", "==", currentFolder ?? "root"),
        orderBy("createdAt", "desc")
      );
      const folderSnap = await getDocs(foldersQ);
      setFolders(folderSnap.docs.map((d) => ({ id: d.id, ...d.data() })));

      // Fetch files
      const filesQ = query(
        collection(db, "files"),
        where("uid", "==", user.uid),
        where("folder", "==", currentFolder ?? "root"),
        orderBy("createdAt", "desc")
      );
      const fileSnap = await getDocs(filesQ);
      setFiles(fileSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [user, currentFolder]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const onDrop = useCallback(async (acceptedFiles) => {
    for (const file of acceptedFiles) {
      const uploadId = Date.now() + file.name;
      setUploading((prev) => [...prev, { id: uploadId, name: file.name, progress: 0 }]);

      const storageRef = ref(storage, `${user.uid}/${currentFolder ?? "root"}/${Date.now()}_${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        "state_changed",
        (snap) => {
          const progress = Math.round((snap.bytesTransferred / snap.totalBytes) * 100);
          setUploading((prev) => prev.map((u) => u.id === uploadId ? { ...u, progress } : u));
        },
        (err) => {
          console.error(err);
          setUploading((prev) => prev.filter((u) => u.id !== uploadId));
        },
        async () => {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          await addDoc(collection(db, "files"), {
            uid: user.uid,
            name: file.name,
            size: file.size,
            type: file.type,
            url,
            storagePath: storageRef.fullPath,
            folder: currentFolder ?? "root",
            createdAt: serverTimestamp(),
          });
          setUploading((prev) => prev.filter((u) => u.id !== uploadId));
          fetchData();
        }
      );
    }
  }, [user, currentFolder, fetchData]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    noClick: true,
    noKeyboard: true,
  });

  const handleDeleteFile = async (file) => {
    if (!window.confirm(`Delete "${file.name}"?`)) return;
    try {
      await deleteDoc(doc(db, "files", file.id));
      if (file.storagePath) {
        await deleteObject(ref(storage, file.storagePath));
      }
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleDeleteFolder = async (folder) => {
    if (!window.confirm(`Delete folder "${folder.name}"? (Files inside are NOT deleted)`)) return;
    try {
      await deleteDoc(doc(db, "folders", folder.id));
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleCreateFolder = async (name) => {
    await addDoc(collection(db, "folders"), {
      uid: user.uid,
      name,
      parent: currentFolder ?? "root",
      createdAt: serverTimestamp(),
    });
    setShowNewFolder(false);
    fetchData();
  };

  const handleOpenFolder = (folder) => {
    setBreadcrumbs((prev) => [...prev, { id: currentFolder, name: prev.length === 0 ? "My Drive" : prev[prev.length - 1]?.name }]);
    setCurrentFolder(folder.id);
  };

  const handleBreadcrumb = (index) => {
    const crumb = breadcrumbs[index];
    setBreadcrumbs((prev) => prev.slice(0, index));
    setCurrentFolder(crumb?.id ?? null);
  };

  const handleSignOut = () => signOut(auth);

  const filtered = {
    folders: folders.filter((f) => f.name.toLowerCase().includes(searchQuery.toLowerCase())),
    files: files.filter((f) => f.name.toLowerCase().includes(searchQuery.toLowerCase())),
  };

  return (
    <div style={styles.root} {...getRootProps()}>
      <input {...getInputProps()} />

      {isDragActive && (
        <div style={styles.dropOverlay}>
          <div style={styles.dropBox}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📂</div>
            <p style={{ fontSize: 20, fontWeight: 500 }}>Drop files to upload</p>
          </div>
        </div>
      )}

      <Navbar
        user={user}
        onSignOut={handleSignOut}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div style={styles.body}>
        <Sidebar
          onNewFolder={() => setShowNewFolder(true)}
          onUploadFile={open}
          currentFolder={currentFolder}
          onGoHome={() => { setCurrentFolder(null); setBreadcrumbs([]); }}
        />

        <main style={styles.main}>
          {/* Breadcrumbs */}
          <div style={styles.breadcrumbs}>
            <span style={styles.crumb} onClick={() => { setCurrentFolder(null); setBreadcrumbs([]); }}>
              My Drive
            </span>
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={i}>
                <span style={styles.crumbSep}>/</span>
                <span style={styles.crumb} onClick={() => handleBreadcrumb(i + 1)}>
                  {crumb.name}
                </span>
              </React.Fragment>
            ))}
            {currentFolder && (
              <>
                <span style={styles.crumbSep}>/</span>
                <span style={{ ...styles.crumb, fontWeight: 500, cursor: "default" }}>
                  {folders.find((f) => f.id === currentFolder)?.name ?? "Folder"}
                </span>
              </>
            )}
          </div>

          {/* Upload progress */}
          {uploading.length > 0 && (
            <div style={styles.uploadProgress}>
              {uploading.map((u) => (
                <div key={u.id} style={styles.uploadItem}>
                  <span style={styles.uploadName}>{u.name}</span>
                  <div style={styles.progressBar}>
                    <div style={{ ...styles.progressFill, width: `${u.progress}%` }} />
                  </div>
                  <span style={styles.uploadPct}>{u.progress}%</span>
                </div>
              ))}
            </div>
          )}

          <FileGrid
            folders={filtered.folders}
            files={filtered.files}
            loading={loading}
            view={view}
            setView={setView}
            onOpenFolder={handleOpenFolder}
            onDeleteFile={handleDeleteFile}
            onDeleteFolder={handleDeleteFolder}
            onUpload={open}
          />
        </main>
      </div>

      {showNewFolder && (
        <NewFolderModal
          onCreate={handleCreateFolder}
          onClose={() => setShowNewFolder(false)}
        />
      )}
    </div>
  );
}

const styles = {
  root: { display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden", position: "relative" },
  body: { display: "flex", flex: 1, overflow: "hidden" },
  main: { flex: 1, overflow: "auto", padding: "12px 24px 24px" },
  dropOverlay: {
    position: "fixed", inset: 0, background: "rgba(26,115,232,.12)", zIndex: 999,
    display: "flex", alignItems: "center", justifyContent: "center",
    backdropFilter: "blur(2px)",
  },
  dropBox: {
    background: "#fff", border: "2px dashed #1a73e8", borderRadius: 16,
    padding: "48px 64px", textAlign: "center", color: "#1a73e8",
  },
  breadcrumbs: { display: "flex", alignItems: "center", gap: 4, padding: "8px 0 16px", flexWrap: "wrap" },
  crumb: { color: "#1a73e8", cursor: "pointer", fontSize: 14, fontWeight: 400, padding: "2px 4px", borderRadius: 4 },
  crumbSep: { color: "#9aa0a6", fontSize: 14 },
  uploadProgress: {
    background: "#fff", border: "1px solid #dadce0", borderRadius: 8,
    padding: 12, marginBottom: 16, display: "flex", flexDirection: "column", gap: 8,
    boxShadow: "0 1px 3px rgba(60,64,67,.2)",
  },
  uploadItem: { display: "flex", alignItems: "center", gap: 10 },
  uploadName: { flex: 1, fontSize: 13, color: "#202124", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  progressBar: { width: 160, height: 4, background: "#e8eaed", borderRadius: 2, overflow: "hidden" },
  progressFill: { height: "100%", background: "#1a73e8", borderRadius: 2, transition: "width .2s" },
  uploadPct: { fontSize: 12, color: "#5f6368", width: 34, textAlign: "right" },
};