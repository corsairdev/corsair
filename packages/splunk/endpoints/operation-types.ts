// Generated from Splunk's OpenAPI spec (https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-reference/10.6/introduction/endpoints-reference-list,
// fetched 2026-12-08); splunk-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type SplunkJsonValue =
	| null
	| boolean
	| number
	| string
	| SplunkJsonValue[]
	| { [key: string]: SplunkJsonValue | undefined };

export const SPLUNK_OPERATION_IDS = [
	'apps.create',
	'apps.delete',
	'apps.get',
	'apps.list',
	'apps.update',
	'dashboards.create',
	'dashboards.delete',
	'dashboards.get',
	'dashboards.list',
	'dashboards.update',
	'firedAlerts.delete',
	'firedAlerts.get',
	'firedAlerts.list',
	'indexVolumes.get',
	'indexVolumes.list',
	'indexes.create',
	'indexes.delete',
	'indexes.get',
	'indexes.list',
	'indexes.update',
	'jobs.control',
	'jobs.create',
	'jobs.delete',
	'jobs.get',
	'jobs.getSummary',
	'jobs.getTimeline',
	'jobs.list',
	'jobs.listEvents',
	'jobs.listResults',
	'jobs.previewResults',
	'savedSearches.create',
	'savedSearches.delete',
	'savedSearches.dispatch',
	'savedSearches.get',
	'savedSearches.list',
	'savedSearches.listHistory',
	'savedSearches.update',
	'searchCommands.get',
	'searchCommands.list',
	'server.getInfo',
] as const;

export type SplunkOperationId = (typeof SPLUNK_OPERATION_IDS)[number];

export type SplunkOperationInputs = {
	'apps.create': {
		name: string;
		label?: string;
		description?: string;
		visible?: boolean;
		configured?: boolean;
		disabled?: boolean;
	};
	'apps.delete': {
		name: string;
	};
	'apps.get': {
		name: string;
	};
	'apps.list': {
		count?: number;
		offset?: number;
		search?: string;
		sort_key?: string;
		sort_dir?: 'asc' | 'desc';
	};
	'apps.update': {
		name: string;
		label?: string;
		description?: string;
		visible?: boolean;
		configured?: boolean;
		disabled?: boolean;
	};
	'dashboards.create': {
		owner: string;
		app: string;
		name: string;
		'eai:data': string;
	};
	'dashboards.delete': {
		owner: string;
		app: string;
		name: string;
	};
	'dashboards.get': {
		owner: string;
		app: string;
		name: string;
	};
	'dashboards.list': {
		owner: string;
		app: string;
		count?: number;
		offset?: number;
	};
	'dashboards.update': {
		owner: string;
		app: string;
		name: string;
		'eai:data'?: string;
	};
	'firedAlerts.delete': {
		name: string;
	};
	'firedAlerts.get': {
		name: string;
		count?: number;
		offset?: number;
	};
	'firedAlerts.list': {
		count?: number;
		offset?: number;
		search?: string;
		sort_key?: string;
		sort_dir?: 'asc' | 'desc';
	};
	'indexVolumes.get': {
		name: string;
	};
	'indexVolumes.list': {
		count?: number;
		offset?: number;
		search?: string;
		sort_key?: string;
		sort_dir?: 'asc' | 'desc';
	};
	'indexes.create': {
		name: string;
		datatype?: 'event' | 'metric';
		homePath?: string;
		coldPath?: string;
		thawedPath?: string;
		maxTotalDataSizeMB?: number;
		frozenTimePeriodInSecs?: number;
		maxDataSize?: string;
	};
	'indexes.delete': {
		name: string;
	};
	'indexes.get': {
		name: string;
	};
	'indexes.list': {
		count?: number;
		offset?: number;
		search?: string;
		sort_key?: string;
		sort_dir?: 'asc' | 'desc';
	};
	'indexes.update': {
		name: string;
		datatype?: 'event' | 'metric';
		homePath?: string;
		coldPath?: string;
		thawedPath?: string;
		maxTotalDataSizeMB?: number;
		frozenTimePeriodInSecs?: number;
		maxDataSize?: string;
	};
	'jobs.control': {
		search_id: string;
		action:
			| 'cancel'
			| 'finalize'
			| 'pause'
			| 'unpause'
			| 'touch'
			| 'save'
			| 'setpriority'
			| 'setttl'
			| 'enablepreview'
			| 'disablepreview'
			| 'setworkloadpool';
		priority?: number;
		ttl?: number;
		workload_pool?: string;
	};
	'jobs.create': {
		search: string;
		id?: string;
		earliest_time?: string;
		latest_time?: string;
		exec_mode?: 'normal' | 'blocking';
		max_count?: number;
		status_buckets?: number;
		max_time?: number;
		timeout?: number;
		search_mode?: 'normal' | 'realtime';
	};
	'jobs.delete': {
		search_id: string;
	};
	'jobs.get': {
		search_id: string;
	};
	'jobs.getSummary': {
		search_id: string;
	};
	'jobs.getTimeline': {
		search_id: string;
	};
	'jobs.list': {
		count?: number;
		offset?: number;
		search?: string;
		sort_key?: string;
		sort_dir?: 'asc' | 'desc';
	};
	'jobs.listEvents': {
		search_id: string;
		count?: number;
		offset?: number;
	};
	'jobs.listResults': {
		search_id: string;
		count?: number;
		offset?: number;
	};
	'jobs.previewResults': {
		search_id: string;
		count?: number;
		offset?: number;
	};
	'savedSearches.create': {
		owner: string;
		app: string;
		name: string;
		search: string;
		description?: string;
		is_scheduled?: boolean;
		cron_schedule?: string;
		disabled?: boolean;
		'dispatch.earliest_time'?: string;
		'dispatch.latest_time'?: string;
		actions?: string;
		'action.email.to'?: string;
	};
	'savedSearches.delete': {
		owner: string;
		app: string;
		name: string;
	};
	'savedSearches.dispatch': {
		owner: string;
		app: string;
		name: string;
		'dispatch.earliest_time'?: string;
		'dispatch.latest_time'?: string;
		trigger_actions?: boolean;
		force_dispatch?: boolean;
		/** Arguments for the saved search template. */
		args?: { [key: string]: string };
	};
	'savedSearches.get': {
		owner: string;
		app: string;
		name: string;
	};
	'savedSearches.list': {
		owner: string;
		app: string;
		count?: number;
		offset?: number;
		search?: string;
		sort_key?: string;
		sort_dir?: 'asc' | 'desc';
	};
	'savedSearches.listHistory': {
		owner: string;
		app: string;
		name: string;
		count?: number;
		offset?: number;
	};
	'savedSearches.update': {
		owner: string;
		app: string;
		name: string;
		search?: string;
		description?: string;
		is_scheduled?: boolean;
		cron_schedule?: string;
		disabled?: boolean;
		'dispatch.earliest_time'?: string;
		'dispatch.latest_time'?: string;
		actions?: string;
		'action.email.to'?: string;
	};
	'searchCommands.get': {
		name: string;
	};
	'searchCommands.list': {
		count?: number;
		offset?: number;
		search?: string;
		sort_key?: string;
		sort_dir?: 'asc' | 'desc';
	};
	'server.getInfo': Record<string, never>;
};

export type SplunkOperationOutputs = {
	'apps.create': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'apps.delete':
		| {
				entry?: Array<{
					name?: string | null;
					id?: string | null;
					content?: Record<string, SplunkJsonValue> | null;
					links?: Record<string, SplunkJsonValue> | null;
					acl?: Record<string, SplunkJsonValue> | null;
				}> | null;
				paging?: {
					total?: number | null;
					perPage?: number | null;
					offset?: number | null;
				} | null;
				messages?: Array<{
					type?: string | null;
					text?: string | null;
				}> | null;
		  }
		| {
				/** Splunk accepted the call; it answered with no body. */ success: true;
		  };
	'apps.get': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'apps.list': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'apps.update': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'dashboards.create': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'dashboards.delete':
		| {
				entry?: Array<{
					name?: string | null;
					id?: string | null;
					content?: Record<string, SplunkJsonValue> | null;
					links?: Record<string, SplunkJsonValue> | null;
					acl?: Record<string, SplunkJsonValue> | null;
				}> | null;
				paging?: {
					total?: number | null;
					perPage?: number | null;
					offset?: number | null;
				} | null;
				messages?: Array<{
					type?: string | null;
					text?: string | null;
				}> | null;
		  }
		| {
				/** Splunk accepted the call; it answered with no body. */ success: true;
		  };
	'dashboards.get': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'dashboards.list': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'dashboards.update': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'firedAlerts.delete':
		| {
				entry?: Array<{
					name?: string | null;
					id?: string | null;
					content?: Record<string, SplunkJsonValue> | null;
					links?: Record<string, SplunkJsonValue> | null;
					acl?: Record<string, SplunkJsonValue> | null;
				}> | null;
				paging?: {
					total?: number | null;
					perPage?: number | null;
					offset?: number | null;
				} | null;
				messages?: Array<{
					type?: string | null;
					text?: string | null;
				}> | null;
		  }
		| {
				/** Splunk accepted the call; it answered with no body. */ success: true;
		  };
	'firedAlerts.get': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'firedAlerts.list': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'indexVolumes.get': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'indexVolumes.list': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'indexes.create': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'indexes.delete':
		| {
				entry?: Array<{
					name?: string | null;
					id?: string | null;
					content?: Record<string, SplunkJsonValue> | null;
					links?: Record<string, SplunkJsonValue> | null;
					acl?: Record<string, SplunkJsonValue> | null;
				}> | null;
				paging?: {
					total?: number | null;
					perPage?: number | null;
					offset?: number | null;
				} | null;
				messages?: Array<{
					type?: string | null;
					text?: string | null;
				}> | null;
		  }
		| {
				/** Splunk accepted the call; it answered with no body. */ success: true;
		  };
	'indexes.get': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'indexes.list': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'indexes.update': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'jobs.control': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'jobs.create': {
		sid?: string | null;
	};
	'jobs.delete':
		| {
				entry?: Array<{
					name?: string | null;
					id?: string | null;
					content?: Record<string, SplunkJsonValue> | null;
					links?: Record<string, SplunkJsonValue> | null;
					acl?: Record<string, SplunkJsonValue> | null;
				}> | null;
				paging?: {
					total?: number | null;
					perPage?: number | null;
					offset?: number | null;
				} | null;
				messages?: Array<{
					type?: string | null;
					text?: string | null;
				}> | null;
		  }
		| {
				/** Splunk accepted the call; it answered with no body. */ success: true;
		  };
	'jobs.get': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'jobs.getSummary': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'jobs.getTimeline': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'jobs.list': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'jobs.listEvents': {
		preview?: boolean | null;
		init_offset?: number | null;
		results?: Array<Record<string, SplunkJsonValue>> | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
		fields?: Array<Record<string, SplunkJsonValue>> | null;
	};
	'jobs.listResults': {
		preview?: boolean | null;
		init_offset?: number | null;
		results?: Array<Record<string, SplunkJsonValue>> | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
		fields?: Array<Record<string, SplunkJsonValue>> | null;
	};
	'jobs.previewResults': {
		preview?: boolean | null;
		init_offset?: number | null;
		results?: Array<Record<string, SplunkJsonValue>> | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
		fields?: Array<Record<string, SplunkJsonValue>> | null;
	};
	'savedSearches.create': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'savedSearches.delete':
		| {
				entry?: Array<{
					name?: string | null;
					id?: string | null;
					content?: Record<string, SplunkJsonValue> | null;
					links?: Record<string, SplunkJsonValue> | null;
					acl?: Record<string, SplunkJsonValue> | null;
				}> | null;
				paging?: {
					total?: number | null;
					perPage?: number | null;
					offset?: number | null;
				} | null;
				messages?: Array<{
					type?: string | null;
					text?: string | null;
				}> | null;
		  }
		| {
				/** Splunk accepted the call; it answered with no body. */ success: true;
		  };
	'savedSearches.dispatch': {
		sid?: string | null;
	};
	'savedSearches.get': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'savedSearches.list': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'savedSearches.listHistory': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'savedSearches.update': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'searchCommands.get': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'searchCommands.list': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
	'server.getInfo': {
		entry?: Array<{
			name?: string | null;
			id?: string | null;
			content?: Record<string, SplunkJsonValue> | null;
			links?: Record<string, SplunkJsonValue> | null;
			acl?: Record<string, SplunkJsonValue> | null;
		}> | null;
		paging?: {
			total?: number | null;
			perPage?: number | null;
			offset?: number | null;
		} | null;
		messages?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
	};
};
