// Generated from Agiloft's OpenAPI spec (https://agiloft-public.atlassian.net/wiki/spaces/HELP/pages/43715778,
// fetched 2026-12-11); agiloft-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type AgiloftJsonValue =
	| null
	| boolean
	| number
	| string
	| AgiloftJsonValue[]
	| { [key: string]: AgiloftJsonValue | undefined };

export const AGILOFT_OPERATION_IDS = [
	'actions.run',
	'attachments.list',
	'jobs.get',
	'locks.acquire',
	'locks.get',
	'locks.release',
	'records.create',
	'records.delete',
	'records.get',
	'records.search',
	'records.update',
	'records.upsert',
	'tables.getChoiceId',
	'tables.list',
	'tables.listSavedSearches',
	'webhookSubscriptions.list',
] as const;

export type AgiloftOperationId = (typeof AGILOFT_OPERATION_IDS)[number];

export type AgiloftOperationInputs = {
	'actions.run': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		id: number | string;
		name: string;
	};
	'attachments.list': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		id: number | string;
		field: string;
	};
	'jobs.get': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		callbackId: string;
	};
	'locks.acquire': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		id: number | string;
	};
	'locks.get': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		id: number | string;
	};
	'locks.release': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		id: number | string;
	};
	'records.create': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		/** Map logical field names to values. Repeated values are sent in the order supplied. */
		fields: Record<
			string,
			string | number | boolean | Array<string | number | boolean>
		>;
	};
	'records.delete': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		ids: Array<number | string>;
		deleteRule:
			| 'ERROR_IF_DEPENDANTS'
			| 'APPLY_DELETE_WHERE_POSSIBLE'
			| 'DELETE_WHERE_POSSIBLE_OTHERWISE_UNLINK'
			| 'APPLY_UNLINK'
			| 'UNLINK_WHERE_POSSIBLE_OTHERWISE_DELETE'
			| 'REPLACE_WITH_ANOTHER';
		replacementIds?: Array<number | string>;
	};
	'records.get': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		id: number | string;
	};
	'records.search': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		query?: string;
		savedSearch?: string;
		fields?: Array<string>;
		page?: number;
		limit?: number;
	};
	'records.update': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		id: number | string;
		/** Map logical field names to values. Repeated values are sent in the order supplied. */
		fields: Record<
			string,
			string | number | boolean | Array<string | number | boolean>
		>;
	};
	'records.upsert': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		query: string;
		/** Map logical field names to values. Repeated values are sent in the order supplied. */
		fields: Record<
			string,
			string | number | boolean | Array<string | number | boolean>
		>;
	};
	'tables.getChoiceId': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
		field: string;
		value: string;
	};
	'tables.list': {
		table?: string;
		includeLinkedInfo?: boolean;
		skipColumnsInfo?: boolean;
	};
	'tables.listSavedSearches': {
		/** Case-sensitive logical table name from tables.list. */
		table: string;
	};
	'webhookSubscriptions.list': {
		status?: 'Active' | 'Inactive' | 'All';
		eventType?: 'Create' | 'Update' | 'Delete';
		table?: string;
		field?: string;
	};
};

export type AgiloftOperationOutputs = {
	'actions.run':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: AgiloftJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'attachments.list':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: Array<{
					fileName?: string | null;
					size?: number | null;
					filePosition?: number | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobs.get':
		| {
				ok?: boolean | null;
				status?: number | null;
				state?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locks.acquire':
		| {
				id?: (number | string) | null;
				table_id?: (number | string) | null;
				locked_by?: string | null;
				lock_status?: string | null;
				lock_expires_in_minutes?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locks.get':
		| {
				id?: (number | string) | null;
				table_id?: (number | string) | null;
				locked_by?: string | null;
				lock_status?: string | null;
				lock_expires_in_minutes?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locks.release':
		| {
				id?: (number | string) | null;
				table_id?: (number | string) | null;
				locked_by?: string | null;
				lock_status?: string | null;
				lock_expires_in_minutes?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'records.create':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: AgiloftJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'records.delete':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: AgiloftJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'records.get':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: AgiloftJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'records.search':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: AgiloftJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'records.update':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: AgiloftJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'records.upsert':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: AgiloftJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tables.getChoiceId':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: AgiloftJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tables.list':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: AgiloftJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tables.listSavedSearches':
		| {
				success?: boolean | null;
				message?: string | null;
				result?: Array<{
					label?: string | null;
					name?: string | null;
					id?: number | null;
					description?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'webhookSubscriptions.list':
		| Array<{
				webhook_id?: number | null;
				title?: string | null;
				description?: string | null;
				webhook_status?: string | null;
				table_name?: string | null;
				event_type?: string | null;
				entry_fields?: Array<string> | null;
		  }>
		| { ok: true; status: number; body?: unknown };
};
