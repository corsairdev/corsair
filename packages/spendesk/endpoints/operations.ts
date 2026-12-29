import type { CorsairEndpoint } from 'corsair/core';
import { downloadPublicFile, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import type { SpendeskRequest } from '../client';
import { makeSpendeskRequest, tryGetStoredKey } from '../client';
import type { SpendeskContext } from '../index';
import { protectSpendeskOutput } from '../privacy';
import {
	getSpendeskInputSchema,
	getSpendeskOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	spendeskInputFields,
	spendeskOperationFor,
} from './openapi-schema';
import type {
	SpendeskOperationId,
	SpendeskOperationInputs,
	SpendeskOperationOutputs,
} from './operation-types';

export type SpendeskOperationEndpoint<Id extends SpendeskOperationId> =
	CorsairEndpoint<
		SpendeskContext,
		SpendeskOperationInputs[Id],
		SpendeskOperationOutputs[Id]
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
										spendeskInputFields(id)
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

const downloadUrl = z.url({ protocol: /^https$/ });
const payableAttachments = z.object({
	data: z.array(z.object({ url: downloadUrl })),
});
const purchaseOrderDocument = z.object({
	data: z.object({ url: downloadUrl }),
});
const contractDocument = z.object({ url: downloadUrl });
const journal = z.object({
	bytes: z.instanceof(Uint8Array),
	contentType: z.string().nullable(),
});

async function downloadFile(url: string) {
	const file = await downloadPublicFile(url);
	return toFileOutput(file.bytes, file.contentType, {
		filename: file.filename,
	});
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
	// Scalar values already have the encoding required by this endpoint.
	return value;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createSpendeskOperation<Id extends SpendeskOperationId>(
	id: Id,
): SpendeskOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = spendeskOperationFor(id);
		const parsedInput = getSpendeskInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for spendesk ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = spendeskInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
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
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: SpendeskRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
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

		if (id === 'journals.download') request.binary = true;
		if (
			id === 'webhookInstances.create' ||
			id === 'webhookSubscriptions.create'
		) {
			const secret = await tryGetStoredKey(() =>
				ctx.keys?.get_webhook_signature?.(),
			);
			const configured =
				(ctx.tenantId ?? 'default') === 'default'
					? ctx.options.webhookSecret
					: undefined;
			const signingSecret = secret || configured;
			if (!signingSecret || signingSecret.length < 32)
				throw new Error(
					'Store a Spendesk webhook secret of at least 32 characters before creating a subscription',
				);
			request.body = { ...body, secret: signingSecret };
		}
		const { status, body: received } = await makeSpendeskRequest(ctx, request);
		const sanitized =
			id === 'journals.download' || typeof received === 'string'
				? undefined
				: protectSpendeskOutput(received);
		const completed = {
			success: true,
			status,
			...(sanitized === undefined ? {} : { body: sanitized }),
		};
		let response: unknown = sanitized;
		if (received !== undefined) {
			if (id === 'payables.downloadAttachments') {
				const { data } = payableAttachments.parse(received);
				const files = [];
				for (const attachment of data)
					files.push(await downloadFile(attachment.url));
				response = { files };
			}
			if (id === 'purchaseOrders.downloadDocument')
				response = await downloadFile(
					purchaseOrderDocument.parse(received).data.url,
				);
			if (id === 'contracts.downloadFile')
				response = await downloadFile(contractDocument.parse(received).url);
			if (id === 'journals.download') {
				const csv = journal.parse(received);
				response = toFileOutput(csv.bytes, csv.contentType);
			}
		}

		const schema = getSpendeskOutputSchema(id);
		if (received === undefined || operation.response === 'empty') {
			response = completed;
		}
		const parsedOutput = schema.safeParse(response);
		if (!parsedOutput.success && operation.method === 'GET') {
			throw new Error(
				`Spendesk ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return (
			parsedOutput.success ? parsedOutput.data : completed
		) as SpendeskOperationOutputs[Id];
	};
}
