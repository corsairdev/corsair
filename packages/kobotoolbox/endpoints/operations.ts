import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { KoboToolboxRequest } from '../client';
import { makeKoboToolboxRequest, scrubContacts } from '../client';
import type { KoboToolboxContext } from '../index';
import {
	getKoboToolboxDocumentedOutputSchema,
	getKoboToolboxInputSchema,
	kobotoolboxInputFields,
	kobotoolboxOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	KoboToolboxOperationId,
	KoboToolboxOperationInputs,
	KoboToolboxOperationOutputs,
} from './operation-types';

export type KoboToolboxOperationEndpoint<Id extends KoboToolboxOperationId> =
	CorsairEndpoint<
		KoboToolboxContext,
		KoboToolboxOperationInputs[Id],
		KoboToolboxOperationOutputs[Id]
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
										kobotoolboxInputFields(id)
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

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createKoboToolboxOperation<Id extends KoboToolboxOperationId>(
	id: Id,
): KoboToolboxOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = kobotoolboxOperationFor(id);
		const parsedInput = getKoboToolboxInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for kobotoolbox ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = kobotoolboxInputFields(id);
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

		const request: KoboToolboxRequest = {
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
		if (
			id === 'assets.create' &&
			(body.clone_from === undefined) === (body.settings === undefined)
		) {
			throw new Error(
				'Supply either settings for a new asset or clone_from for a copy',
			);
		}
		if (
			id === 'assets.update' &&
			body.name === undefined &&
			body.content === undefined
		) {
			throw new Error('Supply name or content to update the KoboToolbox asset');
		}
		if (
			id === 'deployments.update' &&
			body.active === undefined &&
			body.version_id === undefined
		) {
			throw new Error(
				'Supply active or version_id to update the KoboToolbox deployment',
			);
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		const result = await makeKoboToolboxRequest(ctx, request);
		const response = result.data;
		const parsedOutput =
			getKoboToolboxDocumentedOutputSchema(id).safeParse(response);
		const acknowledge =
			response === undefined ||
			(!parsedOutput.success && operation.method !== 'GET');
		if (
			operation.response !== 'empty' &&
			!parsedOutput.success &&
			!acknowledge
		) {
			throw new Error(
				`KoboToolbox ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}
		const output =
			operation.response === 'empty'
				? { success: true }
				: acknowledge
					? {
							ok: true,
							status: result.status,
							...(response === undefined
								? {}
								: { response: scrubContacts(response) }),
						}
					: parsedOutput.data;

		// Inputs and results hold project metadata and form submissions: log only which operation ran.
		await logEventFromContext(
			ctx,
			'kobotoolbox.operation',
			{ operationId: id },
			'completed',
		);
		return output as KoboToolboxOperationOutputs[Id];
	};
}
