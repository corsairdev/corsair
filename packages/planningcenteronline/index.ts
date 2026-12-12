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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	planningcenteronlineEndpointMeta as generatedEndpointMeta,
	planningcenteronlineEndpointSchemas,
	planningcenteronlineEndpointsNested,
} from './endpoints/catalog';
import type {
	PlanningCenterOnlineEndpointInputs,
	PlanningCenterOnlineEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PlanningCenterOnlineSchema } from './schema';
import {
	matchPlanningCenterOnline,
	matchPlanningCenterOnlineTenant,
	planningcenteronlineWebhookSchemas,
	planningcenteronlineWebhooks,
} from './webhooks';

const base = 'https://api.planningcenteronline.com';
const tokenUrl = base + '/oauth/token';

export type PlanningCenterOnlineScope =
	| 'api'
	| 'calendar'
	| 'check_ins'
	| 'giving'
	| 'groups'
	| 'people'
	| 'publishing'
	| 'registrations'
	| 'services';

type PlanningCenterOnlineEventHooks = NonNullable<
	NonNullable<
		NonNullable<InternalPlanningCenterOnlinePlugin['webhookHooks']>['events']
	>['received']
>;

export type PlanningCenterOnlinePluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** Register a Planning Center OAuth application and authorize the product scopes for your organization. */
	key?: string;
	/** OAuth scopes requested at connection time. Defaults to People. */
	scopes?: PlanningCenterOnlineScope[];
	webhookSigningKey?: string;
	webhookOrganizationId?: string;
	webhookHooks?: {
		events?: { received?: Pick<PlanningCenterOnlineEventHooks, 'after'> };
	};
	/**
	 * Override the Planning Center Online API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalPlanningCenterOnlinePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof planningcenteronlineEndpointsNested
	>;
};

/** OAuth and signed webhook settings for a connected organization. */
export const planningcenteronlineAuthConfig = {
	oauth_2: {
		account: ['webhook_signing_key', 'webhook_organization_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type PlanningCenterOnlineContext = CorsairPluginContext<
	typeof PlanningCenterOnlineSchema,
	PlanningCenterOnlinePluginOptions,
	undefined,
	typeof planningcenteronlineAuthConfig
>;

export type PlanningCenterOnlineKeyBuilderContext = KeyBuilderContext<
	PlanningCenterOnlinePluginOptions,
	typeof planningcenteronlineAuthConfig
>;

export type PlanningCenterOnlineBoundEndpoints = BindEndpoints<
	typeof planningcenteronlineEndpointsNested
>;

export type PlanningCenterOnlineEndpoints = {
	[Id in keyof PlanningCenterOnlineEndpointOutputs]: CorsairEndpoint<
		PlanningCenterOnlineContext,
		PlanningCenterOnlineEndpointInputs[Id],
		PlanningCenterOnlineEndpointOutputs[Id]
	>;
};

export { planningcenteronlineEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const planningcenteronlineEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof planningcenteronlineEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BasePlanningCenterOnlinePlugin<
	T extends PlanningCenterOnlinePluginOptions,
> = CorsairPlugin<
	'planningcenteronline',
	typeof PlanningCenterOnlineSchema,
	typeof planningcenteronlineEndpointsNested,
	typeof planningcenteronlineWebhooks,
	T,
	typeof defaultAuthType,
	typeof planningcenteronlineAuthConfig
>;

export type InternalPlanningCenterOnlinePlugin =
	BasePlanningCenterOnlinePlugin<PlanningCenterOnlinePluginOptions>;

export type ExternalPlanningCenterOnlinePlugin<
	T extends PlanningCenterOnlinePluginOptions,
> = BasePlanningCenterOnlinePlugin<T>;

export function planningcenteronline<
	const T extends PlanningCenterOnlinePluginOptions,
>(
	// Safe: every PlanningCenterOnlinePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PlanningCenterOnlinePluginOptions &
		T = {} as PlanningCenterOnlinePluginOptions & T,
): ExternalPlanningCenterOnlinePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'planningcenteronline',
		schema: PlanningCenterOnlineSchema,
		options: options,
		hooks: options.hooks,
		endpoints: planningcenteronlineEndpointsNested,
		webhooks: planningcenteronlineWebhooks,
		webhookSchemas: planningcenteronlineWebhookSchemas,
		webhookHooks: options.webhookHooks?.events?.received?.after
			? {
					events: {
						received: { after: options.webhookHooks.events.received.after },
					},
				}
			: undefined,
		oauthConfig: {
			providerName: 'Planning Center Online',
			authUrl: base + '/oauth/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: options.scopes ?? ['people'],
		},
		authConfig: planningcenteronlineAuthConfig,
		endpointMeta: planningcenteronlineEndpointMeta,
		endpointSchemas: planningcenteronlineEndpointSchemas,
		pluginWebhookMatcher: matchPlanningCenterOnline,
		pluginTenantWebhookMatcher: matchPlanningCenterOnlineTenant,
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
		keyBuilder: async (ctx: PlanningCenterOnlineKeyBuilderContext, source) => {
			const fallback = ctx.tenantId === 'default' ? options : undefined;
			if (source === 'webhook') {
				const [signingKey, organizationId] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_webhook_signing_key?.()),
					tryGetStoredKey(() => ctx.keys?.get_webhook_organization_id?.()),
				]);
				return JSON.stringify({
					signingKey: signingKey || fallback?.webhookSigningKey,
					organizationId: organizationId || fallback?.webhookOrganizationId,
				});
			}
			const storedAccess = await tryGetStoredKey(() =>
				ctx.keys?.get_access_token?.(),
			);
			const storedRefresh = await tryGetStoredKey(() =>
				ctx.keys?.get_refresh_token?.(),
			);
			if (ctx.keys && (storedAccess || storedRefresh)) {
				return getOAuthAccessToken(ctx, {
					plugin: 'planningcenteronline',
					tokenUrl,
					tokenAuthMethod: 'body',
					bodyFormat: 'json',
				});
			}
			if (fallback?.key) return fallback.key;
			throw new AuthMissingError('planningcenteronline', 'oauth_2');
		},
	} satisfies InternalPlanningCenterOnlinePlugin;
}

export {
	createPlanningCenterOnlineOperation,
	getPlanningCenterOnlineInputSchema,
	getPlanningCenterOnlineOutputSchema,
	PLANNINGCENTERONLINE_OPERATION_IDS,
} from './endpoints';
export type {
	PlanningCenterOnlineEndpointInputs,
	PlanningCenterOnlineEndpointOutputs,
	PlanningCenterOnlineJsonValue,
	PlanningCenterOnlineOperationId,
} from './endpoints/types';
export {
	PlanningCenterOnlineEndpointInputSchemas,
	PlanningCenterOnlineEndpointOutputSchemas,
} from './endpoints/types';
