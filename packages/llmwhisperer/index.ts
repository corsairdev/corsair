import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { tryGetStoredKey } from './client';
import { llmwhispererEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LlmwhispererSchema } from './schema';

export type LlmwhispererPluginOptions = {
	/** `managed_pricing` runs calls on Corsair's LLMWhisperer key, billed in Corsair credits. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** LLMWhisperer key, sent as `unstract-key`. */
	key?: string;
	/** Cloud origin. Defaults to the US host. EU is the eu-west host. */
	baseUrl?: string;
	hooks?: InternalLlmwhispererPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof llmwhispererEndpointsNested>;
};

export const llmwhispererAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LlmwhispererContext = CorsairPluginContext<
	typeof LlmwhispererSchema,
	LlmwhispererPluginOptions,
	undefined,
	typeof llmwhispererAuthConfig
>;

export type LlmwhispererKeyBuilderContext = KeyBuilderContext<
	LlmwhispererPluginOptions,
	typeof llmwhispererAuthConfig
>;

const ids = [
	'usage.get',
	'usage.stats',
	'whisper.start',
	'whisper.status',
	'whisper.detail',
	'whisper.text',
	'highlights.get',
	'webhooks.register',
	'webhooks.get',
	'webhooks.update',
	'webhooks.delete',
] as const;

export const llmwhispererEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof llmwhispererEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const llmwhispererEndpointMeta = {
	'usage.get': read('Read account page usage'),
	'usage.stats': read('Read page usage for one tag'),
	'whisper.start': destructive(
		'Start text extraction for a document URL; billed per converted page',
	),
	'whisper.status': read('Read extraction status'),
	'whisper.detail': read('Read extraction page counts'),
	'whisper.text': destructive(
		'Read extracted text; the cloud API returns it only once, then it is gone',
	),
	'highlights.get': read('Read line highlight boxes'),
	'webhooks.register': write('Register a conversion webhook'),
	'webhooks.get': read('Read a webhook URL'),
	'webhooks.update': write('Update a conversion webhook'),
	'webhooks.delete': destructive('Delete a conversion webhook'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof llmwhispererEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;
const llmwhispererManagedPricingCache = createManagedPricingCredentialCache();

export type BaseLlmwhispererPlugin<T extends LlmwhispererPluginOptions> =
	CorsairPlugin<
		'llmwhisperer',
		typeof LlmwhispererSchema,
		typeof llmwhispererEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof llmwhispererAuthConfig
	>;

export type InternalLlmwhispererPlugin =
	BaseLlmwhispererPlugin<LlmwhispererPluginOptions>;
export type ExternalLlmwhispererPlugin<T extends LlmwhispererPluginOptions> =
	BaseLlmwhispererPlugin<T>;

export function llmwhisperer<const T extends LlmwhispererPluginOptions>(
	incomingOptions: LlmwhispererPluginOptions &
		T = {} as LlmwhispererPluginOptions & T,
): ExternalLlmwhispererPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"llmwhisperer: `key` can't be used with authType 'managed_pricing', which runs on Corsair's LLMWhisperer key. Drop `key`, or use authType 'api_key' to call LLMWhisperer with your own key.",
		);
	}
	return {
		id: 'llmwhisperer',
		authConfig: llmwhispererAuthConfig,
		schema: LlmwhispererSchema,
		options,
		hooks: options.hooks,
		endpoints: llmwhispererEndpointsNested,
		webhooks: {},
		endpointMeta: llmwhispererEndpointMeta,
		endpointSchemas: llmwhispererEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: LlmwhispererKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The inline key belongs to the default tenant; a named tenant uses its own stored key.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key?.trim())
				return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'llmwhisperer',
					cache: llmwhispererManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('llmwhisperer', 'api_key');
		},
	} satisfies InternalLlmwhispererPlugin;
}
