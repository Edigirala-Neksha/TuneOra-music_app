import { 
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    query,
    where,
    getDocs,
    getDoc,
    arrayUnion,
    arrayRemove
} from 'firebase/firestore';
import { db, ensureConfigured } from '../firebase';
// Use flexible typing for playlists here because playlists may store either
// embedded song objects (legacy) or arrays of songId strings (new format).
type PlaylistLike = any;

export const createPlaylist = async (playlist: Omit<PlaylistLike, 'id'>) => {
    ensureConfigured();
    const firestore = db as any;
    const playlistsRef = collection(firestore, 'playlists');
    const docRef = await addDoc(playlistsRef, {
        ...playlist,
        createdAt: Date.now()
    });

    // Store the playlist id in the document itself
    await updateDoc(docRef, { id: docRef.id });

    // Add playlist id to user's playlists array (if userId provided)
    try {
        if (playlist.userId) {
            const userRef = doc(firestore, 'users', playlist.userId);
            // Use arrayUnion to append the id without duplicating
            await updateDoc(userRef, { playlists: arrayUnion(docRef.id) });
        }
    } catch (err) {
        // Fail silently for user meta update but keep playlist created
        console.warn('Failed to update user playlists array', err);
    }

    return docRef.id;
};

export const updatePlaylist = async (playlistId: string, data: Partial<PlaylistLike>) => {
    ensureConfigured();
    const firestore = db as any;
    const playlistRef = doc(firestore, 'playlists', playlistId);
    await updateDoc(playlistRef, data as any);
};

export const deletePlaylist = async (playlistId: string, userId?: string) => {
    ensureConfigured();
    const firestore = db as any;
    const playlistRef = doc(firestore, 'playlists', playlistId);

    // If userId not provided, attempt to read it from playlist doc
    try {
        if (!userId) {
            const snap = await getDoc(playlistRef);
            if (snap.exists()) {
                const data = snap.data() as any;
                userId = data.userId;
            }
        }

        await deleteDoc(playlistRef);

        if (userId) {
            try {
                const userRef = doc(firestore, 'users', userId);
                await updateDoc(userRef, { playlists: arrayRemove(playlistId) });
            } catch (err) {
                console.warn('Failed to remove playlist id from user doc', err);
            }
        }
    } catch (err) {
        console.error('Failed to delete playlist', err);
        throw err;
    }
};

export const getUserPlaylists = async (userId: string) => {
    ensureConfigured();
    const firestore = db as any;
    const playlistsRef = collection(firestore, 'playlists');
    const q = query(playlistsRef, where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
};