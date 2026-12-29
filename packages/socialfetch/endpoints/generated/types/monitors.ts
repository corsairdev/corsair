// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Data = {
	id?: string | null;
	name?: string | null;
	operationId?: string | null;
	params?: Record<string, unknown> | null;
	status?: 'active' | 'paused' | 'exhausted' | 'broken' | (string & {}) | null;
	statusReason?: string | null;
	schedule?:
		| {
				type?: 'interval' | (string & {}) | null;
				minutes?: number | null;
		  }
		| {
				type?: 'cron' | (string & {}) | null;
				expression?: string | null;
				timezone?: string | null;
		  }
		| null;
	nextRunAt?: string | null;
	webhookEndpointId?: string | null;
	spendCapCredits?: number | null;
	spendThisMonth?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type MonitorsInputs = {
	'monitors.create': {
		dryRun?: boolean;
		name?: string;
		operationId: string | number;
		params: Record<string, unknown>;
		schedule:
			| {
					type: 'interval';
					minutes: number;
			  }
			| {
					type: 'cron';
					expression: string;
					timezone: string;
			  };
		webhookEndpointId?: string | number;
		webhook?: {
			url: string;
		};
		spendCapCredits?: number;
	};
	'monitors.delete': {
		id: string | number;
	};
	'monitors.get': {
		id: string | number;
	};
	'monitors.list': {
		status?: 'active' | 'paused' | 'exhausted' | 'broken';
	};
	'monitors.listChecks': {
		id: string | number;
	};
	'monitors.listEvents': {
		id: string | number;
		cursor?: string;
		limit?: number;
	};
	'monitors.listSources': Record<string, never>;
	'monitors.trigger': {
		id: string | number;
	};
	'monitors.update': {
		id: string | number;
		name?: string;
		schedule?:
			| {
					type: 'interval';
					minutes: number;
			  }
			| {
					type: 'cron';
					expression: string;
					timezone: string;
			  };
		webhookEndpointId?: (string | null) | number;
		spendCapCredits?: number | null;
		status?: 'active' | 'paused';
	};
};
export type MonitorsOutputs = {
	'monitors.create': SocialfetchResult<{
		id?: string | null;
		name?: string | null;
		operationId?: string | null;
		params?: Record<string, unknown> | null;
		schedule?:
			| {
					type?: 'interval' | (string & {}) | null;
					minutes?: number | null;
			  }
			| {
					type?: 'cron' | (string & {}) | null;
					expression?: string | null;
					timezone?: string | null;
			  }
			| null;
		nextRunAt?: string | null;
		costPreview?: {
			perCheckCredits?: number | null;
			perDayCredits?: number | null;
			perMonthCredits?: number | null;
		} | null;
		baseline?: {
			outcome?: string | null;
			previewItems?: Array<unknown> | null;
		} | null;
		webhookEndpoint?: {
			id?: string | null;
			secret?: string | null;
		} | null;
	}>;
	'monitors.delete': SocialfetchResult<{
		deleted?: true | null;
	}>;
	'monitors.get': SocialfetchResult<{
		id?: string | null;
		name?: string | null;
		operationId?: string | null;
		params?: Record<string, unknown> | null;
		status?:
			| 'active'
			| 'paused'
			| 'exhausted'
			| 'broken'
			| (string & {})
			| null;
		statusReason?: string | null;
		schedule?:
			| {
					type?: 'interval' | (string & {}) | null;
					minutes?: number | null;
			  }
			| {
					type?: 'cron' | (string & {}) | null;
					expression?: string | null;
					timezone?: string | null;
			  }
			| null;
		nextRunAt?: string | null;
		webhookEndpointId?: string | null;
		spendCapCredits?: number | null;
		spendThisMonth?: number | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	}>;
	'monitors.list': SocialfetchResult<{
		monitors?: Array<Data> | null;
	}>;
	'monitors.listChecks': SocialfetchResult<{
		checks?: Array<unknown> | null;
	}>;
	'monitors.listEvents': SocialfetchResult<{
		events?: Array<{
			id?: string | null;
			type?: string | null;
			payload?: Record<string, unknown> | null;
			creditsCharged?: number | null;
			createdAt?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'monitors.listSources': SocialfetchResult<{
		sources?: Array<{
			operationId?: string | null;
			displayName?: string | null;
			mode?: 'feed' | 'search' | (string & {}) | null;
			defaultIntervalMinutes?: number | null;
			minIntervalMinutes?: number | null;
			docsTitle?: string | null;
			inputHint?: string | null;
			sampleEvent?: {
				id?: string | null;
				apiVersion?: string | null;
				type?: string | null;
				createdAt?: string | null;
				monitor?: {
					id?: string | null;
					name?: string | null;
				} | null;
				source?: {
					operationId?: string | null;
					params?: Record<string, unknown> | null;
				} | null;
				data?: Record<string, unknown> | null;
				billing?: {
					creditsCharged?: number | null;
				} | null;
			} | null;
		}> | null;
	}>;
	'monitors.trigger': SocialfetchResult<{
		triggered?: true | null;
	}>;
	'monitors.update': SocialfetchResult<{
		id?: string | null;
		name?: string | null;
		operationId?: string | null;
		params?: Record<string, unknown> | null;
		status?:
			| 'active'
			| 'paused'
			| 'exhausted'
			| 'broken'
			| (string & {})
			| null;
		statusReason?: string | null;
		schedule?:
			| {
					type?: 'interval' | (string & {}) | null;
					minutes?: number | null;
			  }
			| {
					type?: 'cron' | (string & {}) | null;
					expression?: string | null;
					timezone?: string | null;
			  }
			| null;
		nextRunAt?: string | null;
		webhookEndpointId?: string | null;
		spendCapCredits?: number | null;
		spendThisMonth?: number | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	}>;
};
