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
import { EngagebaySchema } from './schema';
export const engagebayAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type EngagebayPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: EngagebayPlugin<EngagebayPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type EngagebayContext = CorsairPluginContext<
	typeof EngagebaySchema,
	EngagebayPluginOptions,
	undefined,
	typeof engagebayAuthConfig
>;
export type EngagebayBoundEndpoints = BindEndpoints<typeof endpoints>;

export type EngagebayPlugin<T extends EngagebayPluginOptions> = CorsairPlugin<
	'engagebay',
	typeof EngagebaySchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof engagebayAuthConfig
>;

export { endpointSchemas as engagebayEndpointSchemas };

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

export function engagebay<const T extends EngagebayPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: EngagebayPluginOptions & T = {} as EngagebayPluginOptions & T,
): EngagebayPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'engagebay',
		authConfig: engagebayAuthConfig,
		schema: EngagebaySchema,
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
			ctx: KeyBuilderContext<
				EngagebayPluginOptions,
				typeof engagebayAuthConfig
			>,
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
				throw new AuthMissingError('engagebay', 'api_key');
			return key;
		},
	};
}
