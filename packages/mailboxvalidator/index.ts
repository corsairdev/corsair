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
	mailboxvalidatorEndpointMeta as generatedEndpointMeta,
	mailboxvalidatorEndpointSchemas,
	mailboxvalidatorEndpointsNested,
} from './endpoints/catalog';
import type {
	MailboxvalidatorEndpointInputs,
	MailboxvalidatorEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MailboxvalidatorSchema } from './schema';

export type MailboxvalidatorPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Copy the MailboxValidator API key from your account dashboard. */
	key?: string;
	/**
	 * Override the MailboxValidator API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalMailboxvalidatorPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mailboxvalidatorEndpointsNested>;
};

/** One API key per connected account, sent in the `key` query parameter. */
export const mailboxvalidatorAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MailboxvalidatorContext = CorsairPluginContext<
	typeof MailboxvalidatorSchema,
	MailboxvalidatorPluginOptions,
	undefined,
	typeof mailboxvalidatorAuthConfig
>;

export type MailboxvalidatorKeyBuilderContext = KeyBuilderContext<
	MailboxvalidatorPluginOptions,
	typeof mailboxvalidatorAuthConfig
>;

export type MailboxvalidatorBoundEndpoints = BindEndpoints<
	typeof mailboxvalidatorEndpointsNested
>;

export type MailboxvalidatorEndpoints = {
	[Id in keyof MailboxvalidatorEndpointOutputs]: CorsairEndpoint<
		MailboxvalidatorContext,
		MailboxvalidatorEndpointInputs[Id],
		MailboxvalidatorEndpointOutputs[Id]
	>;
};

export { mailboxvalidatorEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const mailboxvalidatorEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof mailboxvalidatorEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMailboxvalidatorPlugin<
	T extends MailboxvalidatorPluginOptions,
> = CorsairPlugin<
	'mailboxvalidator',
	typeof MailboxvalidatorSchema,
	typeof mailboxvalidatorEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof mailboxvalidatorAuthConfig
>;

export type InternalMailboxvalidatorPlugin =
	BaseMailboxvalidatorPlugin<MailboxvalidatorPluginOptions>;

export type ExternalMailboxvalidatorPlugin<
	T extends MailboxvalidatorPluginOptions,
> = BaseMailboxvalidatorPlugin<T>;

export function mailboxvalidator<const T extends MailboxvalidatorPluginOptions>(
	// Safe: every MailboxvalidatorPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MailboxvalidatorPluginOptions &
		T = {} as MailboxvalidatorPluginOptions & T,
): ExternalMailboxvalidatorPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mailboxvalidator',
		schema: MailboxvalidatorSchema,
		options: options,
		hooks: options.hooks,
		endpoints: mailboxvalidatorEndpointsNested,
		webhooks: {},
		authConfig: mailboxvalidatorAuthConfig,
		endpointMeta: mailboxvalidatorEndpointMeta,
		endpointSchemas: mailboxvalidatorEndpointSchemas,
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
		keyBuilder: async (ctx: MailboxvalidatorKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (!ctx.keys && ctx.tenantId === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('mailboxvalidator', 'api_key');
			return storedKey;
		},
	} satisfies InternalMailboxvalidatorPlugin;
}

export {
	createMailboxvalidatorOperation,
	getMailboxvalidatorInputSchema,
	getMailboxvalidatorOutputSchema,
	MAILBOXVALIDATOR_OPERATION_IDS,
} from './endpoints';
export type {
	MailboxvalidatorEndpointInputs,
	MailboxvalidatorEndpointOutputs,
	MailboxvalidatorJsonValue,
	MailboxvalidatorOperationId,
} from './endpoints/types';
export {
	MailboxvalidatorEndpointInputSchemas,
	MailboxvalidatorEndpointOutputSchemas,
} from './endpoints/types';
