import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { DeBounceContext } from '../index';

function operation<
	I extends z.ZodType,
	O extends z.ZodType,
	L extends 'read' | 'write' | 'destructive',
>(
	riskLevel: L,
	description: string,
	input: I,
	output: O,
	wire: (args: z.output<I>) => RequestSpec,
) {
	const endpoint: CorsairEndpoint<
		DeBounceContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success)
			throw new Error('Invalid DeBounce input for ' + description);
		const data = await send(ctx.key, wire(args.data));
		if (
			data &&
			typeof data === 'object' &&
			'success' in data &&
			data.success !== '1'
		)
			throw new Error('DeBounce rejected the request');
		const parsed = output.safeParse(data);
		if (!parsed.success)
			throw new Error(
				'DeBounce returned an unexpected response for ' + description,
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const email = z.email();
const digits = z.string().regex(/^\d+$/);
const count = z.union([digits, z.int().nonnegative()]);
const flag = z.union([z.boolean(), z.enum(['true', 'false'])]);
const date = z
	.string()
	.regex(/^\d{2}-\d{2}-\d{2}$/)
	.refine((v) => z.iso.date().safeParse('20' + v).success);
const result = z.object({
	email,
	code: count.optional(),
	result: z.string().min(1),
	reason: z.string().optional(),
	role: flag.optional(),
	free_email: flag.optional(),
	send_transactional: z
		.union([z.enum(['0', '1']), z.literal([0, 1])])
		.optional(),
	did_you_mean: z.string().optional(),
});
function envelope<T extends z.ZodType>(debounce: T) {
	return z.object({
		success: z.literal('1'),
		debounce,
		balance: count.optional(),
	});
}

const operations = {
	'account.getBalance': operation(
		'read',
		'Check remaining validation credits',
		z.strictObject({}),
		z.object({ balance: count }),
		() => ({ url: 'https://api.debounce.io/v1/balance/' }),
	),
	'account.getUsage': operation(
		'read',
		'Count API calls between two dates in YY-MM-DD format',
		z
			.strictObject({ start: date, end: date })
			.refine(
				({ start, end }) =>
					start > '20-08-14' &&
					start <= end &&
					end <= new Date().toISOString().slice(2, 10),
			),
		envelope(z.object({ start: date, end: date, calls: count })),
		({ start, end }) => ({
			url: 'https://api.debounce.io/v1/usage/?start=' + start + '&end=' + end,
		}),
	),
	'email.verify': operation(
		'read',
		'Verify one address using validation credits',
		z.strictObject({ email, gsuite: z.boolean().optional() }),
		envelope(result),
		({ email, gsuite }) => ({
			url:
				'https://api.debounce.io/v1/?email=' +
				encodeURIComponent(email) +
				(gsuite === undefined ? '' : '&gsuite=' + gsuite),
		}),
	),
	'email.checkDisposable': operation(
		'read',
		'Check for a disposable address without sending a key',
		z.strictObject({ email }),
		z.object({ disposable: flag }),
		({ email }) => ({
			url: 'https://disposable.debounce.io/?email=' + encodeURIComponent(email),
			public: true,
		}),
	),
	'lists.upload': operation(
		'destructive',
		'Start bulk validation from an HTTPS file and spend credits for the list',
		z.strictObject({
			url: z.url({ protocol: /^https$/ }).refine((v) => {
				if (!URL.canParse(v)) return false;
				const url = new URL(v);
				return !url.username && !url.password;
			}),
		}),
		envelope(z.object({ list_id: digits, list_name: z.string().optional() })),
		({ url }) => ({
			url: 'https://bulk.debounce.io/v1/upload/?url=' + encodeURIComponent(url),
		}),
	),
	'lists.getStatus': operation(
		'read',
		'Poll a validation job without exposing the private report URL',
		z.strictObject({ list_id: digits }),
		envelope(
			z.object({
				list_id: digits,
				status: z.enum(['processing', 'completed']),
				percentage: z.int().min(0).max(100),
			}),
		),
		({ list_id }) => ({
			url: 'https://bulk.debounce.io/v1/status/?list_id=' + list_id,
		}),
	),
};
export const debounceEndpoints = {
	account: {
		getBalance: operations['account.getBalance'].endpoint,
		getUsage: operations['account.getUsage'].endpoint,
	},
	email: {
		verify: operations['email.verify'].endpoint,
		checkDisposable: operations['email.checkDisposable'].endpoint,
	},
	lists: {
		upload: operations['lists.upload'].endpoint,
		getStatus: operations['lists.getStatus'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const debounceEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const debounceEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const debounceEndpointInputSchemas = project('input');
export const debounceEndpointOutputSchemas = project('output');
