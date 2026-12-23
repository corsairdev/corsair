import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import type { z } from 'zod';
import type { PocketHost } from '../client';
import { requestPocket } from '../client';
import type { HeyPocketContext } from '../index';
import type {
	HeyPocketEndpointInputs,
	HeyPocketEndpointOutputs,
	HeyPocketOperationId,
} from './types';
import {
	HeyPocketEndpointInputSchemas,
	HeyPocketEndpointOutputSchemas,
} from './types';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/**
 * Where each operation goes. `path` names its input fields in braces; the
 * other fields go in the query (`query`), the JSON body (`body`), or the body
 * as one object (`bodyField`). List values in the query are sent
 * comma-separated, as Pocket documents.
 */
type Route = {
	host: PocketHost;
	method: Method;
	path: string;
	query?: string[];
	body?: string[];
	bodyField?: string;
};

const P = '/organization/{orgId}';

export const POCKET_ROUTES = {
	'recordings.list': {
		host: 'public',
		method: 'GET',
		path: '/public/recordings',
		query: ['start_date', 'end_date', 'tag_ids', 'page', 'limit'],
	},
	'recordings.get': {
		host: 'public',
		method: 'GET',
		path: '/public/recordings/{id}',
		query: ['include_transcript', 'include_summarizations', 'summarization_id'],
	},
	'recordings.search': {
		host: 'public',
		method: 'POST',
		path: '/public/search',
		body: ['query', 'limit', 'filters'],
	},
	'recordings.createUploadUrl': {
		host: 'public',
		method: 'POST',
		path: '/public/recordings/upload-url',
		body: ['file_name', 'content_type', 'title', 'duration', 'recording_at'],
	},
	'recordings.getAudioUrl': {
		host: 'public',
		method: 'GET',
		path: '/public/recordings/{id}/audio-url',
		query: ['expires_in'],
	},
	'tags.list': { host: 'public', method: 'GET', path: '/public/tags' },
	'folders.list': { host: 'public', method: 'GET', path: '/public/folders' },
	'users.list': {
		host: 'public',
		method: 'GET',
		path: '/public/users',
		query: ['q', 'page', 'limit'],
	},
	'users.getSettings': {
		host: 'public',
		method: 'GET',
		path: '/public/users/{user_id}/settings',
		query: ['include', 'preferences_page', 'preferences_limit'],
	},
	'users.updateSettings': {
		host: 'public',
		method: 'PATCH',
		path: '/public/users/{user_id}/settings',
		body: ['settings', 'notifications', 'profile', 'preferences'],
	},
	'organization.getAnalytics': {
		host: 'org',
		method: 'GET',
		path: `${P}/analytics`,
		query: ['start_date', 'end_date'],
	},
	'organization.apiKeys.list': {
		host: 'org',
		method: 'GET',
		path: `${P}/api-keys`,
	},
	'organization.apiKeys.get': {
		host: 'org',
		method: 'GET',
		path: `${P}/api-keys/{keyId}`,
	},
	'organization.apiKeys.create': {
		host: 'org',
		method: 'POST',
		path: `${P}/api-keys`,
		body: ['name', 'scopes', 'expires_at'],
	},
	'organization.apiKeys.delete': {
		host: 'org',
		method: 'DELETE',
		path: `${P}/api-keys/{keyId}`,
	},
	'organization.invites.send': {
		host: 'org',
		method: 'POST',
		path: `${P}/invites`,
		body: ['email', 'role'],
	},
	'organization.invites.accept': {
		host: 'org',
		method: 'POST',
		path: '/organization/invites/accept',
		body: ['token'],
	},
	'organization.invites.revoke': {
		host: 'org',
		method: 'DELETE',
		path: `${P}/invites/{inviteId}`,
	},
	'organization.invites.resend': {
		host: 'org',
		method: 'POST',
		path: `${P}/invites/{inviteId}/resend`,
	},
	'organization.members.update': {
		host: 'org',
		method: 'PATCH',
		path: `${P}/members/{userId}`,
		body: ['role', 'status'],
	},
	'organization.recordings.list': {
		host: 'org',
		method: 'GET',
		path: `${P}/recordings`,
		query: [
			'date',
			'startDate',
			'endDate',
			'tagIds',
			'tagMode',
			'recordedBy',
			'recordedByEmail',
			'page',
			'limit',
			'cursor',
		],
	},
	'organization.recordings.get': {
		host: 'org',
		method: 'GET',
		path: `${P}/recordings/{recordingId}`,
		query: ['include'],
	},
	'organization.recordings.update': {
		host: 'org',
		method: 'PUT',
		path: `${P}/recordings/{recordingId}`,
		body: ['title', 'description', 'tags'],
	},
	'organization.recordings.delete': {
		host: 'org',
		method: 'DELETE',
		path: `${P}/recordings/{recordingId}`,
		query: ['permanent'],
	},
	'organization.templates.list': {
		host: 'org',
		method: 'GET',
		path: `${P}/templates`,
	},
	'organization.templates.get': {
		host: 'org',
		method: 'GET',
		path: `${P}/templates/{templateId}`,
	},
	'organization.templates.create': {
		host: 'org',
		method: 'POST',
		path: `${P}/templates`,
		body: ['name', 'description', 'sections'],
	},
	'organization.templates.update': {
		host: 'org',
		method: 'PATCH',
		path: `${P}/templates/{templateId}`,
		body: ['name', 'description', 'sections'],
	},
	'organization.templates.delete': {
		host: 'org',
		method: 'DELETE',
		path: `${P}/templates/{templateId}`,
	},
	'organization.webhooks.list': {
		host: 'org',
		method: 'GET',
		path: `${P}/webhooks`,
	},
	'organization.webhooks.get': {
		host: 'org',
		method: 'GET',
		path: `${P}/webhooks/{webhookId}`,
	},
	'organization.webhooks.create': {
		host: 'org',
		method: 'POST',
		path: `${P}/webhooks`,
		bodyField: 'webhook',
	},
	'organization.webhooks.update': {
		host: 'org',
		method: 'PUT',
		path: `${P}/webhooks/{webhookId}`,
		bodyField: 'webhook',
	},
	'organization.webhooks.delete': {
		host: 'org',
		method: 'DELETE',
		path: `${P}/webhooks/{webhookId}`,
	},
	'organization.webhooks.test': {
		host: 'org',
		method: 'POST',
		path: `${P}/webhooks/{webhookId}/test`,
	},
} as const satisfies Record<HeyPocketOperationId, Route>;

function queryValue(value: unknown): unknown {
	return Array.isArray(value) ? value.join(',') : value;
}

/** The request for one validated input. */
export function buildPocketRequest(
	id: HeyPocketOperationId,
	input: Record<string, unknown>,
): ApiRequestOptions {
	const route: Route = POCKET_ROUTES[id];
	const path: Record<string, string> = {};
	for (const [, name] of route.path.matchAll(/\{(\w+)\}/g)) {
		path[name as string] = String(input[name as string]);
	}
	const query: Record<string, unknown> = {};
	for (const name of route.query ?? []) {
		if (input[name] !== undefined) query[name] = queryValue(input[name]);
	}
	let body: Record<string, unknown> | undefined;
	if (route.bodyField) {
		body = input[route.bodyField] as Record<string, unknown>;
	} else if (route.body) {
		body = {};
		for (const name of route.body) {
			if (input[name] !== undefined) body[name] = input[name];
		}
	}
	return {
		method: route.method,
		url: route.path,
		path,
		query,
		...(body !== undefined ? { body, mediaType: 'application/json' } : {}),
	};
}

function operation<Id extends HeyPocketOperationId>(
	id: Id,
): CorsairEndpoint<
	HeyPocketContext,
	HeyPocketEndpointInputs[Id],
	HeyPocketEndpointOutputs[Id]
> {
	return async (ctx, input) => {
		const parsed = HeyPocketEndpointInputSchemas[id].safeParse(input ?? {});
		if (!parsed.success) {
			// Paths and messages only, never the values sent.
			const issues = parsed.error.issues
				.slice(0, 5)
				.map((i) => `${i.path.join('.') || '(input)'}: ${i.message}`)
				.join('; ');
			throw new Error(`Invalid input for heypocket ${id}: ${issues}`);
		}
		const result = await requestPocket(
			ctx.key,
			POCKET_ROUTES[id].host,
			buildPocketRequest(id, parsed.data as Record<string, unknown>),
			// The output type is restored below from the id.
			HeyPocketEndpointOutputSchemas[id] as z.ZodType<unknown>,
		);
		// The operation name only: inputs hold transcripts, emails and profiles.
		await logEventFromContext(
			ctx,
			'heypocket.operation',
			{ operationId: id },
			'completed',
		);
		return result as HeyPocketEndpointOutputs[Id];
	};
}

export const heyPocketEndpointsNested = {
	recordings: {
		list: operation('recordings.list'),
		get: operation('recordings.get'),
		search: operation('recordings.search'),
		createUploadUrl: operation('recordings.createUploadUrl'),
		getAudioUrl: operation('recordings.getAudioUrl'),
	},
	tags: { list: operation('tags.list') },
	folders: { list: operation('folders.list') },
	users: {
		list: operation('users.list'),
		getSettings: operation('users.getSettings'),
		updateSettings: operation('users.updateSettings'),
	},
	organization: {
		getAnalytics: operation('organization.getAnalytics'),
		apiKeys: {
			list: operation('organization.apiKeys.list'),
			get: operation('organization.apiKeys.get'),
			create: operation('organization.apiKeys.create'),
			delete: operation('organization.apiKeys.delete'),
		},
		invites: {
			send: operation('organization.invites.send'),
			accept: operation('organization.invites.accept'),
			revoke: operation('organization.invites.revoke'),
			resend: operation('organization.invites.resend'),
		},
		members: { update: operation('organization.members.update') },
		recordings: {
			list: operation('organization.recordings.list'),
			get: operation('organization.recordings.get'),
			update: operation('organization.recordings.update'),
			delete: operation('organization.recordings.delete'),
		},
		templates: {
			list: operation('organization.templates.list'),
			get: operation('organization.templates.get'),
			create: operation('organization.templates.create'),
			update: operation('organization.templates.update'),
			delete: operation('organization.templates.delete'),
		},
		webhooks: {
			list: operation('organization.webhooks.list'),
			get: operation('organization.webhooks.get'),
			create: operation('organization.webhooks.create'),
			update: operation('organization.webhooks.update'),
			delete: operation('organization.webhooks.delete'),
			test: operation('organization.webhooks.test'),
		},
	},
} as const;

export const heyPocketEndpointSchemas = Object.fromEntries(
	(Object.keys(HeyPocketEndpointInputSchemas) as HeyPocketOperationId[]).map(
		(id) => [
			id,
			{
				input: HeyPocketEndpointInputSchemas[id],
				output: HeyPocketEndpointOutputSchemas[id],
			},
		],
	),
) as {
	[Id in HeyPocketOperationId]: {
		input: (typeof HeyPocketEndpointInputSchemas)[Id];
		output: (typeof HeyPocketEndpointOutputSchemas)[Id];
	};
};

const ORG_KEY =
	'Needs an organization API key (Pocket Enterprise); a personal key is refused.';
const USERS =
	'Needs an organization API key with the users scope; a personal key is refused.';

export const heyPocketEndpointMeta = {
	'recordings.list': {
		riskLevel: 'read',
		description:
			'List your recordings, newest first, by UTC date range or tags (page and limit, up to 100). Transcripts and summaries come with recordings.get.',
	},
	'recordings.get': {
		riskLevel: 'read',
		description:
			'Get one recording with its transcript segments (speaker, text, start, end) and summarizations (summary, action items, mind maps), keyed by summarization ID.',
	},
	'recordings.search': {
		riskLevel: 'read',
		description:
			'Semantic search across your transcripts, summaries and action items; returns the relevant passages (relevantMemories).',
	},
	'recordings.createUploadUrl': {
		riskLevel: 'write',
		description:
			'Create a recording and a pre-signed URL to PUT its audio file to (valid for expires_in seconds). Pocket transcribes and summarizes it after the upload. Needs a personal key with recordings:write; organization keys are refused.',
	},
	'recordings.getAudioUrl': {
		riskLevel: 'read',
		description:
			"Get a pre-signed download URL for a recording's audio (60 s to 24 h). The URL carries its own access: keep it out of logs.",
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List your tags with their usage counts.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'List your folders and spaces as a tree, with recording counts per folder.',
	},
	'users.list': {
		riskLevel: 'read',
		description: `List active members of the organization the key belongs to, sorted by email; q matches email or name. ${USERS}`,
	},
	'users.getSettings': {
		riskLevel: 'read',
		description: `Get a member's settings and notifications, and on request their profile, learned preferences and tags. ${USERS}`,
	},
	'users.updateSettings': {
		riskLevel: 'destructive',
		description: `Change a member's settings, notifications, profile or learned preferences; a preference with delete: true is removed for good. ${USERS}`,
	},
	'organization.getAnalytics': {
		riskLevel: 'read',
		description: `Recording counts, durations and summarizations per member for a date range (default the last 30 days). ${ORG_KEY}`,
	},
	'organization.apiKeys.list': {
		riskLevel: 'read',
		description: `List the organization's API keys (names, scopes, dates; never the key). ${ORG_KEY}`,
	},
	'organization.apiKeys.get': {
		riskLevel: 'read',
		description: `Get one organization API key's name, scopes and dates. ${ORG_KEY}`,
	},
	'organization.apiKeys.create': {
		riskLevel: 'destructive',
		description: `Create an organization API key; the key is returned only in this reply. Without scopes it gets every scope. ${ORG_KEY}`,
	},
	'organization.apiKeys.delete': {
		riskLevel: 'destructive',
		description: `Revoke an organization API key at once. Cannot be undone. ${ORG_KEY}`,
	},
	'organization.invites.send': {
		riskLevel: 'destructive',
		description: `Email an invitation to join the organization. ${ORG_KEY}`,
	},
	'organization.invites.accept': {
		riskLevel: 'write',
		description:
			'Accept an invitation with the token from its email; the caller joins with the invited role.',
	},
	'organization.invites.revoke': {
		riskLevel: 'destructive',
		description: `Revoke a pending invitation; its link stops working. ${ORG_KEY}`,
	},
	'organization.invites.resend': {
		riskLevel: 'destructive',
		description: `Email a pending invitation again. ${ORG_KEY}`,
	},
	'organization.members.update': {
		riskLevel: 'destructive',
		description: `Change a member's role (owner, admin, member, viewer) or status (active, pending, removed). Removing a member revokes their access. ${ORG_KEY}`,
	},
	'organization.recordings.list': {
		riskLevel: 'read',
		description: `List the organization's recordings by date, tags or recorder (page or cursor). ${ORG_KEY}`,
	},
	'organization.recordings.get': {
		riskLevel: 'read',
		description: `Get one organization recording; include adds transcript, summary or action items. ${ORG_KEY}`,
	},
	'organization.recordings.update': {
		riskLevel: 'write',
		description: `Change a recording's title, description or tags (tags are replaced). ${ORG_KEY}`,
	},
	'organization.recordings.delete': {
		riskLevel: 'destructive',
		description: `Delete a recording: a soft delete, or with permanent: true the recording and all its data for good. ${ORG_KEY}`,
	},
	'organization.templates.list': {
		riskLevel: 'read',
		description: `List the organization's shared summary templates. ${ORG_KEY}`,
	},
	'organization.templates.get': {
		riskLevel: 'read',
		description: `Get one shared summary template with its sections. ${ORG_KEY}`,
	},
	'organization.templates.create': {
		riskLevel: 'write',
		description: `Create a shared summary template (name and ordered sections, each a title and a prompt); it shows up for every member. ${ORG_KEY}`,
	},
	'organization.templates.update': {
		riskLevel: 'write',
		description: `Change a shared template; sections, when given, replace all sections. ${ORG_KEY}`,
	},
	'organization.templates.delete': {
		riskLevel: 'destructive',
		description: `Delete a shared template; summaries made with it stay. Cannot be undone. ${ORG_KEY}`,
	},
	'organization.webhooks.list': {
		riskLevel: 'read',
		description: `List the organization's webhook integrations. ${ORG_KEY}`,
	},
	'organization.webhooks.get': {
		riskLevel: 'read',
		description: `Get one organization webhook integration. ${ORG_KEY}`,
	},
	'organization.webhooks.create': {
		riskLevel: 'write',
		description: `Add an organization webhook: Pocket posts recording events of every member to the URL. ${ORG_KEY}`,
	},
	'organization.webhooks.update': {
		riskLevel: 'write',
		description: `Change an organization webhook integration. ${ORG_KEY}`,
	},
	'organization.webhooks.delete': {
		riskLevel: 'destructive',
		description: `Remove an organization webhook integration. Cannot be undone. ${ORG_KEY}`,
	},
	'organization.webhooks.test': {
		riskLevel: 'write',
		description: `Send a sample event to an organization webhook's URL. ${ORG_KEY}`,
	},
} as const satisfies Record<
	HeyPocketOperationId,
	{ riskLevel: 'read' | 'write' | 'destructive'; description: string }
>;

export type {
	HeyPocketEndpointInputs,
	HeyPocketEndpointOutputs,
	HeyPocketOperationId,
} from './types';
export {
	HeyPocketEndpointInputSchemas,
	HeyPocketEndpointOutputSchemas,
} from './types';
