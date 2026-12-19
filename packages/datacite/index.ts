import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { dataciteEndpoints } from './endpoints';
import type { DataCiteOperation } from './endpoints/types';
import {
	DataCiteEndpointInputSchemas,
	DataCiteEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DataCiteSchema } from './schema';

export { DataCiteEndpointInputSchemas, DataCiteEndpointOutputSchemas };
export type {
	DataCiteEndpointInputs,
	DataCiteEndpointOutputs,
	DataCiteOperation,
} from './endpoints/types';

export type DataCitePluginOptions = {
	hooks?: DataCitePlugin<DataCitePluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof dataciteEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type DataCiteContext = CorsairPluginContext<
	typeof DataCiteSchema,
	DataCitePluginOptions
>;
export type DataCiteBoundEndpoints = BindEndpoints<typeof dataciteEndpoints>;
export type DataCitePlugin<T extends DataCitePluginOptions> = CorsairPlugin<
	'datacite',
	typeof DataCiteSchema,
	typeof dataciteEndpoints,
	{},
	T,
	undefined
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'dois.get': read(
		'Read a findable DOI, its creators, resource type, related identifiers, rights and usage counts.',
	),
	'dois.search': read(
		'Search published records with field expressions, resource types, dates, repositories or citation and usage thresholds.',
	),
	'clients.get': read('Read one repository and its public relationships.'),
	'clients.search': read(
		'Search repositories by name, provider, creation year or software.',
	),
	'prefixes.clients': read(
		'Find prefix assignments for a repository or identify linked repositories by prefix.',
	),
	'providers.get': read(
		'Read one member or consortium and its public relationships.',
	),
	'providers.search': read(
		'Search member organizations by name, consortium or creation year.',
	),
	'prefixes.providers': read(
		'Find prefix assignments for a member or consortium or identify linked members by prefix.',
	),
	'prefixes.get': read('Read one DOI prefix and its public relationships.'),
	'prefixes.list': read(
		'List DOI prefixes by creation year and repository assignment.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof dataciteEndpoints>;

type Schemas = {
	[K in DataCiteOperation]: {
		input: (typeof DataCiteEndpointInputSchemas)[K];
		output: (typeof DataCiteEndpointOutputSchemas)[K];
	};
};
export const dataciteEndpointSchemas = Object.fromEntries(
	(Object.keys(DataCiteEndpointInputSchemas) as DataCiteOperation[]).map(
		(id) => [
			id,
			{
				input: DataCiteEndpointInputSchemas[id],
				output: DataCiteEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof dataciteEndpoints>;

export function datacite<const T extends DataCitePluginOptions>(
	options: DataCitePluginOptions & T = {} as DataCitePluginOptions & T,
): DataCitePlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'datacite',
		schema: DataCiteSchema,
		options,
		hooks: options.hooks,
		endpoints: dataciteEndpoints,
		webhooks: {},
		endpointSchemas: dataciteEndpointSchemas,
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
