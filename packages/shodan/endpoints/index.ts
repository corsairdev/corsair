import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { ShodanContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		ShodanContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Shodan input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Shodan response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const text = z.string().min(1);
// Alerts can echo api_key and notifier settings. Hosts expose only network attribution.
const alert = z.object({
	id: text,
	name: z.string(),
	created: z.string().nullish(),
	has_triggers: z.boolean().nullish(),
	expires: z.number().nullish(),
	expiration: z.string().nullish(),
	filters: z.object({ ip: z.array(z.string()).nullish() }).nullish(),
	size: z.number().nullish(),
});

const operations = {
	'account.info': operation(
		'Check plan and remaining query credits',
		'read',
		z.strictObject({}),
		z.object({
			plan: text,
			query_credits: z.number(),
			monitored_ips: z.number().nullish(),
			usage_limits: z
				.looseObject({
					query_credits: z.number().nullish(),
					monitored_ips: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({ path: '/api-info' }),
	),
	'alerts.list': operation(
		'List active network alerts',
		'read',
		z.strictObject({}),
		z.array(alert),
		(a) => ({ path: '/shodan/alert/info' }),
	),
	'alerts.get': operation(
		'Read one network alert',
		'read',
		z.strictObject({ id: z.string().regex(/^[a-zA-Z0-9_-]+$/) }),
		alert,
		(a) => ({ path: '/shodan/alert/' + a.id + '/info' }),
	),
	'alerts.triggers': operation(
		'List available network alert triggers',
		'read',
		z.strictObject({}),
		z.array(z.looseObject({ name: text, description: z.string() })),
		(a) => ({ path: '/shodan/alert/triggers' }),
	),
	'hosts.attribution': operation(
		'Read network ownership for an observed IP',
		'read',
		z.strictObject({ ip: z.ipv4() }),
		z.object({
			ip_str: text,
			org: z.string().nullish(),
			isp: z.string().nullish(),
			asn: z.string().nullish(),
			country_code: z.string().nullish(),
			last_update: z.string().nullish(),
		}),
		(a) => ({ path: '/shodan/host/' + a.ip, query: { minify: true } }),
	),
};
export const shodanEndpoints = {
	account: { info: operations['account.info'].endpoint },
	alerts: {
		list: operations['alerts.list'].endpoint,
		get: operations['alerts.get'].endpoint,
		triggers: operations['alerts.triggers'].endpoint,
	},
	hosts: { attribution: operations['hosts.attribution'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const shodanEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const shodanEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const shodanEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const shodanEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
