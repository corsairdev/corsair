import type { CorsairEndpoint } from 'corsair/core';
import { downloadPublicFile, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import type { TremendousRequest } from '../client';
import { makeTremendousRequest } from '../client';
import type { TremendousContext } from '../index';
import { protectTremendousOutput } from '../privacy';
import {
	getTremendousInputSchema,
	getTremendousOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	tremendousInputFields,
	tremendousOperationFor,
} from './openapi-schema';
import type {
	TremendousOperationId,
	TremendousOperationInputs,
	TremendousOperationOutputs,
} from './operation-types';

export type TremendousOperationEndpoint<Id extends TremendousOperationId> =
	CorsairEndpoint<
		TremendousContext,
		TremendousOperationInputs[Id],
		TremendousOperationOutputs[Id]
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
										tremendousInputFields(id)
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

const fileResponse = z.object({
	bytes: z.instanceof(Uint8Array),
	contentType: z.string(),
});
const reportResponse = z.object({
	report: z.object({ url: z.url({ protocol: /^https$/ }).nullish() }),
});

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
	// Scalars pass through in their documented form.
	return value;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createTremendousOperation<Id extends TremendousOperationId>(
	id: Id,
): TremendousOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = tremendousOperationFor(id);
		const parsedInput = getTremendousInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for tremendous ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = tremendousInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		let rewardFilters: Record<string, string> | undefined;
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
			if (field.in === 'path' && field.bodyCopy) valid[field.bodyCopy] = value;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					if (id === 'rewards.list' && field.name === 'custom_fields') {
						// The manifest validates each value as a string.
						rewardFilters = value as Record<string, string>;
						break;
					}
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: TremendousRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			rewardFilters,
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		if (id === 'invoices.downloadPdf') request.fileType = 'application/pdf';
		if (id === 'invoices.downloadCsv') request.fileType = 'text/csv';
		const { status, body: received } = await makeTremendousRequest(
			ctx,
			request,
		);
		const sanitized =
			request.fileType || typeof received === 'string'
				? undefined
				: protectTremendousOutput(
						received,
						id === 'rewards.generateLink' ||
							id === 'connectedOrganizationMembers.createSession',
					);
		const completed = {
			success: true,
			status,
			...(sanitized === undefined ? {} : { body: sanitized }),
		};
		let response: unknown = sanitized;
		if (request.fileType && received !== undefined) {
			const { bytes, contentType } = fileResponse.parse(received);
			response = toFileOutput(bytes, contentType);
		}
		if (id === 'reports.get' && received !== undefined) {
			const details = reportResponse.safeParse(received).data;
			if (details?.report.url) {
				const file = await downloadPublicFile(details.report.url);
				response = {
					...(sanitized as Record<string, unknown>),
					file: toFileOutput(file.bytes, file.contentType, {
						filename: file.filename,
					}),
				};
			}
		}

		const schema = getTremendousOutputSchema(id);
		if (
			received === undefined ||
			operation.response === 'empty' ||
			operation.response === 'text'
		) {
			response = completed;
		}
		const parsedOutput = schema.safeParse(response);
		if (!parsedOutput.success && operation.method === 'GET') {
			throw new Error(
				`Tremendous ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return (
			parsedOutput.success ? parsedOutput.data : completed
		) as TremendousOperationOutputs[Id];
	};
}
