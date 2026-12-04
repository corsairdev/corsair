import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { nocrmRequest, normalizeSubdomain } from '../client';
import type { NocrmContext } from '../context';
import type { NocrmOperationName } from './operations';
import { NOCRM_OPERATIONS } from './operations';
import { forgetRows, saveRows } from './store';
import type { NocrmFileInput, NocrmOperation, NocrmParam } from './types';

type Op<N extends NocrmOperationName> = (typeof NOCRM_OPERATIONS)[N];
export type NocrmInput<N extends NocrmOperationName> = z.input<Op<N>['input']>;
export type NocrmOutput<N extends NocrmOperationName> = z.infer<
	Op<N>['output']
>;

async function subdomainOf(ctx: NocrmContext): Promise<string> {
	const configured =
		ctx.options?.subdomain ||
		(await Promise.resolve(ctx.keys?.get_subdomain?.()).catch(() => null));
	if (!configured) {
		throw new AuthMissingError(
			'nocrm',
			'api_key',
			'noCRM subdomain is not set: connect the account with its subdomain (the <subdomain> in https://<subdomain>.nocrm.io).',
		);
	}
	return normalizeSubdomain(configured);
}

function queryValue(param: NocrmParam, value: unknown): string {
	if (Array.isArray(value)) return value.join(',');
	// weight_configuration is JSON in the query: {"131792":3,"131798":7}.
	if (value && typeof value === 'object') return JSON.stringify(value);
	return String(value);
}

function bodyValue(param: NocrmParam, value: unknown): unknown {
	// delete_multiple takes "ids": "8484,8485,8486".
	if (param.type === 'numberList' && Array.isArray(value))
		return value.join(',');
	return value;
}

function fileBlob(file: NocrmFileInput): Blob {
	const bytes = Uint8Array.from(atob(file.base64), (c) => c.charCodeAt(0));
	return new Blob([bytes], { type: file.contentType });
}

/** Builds the HTTP call for one operation from its validated input. */
export function buildCall(
	operation: NocrmOperation,
	input: Record<string, unknown>,
) {
	let path = operation.path;
	const query: Record<string, string> = {};
	const body: Record<string, unknown> = {};
	const files: Array<[string, NocrmFileInput]> = [];
	for (const param of operation.params) {
		const value = input[param.key];
		if (value === undefined) continue;
		if (param.in === 'path') {
			path = path.replace(`{${param.name}}`, encodeURIComponent(String(value)));
		} else if (param.in === 'query') {
			query[param.name] = queryValue(param, value);
		} else if (param.in === 'file') {
			files.push([param.name, value as NocrmFileInput]);
		} else {
			body[param.name] = bodyValue(param, value);
		}
	}
	let payload: Record<string, unknown> | FormData | undefined;
	if (files.length) {
		const form = new FormData();
		for (const [name, value] of Object.entries(body)) {
			form.append(
				name,
				typeof value === 'object' ? JSON.stringify(value) : String(value),
			);
		}
		for (const [name, file] of files)
			form.append(name, fileBlob(file), file.filename);
		payload = form;
	} else if (operation.method !== 'GET' && Object.keys(body).length) {
		payload = body;
	} else if (operation.method === 'POST' || operation.method === 'PUT') {
		payload = {};
	}
	return {
		method: operation.method,
		path,
		route: operation.path,
		query,
		body: payload,
	};
}

export async function runOperation<N extends NocrmOperationName>(
	ctx: NocrmContext,
	name: N,
	rawInput: unknown,
): Promise<NocrmOutput<N>> {
	const operation = NOCRM_OPERATIONS[name] as unknown as NocrmOperation;
	const input = operation.input.parse(rawInput ?? {}) as Record<
		string,
		unknown
	>;
	const subdomain = await subdomainOf(ctx);
	const partnerKey = operation.partner ? ctx.options?.partnerKey : undefined;
	if (operation.partner && !partnerKey) {
		throw new Error(
			`noCRM ${name} is for registered partner integrations: set the partnerKey option (noCRM sends "Partner not registered" without it).`,
		);
	}
	const response = await nocrmRequest(
		ctx.key,
		subdomain,
		buildCall(operation, input),
		partnerKey,
	);
	const parsed = operation.output.safeParse(response);
	if (!parsed.success) {
		const where = parsed.error.issues
			.slice(0, 3)
			.map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`)
			.join('; ');
		throw new Error(
			`noCRM returned an unexpected response to ${operation.method} ${operation.path} (${where})`,
		);
	}
	await saveRows(ctx, name, parsed.data);
	await forgetRows(ctx, name, input, parsed.data);
	// Only the operation name and a count: inputs and answers hold contacts.
	await logEventFromContext(
		ctx,
		`nocrm.${name}`,
		{
			count: Array.isArray(parsed.data) ? parsed.data.length : undefined,
		},
		'completed',
	);
	return parsed.data as NocrmOutput<N>;
}

export function operation<N extends NocrmOperationName>(
	name: N,
): CorsairEndpoint<NocrmContext, NocrmInput<N>, NocrmOutput<N>> {
	return (ctx, input) => runOperation(ctx, name, input);
}
