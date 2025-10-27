# TuneOra 🎵

A multilingual glassmorphic music web application built with **React + Vite + Firebase**. TuneOra allows users to explore, listen, and experience music with rich visuals and multilingual support.

---

## Getting Started

Follow the steps below to set up and run the project locally.

### Step 1: Clone the repository
git clone <YOUR_GIT_URL>



### Step 2: Navigate to the project directory
cd <YOUR_PROJECT_NAME>


### Step 3: Install dependencies
npm i



## ⚙️ Environment Configuration

Create a file named **.env.local** in the root directory and add the following environment variables:

.env.local sample structure:

VITE_FIREBASE_API_KEY=AIzaSyA-gX6o-Po3CjCF8jQytJcerI7wb8FMzzzs
VITE_FIREBASE_AUTH_DOMAIN=tuneora111.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tuneora111
VITE_FIREBASE_STORAGE_BUCKET=tuneora111.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=4304926719
VITE_FIREBASE_APP_ID=1:4304926709:cb4ee06b98f7db8f832bc
VITE_STORE_PASSWORD_HASH=true


> 🔐 **Note:** These values are specific to your Firebase project. You can find them in your Firebase Console under 
**Project Settings → General → Your apps → Config**.



## 🔧 Firebase Setup

Before running the app, make sure you have Firebase configured:  
1. Go to [Firebase Console](https://console.firebase.google.com/).  
2. Create a new project (if not already created).  
3. Register a web app and copy the configuration keys into your `.env.local` file.  
4. Enable the following Firebase services:
   - Authentication (Email/Password, Google, etc.)
   - Firestore Database
   - Cloud Storage (optional, for images or audio files)
5. In the rules tab include the following:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // --- USERS COLLECTION ---
    // Each user can read & write only their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // --- PLAYLISTS COLLECTION ---
    // Each user can only create, read, update, and delete their own playlists
    match /playlists/{playlistId} {
      // Create: when adding a new playlist, check userId from request.resource
      allow create: if request.auth != null
                    && request.auth.uid == request.resource.data.userId;

      // Read / Update / Delete: when document already exists, check stored userId
      allow read, update, delete: if request.auth != null
                                  && request.auth.uid == resource.data.userId;
    }

    // --- SONGS COLLECTION ---
    // Authenticated users can add songs; all users can read songs
    match /songs/{songId} {
      // Allow all users (even without login) to view songs
      allow read: if true;

      // Allow only authenticated users to create or modify songs
      allow create, update, delete: if request.auth != null;
    }

    // --- PUBLIC COLLECTION ---
    // Public data can be read by logged-in users
    match /public/{document=**} {
      allow read: if request.auth != null;
    }

    // --- DEFAULT DENY ---
    // Everything else is denied unless explicitly allowed above
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
save and publish the rules

Install Firebase SDK locally:
npm install firebase



## 🧩 Running the Project

Start the local development server:
npm run dev


Open your browser and navigate to:
http://localhost:5173/



## 📁 Project Structure

tuneora/
├── public/
├── src/
│ ├── components/
│ ├── contexts/
│ ├── pages/
│ ├── services/
│ ├── styles/
│ ├── App.tsx
│ └── main.tsx
├── .env.local
├── package.json
├── vite.config.js
└── README.md


## 🌐 Tech Stack

- **Frontend:** React + TypeScript + Vite  
- **Backend:** Firebase (Auth, Firestore, Storage)  
- **UI:** Glassmorphic Design, Responsive Layout  
- **Hosting:** Firebase Hosting  
