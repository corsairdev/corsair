import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { DonatelyRequest } from '../client';
import { makeDonatelyRequest } from '../client';
import type { DonatelyContext } from '../index';
import { collectDonatelyInput } from '../privacy';
import {
	donatelyInputFields,
	donatelyOperationFor,
	getDonatelyInputSchema,
	getDonatelyOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DonatelyOperationId,
	DonatelyOperationInputs,
	DonatelyOperationOutputs,
} from './operation-types';

export type DonatelyOperationEndpoint<Id extends DonatelyOperationId> =
	CorsairEndpoint<
		DonatelyContext,
		DonatelyOperationInputs[Id],
		DonatelyOperationOutputs[Id]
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
										donatelyInputFields(id)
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
 * Validate the flat input, then send each field to its documented location.
 */
export function createDonatelyOperation<Id extends DonatelyOperationId>(
	id: Id,
): DonatelyOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = donatelyOperationFor(id);
		const parsed = getDonatelyInputSchema(id).safeParse(input ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid input for Donately ${id}: ${describeIssues(id, parsed.error.issues, 'input', 5)}`,
			);
		}
		const pathParameters: Record<string, string> = {};
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		const sent = new Set<string>();
		const secrets = new Set<string>();
		for (const field of donatelyInputFields(id)) {
			const value = parsed.data[field.name];
			if (value === undefined) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = value;
					break;
				case 'body':
					body[field.wire] = value;
					break;
				default:
					throw new Error(
						`Unsupported Donately input location for ${field.name}`,
					);
			}
			if (!NON_SENSITIVE_FIELDS.has(field.wire)) {
				collectDonatelyInput(field.wire, value, sent, secrets);
			}
		}
		if (typeof body.post_url === 'string') {
			const url = URL.parse(body.post_url);
			if (!url || !['https:', 'http:'].includes(url.protocol)) {
				throw new Error(
					'Invalid input for Donately: post_url must be a valid HTTP or HTTPS URL.',
				);
			}
		}
		if (id === 'webhooks.update' && Object.keys(body).length === 0) {
			throw new Error(
				'Donately webhooks.update requires a title, URL, or disabled state.',
			);
		}
		const request: DonatelyRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			body: operation.request === 'json' ? body : undefined,
			accountScoped: !id.startsWith('accounts.'),
		};
		const { body: result, status } = await makeDonatelyRequest(
			ctx,
			request,
			sent,
			secrets,
		);
		const output = getDonatelyOutputSchema(id).safeParse(result);
		if (
			result === undefined ||
			(!output.success && operation.method !== 'GET')
		) {
			return {
				ok: true,
				status,
				...(result !== undefined && typeof result !== 'string'
					? { response: result }
					: {}),
			} as DonatelyOperationOutputs[Id];
		}
		if (!output.success) {
			throw new Error(
				`Donately ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output', 3)}`,
			);
		}
		await logEventFromContext(
			ctx,
			'donately.operation',
			{ operationId: id },
			'completed',
		);
		return output.data as DonatelyOperationOutputs[Id];
	};
}

const NON_SENSITIVE_FIELDS = new Set([
	'currency',
	'donation_type',
	'hook',
	'limit',
	'offset',
	'order',
	'order_by',
	'sort',
	'status',
]);
