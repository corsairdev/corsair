import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { CheckvistRequest } from '../client';
import { CHECKVIST_UPLOAD_MAX_BYTES, makeCheckvistRequest } from '../client';
import type { CheckvistContext } from '../index';
import { maskCheckvistOutput } from '../privacy';
import {
	checkvistInputFields,
	checkvistOperationFor,
	getCheckvistInputSchema,
	getCheckvistOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CheckvistOperationId,
	CheckvistOperationInputs,
	CheckvistOperationOutputs,
} from './operation-types';

export type CheckvistOperationEndpoint<Id extends CheckvistOperationId> =
	CorsairEndpoint<
		CheckvistContext,
		CheckvistOperationInputs[Id],
		CheckvistOperationOutputs[Id]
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
										checkvistInputFields(id)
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

function addFormFields(
	form: URLSearchParams | FormData,
	body: Record<string, unknown>,
) {
	for (const [key, value] of Object.entries(body)) {
		if (value === undefined || value === null || key === 'files') continue;
		if (Array.isArray(value)) {
			for (const item of value) form.append(`${key}[]`, String(item));
		} else form.append(key, String(value));
	}
}

async function importForm(body: Record<string, unknown>) {
	const form = new FormData();
	addFormFields(form, body);
	const files = body.files as FileInput[];
	let remainingBytes = CHECKVIST_UPLOAD_MAX_BYTES;
	for (const [index, file] of files.entries()) {
		if (remainingBytes === 0) {
			throw new Error('Checkvist import attachments exceed the 25 MiB limit');
		}
		const resolved = await resolveFileInput(file, {
			maxBytes: remainingBytes,
			fallbackName: 'outline.txt',
		}).catch(() => {
			throw new Error(
				`Could not prepare Checkvist import attachment ${index + 1}. Supply a readable, nonempty file within the 25 MiB total limit.`,
			);
		});
		remainingBytes -= resolved.file.size;
		form.append(`add_files[${index + 1}]`, resolved.file, resolved.filename);
	}
	return form;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createCheckvistOperation<Id extends CheckvistOperationId>(
	id: Id,
): CheckvistOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = checkvistOperationFor(id);
		const parsedInput = getCheckvistInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for checkvist ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = checkvistInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = value;
					break;
				default:
					throw new Error(
						`Unsupported Checkvist input location for ${field.name}`,
					);
			}
		}

		const request: CheckvistRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			text: operation.response === 'text',
			timeoutMs: operation.timeoutMs,
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		const body = Object.fromEntries(
			Object.entries(valid).map(([name, value]) => [wire(name), value]),
		);
		request.sent = body;
		if (operation.request === 'form') {
			const form = new URLSearchParams();
			addFormFields(form, body);
			request.body = form;
		} else if (operation.request === 'multipart') {
			request.body = await importForm(body);
		}

		const result = await makeCheckvistRequest(ctx.key, request);
		const safe = maskCheckvistOutput(result.body, ctx.key);
		const output = getCheckvistOutputSchema(id);
		const response =
			operation.response === 'text' && typeof safe === 'string'
				? { text: safe, contentType: result.contentType }
				: safe === undefined ||
						(operation.method !== 'GET' && !output.safeParse(safe).success)
					? {
							success: true,
							status: result.status,
							...(safe === undefined ? {} : { body: safe }),
						}
					: safe;

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = output.safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Checkvist ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold checklist records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'checkvist.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as CheckvistOperationOutputs[Id];
	};
}
