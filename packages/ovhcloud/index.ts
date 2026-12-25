import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { OvhcloudSchema } from './schema';
export const ovhcloudAuthConfig = {
	api_key: {
		account: ['application_secret', 'consumer_key', 'region'] as const,
	},
} as const satisfies PluginAuthConfig;

export type OvhcloudPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Ovhcloud API key. A stored account key takes precedence. */
	key?: string;
	applicationSecret?: string;
	consumerKey?: string;
	region?: string;
	hooks?: OvhcloudPlugin<OvhcloudPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OvhcloudContext = CorsairPluginContext<
	typeof OvhcloudSchema,
	OvhcloudPluginOptions,
	undefined,
	typeof ovhcloudAuthConfig
>;
export type OvhcloudBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OvhcloudPlugin<T extends OvhcloudPluginOptions> = CorsairPlugin<
	'ovhcloud',
	typeof OvhcloudSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof ovhcloudAuthConfig
>;

export { endpointSchemas as ovhcloudEndpointSchemas };
export {
	ovhcloudEndpointInputSchemas,
	ovhcloudEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function ovhcloud<const T extends OvhcloudPluginOptions>(
	incoming: OvhcloudPluginOptions & T = {} as OvhcloudPluginOptions & T,
): OvhcloudPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ovhcloud',
		authConfig: ovhcloudAuthConfig,
		schema: OvhcloudSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<OvhcloudPluginOptions, typeof ovhcloudAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('ovhcloud', 'api_key');
			const applicationSecret =
				(await storedValue(() => ctx.keys?.get_application_secret?.())) ??
				(fallback ? options.applicationSecret : undefined);
			if (!applicationSecret)
				throw new AuthMissingError('ovhcloud', 'application_secret');
			const consumerKey =
				(await storedValue(() => ctx.keys?.get_consumer_key?.())) ??
				(fallback ? options.consumerKey : undefined);
			if (!consumerKey) throw new AuthMissingError('ovhcloud', 'consumer_key');
			const region =
				(await storedValue(() => ctx.keys?.get_region?.())) ??
				(fallback ? options.region : undefined);
			if (!region) throw new AuthMissingError('ovhcloud', 'region');
			return JSON.stringify({ key, applicationSecret, consumerKey, region });
		},
	};
}
