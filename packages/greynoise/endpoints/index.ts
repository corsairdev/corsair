import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { GreyNoiseContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		GreyNoiseContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid GreyNoise input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected GreyNoise response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const text = z.string().trim().min(1);
const ip = z.strictObject({ ip: z.ipv4() });
// Raw observations include request authorization and cookies.
const profile = z.object({
	ip: z.ipv4(),
	internet_scanner_intelligence: z
		.object({
			found: z.boolean().nullish(),
			classification: z.string().nullish(),
			first_seen: z.string().nullish(),
			last_seen: z.string().nullish(),
			actor: z.string().nullish(),
		})
		.nullish(),
	business_service_intelligence: z
		.object({
			found: z.boolean().nullish(),
			name: z.string().nullish(),
			category: z.string().nullish(),
			trust_level: z.string().nullish(),
		})
		.nullish(),
});

const operations = {
	'account.ping': operation(
		'Verify API access',
		'read',
		z.strictObject({}),
		z.object({
			message: z.literal('pong'),
			plan: z.string().nullish(),
			expiration: z.string().nullish(),
		}),
		(a) => ({ path: '/ping' }),
	),
	'ips.community': operation(
		'Check community reputation',
		'read',
		ip,
		z.looseObject({
			ip: z.ipv4(),
			noise: z.boolean(),
			riot: z.boolean(),
			classification: z.string().nullish(),
			name: z.string().nullish(),
			last_seen: z.string().nullish(),
			message: z.string().nullish(),
		}),
		(a) => ({ path: '/v3/community/' + a.ip }),
	),
	'ips.lookup': operation(
		'Check IP classification and business trust',
		'read',
		ip.extend({ quick: z.boolean().optional() }),
		profile,
		(a) => ({ path: '/v3/ip/' + a.ip, query: { quick: a.quick } }),
	),
	'ips.services': operation(
		'Match an IP to business service providers',
		'read',
		ip,
		z.looseObject({
			ip: z.ipv4(),
			matches: z.array(
				z.looseObject({
					name: text,
					category: z.string().nullish(),
					trust_level: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ path: '/v3/bsi/lookup', query: a }),
	),
	'ips.timeline': operation(
		'Read daily classification history',
		'read',
		ip.extend({ days: z.number().int().min(1).max(90).optional() }),
		z.looseObject({
			results: z.array(
				z.looseObject({ timestamp: text, label: text, data: z.number() }),
			),
			metadata: z.looseObject({ field: text, ip: z.ipv4() }).optional(),
		}),
		(a) => ({
			path: '/v3/noise/ips/' + a.ip + '/timeline',
			query: { field: 'classification', days: a.days },
		}),
	),
	'ips.callback': operation(
		'Check whether an IP was observed in callback activity',
		'read',
		ip,
		z.object({
			ip: z.ipv4(),
			attack_stage: z.number().nullish(),
			first_seen: z.string().nullish(),
			last_seen: z.string().nullish(),
			file_count: z.number().nullish(),
			scanner_count: z.number().nullish(),
		}),
		(a) => ({ path: '/v1/callback/ip/' + a.ip }),
	),
	'tags.list': operation(
		'Read tag descriptions and blocking recommendations',
		'read',
		z.strictObject({
			name: text.optional(),
			slug: text.optional(),
			cve: text.optional(),
		}),
		z.looseObject({
			tags: z.array(
				z.looseObject({
					id: text,
					name: text,
					category: z.string().nullish(),
					description: z.string().nullish(),
					recommend_block: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({ path: '/v3/tags', query: a }),
	),
	'profiles.list': operation(
		'List workspace sensor profiles',
		'read',
		z.strictObject({}),
		z.looseObject({
			profiles: z.array(
				z.looseObject({
					id: text.nullish(),
					name: text,
					series_id: z.string().nullish(),
					version: z.number().nullish(),
				}),
			),
		}),
		(a) => ({ path: '/v3/profiles' }),
	),
};
export const greynoiseEndpoints = {
	account: { ping: operations['account.ping'].endpoint },
	ips: {
		community: operations['ips.community'].endpoint,
		lookup: operations['ips.lookup'].endpoint,
		services: operations['ips.services'].endpoint,
		timeline: operations['ips.timeline'].endpoint,
		callback: operations['ips.callback'].endpoint,
	},
	tags: { list: operations['tags.list'].endpoint },
	profiles: { list: operations['profiles.list'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const greynoiseEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const greynoiseEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const greynoiseEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const greynoiseEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
