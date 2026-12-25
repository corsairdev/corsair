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
import { UscreenSchema } from './schema';
export const uscreenAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type UscreenPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: UscreenPlugin<UscreenPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type UscreenContext = CorsairPluginContext<
	typeof UscreenSchema,
	UscreenPluginOptions,
	undefined,
	typeof uscreenAuthConfig
>;
export type UscreenBoundEndpoints = BindEndpoints<typeof endpoints>;

export type UscreenPlugin<T extends UscreenPluginOptions> = CorsairPlugin<
	'uscreen',
	typeof UscreenSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof uscreenAuthConfig
>;

export { endpointSchemas as uscreenEndpointSchemas };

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

export function uscreen<const T extends UscreenPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: UscreenPluginOptions & T = {} as UscreenPluginOptions & T,
): UscreenPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'uscreen',
		authConfig: uscreenAuthConfig,
		schema: UscreenSchema,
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
			ctx: KeyBuilderContext<UscreenPluginOptions, typeof uscreenAuthConfig>,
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
				throw new AuthMissingError('uscreen', 'api_key');
			return key;
		},
	};
}
