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
import { tryGetStoredKey } from './client';
import type { OpnFormWebhookSigning } from './connection';
import { webhookSettings } from './connection';
import {
	opnformEndpointMeta as generatedEndpointMeta,
	opnformEndpointSchemas,
	opnformEndpointsNested,
} from './endpoints/catalog';
import type {
	OpnFormEndpointInputs,
	OpnFormEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OpnFormSchema } from './schema';
import {
	matchOpnFormTenant,
	matchOpnFormWebhook,
	opnformWebhookSchemas,
	opnformWebhooks,
} from './webhooks';

export type OpnFormPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An OpnForm personal access token with the abilities for the selected operations. */
	key?: string;
	/** HTTPS origin for the default self-hosted account. */
	apiOrigin?: string;
	/** Default tenant's signing settings indexed by numeric form ID. */
	webhookSigning?: OpnFormWebhookSigning;
	webhookHooks?: {
		events?: {
			submissionCreated?: Pick<
				NonNullable<
					NonNullable<
						NonNullable<InternalOpnFormPlugin['webhookHooks']>['events']
					>['submissionCreated']
				>,
				'after'
			>;
		};
	};
	hooks?: InternalOpnFormPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof opnformEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const opnformAuthConfig = {
	api_key: {
		account: ['api_origin', 'webhook_form_id', 'webhook_signing'] as const,
	},
} as const satisfies PluginAuthConfig;

export type OpnFormContext = CorsairPluginContext<
	typeof OpnFormSchema,
	OpnFormPluginOptions,
	undefined,
	typeof opnformAuthConfig
>;

export type OpnFormKeyBuilderContext = KeyBuilderContext<
	OpnFormPluginOptions,
	typeof opnformAuthConfig
>;

export type OpnFormBoundEndpoints = BindEndpoints<
	typeof opnformEndpointsNested
>;

export type OpnFormEndpoints = {
	[Id in keyof OpnFormEndpointOutputs]: CorsairEndpoint<
		OpnFormContext,
		OpnFormEndpointInputs[Id],
		OpnFormEndpointOutputs[Id]
	>;
};

export { opnformEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const opnformEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof opnformEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseOpnFormPlugin<T extends OpnFormPluginOptions> = CorsairPlugin<
	'opnform',
	typeof OpnFormSchema,
	typeof opnformEndpointsNested,
	typeof opnformWebhooks,
	T,
	typeof defaultAuthType,
	typeof opnformAuthConfig
>;

export type InternalOpnFormPlugin = BaseOpnFormPlugin<OpnFormPluginOptions>;

export type ExternalOpnFormPlugin<T extends OpnFormPluginOptions> =
	BaseOpnFormPlugin<T>;

export function opnform<const T extends OpnFormPluginOptions>(
	// Safe: every OpnFormPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: OpnFormPluginOptions & T = {} as OpnFormPluginOptions & T,
): ExternalOpnFormPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'opnform',
		schema: OpnFormSchema,
		options: options,
		hooks: options.hooks,
		endpoints: opnformEndpointsNested,
		webhooks: opnformWebhooks,
		webhookSchemas: opnformWebhookSchemas,
		webhookHooks: {
			events: {
				submissionCreated: {
					after: options.webhookHooks?.events?.submissionCreated?.after,
				},
			},
		},
		authConfig: opnformAuthConfig,
		endpointMeta: opnformEndpointMeta,
		endpointSchemas: opnformEndpointSchemas,
		pluginWebhookMatcher: matchOpnFormWebhook,
		pluginTenantWebhookMatcher: matchOpnFormTenant,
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
		keyBuilder: async (ctx: OpnFormKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const settings = await webhookSettings(ctx);
				return JSON.stringify(
					Object.fromEntries(
						Object.entries(settings).map(([form, config]) => [
							form,
							config.secret,
						]),
					),
				);
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			return (
				stored || (ctx.tenantId === 'default' ? options.key : undefined) || ''
			);
		},
	} satisfies InternalOpnFormPlugin;
}

export {
	createOpnFormOperation,
	getOpnFormInputSchema,
	getOpnFormOutputSchema,
	OPNFORM_OPERATION_IDS,
} from './endpoints';
export type {
	OpnFormEndpointInputs,
	OpnFormEndpointOutputs,
	OpnFormJsonValue,
	OpnFormOperationId,
} from './endpoints/types';
export {
	OpnFormEndpointInputSchemas,
	OpnFormEndpointOutputSchemas,
} from './endpoints/types';
