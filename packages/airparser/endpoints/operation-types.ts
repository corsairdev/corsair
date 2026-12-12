// Generated from Airparser's OpenAPI spec (https://help.airparser.com/public-api/public-api,
// fetched 2026-12-12); airparser-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type AirparserJsonValue =
	| null
	| boolean
	| number
	| string
	| AirparserJsonValue[]
	| { [key: string]: AirparserJsonValue | undefined };

export const AIRPARSER_OPERATION_IDS = [
	'documents.get',
	'documents.getExtended',
	'documents.list',
	'documents.parse',
	'documents.upload',
	'inboxes.create',
	'inboxes.delete',
	'inboxes.get',
	'inboxes.list',
	'schemas.clone',
	'schemas.update',
] as const;

export type AirparserOperationId = (typeof AIRPARSER_OPERATION_IDS)[number];

export type AirparserDocument = {
	_id?: string | null;
	inbox_id?: string | null;
	name?: string | null;
	content_type?: string | null;
	status?: string | null;
	created_at?: string | null;
	processed_at?: string | null;
	filename?: string | null;
	credits?: number | null;
	json?: Record<string, AirparserJsonValue> | null;
};

export type AirparserExtendedDocument = {
	_id?: string | null;
	inbox_id?: string | null;
	name?: string | null;
	content_type?: string | null;
	status?: string | null;
	created_at?: string | null;
	processed_at?: string | null;
	filename?: string | null;
	credits?: number | null;
	json?: Record<string, AirparserJsonValue> | null;
	owner_id?: string | null;
	data_text?: string | null;
	format?: string | null;
	pages?: Array<Record<string, AirparserJsonValue>> | null;
	prevId?: string | null;
	nextId?: string | null;
};

export type AirparserInbox = {
	_id?: string | null;
	id?: string | null;
	name?: string | null;
	llm_engine?: string | null;
	schema?: Record<string, AirparserJsonValue> | null;
};

export type AirparserSyncDocument = {
	doc_id?: string | null;
	parsing_in_progress?: boolean | null;
	name?: string | null;
	content_type?: string | null;
	status?: string | null;
	created_at?: string | null;
	processed_at?: string | null;
	json?: Record<string, AirparserJsonValue> | null;
};

export type AirparserOperationInputs = {
	'documents.get': {
		document_id: string;
	};
	'documents.getExtended': {
		document_id: string;
		source?: 'parsed';
	};
	'documents.list': {
		inbox_id: string;
		page?: number;
		per_page?: number;
		from?: string;
		to?: string;
		q?: string;
		status?: Array<
			| 'importing'
			| 'new'
			| 'converting'
			| 'parsing'
			| 'parsed'
			| 'fail'
			| 'fail_pp'
			| 'skipped'
			| 'skipped_pp'
			| 'quota'
			| 'exception'
		>;
	};
	'documents.parse': {
		inbox_id: string;
		/** Document to parse, up to 20 MB. */
		file: FileInput;
		meta?: Record<string, AirparserJsonValue>;
	};
	'documents.upload': {
		inbox_id: string;
		/** Document to parse, up to 20 MB. */
		file: FileInput;
		meta?: Record<string, AirparserJsonValue>;
	};
	'inboxes.create': {
		name: string;
		llm_engine?: 'text' | 'vision';
	};
	'inboxes.delete': {
		inbox_id: string;
	};
	'inboxes.get': {
		inbox_id: string;
	};
	'inboxes.list': Record<string, never>;
	'schemas.clone': {
		inbox_id: string;
		destination_inbox_id: string;
	};
	'schemas.update': {
		inbox_id: string;
		fields: Array<
			| {
					type: 'scalar';
					data: {
						name: string;
						description?: string;
						type: 'string' | 'integer' | 'decimal' | 'boolean' | 'date';
						default_value?: string;
						date_format?: string;
					};
			  }
			| {
					type: 'list' | 'object';
					data: {
						name: string;
						description?: string;
						attributes: Array<{
							name: string;
							description?: string;
							type: 'string' | 'integer' | 'decimal' | 'boolean' | 'date';
							default_value?: string;
							date_format?: string;
						}>;
					};
			  }
			| {
					type: 'enum';
					data: {
						name: string;
						description?: string;
						values: Array<string>;
					};
			  }
		>;
	};
};

type DocumentedOutputs = {
	'documents.get': AirparserDocument;
	'documents.getExtended': AirparserExtendedDocument;
	'documents.list':
		| Array<AirparserDocument>
		| {
				documents?: Array<AirparserDocument> | null;
				docs?: Array<AirparserDocument> | null;
				items?: Array<AirparserDocument> | null;
				data?: Array<AirparserDocument> | null;
				total?: number | null;
				page?: number | null;
				per_page?: number | null;
		  };
	'documents.parse': AirparserSyncDocument;
	'documents.upload':
		| string
		| {
				doc_id?: string | null;
				_id?: string | null;
				id?: string | null;
		  };
	'inboxes.create': string | AirparserInbox;
	'inboxes.delete': {
		/** Airparser accepted the call; it answered with no body. */
		success: true;
	};
	'inboxes.get': AirparserInbox;
	'inboxes.list':
		| Array<AirparserInbox>
		| {
				inboxes?: Array<AirparserInbox> | null;
				items?: Array<AirparserInbox> | null;
				data?: Array<AirparserInbox> | null;
				total?: number | null;
				page?: number | null;
				per_page?: number | null;
		  };
	'schemas.clone': boolean;
	'schemas.update': boolean;
};

export type AirparserOperationOutputs = {
	[Id in keyof DocumentedOutputs]:
		| DocumentedOutputs[Id]
		| { ok: true; status: number; response?: unknown };
};
