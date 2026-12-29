import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { Data247Context } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		Data247Context,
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
				`Invalid Data247 ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Data247 ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const yesNo = z.enum(['YES', 'NO']);
const numberText = z.string().regex(/^[-+]?\d+(?:[.]\d+)?$/);
const phone = z.string().regex(/^\d{10,15}$/);
const text = z.string().nullish();
function response<T extends z.ZodType>(item: T) {
	return z.object({
		response: z.object({
			status: z.literal('OK'),
			results: z.array(item).length(1),
		}),
	});
}
const balance = response(
	z.object({ balance: z.union([z.number(), numberText]) }),
);
const email = response(
	z.object({
		email: z.string().min(1),
		valid: yesNo,
		reason: text,
		free_account: yesNo.nullish(),
	}),
);
const service = response(
	z.object({ phone: z.string().min(1), active: yesNo, confidence: text }),
);
const carrier = response(
	z.object({
		phone: z.string().min(1),
		wless: z.enum(['y', 'n']),
		carrier_name: text,
		carrier_id: z.union([z.int(), z.string()]).nullish(),
		sms_address: text,
		mms_address: text,
	}),
);
const postal = response(
	z.object({
		valid: yesNo,
		addr1: text,
		addr2: text,
		streetnum: text,
		predir: text,
		street: text,
		street_suffix: text,
		postdir: text,
		unit: text,
		city: text,
		state: text,
		zip: text,
		zip4: text,
		PRUrbCode: text,
		county: text,
		country: text,
		FIPS: text,
		company_name: text,
		congress_dist: text,
		areacode: text,
		timezone: text,
		DPBC: text,
	}),
);

const operations = {
	'account.balance': operation(
		'account.balance',
		'GET',
		'/v3.0?api=B&out=json',
		z.strictObject({}),
		balance,
		'Get the current account balance.',
	),
	'verification.email': operation(
		'verification.email',
		'GET',
		'/v3.0?api=VE&out=json',
		z.strictObject({ email: z.email() }),
		email,
		'Check email deliverability at the Verify247 email rate.',
	),
	'verification.phone': operation(
		'verification.phone',
		'GET',
		'/v3.0?api=VP&out=json',
		z.strictObject({ phone }),
		service,
		'Check phone service and confidence at the Verify247 phone rate.',
	),
	'verification.carrier': operation(
		'verification.carrier',
		'GET',
		'/v3.0?api=CU&out=json',
		z.strictObject({ phone: z.string().regex(/^1?[0-9]{10}$/) }),
		carrier,
		'Look up the US or Canadian carrier at the Carrier247 USA rate.',
	),
	'verification.postal': operation(
		'verification.postal',
		'GET',
		'/v3.0?api=VA&out=json',
		z.strictObject({
			address: z.string().trim().min(1),
			city: z.string().trim().min(1),
			state: z.string().regex(/^[A-Z]{2}$/),
			zip: z.string().regex(/^[0-9]{5}(?:-[0-9]{4})?$/),
		}),
		postal,
		'Validate one US postal address at the Verify247 postal rate.',
	),
};
export const data247Endpoints = {
	account: { balance: operations['account.balance'].endpoint },
	verification: {
		email: operations['verification.email'].endpoint,
		phone: operations['verification.phone'].endpoint,
		carrier: operations['verification.carrier'].endpoint,
		postal: operations['verification.postal'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses literal keys. Every operation contributes its own field once.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries cannot tie each ID to its schema pair. Both come from the same entry.
export const data247EndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// Keep each ID's exact risk level. fromEntries widens the values across operations.
export const data247EndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const data247EndpointInputSchemas = project('input');
export const data247EndpointOutputSchemas = project('output');
