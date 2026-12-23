import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { GenesysContext } from '../index';
import type { Names } from './names';
import { routes } from './routes';
import {
	genesysEndpointInputSchemas,
	genesysEndpointOutputSchemas,
} from './types';

type Operation = CorsairEndpoint<
	GenesysContext,
	// Keys depend on the selected route and its validated input schema.
	Record<string, unknown>,
	z.infer<ReturnType<typeof z.json>>
>;
// The most frequently used reads also expose named properties to TypeScript.
type AdditionalFields = {
	[field: string]: z.infer<ReturnType<typeof z.json>> | undefined;
};
type Resource = AdditionalFields & { id?: string | null; name?: string | null };
type User = Resource & {
	email?: string | null;
	version?: number | null;
	state?: string | null;
	department?: string | null;
};
type Queue = Resource & {
	description?: string | null;
	memberCount?: number | null;
};
type Page<T> = AdditionalFields & {
	entities: T[];
	pageNumber?: number | null;
	pageSize?: number | null;
	pageCount?: number | null;
	total?: number | null;
	nextUri?: string | null;
};
type Reads = {
	users: { current: User; get: User; list: Page<User> };
	organization: { current: Resource };
	routing: { getQueue: Queue; listQueues: Page<Queue> };
	downloads: { get: AdditionalFields & { url?: string | null } };
};
type Tree = {
	[G in keyof Names]: {
		[A in Names[G]]: G extends keyof Reads
			? A extends keyof Reads[G]
				? // The input schemas vary by action and are validated in the handler below.
					CorsairEndpoint<GenesysContext, Record<string, unknown>, Reads[G][A]>
				: Operation
			: Operation;
	};
};
type Entry = { input: z.ZodType; output: z.ZodType };
type Meta = {
	description: string;
	riskLevel: 'read' | 'write' | 'destructive';
};
const grouped: Record<string, Record<string, Operation>> = {};
export const endpointSchemas: Record<string, Entry> = {};
const metadata: Record<string, Meta> = {};
for (const [id, route] of Object.entries(routes)) {
	const [group, action] = id.split('.') as [string, string];
	const entry = {
		get input() {
			return genesysEndpointInputSchemas[id]!;
		},
		get output() {
			return genesysEndpointOutputSchemas[id]!;
		},
	};
	endpointSchemas[id] = entry;
	metadata[id] = {
		riskLevel: route.riskLevel,
		description:
			route.description + (route.scope ? ' Scope: ' + route.scope + '.' : ''),
	};
	const bucket = (grouped[group] ??= {});
	bucket[action] = async (ctx, args) => {
		const params = entry.input.safeParse(args);
		if (!params.success)
			throw new Error(
				'Invalid Genesys ' +
					id +
					' input at ' +
					(params.error.issues[0]?.path.join('.') || 'request'),
			);
		const result = await sendAuthorized(ctx, id, params.data);
		const parsed = entry.output.safeParse(result);
		if (!parsed.success)
			throw new Error(
				'Invalid Genesys ' +
					id +
					' response.' +
					(route.riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// Transport returns decoded JSON, text, or an empty success. Each route validated its own resource.
		return parsed.data as z.infer<ReturnType<typeof z.json>>;
	};
}
// Names is generated from the same vendor groups used to populate this object.
export const endpoints = grouped as Tree;
type Id = { [G in keyof Names]: `${G}.${Names[G]}` }[keyof Names];
export const endpointMeta = metadata as Record<Id, Meta>;
