import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { nocrmAuthConfig } from './auth';
import type { NocrmContext } from './context';
import { endpointsNested as routes } from './endpoints';
import { getSyncHelp, syncHelpMeta, syncHelpSchema } from './endpoints/mailbox';
import type { NocrmOperationName } from './endpoints/operations';
import { NOCRM_OPERATIONS } from './endpoints/operations';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NocrmSchema } from './schema';
import {
	matchNocrmWebhook,
	nocrmWebhookSchemas,
	nocrmWebhooksNested,
} from './webhooks';

export type { NocrmContext };
export { nocrmAuthConfig };
export type { NocrmOperationName } from './endpoints/operations';
export { NOCRM_OPERATIONS } from './endpoints/operations';
export type { NocrmInput, NocrmOutput } from './endpoints/run';
export type {
	NocrmEndpointInputs,
	NocrmEndpointOutputs,
} from './endpoints/types';
export { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
export {
	NOCRM_WEBHOOK_EVENTS,
	type NocrmWebhookEvent,
	NocrmWebhookEventSchema,
	nocrmSignature,
	verifyNocrmSignature,
} from './webhooks';

const endpointsNested = { ...routes, mailbox: { getSyncHelp } };

type Ops = typeof NOCRM_OPERATIONS;

const names = Object.keys(NOCRM_OPERATIONS) as NocrmOperationName[];

const routeSchemas = Object.fromEntries(
	names.map((name) => [
		name,
		{ input: EndpointInputSchemas[name], output: EndpointOutputSchemas[name] },
	]),
) as {
	[K in NocrmOperationName]: {
		input: Ops[K]['input'];
		output: Ops[K]['output'];
	};
};

export const endpointSchemas = {
	...routeSchemas,
	'mailbox.getSyncHelp': syncHelpSchema,
} satisfies RequiredPluginEndpointSchemas<typeof endpointsNested>;

const routeMeta = Object.fromEntries(
	names.map((name) => [
		name,
		{
			riskLevel: NOCRM_OPERATIONS[name].riskLevel,
			description: NOCRM_OPERATIONS[name].description,
		},
	]),
) as {
	[K in NocrmOperationName]: {
		riskLevel: Ops[K]['riskLevel'];
		description: string;
	};
};

const endpointMeta = {
	...routeMeta,
	'mailbox.getSyncHelp': syncHelpMeta,
} satisfies RequiredPluginEndpointMeta<typeof endpointsNested>;

const webhookSchemas =
	nocrmWebhookSchemas satisfies RequiredPluginWebhookSchemas<
		typeof nocrmWebhooksNested
	>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export type NocrmPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** Account subdomain (the <subdomain> in https://<subdomain>.nocrm.io). */
	subdomain?: string;
	/** Public partner key, for the partner-only routes (see NocrmContextOptions). */
	partnerKey?: string;
	hooks?: InternalNocrmPlugin['hooks'];
	webhookHooks?: InternalNocrmPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpointsNested>;
};

export type NocrmKeyBuilderContext = KeyBuilderContext<
	NocrmPluginOptions,
	typeof nocrmAuthConfig
>;

export type BaseNocrmPlugin<T extends NocrmPluginOptions> = CorsairPlugin<
	'nocrm',
	typeof NocrmSchema,
	typeof endpointsNested,
	typeof nocrmWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof nocrmAuthConfig
>;

export type InternalNocrmPlugin = BaseNocrmPlugin<NocrmPluginOptions>;
export type ExternalNocrmPlugin<T extends NocrmPluginOptions> =
	BaseNocrmPlugin<T>;

export function nocrm<const T extends NocrmPluginOptions>(
	incomingOptions: NocrmPluginOptions & T = {} as NocrmPluginOptions & T,
): ExternalNocrmPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'nocrm',
		authConfig: nocrmAuthConfig,
		schema: NocrmSchema,
		options,
		hooks: options.hooks,
		endpoints: endpointsNested,
		webhooks: nocrmWebhooksNested,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		pluginWebhookMatcher: matchNocrmWebhook,
		endpointMeta,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		// Webhook events are signed with the API key chosen for the webhook,
		// so the same key serves both sources.
		keyBuilder: async (ctx: NocrmKeyBuilderContext, source) => {
			if (options.key) return options.key;
			const key =
				ctx.authType === 'api_key' ? await ctx.keys.get_api_key() : null;
			if (!key) throw new AuthMissingError('nocrm', 'api_key');
			return key;
		},
	} satisfies InternalNocrmPlugin;
}
