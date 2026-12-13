import type { z } from 'zod';

/** Where an input goes in the request. */
export type NocrmParamPlace = 'path' | 'query' | 'body' | 'file';

/**
 * How an input is sent: `list` and `numberList` become comma-separated text in
 * a query (and `numberList` in a body too, as noCRM's delete_multiple wants);
 * `file` is a multipart part; everything else is sent as given.
 */
export type NocrmParamType =
	| 'string'
	| 'number'
	| 'idOrName'
	| 'boolean'
	| 'list'
	| 'numberList'
	| 'keyValues'
	| 'record'
	| 'table'
	| 'row'
	| 'file';

export type NocrmParam = {
	/** noCRM's parameter name (snake_case). */
	name: string;
	/** The input key (camelCase). */
	key: string;
	in: NocrmParamPlace;
	type: NocrmParamType;
	required: boolean;
	enum?: readonly string[];
	default?: string;
	description: string;
};

export type NocrmOperation = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	/** Path template, e.g. /api/v2/leads/{id}. */
	path: string;
	riskLevel: 'read' | 'write' | 'destructive';
	title: string;
	description: string;
	/** Needs a registered partner key (X-API-PARTNER-KEY). */
	partner?: boolean;
	params: readonly NocrmParam[];
	input: z.ZodObject;
	output: z.ZodType;
};

/** A file to upload, as base64. */
export type NocrmFileInput = {
	filename: string;
	contentType: string;
	base64: string;
};

import { syncHelpSchema } from './mailbox';
import type { NocrmOperationName } from './operations';
import { NOCRM_OPERATIONS } from './operations';

type Ops = typeof NOCRM_OPERATIONS;
const operationNames = Object.keys(NOCRM_OPERATIONS) as NocrmOperationName[];

const routeInputs = Object.fromEntries(
	operationNames.map((name) => [name, NOCRM_OPERATIONS[name].input]),
) as { [K in NocrmOperationName]: Ops[K]['input'] };

const routeOutputs = Object.fromEntries(
	operationNames.map((name) => [name, NOCRM_OPERATIONS[name].output]),
) as { [K in NocrmOperationName]: Ops[K]['output'] };

export const EndpointInputSchemas = {
	...routeInputs,
	'mailbox.getSyncHelp': syncHelpSchema.input,
};

export type NocrmEndpointInputs = {
	[K in keyof typeof EndpointInputSchemas]: z.input<
		(typeof EndpointInputSchemas)[K]
	>;
};
export const EndpointOutputSchemas = {
	...routeOutputs,
	'mailbox.getSyncHelp': syncHelpSchema.output,
};

export type NocrmEndpointOutputs = {
	[K in keyof typeof EndpointOutputSchemas]: z.output<
		(typeof EndpointOutputSchemas)[K]
	>;
};
