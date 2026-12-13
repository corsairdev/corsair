import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { storedValue } from './client';
import {
	formcraftsEndpointMeta,
	formcraftsEndpointSchemas,
	formcraftsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FormcraftsSchema } from './schema';
import { matchWebhook, webhookSchemas, webhooks } from './webhooks';

export const formcraftsAuthConfig = {
	api_key: { account: ['webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type FormcraftsPluginOptions = {
	authType?: 'api_key';
	/** Formcrafts API key for the default tenant. */
	key?: string;
	webhookHooks?: FormcraftsPlugin<FormcraftsPluginOptions>['webhookHooks'];
	hooks?: FormcraftsPlugin<FormcraftsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof formcraftsEndpoints>;
};

export type FormcraftsContext = CorsairPluginContext<
	typeof FormcraftsSchema,
	FormcraftsPluginOptions,
	undefined,
	typeof formcraftsAuthConfig
>;
export type FormcraftsBoundEndpoints = BindEndpoints<
	typeof formcraftsEndpoints
>;

export type FormcraftsPlugin<T extends FormcraftsPluginOptions> = CorsairPlugin<
	'formcrafts',
	typeof FormcraftsSchema,
	typeof formcraftsEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof formcraftsAuthConfig
>;

export { formcraftsEndpointSchemas };

export function formcrafts<const T extends FormcraftsPluginOptions>(
	incoming: FormcraftsPluginOptions & T = {} as FormcraftsPluginOptions & T,
): FormcraftsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'formcrafts',
		authConfig: formcraftsAuthConfig,
		schema: FormcraftsSchema,
		options,
		hooks: options.hooks,
		endpoints: formcraftsEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: formcraftsEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof formcraftsEndpoints
		>,
		endpointSchemas: formcraftsEndpointSchemas,
		pluginWebhookMatcher: matchWebhook,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				FormcraftsPluginOptions,
				typeof formcraftsAuthConfig
			>,
			source,
		) => {
			const secret = await storedValue(() => ctx.keys?.get_webhook_secret?.());
			if (source === 'webhook') return secret ?? '';
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!secret
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('formcrafts', 'api_key');
			return key;
		},
	};
}

export {
	formcraftsEndpointInputSchemas,
	formcraftsEndpointOutputSchemas,
} from './endpoints/types';
