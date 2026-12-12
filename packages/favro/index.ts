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
import { canUseDefaults, storedValue } from './client';
import {
	favroEndpointMeta,
	favroEndpointSchemas,
	favroEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FavroSchema } from './schema';
import {
	favroWebhookSchemas,
	favroWebhooks,
	matchFavroTenant,
	matchFavroWebhook,
} from './webhooks';

export const favroAuthConfig = {
	api_key: {
		account: [
			'api_email',
			'organization_id',
			'callback_url',
			'hook_secret',
		] as const,
	},
} as const satisfies PluginAuthConfig;

type FavroHooks = NonNullable<FavroPlugin<FavroPluginOptions>['webhookHooks']>;
type AfterHooks<Node> = {
	[Event in keyof Node]?: Pick<
		NonNullable<Node[Event]>,
		Extract<'after', keyof NonNullable<Node[Event]>>
	>;
};
type FavroWebhookHooks = {
	[Group in keyof FavroHooks]?: AfterHooks<NonNullable<FavroHooks[Group]>>;
};

export type FavroPluginOptions = {
	authType?: 'api_key';
	/** An Favro administrator API key. */
	key?: string;
	/** Email address associated with the API token for the default tenant. */
	email?: string;
	organizationId?: string;
	callbackUrl?: string;
	webhookSecret?: string;
	webhookHooks?: FavroWebhookHooks;
	hooks?: FavroPlugin<FavroPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof favroEndpoints>;
};

export type FavroContext = CorsairPluginContext<
	typeof FavroSchema,
	FavroPluginOptions,
	undefined,
	typeof favroAuthConfig
>;
export type FavroBoundEndpoints = BindEndpoints<typeof favroEndpoints>;

export type FavroPlugin<T extends FavroPluginOptions> = CorsairPlugin<
	'favro',
	typeof FavroSchema,
	typeof favroEndpoints,
	typeof favroWebhooks,
	T,
	'api_key',
	typeof favroAuthConfig
>;

export { favroEndpointSchemas };

export function favro<const T extends FavroPluginOptions>(
	incoming: FavroPluginOptions & T = {} as FavroPluginOptions & T,
): FavroPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'favro',
		authConfig: favroAuthConfig,
		schema: FavroSchema,
		options,
		hooks: options.hooks,
		endpoints: favroEndpoints,
		webhooks: favroWebhooks,
		webhookSchemas: favroWebhookSchemas,
		webhookHooks: options.webhookHooks,
		pluginTenantWebhookMatcher: matchFavroTenant,
		endpointMeta: favroEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof favroEndpoints
		>,
		endpointSchemas: favroEndpointSchemas,
		pluginWebhookMatcher: matchFavroWebhook,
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
			ctx: KeyBuilderContext<FavroPluginOptions, typeof favroAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') {
				const saved = await storedValue(() => ctx.keys?.get_hook_secret?.());
				return (
					saved ||
					(canUseDefaults(ctx) ? options.webhookSecret : undefined) ||
					''
				);
			}
			const [key, email, organizationId] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_api_email?.()),
				storedValue(() => ctx.keys?.get_organization_id?.()),
			]);
			if (key && email) return key;
			// Do not combine a partial stored connection with another login.
			if (
				!key &&
				!email &&
				!organizationId &&
				canUseDefaults(ctx) &&
				options.key &&
				options.email
			)
				return options.key;
			throw new AuthMissingError('favro', 'api_key');
		},
	};
}

export {
	favroEndpointInputSchemas,
	favroEndpointOutputSchemas,
} from './endpoints/types';
