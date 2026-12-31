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
import { decodeCredential, tryGetStoredKey } from './client';
import {
	expensifyEndpointSchemas,
	expensifyEndpointsNested,
	expensifyEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ExpensifyEndpointInputs,
	ExpensifyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ExpensifySchema } from './schema';

export type ExpensifyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Integration Server partner user ID. */
	partnerUserID?: string;
	/** Integration Server partner user secret. */
	partnerUserSecret?: string;
	/** Access token for Expensify's approved partner OAuth flow. */
	authToken?: string;
	hooks?: InternalExpensifyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof expensifyEndpointsNested>;
};

/**
 * `api_key` holds the partner user secret, `partner_user_id` the ID that goes
 * with it. A connection saved before the two had their own fields holds both,
 * or an OAuth token, as JSON in `api_key`.
 */
export const expensifyAuthConfig = {
	api_key: { account: ['partner_user_id'] as const },
} as const satisfies PluginAuthConfig;

export type ExpensifyContext = CorsairPluginContext<
	typeof ExpensifySchema,
	ExpensifyPluginOptions,
	undefined,
	typeof expensifyAuthConfig
>;

export type ExpensifyKeyBuilderContext = KeyBuilderContext<
	ExpensifyPluginOptions,
	typeof expensifyAuthConfig
>;

export type ExpensifyBoundEndpoints = BindEndpoints<
	typeof expensifyEndpointsNested
>;

export type ExpensifyEndpoints = {
	[Id in keyof ExpensifyEndpointOutputs]: CorsairEndpoint<
		ExpensifyContext,
		ExpensifyEndpointInputs[Id],
		ExpensifyEndpointOutputs[Id]
	>;
};

export { expensifyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const expensifyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof expensifyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseExpensifyPlugin<T extends ExpensifyPluginOptions> =
	CorsairPlugin<
		'expensify',
		typeof ExpensifySchema,
		typeof expensifyEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof expensifyAuthConfig
	>;

export type InternalExpensifyPlugin =
	BaseExpensifyPlugin<ExpensifyPluginOptions>;

export type ExternalExpensifyPlugin<T extends ExpensifyPluginOptions> =
	BaseExpensifyPlugin<T>;

export function expensify<const T extends ExpensifyPluginOptions>(
	// Safe: every ExpensifyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ExpensifyPluginOptions & T = {} as ExpensifyPluginOptions &
		T,
): ExternalExpensifyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'expensify',
		schema: ExpensifySchema,
		options: options,
		hooks: options.hooks,
		endpoints: expensifyEndpointsNested,
		webhooks: {},
		authConfig: expensifyAuthConfig,
		endpointMeta: expensifyEndpointMeta,
		endpointSchemas: expensifyEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: ExpensifyKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const saved = await tryGetStoredKey(async () => ctx.keys?.get_api_key());
			if (saved?.trimStart().startsWith('{'))
				return JSON.stringify(decodeCredential(saved));
			if (saved) {
				const savedID = await tryGetStoredKey(async () =>
					ctx.keys?.get_partner_user_id(),
				);
				// Never complete a saved secret with the ID from the options: they
				// belong to different accounts.
				if (!savedID) throw new AuthMissingError('expensify', 'api_key');
				return JSON.stringify({
					partnerUserID: savedID,
					partnerUserSecret: saved,
				});
			}
			if (ctx.tenantId !== 'default')
				throw new AuthMissingError('expensify', 'api_key');
			const { authToken, partnerUserID, partnerUserSecret } = options;
			if (authToken) return JSON.stringify({ authToken });
			if (!partnerUserID || !partnerUserSecret)
				throw new AuthMissingError('expensify', 'api_key');
			return JSON.stringify({ partnerUserID, partnerUserSecret });
		},
	} satisfies InternalExpensifyPlugin;
}

export {
	createExpensifyOperation,
	EXPENSIFY_OPERATION_IDS,
	getExpensifyInputSchema,
	getExpensifyOutputSchema,
} from './endpoints';
export type {
	ExpensifyEndpointInputs,
	ExpensifyEndpointOutputs,
	ExpensifyJsonValue,
	ExpensifyOperationId,
} from './endpoints/types';
export {
	ExpensifyEndpointInputSchemas,
	ExpensifyEndpointOutputSchemas,
} from './endpoints/types';
