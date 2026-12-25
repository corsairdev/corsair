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
import { PaychexSchema } from './schema';
export const paychexAuthConfig = {
	api_key: { account: ['client_id'] },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type PaychexPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The secret of your Paychex app. */
	key?: string;
	/** The API key of your Paychex app. */
	clientId?: string;

	hooks?: PaychexPlugin<PaychexPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PaychexContext = CorsairPluginContext<
	typeof PaychexSchema,
	PaychexPluginOptions,
	undefined,
	typeof paychexAuthConfig
>;
export type PaychexBoundEndpoints = BindEndpoints<typeof endpoints>;

export type PaychexPlugin<T extends PaychexPluginOptions> = CorsairPlugin<
	'paychex',
	typeof PaychexSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof paychexAuthConfig
>;

export { endpointSchemas as paychexEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function paychex<const T extends PaychexPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: PaychexPluginOptions & T = {} as PaychexPluginOptions & T,
): PaychexPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'paychex',
		authConfig: paychexAuthConfig,
		schema: PaychexSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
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
			ctx: KeyBuilderContext<PaychexPluginOptions, typeof paychexAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup. A stored value always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('paychex', 'api_key');
			const client_id =
				(await stored(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			if (!client_id) throw new AuthMissingError('paychex', 'client_id');
			return JSON.stringify({ key, client_id });
		},
	};
}
