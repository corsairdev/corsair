import { z } from 'zod';
import {
	AlbumSchema,
	ArtistSchema,
	PlaylistSchema,
	ProfileSchema,
	TrackSchema,
} from '../endpoints/types';

const createdAt = z.coerce.date().nullable().optional();

export const SpotifyTrack = TrackSchema.extend({ id: z.string(), createdAt });
export const SpotifyAlbum = AlbumSchema.extend({
	album_type: z.string().optional(),
	createdAt,
});
export const SpotifyArtist = ArtistSchema.extend({ createdAt });

const Count = z
	.object({ href: z.string().optional(), total: z.number().optional() })
	.optional();

export const SpotifyPlaylist = PlaylistSchema.extend({
	items: Count,
	tracks: Count,
	createdAt,
});

export const SpotifyPlaylistItem = z.object({
	id: z.string(),
	playlist_id: z.string(),
	track_id: z.string().optional(),
	added_at: z.string().optional(),
	added_by: z.object({ id: z.string().optional() }).optional(),
	is_local: z.boolean().optional(),
	position: z.number().optional(),
	createdAt,
});

export const SpotifyUser = ProfileSchema.extend({
	followers: z.object({ total: z.number().optional() }).optional(),
	product: z.string().optional(),
	createdAt,
});

export type SpotifyTrack = z.infer<typeof SpotifyTrack>;
export type SpotifyAlbum = z.infer<typeof SpotifyAlbum>;
export type SpotifyArtist = z.infer<typeof SpotifyArtist>;
export type SpotifyPlaylist = z.infer<typeof SpotifyPlaylist>;
export type SpotifyPlaylistItem = z.infer<typeof SpotifyPlaylistItem>;
export type SpotifyUser = z.infer<typeof SpotifyUser>;
