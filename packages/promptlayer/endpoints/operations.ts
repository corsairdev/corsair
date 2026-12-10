import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { PromptLayerRequest } from '../client';
import { makePromptLayerRequest } from '../client';
import type { PromptLayerContext } from '../index';
import {
	getPromptLayerInputSchema,
	getPromptLayerOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	promptlayerInputFields,
	promptlayerOperationFor,
} from './openapi-schema';
import type {
	PromptLayerOperationId,
	PromptLayerOperationInputs,
	PromptLayerOperationOutputs,
} from './operation-types';
import { maskPromptLayerConfiguration } from './sanitize';

export type PromptLayerOperationEndpoint<Id extends PromptLayerOperationId> =
	CorsairEndpoint<
		PromptLayerContext,
		PromptLayerOperationInputs[Id],
		PromptLayerOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
	errors?: readonly (readonly Issue[])[];
};

function validationIssues(issues: readonly Issue[]): Issue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union' || !issue.errors?.length) return [issue];
		const branches = issue.errors.filter((branch) => branch.length > 0);
		const closest = branches.reduce<readonly Issue[] | undefined>(
			(best, branch) => (!best || branch.length < best.length ? branch : best),
			undefined,
		);
		return closest
			? validationIssues(closest).map((child) => ({
					...child,
					path: [...issue.path, ...child.path],
				}))
			: [issue];
	});
}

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
	return validationIssues(issues)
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
										promptlayerInputFields(id)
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
 * The body of a route the spec documents without one, read as bytes:
 * nothing (or whitespace) and JSON both pass; anything else (a proxy page)
 * is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport.
export function checkEmptyBody(id: string, value: unknown): void {
	if (!isBinaryResponse(value)) return;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return;
	try {
		JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`PromptLayer ${id} answered with a body that is not JSON`);
	}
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

/** Bind the validated path, query and JSON body fields to a documented route. */
export function createPromptLayerOperation<Id extends PromptLayerOperationId>(
	id: Id,
): PromptLayerOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = promptlayerOperationFor(id);
		const parsedInput = getPromptLayerInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for promptlayer ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		if (
			(id === 'folders.resolveId' || id === 'folderEntities.list') &&
			valid.workspace_id === undefined
		) {
			const workspace = await ctx.keys?.get_workspace_id();
			const workspaceId = Number(workspace);
			if (!Number.isSafeInteger(workspaceId) || workspaceId <= 0) {
				throw new Error(
					'Supply workspace_id or store it on the connected PromptLayer account',
				);
			}
			valid.workspace_id = workspaceId;
		}
		const fields = promptlayerInputFields(id);
		const pathParameters: Record<string, string> = {};
		const query: Record<string, unknown> = {};
		for (const { name, in: location } of fields) {
			if (location === 'body') continue;
			const value = valid[name];
			delete valid[name];
			if (value == null) continue;
			if (location === 'path') pathParameters[name] = String(value);
			else query[name] = value;
		}

		const request: PromptLayerRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			// A route documented without a body is read as bytes: core turns both
			// an empty body and JSON it can't decode into `undefined`, and only
			// the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
		};
		if (operation.request === 'json') request.body = valid;

		// A write PromptLayer answered with a 2xx has landed: an answer of
		// another shape (a body where none is documented, an HTML page, no JSON,
		// data the schema doesn't know) comes back masked as `{ success, raw }`
		// instead of an error that invites a second send (Y90, Y110). Core's
		// request() exposes no status, only that it was a 2xx. Reads still throw.
		const landed = operation.method !== 'GET';
		const asLanded = (raw: unknown) =>
			// Cast through `unknown`: the landed shape is outside the documented outputs.
			({
				success: true,
				raw: maskPromptLayerConfiguration(
					id,
					typeof raw === 'string' ? raw.slice(0, 2000) : raw,
				),
			}) as unknown as PromptLayerOperationOutputs[Id];

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer; a body
			// that is neither empty nor JSON throws instead of counting as one.
			const raw = await makePromptLayerRequest(ctx, request);
			try {
				checkEmptyBody(id, raw);
			} catch (error) {
				if (!landed || !isBinaryResponse(raw)) throw error;
				return asLanded(new TextDecoder().decode(raw.bytes));
			}
			response = { success: true };
		} else {
			const result = await makePromptLayerRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a PromptLayer answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				if (landed) return asLanded(result);
				throw new Error(
					`PromptLayer ${id} answered with an HTML page, not JSON`,
				);
			}
			if (result === undefined) {
				if (landed) return asLanded('');
				throw new Error(`PromptLayer ${id} answered without a valid JSON body`);
			}
			response = result;
		}

		// The output schema is built from the documented response; a read whose
		// body doesn't match it is an error, never replaced with a default.
		const parsedOutput = getPromptLayerOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			if (landed) return asLanded(response);
			throw new Error(
				`PromptLayer ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return maskPromptLayerConfiguration(
			id,
			parsedOutput.data,
		) as PromptLayerOperationOutputs[Id];
	};
}
