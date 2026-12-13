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
	teamtailorEndpointMeta,
	teamtailorEndpointSchemas,
	teamtailorEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TeamtailorSchema } from './schema';
import { matchWebhook, webhookSchemas, webhooks } from './webhooks';

export const teamtailorAuthConfig = {
	api_key: { account: ['api_region', 'webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type TeamtailorPluginOptions = {
	authType?: 'api_key';
	/** Teamtailor API key. */
	key?: string;
	/** Set region to eu or na and store api_region with api_key. */
	region?: string;
	webhookHooks?: TeamtailorPlugin<TeamtailorPluginOptions>['webhookHooks'];
	hooks?: TeamtailorPlugin<TeamtailorPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof teamtailorEndpoints>;
};

export type TeamtailorContext = CorsairPluginContext<
	typeof TeamtailorSchema,
	TeamtailorPluginOptions,
	undefined,
	typeof teamtailorAuthConfig
>;
export type TeamtailorBoundEndpoints = BindEndpoints<
	typeof teamtailorEndpoints
>;

export type TeamtailorPlugin<T extends TeamtailorPluginOptions> = CorsairPlugin<
	'teamtailor',
	typeof TeamtailorSchema,
	typeof teamtailorEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof teamtailorAuthConfig
>;

export { teamtailorEndpointSchemas };

export function teamtailor<const T extends TeamtailorPluginOptions>(
	incoming: TeamtailorPluginOptions & T = {} as TeamtailorPluginOptions & T,
): TeamtailorPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'teamtailor',
		authConfig: teamtailorAuthConfig,
		schema: TeamtailorSchema,
		options,
		hooks: options.hooks,
		endpoints: teamtailorEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: teamtailorEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof teamtailorEndpoints
		>,
		endpointSchemas: teamtailorEndpointSchemas,
		pluginWebhookMatcher: matchWebhook,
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
				TeamtailorPluginOptions,
				typeof teamtailorAuthConfig
			>,
			source,
		) => {
			const secret = await storedValue(() => ctx.keys?.get_webhook_secret?.());
			if (source === 'webhook') return secret ?? '';
			if (source !== 'endpoint') return '';
			// Read the pair together so core uses one account snapshot. Never
			// combine a saved setting with the key of a configured account.
			const [savedRegion, savedPassword] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_region?.()),
				storedValue(() => ctx.keys?.get_api_key?.()),
			]);
			// The SDK permits explicit selection even without a key manager.
			// Only use factory credentials when it confirms default scope.
			const useOptions =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!secret &&
				!savedRegion &&
				!savedPassword;
			const region = useOptions ? options.region : savedRegion;
			const password = useOptions ? options.key : savedPassword;
			if (
				!region ||
				!password ||
				/[\r\n\x00:]/.test(region) ||
				/[\r\n\x00]/.test(password)
			)
				throw new AuthMissingError('teamtailor', 'api_key');
			return region + '\n' + password;
		},
	};
}

export {
	teamtailorEndpointInputSchemas,
	teamtailorEndpointOutputSchemas,
} from './endpoints/types';
