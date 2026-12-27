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

import type { Store } from './auth';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { YotpoSchema } from './schema';
export const yotpoAuthConfig = {
	api_key: {
		account: ['store_id', 'loyalty_guid', 'loyalty_api_key'] as const,
	},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type YotpoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The API secret of the store. */
	key?: string;
	/** The store ID, also called app key. */
	storeId?: string;
	/** Only for loyalty: the GUID in the Loyalty settings. */
	loyaltyGuid?: string;
	/** Only for loyalty: the API key in the Loyalty settings. */
	loyaltyApiKey?: string;

	hooks?: YotpoPlugin<YotpoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type YotpoContext = CorsairPluginContext<
	typeof YotpoSchema,
	YotpoPluginOptions,
	undefined,
	typeof yotpoAuthConfig
>;
export type YotpoBoundEndpoints = BindEndpoints<typeof endpoints>;

export type YotpoPlugin<T extends YotpoPluginOptions> = CorsairPlugin<
	'yotpo',
	typeof YotpoSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof yotpoAuthConfig
>;

export { endpointSchemas as yotpoEndpointSchemas };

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

export function yotpo<const T extends YotpoPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: YotpoPluginOptions & T = {} as YotpoPluginOptions & T,
): YotpoPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'yotpo',
		authConfig: yotpoAuthConfig,
		schema: YotpoSchema,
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
			ctx: KeyBuilderContext<YotpoPluginOptions, typeof yotpoAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup. A saved account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const saved = {
				key: await stored(() => ctx.keys?.get_api_key?.()),
				storeId: await stored(() => ctx.keys?.get_store_id?.()),
				loyaltyGuid: await stored(() => ctx.keys?.get_loyalty_guid?.()),
				loyaltyApiKey: await stored(() => ctx.keys?.get_loyalty_api_key?.()),
			};
			// Saved values and options are never mixed: options count only when nothing is saved.
			const inline = fallback && Object.values(saved).every((value) => !value);
			const { key, storeId, loyaltyGuid, loyaltyApiKey } = inline
				? options
				: saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('yotpo', 'api_key');
			if (!storeId || !/^[\w-]+$/.test(storeId))
				throw new AuthMissingError('yotpo', 'store_id');
			for (const value of [loyaltyGuid, loyaltyApiKey])
				if (value && /[^!-~]/.test(value))
					throw new AuthMissingError('yotpo', 'loyalty_api_key');
			return JSON.stringify({
				secret: key,
				storeId,
				loyaltyGuid,
				loyaltyKey: loyaltyApiKey,
			} satisfies Store);
		},
	};
}
