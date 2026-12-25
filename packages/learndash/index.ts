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
import { LearnDashSchema } from './schema';
export const learndashAuthConfig = {
	api_key: { account: ['username', 'site_url'] as const },
} as const satisfies PluginAuthConfig;

export type LearnDashPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	username?: string;
	siteUrl?: string;

	hooks?: LearnDashPlugin<LearnDashPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LearnDashContext = CorsairPluginContext<
	typeof LearnDashSchema,
	LearnDashPluginOptions,
	undefined,
	typeof learndashAuthConfig
>;
export type LearnDashBoundEndpoints = BindEndpoints<typeof endpoints>;
export type LearnDashPlugin<T extends LearnDashPluginOptions> = CorsairPlugin<
	'learndash',
	typeof LearnDashSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof learndashAuthConfig
>;

export { endpointSchemas as learndashEndpointSchemas };
export {
	learndashEndpointInputSchemas,
	learndashEndpointOutputSchemas,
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

export function learndash<const T extends LearnDashPluginOptions>(
	incoming: LearnDashPluginOptions & T = {} as LearnDashPluginOptions & T,
): LearnDashPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'learndash',
		authConfig: learndashAuthConfig,
		schema: LearnDashSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
				LearnDashPluginOptions,
				typeof learndashAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			// Application passwords are shown with spaces between the groups.
			if (!key?.trim() || /[^ -~]/.test(key))
				throw new AuthMissingError('learndash', 'api_key');
			const username =
				(await storedValue(() => ctx.keys?.get_username?.())) ??
				(fallback ? options.username : undefined);
			// A username can hold spaces and accents. Basic auth splits on the first colon.
			if (!username || /[:\x00-\x1f\x7f]/.test(username))
				throw new AuthMissingError('learndash', 'username');
			const siteUrl =
				(await storedValue(() => ctx.keys?.get_site_url?.())) ??
				(fallback ? options.siteUrl : undefined);
			if (!siteUrl || /[^!-~]/.test(siteUrl))
				throw new AuthMissingError('learndash', 'site_url');
			return JSON.stringify({ key, username, siteUrl });
		},
	};
}
