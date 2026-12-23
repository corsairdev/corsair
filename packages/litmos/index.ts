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
	litmosEndpointMeta as generatedEndpointMeta,
	litmosEndpointSchemas,
	litmosEndpointsNested,
} from './endpoints/catalog';
import type {
	LitmosEndpointInputs,
	LitmosEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LitmosSchema } from './schema';
import {
	authorizeLitmosWebhook,
	cleanLitmosEvent,
	litmosTenantMatcher,
	litmosWebhookMatcher,
	litmosWebhookSchemas,
	litmosWebhooks,
} from './webhooks';

export type LitmosPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key for an active Litmos Account Owner. */
	key?: string;
	/**
	 * Litmos account region for the default tenant.
	 */
	region?: 'us' | 'eu' | 'au';
	webhookSecret?: string;
	webhookClientId?: string;
	webhookHooks?: InternalLitmosPlugin['webhookHooks'];
	hooks?: InternalLitmosPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof litmosEndpointsNested>;
};

/** One API key per connected account, sent in the `apikey` header. */
export const litmosAuthConfig = {
	api_key: { account: ['region', 'webhook_secret', 'webhook_client_id'] },
} as const satisfies PluginAuthConfig;

export type LitmosContext = CorsairPluginContext<
	typeof LitmosSchema,
	LitmosPluginOptions,
	undefined,
	typeof litmosAuthConfig
>;

export type LitmosKeyBuilderContext = KeyBuilderContext<
	LitmosPluginOptions,
	typeof litmosAuthConfig
>;

export type LitmosBoundEndpoints = BindEndpoints<typeof litmosEndpointsNested>;

export type LitmosEndpoints = {
	[Id in keyof LitmosEndpointOutputs]: CorsairEndpoint<
		LitmosContext,
		LitmosEndpointInputs[Id],
		LitmosEndpointOutputs[Id]
	>;
};

export { litmosEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const litmosEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof litmosEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLitmosPlugin<T extends LitmosPluginOptions> = CorsairPlugin<
	'litmos',
	typeof LitmosSchema,
	typeof litmosEndpointsNested,
	typeof litmosWebhooks,
	T,
	typeof defaultAuthType,
	typeof litmosAuthConfig
>;

export type InternalLitmosPlugin = BaseLitmosPlugin<LitmosPluginOptions>;

export type ExternalLitmosPlugin<T extends LitmosPluginOptions> =
	BaseLitmosPlugin<T>;

function authenticatedHooks(hooks: InternalLitmosPlugin['webhookHooks']) {
	if (!hooks) return undefined;
	const guard = <T extends { before?: unknown }>(
		hook: T | undefined,
		topic: Parameters<typeof cleanLitmosEvent>[1],
	) => {
		const before = hook?.before;
		if (typeof before !== 'function') return hook;
		return {
			...hook,
			before: async (
				ctx: LitmosContext,
				request: import('corsair/core').WebhookRequest,
			) =>
				(await authorizeLitmosWebhook(ctx, request)) &&
				cleanLitmosEvent(request, topic)
					? before(ctx, request)
					: { ctx, args: request, continue: true },
		};
	};
	return {
		achievements: {
			earned: guard(hooks.achievements?.earned, 'achievements.earned'),
		},
		sessions: {
			changed: guard(hooks.sessions?.changed, 'sessions.changed'),
			registrationChanged: guard(
				hooks.sessions?.registrationChanged,
				'sessions.registrationChanged',
			),
		},
		eLearning: {
			processed: guard(hooks.eLearning?.processed, 'eLearning.processed'),
		},
		learners: {
			overdue: guard(hooks.learners?.overdue, 'learners.overdue'),
			notCompliant: guard(
				hooks.learners?.notCompliant,
				'learners.notCompliant',
			),
		},
	} as InternalLitmosPlugin['webhookHooks'];
}

export function litmos<const T extends LitmosPluginOptions>(
	// Safe: every LitmosPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LitmosPluginOptions & T = {} as LitmosPluginOptions & T,
): ExternalLitmosPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'litmos',
		schema: LitmosSchema,
		options: options,
		hooks: options.hooks,
		endpoints: litmosEndpointsNested,
		webhooks: litmosWebhooks,
		webhookSchemas: litmosWebhookSchemas,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		authConfig: litmosAuthConfig,
		endpointMeta: litmosEndpointMeta,
		endpointSchemas: litmosEndpointSchemas,
		pluginWebhookMatcher: litmosWebhookMatcher,
		pluginTenantWebhookMatcher: litmosTenantMatcher,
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
		keyBuilder: async (ctx: LitmosKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('litmos', 'api_key');
			return key;
		},
	} satisfies InternalLitmosPlugin;
}

export {
	createLitmosOperation,
	getLitmosInputSchema,
	getLitmosOutputSchema,
	LITMOS_OPERATION_IDS,
} from './endpoints';
export type {
	LitmosEndpointInputs,
	LitmosEndpointOutputs,
	LitmosJsonValue,
	LitmosOperationId,
} from './endpoints/types';
export {
	LitmosEndpointInputSchemas,
	LitmosEndpointOutputSchemas,
} from './endpoints/types';
