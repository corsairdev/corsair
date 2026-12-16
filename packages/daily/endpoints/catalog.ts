// Generated with endpoints/operation-types.ts from Daily's OpenAPI spec:
// one entry per operation in daily-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { dailySchemaEntry } from './openapi-schema';
import { createDailyOperation as op } from './operations';

export const dailyEndpointsNested = {
	dialIn: {
		updatePinlessCall: op('dialIn.updatePinlessCall'),
	},
	dialInConfigs: {
		create: op('dialInConfigs.create'),
		delete: op('dialInConfigs.delete'),
		get: op('dialInConfigs.get'),
		list: op('dialInConfigs.list'),
		update: op('dialInConfigs.update'),
	},
	dialOut: {
		sendDtmf: op('dialOut.sendDtmf'),
		start: op('dialOut.start'),
		stop: op('dialOut.stop'),
	},
	domain: {
		get: op('domain.get'),
		update: op('domain.update'),
	},
	jobs: {
		delete: op('jobs.delete'),
		get: op('jobs.get'),
		getAccessLink: op('jobs.getAccessLink'),
		list: op('jobs.list'),
		submit: op('jobs.submit'),
	},
	liveStreams: {
		addDestinations: op('liveStreams.addDestinations'),
		removeDestinations: op('liveStreams.removeDestinations'),
		start: op('liveStreams.start'),
		stop: op('liveStreams.stop'),
		update: op('liveStreams.update'),
	},
	logs: {
		list: op('logs.list'),
		listApiRequests: op('logs.listApiRequests'),
	},
	meetingTokens: {
		create: op('meetingTokens.create'),
		get: op('meetingTokens.get'),
	},
	meetings: {
		get: op('meetings.get'),
		list: op('meetings.list'),
		listParticipants: op('meetings.listParticipants'),
	},
	participants: {
		eject: op('participants.eject'),
		list: op('participants.list'),
		updatePermissions: op('participants.updatePermissions'),
	},
	phoneNumbers: {
		buy: op('phoneNumbers.buy'),
		list: op('phoneNumbers.list'),
		listAvailable: op('phoneNumbers.listAvailable'),
		release: op('phoneNumbers.release'),
	},
	presence: {
		list: op('presence.list'),
	},
	recordings: {
		delete: op('recordings.delete'),
		get: op('recordings.get'),
		getAccessLink: op('recordings.getAccessLink'),
		list: op('recordings.list'),
		start: op('recordings.start'),
		stop: op('recordings.stop'),
		testOciBucket: op('recordings.testOciBucket'),
		update: op('recordings.update'),
	},
	rooms: {
		create: op('rooms.create'),
		createMany: op('rooms.createMany'),
		delete: op('rooms.delete'),
		deleteMany: op('rooms.deleteMany'),
		get: op('rooms.get'),
		list: op('rooms.list'),
		sendMessage: op('rooms.sendMessage'),
		update: op('rooms.update'),
	},
	sessions: {
		getData: op('sessions.getData'),
		setData: op('sessions.setData'),
	},
	sipCalls: {
		refer: op('sipCalls.refer'),
		transfer: op('sipCalls.transfer'),
	},
	sipClients: {
		create: op('sipClients.create'),
		delete: op('sipClients.delete'),
		get: op('sipClients.get'),
		list: op('sipClients.list'),
		rotate: op('sipClients.rotate'),
	},
	sipTrunks: {
		create: op('sipTrunks.create'),
		delete: op('sipTrunks.delete'),
		get: op('sipTrunks.get'),
		list: op('sipTrunks.list'),
		update: op('sipTrunks.update'),
	},
	transcripts: {
		delete: op('transcripts.delete'),
		get: op('transcripts.get'),
		getAccessLink: op('transcripts.getAccessLink'),
		list: op('transcripts.list'),
		start: op('transcripts.start'),
		stop: op('transcripts.stop'),
		update: op('transcripts.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const dailyEndpointSchemas = {
	'dialIn.updatePinlessCall': dailySchemaEntry('dialIn.updatePinlessCall'),
	'dialInConfigs.create': dailySchemaEntry('dialInConfigs.create'),
	'dialInConfigs.delete': dailySchemaEntry('dialInConfigs.delete'),
	'dialInConfigs.get': dailySchemaEntry('dialInConfigs.get'),
	'dialInConfigs.list': dailySchemaEntry('dialInConfigs.list'),
	'dialInConfigs.update': dailySchemaEntry('dialInConfigs.update'),
	'dialOut.sendDtmf': dailySchemaEntry('dialOut.sendDtmf'),
	'dialOut.start': dailySchemaEntry('dialOut.start'),
	'dialOut.stop': dailySchemaEntry('dialOut.stop'),
	'domain.get': dailySchemaEntry('domain.get'),
	'domain.update': dailySchemaEntry('domain.update'),
	'jobs.delete': dailySchemaEntry('jobs.delete'),
	'jobs.get': dailySchemaEntry('jobs.get'),
	'jobs.getAccessLink': dailySchemaEntry('jobs.getAccessLink'),
	'jobs.list': dailySchemaEntry('jobs.list'),
	'jobs.submit': dailySchemaEntry('jobs.submit'),
	'liveStreams.addDestinations': dailySchemaEntry(
		'liveStreams.addDestinations',
	),
	'liveStreams.removeDestinations': dailySchemaEntry(
		'liveStreams.removeDestinations',
	),
	'liveStreams.start': dailySchemaEntry('liveStreams.start'),
	'liveStreams.stop': dailySchemaEntry('liveStreams.stop'),
	'liveStreams.update': dailySchemaEntry('liveStreams.update'),
	'logs.list': dailySchemaEntry('logs.list'),
	'logs.listApiRequests': dailySchemaEntry('logs.listApiRequests'),
	'meetingTokens.create': dailySchemaEntry('meetingTokens.create'),
	'meetingTokens.get': dailySchemaEntry('meetingTokens.get'),
	'meetings.get': dailySchemaEntry('meetings.get'),
	'meetings.list': dailySchemaEntry('meetings.list'),
	'meetings.listParticipants': dailySchemaEntry('meetings.listParticipants'),
	'participants.eject': dailySchemaEntry('participants.eject'),
	'participants.list': dailySchemaEntry('participants.list'),
	'participants.updatePermissions': dailySchemaEntry(
		'participants.updatePermissions',
	),
	'phoneNumbers.buy': dailySchemaEntry('phoneNumbers.buy'),
	'phoneNumbers.list': dailySchemaEntry('phoneNumbers.list'),
	'phoneNumbers.listAvailable': dailySchemaEntry('phoneNumbers.listAvailable'),
	'phoneNumbers.release': dailySchemaEntry('phoneNumbers.release'),
	'presence.list': dailySchemaEntry('presence.list'),
	'recordings.delete': dailySchemaEntry('recordings.delete'),
	'recordings.get': dailySchemaEntry('recordings.get'),
	'recordings.getAccessLink': dailySchemaEntry('recordings.getAccessLink'),
	'recordings.list': dailySchemaEntry('recordings.list'),
	'recordings.start': dailySchemaEntry('recordings.start'),
	'recordings.stop': dailySchemaEntry('recordings.stop'),
	'recordings.testOciBucket': dailySchemaEntry('recordings.testOciBucket'),
	'recordings.update': dailySchemaEntry('recordings.update'),
	'rooms.create': dailySchemaEntry('rooms.create'),
	'rooms.createMany': dailySchemaEntry('rooms.createMany'),
	'rooms.delete': dailySchemaEntry('rooms.delete'),
	'rooms.deleteMany': dailySchemaEntry('rooms.deleteMany'),
	'rooms.get': dailySchemaEntry('rooms.get'),
	'rooms.list': dailySchemaEntry('rooms.list'),
	'rooms.sendMessage': dailySchemaEntry('rooms.sendMessage'),
	'rooms.update': dailySchemaEntry('rooms.update'),
	'sessions.getData': dailySchemaEntry('sessions.getData'),
	'sessions.setData': dailySchemaEntry('sessions.setData'),
	'sipCalls.refer': dailySchemaEntry('sipCalls.refer'),
	'sipCalls.transfer': dailySchemaEntry('sipCalls.transfer'),
	'sipClients.create': dailySchemaEntry('sipClients.create'),
	'sipClients.delete': dailySchemaEntry('sipClients.delete'),
	'sipClients.get': dailySchemaEntry('sipClients.get'),
	'sipClients.list': dailySchemaEntry('sipClients.list'),
	'sipClients.rotate': dailySchemaEntry('sipClients.rotate'),
	'sipTrunks.create': dailySchemaEntry('sipTrunks.create'),
	'sipTrunks.delete': dailySchemaEntry('sipTrunks.delete'),
	'sipTrunks.get': dailySchemaEntry('sipTrunks.get'),
	'sipTrunks.list': dailySchemaEntry('sipTrunks.list'),
	'sipTrunks.update': dailySchemaEntry('sipTrunks.update'),
	'transcripts.delete': dailySchemaEntry('transcripts.delete'),
	'transcripts.get': dailySchemaEntry('transcripts.get'),
	'transcripts.getAccessLink': dailySchemaEntry('transcripts.getAccessLink'),
	'transcripts.list': dailySchemaEntry('transcripts.list'),
	'transcripts.start': dailySchemaEntry('transcripts.start'),
	'transcripts.stop': dailySchemaEntry('transcripts.stop'),
	'transcripts.update': dailySchemaEntry('transcripts.update'),
	'webhooks.create': dailySchemaEntry('webhooks.create'),
	'webhooks.delete': dailySchemaEntry('webhooks.delete'),
	'webhooks.get': dailySchemaEntry('webhooks.get'),
	'webhooks.list': dailySchemaEntry('webhooks.list'),
	'webhooks.update': dailySchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof dailyEndpointsNested>;

export const dailyEndpointMeta = {
	'dialIn.updatePinlessCall': {
		riskLevel: 'destructive',
		description: '/dialin/pinlessCallUpdate.',
	},
	'dialInConfigs.create': {
		riskLevel: 'write',
		description: 'create new config through the Daily API.',
	},
	'dialInConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'domain-dialin-config/:id.',
	},
	'dialInConfigs.get': {
		riskLevel: 'read',
		description: 'domain-dialin-config/:id.',
	},
	'dialInConfigs.list': {
		riskLevel: 'read',
		description: '/domain-dialin-config.',
	},
	'dialInConfigs.update': {
		riskLevel: 'write',
		description: 'domain-dialin-config/:id.',
	},
	'dialOut.sendDtmf': {
		riskLevel: 'destructive',
		description: 'rooms/:name/dialOut/sendDTMF.',
	},
	'dialOut.start': {
		riskLevel: 'destructive',
		description: 'rooms/:name/dialOut/start.',
	},
	'dialOut.stop': {
		riskLevel: 'destructive',
		description: 'rooms/:name/dialOut/stop.',
	},
	'domain.get': {
		riskLevel: 'read',
		description: 'Get domain configuration.',
	},
	'domain.update': {
		riskLevel: 'destructive',
		description: 'Set domain configuration.',
	},
	'jobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a recording post-processing job.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Retrieve a recording post-processing job.',
	},
	'jobs.getAccessLink': {
		riskLevel: 'read',
		description: 'Get a post-processing output link.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'List recording post-processing jobs.',
	},
	'jobs.submit': {
		riskLevel: 'destructive',
		description: 'Submit a recording post-processing job.',
	},
	'liveStreams.addDestinations': {
		riskLevel: 'destructive',
		description: 'rooms/:name/live-streaming/add-endpoints.',
	},
	'liveStreams.removeDestinations': {
		riskLevel: 'destructive',
		description: 'rooms/:name/live-streaming/remove-endpoints.',
	},
	'liveStreams.start': {
		riskLevel: 'destructive',
		description: 'rooms/:name/live-streaming/start.',
	},
	'liveStreams.stop': {
		riskLevel: 'destructive',
		description: 'rooms/:name/live-streaming/stop.',
	},
	'liveStreams.update': {
		riskLevel: 'destructive',
		description: 'rooms/:name/live-streaming/update.',
	},
	'logs.list': {
		riskLevel: 'read',
		description: '/logs through the Daily API.',
	},
	'logs.listApiRequests': {
		riskLevel: 'read',
		description: '/logs/api through the Daily API.',
	},
	'meetingTokens.create': {
		riskLevel: 'destructive',
		description: 'meeting-tokens through the Daily API.',
	},
	'meetingTokens.get': {
		riskLevel: 'read',
		description: 'meeting-tokens/:meeting_token.',
	},
	'meetings.get': {
		riskLevel: 'read',
		description: '/meetings/:meeting through the Daily API.',
	},
	'meetings.list': {
		riskLevel: 'read',
		description: '/meetings through the Daily API.',
	},
	'meetings.listParticipants': {
		riskLevel: 'read',
		description: '/meetings/:meeting/participants.',
	},
	'participants.eject': {
		riskLevel: 'destructive',
		description: 'rooms/:name/eject through the Daily API.',
	},
	'participants.list': {
		riskLevel: 'read',
		description: 'rooms/:name/presence.',
	},
	'participants.updatePermissions': {
		riskLevel: 'destructive',
		description: 'rooms/:name/update-permissions.',
	},
	'phoneNumbers.buy': {
		riskLevel: 'destructive',
		description: '/buy-phone-number through the Daily API.',
	},
	'phoneNumbers.list': {
		riskLevel: 'read',
		description: '/purchased-phone-numbers.',
	},
	'phoneNumbers.listAvailable': {
		riskLevel: 'read',
		description: '/list-available-numbers.',
	},
	'phoneNumbers.release': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'release-phone-number/:id.',
	},
	'presence.list': {
		riskLevel: 'read',
		description: '/presence through the Daily API.',
	},
	'recordings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'recordings/:id through the Daily API.',
	},
	'recordings.get': {
		riskLevel: 'read',
		description: 'recordings/:id through the Daily API.',
	},
	'recordings.getAccessLink': {
		riskLevel: 'read',
		description: 'recordings/:id/access-link.',
	},
	'recordings.list': {
		riskLevel: 'read',
		description: '/recordings through the Daily API.',
	},
	'recordings.start': {
		riskLevel: 'destructive',
		description: 'rooms/:name/recordings/start.',
	},
	'recordings.stop': {
		riskLevel: 'destructive',
		description: 'rooms/:name/recordings/stop.',
	},
	'recordings.testOciBucket': {
		riskLevel: 'write',
		description: '/recordings/test-oci-bucket.',
	},
	'recordings.update': {
		riskLevel: 'destructive',
		description: 'rooms/:name/recordings/update.',
	},
	'rooms.create': {
		riskLevel: 'write',
		description: '/rooms through the Daily API.',
	},
	'rooms.createMany': {
		riskLevel: 'write',
		description: '/batch/rooms through the Daily API.',
	},
	'rooms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'rooms/:name through the Daily API.',
	},
	'rooms.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: '/batch/rooms through the Daily API.',
	},
	'rooms.get': {
		riskLevel: 'read',
		description: 'rooms/:name through the Daily API.',
	},
	'rooms.list': {
		riskLevel: 'read',
		description: '/rooms through the Daily API.',
	},
	'rooms.sendMessage': {
		riskLevel: 'destructive',
		description: 'rooms/:name/send-app-message.',
	},
	'rooms.update': {
		riskLevel: 'write',
		description: 'rooms/:name through the Daily API.',
	},
	'sessions.getData': {
		riskLevel: 'read',
		description: 'rooms/:name/get-session-data.',
	},
	'sessions.setData': {
		riskLevel: 'write',
		description: 'rooms/:name/set-session-data.',
	},
	'sipCalls.refer': {
		riskLevel: 'destructive',
		description: 'rooms/:name/sipRefer.',
	},
	'sipCalls.transfer': {
		riskLevel: 'destructive',
		description: 'rooms/:name/sipCallTransfer.',
	},
	'sipClients.create': {
		riskLevel: 'write',
		description: '/sip-clients through the Daily API.',
	},
	'sipClients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: '/sip-clients/{username}.',
	},
	'sipClients.get': {
		riskLevel: 'read',
		description: '/sip-clients/{username}.',
	},
	'sipClients.list': {
		riskLevel: 'read',
		description: '/sip-clients through the Daily API.',
	},
	'sipClients.rotate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: '/sip-clients/{username}/rotate.',
	},
	'sipTrunks.create': {
		riskLevel: 'destructive',
		description: '/sip-trunk through the Daily API.',
	},
	'sipTrunks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: '/sip-trunk/{id} through the Daily API.',
	},
	'sipTrunks.get': {
		riskLevel: 'read',
		description: '/sip-trunk/{id} through the Daily API.',
	},
	'sipTrunks.list': {
		riskLevel: 'read',
		description: '/sip-trunk through the Daily API.',
	},
	'sipTrunks.update': {
		riskLevel: 'write',
		description: '/sip-trunk/{id} through the Daily API.',
	},
	'transcripts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'transcript/:id through the Daily API.',
	},
	'transcripts.get': {
		riskLevel: 'read',
		description: 'transcript/:transcriptId.',
	},
	'transcripts.getAccessLink': {
		riskLevel: 'read',
		description: 'transcript/:id/access-link.',
	},
	'transcripts.list': {
		riskLevel: 'read',
		description: '/transcript through the Daily API.',
	},
	'transcripts.start': {
		riskLevel: 'destructive',
		description: 'rooms/:name/transcription/start.',
	},
	'transcripts.stop': {
		riskLevel: 'destructive',
		description: 'rooms/:name/transcription/stop.',
	},
	'transcripts.update': {
		riskLevel: 'destructive',
		description: 'rooms/:name/transcription/update.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: '/webhooks through the Daily API.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'webhooks/:id through the Daily API.',
	},
	'webhooks.get': {
		riskLevel: 'destructive',
		description: 'webhooks/:id through the Daily API.',
	},
	'webhooks.list': {
		riskLevel: 'destructive',
		description: '/webhooks through the Daily API.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description: 'webhooks/:id through the Daily API.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof dailyEndpointsNested>;
