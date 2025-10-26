export interface Song {
  // Firestore-generated ID (optional when creating)
  id?: string;
  title: string;
  artist?: string;
  albumArt?: string;
  duration: number;
  src: string;
  songId?: string; // Optional for backward compatibility
}

export type SongCreate = Omit<Song, 'id'>;
