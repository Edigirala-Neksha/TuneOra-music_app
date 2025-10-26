import {
  collection,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db, ensureConfigured } from '../firebase';
import type { Song, SongCreate } from '../types/song';

const collectionName = 'songs';

export const createSong = async (song: SongCreate) => {
  ensureConfigured();
  // auth and db are non-null after ensureConfigured
  const firestore = db as any;
  const songsRef = collection(db, collectionName);
  const docRef = await addDoc(songsRef, {
    ...song,
    createdAt: Date.now(),
  });

  // Store the song id in the document itself
  await updateDoc(docRef, { id: docRef.id, songId: docRef.id });

  return docRef.id;
};

export const getSong = async (songId: string): Promise<Song | null> => {
  ensureConfigured();
  const firestore = db as any;
  const ref = doc(firestore, collectionName, songId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as any) } as Song;
};

export const getAllSongs = async (): Promise<Song[]> => {
  ensureConfigured();
  const firestore = db as any;
  const songsRef = collection(firestore, collectionName);
  const snap = await getDocs(songsRef);
  return snap.docs.map(d => ({ id: d.id, ...(d.data() as any) } as Song));
};

export const updateSong = async (songId: string, data: Partial<Song>) => {
  ensureConfigured();
  const firestore = db as any;
  const ref = doc(firestore, collectionName, songId);
  await updateDoc(ref, data as any);
};

export const deleteSong = async (songId: string) => {
  ensureConfigured();
  const firestore = db as any;
  const ref = doc(firestore, collectionName, songId);
  await deleteDoc(ref);
};

export default {
  createSong,
  getSong,
  getAllSongs,
  updateSong,
  deleteSong,
};
