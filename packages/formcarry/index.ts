import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { FormcarryContext } from './context';
import {
	formcarryEndpointMeta,
	formcarryEndpointSchemas,
	formcarryEndpointsNested,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FormcarrySchema } from './schema';
import {
	formcarryWebhookSchemas,
	formcarryWebhooks,
	isFormcarryWebhook,
} from './webhooks';

export type { FormcarryContext };
export { formcarryEndpointSchemas };

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const formcarryAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type FormcarryPluginOptions = {
	authType?: PickAuth<'api_key'>;
	webhookHooks?: InternalFormcarryPlugin['webhookHooks'];
	hooks?: InternalFormcarryPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof formcarryEndpointsNested>;
};

export type FormcarryKeyBuilderContext =
	KeyBuilderContext<FormcarryPluginOptions>;

export type BaseFormcarryPlugin<T extends FormcarryPluginOptions> =
	CorsairPlugin<
		'formcarry',
		typeof FormcarrySchema,
		typeof formcarryEndpointsNested,
		typeof formcarryWebhooks,
		T,
		typeof defaultAuthType
	>;

export type InternalFormcarryPlugin =
	BaseFormcarryPlugin<FormcarryPluginOptions>;
export type ExternalFormcarryPlugin<T extends FormcarryPluginOptions> =
	BaseFormcarryPlugin<T>;

export function formcarry<const T extends FormcarryPluginOptions>(
	incomingOptions: FormcarryPluginOptions & T = {} as FormcarryPluginOptions &
		T,
): ExternalFormcarryPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'formcarry',
		authConfig: formcarryAuthConfig,
		schema: FormcarrySchema,
		options,
		hooks: options.hooks,
		endpoints: formcarryEndpointsNested,
		webhooks: formcarryWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: formcarryWebhookSchemas,
		pluginWebhookMatcher: isFormcarryWebhook,
		endpointMeta: formcarryEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof formcarryEndpointsNested
		>,
		endpointSchemas:
			formcarryEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof formcarryEndpointsNested
			>,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: FormcarryKeyBuilderContext, source) => {
			if (source === 'webhook')
				return (await ctx.keys.get_webhook_signature()) ?? '';
			if (ctx.meteredOperationId === 'health.check') return '';
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('formcarry', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('formcarry', 'api_key');
			return '';
		},
	} satisfies InternalFormcarryPlugin;
}
