import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { PlanningCenterOnlineRequest } from '../client';
import { makePlanningCenterOnlineRequest } from '../client';
import type { PlanningCenterOnlineContext } from '../index';
import {
	getPlanningCenterOnlineInputSchema,
	getPlanningCenterOnlineOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	planningcenteronlineInputFields,
	planningcenteronlineOperationFor,
} from './openapi-schema';
import type {
	PlanningCenterOnlineOperationId,
	PlanningCenterOnlineOperationInputs,
	PlanningCenterOnlineOperationOutputs,
} from './operation-types';

export type PlanningCenterOnlineOperationEndpoint<
	Id extends PlanningCenterOnlineOperationId,
> = CorsairEndpoint<
	PlanningCenterOnlineContext,
	PlanningCenterOnlineOperationInputs[Id],
	PlanningCenterOnlineOperationOutputs[Id]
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
										planningcenteronlineInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: (issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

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
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
const restrictedResponseField =
	/authenticity_secret|(?:access|refresh)_token|password|secret|stripe|medical_notes|login_identifier|background_check|accounting_administrator|site_administrator|people_permissions|selective_access|mfa_configured|directory_shared_info/i;

function removeRestrictedFields(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(removeRestrictedFields);
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !restrictedResponseField.test(name))
			.map(([name, child]) => [name, removeRestrictedFields(child)]),
	);
}

function isJsonApiDocument(value: unknown): boolean {
	return (
		typeof value === 'object' &&
		value !== null &&
		'data' in value &&
		value.data != null
	);
}

export function createPlanningCenterOnlineOperation<
	Id extends PlanningCenterOnlineOperationId,
>(id: Id): PlanningCenterOnlineOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = planningcenteronlineOperationFor(id);
		const parsedInput = getPlanningCenterOnlineInputSchema(id).safeParse(
			input ?? {},
		);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for planningcenteronline ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = planningcenteronlineInputFields(id);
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

		const request: PlanningCenterOnlineRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			// Read bytes to distinguish an empty success from malformed JSON.
			responseType: 'binary',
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

		const result = await makePlanningCenterOnlineRequest(ctx, request);
		if (!isBinaryResponse(result))
			throw new Error(
				'Planning Center Online returned an unexpected transport response',
			);
		const bodyText = new TextDecoder().decode(result.bytes).trim();
		let response: unknown;
		if (!bodyText || operation.response === 'empty')
			response = { success: true };
		else {
			let payload: unknown;
			try {
				payload = JSON.parse(bodyText);
			} catch {
				if (operation.method === 'GET') {
					throw new Error(
						`Planning Center Online ${id} answered without a valid JSON body`,
					);
				}
				// A successful mutation may already have landed. Do not return
				// arbitrary text that could include an identity or login page.
				response = { success: true, unconfirmedResponse: true };
			}
			if (response === undefined) {
				const sanitized = removeRestrictedFields(payload);
				const parsed =
					getPlanningCenterOnlineOutputSchema(id).safeParse(sanitized);
				if (parsed.success && isJsonApiDocument(parsed.data))
					response = parsed.data;
				else if (operation.method !== 'GET')
					response = {
						success: true,
						unconfirmedResponse: true,
						...(typeof sanitized === 'object' && sanitized !== null
							? { rawResponse: sanitized }
							: {}),
					};
				else
					throw new Error(
						`Planning Center Online ${id} response did not match its documented schema` +
							(!parsed.success
								? `: ${describeIssues(id, parsed.error.issues, 'output', 3)}`
								: ''),
					);
			}
		}

		// Inputs and results hold organization, membership, attendance, and schedule data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'planningcenteronline.operation',
			{ operationId: id },
			'completed',
		);
		return response as PlanningCenterOnlineOperationOutputs[Id];
	};
}
