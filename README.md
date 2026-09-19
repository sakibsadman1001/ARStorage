# ARS — All-Rounded Storage Solution

A full-stack cloud file storage web application built with React and Firebase, inspired by the functionality of modern cloud storage platforms. Users can securely sign in, upload files, organise them into folders, and access them from anywhere.

🔗 **Live Demo:** [ar-storage.vercel.app](https://ar-storage.vercel.app)

---

## Features

- 🔐 **Google Authentication** — secure sign-in via Google OAuth
- 📁 **Folder Management** — create and navigate nested folders
- 📤 **File Uploads** — drag and drop or browse to upload any file type
- 📥 **File Downloads** — download any uploaded file instantly
- 🔍 **Search** — search files and folders in real time
- 🗑️ **Delete** — remove files and folders
- 👤 **User Isolation** — each user sees only their own files
- 📱 **Responsive** — works on desktop and mobile
- 🌐 **Grid & List View** — toggle between views

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite |
| Authentication | Firebase Authentication (Google OAuth) |
| Database | Firebase Firestore |
| File Storage | Firebase Storage |
| Routing | React Router v6 |
| Deployment | Vercel |

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation bar with search and user menu
│   ├── Sidebar.jsx         # Left sidebar with navigation and upload controls
│   ├── FileGrid.jsx        # Grid and list view of files and folders
│   ├── FileCard.jsx        # Individual file and folder card component
│   ├── UploadModal.jsx     # Drag and drop file upload modal
│   └── NewFolderModal.jsx  # Create new folder modal
├── pages/
│   ├── Login.jsx           # Google sign-in page
│   └── Drive.jsx           # Main drive page with all core logic
├── firebase.js             # Firebase SDK initialisation
├── App.jsx                 # Root component with routing and auth state
└── main.jsx                # Application entry point
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- A [Firebase](https://console.firebase.google.com) account (free)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ar-storage.git
cd ar-storage
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Firebase

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and create a new project
2. Enable the following services:
   - **Authentication** → Sign-in method → Enable Google
   - **Firestore Database** → Create database (start in test mode)
   - **Storage** → Get started (start in test mode)
3. Register a web app and copy the config values

### 4. Configure environment variables

Create a `.env` file in the root of the project:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 5. Create Firestore indexes

When you first run the app, Firebase will print links in the browser console to create the required composite indexes. Click each link and wait for them to build. The two required indexes are:

- Collection: `files` — fields: `uid ASC`, `folder ASC`, `createdAt DESC`
- Collection: `folders` — fields: `uid ASC`, `parent ASC`, `createdAt DESC`

### 6. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Deployment

This project is deployed on [Vercel](https://vercel.com). To deploy your own instance:

1. Push the repository to GitHub
2. Import the project on [vercel.com](https://vercel.com)
3. Add all environment variables from your `.env` file in Vercel's project settings
4. Deploy — Vercel auto-detects Vite and configures the build automatically
5. Add your Vercel domain to Firebase Authentication → Settings → Authorized domains

---

## Security

- Each user can only access their own files — enforced at the database query level with `uid` matching
- Environment variables are never exposed in the repository
- Firebase Security Rules restrict read and write access to authenticated users only