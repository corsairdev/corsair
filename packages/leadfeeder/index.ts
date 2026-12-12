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
import { leadfeederEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LeadfeederSchema } from './schema';

export type LeadfeederPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key. */
	key?: string;
	hooks?: InternalLeadfeederPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof leadfeederEndpointsNested>;
};

export const leadfeederAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LeadfeederContext = CorsairPluginContext<
	typeof LeadfeederSchema,
	LeadfeederPluginOptions,
	undefined,
	typeof leadfeederAuthConfig
>;

export type LeadfeederKeyBuilderContext = KeyBuilderContext<
	LeadfeederPluginOptions,
	typeof leadfeederAuthConfig
>;

const ids = [
	'accounts.list',
	'accounts.get',
	'visits.search',
	'companies.enrich',
	'feeds.list',
	'tracker.get',
] as const;

export const leadfeederEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof leadfeederEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const leadfeederEndpointMeta = {
	'accounts.list': read('List accounts for this API key'),
	'accounts.get': read('Read one account by id'),
	'visits.search': read('Search visits in a date range'),
	'companies.enrich': read('Enrich a company from an IP address'),
	'feeds.list': read('List custom feeds for an account'),
	'tracker.get': read('Read the tracking script for an account'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof leadfeederEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseLeadfeederPlugin<T extends LeadfeederPluginOptions> =
	CorsairPlugin<
		'leadfeeder',
		typeof LeadfeederSchema,
		typeof leadfeederEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof leadfeederAuthConfig
	>;

export type InternalLeadfeederPlugin =
	BaseLeadfeederPlugin<LeadfeederPluginOptions>;
export type ExternalLeadfeederPlugin<T extends LeadfeederPluginOptions> =
	BaseLeadfeederPlugin<T>;

export function leadfeeder<const T extends LeadfeederPluginOptions>(
	incomingOptions: LeadfeederPluginOptions & T = {} as LeadfeederPluginOptions &
		T,
): ExternalLeadfeederPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'leadfeeder',
		authConfig: leadfeederAuthConfig,
		schema: LeadfeederSchema,
		options,
		hooks: options.hooks,
		endpoints: leadfeederEndpointsNested,
		webhooks: {},
		endpointMeta: leadfeederEndpointMeta,
		endpointSchemas: leadfeederEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: LeadfeederKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('leadfeeder', 'api_key');
		},
	} satisfies InternalLeadfeederPlugin;
}
