import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { AimfoxRequest } from '../client';
import { makeAimfoxRequest } from '../client';
import type { AimfoxContext } from '../index';
import { objectOf } from '../privacy';
import { aimfoxEndpointMeta } from './catalog';
import {
	aimfoxInputFields,
	aimfoxOperationFor,
	getAimfoxInputSchema,
	getAimfoxOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AimfoxOperationId,
	AimfoxOperationInputs,
	AimfoxOperationOutputs,
} from './operation-types';

export type AimfoxOperationEndpoint<Id extends AimfoxOperationId> =
	CorsairEndpoint<
		AimfoxContext,
		AimfoxOperationInputs[Id],
		AimfoxOperationOutputs[Id]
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
										aimfoxInputFields(id)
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

export function createAimfoxOperation<Id extends AimfoxOperationId>(
	id: Id,
): AimfoxOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = aimfoxOperationFor(id);
		const parsedInput = getAimfoxInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for aimfox ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		if (id === 'accounts.downloadFile') {
			try {
				const link = new URL(String(parsedInput.data.url));
				if (
					link.protocol !== 'https:' ||
					link.username ||
					link.password ||
					!/(?:^|\.)(?:linkedin\.com|licdn\.com)$/i.test(link.hostname)
				)
					throw new Error();
			} catch {
				throw new Error('Aimfox attachments must use an HTTPS LinkedIn URL');
			}
		}
		if (id === 'lists.createSource') {
			const { type, leads_group_id, settings } = parsedInput.data;
			const filters = objectOf(settings);
			if (type === 'drip') {
				if (typeof leads_group_id !== 'string' || !leads_group_id.trim())
					throw new Error('A drip source requires leads_group_id');
				if (!Array.isArray(filters?.lead_of) || !filters.lead_of.length)
					throw new Error('A drip source requires settings.lead_of');
			}
			const keywords = filters?.keywords;
			if (keywords !== undefined) {
				if (type === 'search' && !Array.isArray(keywords))
					throw new Error(
						'A search source requires keywords as an array of filters',
					);
				if (
					(type === 'drip' || type === 'navigator') &&
					typeof keywords !== 'string'
				)
					throw new Error(
						'A drip or navigator source requires keywords as a string',
					);
			}
		}
		if (id === 'campaigns.deleteTargets') {
			const { urns, states, owner, cancel_transitions, keyword } =
				parsedInput.data;
			const nonempty = (value: unknown) =>
				typeof value === 'string'
					? Boolean(value.trim())
					: Array.isArray(value) &&
						value.some(
							(entry) => typeof entry === 'string' && Boolean(entry.trim()),
						);
			if (
				urns !== undefined
					? !nonempty(urns)
					: ![states, owner, cancel_transitions, keyword].some(nonempty)
			) {
				throw new Error('Supply target URNs or a non-empty campaign filter');
			}
		}
		const request: AimfoxRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters: {},
			query: {},
			headers: {},
			body: operation.request === 'none' ? undefined : {},
			multipart: operation.request === 'multipart',
		};
		for (const field of aimfoxInputFields(id)) {
			const value = parsedInput.data[field.name];
			if (value === undefined) continue;
			switch (field.in) {
				case 'path':
					request.pathParameters[field.wire] = String(value);
					break;
				case 'header':
					request.headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					if (value !== null)
						request.query[field.wire] =
							field.join && Array.isArray(value)
								? value.join(field.join)
								: value;
					break;
				case 'body':
					if (request.body) request.body[field.wire] = value;
					break;
			}
		}
		const result = await makeAimfoxRequest(ctx.key, id, request);
		if (id === 'messages.uploadFile') {
			const identifier = objectOf(result.output)?.file_identifier;
			if (typeof identifier !== 'string' || !identifier.trim())
				throw new Error('Aimfox upload did not return a file identifier');
		}
		const ack = {
			ok: true as const,
			status: result.status,
		};
		const acceptedWrite = aimfoxEndpointMeta[id].riskLevel !== 'read';
		if (
			!acceptedWrite &&
			operation.response === 'json' &&
			result.output == null
		)
			throw new Error(`Aimfox ${id} returned no documented JSON response`);
		const candidate = result.output ?? ack;
		const parsedOutput = getAimfoxOutputSchema(id).safeParse(candidate);
		if (!parsedOutput.success && !acceptedWrite) {
			throw new Error(
				`Aimfox ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold signal, contact and alert data: log only which operation ran.
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'aimfox.operation',
				{ operationId: id },
				'completed',
			);
		}
		// A successful write can land before the server finishes serializing its body.
		const output: unknown = parsedOutput.success
			? parsedOutput.data
			: { ...ack, response: result.output };
		return output as AimfoxOperationOutputs[Id];
	};
}
