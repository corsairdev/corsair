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
	browseractEndpointMeta,
	browseractEndpointSchemas,
	browseractEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BrowserActSchema } from './schema';

export const browseractAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BrowserActPluginOptions = {
	authType?: 'api_key';
	/** A BrowserAct API key. */
	key?: string;
	hooks?: BrowserActPlugin<BrowserActPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof browseractEndpoints>;
};

export type BrowserActContext = CorsairPluginContext<
	typeof BrowserActSchema,
	BrowserActPluginOptions,
	undefined,
	typeof browseractAuthConfig
>;
export type BrowserActBoundEndpoints = BindEndpoints<
	typeof browseractEndpoints
>;

export type BrowserActPlugin<T extends BrowserActPluginOptions> = CorsairPlugin<
	'browseract',
	typeof BrowserActSchema,
	typeof browseractEndpoints,
	{},
	T,
	'api_key',
	typeof browseractAuthConfig
>;

export { browseractEndpointSchemas };

export function browseract<const T extends BrowserActPluginOptions>(
	incoming: BrowserActPluginOptions & T = {} as BrowserActPluginOptions & T,
): BrowserActPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'browseract',
		authConfig: browseractAuthConfig,
		schema: BrowserActSchema,
		options,
		hooks: options.hooks,
		endpoints: browseractEndpoints,
		webhooks: {},
		endpointMeta: browseractEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof browseractEndpoints
		>,
		endpointSchemas: browseractEndpointSchemas,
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
			ctx: KeyBuilderContext<
				BrowserActPluginOptions,
				typeof browseractAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('browseract', 'api_key');
			return key;
		},
	};
}

export {
	browseractEndpointInputSchemas,
	browseractEndpointOutputSchemas,
} from './endpoints/types';
