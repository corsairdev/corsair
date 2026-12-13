import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { VerifiEmailContext } from '../index';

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
		VerifiEmailContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success)
			throw new Error('Invalid VerifiEmail input for ' + description);
		const data = await send(ctx.key, wire(args.data));
		if (
			args.data &&
			typeof args.data === 'object' &&
			'emails' in args.data &&
			Array.isArray(args.data.emails) &&
			Array.isArray(data)
		) {
			if (data.length !== args.data.emails.length)
				throw new Error('Incomplete verifi.email batch');
		}
		const parsed = output.safeParse(data);
		if (!parsed.success)
			throw new Error(
				'VerifiEmail returned an unexpected response for ' + description,
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const candidate = z.string().trim().min(1).max(320);
const validation = z.object({
	valid: z.boolean(),
	details: z.object({
		rfcCompliant: z.boolean(),
		validMxRecord: z.boolean(),
		spoofFree: z.boolean(),
		disposable: z.boolean(),
		deliverable: z.boolean().optional(),
		mx: z
			.object({ provider: z.string().nullable(), records: z.array(z.string()) })
			.optional(),
	}),
});

const operations = {
	'email.verify': operation(
		'read',
		'Validate one address against the account quota',
		z.strictObject({ email: candidate }),
		validation,
		({ email }) => ({
			url: 'https://api.verifi.email/check?email=' + encodeURIComponent(email),
		}),
	),
	'email.verifyBulk': operation(
		'destructive',
		'Validate multiple candidates and spend quota for the batch',
		z.strictObject({ emails: z.array(candidate).nonempty() }),
		z.array(validation.extend({ email: candidate })).nonempty(),
		(input) => ({
			url: 'https://api.verifi.email/v1/bulk/check',
			method: 'POST',
			body: JSON.stringify(input),
		}),
	),
};
export const verifiemailEndpoints = {
	email: {
		verify: operations['email.verify'].endpoint,
		verifyBulk: operations['email.verifyBulk'].endpoint,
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
export const verifiemailEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const verifiemailEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const verifiemailEndpointInputSchemas = project('input');
export const verifiemailEndpointOutputSchemas = project('output');
