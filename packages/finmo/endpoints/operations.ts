import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FinmoRequest } from '../client';
import { makeFinmoRequest } from '../client';
import type { FinmoContext } from '../index';
import { collectFinmoInput, protectFinmoOutput } from '../privacy';
import { downloadMemo } from './download-memo';
import {
	finmoInputFields,
	finmoOperationFor,
	getFinmoInputSchema,
	getFinmoOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	FinmoOperationId,
	FinmoOperationInputs,
	FinmoOperationOutputs,
} from './operation-types';

export type FinmoOperationEndpoint<Id extends FinmoOperationId> =
	CorsairEndpoint<
		FinmoContext,
		FinmoOperationInputs[Id],
		FinmoOperationOutputs[Id]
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
										finmoInputFields(id)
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
export function createFinmoOperation<Id extends FinmoOperationId>(
	id: Id,
): FinmoOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = finmoOperationFor(id);
		const parsedInput = getFinmoInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for finmo ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = finmoInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		const sent = new Set<string>();
		const secrets = new Set<string>();
		for (const field of fields) {
			if (field.in === 'body') {
				if (!isEnumValue(operation.input, field.name))
					collectFinmoInput(field.wire, valid[field.name], sent, secrets);
				continue;
			}
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			if (!isEnumValue(operation.input, field.name))
				collectFinmoInput(field.wire, value, sent, secrets);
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

		const request: FinmoRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
		};
		const body = Object.fromEntries(
			Object.entries(valid)
				.filter(([, value]) => value !== undefined)
				.map(([key, value]) => [wire(key), value]),
		);
		checkFinmoInput(id, headers, body);
		if (operation.method !== 'GET' && operation.method !== 'DELETE')
			request.body = body;
		const result = await makeFinmoRequest(ctx, request, sent, secrets);
		if (operation.response === 'file') {
			return (await downloadMemo(result.body)) as FinmoOperationOutputs[Id];
		}
		const safe = protectFinmoOutput(
			result.body,
			result.secrets,
			id === 'checkouts.create',
			id === 'customers.getFields',
		);
		const output = getFinmoOutputSchema(id).safeParse(safe);
		if (safe === undefined || (!output.success && operation.method !== 'GET')) {
			return {
				ok: true,
				status: result.status,
				...(safe !== undefined && typeof safe !== 'string'
					? { response: safe }
					: {}),
			} as unknown as FinmoOperationOutputs[Id];
		}
		if (!output.success) {
			throw new Error(
				`Finmo ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output', 3)}`,
			);
		}
		await logEventFromContext(
			ctx,
			'finmo.operation',
			{ operationId: id },
			'completed',
		);
		return output.data as FinmoOperationOutputs[Id];
	};
}

function isEnumValue(schema: { properties?: unknown }, field: string): boolean {
	const fields = schema.properties as
		| Record<string, { enum?: unknown[] }>
		| undefined;
	return Array.isArray(fields?.[field]?.enum);
}

function checkFinmoInput(
	id: string,
	headers: Record<string, string>,
	body: Record<string, unknown>,
) {
	if (
		['fxRates.quote', 'fxConversions.create'].includes(id) &&
		(typeof body.source_amount === 'number') ===
			(typeof body.target_amount === 'number')
	) {
		throw new Error('Finmo requires exactly one FX amount.');
	}
	if (id === 'customers.update') {
		if (body.is_enabled !== undefined && Object.keys(body).length !== 1) {
			throw new Error('Finmo enablement updates take only is_enabled.');
		}
		if (
			body.is_enabled === undefined &&
			(!body.type || !body.account_usage_purpose)
		) {
			throw new Error(
				'Finmo customer profile updates require type and account_usage_purpose.',
			);
		}
	}
	if (
		id === 'paymentPlans.create' &&
		!body.plan_schedule &&
		body.amount_per_cycle === undefined
	) {
		throw new Error('Finmo requires a plan schedule or amount_per_cycle.');
	}
	if (
		id === 'recurringPayins.create' &&
		body.is_recurring_amount_fixed !== false &&
		typeof body.amount !== 'number'
	) {
		throw new Error('Finmo fixed recurring payins require an amount.');
	}
	if (
		id === 'recurringPayins.create' &&
		!body.payment_plan_id &&
		(!body.frequency || !body.currency || !body.country)
	) {
		throw new Error(
			'Finmo recurring payins without a payment plan need frequency, currency, and country.',
		);
	}
	if (
		id === 'refunds.create' &&
		body.type === 'PARTIAL' &&
		(body.amount === undefined || !body.currency)
	) {
		throw new Error('Finmo partial refunds require amount and currency.');
	}
	if (
		id === 'payoutBeneficiaries.validate' &&
		body.payout_beneficiary &&
		typeof body.payout_beneficiary === 'object'
	) {
		const details = body.payout_beneficiary as Record<string, unknown>;
		if (
			(details.type === 'company' &&
				(!details.company || details.individual)) ||
			(details.type === 'individual' &&
				(!details.individual || details.company))
		) {
			throw new Error(
				'Finmo inline beneficiary details must match the beneficiary type.',
			);
		}
	}
	if (
		[
			'fxConversions.create',
			'fxConversions.get',
			'fxConversions.simulate',
			'fxRates.quote',
		].includes(id) &&
		!headers['x-env']
	)
		throw new Error('Finmo requires environment for this operation.');
	if (
		id === 'payouts.create' &&
		!body.payout_beneficiary_id &&
		!body.payout_beneficiary_param
	) {
		throw new Error(
			'Finmo requires a payout beneficiary ID or inline beneficiary details.',
		);
	}
	if (
		id === 'payoutBeneficiaries.validate' &&
		Boolean(body.beneficiary_id) === Boolean(body.payout_beneficiary)
	) {
		throw new Error(
			'Finmo requires exactly one beneficiary ID or inline beneficiary details.',
		);
	}
	if (
		id === 'walletTransfers.create' &&
		!body.credit_wallet_id &&
		!body.credit_wallet_alias_id
	) {
		throw new Error('Finmo requires a destination wallet ID or alias.');
	}
}
