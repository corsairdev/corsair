import { randomUUID } from 'node:crypto';
import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import type { TableauRequest } from '../client';
import { makeTableauRequest, TABLEAU_UPLOAD_MAX_BYTES } from '../client';
import type { TableauContext } from '../index';
import type { TableauOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getTableauInputSchema,
	getTableauOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	tableauInputFields,
	tableauOperationFor,
} from './openapi-schema';
import type {
	TableauOperationId,
	TableauOperationInputs,
	TableauOperationOutputs,
} from './operation-types';

export type TableauOperationEndpoint<Id extends TableauOperationId> =
	CorsairEndpoint<
		TableauContext,
		TableauOperationInputs[Id],
		TableauOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys (metadata keys) are masked, and so is every unknown key
 * the caller sent; the message lists the fields the operation takes instead.
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return issues
		.slice(0, limit)
		.map((issue) => {
			const where =
				maskedIssuePath(id, issue.path, mode) ||
				(mode === 'input' ? 'input' : 'response');
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'} (${Array(
							unknown,
						)
							.fill(MASKED_KEY)
							.join(', ')})${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										tableauInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

// `unknown` because a form value is a validated scalar, file, list or object.
function isFileValue(value: unknown): value is FileInput | Blob {
	if (typeof Blob !== 'undefined' && value instanceof Blob) return true;
	if (typeof value === 'string') return false;
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value) &&
		('base64' in value || 'url' in value)
	);
}

/** Top-level input fields that hold a file. */
export function fileFields(operation: TableauOperationDefinition): Set<string> {
	const names = new Set<string>();
	const properties = operation.input.properties;
	if (typeof properties !== 'object' || properties === null) return names;
	for (const [name, schema] of Object.entries(properties)) {
		if (typeof schema !== 'object' || schema === null) continue;
		// `unknown` because a property schema is raw provider JSON Schema.
		const record = schema as Record<string, unknown>;
		const items = record.items as Record<string, unknown> | undefined;
		if (record.format === 'binary' || items?.format === 'binary') {
			names.add(name);
		}
	}
	return names;
}

// `unknown` because the value is a validated file input of any accepted form.
async function bytesOf(value: unknown, maxBytes = TABLEAU_UPLOAD_MAX_BYTES) {
	return resolveFileInput(value as FileInput, {
		maxBytes,
		fallbackName: 'file',
	});
}

/**
 * The multipart form for an upload route. Each file field is turned into bytes
 * with core's `resolveFileInput` (a public URL is downloaded, base64 is
 * decoded) before the form is built; a bare string in a file field is a URL.
 * Other values go as text (objects and lists as JSON).
 */
async function buildForm(
	operation: TableauOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
	wire: (name: string) => string,
): Promise<FormData> {
	const files = fileFields(operation);
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = wire(name);
		if (files.has(name)) {
			const list = Array.isArray(value) ? value : [value];
			for (const item of list) {
				if (isFileValue(item) || typeof item === 'string') {
					const resolved = await bytesOf(item, operation.maxUploadBytes);
					form.append(key, resolved.file, resolved.filename);
				}
			}
		} else if (Array.isArray(value)) {
			for (const item of value) {
				form.append(
					key,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
			}
		} else {
			form.append(
				key,
				typeof value === 'object' ? JSON.stringify(value) : String(value),
			);
		}
	}
	return form;
}

/** File extensions for the content types downloads come back as. */
const EXTENSIONS: Record<string, string> = {
	'application/pdf': 'pdf',
	'application/zip': 'zip',
	'application/json': 'json',
	'text/csv': 'csv',
	'text/plain': 'txt',
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'image/webp': 'webp',
	'video/mp4': 'mp4',
};

/**
 * What to call a downloaded file, from the operation and the content type:
 * `tableau-sessions-downloads-list.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `tableau-${what}${extension ? `.${extension}` : ''}`;
}

/** Marks a 2xx that came back without a body. */
const EMPTY = Symbol('empty');

/**
 * The body of a route the spec documents as JSON or no body at all, read as
 * bytes: nothing (or whitespace) is a bodiless success, anything else must
 * be JSON. A body that isn't is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport and is parsed by the output schema next.
export function decodeMaybeEmpty(id: string, value: unknown): unknown {
	if (!isBinaryResponse(value)) return value;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return EMPTY;
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Tableau ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: TableauOperationDefinition,
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	if ((operation.fileTypes ?? []).some((t) => t.includes('html'))) return true;
	if (type.includes('html')) return false;
	// A documented file type is the file, whatever its bytes look like (an
	// HTML report downloaded as application/octet-stream). Only a body
	// without a documented type is sniffed for a proxy or login page.
	if (
		bytes.byteLength > 0 &&
		(operation.fileTypes ?? []).some((t) => t.toLowerCase() === type)
	) {
		return true;
	}
	// An empty file is a file when it comes back with a type the route
	// documents; an empty body without one is a proxy or a dropped answer.
	if (bytes.byteLength === 0) {
		return (operation.fileTypes ?? []).some(
			(t) => t.toLowerCase() === type && type !== '',
		);
	}
	const head = new TextDecoder()
		.decode(bytes.subarray(0, 1024))
		.replace(/^[\s﻿]+/, '');
	return !/^<(!doctype html|html)/i.test(head);
}

// `unknown` because the value came from core's binary transport.
function isBinaryResponse(value: unknown): value is BinaryResponse {
	return (
		typeof value === 'object' &&
		value !== null &&
		'bytes' in value &&
		value.bytes instanceof Uint8Array
	);
}

/**
 * Query values: lists repeat the key (or go out as one joined value where
 * the spec says `explode: false`), maps go out as `name[key]=value`.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown, join?: string): unknown {
	if (Array.isArray(value) && join !== undefined) {
		return value.map(String).join(join);
	}
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

/**
 * A path value that may hold slashes (`downloads/report.pdf`): each segment is
 * encoded on its own, so the slashes stay and nothing else can change the
 * route. Empty, `.` and `..` segments are refused.
 */
export function encodeSlashPath(value: string): string {
	const segments = value.replace(/^\/+/, '').split('/');
	if (segments.some((part) => part === '' || part === '.' || part === '..')) {
		throw new Error('Invalid Tableau file path');
	}
	return segments.map(encodeURIComponent).join('/');
}

const webhookRequestSchema = z.object({
	name: z.string().optional(),
	isEnabled: z.boolean().optional(),
	event: z.string().optional(),
	statusChangeReason: z.string().optional(),
	destinationUrl: z.string().optional(),
});

function xmlAttribute(value: string | boolean): string {
	return String(value)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;');
}

function webhookXml(value: z.infer<typeof webhookRequestSchema>): string {
	const { destinationUrl, ...attributes } = value;
	const values = Object.entries(attributes)
		.map(([name, field]) => ` ${name}="${xmlAttribute(field)}"`)
		.join('');
	const destination =
		destinationUrl === undefined
			? ''
			: `<webhook-destination><webhook-destination-http method="POST" url="${xmlAttribute(destinationUrl)}"/></webhook-destination>`;
	return `<tsRequest><webhook${values}>${destination}</webhook></tsRequest>`;
}

const publishing = {
	'workbooks.publish': 'workbook',
	'dataSources.publish': 'datasource',
	'flows.publish': 'flow',
} as const;

function publishResource(id: string) {
	return Object.hasOwn(publishing, id)
		? publishing[id as keyof typeof publishing]
		: undefined;
}

const publishPayload = z.object({
	name: z.string(),
	project: z.object({ id: z.string() }),
	description: z.string().optional(),
	showTabs: z.boolean().optional(),
	revisionNotes: z.string().optional(),
	useRemoteQueryAgent: z.boolean().optional(),
});

async function publishBody(resource: string, body: Record<string, unknown>) {
	const { project, ...fields } = publishPayload.parse(body[resource]);
	const attributes = Object.entries(fields)
		.map(([key, value]) => ` ${key}="${xmlAttribute(value)}"`)
		.join('');
	const xml = `<tsRequest><${resource}${attributes}><project id="${xmlAttribute(project.id)}"/></${resource}></tsRequest>`;
	const { file } = await bytesOf(body.file);
	const filename = file.name.replace(/[^A-Za-z0-9._-]/g, '_');
	const boundary = `corsair-${randomUUID()}`;
	const mediaType = `multipart/mixed; boundary=${boundary}`;
	return {
		mediaType,
		body: new Blob(
			[
				`--${boundary}\r\nContent-Disposition: name="request_payload"\r\nContent-Type: text/xml\r\n\r\n${xml}\r\n`,
				`--${boundary}\r\nContent-Disposition: name="tableau_${resource}"; filename="${filename}"\r\nContent-Type: application/octet-stream\r\n\r\n`,
				file,
				`\r\n--${boundary}--\r\n`,
			],
			{ type: mediaType },
		),
		sensitive: Object.values(fields)
			.filter((value): value is string => typeof value === 'string')
			.concat(project.id, file.name),
	};
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createTableauOperation<Id extends TableauOperationId>(
	id: Id,
): TableauOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = tableauOperationFor(id);
		const parsedInput = getTableauInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for tableau ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		if (id === 'pulse.subscriptions.getMany') {
			const ids = z.array(z.string()).parse(valid.subscriptionIds);
			const subscriptions = [];
			for (const subscriptionId of ids) {
				const result = await createTableauOperation('pulse.subscriptions.get')(
					ctx,
					{ id: subscriptionId },
				);
				if (result.subscription) subscriptions.push(result.subscription);
			}
			return getTableauOutputSchema(id).parse({
				subscriptions,
			}) as TableauOperationOutputs[Id];
		}
		const fields = tableauInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		if (id === 'content.search')
			headers.Accept = 'application/vnd.tableau.search-results.v2+json';
		if (id === 'pulse.subscriptions.get') {
			headers.Accept =
				'application/vnd.tableau.pulse.subscriptionservice.v1.GetSubscriptionResponse+json';
		}
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (field.in === 'rawBody') {
				rawBody = value;
				continue;
			}
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					if (field.name === 'viewFilters') {
						for (const [name, filter] of Object.entries(
							z.record(z.string().min(1), z.string()).parse(value),
						)) {
							query[`vf_${name}`] = filter;
						}
					} else {
						query[field.wire] = queryValue(value, field.join);
					}
					break;
			}
		}

		// Slash-keeping values are encoded here, segment by segment, and sent
		// as they are; the route keeps its placeholder for error URLs.
		const rawPathValues = new Set<string>();
		// An optional segment that wasn't given leaves the route without it
		// (`/{project}/{team}/_apis/...` without a team is the default team).
		let route = operation.path;
		for (const field of fields) {
			if (field.optionalSegment && pathParameters[field.wire] === undefined) {
				route = route.replace(`/{${field.wire}}`, '');
			}
		}
		for (const field of fields) {
			const value = pathParameters[field.wire];
			if (!field.slashes || value === undefined) continue;
			pathParameters[field.wire] = encodeSlashPath(value);
			rawPathValues.add(pathParameters[field.wire] as string);
		}

		const request: TableauRequest = {
			method: operation.method,
			path: route,
			...(rawPathValues.size > 0 ? { rawPathValues } : {}),
			pathParameters,
			query: { ...query, ...operation.fixedQuery },
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
			...(operation.host ? { host: operation.host } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		const resource = publishResource(id);
		if (resource) {
			const upload = await publishBody(resource, body);
			request.body = upload.body;
			request.mediaType = upload.mediaType;
			request.sensitive?.push(...upload.sensitive);
		} else if (id === 'webhooks.create' || id === 'webhooks.update') {
			const webhook = webhookRequestSchema.parse(body.webhook);
			for (const value of Object.values(webhook)) {
				if (typeof value === 'string')
					request.sensitive?.push(value, xmlAttribute(value));
			}
			request.body = webhookXml(webhook);
			request.mediaType = 'application/xml';
		} else if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
			if (operation.bodyEnvelope) {
				request.body = { [operation.bodyEnvelope]: [request.body] };
			}
			if (operation.bodyMediaType) request.mediaType = operation.bodyMediaType;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		} else if (operation.request === 'form') {
			const form = new URLSearchParams();
			for (const [name, value] of Object.entries(body)) {
				if (value === null) continue;
				form.append(
					name,
					typeof value === 'object' ? JSON.stringify(value) : String(value),
				);
			}
			request.body = form.toString();
			request.mediaType = 'application/x-www-form-urlencoded';
		} else if (operation.request === 'binary') {
			const resolved = await bytesOf(rawBody, operation.maxUploadBytes);
			request.body = operation.base64Body
				? Buffer.from(await resolved.file.arrayBuffer()).toString('base64')
				: resolved.file;
			request.mediaType = operation.bodyMediaType;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			// A download asks for the types the route documents: some answer 400
			// to `application/json` or `*/*` (Azure DevOps blob zips).
			if (operation.fileTypes?.length) {
				request.headers = {
					Accept: operation.fileTypes.join(', '),
					...headers,
				};
			}
			const binary = await makeTableauRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Tableau returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Tableau ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than Tableau (a proxy page) and throw instead of
			// counting as a success.
			decodeMaybeEmpty(id, await makeTableauRequest(ctx, request));
			response = { success: true };
		} else {
			let result = await makeTableauRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Tableau answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`Tableau ${id} answered with an HTML page, not JSON`);
			}
			if (operation.emptyOk) {
				result = decodeMaybeEmpty(id, result);
			}
			response = result === EMPTY ? { success: true } : result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getTableauOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Tableau ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold workbooks, user data, and credentials: log only which operation ran.
		await logEventFromContext(
			ctx,
			'tableau.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as TableauOperationOutputs[Id];
	};
}
