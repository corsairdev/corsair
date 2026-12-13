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

import {
	docupipeEndpointMeta,
	docupipeEndpointSchemas,
	docupipeEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DocuPipeSchema } from './schema';

import {
	docupipeWebhookSchemas,
	docupipeWebhooks,
	matchDocuPipeWebhook,
} from './webhooks';
export const docupipeAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DocuPipePluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: DocuPipePlugin<DocuPipePluginOptions>['webhookHooks'];
	hooks?: DocuPipePlugin<DocuPipePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof docupipeEndpoints>;
};

export type DocuPipeContext = CorsairPluginContext<
	typeof DocuPipeSchema,
	DocuPipePluginOptions,
	undefined,
	typeof docupipeAuthConfig
>;
export type DocuPipeBoundEndpoints = BindEndpoints<typeof docupipeEndpoints>;

export type DocuPipePlugin<T extends DocuPipePluginOptions> = CorsairPlugin<
	'docupipe',
	typeof DocuPipeSchema,
	typeof docupipeEndpoints,
	typeof docupipeWebhooks,
	T,
	'api_key',
	typeof docupipeAuthConfig
>;

export { docupipeEndpointSchemas };

export function docupipe<const T extends DocuPipePluginOptions>(
	incoming: DocuPipePluginOptions & T = {} as DocuPipePluginOptions & T,
): DocuPipePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'docupipe',
		authConfig: docupipeAuthConfig,
		schema: DocuPipeSchema,
		options,
		hooks: options.hooks,
		endpoints: docupipeEndpoints,
		webhooks: docupipeWebhooks,
		webhookSchemas: docupipeWebhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: docupipeEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof docupipeEndpoints
		>,
		endpointSchemas: docupipeEndpointSchemas,
		pluginWebhookMatcher: matchDocuPipeWebhook,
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
			ctx: KeyBuilderContext<DocuPipePluginOptions, typeof docupipeAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('docupipe', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('docupipe', 'api_key');
			return key;
		},
	};
}

export {
	docupipeEndpointInputSchemas,
	docupipeEndpointOutputSchemas,
} from './endpoints/types';
