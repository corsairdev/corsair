import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { UrlscanioContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		UrlscanioContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Urlscanio input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Urlscanio response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const text = z.string().trim().min(1);
const identifier = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/);
const byId = z.strictObject({ id: identifier });
const period = z.looseObject({
	limit: z.number(),
	remaining: z.number(),
	used: z.number(),
	percent: z.number().nullish(),
});
const windowLimit = z.union([period, z.number()]);
const hostname = z
	.string()
	.max(253)
	.regex(/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9-]{2,63}$/i);
const stats = z.looseObject({
	observable: text,
	type: z.enum(['hostname', 'domain', 'ip', 'url']),
	count: z.number().int().nonnegative(),
	firstSeen: z.string().nullish(),
	lastSeen: z.string().nullish(),
});
const verdict = z.looseObject({
	malicious: z.boolean().nullish(),
	score: z.number().nullish(),
	categories: z.array(z.string()).nullish(),
});
const verdicts = z.looseObject({
	overall: verdict.nullish(),
	urlscan: verdict.nullish(),
	engines: verdict.nullish(),
	community: verdict.nullish(),
});
// Raw captures include cookies and request headers. Return only scan metadata.
const scan = z.object({
	task: z.object({
		uuid: z.uuid(),
		time: z.string().nullish(),
		visibility: z.string().nullish(),
	}),
	page: z
		.object({
			domain: z.string().nullish(),
			status: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	verdicts: verdicts.nullish(),
});
const searchVerdict = verdict.extend({ hasVerdicts: z.boolean().nullish() });
const matches = z.looseObject({
	total: z.number(),
	has_more: z.boolean().optional(),
	results: z.array(
		z.object({
			_id: text,
			verdicts: searchVerdict.nullish(),
			sort: z.array(z.union([z.number(), z.string()])).nullish(),
		}),
	),
});
const paging = {
	size: z.number().int().min(1).max(100).optional(),
	search_after: text.optional(),
};

const operations = {
	'account.quotas': operation(
		'Review usage and remaining quota',
		'read',
		z.strictObject({}),
		z.looseObject({
			scope: text,
			limits: z.record(
				text,
				z.union([
					z.number(),
					z.array(z.string()),
					z.looseObject({
						minute: windowLimit.nullish(),
						hour: windowLimit.nullish(),
						day: windowLimit.nullish(),
					}),
				]),
			),
		}),
		(a) => ({ path: '/api/v1/quotas' }),
	),
	'malicious.ip': operation(
		'Check malicious scan counts for a ip',
		'read',
		z.strictObject({ value: z.union([z.ipv4(), z.ipv6()]) }),
		stats,
		(a) => ({ path: '/api/v1/malicious/ip/' + encodeURIComponent(a.value) }),
	),
	'malicious.hostname': operation(
		'Check malicious scan counts for a hostname',
		'read',
		z.strictObject({ value: hostname }),
		stats,
		(a) => ({
			path: '/api/v1/malicious/hostname/' + encodeURIComponent(a.value),
		}),
	),
	'malicious.domain': operation(
		'Check malicious scan counts for a domain',
		'read',
		z.strictObject({ value: hostname }),
		stats,
		(a) => ({
			path: '/api/v1/malicious/domain/' + encodeURIComponent(a.value),
		}),
	),
	'malicious.url': operation(
		'Check malicious scan counts for a url',
		'read',
		z.strictObject({
			value: z.url({ protocol: /^https?$/ }).refine((value) => {
				const u = new URL(value);
				return !u.username && !u.password;
			}),
		}),
		stats,
		(a) => ({ path: '/api/v1/malicious/url/' + encodeURIComponent(a.value) }),
	),
	'results.get': operation(
		'Read verdicts for an existing scan',
		'read',
		z.strictObject({ scanId: z.uuid() }),
		scan,
		(a) => ({ path: '/api/v1/result/' + a.scanId + '/' }),
	),
	'results.byDomain': operation(
		'Review completed scans for a page domain',
		'read',
		z.strictObject({ domain: hostname, ...paging }),
		matches,
		(a) => ({
			path: '/api/v1/search',
			query: {
				q: 'page.domain:' + a.domain,
				size: a.size,
				search_after: a.search_after,
			},
		}),
	),
	'results.similar': operation(
		'Review similar existing scans with Pro',
		'read',
		z.strictObject({ scanId: z.uuid(), ...paging }),
		matches,
		(a) => ({
			path: '/api/v1/pro/result/' + a.scanId + '/similar/',
			query: { size: a.size, search_after: a.search_after },
		}),
	),
	'searches.list': operation(
		'Review saved search names',
		'read',
		z.strictObject({}),
		z.looseObject({
			searches: z.array(
				z.object({ _id: text, name: text, datasource: z.string().nullish() }),
			),
		}),
		(a) => ({ path: '/api/v1/user/searches/' }),
	),
	'subscriptions.list': operation(
		'Review subscription status',
		'read',
		z.strictObject({}),
		z.looseObject({
			subscriptions: z.array(
				z.object({
					name: text,
					isActive: z.boolean(),
					frequency: z.string().nullish(),
					searchIds: z.array(text).nullish(),
				}),
			),
		}),
		(a) => ({ path: '/api/v1/user/subscriptions/' }),
	),
	'incidents.get': operation(
		'Read incident dates',
		'read',
		byId,
		z.looseObject({
			incident: z.object({
				_id: text,
				createdAt: z.string().nullish(),
				scannedAt: z.string().nullish(),
				expireAt: z.string().nullish(),
			}),
		}),
		(a) => ({ path: '/api/v1/user/incidents/' + a.id }),
	),
	'incidents.history': operation(
		'List incident state intervals',
		'read',
		byId,
		z.looseObject({
			incidentstates: z.array(
				z.looseObject({
					_id: text,
					incident: text,
					timeStart: z.string().nullish(),
					timeEnd: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ path: '/api/v1/user/incidentstates/' + a.id + '/' }),
	),
};
export const urlscanEndpoints = {
	account: { quotas: operations['account.quotas'].endpoint },
	malicious: {
		ip: operations['malicious.ip'].endpoint,
		hostname: operations['malicious.hostname'].endpoint,
		domain: operations['malicious.domain'].endpoint,
		url: operations['malicious.url'].endpoint,
	},
	results: {
		get: operations['results.get'].endpoint,
		byDomain: operations['results.byDomain'].endpoint,
		similar: operations['results.similar'].endpoint,
	},
	searches: { list: operations['searches.list'].endpoint },
	subscriptions: { list: operations['subscriptions.list'].endpoint },
	incidents: {
		get: operations['incidents.get'].endpoint,
		history: operations['incidents.history'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const urlscanEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const urlscanEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const urlscanEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const urlscanEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
