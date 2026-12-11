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
import { identifyCompany, storedKey } from './client';
import { PAYFIT_OAUTH_SCOPES } from './endpoints/auth-routes';
import {
	payfitEndpointMeta as generatedEndpointMeta,
	payfitEndpointSchemas,
	payfitEndpointsNested,
} from './endpoints/catalog';
import type {
	PayfitEndpointInputs,
	PayfitEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PayfitSchema } from './schema';
import {
	matchPayfit,
	matchPayfitCompany,
	payfitWebhookAuthorized,
	payfitWebhookSchemas,
	payfitWebhooks,
} from './webhooks';

export type PayfitPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** PayFit company access token for the default tenant. */
	key?: string;
	/** Scopes approved for this PayFit partner application. */
	scopes?: readonly string[];
	webhookHooks?: InternalPayfitPlugin['webhookHooks'];
	hooks?: InternalPayfitPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof payfitEndpointsNested>;
};

export const payfitAuthConfig = {
	oauth_2: { account: ['company_id'] as const },
} as const satisfies PluginAuthConfig;

export type PayfitContext = CorsairPluginContext<
	typeof PayfitSchema,
	PayfitPluginOptions,
	undefined,
	typeof payfitAuthConfig
>;

export type PayfitKeyBuilderContext = KeyBuilderContext<
	PayfitPluginOptions,
	typeof payfitAuthConfig
>;

export type PayfitBoundEndpoints = BindEndpoints<typeof payfitEndpointsNested>;

export type PayfitEndpoints = {
	[Id in keyof PayfitEndpointOutputs]: CorsairEndpoint<
		PayfitContext,
		PayfitEndpointInputs[Id],
		PayfitEndpointOutputs[Id]
	>;
};

export { payfitEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const payfitEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof payfitEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BasePayfitPlugin<T extends PayfitPluginOptions> = CorsairPlugin<
	'payfit',
	typeof PayfitSchema,
	typeof payfitEndpointsNested,
	typeof payfitWebhooks,
	T,
	typeof defaultAuthType,
	typeof payfitAuthConfig
>;

export type InternalPayfitPlugin = BasePayfitPlugin<PayfitPluginOptions>;

export type ExternalPayfitPlugin<T extends PayfitPluginOptions> =
	BasePayfitPlugin<T>;

type PayfitEventHooks = NonNullable<
	NonNullable<
		NonNullable<InternalPayfitPlugin['webhookHooks']>['payroll']
	>['run']
>;

function verifyBeforeHook(
	hooks?: PayfitEventHooks,
): PayfitEventHooks | undefined {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		before: (ctx, request) =>
			payfitWebhookAuthorized(ctx.key, request)
				? before(ctx, request)
				: { ctx, args: request, continue: true },
	};
}

export function payfit<const T extends PayfitPluginOptions>(
	// Safe: every PayfitPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PayfitPluginOptions & T = {} as PayfitPluginOptions & T,
): ExternalPayfitPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const hooks = options.webhookHooks;
	return {
		id: 'payfit',
		schema: PayfitSchema,
		options: options,
		hooks: options.hooks,
		endpoints: payfitEndpointsNested,
		webhooks: payfitWebhooks,
		webhookSchemas: payfitWebhookSchemas,
		webhookHooks: hooks
			? {
					integration: {
						activated: verifyBeforeHook(hooks.integration?.activated),
						deactivated: verifyBeforeHook(hooks.integration?.deactivated),
					},
					payroll: { run: verifyBeforeHook(hooks.payroll?.run) },
				}
			: undefined,
		authConfig: payfitAuthConfig,
		oauthConfig: {
			providerName: 'PayFit',
			authUrl: 'https://oauth.payfit.com/authorize',
			tokenUrl: 'https://oauth.payfit.com/token',
			scopes: [...(options.scopes ?? PAYFIT_OAUTH_SCOPES)],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		oauthWebhookTenantLinkResolver: (tokens) => {
			if (!tokens.access_token) throw new AuthMissingError('payfit', 'oauth_2');
			return identifyCompany(tokens.access_token);
		},
		endpointMeta: payfitEndpointMeta,
		endpointSchemas: payfitEndpointSchemas,
		pluginWebhookMatcher: matchPayfit,
		pluginTenantWebhookMatcher: matchPayfitCompany,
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
		keyBuilder: async (ctx: PayfitKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [company, secret] = await Promise.all([
					storedKey(() => ctx.keys.get_company_id()),
					storedKey(() => ctx.keys.get_webhook_signature()),
				]);
				return company && secret ? JSON.stringify([company, secret]) : '';
			}
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options.key : undefined;
			const stored =
				ctx.keys && (await storedKey(() => ctx.keys.get_access_token()));
			const token = stored || local;
			if (!token) throw new AuthMissingError('payfit', 'oauth_2');
			return token;
		},
	} satisfies InternalPayfitPlugin;
}

export {
	createPayfitOperation,
	getPayfitInputSchema,
	getPayfitOutputSchema,
	PAYFIT_OPERATION_IDS,
} from './endpoints';
export type {
	PayfitEndpointInputs,
	PayfitEndpointOutputs,
	PayfitJsonValue,
	PayfitOperationId,
} from './endpoints/types';
export {
	PayfitEndpointInputSchemas,
	PayfitEndpointOutputSchemas,
} from './endpoints/types';
