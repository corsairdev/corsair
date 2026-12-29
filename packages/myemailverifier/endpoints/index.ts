import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { MyEmailVerifierContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		MyEmailVerifierContext,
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
				`Invalid MyEmailVerifier ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid MyEmailVerifier ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		schemas: { input, output },
		meta: { description, riskLevel: 'read' as const },
	};
}

const flag = z.enum(['true', 'false']).nullish();
const verification = z.object({
	Address: z.string().min(1),
	Status: z.enum(['Valid', 'Invalid', 'Catch-all', 'Unknown']),
	catch_all: flag,
	Disposable_Domain: flag,
	Role_Based: flag,
	Free_Domain: flag,
	Greylisted: flag,
	Diagnosis: z.string().nullish(),
});

const operations = {
	'account.credits': operation(
		'account.credits',
		'GET',
		'/verifier/getcredits/',
		z.strictObject({}),
		z.object({ credits: z.string().regex(/^\d+$/) }),
		'Check the remaining verification credit balance.',
	),
	'emails.verify': operation(
		'emails.verify',
		'GET',
		'/api/validate_single.php',
		z.strictObject({ email: z.email() }),
		verification,
		'Check a single address with the Fast API using account credits.',
	),
};
export const myemailverifierEndpoints = {
	account: { credits: operations['account.credits'].endpoint },
	emails: { verify: operations['emails.verify'].endpoint },
};
type Operations = typeof operations;
function project<K extends keyof Operations[keyof Operations]>(field: K) {
	return {
		'account.credits': operations['account.credits'][field],
		'emails.verify': operations['emails.verify'][field],
	} satisfies { [Id in keyof Operations]: Operations[Id][K] };
}
export const myemailverifierEndpointSchemas = project('schemas');
export const myemailverifierEndpointMeta = project('meta');
export const myemailverifierEndpointInputSchemas = project('input');
export const myemailverifierEndpointOutputSchemas = project('output');
