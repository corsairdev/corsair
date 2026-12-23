import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { nagerdateEndpoints } from './endpoints';
import type { NagerDateOperation } from './endpoints/types';
import {
	NagerDateEndpointInputSchemas,
	NagerDateEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NagerDateSchema } from './schema';

export { NagerDateEndpointInputSchemas, NagerDateEndpointOutputSchemas };
export type {
	NagerDateEndpointInputs,
	NagerDateEndpointOutputs,
	NagerDateOperation,
} from './endpoints/types';

export type NagerDatePluginOptions = {
	hooks?: NagerDatePlugin<NagerDatePluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof nagerdateEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type NagerDateContext = CorsairPluginContext<
	typeof NagerDateSchema,
	NagerDatePluginOptions
>;
export type NagerDateBoundEndpoints = BindEndpoints<typeof nagerdateEndpoints>;
export type NagerDatePlugin<T extends NagerDatePluginOptions> = CorsairPlugin<
	'nagerdate',
	typeof NagerDateSchema,
	typeof nagerdateEndpoints,
	{},
	T,
	undefined
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'holidays.list': read(
		'List public holidays by country and calendar year, including subdivision codes and holiday types.',
	),
	'holidays.next': read(
		'Get upcoming holidays in a country over the next 365 days.',
	),
	'holidays.isToday': read(
		'Check whether today is a holiday in a country or subdivision with an optional UTC offset in hours.',
	),
	'countries.list': read('List supported countries and ISO alpha-2 codes.'),
	'countries.get': read(
		'Get names, region and neighboring countries for an ISO alpha-2 code.',
	),
	'service.version': read(
		'Read the library version currently running on Nager.Date.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof nagerdateEndpoints>;

type Schemas = {
	[K in NagerDateOperation]: {
		input: (typeof NagerDateEndpointInputSchemas)[K];
		output: (typeof NagerDateEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const nagerdateEndpointSchemas = Object.fromEntries(
	(Object.keys(NagerDateEndpointInputSchemas) as NagerDateOperation[]).map(
		(id) => [
			id,
			{
				input: NagerDateEndpointInputSchemas[id],
				output: NagerDateEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof nagerdateEndpoints>;

export function nagerdate<const T extends NagerDatePluginOptions>(
	options: NagerDatePluginOptions & T = {} as NagerDatePluginOptions & T,
): NagerDatePlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'nagerdate',
		schema: NagerDateSchema,
		options,
		hooks: options.hooks,
		endpoints: nagerdateEndpoints,
		webhooks: {},
		endpointSchemas: nagerdateEndpointSchemas,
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
