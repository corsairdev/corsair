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
import { RocketchatSchema } from './schema';

export const rocketchatAuthConfig = {
	api_key: { account: ['user_id', 'base_url'] as const },
} as const satisfies PluginAuthConfig;

export type RocketchatPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Personal access token. */
	key?: string;
	/** User ID shown with the token. */
	userId?: string;
	/** Address of the workspace. */
	baseUrl?: string;
	hooks?: RocketchatPlugin<RocketchatPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RocketchatContext = CorsairPluginContext<
	typeof RocketchatSchema,
	RocketchatPluginOptions,
	undefined,
	typeof rocketchatAuthConfig
>;
export type RocketchatBoundEndpoints = BindEndpoints<typeof endpoints>;
export type RocketchatPlugin<T extends RocketchatPluginOptions> = CorsairPlugin<
	'rocketchat',
	typeof RocketchatSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof rocketchatAuthConfig
>;

export { endpointSchemas as rocketchatEndpointSchemas };
export {
	rocketchatEndpointInputSchemas,
	rocketchatEndpointOutputSchemas,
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

export function rocketchat<const T extends RocketchatPluginOptions>(
	incoming: RocketchatPluginOptions & T = {} as RocketchatPluginOptions & T,
): RocketchatPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'rocketchat',
		authConfig: rocketchatAuthConfig,
		schema: RocketchatSchema,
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
				RocketchatPluginOptions,
				typeof rocketchatAuthConfig
			>,
			source,
		) => {
			// Options belong to the default connection only, never to another account.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			// Stored credentials are used together or not at all. Half of them is never completed from the options.
			const stored = {
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
				userId: await storedValue(() => ctx.keys?.get_user_id?.()),
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
			};
			const given: Partial<Record<keyof typeof stored, string>> = Object.values(
				stored,
			).some(Boolean)
				? stored
				: fallback
					? options
					: {};
			const { key } = given;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('rocketchat', 'api_key');
			const { userId } = given;
			if (!userId || /[^!-~]/.test(userId))
				throw new AuthMissingError('rocketchat', 'user_id');
			const { baseUrl } = given;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('rocketchat', 'base_url');
			return JSON.stringify({ key, userId, baseUrl });
		},
	};
}
