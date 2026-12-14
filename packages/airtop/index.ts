import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { storedValue } from './client';
import {
	airtopEndpointMeta,
	airtopEndpointSchemas,
	airtopEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { AirtopSchema } from './schema';

export const airtopAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type AirtopPluginOptions = {
	authType?: 'api_key';
	/** A Airtop API key. */
	key?: string;
	hooks?: AirtopPlugin<AirtopPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof airtopEndpoints>;
};

export type AirtopContext = CorsairPluginContext<
	typeof AirtopSchema,
	AirtopPluginOptions,
	undefined,
	typeof airtopAuthConfig
>;
export type AirtopBoundEndpoints = BindEndpoints<typeof airtopEndpoints>;

export type AirtopPlugin<T extends AirtopPluginOptions> = CorsairPlugin<
	'airtop',
	typeof AirtopSchema,
	typeof airtopEndpoints,
	{},
	T,
	'api_key',
	typeof airtopAuthConfig
>;

export { airtopEndpointSchemas };

export function airtop<const T extends AirtopPluginOptions>(
	incoming: AirtopPluginOptions & T = {} as AirtopPluginOptions & T,
): AirtopPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'airtop',
		authConfig: airtopAuthConfig,
		schema: AirtopSchema,
		options,
		hooks: options.hooks,
		endpoints: airtopEndpoints,
		webhooks: {},
		endpointMeta: airtopEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof airtopEndpoints
		>,
		endpointSchemas: airtopEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
			ctx: KeyBuilderContext<AirtopPluginOptions, typeof airtopAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('airtop', 'api_key');
			return key;
		},
	};
}

export {
	airtopEndpointInputSchemas,
	airtopEndpointOutputSchemas,
} from './endpoints/types';
