import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import { segmetricsEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SegmetricsSchema } from './schema';

export type SegmetricsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key. */
	key?: string;
	/** SegMetrics account id used in the import URL. */
	accountId?: string;
	/** Integration id used in the import URL. */
	integrationId?: string;
	hooks?: InternalSegmetricsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof segmetricsEndpointsNested>;
};

export const segmetricsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SegmetricsContext = CorsairPluginContext<
	typeof SegmetricsSchema,
	SegmetricsPluginOptions,
	undefined,
	typeof segmetricsAuthConfig
>;

export type SegmetricsKeyBuilderContext = KeyBuilderContext<
	SegmetricsPluginOptions,
	typeof segmetricsAuthConfig
>;

const ids = ['contacts.save', 'contacts.delete', 'products.create'] as const;

export const segmetricsEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof segmetricsEndpointsNested>;

const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const segmetricsEndpointMeta = {
	'contacts.save': write('Save a contact by email or contact id'),
	'contacts.delete': destructive('Delete a contact by email or contact id'),
	'products.create': write('Create a product id and name'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof segmetricsEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseSegmetricsPlugin<T extends SegmetricsPluginOptions> =
	CorsairPlugin<
		'segmetrics',
		typeof SegmetricsSchema,
		typeof segmetricsEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof segmetricsAuthConfig
	>;

export type InternalSegmetricsPlugin =
	BaseSegmetricsPlugin<SegmetricsPluginOptions>;
export type ExternalSegmetricsPlugin<T extends SegmetricsPluginOptions> =
	BaseSegmetricsPlugin<T>;

export function segmetrics<const T extends SegmetricsPluginOptions>(
	incomingOptions: SegmetricsPluginOptions & T = {} as SegmetricsPluginOptions &
		T,
): ExternalSegmetricsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'segmetrics',
		authConfig: segmetricsAuthConfig,
		schema: SegmetricsSchema,
		options,
		hooks: options.hooks,
		endpoints: segmetricsEndpointsNested,
		webhooks: {},
		endpointMeta: segmetricsEndpointMeta,
		endpointSchemas: segmetricsEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: SegmetricsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('segmetrics', 'api_key');
		},
	} satisfies InternalSegmetricsPlugin;
}
