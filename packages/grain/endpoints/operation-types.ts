// Generated from Grain's endpoint reference (https://developers.grain.com/endpoints.html,
// fetched 2026-12-08); grain-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type GrainJsonValue =
	| null
	| boolean
	| number
	| string
	| GrainJsonValue[]
	| { [key: string]: GrainJsonValue | undefined };

export const GRAIN_OPERATION_IDS = [
	'clips.create',
	'clips.delete',
	'clips.update',
	'hooks.create',
	'hooks.delete',
	'hooks.list',
	'meetingTypes.list',
	'playlistRecordings.add',
	'playlistRecordings.list',
	'playlistRecordings.remove',
	'playlistShares.addTeam',
	'playlistShares.addUser',
	'playlistShares.removeTeam',
	'playlistShares.removeUser',
	'playlists.create',
	'playlists.delete',
	'playlists.get',
	'playlists.list',
	'playlists.update',
	'recordingShares.addTeam',
	'recordingShares.addUser',
	'recordingShares.removeTeam',
	'recordingShares.removeUser',
	'recordingTags.add',
	'recordingTags.remove',
	'recordings.download',
	'recordings.get',
	'recordings.list',
	'recordings.update',
	'stories.list',
	'teams.list',
	'token.getInfo',
	'transcripts.get',
	'transcripts.getSrt',
	'transcripts.getText',
	'transcripts.getVtt',
	'uploads.create',
	'uploads.get',
	'uploads.list',
	'uploads.promote',
	'uploads.update',
	'users.list',
] as const;

export type GrainOperationId = (typeof GRAIN_OPERATION_IDS)[number];

type GrainUploadTranscript = {
	language?: string;
	segments: Array<{
		speaker_key: string;
		start: number;
		end: number;
		text: string;
	}>;
};

export type GrainOperationInputs = {
	'clips.create': {
		/** Recording to clip */
		recording_id: string;
		timestamp: number;
		duration: number;
		/** Title of the clip */
		text?: string;
		/** Owner ID. Required for workspace access tokens. */
		user_id?: string;
	};
	'clips.delete': {
		clip_id: string;
	};
	'clips.update': {
		clip_id: string;
		/** New title of the clip */
		text?: string;
		timestamp?: number;
		duration?: number;
	};
	'hooks.create': {
		/** Endpoint to be called when the event is triggered. */
		hook_url: string;
		hook_type:
			| 'recording_added'
			| 'recording_updated'
			| 'recording_deleted'
			| 'highlight_added'
			| 'highlight_updated'
			| 'highlight_deleted'
			| 'story_added'
			| 'story_updated'
			| 'story_deleted'
			| 'upload_added'
			| 'upload_updated';
		/** See Hook Types for include support per hook_type */
		include?: Record<string, GrainJsonValue>;
	};
	'hooks.delete': {
		hook_id: string;
	};
	'hooks.list': {
		/** Hook Filter */
		filter?: Record<string, GrainJsonValue>;
	};
	'meetingTypes.list': Record<string, never>;
	'playlistRecordings.add': {
		playlist_id: string;
		recording_id: string;
	};
	'playlistRecordings.list': {
		playlist_id: string;
		/** Cursor obtained from a previous List Playlist Recordings response, for pagination */
		cursor?: string;
	};
	'playlistRecordings.remove': {
		playlist_id: string;
		recording_id: string;
	};
	'playlistShares.addTeam': {
		playlist_id: string;
		team_id: string;
	};
	'playlistShares.addUser': {
		playlist_id: string;
		user_id: string;
	};
	'playlistShares.removeTeam': {
		playlist_id: string;
		team_id: string;
	};
	'playlistShares.removeUser': {
		playlist_id: string;
		user_id: string;
	};
	'playlists.create': {
		/** Title of the playlist */
		title: string;
		share_state?: 'public' | 'workspace' | 'restricted';
		/** Owner ID. Required for workspace access tokens. */
		user_id?: string;
	};
	'playlists.delete': {
		playlist_id: string;
	};
	'playlists.get': {
		playlist_id: string;
	};
	'playlists.list': {
		/** Cursor obtained from a previous List Playlists response, for pagination */
		cursor?: string;
	};
	'playlists.update': {
		playlist_id: string;
		/** New title for the playlist */
		title?: string;
		share_state?: 'public' | 'workspace' | 'restricted';
	};
	'recordingShares.addTeam': {
		recording_id: string;
		/** Team to share the recording with. Obtained through List Teams */
		team_id: string;
	};
	'recordingShares.addUser': {
		recording_id: string;
		/** User to share the recording with. Obtained through List Users */
		user_id: string;
	};
	'recordingShares.removeTeam': {
		recording_id: string;
		team_id: string;
	};
	'recordingShares.removeUser': {
		recording_id: string;
		user_id: string;
	};
	'recordingTags.add': {
		recording_id: string;
		/** Tag to be added to the recording (Letters and numbers separated by dashes - ) */
		tag: string;
	};
	'recordingTags.remove': {
		recording_id: string;
		tag: string;
	};
	'recordings.download': {
		recording_id: string;
	};
	'recordings.get': {
		recording_id: string;
		/** Recording Include */
		include?: Record<string, GrainJsonValue>;
	};
	'recordings.list': {
		/** Used to paginate through the list. */
		cursor?: string;
		/** Recording Filter */
		filter?: Record<string, GrainJsonValue>;
		/** Recording Include */
		include?: Record<string, GrainJsonValue>;
	};
	'recordings.update': {
		recording_id: string;
		/** New title for the recording */
		title: string;
	};
	'stories.list': {
		/** Cursor obtained from a previous List Stories response, for pagination */
		cursor?: string;
	};
	'teams.list': Record<string, never>;
	'token.getInfo': Record<string, never>;
	'transcripts.get': {
		recording_id: string;
	};
	'transcripts.getSrt': {
		recording_id: string;
	};
	'transcripts.getText': {
		recording_id: string;
	};
	'transcripts.getVtt': {
		recording_id: string;
	};
	'uploads.create': {
		media_type: 'video' | 'audio' | 'transcript';
		/** Whether the upload continues to promoting or stays in staged. Defaults to true */
		auto_promote?: boolean;
		/** Upload Include */
		include?: Record<string, GrainJsonValue>;
		/** Upload Attributes Input */
	} & (
		| {
				media_type: 'video' | 'audio';
				attributes?: Record<string, GrainJsonValue> & {
					transcript?: GrainUploadTranscript;
				};
		  }
		| {
				media_type: 'transcript';
				attributes: Record<string, GrainJsonValue> & {
					transcript: GrainUploadTranscript;
				};
		  }
	);
	'uploads.get': {
		upload_id: string;
		/** Upload Include */
		include?: Record<string, GrainJsonValue>;
	};
	'uploads.list': {
		/** Cursor obtained from a previous List Uploads response, for pagination */
		cursor?: string;
		/** Upload Include */
		include?: Record<string, GrainJsonValue>;
		/** Upload Filter */
		filter?: Record<string, GrainJsonValue>;
	};
	'uploads.promote': {
		upload_id: string;
		/** Upload Include */
		include?: Record<string, GrainJsonValue>;
	};
	'uploads.update': {
		upload_id: string;
		/** Upload Include */
		include?: Record<string, GrainJsonValue>;
		/** Upload Attributes Input */
		attributes?: Record<string, GrainJsonValue>;
	};
	'users.list': Record<string, never>;
};

export type GrainOperationOutputs = {
	'clips.create': {
		id?: string | null;
		recording_id?: string | null;
		text?: string | null;
		timestamp?: number | null;
		duration?: number | null;
		tags?: Array<GrainJsonValue> | null;
		url?: string | null;
		thumbnail_url?: GrainJsonValue | null;
		created_datetime?: string | null;
	};
	'clips.delete': {
		success?: boolean | null;
	};
	'clips.update': {
		id?: string | null;
		recording_id?: string | null;
		text?: string | null;
		timestamp?: number | null;
		duration?: number | null;
		tags?: Array<GrainJsonValue> | null;
		url?: string | null;
		thumbnail_url?: GrainJsonValue | null;
		created_datetime?: string | null;
	};
	'hooks.create': {
		enabled?: boolean | null;
		id?: string | null;
		include?: Record<string, GrainJsonValue> | null;
		inserted_at?: string | null;
		hook_url?: string | null;
		hook_type?: string | null;
	};
	'hooks.delete': {
		success?: boolean | null;
	};
	'hooks.list': {
		hooks?: Array<{
			enabled?: boolean | null;
			id?: string | null;
			include?: Record<string, GrainJsonValue> | null;
			inserted_at?: string | null;
			hook_url?: string | null;
			hook_type?: string | null;
		}> | null;
	};
	'meetingTypes.list': {
		meeting_types?: Array<{
			id?: string | null;
			name?: string | null;
			scope?: string | null;
		}> | null;
	};
	'playlistRecordings.add': {
		success?: boolean | null;
	};
	'playlistRecordings.list': {
		recordings?: Array<{
			id?: string | null;
			title?: string | null;
			start_datetime?: string | null;
		}> | null;
		cursor?: string | null;
	};
	'playlistRecordings.remove': {
		success?: boolean | null;
	};
	'playlistShares.addTeam': {
		success?: boolean | null;
	};
	'playlistShares.addUser': {
		success?: boolean | null;
	};
	'playlistShares.removeTeam': {
		success?: boolean | null;
	};
	'playlistShares.removeUser': {
		success?: boolean | null;
	};
	'playlists.create': {
		id?: string | null;
		title?: string | null;
		share_state?: string | null;
		created_datetime?: string | null;
	};
	'playlists.delete': {
		success?: boolean | null;
	};
	'playlists.get': {
		id?: string | null;
		title?: string | null;
		share_state?: string | null;
		created_datetime?: string | null;
	};
	'playlists.list': {
		playlists?: Array<{
			id?: string | null;
			title?: string | null;
			share_state?: string | null;
			created_datetime?: string | null;
		}> | null;
		cursor?: string | null;
	};
	'playlists.update': {
		id?: string | null;
		title?: string | null;
		share_state?: string | null;
		created_datetime?: string | null;
	};
	'recordingShares.addTeam': {
		success?: boolean | null;
	};
	'recordingShares.addUser': {
		success?: boolean | null;
	};
	'recordingShares.removeTeam': {
		success?: boolean | null;
	};
	'recordingShares.removeUser': {
		success?: boolean | null;
	};
	'recordingTags.add': {
		success?: boolean | null;
	};
	'recordingTags.remove': {
		success?: boolean | null;
	};
	'recordings.download': FileOutput;
	'recordings.get': {
		id?: string | null;
		title?: string | null;
		source?: string | null;
		share_state?: string | null;
		url?: string | null;
		media_type?: string | null;
		sensitivity?: string | null;
		sensitivity_source?: GrainJsonValue | null;
		tags?: Array<GrainJsonValue> | null;
		start_datetime?: string | null;
		teams?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
		workspace_shared?: boolean | null;
		recorders?: Array<{
			id?: string | null;
			name?: string | null;
			email?: string | null;
			participant_id?: string | null;
		}> | null;
		participants?: Array<{
			id?: string | null;
			name?: string | null;
			scope?: string | null;
			email?: string | null;
			confirmed_attendee?: boolean | null;
		}> | null;
		end_datetime?: string | null;
		duration_ms?: number | null;
		thumbnail_url?: string | null;
		meeting_type?: {
			id?: string | null;
			name?: string | null;
			scope?: string | null;
		} | null;
		calendar_event?: {
			ical_uid?: string | null;
			scheduled_start_datetime?: string | null;
			scheduled_end_datetime?: string | null;
		} | null;
	};
	'recordings.list': {
		cursor?: string | null;
		recordings?: Array<{
			id?: string | null;
			title?: string | null;
			source?: string | null;
			share_state?: string | null;
			url?: string | null;
			media_type?: string | null;
			sensitivity?: string | null;
			sensitivity_source?: GrainJsonValue | null;
			tags?: Array<GrainJsonValue> | null;
			start_datetime?: string | null;
			teams?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			workspace_shared?: boolean | null;
			recorders?: Array<{
				id?: string | null;
				name?: string | null;
				email?: string | null;
				participant_id?: string | null;
			}> | null;
			participants?: Array<{
				id?: string | null;
				name?: string | null;
				scope?: string | null;
				email?: string | null;
				confirmed_attendee?: boolean | null;
			}> | null;
			end_datetime?: string | null;
			duration_ms?: number | null;
			thumbnail_url?: string | null;
			meeting_type?: {
				id?: string | null;
				name?: string | null;
				scope?: string | null;
			} | null;
		}> | null;
	};
	'recordings.update': {
		success?: boolean | null;
	};
	'stories.list': {
		stories?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
			url?: string | null;
			public_url?: GrainJsonValue | null;
			banner_image_url?: GrainJsonValue | null;
			created_datetime?: string | null;
			last_edited_datetime?: string | null;
			tags?: Array<string> | null;
		}> | null;
		cursor?: string | null;
	};
	'teams.list': {
		teams?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	};
	'token.getInfo': {
		type?: string | null;
		scope?: string | null;
		user_id?: string | null;
		name?: string | null;
		expires_at?: GrainJsonValue | null;
	};
	'transcripts.get': Array<{
		start?: number | null;
		text?: string | null;
		end?: number | null;
		speaker?: string | null;
		participant_id?: string | null;
	}>;
	'transcripts.getSrt': {
		/** The response body as text. */
		text: string;
		/** The content type Grain answered with. */
		contentType: string | null;
	};
	'transcripts.getText': {
		/** The response body as text. */
		text: string;
		/** The content type Grain answered with. */
		contentType: string | null;
	};
	'transcripts.getVtt': {
		/** The response body as text. */
		text: string;
		/** The content type Grain answered with. */
		contentType: string | null;
	};
	'uploads.create': {
		id?: string | null;
		media_type?: string | null;
		title?: string | null;
		status?: string | null;
		auto_promote?: boolean | null;
		recording_id?: GrainJsonValue | null;
		created_datetime?: string | null;
		updated_datetime?: string | null;
		media?: {
			status?: string | null;
			upload?: {
				url?: string | null;
				expires_at?: string | null;
				headers?: {
					'If-None-Match'?: string | null;
				} | null;
				max_duration_sec?: number | null;
				max_upload_bytes?: number | null;
			} | null;
		} | null;
	};
	'uploads.get': {
		id?: string | null;
		media_type?: string | null;
		title?: string | null;
		status?: string | null;
		auto_promote?: boolean | null;
		recording_id?: GrainJsonValue | null;
		created_datetime?: string | null;
		updated_datetime?: string | null;
		media?: {
			status?: string | null;
			expires_at?: string | null;
			upload?: {
				url?: string | null;
				expires_at?: string | null;
				headers?: { [key: string]: string } | null;
				max_duration_sec?: number | null;
				max_upload_bytes?: number | null;
			} | null;
		} | null;
	};
	'uploads.list': {
		uploads?: Array<{
			id?: string | null;
			media_type?: string | null;
			title?: string | null;
			status?: string | null;
			auto_promote?: boolean | null;
			recording_id?: string | null;
			created_datetime?: string | null;
			updated_datetime?: string | null;
		}> | null;
		cursor?: string | null;
	};
	'uploads.promote': {
		id?: string | null;
		media_type?: string | null;
		title?: string | null;
		status?: string | null;
		auto_promote?: boolean | null;
		recording_id?: GrainJsonValue | null;
		created_datetime?: string | null;
		updated_datetime?: string | null;
	};
	'uploads.update': {
		id?: string | null;
		media_type?: string | null;
		title?: string | null;
		status?: string | null;
		auto_promote?: boolean | null;
		recording_id?: GrainJsonValue | null;
		created_datetime?: string | null;
		updated_datetime?: string | null;
	};
	'users.list': {
		users?: Array<{
			id?: string | null;
			name?: string | null;
			email?: string | null;
		}> | null;
	};
};
