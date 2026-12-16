// Generated from Datascope's OpenAPI spec (https://api-docs.mydatascope.com/external-api.yaml,
// fetched 2026-12-12); datascope-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type DatascopeJsonValue =
	| null
	| boolean
	| number
	| string
	| DatascopeJsonValue[]
	| { [key: string]: DatascopeJsonValue | undefined };

export const DATASCOPE_OPERATION_IDS = [
	'answers.changeStatus',
	'answers.list',
	'answers.listFlat',
	'answers.listStatuses',
	'answers.listWithMetadata',
	'answers.updateQuestion',
	'assets.create',
	'assets.get',
	'assets.list',
	'assets.update',
	'forms.getResponseSchema',
	'forms.list',
	'listItems.create',
	'listItems.get',
	'listItems.list',
	'listItems.update',
	'lists.create',
	'lists.replaceItems',
	'lists.update',
	'locations.create',
	'locations.list',
	'locations.update',
	'measurements.create',
	'measurements.list',
	'signatures.list',
	'tasks.assign',
	'tasks.get',
	'tasks.list',
	'tickets.create',
	'tickets.get',
	'tickets.list',
	'tickets.listTypes',
	'users.list',
] as const;

export type DatascopeOperationId = (typeof DATASCOPE_OPERATION_IDS)[number];

export type DatascopeAsset = {
	id?: number | null;
	code?: string | null;
	name?: string | null;
	status?: string | null;
	blocked?: boolean | null;
	asset_type?: {
		id?: number | null;
		name?: string | null;
	} | null;
	location?: {
		id?: number | null;
		name?: string | null;
		code?: string | null;
	} | null;
	category?: string | null;
	model?: string | null;
	manufacturer?: string | null;
	purchase_date?: string | null;
	description?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	custom_fields?: Array<{
		asset_type_field_id?: number | null;
		name?: string | null;
		field_type?: string | null;
		value?: string | null;
	}> | null;
};

export type DatascopeAssetDetail = {
	id?: number | null;
	code?: string | null;
	name?: string | null;
	status?: string | null;
	blocked?: boolean | null;
	asset_type?: {
		id?: number | null;
		name?: string | null;
	} | null;
	location?: {
		id?: number | null;
		name?: string | null;
		code?: string | null;
	} | null;
	category?: string | null;
	model?: string | null;
	manufacturer?: string | null;
	purchase_date?: string | null;
	description?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	custom_fields?: Array<{
		asset_type_field_id?: number | null;
		name?: string | null;
		field_type?: string | null;
		value?: string | null;
	}> | null;
	meters?: Array<{
		meter_id?: number | null;
		name?: string | null;
		unit?: string | null;
		last_measurement?: {
			value?: string | null;
			measured_at?: string | null;
			unit?: string | null;
		} | null;
	}> | null;
};

export type DatascopeOperationInputs = {
	'answers.changeStatus': {
		form_name: string;
		form_code: string;
		form_state_id: number;
	};
	'answers.list': {
		form_id?: number | string;
		user_id?: number;
		location_id?: number;
		start?: string;
		end?: string;
		limit?: number;
		offset?: number;
		page?: number;
		since?: string;
		version?: 'v1' | 'v2' | 'v3' | 'v4' | 'v5';
		custom_fields?: string;
		days_limit?: number;
		date_modified?: boolean;
		order_date?: boolean;
		sort_order?: 'asc' | 'desc';
	};
	'answers.listFlat': {
		form_id?: number | string;
		user_id?: number;
		location_id?: number;
		start?: string;
		end?: string;
		date_modified?: boolean;
		limit?: number;
		offset?: number;
	};
	'answers.listStatuses': Record<string, never>;
	'answers.listWithMetadata': {
		form_id?: number | string;
		user_id?: number;
		location_id?: number;
		start?: string;
		end?: string;
	};
	'answers.updateQuestion': {
		form_name: number | string;
		form_code: string;
		question_name: string;
		question_value: string;
		subform_index?: number;
	};
	'assets.create': {
		name: string;
		code?: string;
		asset_type_id: number;
		custom_fields: Array<{
			asset_type_field_id: number;
			value: string;
		}>;
		location_id?: number;
		category?: string;
		purchase_date?: string;
		description?: string;
	};
	'assets.get': {
		id: number | string;
	};
	'assets.list': {
		asset_type_id?: number | string;
		code?: string;
		cursor?: string;
		include_decommissioned?: boolean | string;
		limit?: number | string;
		location_id?: number;
		modified_since?: string;
		q?: string;
		status?: string;
	};
	'assets.update': {
		id: number | string;
		name?: string;
		category?: string;
		description?: string;
		custom_fields?: Array<{
			asset_type_field_id: number;
			value: string;
		}>;
		location_id?: DatascopeJsonValue | null;
		code?: string;
		status?: string;
		asset_type_id?: number;
	};
	'forms.getResponseSchema': {
		formId: number | string;
	};
	'forms.list': Record<string, never>;
	'listItems.create': {
		metadata_type: string;
		list_object: {
			name: string;
			description?: string;
			code?: string;
			attribute1?: string;
			attribute2?: string;
		};
	};
	'listItems.get': {
		metadata_type: string;
		metadata_id: number | string;
	};
	'listItems.list': {
		metadata_type: string;
	};
	'listItems.update': {
		id: number | string;
		list_object: {
			name?: string;
			description?: string;
			code?: string;
			attribute1?: string;
			attribute2?: string;
		};
	};
	'lists.create': {
		list: {
			name: string;
			description?: string;
			code: string;
			list_type: 'standard' | 'percent' | 'price';
		};
	};
	'lists.replaceItems': {
		metadata_type: string;
		name: string;
		list_objects: Array<{
			name: string;
			description?: string;
			code: string;
			attribute1?: string;
			attribute2?: string;
		}>;
	};
	'lists.update': {
		id: number | string;
		list: {
			name?: string;
			description?: string;
			code?: string;
			list_type?: 'standard' | 'percent' | 'price';
		};
	};
	'locations.create': {
		location: {
			name: string;
			description?: string;
			code?: string;
			address?: string;
			city?: string;
			country?: string;
			phone?: string;
			company_code?: string;
			company_name?: string;
			email?: string;
			latitude?: number | string;
			longitude?: number | string;
		};
	};
	'locations.list': Record<string, never>;
	'locations.update': {
		id: number | string;
		location: {
			name?: string;
			description?: string;
			code?: string;
			address?: string;
			city?: string;
			country?: string;
			phone?: string;
			company_code?: string;
			company_name?: string;
			email?: string;
			latitude?: number | string;
			longitude?: number | string;
		};
	};
	'measurements.create': {
		asset_id: number;
		meter_id: number;
		value: number;
		measured_at?: string;
	};
	'measurements.list': {
		asset_id: number | string;
		cursor?: number;
		limit?: string | number;
		meter_id?: number | string;
	};
	'signatures.list': {
		start?: string;
		end?: string;
		limit?: number;
		since?: string;
	};
	'tasks.assign': {
		form_id: number | string;
		user_id: number | string;
		date?: string;
		gap?: number;
		mandatory?: 'for_nobody' | 'for_one' | 'for_everyone';
		late_response_allowed?: boolean;
		l_code?: string;
		location_name?: string;
		location_address?: string;
		l_phone?: string;
		l_email?: string;
		c_name?: string;
		c_code?: string;
		latitude?: string;
		longitude?: string;
		task_instruction?: string;
		code?: string;
	};
	'tasks.get': {
		id: number;
	};
	'tasks.list': {
		start?: string;
		end?: string;
		status?: 'completed' | 'incomplete' | 'assigned' | 'accepted' | 'rejected';
		location_id?: number;
		user_email?: string;
		limit?: number;
		offset?: number;
	};
	'tickets.create': {
		author_email?: string;
		name: string;
		description: string;
		expiration_date: string;
		location_name?: string;
		creation_date?: string;
		location_id?: number | string;
		type?: number | string;
		status?: 'open' | 'in_progress' | 'paused' | 'closed';
		priority?: 'low' | 'medium' | 'high' | 'critical';
		assignees: string | Array<number | string>;
		invitees?: string | Array<number | string>;
	};
	'tickets.get': {
		id: string;
	};
	'tickets.list': {
		start?: string;
		end?: string;
		status?: 'open' | 'in_progress' | 'paused' | 'closed';
		task_form_id?: number;
		asset_id?: number | string;
		limit?: number;
		offset?: number;
	};
	'tickets.listTypes': {
		search?: string;
	};
	'users.list': Record<string, never>;
};

export type DatascopeOperationOutputs = {
	'answers.changeStatus': {
		status?: string | null;
		form_answer?: Record<string, DatascopeJsonValue> | null;
	};
	'answers.list': Array<{
		[question: string]: DatascopeJsonValue | undefined;
		form_name?: string | null;
		form_code?: string | null;
		code?: string | null;
		form_state?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		form_id?: number | null;
		form_answer_id?: number | null;
		answers?: Array<Record<string, DatascopeJsonValue>> | null;
		latitude?: number | null;
		longitude?: number | null;
	}>;
	'answers.listFlat': Array<{
		[question: string]: DatascopeJsonValue | undefined;
		form_name?: string | null;
		form_code?: string | null;
		code?: string | null;
		form_state?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		form_id?: number | null;
		form_answer_id?: number | null;
		answers?: Array<Record<string, DatascopeJsonValue>> | null;
		latitude?: number | null;
		longitude?: number | null;
	}>;
	'answers.listStatuses': Array<{
		type?: string | null;
		key?: (number | string) | null;
		identifier?: string | null;
	}>;
	'answers.listWithMetadata': Array<{
		[question: string]: DatascopeJsonValue | undefined;
		form_name?: string | null;
		form_code?: string | null;
		code?: string | null;
		form_state?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		form_id?: number | null;
		form_answer_id?: number | null;
		answers?: Array<Record<string, DatascopeJsonValue>> | null;
		latitude?: number | null;
		longitude?: number | null;
	}>;
	'answers.updateQuestion':
		| {
				status?: string | null;
				form_answer?: Record<string, DatascopeJsonValue> | null;
		  }
		| Array<{
				status?: string | null;
				form_answer?: Record<string, DatascopeJsonValue> | null;
		  }>;
	'assets.create': {
		asset?: DatascopeAssetDetail | null;
	};
	'assets.get': {
		asset?: DatascopeAssetDetail | null;
	};
	'assets.list': {
		assets?: Array<DatascopeAsset> | null;
		next_cursor?: string | null;
		limit?: number | null;
	};
	'assets.update': {
		asset?: DatascopeAssetDetail | null;
	};
	'forms.getResponseSchema': Record<string, DatascopeJsonValue>;
	'forms.list': Array<{
		/** type */
		type?: string | null;
		/** key */
		key?: string | null;
		/** label */
		label?: string | null;
	}>;
	'listItems.create': {
		id?: (number | string) | null;
		name?: string | null;
		description?: string | null;
		code?: string | null;
		attribute1?: string | null;
		attribute2?: string | null;
	};
	'listItems.get': {
		id?: (number | string) | null;
		name?: string | null;
		description?: string | null;
		code?: string | null;
		attribute1?: string | null;
		attribute2?: string | null;
	};
	'listItems.list': Array<{
		id?: (number | string) | null;
		name?: string | null;
		description?: string | null;
		code?: string | null;
		attribute1?: string | null;
		attribute2?: string | null;
	}>;
	'listItems.update': {
		id?: (number | string) | null;
		name?: string | null;
		description?: string | null;
		code?: string | null;
		attribute1?: string | null;
		attribute2?: string | null;
	};
	'lists.create': {
		id?: (number | string) | null;
		name?: string | null;
		code?: string | null;
		list_type?: string | null;
		length?: number | null;
	};
	'lists.replaceItems': {
		id?: (number | string) | null;
		name?: string | null;
		code?: string | null;
		list_type?: string | null;
		length?: number | null;
	};
	'lists.update': {
		id?: (number | string) | null;
		name?: string | null;
		code?: string | null;
		list_type?: string | null;
		length?: number | null;
	};
	'locations.create': {
		id?: (number | string) | null;
		name?: string | null;
		description?: string | null;
		code?: string | null;
		address?: string | null;
		city?: string | null;
		country?: string | null;
		phone?: string | null;
		company_code?: string | null;
		company_name?: string | null;
		email?: string | null;
		latitude?: (number | string) | null;
		longitude?: (number | string) | null;
	};
	'locations.list': Array<{
		id?: (number | string) | null;
		name?: string | null;
		description?: string | null;
		code?: string | null;
		address?: string | null;
		city?: string | null;
		country?: string | null;
		phone?: string | null;
		company_code?: string | null;
		company_name?: string | null;
		email?: string | null;
		latitude?: (number | string) | null;
		longitude?: (number | string) | null;
	}>;
	'locations.update': {
		id?: (number | string) | null;
		name?: string | null;
		description?: string | null;
		code?: string | null;
		address?: string | null;
		city?: string | null;
		country?: string | null;
		phone?: string | null;
		company_code?: string | null;
		company_name?: string | null;
		email?: string | null;
		latitude?: (number | string) | null;
		longitude?: (number | string) | null;
	};
	'measurements.create': {
		measurement?: {
			id?: number | null;
			meter_id?: number | null;
			value?: string | null;
			unit?: string | null;
			measured_at?: string | null;
			created_at?: string | null;
			status?: string | null;
		} | null;
	};
	'measurements.list': {
		measurements?: Array<{
			id?: number | null;
			meter_id?: number | null;
			value?: string | null;
			unit?: string | null;
			measured_at?: string | null;
			created_at?: string | null;
			status?: string | null;
		}> | null;
		/** Id of the last reading returned. `null` when the asset has no readings yet and no cursor was sent: call again later without a cursor. */
		next_cursor?: number | null;
		limit?: number | null;
	};
	'signatures.list': {
		signature_requests?: Array<{
			form_signature_request_id?: number | null;
			form_answer_id?: number | null;
			status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			signers?: Array<Record<string, DatascopeJsonValue>> | null;
		}> | null;
		next_cursor?: string | null;
	};
	'tasks.assign':
		| {
				result?: string | null;
				task?: Record<string, DatascopeJsonValue> | null;
		  }
		| Array<{
				form_id?: (number | string) | null;
				user_id?: (number | string) | null;
		  }>;
	'tasks.get': {
		id?: number | null;
		assign_id?: string | null;
		status?: string | null;
		start_time?: string | null;
		form_name?: string | null;
	};
	'tasks.list': {
		task_assigns?: Array<{
			id?: number | null;
			assign_id?: string | null;
			status?: string | null;
			start_time?: string | null;
			form_name?: string | null;
		}> | null;
		total?: number | null;
		limit?: number | null;
		offset?: number | null;
	};
	'tickets.create':
		| {
				id?: string | null;
				finding?: Record<string, DatascopeJsonValue> | null;
		  }
		| {
				finding?: {
					id?: string | null;
					code?: number | null;
					name?: string | null;
					description?: string | null;
					status?: string | null;
					priority?: string | null;
				} | null;
		  };
	'tickets.get': {
		id?: string | null;
		code?: number | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		priority?: string | null;
	};
	'tickets.list': Array<{
		id?: string | null;
		code?: number | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		priority?: string | null;
	}>;
	'tickets.listTypes': Array<{
		/** id */
		id?: string | null;
		/** name */
		name?: string | null;
	}>;
	'users.list': Array<{
		/** type */
		type?: string | null;
		/** user_key */
		user_key?: number | null;
		/** identifier */
		identifier?: string | null;
	}>;
};
