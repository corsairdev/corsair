// Generated from AnyDB's OpenAPI spec (https://www.anydb.com/openapi/spec.yaml,
// fetched 2026-12-12); anydb-manifest.json is the same contract as JSON.
// Inputs are aligned with the public SDK and the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type AnyDBJsonValue =
	| null
	| boolean
	| number
	| string
	| AnyDBJsonValue[]
	| { [key: string]: AnyDBJsonValue | undefined };

type AnyDBRecordCell = {
	pos: string;
	value: AnyDBJsonValue;
	key?: string;
	type?: string;
	format?: string;
	colspan?: number;
	rowspan?: number;
	props?: Record<string, AnyDBJsonValue>;
	expr?: string;
	msg?: string | null;
	display?: string;
	comments?: Record<string, AnyDBJsonValue>;
};

export const ANYDB_OPERATION_IDS = [
	'account.validate',
	'files.download',
	'files.upload',
	'records.copy',
	'records.create',
	'records.get',
	'records.list',
	'records.removeFromParents',
	'records.search',
	'records.update',
	'shares.create',
	'shares.remove',
	'teams.list',
	'webhooks.delete',
	'webhooks.subscribe',
	'webhooks.unsubscribe',
	'webhooks.update',
	'workspaces.list',
] as const;

export type AnyDBOperationId = (typeof ANYDB_OPERATION_IDS)[number];

export type AnyDBOperationInputs = {
	'account.validate': Record<string, never>;
	'files.download': {
		teamid: string;
		adbid: string;
		adoid: string;
		cellpos: string;
		preview?: boolean;
	};
	'files.upload': {
		teamid: string;
		adbid: string;
		adoid: string;
		cellpos: string;
		/** The file to upload. */
		file: Exclude<FileInput, Blob>;
	};
	'records.copy': {
		adoid: string;
		adbid: string;
		teamid: string;
		dstadbid?: string;
		attachto?: string;
		attachmentsmode?: 'noattachments' | 'link' | 'duplicate';
	};
	'records.create': {
		adbid: string;
		teamid: string;
		name: string;
		attach?: string;
		template?: string;
		templatename?: string;
		/** Record cell values by position. */
		content?: Record<string, AnyDBRecordCell> | Array<{ key?: string }>;
	};
	'records.get': {
		teamid: string;
		adbid: string;
		adoid: string;
	};
	'records.list': {
		adbid: string;
		teamid: string;
		groupby?: string;
		templateid?: string;
		templatename?: string;
		parentid?: string;
		pagesize?: number;
		lastmarker?: string;
		/** JSON string */
		sort?: string;
		/** JSON string */
		filter?: string;
		/** JSON string */
		previewcells?: string;
	};
	'records.removeFromParents': {
		adoid: string;
		adbid: string;
		teamid: string;
		removefromids: string | Array<string>;
	};
	'records.search': {
		adbid: string;
		teamid: string;
		search: string;
		parentid?: string;
		start?: number;
		limit?: number;
	};
	'records.update': {
		meta: {
			adoid: string;
			adbid: string;
			teamid: string;
			icon?: string;
			name?: string;
			description?: string;
			followup?: number;
			locked?: boolean;
			attach?: string;
			status?: string;
			assignees?: Record<string, AnyDBJsonValue>;
		};
		/** Record cell values by position. */
		content?: Record<string, AnyDBRecordCell> | Array<{ key?: string }>;
	};
	'shares.create': {
		teamid: string;
		adbid: string;
		adoid: string;
		role: 'viewer' | 'editor';
		withattachments: string;
		/** CSV user IDs */
		shared_userids?: string;
		/** CSV emails */
		shared_emails?: string;
		/** CSV group IDs */
		shared_groupids?: string;
		name?: string;
		share_expiry_enable?: boolean;
		share_expiry_date?: string;
	};
	'shares.remove': {
		shareid: string;
		teamid: string;
		sharetype: 'form' | 'item';
	};
	'teams.list': Record<string, never>;
	'webhooks.delete': {
		webhookId: string;
	};
	'webhooks.subscribe': {
		webhookId: string;
		event:
			| 'RECORD_CREATE'
			| 'RECORD_UPDATE'
			| 'RECORD_DELETE'
			| 'RECORD_CRAETE';
	};
	'webhooks.unsubscribe': {
		webhookId: string;
		event:
			| 'RECORD_CREATE'
			| 'RECORD_UPDATE'
			| 'RECORD_DELETE'
			| 'RECORD_CRAETE';
	};
	'webhooks.update': {
		webhookId: string;
		name?: string;
		description?: string;
		url?: string;
		timeout?: number;
		customHeaders?: Record<string, string>;
	};
	'workspaces.list': {
		teamid: string;
	};
};

type DocumentedOutputs = {
	'account.validate': {
		success?: boolean | null;
		email?: string | null;
		reason?: string | null;
	};
	'files.download': Record<string, AnyDBJsonValue>;
	'files.upload': { status: 'success' } & Record<string, AnyDBJsonValue>;
	'records.copy': Record<string, AnyDBJsonValue>;
	'records.create': Record<string, AnyDBJsonValue>;
	'records.get': Record<string, AnyDBJsonValue>;
	'records.list': Record<string, AnyDBJsonValue>;
	'records.removeFromParents': Record<string, AnyDBJsonValue>;
	'records.search': Record<string, AnyDBJsonValue>;
	'records.update': Record<string, AnyDBJsonValue>;
	'shares.create': Record<string, AnyDBJsonValue>;
	'shares.remove': Record<string, AnyDBJsonValue>;
	'teams.list': Record<string, AnyDBJsonValue>;
	'webhooks.delete': Record<string, AnyDBJsonValue>;
	'webhooks.subscribe': Record<string, AnyDBJsonValue>;
	'webhooks.unsubscribe': Record<string, AnyDBJsonValue>;
	'webhooks.update': Record<string, AnyDBJsonValue>;
	'workspaces.list': Record<string, AnyDBJsonValue>;
};

export type AnyDBOperationOutputs = {
	[Id in keyof DocumentedOutputs]: Id extends 'files.download'
		? FileOutput
		: Id extends 'files.upload'
			?
					| DocumentedOutputs[Id]
					| { ok: true; status: number; completionUnconfirmed: true }
			:
					| DocumentedOutputs[Id]
					| { ok: true; status: number; response?: unknown };
};
