import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { HLRLookupContext } from '../index';

function operation<
	// Operations have different nested inputs. I retains each concrete schema while the transport needs named fields.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType<object>,
>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		HLRLookupContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid HLRLookup ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid HLRLookup ${id} response`);
		if ('results' in result.data) {
			const expected = Array.isArray(parsed.data.requests)
				? parsed.data.requests.length
				: 1;
			if (
				!Array.isArray(result.data.results) ||
				result.data.results.length !== expected
			)
				throw new Error('Invalid HLRLookup response count');
		}
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: [
			'numbers.validateBatch',
			'numbers.mnpBatch',
			'numbers.hlrBatch',
		].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const entry = z.strictObject({
	telephone_number: z.string().regex(/^[0-9]{1,15}$/),
	input_format: z
		.union([z.literal(''), z.string().regex(/^[A-Z]{3}$/)])
		.optional(),
	output_format: z
		.union([
			z.enum(['', 'E164', 'PLUS_E164', 'NATIONAL']),
			z.string().regex(/^[A-Z]{3}$/),
		])
		.optional(),
	cache_days_global: z.int().min(0).max(30).optional(),
	cache_days_private: z.int().min(0).max(30).optional(),
	save_to_cache: z.enum(['YES', 'NO', 'PRIVATE']).optional(),
});
const batch = z.strictObject({ requests: z.array(entry).min(1).max(80) });
const text = z.string().nullish();
const network = z.object({
	name: text,
	mccmnc: text,
	country_name: text,
	country_iso3: text,
	area: text,
	country_prefix: text,
});
const failure = z.object({
	error: z.enum([
		'INSUFFICIENT_CREDIT',
		'INTERNAL_ERROR',
		'TOO_MANY_REQUESTS',
		'NULL_RESULT',
	]),
});
const common = z.object({
	error: z.literal('NONE'),
	uuid: z.string().min(1),
	credits_spent: z.number(),
	detected_telephone_number: z.string(),
	formatted_telephone_number: z.string(),
	telephone_number_type: text,
	original_network: z.string(),
	original_network_details: network.nullish(),
	timestamp: z.string(),
});
const live = common.extend({
	live_status: z.string(),
	current_network: z.string(),
	current_network_details: network.nullish(),
	is_ported: z.string(),
	sms_email: text,
	mms_email: text,
	disposable_number: text,
});
const validation = z.object({
	results: z
		.array(
			z.union([common.extend({ telephone_number_type: z.string() }), failure]),
		)
		.min(1)
		.max(80),
});
const lookup = z.object({
	results: z
		.array(z.union([live, failure]))
		.min(1)
		.max(80),
});

const operations = {
	'account.balance': operation(
		'account.balance',
		'POST',
		'/apiv2/balance',
		z.strictObject({}),
		z.object({ Status: z.literal('OK'), Credits: z.number() }),
		'Check remaining credits.',
	),
	'numbers.validate': operation(
		'numbers.validate',
		'POST',
		'/apiv2/validate',
		entry,
		validation,
		'Validate format and issuing network for one number. The account rate applies.',
	),
	'numbers.validateBatch': operation(
		'numbers.validateBatch',
		'POST',
		'/apiv2/validate',
		batch,
		validation,
		'Validate format and issuing network for up to 80 numbers. Charges apply per number and require approval in the default cautious mode.',
	),
	'numbers.mnp': operation(
		'numbers.mnp',
		'POST',
		'/apiv2/mnp',
		entry,
		lookup,
		'Check mobile number portability for one number. The account rate applies.',
	),
	'numbers.mnpBatch': operation(
		'numbers.mnpBatch',
		'POST',
		'/apiv2/mnp',
		batch,
		lookup,
		'Check mobile number portability for up to 80 numbers. Charges apply per number and require approval in the default cautious mode.',
	),
	'numbers.hlr': operation(
		'numbers.hlr',
		'POST',
		'/apiv2/hlr',
		entry,
		lookup,
		'Check live network status for one number. The account rate applies.',
	),
	'numbers.hlrBatch': operation(
		'numbers.hlrBatch',
		'POST',
		'/apiv2/hlr',
		batch,
		lookup,
		'Check live network status for up to 80 numbers. Charges apply per number and require approval in the default cautious mode.',
	),
};
export const hlrlookupEndpoints = {
	account: { balance: operations['account.balance'].endpoint },
	numbers: {
		validate: operations['numbers.validate'].endpoint,
		validateBatch: operations['numbers.validateBatch'].endpoint,
		mnp: operations['numbers.mnp'].endpoint,
		mnpBatch: operations['numbers.mnpBatch'].endpoint,
		hlr: operations['numbers.hlr'].endpoint,
		hlrBatch: operations['numbers.hlrBatch'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between an operation ID and its value.
// Each projection below keeps every ID and selects only fields from that same operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const hlrlookupEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const hlrlookupEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const hlrlookupEndpointInputSchemas = project('input');
export const hlrlookupEndpointOutputSchemas = project('output');
