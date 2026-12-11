import type { CorsairEndpoint } from 'corsair/core';
import type { LaGrowthMachineRequest } from '../client';
import { makeLaGrowthMachineRequest } from '../client';
import type { LaGrowthMachineContext } from '../index';
import { maskLagrowthmachine } from '../privacy';
import {
	getLaGrowthMachineInputSchema,
	getLaGrowthMachineWireOutputSchema,
	lagrowthmachineInputFields,
	lagrowthmachineOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	LaGrowthMachineOperationId,
	LaGrowthMachineOperationInputs,
} from './operation-types';
import type { LaGrowthMachineEndpointOutputs } from './types';

export type LaGrowthMachineOperationEndpoint<
	Id extends LaGrowthMachineOperationId,
> = CorsairEndpoint<
	LaGrowthMachineContext,
	LaGrowthMachineOperationInputs[Id],
	LaGrowthMachineEndpointOutputs[Id]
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
										lagrowthmachineInputFields(id)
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
function visitorFields(input: unknown): unknown {
	if (!input || typeof input !== 'object' || Array.isArray(input)) return input;
	const allowed = new Set(
		lagrowthmachineInputFields('leads.importVisitor').map(
			(field) => field.name,
		),
	);
	function keep(value: unknown, fields: Set<string>) {
		return value && typeof value === 'object' && !Array.isArray(value)
			? Object.fromEntries(
					Object.entries(value).filter(([key]) => fields.has(key)),
				)
			: value;
	}
	const wrapper = keep(input, allowed) as Record<string, unknown>;
	if (wrapper.contact !== undefined)
		wrapper.contact = keep(
			wrapper.contact,
			new Set([
				'first_name',
				'last_name',
				'email',
				'title',
				'company',
				'linkedin_url',
			]),
		);
	if (wrapper.segment !== undefined)
		wrapper.segment = keep(wrapper.segment, new Set(['id', 'name']));
	return wrapper;
}

export function createLaGrowthMachineOperation<
	Id extends LaGrowthMachineOperationId,
>(id: Id): LaGrowthMachineOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = lagrowthmachineOperationFor(id);
		const parsedInput = getLaGrowthMachineInputSchema(id).safeParse(
			id === 'leads.importVisitor' ? visitorFields(input ?? {}) : (input ?? {}),
		);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for lagrowthmachine ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = lagrowthmachineInputFields(id);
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

		const request: LaGrowthMachineRequest = {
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
		if (id === 'leads.upsert' || id === 'leads.enrich') {
			const hasName = Boolean(
				body.firstname &&
					body.lastname &&
					(body.companyName || body.companyUrl),
			);
			const hasIdentifier =
				id === 'leads.upsert'
					? Boolean(
							body.leadId ||
								body.proEmail ||
								body.persoEmail ||
								body.linkedinUrl ||
								body.twitter ||
								body.crm_id ||
								hasName,
						)
					: Boolean(body.leadId || body.linkedinUrl || hasName);
			if (!hasIdentifier)
				throw new Error(
					'Provide a lead ID, a documented contact identifier, or first and last name with a company name or URL',
				);
			if (
				id === 'leads.enrich' &&
				body.enrichType === 'PHONE_ENRICH' &&
				!body.leadId
			)
				throw new Error('Phone enrichment requires an existing lead ID');
			if (
				id === 'leads.enrich' &&
				['LINKEDIN_ENRICH', 'FULL_ENRICH'].includes(String(body.enrichType)) &&
				!body.leadId &&
				!body.linkedinUrl
			)
				throw new Error(
					'LinkedIn enrichment requires a lead ID or LinkedIn URL',
				);
			if (
				body.mode === 'webhook' &&
				(typeof body.webhookUrl !== 'string' ||
					!body.webhookUrl.startsWith('https://'))
			)
				throw new Error('Webhook enrichment requires an HTTPS webhookUrl');
		}
		if (id === 'campaigns.updateSettings' && Object.keys(body).length === 0)
			throw new Error('Provide at least one campaign setting');
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		const { bytes } = await makeLaGrowthMachineRequest(ctx, request);
		const bodyText = new TextDecoder().decode(bytes).trim();
		if (!bodyText)
			return { success: true } as LaGrowthMachineEndpointOutputs[Id];

		const read = operation.method === 'GET' || id === 'crm.search';
		// JSON is untrusted until it has been masked and checked against the endpoint schema.
		let json: unknown;
		try {
			json = JSON.parse(bodyText);
		} catch {
			if (read)
				throw new Error(`La Growth Machine ${id} returned invalid JSON`);
			return {
				success: true,
				unconfirmedResponse: true,
			} as LaGrowthMachineEndpointOutputs[Id];
		}
		const response = maskLagrowthmachine(json, id === 'campaigns.share');
		const parsedOutput =
			getLaGrowthMachineWireOutputSchema(id).safeParse(response);
		if (parsedOutput.success)
			return parsedOutput.data as LaGrowthMachineEndpointOutputs[Id];
		if (read) {
			throw new Error(
				`La Growth Machine ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}
		return {
			success: true,
			unconfirmedResponse: true,
			...(typeof response === 'object' && response !== null
				? { rawResponse: response }
				: {}),
		} as LaGrowthMachineEndpointOutputs[Id];
	};
}
