import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { rorEndpoints } from './endpoints';
import type { ROROperation } from './endpoints/types';
import {
	ROREndpointInputSchemas,
	ROREndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { RORSchema } from './schema';

export { ROREndpointInputSchemas, ROREndpointOutputSchemas };
export type {
	ROREndpointInputs,
	ROREndpointOutputs,
	ROROperation,
} from './endpoints/types';

export type RORPluginOptions = {
	hooks?: RORPlugin<RORPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof rorEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type RORContext = CorsairPluginContext<
	typeof RORSchema,
	RORPluginOptions
>;
export type RORBoundEndpoints = BindEndpoints<typeof rorEndpoints>;
export type RORPlugin<T extends RORPluginOptions> = CorsairPlugin<
	'ror',
	typeof RORSchema,
	typeof rorEndpoints,
	{},
	T,
	undefined
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'organizations.get': read(
		'Retrieve an organization by ROR ID, including its names, external IDs, locations, status and relationships.',
	),
	'organizations.list': read(
		'Browse a page of registry records and inspect counts by organization type and geography.',
	),
	'organizations.search': read(
		'Find organizations by name, acronym or external identifier. Restrict results by geography, type or status.',
	),
	'organizations.advanced': read(
		'Run a fielded ROR query with boolean operators, date ranges or domain and link criteria.',
	),
	'organizations.related': read(
		'Find records that link to a ROR ID, including predecessors, successors and organizational hierarchies.',
	),
	'organizations.changes': read(
		'Find records created or modified during an inclusive date interval. Include inactive records to find status changes.',
	),
	'affiliations.match': read(
		'Match a free-text author affiliation against active organizations. ROR marks a likely match with chosen when available.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof rorEndpoints>;

type Schemas = {
	[K in ROROperation]: {
		input: (typeof ROREndpointInputSchemas)[K];
		output: (typeof ROREndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const rorEndpointSchemas = Object.fromEntries(
	(Object.keys(ROREndpointInputSchemas) as ROROperation[]).map((id) => [
		id,
		{
			input: ROREndpointInputSchemas[id],
			output: ROREndpointOutputSchemas[id],
		},
	]),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof rorEndpoints>;

export function ror<const T extends RORPluginOptions>(
	options: RORPluginOptions & T = {} as RORPluginOptions & T,
): RORPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ror',
		schema: RORSchema,
		options,
		hooks: options.hooks,
		endpoints: rorEndpoints,
		webhooks: {},
		endpointSchemas: rorEndpointSchemas,
		endpointMeta: meta,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
