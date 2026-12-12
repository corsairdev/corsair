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
import type { IroncladBoundKeySnapshot } from './client';
import { ironcladBoundKeyMatches, tryGetStoredKey } from './client';
import {
	ironcladEndpointMeta as generatedEndpointMeta,
	ironcladEndpointSchemas,
	ironcladEndpointsNested,
} from './endpoints/catalog';
import type {
	IroncladEndpointInputs,
	IroncladEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { IroncladSchema } from './schema';
import {
	ironcladWebhookSchemas,
	ironcladWebhooks,
	matchIroncladTenant,
	matchIroncladWebhook,
} from './webhooks';

export type IroncladPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An Ironclad OAuth bearer token or supported API token. */
	key?: string;
	/** Ironclad production or demo region for the default connection. */
	apiOrigin?: string;

	hooks?: InternalIroncladPlugin['hooks'];
	webhookHooks?: InternalIroncladPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ironcladEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const ironcladAuthConfig = {
	api_key: { account: ['company_id', 'api_origin'] as const },
} as const satisfies PluginAuthConfig;

export type IroncladContext = CorsairPluginContext<
	typeof IroncladSchema,
	IroncladPluginOptions,
	undefined,
	typeof ironcladAuthConfig
> &
	IroncladBoundKeySnapshot;

export type IroncladKeyBuilderContext = KeyBuilderContext<
	IroncladPluginOptions,
	typeof ironcladAuthConfig
>;

export type IroncladBoundEndpoints = BindEndpoints<
	typeof ironcladEndpointsNested
>;

export type IroncladEndpoints = {
	[Id in keyof IroncladEndpointOutputs]: CorsairEndpoint<
		IroncladContext,
		IroncladEndpointInputs[Id],
		IroncladEndpointOutputs[Id]
	>;
};

export { ironcladEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const ironcladEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof ironcladEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseIroncladPlugin<T extends IroncladPluginOptions> = CorsairPlugin<
	'ironclad',
	typeof IroncladSchema,
	typeof ironcladEndpointsNested,
	typeof ironcladWebhooks,
	T,
	typeof defaultAuthType,
	typeof ironcladAuthConfig
>;

export type InternalIroncladPlugin = BaseIroncladPlugin<IroncladPluginOptions>;

export type ExternalIroncladPlugin<T extends IroncladPluginOptions> =
	BaseIroncladPlugin<T>;

export function ironclad<const T extends IroncladPluginOptions>(
	// Safe: every IroncladPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: IroncladPluginOptions & T = {} as IroncladPluginOptions & T,
): ExternalIroncladPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'ironclad',
		schema: IroncladSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: ironcladEndpointsNested,
		webhooks: ironcladWebhooks,
		webhookSchemas: ironcladWebhookSchemas,
		authConfig: ironcladAuthConfig,
		endpointMeta: ironcladEndpointMeta,
		endpointSchemas: ironcladEndpointSchemas,
		pluginWebhookMatcher: matchIroncladWebhook,
		pluginTenantWebhookMatcher: matchIroncladTenant,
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
		keyBuilder: async (ctx: IroncladKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [companyId, publicKey] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_company_id?.()),
					tryGetStoredKey(() => ctx.keys?.get_webhook_signature?.()),
				]);
				return companyId && publicKey
					? JSON.stringify({ companyId, publicKey })
					: '';
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const selectedKey =
				storedKey ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!selectedKey) throw new AuthMissingError('ironclad', 'api_key');
			Object.assign(ctx, {
				[ironcladBoundKeyMatches]: (current: string | undefined) =>
					current === selectedKey,
			});
			return selectedKey;
		},
	} satisfies InternalIroncladPlugin;
}

export {
	createIroncladOperation,
	getIroncladInputSchema,
	getIroncladOutputSchema,
	IRONCLAD_OPERATION_IDS,
} from './endpoints';
export type {
	IroncladEndpointInputs,
	IroncladEndpointOutputs,
	IroncladJsonValue,
	IroncladOperationId,
} from './endpoints/types';
export {
	IroncladEndpointInputSchemas,
	IroncladEndpointOutputSchemas,
} from './endpoints/types';
