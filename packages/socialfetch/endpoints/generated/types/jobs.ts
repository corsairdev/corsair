// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Job = {
	id?: string | null;
	endpoint?: string | null;
	status?:
		| 'queued'
		| 'running'
		| 'completed'
		| 'expired'
		| (string & {})
		| null;
	itemCount?: number | null;
	progress?: {
		done?: number | null;
		succeeded?: number | null;
		failed?: number | null;
		pending?: number | null;
	} | null;
	credits?: {
		quoted?: number | null;
		charged?: number | null;
		refunded?: number | null;
	} | null;
	webhookEndpointId?: string | null;
	createdAt?: string | null;
	startedAt?: string | null;
	completedAt?: string | null;
	expiresAt?: string | null;
};
export type JobsInputs = {
	'jobs.create': {
		idempotencyKey?: string;
		endpoint: string;
		items: Array<Record<string, unknown>>;
		dryRun?: boolean;
		maxCredits?: number;
		webhookEndpointId?: string | number;
	};
	'jobs.get': {
		id: string | number;
		cursor?: string;
		limit?: number;
	};
};
export type JobsOutputs = {
	'jobs.create': SocialfetchResult<{
		dryRun?: boolean | null;
		quote?: {
			endpoint?: string | null;
			itemCount?: number | null;
			credits?: number | null;
			creditsPerItem?: {
				min?: number | null;
				max?: number | null;
			} | null;
		} | null;
		job?: Job | null;
	}>;
	'jobs.get': SocialfetchResult<{
		job?: Job | null;
		items?: Array<{
			index?: number | null;
			params?: Record<string, string> | null;
			status?: 'pending' | 'ok' | 'failed' | (string & {}) | null;
			creditsCharged?: number | null;
			ms?: number | null;
			error?: {
				code?: string | null;
				message?: string | null;
			} | null;
			data?: unknown;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
};
