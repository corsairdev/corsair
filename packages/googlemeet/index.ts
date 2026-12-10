import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import {
	ConferenceRecordsEndpoints,
	ParticipantSessionsEndpoints,
	ParticipantsEndpoints,
	RecordingsEndpoints,
	SmartNotesEndpoints,
	SpacesEndpoints,
	TranscriptEntriesEndpoints,
	TranscriptsEndpoints,
} from './endpoints';
import type {
	GoogleMeetEndpointInputs,
	GoogleMeetEndpointOutputs,
} from './endpoints/types';
import {
	GoogleMeetEndpointInputSchemas,
	GoogleMeetEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GoogleMeetSchema } from './schema';
import { createGoogleMeetWebhookMatcher } from './webhooks/types';

export const googleMeetAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type GoogleMeetContext = CorsairPluginContext<
	typeof GoogleMeetSchema,
	GoogleMeetPluginOptions
>;

type GoogleMeetEndpoint<K extends keyof GoogleMeetEndpointOutputs> =
	CorsairEndpoint<
		GoogleMeetContext,
		GoogleMeetEndpointInputs[K],
		GoogleMeetEndpointOutputs[K]
	>;

export type GoogleMeetEndpoints = {
	spacesCreate: GoogleMeetEndpoint<'spacesCreate'>;
	spacesGet: GoogleMeetEndpoint<'spacesGet'>;
	spacesPatch: GoogleMeetEndpoint<'spacesPatch'>;
	spacesEndActiveConference: GoogleMeetEndpoint<'spacesEndActiveConference'>;
	conferenceRecordsGet: GoogleMeetEndpoint<'conferenceRecordsGet'>;
	conferenceRecordsList: GoogleMeetEndpoint<'conferenceRecordsList'>;
	participantsGet: GoogleMeetEndpoint<'participantsGet'>;
	participantsList: GoogleMeetEndpoint<'participantsList'>;
	participantSessionsGet: GoogleMeetEndpoint<'participantSessionsGet'>;
	participantSessionsList: GoogleMeetEndpoint<'participantSessionsList'>;
	recordingsGet: GoogleMeetEndpoint<'recordingsGet'>;
	recordingsList: GoogleMeetEndpoint<'recordingsList'>;
	transcriptsGet: GoogleMeetEndpoint<'transcriptsGet'>;
	transcriptsList: GoogleMeetEndpoint<'transcriptsList'>;
	transcriptEntriesGet: GoogleMeetEndpoint<'transcriptEntriesGet'>;
	transcriptEntriesList: GoogleMeetEndpoint<'transcriptEntriesList'>;
	smartNotesGet: GoogleMeetEndpoint<'smartNotesGet'>;
	smartNotesList: GoogleMeetEndpoint<'smartNotesList'>;
};

export type GoogleMeetBoundEndpoints = BindEndpoints<
	typeof googleMeetEndpointsNested
>;

const googleMeetWebhooksNested = {} as const;

export const googleMeetEndpointsNested = {
	spaces: {
		create: SpacesEndpoints.create,
		get: SpacesEndpoints.get,
		patch: SpacesEndpoints.patch,
		endActiveConference: SpacesEndpoints.endActiveConference,
	},
	conferenceRecords: {
		get: ConferenceRecordsEndpoints.get,
		list: ConferenceRecordsEndpoints.list,
	},
	participants: {
		get: ParticipantsEndpoints.get,
		list: ParticipantsEndpoints.list,
	},
	participantSessions: {
		get: ParticipantSessionsEndpoints.get,
		list: ParticipantSessionsEndpoints.list,
	},
	recordings: {
		get: RecordingsEndpoints.get,
		list: RecordingsEndpoints.list,
	},
	transcripts: {
		get: TranscriptsEndpoints.get,
		list: TranscriptsEndpoints.list,
	},
	transcriptEntries: {
		get: TranscriptEntriesEndpoints.get,
		list: TranscriptEntriesEndpoints.list,
	},
	smartNotes: {
		get: SmartNotesEndpoints.get,
		list: SmartNotesEndpoints.list,
	},
} as const;

export const googlemeetEndpointSchemas = {
	'spaces.create': {
		input: GoogleMeetEndpointInputSchemas.spacesCreate,
		output: GoogleMeetEndpointOutputSchemas.spacesCreate,
	},
	'spaces.get': {
		input: GoogleMeetEndpointInputSchemas.spacesGet,
		output: GoogleMeetEndpointOutputSchemas.spacesGet,
	},
	'spaces.patch': {
		input: GoogleMeetEndpointInputSchemas.spacesPatch,
		output: GoogleMeetEndpointOutputSchemas.spacesPatch,
	},
	'spaces.endActiveConference': {
		input: GoogleMeetEndpointInputSchemas.spacesEndActiveConference,
		output: GoogleMeetEndpointOutputSchemas.spacesEndActiveConference,
	},
	'conferenceRecords.get': {
		input: GoogleMeetEndpointInputSchemas.conferenceRecordsGet,
		output: GoogleMeetEndpointOutputSchemas.conferenceRecordsGet,
	},
	'conferenceRecords.list': {
		input: GoogleMeetEndpointInputSchemas.conferenceRecordsList,
		output: GoogleMeetEndpointOutputSchemas.conferenceRecordsList,
	},
	'participants.get': {
		input: GoogleMeetEndpointInputSchemas.participantsGet,
		output: GoogleMeetEndpointOutputSchemas.participantsGet,
	},
	'participants.list': {
		input: GoogleMeetEndpointInputSchemas.participantsList,
		output: GoogleMeetEndpointOutputSchemas.participantsList,
	},
	'participantSessions.get': {
		input: GoogleMeetEndpointInputSchemas.participantSessionsGet,
		output: GoogleMeetEndpointOutputSchemas.participantSessionsGet,
	},
	'participantSessions.list': {
		input: GoogleMeetEndpointInputSchemas.participantSessionsList,
		output: GoogleMeetEndpointOutputSchemas.participantSessionsList,
	},
	'recordings.get': {
		input: GoogleMeetEndpointInputSchemas.recordingsGet,
		output: GoogleMeetEndpointOutputSchemas.recordingsGet,
	},
	'recordings.list': {
		input: GoogleMeetEndpointInputSchemas.recordingsList,
		output: GoogleMeetEndpointOutputSchemas.recordingsList,
	},
	'transcripts.get': {
		input: GoogleMeetEndpointInputSchemas.transcriptsGet,
		output: GoogleMeetEndpointOutputSchemas.transcriptsGet,
	},
	'transcripts.list': {
		input: GoogleMeetEndpointInputSchemas.transcriptsList,
		output: GoogleMeetEndpointOutputSchemas.transcriptsList,
	},
	'transcriptEntries.get': {
		input: GoogleMeetEndpointInputSchemas.transcriptEntriesGet,
		output: GoogleMeetEndpointOutputSchemas.transcriptEntriesGet,
	},
	'transcriptEntries.list': {
		input: GoogleMeetEndpointInputSchemas.transcriptEntriesList,
		output: GoogleMeetEndpointOutputSchemas.transcriptEntriesList,
	},
	'smartNotes.get': {
		input: GoogleMeetEndpointInputSchemas.smartNotesGet,
		output: GoogleMeetEndpointOutputSchemas.smartNotesGet,
	},
	'smartNotes.list': {
		input: GoogleMeetEndpointInputSchemas.smartNotesList,
		output: GoogleMeetEndpointOutputSchemas.smartNotesList,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof googleMeetEndpointsNested
>;

const defaultAuthType = 'oauth_2' as const;

const googleMeetEndpointMeta = {
	'spaces.create': {
		riskLevel: 'write',
		description: 'Create a new meeting space',
	},
	'spaces.get': { riskLevel: 'read', description: 'Get a meeting space' },
	'spaces.patch': { riskLevel: 'write', description: 'Update a meeting space' },
	'spaces.endActiveConference': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'End an active conference',
	},
	'conferenceRecords.get': {
		riskLevel: 'read',
		description: 'Get a conference record',
	},
	'conferenceRecords.list': {
		riskLevel: 'read',
		description: 'List conference records',
	},
	'participants.get': { riskLevel: 'read', description: 'Get a participant' },
	'participants.list': { riskLevel: 'read', description: 'List participants' },
	'participantSessions.get': {
		riskLevel: 'read',
		description: 'Get a participant session',
	},
	'participantSessions.list': {
		riskLevel: 'read',
		description: 'List participant sessions',
	},
	'recordings.get': { riskLevel: 'read', description: 'Get a recording' },
	'recordings.list': { riskLevel: 'read', description: 'List recordings' },
	'transcripts.get': { riskLevel: 'read', description: 'Get a transcript' },
	'transcripts.list': { riskLevel: 'read', description: 'List transcripts' },
	'transcriptEntries.get': {
		riskLevel: 'read',
		description: 'Get a transcript entry',
	},
	'transcriptEntries.list': {
		riskLevel: 'read',
		description: 'List transcript entries',
	},
	'smartNotes.get': { riskLevel: 'read', description: 'Get smart notes' },
	'smartNotes.list': { riskLevel: 'read', description: 'List smart notes' },
} satisfies RequiredPluginEndpointMeta<typeof googleMeetEndpointsNested>;

export type GoogleMeetPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	key?: string;
	hooks?: InternalGoogleMeetPlugin['hooks'];
	webhookHooks?: InternalGoogleMeetPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	/**
	 * Permission configuration for the Google Meet plugin.
	 * Controls what the AI agent is allowed to do.
	 * Overrides use dot-notation paths from the Google Meet endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof googleMeetEndpointsNested>;
};

export type GoogleMeetKeyBuilderContext =
	KeyBuilderContext<GoogleMeetPluginOptions>;

export type BaseGoogleMeetPlugin<T extends GoogleMeetPluginOptions> =
	CorsairPlugin<
		'googlemeet',
		typeof GoogleMeetSchema,
		typeof googleMeetEndpointsNested,
		typeof googleMeetWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalGoogleMeetPlugin =
	BaseGoogleMeetPlugin<GoogleMeetPluginOptions>;

export type ExternalGoogleMeetPlugin<T extends GoogleMeetPluginOptions> =
	BaseGoogleMeetPlugin<T>;

export function googlemeet<const T extends GoogleMeetPluginOptions>(
	incomingOptions: GoogleMeetPluginOptions & T = {} as GoogleMeetPluginOptions &
		T,
): ExternalGoogleMeetPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'googlemeet',
		authConfig: googleMeetAuthConfig,
		schema: GoogleMeetSchema,
		options: options,
		oauthConfig: {
			providerName: 'Google',
			authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenUrl: 'https://oauth2.googleapis.com/token',
			revokeUrl: 'https://oauth2.googleapis.com/revoke',
			scopes: [
				'https://www.googleapis.com/auth/meetings.space.created',
				'https://www.googleapis.com/auth/meetings.space.readonly',
			],
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: googleMeetEndpointsNested,
		webhooks: googleMeetWebhooksNested,
		endpointMeta: googleMeetEndpointMeta,
		endpointSchemas: googlemeetEndpointSchemas,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: GoogleMeetKeyBuilderContext) => {
			if (options.key) {
				return options.key;
			}

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'googlemeet',
					tokenUrl: 'https://oauth2.googleapis.com/token',
				});
			}

			if (ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'googlemeet');
			}

			throw new AuthMissingError('googlemeet', 'oauth_2');
		},
		pluginWebhookMatcher: createGoogleMeetWebhookMatcher(),
	} satisfies InternalGoogleMeetPlugin;
}

export type {
	GoogleMeetEndpointInputs,
	GoogleMeetEndpointOutputs,
} from './endpoints/types';

export * from './error-handlers';
export { GoogleMeetSchema } from './schema';
export type * from './types';
export type { GoogleMeetWebhookOutputs } from './webhooks/types';
export { createGoogleMeetWebhookMatcher } from './webhooks/types';
