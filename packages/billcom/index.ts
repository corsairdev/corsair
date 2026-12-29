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
import type { BillcomAuthOptions } from './auth';
import {
	billcomAccountFields,
	billcomRouteAuth,
	resolveBillcomCredential,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	billcomEndpointSchemas,
	billcomEndpointsNested,
	billcomEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import { billcomOperations } from './endpoints/manifest';
import type {
	BillcomEndpointInputs,
	BillcomEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BillcomSchema } from './schema';
import {
	billcomWebhookSchemas,
	billcomWebhooks,
	matchBillcomTenant,
	matchBillcomWebhook,
} from './webhooks';

export type BillcomPluginOptions = BillcomAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/**
	 * A proxy in front of BILL's gateway (default tenant only). Left out, the
	 * account's environment picks gateway.prod.bill.com or gateway.stage.bill.com.
	 */
	baseUrl?: string;
	/**
	 * A webhook subscription's securityKey, for the default tenant. Left out,
	 * the plugin reads the keys stored on the account (webhookSubscriptions.create
	 * and rotateSecurityKey store them).
	 */
	webhookSecret?: string;
	hooks?: InternalBillcomPlugin['hooks'];
	webhookHooks?: InternalBillcomPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof billcomEndpointsNested>;
};

/**
 * `api_key` is the BILL developer app's client secret; the app's `client_id`
 * and the `environment` (sandbox or production) sit beside it. The webhooks
 * API does not take OAuth, so it reads `dev_key`, `username`, `password` and
 * `organization_id` (a developer-key session), or `spend_api_token` for
 * Spend & Expense events. `spend_company_id` routes Spend & Expense
 * notifications to the account; AP/AR ones route by `organization_id`.
 */
export const billcomAuthConfig = {
	api_key: {
		account: billcomAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type BillcomContext = CorsairPluginContext<
	typeof BillcomSchema,
	BillcomPluginOptions,
	undefined,
	typeof billcomAuthConfig
>;

export type BillcomKeyBuilderContext = KeyBuilderContext<
	BillcomPluginOptions,
	typeof billcomAuthConfig
>;

export type BillcomBoundEndpoints = BindEndpoints<
	typeof billcomEndpointsNested
>;

export type BillcomEndpoints = {
	[Id in keyof BillcomEndpointOutputs]: CorsairEndpoint<
		BillcomContext,
		BillcomEndpointInputs[Id],
		BillcomEndpointOutputs[Id]
	>;
};

export { billcomEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const billcomEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof billcomEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBillcomPlugin<T extends BillcomPluginOptions> = CorsairPlugin<
	'billcom',
	typeof BillcomSchema,
	typeof billcomEndpointsNested,
	typeof billcomWebhooks,
	T,
	typeof defaultAuthType,
	typeof billcomAuthConfig
>;

export type InternalBillcomPlugin = BaseBillcomPlugin<BillcomPluginOptions>;

export type ExternalBillcomPlugin<T extends BillcomPluginOptions> =
	BaseBillcomPlugin<T>;

const read = (getter?: () => Promise<string | null | undefined>) =>
	tryGetStoredKey(async () => getter?.());

export function billcom<const T extends BillcomPluginOptions>(
	// Safe: every BillcomPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BillcomPluginOptions & T = {} as BillcomPluginOptions & T,
): ExternalBillcomPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'billcom',
		schema: BillcomSchema,
		options: options,
		hooks: options.hooks,
		endpoints: billcomEndpointsNested,
		webhooks: billcomWebhooks,
		webhookSchemas: billcomWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: billcomAuthConfig,
		endpointMeta: billcomEndpointMeta,
		endpointSchemas: billcomEndpointSchemas,
		pluginWebhookMatcher: matchBillcomWebhook,
		pluginTenantWebhookMatcher: matchBillcomTenant,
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
		keyBuilder: async (ctx: BillcomKeyBuilderContext, source) => {
			const tenant = ctx.tenantId ?? 'default';
			// Options configure the default tenant only (rule 13).
			const local = tenant === 'default' ? options : undefined;
			if (source === 'webhook') {
				if (local?.webhookSecret?.trim()) return local.webhookSecret.trim();
				const stored = await read(ctx.keys?.get_webhook_signature);
				if (!stored?.trim()) {
					throw new AuthMissingError('billcom', 'webhook_signature');
				}
				return stored;
			}
			if (source !== 'endpoint') return '';
			// Each route takes its own credential (auth.ts BILLCOM_ROUTE_AUTH):
			// mint only that one. A webhooks API route's credential depends on the
			// call's events (AP/AR or Spend & Expense), which the key builder
			// can't see: it checks one exists and the operation mints it. A call
			// made outside an operation takes OAuth.
			const operation = billcomOperations.find(
				(entry) => entry.id === ctx.meteredOperationId,
			);
			const auth = operation
				? billcomRouteAuth(operation.method, operation.path)
				: 'oauth';
			return JSON.stringify(
				await resolveBillcomCredential(
					tenant,
					local,
					ctx.keys,
					{ auth, defer: auth === 'events' },
					read,
				),
			);
		},
	} satisfies InternalBillcomPlugin;
}

export {
	BILLCOM_OPERATION_IDS,
	createBillcomOperation,
	getBillcomInputSchema,
	getBillcomOutputSchema,
} from './endpoints';
export type {
	BillcomEndpointInputs,
	BillcomEndpointOutputs,
	BillcomJsonValue,
	BillcomOperationId,
} from './endpoints/types';
export {
	BillcomEndpointInputSchemas,
	BillcomEndpointOutputSchemas,
} from './endpoints/types';
export type { BillcomEvent } from './webhooks';
export { BILLCOM_EVENTS } from './webhooks';
