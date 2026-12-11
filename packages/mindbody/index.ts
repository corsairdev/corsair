import type {
	BindEndpoints,
	CorsairEndpoint,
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
import { tryGetStoredKey } from './client';
import {
	mindbodyEndpointMeta as generatedEndpointMeta,
	mindbodyEndpointSchemas,
	mindbodyEndpointsNested,
} from './endpoints/catalog';
import type {
	MindbodyEndpointInputs,
	MindbodyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MindbodySchema } from './schema';
import {
	matchMindbodyTenantWebhook,
	matchMindbodyWebhook,
	mindbodyWebhookSchemas,
	mindbodyWebhooksNested,
} from './webhooks';

export type MindbodyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Mindbody API key (developer portal > API Credentials), sent in the `Api-Key` header with the site id in `SiteId`. */
	key?: string;
	/**
	 * The business's Mindbody site id (`-99` is the sandbox), sent in the
	 * `SiteId` header. Default tenant only; a stored `site_id` wins.
	 */
	siteId?: string;
	/**
	 * A staff login at the site, exchanged for a staff user token (client,
	 * sale and staff data need one). Default tenant only, with
	 * `staffPassword`; a stored `staff_username` and `staff_password` win.
	 */
	staffUsername?: string;
	/** The password of `staffUsername`. Default tenant only. */
	staffPassword?: string;
	/**
	 * The developer account's webhook signing keys (each subscription's
	 * messageSignatureKey), separated by spaces. Integration level: a Mindbody
	 * subscription belongs to the developer account and signs the events of
	 * every linked business, so every tenant checks these keys (unlike `key`,
	 * which serves the default tenant only). webhookSubscriptions.create also
	 * stores the key it gets on the tenant that called it.
	 */
	webhookSecret?: string;
	hooks?: InternalMindbodyPlugin['hooks'];
	webhookHooks?: InternalMindbodyPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mindbodyEndpointsNested>;
};

/**
 * The developer account's API key per connected business, with the business's
 * site id (also the webhook routing key) and an optional staff login.
 */
export const mindbodyAuthConfig = {
	api_key: {
		account: ['site_id', 'staff_username', 'staff_password'] as const,
	},
} as const satisfies PluginAuthConfig;

export type MindbodyContext = CorsairPluginContext<
	typeof MindbodySchema,
	MindbodyPluginOptions,
	undefined,
	typeof mindbodyAuthConfig
>;

export type MindbodyKeyBuilderContext = KeyBuilderContext<
	MindbodyPluginOptions,
	typeof mindbodyAuthConfig
>;

export type MindbodyBoundEndpoints = BindEndpoints<
	typeof mindbodyEndpointsNested
>;

export type MindbodyEndpoints = {
	[Id in keyof MindbodyEndpointOutputs]: CorsairEndpoint<
		MindbodyContext,
		MindbodyEndpointInputs[Id],
		MindbodyEndpointOutputs[Id]
	>;
};

export { mindbodyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const mindbodyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof mindbodyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMindbodyPlugin<T extends MindbodyPluginOptions> = CorsairPlugin<
	'mindbody',
	typeof MindbodySchema,
	typeof mindbodyEndpointsNested,
	typeof mindbodyWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof mindbodyAuthConfig
>;

export type InternalMindbodyPlugin = BaseMindbodyPlugin<MindbodyPluginOptions>;

export type ExternalMindbodyPlugin<T extends MindbodyPluginOptions> =
	BaseMindbodyPlugin<T>;

export function mindbody<const T extends MindbodyPluginOptions>(
	// Safe: every MindbodyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MindbodyPluginOptions & T = {} as MindbodyPluginOptions & T,
): ExternalMindbodyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mindbody',
		schema: MindbodySchema,
		options: options,
		hooks: options.hooks,
		endpoints: mindbodyEndpointsNested,
		webhooks: mindbodyWebhooksNested,
		webhookSchemas: mindbodyWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: mindbodyAuthConfig,
		endpointMeta: mindbodyEndpointMeta,
		endpointSchemas: mindbodyEndpointSchemas,
		pluginWebhookMatcher: matchMindbodyWebhook,
		pluginTenantWebhookMatcher: matchMindbodyTenantWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: MindbodyKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				// One signing key per subscription. A subscription signs the events of
				// every business on the developer account, so the option's keys are
				// integration level and checked for every tenant; the tenant adds the
				// keys webhookSubscriptions.create stored on it.
				const keys = [
					options.webhookSecret,
					await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()),
				];
				return keys.filter(Boolean).join(' ');
			}
			if (source !== 'endpoint') return '';

			// The key, the site and the staff login are read together and bound into
			// one value, so the transport never pairs one tenant's key with another's
			// site. A stored site wins over the option, and one that differs from it is
			// refused. A missing key or site throws AuthMissingError here, where core
			// asks the tenant to connect.
			const [storedKey, storedSite, storedUser, storedPassword] =
				await Promise.all([
					local?.key
						? undefined
						: tryGetStoredKey(() => ctx.keys?.get_api_key()),
					tryGetStoredKey(() => ctx.keys?.get_site_id?.()),
					tryGetStoredKey(() => ctx.keys?.get_staff_username?.()),
					tryGetStoredKey(() => ctx.keys?.get_staff_password?.()),
				]);
			const key = local?.key ?? storedKey;
			const optionSite = local?.siteId?.trim();
			const site = storedSite?.trim();
			// Webhook routing compares the stored text exactly with a delivery's
			// siteId (a whole number), so a stored site must already be in that form.
			if (site && !/^(?:0|-?[1-9]\d{0,11})$/.test(storedSite ?? '')) {
				throw new Error(
					'Invalid stored Mindbody site_id: store the whole number Mindbody shows, with no spaces or leading zeros (-99 is the sandbox); webhook routing compares it exactly',
				);
			}
			if (site && optionSite && site !== optionSite) {
				throw new Error('Mindbody credential belongs to a different site');
			}
			const siteId = site || optionSite;
			if (!key || !siteId) {
				throw new AuthMissingError('mindbody', 'api_key');
			}
			const login =
				storedUser && storedPassword
					? { staffUsername: storedUser, staffPassword: storedPassword }
					: local?.staffUsername && local.staffPassword
						? {
								staffUsername: local.staffUsername,
								staffPassword: local.staffPassword,
							}
						: {};
			return JSON.stringify({ key, siteId, ...login });
		},
	} satisfies InternalMindbodyPlugin;
}

export {
	clearMindbodyStaffTokens,
	credentialOf,
	MINDBODY_PUSH_API_BASE,
} from './client';
export {
	createMindbodyOperation,
	getMindbodyInputSchema,
	getMindbodyOutputSchema,
	MINDBODY_OPERATION_IDS,
} from './endpoints';
export type {
	MindbodyEndpointInputs,
	MindbodyEndpointOutputs,
	MindbodyJsonValue,
	MindbodyOperationId,
} from './endpoints/types';
export {
	MindbodyEndpointInputSchemas,
	MindbodyEndpointOutputSchemas,
} from './endpoints/types';
export {
	MINDBODY_EVENTS,
	type MindbodyEventId,
	mindbodyEventIdOf,
	mindbodyWebhookKeys,
	verifyMindbodySignature,
} from './webhooks';
