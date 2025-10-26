export interface Song {
    id: number;
    title: string;
    artist: string;
    language: string;
    src: string;
    duration: number;
    albumArt?: string;
}

export interface Playlist {
    id: string;
    name: string;
    songs: Song[];
    createdAt: number;
    userId: string;
    playlistId?: string; // Optional for backward compatibility
}
