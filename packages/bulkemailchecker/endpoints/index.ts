import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { BulkEmailCheckerContext } from '../index';

function operation<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		BulkEmailCheckerContext,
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
				`Invalid BulkEmailChecker ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid BulkEmailChecker ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const text = z.string().nullish();
const flag = z.boolean().nullish();
const mx = z.object({
	mxIp: text,
	mxHostname: text,
	mxCity: text,
	mxPostalCode: text,
	mxState: text,
	mxStateISOCode: text,
	mxCountry: text,
	mxCountryISOCode: text,
	mxContinent: text,
	mxContinentISOCode: text,
	mxTimezone: text,
	mxLatitude: text,
	mxLongitude: text,
	mxIsp: text,
	mxIspOrganization: text,
	mxAsn: z.int().nullish(),
	mxAsnOrganization: text,
	mxIps: z.array(z.string()).nullish(),
	mxHostnames: z.array(z.string()).nullish(),
});
const verification = z.object({
	status: z.enum(['passed', 'failed', 'unknown']),
	event: z.string().min(1),
	details: text,
	email: z.string().min(1),
	emailSuggested: text,
	mailbox: text,
	domain: text,
	isComplainer: flag,
	isDisposable: flag,
	isFreeService: flag,
	isGibberish: flag,
	isOffensive: flag,
	isRoleAccount: flag,
	timestampUTC: text,
	execution: z.union([z.string(), z.number()]).nullish(),
	creditsRemaining: z.int().nullish(),
	hourlyQuotaRemaining: z.int().nullish(),
	mxEnrichment: mx.nullish(),
});

const operations = {
	'emails.verify': operation(
		'emails.verify',
		'GET',
		'/real-time/',
		z.strictObject({
			email: z.email(),
			label: z.string().trim().min(1).optional(),
		}),
		verification,
		'Check one email for up to one credit. Failed checks can add the address to the account blacklist.',
	),
};
export const bulkemailcheckerEndpoints = {
	emails: { verify: operations['emails.verify'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const bulkemailcheckerEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const bulkemailcheckerEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const bulkemailcheckerEndpointInputSchemas = project('input');
export const bulkemailcheckerEndpointOutputSchemas = project('output');
