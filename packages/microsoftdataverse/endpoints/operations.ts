import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { z } from 'zod';
import { dataverseEnvironmentOrigin } from '../auth';
import {
	downloadDataverseFile,
	makeDataverseRequest,
	tryGetStoredKey,
} from '../client';
import type { MicrosoftDataverseContext } from '../index';
import type { DataverseOperationId } from './definitions';
import { DATAVERSE_UPLOAD_MAX_BYTES, dataverseOperations } from './definitions';
import { EmptySchema, withoutStoredSecrets } from './shared';

export type DataverseOperationInputs = {
	[Id in DataverseOperationId]: z.input<
		(typeof dataverseOperations)[Id]['input']
	>;
};

export type DataverseOperationOutputs = {
	[Id in DataverseOperationId]: z.output<
		(typeof dataverseOperations)[Id]['output']
	>;
};

export type DataverseOperationEndpoint<Id extends DataverseOperationId> =
	CorsairEndpoint<
		MicrosoftDataverseContext,
		DataverseOperationInputs[Id],
		DataverseOperationOutputs[Id]
	>;

/** What an endpoint needs to find the account's environment. */
export type DataverseEnvironmentContext = {
	tenantId?: string;
	options?: { environmentUrl?: string };
	keys?: { get_environment_url?: () => Promise<string | null | undefined> };
};

/**
 * The account's environment origin: the `environmentUrl` option for the
 * default tenant, else the account's stored `environment_url`. Every other
 * tenant uses its own stored value.
 */
export async function resolveEnvironmentOrigin(
	ctx: DataverseEnvironmentContext,
): Promise<string> {
	const tenant = ctx.tenantId ?? 'default';
	const fromOptions =
		tenant === 'default' ? ctx.options?.environmentUrl : undefined;
	const value =
		fromOptions ??
		(await tryGetStoredKey(() => ctx.keys?.get_environment_url?.()));
	if (!value) {
		const error = new AuthMissingError('microsoftdataverse', 'api_key');
		error.message = `${error.message} The account has no environment_url (https://<org>.crm.dynamics.com).`;
		throw error;
	}
	return dataverseEnvironmentOrigin(value);
}

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
	/** zod 4 puts the reason a map key was refused here (`invalid_key`). */
	issues?: readonly { message?: string }[];
};

/**
 * Zod's reasons, with the path of each: zod 4 messages name what was
 * expected, never the value sent. An unknown top-level key lists the fields
 * the operation takes.
 */
export function describeIssues(
	id: DataverseOperationId,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return issues
		.slice(0, limit)
		.map((issue) => {
			const where =
				issue.path.map(String).join('.') ||
				(mode === 'input' ? 'input' : 'response');
			if (issue.code === 'unrecognized_keys') {
				const count = issue.keys?.length ?? 0;
				const fields =
					issue.path.length === 0 && mode === 'input'
						? `; this operation takes ${inputFieldNames(id).join(', ') || 'no fields'}`
						: '';
				return `${where}: ${count} unknown field${count === 1 ? '' : 's'} (${(issue.keys ?? []).join(', ')})${fields}`;
			}
			const nested =
				issue.code === 'invalid_key' ? issue.issues?.[0]?.message : undefined;
			return `${where}: ${nested ? `key ${nested}` : issue.message || (issue.code ?? 'invalid value').replaceAll('_', ' ')}`;
		})
		.join('; ');
}

function inputFieldNames(id: DataverseOperationId): string[] {
	const schema = dataverseOperations[id].input as unknown as {
		shape?: Record<string, unknown>;
	};
	return Object.keys(schema.shape ?? {});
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

/** True when a binary answer came back with no body (a 204). */
// `unknown` because the value came from core's binary transport.
function isEmptyAnswer(value: unknown): boolean {
	if (value === undefined || value === null || value === '') return true;
	if (!isBinaryResponse(value)) return false;
	return new TextDecoder().decode(value.bytes).trim().length === 0;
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
	'image/gif': 'gif',
	'image/webp': 'webp',
};

export function fileNameFor(contentType?: string | null): string {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `dataverse-file${extension ? `.${extension}` : ''}`;
}

/**
 * The JSON text inside a Dataverse search answer
 * (`{ "response": "{\"Error\":null,\"Value\":[…]}" }`), parsed.
 */
// `unknown` because the answer is untrusted until the output schema parses it.
export function decodeSearchResponse(answer: unknown): unknown {
	if (typeof answer !== 'object' || answer === null) return answer;
	const text = (answer as { response?: unknown }).response;
	if (typeof text !== 'string') {
		throw new Error('Dataverse search answered without a response');
	}
	try {
		return JSON.parse(text);
	} catch {
		throw new Error(
			'Dataverse search answered with a response that is not JSON',
		);
	}
}

/**
 * One endpoint per operation in definitions.ts. The input is checked with the
 * operation's schema (strict at every depth), the request is built from what
 * was validated, and the answer is checked with the documented output schema.
 */
export function createDataverseOperation<Id extends DataverseOperationId>(
	id: Id,
): DataverseOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = dataverseOperations[id];
		const parsed = operation.input.safeParse(input ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid input for microsoftdataverse ${id}: ${describeIssues(id, parsed.error.issues, 'input', 5)}`,
			);
		}
		const origin = await resolveEnvironmentOrigin(ctx);
		// `never` because each operation's builder takes its own validated input type.
		const request = await operation.build(parsed.data as never, { origin });
		if (id === 'files.upload') {
			const { file } = parsed.data as { file: FileInput };
			const resolved = await resolveFileInput(file, {
				maxBytes: DATAVERSE_UPLOAD_MAX_BYTES,
				fallbackName: 'file',
			});
			request.body = resolved.file;
		}
		if (
			operation.response === 'empty' ||
			operation.response === 'jsonOrEmpty'
		) {
			request.responseType = 'binary';
		}
		if (operation.response === 'file') request.responseType = 'binary';

		const call = { key: ctx.key, environmentOrigin: origin };
		const answer =
			operation.response === 'file'
				? await downloadDataverseFile(call, request)
				: await makeDataverseRequest(call, request);

		// `unknown` because the answer is untrusted until the output schema parses it.
		let response: unknown;
		try {
			response = shapeAnswer(id, operation.response, answer);
		} catch (error) {
			// A write that returned 2xx landed: report it, never invite a retry (Y90).
			if (request.method === 'GET') throw error;
			response = landed(answer, error);
		}
		// Stored credentials never leave an answer, rows reached by `$expand` included (Y84).
		if (operation.response !== 'file')
			response = withoutStoredSecrets(response);
		// Every route takes the empty answer's shape too (Y105).
		const outputSchema =
			operation.response === 'file'
				? operation.output
				: operation.output.or(EmptySchema);
		let output = outputSchema.safeParse(response);
		if (!output.success && request.method !== 'GET') {
			output = outputSchema.safeParse(
				landed(
					answer,
					new Error(
						`the answer did not match the documented schema: ${describeIssues(id, output.error.issues, 'output', 3)}`,
					),
				),
			);
		}
		if (!output.success) {
			throw new Error(
				`Dataverse ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output', 3)}`,
			);
		}

		// Rows are customer data (contacts, cases, emails): log only which operation ran.
		await logEventFromContext(
			ctx,
			'microsoftdataverse.operation',
			{ operationId: id },
			'completed',
		);
		return output.data as DataverseOperationOutputs[Id];
	};
}

/** The 2xx answer in the shape the operation documents, or an error saying how it differs. */
// `unknown` because the answer is untrusted until the output schema parses it.
function shapeAnswer(
	id: DataverseOperationId,
	kind: (typeof dataverseOperations)[DataverseOperationId]['response'],
	answer: unknown,
): unknown {
	// An empty 2xx is success, on a read too: nothing to parse, nothing failed (Y105).
	if (kind !== 'file' && isEmptyAnswer(answer)) return { success: true };
	let response: unknown;
	{
		switch (kind) {
			case 'file': {
				if (!isBinaryResponse(answer)) {
					throw new Error(`Dataverse ${id} returned no file`);
				}
				const type = (answer.contentType ?? '').toLowerCase();
				if (type.includes('html')) {
					throw new Error(
						`Dataverse ${id} answered with an HTML page, not a file`,
					);
				}
				const named = (answer as { fileName?: string }).fileName;
				response = toFileOutput(answer.bytes, answer.contentType, {
					filename: named ?? fileNameFor(answer.contentType),
				});
				break;
			}
			case 'empty': {
				if (!isEmptyAnswer(answer)) {
					throw new Error(
						`Dataverse ${id} answered with a body; the route is documented as 204 No Content`,
					);
				}
				response = { success: true };
				break;
			}
			case 'jsonOrEmpty': {
				if (isEmptyAnswer(answer)) {
					response = { success: true };
					break;
				}
				const text = isBinaryResponse(answer)
					? new TextDecoder().decode(answer.bytes)
					: undefined;
				try {
					response = text === undefined ? answer : JSON.parse(text);
				} catch {
					throw new Error(
						`Dataverse ${id} answered with a body that is not JSON`,
					);
				}
				break;
			}
			case 'search':
				response = decodeSearchResponse(answer);
				break;
			default:
				if (answer === undefined) {
					throw new Error(`Dataverse ${id} answered without a JSON body`);
				}
				if (typeof answer === 'string' && /^\s*</.test(answer)) {
					throw new Error(
						`Dataverse ${id} answered with an HTML page, not JSON`,
					);
				}
				response = answer;
		}
	}
	return response;
}

/** A write's 2xx answer that is not the documented shape: done, with the raw answer (Y90). */
// `unknown` because the answer is whatever Dataverse sent.
function landed(answer: unknown, error: unknown) {
	// `unknown` because the answer is whatever Dataverse sent.
	let body: unknown = answer;
	if (isBinaryResponse(answer)) {
		const text = new TextDecoder().decode(answer.bytes).trim();
		try {
			body = text.length > 0 ? JSON.parse(text) : undefined;
		} catch {
			body = text.length > 2000 ? `${text.slice(0, 2000)}...` : text;
		}
	}
	// Core's answer has no status code here; the call returned 2xx.
	return {
		success: true as const,
		note: error instanceof Error ? error.message : 'unexpected answer',
		...(body === undefined || body === '' ? {} : { body }),
	};
}
