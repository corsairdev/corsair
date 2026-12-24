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
import { TextmagicSchema } from './schema';

export const textmagicAuthConfig = {
	api_key: { account: ['username'] as const },
} as const satisfies PluginAuthConfig;

export type TextmagicPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Textmagic username. */
	username?: string;
	/** API v2 key. */
	key?: string;
	hooks?: TextmagicPlugin<TextmagicPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TextmagicContext = CorsairPluginContext<
	typeof TextmagicSchema,
	TextmagicPluginOptions,
	undefined,
	typeof textmagicAuthConfig
>;
export type TextmagicBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TextmagicPlugin<T extends TextmagicPluginOptions> = CorsairPlugin<
	'textmagic',
	typeof TextmagicSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof textmagicAuthConfig
>;

export { endpointSchemas as textmagicEndpointSchemas };
export {
	textmagicEndpointInputSchemas,
	textmagicEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function textmagic<const T extends TextmagicPluginOptions>(
	incoming: TextmagicPluginOptions & T = {} as TextmagicPluginOptions & T,
): TextmagicPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'textmagic',
		authConfig: textmagicAuthConfig,
		schema: TextmagicSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
		pluginWebhookMatcher: () => false,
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
			ctx: KeyBuilderContext<
				TextmagicPluginOptions,
				typeof textmagicAuthConfig
			>,
			source,
		) => {
			// Options belong to the default connection only, never to another account.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			// Stored credentials are used together or not at all. Half of them is never completed from the options.
			const stored = {
				username: await storedValue(() => ctx.keys?.get_username?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			const given: Partial<Record<keyof typeof stored, string>> = Object.values(
				stored,
			).some(Boolean)
				? stored
				: fallback
					? options
					: {};
			const { username } = given;
			if (!username || /[^!-~]/.test(username))
				throw new AuthMissingError('textmagic', 'username');
			const { key } = given;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('textmagic', 'api_key');
			return JSON.stringify({ username, key });
		},
	};
}
