// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Data = {
	id?: string | null;
	kind?: 'http' | 'sink' | (string & {}) | null;
	url?: string | null;
	description?: string | null;
	status?: 'active' | 'disabled' | 'disabled_by_user' | (string & {}) | null;
	consecutiveFailures?: number | null;
	failingSince?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type WebhookEndpointsInputs = {
	'webhookEndpoints.create': {
		kind: 'http' | 'sink';
		url?: string;
		description?: string;
	};
	'webhookEndpoints.delete': {
		id: string | number;
	};
	'webhookEndpoints.get': {
		id: string | number;
	};
	'webhookEndpoints.list': Record<string, never>;
	'webhookEndpoints.listDeliveries': {
		id: string | number;
		status?: 'pending' | 'success' | 'failed';
		limit?: number;
		cursor?: string;
		after?: string;
	};
	'webhookEndpoints.rotateSecret': {
		id: string | number;
	};
	'webhookEndpoints.sendTest': {
		id: string | number;
		sampleType?: string;
	};
	'webhookEndpoints.update': {
		id: string | number;
		description?: string;
		status?: 'active' | 'disabled_by_user';
	};
};
export type WebhookEndpointsOutputs = {
	'webhookEndpoints.create': SocialfetchResult<{
		id?: string | null;
		kind?: 'http' | 'sink' | (string & {}) | null;
		url?: string | null;
		description?: string | null;
		secret?: string | null;
	}>;
	'webhookEndpoints.delete': SocialfetchResult<{
		deleted?: true | null;
	}>;
	'webhookEndpoints.get': SocialfetchResult<{
		id?: string | null;
		kind?: 'http' | 'sink' | (string & {}) | null;
		url?: string | null;
		description?: string | null;
		status?: 'active' | 'disabled' | 'disabled_by_user' | (string & {}) | null;
		consecutiveFailures?: number | null;
		failingSince?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	}>;
	'webhookEndpoints.list': SocialfetchResult<{
		endpoints?: Array<Data> | null;
	}>;
	'webhookEndpoints.listDeliveries': SocialfetchResult<{
		deliveries?: Array<{
			id?: string | null;
			eventId?: string | null;
			endpointId?: string | null;
			attempt?: number | null;
			status?: 'pending' | 'success' | 'failed' | (string & {}) | null;
			requestHeaders?: Record<string, string> | null;
			payloadText?: string | null;
			responseStatus?: number | null;
			responseBodySnippet?: string | null;
			durationMs?: number | null;
			manual?: boolean | null;
			createdAt?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'webhookEndpoints.rotateSecret': SocialfetchResult<{
		secret?: string | null;
		previousSecretExpiresAt?: string | null;
	}>;
	'webhookEndpoints.sendTest': SocialfetchResult<{
		status?: 'success' | 'failed' | (string & {}) | null;
		responseStatus?: number | null;
		responseBodySnippet?: string | null;
		durationMs?: number | null;
	}>;
	'webhookEndpoints.update': SocialfetchResult<{
		id?: string | null;
		kind?: 'http' | 'sink' | (string & {}) | null;
		url?: string | null;
		description?: string | null;
		status?: 'active' | 'disabled' | 'disabled_by_user' | (string & {}) | null;
		consecutiveFailures?: number | null;
		failingSince?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	}>;
};
