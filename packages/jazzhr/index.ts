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
	jazzhrEndpointMeta as generatedEndpointMeta,
	jazzhrEndpointSchemas,
	jazzhrEndpointsNested,
} from './endpoints/catalog';
import type {
	JazzhrEndpointInputs,
	JazzhrEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JazzhrSchema } from './schema';
import {
	authorizeJazzhrWebhook,
	jazzhrTenantMatcher,
	jazzhrWebhookMatcher,
	jazzhrWebhookSchemas,
	jazzhrWebhooks,
} from './webhooks';

export type JazzhrPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from Settings → Integrations in JazzHR. */
	key?: string;
	/** Candidate Export signing secret for the default tenant. */
	webhookSecret?: string;
	/** Client ID in the default tenant's webhook callback URL. */
	webhookClientId?: string;
	webhookHooks?: InternalJazzhrPlugin['webhookHooks'];
	hooks?: InternalJazzhrPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jazzhrEndpointsNested>;
};

/** One API key per connected account, sent in the `apikey` query parameter. */
export const jazzhrAuthConfig = {
	api_key: { account: ['webhook_secret', 'webhook_client_id'] },
} as const satisfies PluginAuthConfig;

export type JazzhrContext = CorsairPluginContext<
	typeof JazzhrSchema,
	JazzhrPluginOptions,
	undefined,
	typeof jazzhrAuthConfig
>;

export type JazzhrKeyBuilderContext = KeyBuilderContext<
	JazzhrPluginOptions,
	typeof jazzhrAuthConfig
>;

export type JazzhrBoundEndpoints = BindEndpoints<typeof jazzhrEndpointsNested>;

export type JazzhrEndpoints = {
	[Id in keyof JazzhrEndpointOutputs]: CorsairEndpoint<
		JazzhrContext,
		JazzhrEndpointInputs[Id],
		JazzhrEndpointOutputs[Id]
	>;
};

export { jazzhrEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const jazzhrEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof jazzhrEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseJazzhrPlugin<T extends JazzhrPluginOptions> = CorsairPlugin<
	'jazzhr',
	typeof JazzhrSchema,
	typeof jazzhrEndpointsNested,
	typeof jazzhrWebhooks,
	T,
	typeof defaultAuthType,
	typeof jazzhrAuthConfig
>;

export type InternalJazzhrPlugin = BaseJazzhrPlugin<JazzhrPluginOptions>;

export type ExternalJazzhrPlugin<T extends JazzhrPluginOptions> =
	BaseJazzhrPlugin<T>;

type CandidateHooks = NonNullable<
	NonNullable<InternalJazzhrPlugin['webhookHooks']>['candidateExports']
>;
function authenticatedHooks(hooks: InternalJazzhrPlugin['webhookHooks']) {
	if (!hooks?.candidateExports) return hooks;
	const exported = hooks.candidateExports.exported;
	const verify = hooks.candidateExports.verify;
	const exportBefore = exported?.before;
	const verifyBefore = verify?.before;
	return {
		candidateExports: {
			exported: exportBefore
				? {
						...exported,
						before: async (ctx, args) =>
							(await authorizeJazzhrWebhook(ctx, args))
								? exportBefore(ctx, args)
								: { ctx, args, continue: true },
					}
				: exported,
			verify: verifyBefore
				? {
						...verify,
						before: async (ctx, args) =>
							(await authorizeJazzhrWebhook(ctx, args))
								? verifyBefore(ctx, args)
								: { ctx, args, continue: true },
					}
				: verify,
		} satisfies CandidateHooks,
	};
}

export function jazzhr<const T extends JazzhrPluginOptions>(
	// Safe: every JazzhrPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: JazzhrPluginOptions & T = {} as JazzhrPluginOptions & T,
): ExternalJazzhrPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'jazzhr',
		schema: JazzhrSchema,
		options: options,
		hooks: options.hooks,
		endpoints: jazzhrEndpointsNested,
		webhooks: jazzhrWebhooks,
		webhookSchemas: jazzhrWebhookSchemas,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		authConfig: jazzhrAuthConfig,
		endpointMeta: jazzhrEndpointMeta,
		endpointSchemas: jazzhrEndpointSchemas,
		pluginWebhookMatcher: jazzhrWebhookMatcher,
		pluginTenantWebhookMatcher: jazzhrTenantMatcher,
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
		keyBuilder: async (ctx: JazzhrKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key =
				storedKey ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('jazzhr', 'api_key');
			return key;
		},
	} satisfies InternalJazzhrPlugin;
}

export {
	createJazzhrOperation,
	getJazzhrInputSchema,
	getJazzhrOutputSchema,
	JAZZHR_OPERATION_IDS,
} from './endpoints';
export type {
	JazzhrEndpointInputs,
	JazzhrEndpointOutputs,
	JazzhrJsonValue,
	JazzhrOperationId,
} from './endpoints/types';
export {
	JazzhrEndpointInputSchemas,
	JazzhrEndpointOutputSchemas,
} from './endpoints/types';
