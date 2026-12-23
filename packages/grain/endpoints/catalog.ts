// Generated with endpoints/operation-types.ts from Grain's endpoint reference:
// one entry per operation in grain-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { grainSchemaEntry } from './openapi-schema';
import { createGrainOperation as op } from './operations';

export const grainEndpointsNested = {
	clips: {
		create: op('clips.create'),
		delete: op('clips.delete'),
		update: op('clips.update'),
	},
	hooks: {
		create: op('hooks.create'),
		delete: op('hooks.delete'),
		list: op('hooks.list'),
	},
	meetingTypes: {
		list: op('meetingTypes.list'),
	},
	playlistRecordings: {
		add: op('playlistRecordings.add'),
		list: op('playlistRecordings.list'),
		remove: op('playlistRecordings.remove'),
	},
	playlistShares: {
		addTeam: op('playlistShares.addTeam'),
		addUser: op('playlistShares.addUser'),
		removeTeam: op('playlistShares.removeTeam'),
		removeUser: op('playlistShares.removeUser'),
	},
	playlists: {
		create: op('playlists.create'),
		delete: op('playlists.delete'),
		get: op('playlists.get'),
		list: op('playlists.list'),
		update: op('playlists.update'),
	},
	recordingShares: {
		addTeam: op('recordingShares.addTeam'),
		addUser: op('recordingShares.addUser'),
		removeTeam: op('recordingShares.removeTeam'),
		removeUser: op('recordingShares.removeUser'),
	},
	recordingTags: {
		add: op('recordingTags.add'),
		remove: op('recordingTags.remove'),
	},
	recordings: {
		download: op('recordings.download'),
		get: op('recordings.get'),
		list: op('recordings.list'),
		update: op('recordings.update'),
	},
	stories: {
		list: op('stories.list'),
	},
	teams: {
		list: op('teams.list'),
	},
	token: {
		getInfo: op('token.getInfo'),
	},
	transcripts: {
		get: op('transcripts.get'),
		getSrt: op('transcripts.getSrt'),
		getText: op('transcripts.getText'),
		getVtt: op('transcripts.getVtt'),
	},
	uploads: {
		create: op('uploads.create'),
		get: op('uploads.get'),
		list: op('uploads.list'),
		promote: op('uploads.promote'),
		update: op('uploads.update'),
	},
	users: {
		list: op('users.list'),
	},
} as const;

export const grainEndpointSchemas = {
	'clips.create': grainSchemaEntry('clips.create'),
	'clips.delete': grainSchemaEntry('clips.delete'),
	'clips.update': grainSchemaEntry('clips.update'),
	'hooks.create': grainSchemaEntry('hooks.create'),
	'hooks.delete': grainSchemaEntry('hooks.delete'),
	'hooks.list': grainSchemaEntry('hooks.list'),
	'meetingTypes.list': grainSchemaEntry('meetingTypes.list'),
	'playlistRecordings.add': grainSchemaEntry('playlistRecordings.add'),
	'playlistRecordings.list': grainSchemaEntry('playlistRecordings.list'),
	'playlistRecordings.remove': grainSchemaEntry('playlistRecordings.remove'),
	'playlistShares.addTeam': grainSchemaEntry('playlistShares.addTeam'),
	'playlistShares.addUser': grainSchemaEntry('playlistShares.addUser'),
	'playlistShares.removeTeam': grainSchemaEntry('playlistShares.removeTeam'),
	'playlistShares.removeUser': grainSchemaEntry('playlistShares.removeUser'),
	'playlists.create': grainSchemaEntry('playlists.create'),
	'playlists.delete': grainSchemaEntry('playlists.delete'),
	'playlists.get': grainSchemaEntry('playlists.get'),
	'playlists.list': grainSchemaEntry('playlists.list'),
	'playlists.update': grainSchemaEntry('playlists.update'),
	'recordingShares.addTeam': grainSchemaEntry('recordingShares.addTeam'),
	'recordingShares.addUser': grainSchemaEntry('recordingShares.addUser'),
	'recordingShares.removeTeam': grainSchemaEntry('recordingShares.removeTeam'),
	'recordingShares.removeUser': grainSchemaEntry('recordingShares.removeUser'),
	'recordingTags.add': grainSchemaEntry('recordingTags.add'),
	'recordingTags.remove': grainSchemaEntry('recordingTags.remove'),
	'recordings.download': grainSchemaEntry('recordings.download'),
	'recordings.get': grainSchemaEntry('recordings.get'),
	'recordings.list': grainSchemaEntry('recordings.list'),
	'recordings.update': grainSchemaEntry('recordings.update'),
	'stories.list': grainSchemaEntry('stories.list'),
	'teams.list': grainSchemaEntry('teams.list'),
	'token.getInfo': grainSchemaEntry('token.getInfo'),
	'transcripts.get': grainSchemaEntry('transcripts.get'),
	'transcripts.getSrt': grainSchemaEntry('transcripts.getSrt'),
	'transcripts.getText': grainSchemaEntry('transcripts.getText'),
	'transcripts.getVtt': grainSchemaEntry('transcripts.getVtt'),
	'uploads.create': grainSchemaEntry('uploads.create'),
	'uploads.get': grainSchemaEntry('uploads.get'),
	'uploads.list': grainSchemaEntry('uploads.list'),
	'uploads.promote': grainSchemaEntry('uploads.promote'),
	'uploads.update': grainSchemaEntry('uploads.update'),
	'users.list': grainSchemaEntry('users.list'),
} satisfies RequiredPluginEndpointSchemas<typeof grainEndpointsNested>;

export const grainEndpointMeta = {
	'clips.create': {
		riskLevel: 'write',
		description: 'Create Clip through the Grain API.',
	},
	'clips.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Clip through the Grain API.',
	},
	'clips.update': {
		riskLevel: 'write',
		description: 'Update Clip through the Grain API.',
	},
	'hooks.create': {
		riskLevel: 'destructive',
		description: 'Creates a hook to be notified of a hook_type event.',
	},
	'hooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Hook through the Grain API.',
	},
	'hooks.list': {
		riskLevel: 'read',
		description: 'List Hooks through the Grain API.',
	},
	'meetingTypes.list': {
		riskLevel: 'read',
		description: 'List Meeting Types through the Grain API.',
	},
	'playlistRecordings.add': {
		riskLevel: 'destructive',
		description:
			"Adding a recording to a public or workspace playlist widens the recording's link access to match the playlist.With a workspace scope token, the recording must be one the playlist's owner can access.",
	},
	'playlistRecordings.list': {
		riskLevel: 'read',
		description: 'List Playlist Recordings through the Grain API.',
	},
	'playlistRecordings.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a Recording from a Playlist through the Grain API.',
	},
	'playlistShares.addTeam': {
		riskLevel: 'destructive',
		description: 'Share Playlist to a Team through the Grain API.',
	},
	'playlistShares.addUser': {
		riskLevel: 'destructive',
		description: 'Share Playlist to a User through the Grain API.',
	},
	'playlistShares.removeTeam': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unshare Playlist from a Team through the Grain API.',
	},
	'playlistShares.removeUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'The playlist owner cannot be removed.',
	},
	'playlists.create': {
		riskLevel: 'destructive',
		description: 'Create Playlist through the Grain API.',
	},
	'playlists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Playlist through the Grain API.',
	},
	'playlists.get': {
		riskLevel: 'read',
		description: 'Get Playlist through the Grain API.',
	},
	'playlists.list': {
		riskLevel: 'read',
		description:
			'With a workspace scope token, lists every playlist in the workspace.',
	},
	'playlists.update': {
		riskLevel: 'destructive',
		description:
			"Changing a playlist's share_state to public or workspace also widens the link access of its recordings to match.",
	},
	'recordingShares.addTeam': {
		riskLevel: 'destructive',
		description: 'Share Recording to a Team through the Grain API.',
	},
	'recordingShares.addUser': {
		riskLevel: 'destructive',
		description: 'Share Recording to a User through the Grain API.',
	},
	'recordingShares.removeTeam': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unshare Recording from a Team through the Grain API.',
	},
	'recordingShares.removeUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unshare Recording from a User through the Grain API.',
	},
	'recordingTags.add': {
		riskLevel: 'write',
		description: 'Add a Tag to a Recording through the Grain API.',
	},
	'recordingTags.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a Tag from a Recording through the Grain API.',
	},
	'recordings.download': {
		riskLevel: 'read',
		description: 'Download Recording through the Grain API.',
	},
	'recordings.get': {
		riskLevel: 'read',
		description: 'Get Recording through the Grain API.',
	},
	'recordings.list': {
		riskLevel: 'read',
		description: 'List Recordings through the Grain API.',
	},
	'recordings.update': {
		riskLevel: 'write',
		description: 'Update Recording through the Grain API.',
	},
	'stories.list': {
		riskLevel: 'read',
		description: 'List Stories through the Grain API.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List Teams through the Grain API.',
	},
	'token.getInfo': {
		riskLevel: 'read',
		description: 'Token Info through the Grain API.',
	},
	'transcripts.get': {
		riskLevel: 'read',
		description: 'Get Recording Transcript (json) through the Grain API.',
	},
	'transcripts.getSrt': {
		riskLevel: 'read',
		description:
			'Get Recording Transcript (text formats) as SRT through the Grain API.',
	},
	'transcripts.getText': {
		riskLevel: 'read',
		description:
			'Get Recording Transcript (text formats) as TXT through the Grain API.',
	},
	'transcripts.getVtt': {
		riskLevel: 'read',
		description:
			'Get Recording Transcript (text formats) as VTT through the Grain API.',
	},
	'uploads.create': {
		riskLevel: 'destructive',
		description:
			'Creates an upload for the given media_type, which becomes a recording.',
	},
	'uploads.get': {
		riskLevel: 'read',
		description: 'Get Upload through the Grain API.',
	},
	'uploads.list': {
		riskLevel: 'read',
		description: 'List Uploads through the Grain API.',
	},
	'uploads.promote': {
		riskLevel: 'destructive',
		description:
			'Manually starts promoting a staged upload that was created with auto_promote: false.',
	},
	'uploads.update': {
		riskLevel: 'destructive',
		description:
			'Updates the attributes of an upload whose status is awaiting or staged with auto_promote: false.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List Users through the Grain API.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof grainEndpointsNested>;
