import type { CorsairEndpoint } from 'corsair/core';
import {
	downloadPublicFile,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import type { DocumenteroRequest } from '../client';
import { makeDocumenteroRequest, maskOutput } from '../client';
import type { DocumenteroContext } from '../index';
import {
	documenteroInputFields,
	documenteroOperationFor,
	getDocumenteroInputSchema,
	getDocumenteroOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DocumenteroOperationId,
	DocumenteroOperationInputs,
	DocumenteroOperationOutputs,
} from './operation-types';

export type DocumenteroOperationEndpoint<Id extends DocumenteroOperationId> =
	CorsairEndpoint<
		DocumenteroContext,
		DocumenteroOperationInputs[Id],
		DocumenteroOperationOutputs[Id]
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
										documenteroInputFields(id)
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

function object(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

const DOCUMENT_MAX_BYTES = 50_000_000;

// The provider returns either a temporary URL or an embedded file object.
async function generatedFile(value: unknown) {
	if (typeof value === 'string') {
		const candidate = new URL(value);
		if (
			candidate.protocol !== 'https:' ||
			candidate.username ||
			candidate.password ||
			candidate.port
		)
			throw new Error('Invalid document URL');
		const file = await downloadPublicFile(candidate.href, {
			maxBytes: DOCUMENT_MAX_BYTES,
			timeoutMs: 60_000,
		});
		return toFileOutput(file.bytes, file.contentType, {
			filename: file.filename,
			maxBytes: DOCUMENT_MAX_BYTES,
		});
	}
	const details = object(value);
	if (typeof details.fileContent !== 'string' || !details.fileContent)
		throw new Error('Missing document content');
	const filename =
		typeof details.fileName === 'string'
			? details.fileName.replace(/[/\\]/g, '-')
			: 'document';
	const contentType =
		typeof details.contentType === 'string' ? details.contentType : undefined;
	const file = await resolveFileInput(
		{ base64: details.fileContent, filename, contentType },
		{ maxBytes: DOCUMENT_MAX_BYTES },
	);
	return toFileOutput(file.bytes, file.contentType, {
		filename,
		maxBytes: DOCUMENT_MAX_BYTES,
	});
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createDocumenteroOperation<Id extends DocumenteroOperationId>(
	id: Id,
): DocumenteroOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = documenteroOperationFor(id);
		const parsedInput = getDocumenteroInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for documentero ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = documenteroInputFields(id);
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

		const request: DocumenteroRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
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

		if (id === 'account.get') request.body = {};
		if (id === 'documents.generate') request.body = { ...body, embed: true };
		const answer = await makeDocumenteroRequest(ctx, request);
		const receipt = { ok: true as const, status: answer.status };
		if (id === 'documents.generate') {
			try {
				const file = await generatedFile(object(answer.body).data);
				if (file.contentOmitted === 'over_limit' && !file.fileId)
					return {
						...receipt,
						fileUnavailable: true,
					} as DocumenteroOperationOutputs[Id];
				return { ...receipt, file } as DocumenteroOperationOutputs[Id];
			} catch {
				// Generation already succeeded. Report that and keep the expiring link inside Corsair.
				return {
					...receipt,
					fileUnavailable: true,
				} as DocumenteroOperationOutputs[Id];
			}
		}
		const schema = getDocumenteroOutputSchema(id);

		const parsedOutput = schema.safeParse(
			maskOutput(answer.body, ctx.key) ?? receipt,
		);
		if (!parsedOutput.success) {
			throw new Error(
				`Documentero ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as DocumenteroOperationOutputs[Id];
	};
}
