import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { ValyuRequest } from '../client';
import { makeValyuRequest } from '../client';
import type { ValyuContext } from '../index';
import {
	customerMapKeys,
	getValyuInputSchema,
	getValyuOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	valyuInputFields,
	valyuOperationFor,
} from './openapi-schema';
import type {
	ValyuOperationId,
	ValyuOperationInputs,
	ValyuOperationOutputs,
} from './operation-types';

export type ValyuOperationEndpoint<Id extends ValyuOperationId> =
	CorsairEndpoint<
		ValyuContext,
		ValyuOperationInputs[Id],
		ValyuOperationOutputs[Id]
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
										valyuInputFields(id)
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
/**
 * Credentials Valyu mints never reach the agent: the `webhook_secret` a create
 * call returns for its `webhook_url` (X71), and each deliverable's token-signed
 * download `url`, which opens the file without a key (X68). Only Valyu's own
 * fields are touched: the task's `deliverables` (deepResearch.get), each batch
 * task's (batches.listTasks), and the secret on a create or batch result. A
 * research `output` keeps every field, `url`s included, as Valyu returned it.
 */
export function withoutMintedCredentials(value: unknown): unknown {
	if (!isRecord(value)) return value;
	const out = withoutDeliverableUrls(withoutKey(value, 'webhook_secret'));
	if (Array.isArray(out.tasks)) {
		out.tasks = out.tasks.map((task) =>
			isRecord(task) ? withoutDeliverableUrls(task) : task,
		);
	}
	if (Array.isArray(out.batches)) {
		out.batches = out.batches.map((batch) =>
			isRecord(batch) ? withoutKey(batch, 'webhook_secret') : batch,
		);
	}
	return out;
}

// `unknown` because these are JSON objects Valyu returns.
function isRecord(value: unknown): value is Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function withoutKey(
	value: Record<string, unknown>,
	key: string,
): Record<string, unknown> {
	const { [key]: _dropped, ...rest } = value;
	return rest;
}

function withoutDeliverableUrls(
	value: Record<string, unknown>,
): Record<string, unknown> {
	if (!Array.isArray(value.deliverables)) return value;
	return {
		...value,
		deliverables: value.deliverables.map((file) =>
			isRecord(file) ? withoutKey(file, 'url') : file,
		),
	};
}

export function createValyuOperation<Id extends ValyuOperationId>(
	id: Id,
): ValyuOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = valyuOperationFor(id);
		const parsedInput = getValyuInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for valyu ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = valyuInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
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
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: ValyuRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		}

		const result = await makeValyuRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Valyu answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`Valyu ${id} answered with an HTML page, not JSON`);
		}
		if (result === undefined) {
			throw new Error(`Valyu ${id} answered without a valid JSON body`);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getValyuOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			throw new Error(
				`Valyu ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold search queries, URLs and the pages extracted from them, research briefs and the reports, files and sources DeepResearch returns, uploaded files, and the email addresses reports are shared with: log only which operation ran.
		await logEventFromContext(
			ctx,
			'valyu.operation',
			{ operationId: id },
			'completed',
		);
		return withoutMintedCredentials(
			parsedOutput.data,
		) as ValyuOperationOutputs[Id];
	};
}
