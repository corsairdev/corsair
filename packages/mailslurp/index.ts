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
	mailslurpEndpointMeta,
	mailslurpEndpointSchemas,
	mailslurpEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MailSlurpSchema } from './schema';

import { match, webhookSchemas, webhooks } from './webhooks';
export const mailslurpAuthConfig = {
	api_key: { account: ['webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type MailSlurpPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: MailSlurpPlugin<MailSlurpPluginOptions>['hooks'];
	webhookHooks?: MailSlurpPlugin<MailSlurpPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mailslurpEndpoints>;
};

export type MailSlurpContext = CorsairPluginContext<
	typeof MailSlurpSchema,
	MailSlurpPluginOptions,
	undefined,
	typeof mailslurpAuthConfig
>;
export type MailSlurpBoundEndpoints = BindEndpoints<typeof mailslurpEndpoints>;

export type MailSlurpPlugin<T extends MailSlurpPluginOptions> = CorsairPlugin<
	'mailslurp',
	typeof MailSlurpSchema,
	typeof mailslurpEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof mailslurpAuthConfig
>;

export { mailslurpEndpointSchemas };

export function mailslurp<const T extends MailSlurpPluginOptions>(
	incoming: MailSlurpPluginOptions & T = {} as MailSlurpPluginOptions & T,
): MailSlurpPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mailslurp',
		authConfig: mailslurpAuthConfig,
		schema: MailSlurpSchema,
		options,
		hooks: options.hooks,
		endpoints: mailslurpEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: mailslurpEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mailslurpEndpoints
		>,
		endpointSchemas: mailslurpEndpointSchemas,
		pluginWebhookMatcher: match,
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
				MailSlurpPluginOptions,
				typeof mailslurpAuthConfig
			>,
			source,
		) => {
			if (source === 'webhook') {
				try {
					return (await ctx.keys?.get_api_key?.()) ?? '';
				} catch {
					return '';
				}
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
				throw new AuthMissingError('mailslurp', 'api_key');
			return key;
		},
	};
}

export {
	mailslurpEndpointInputSchemas,
	mailslurpEndpointOutputSchemas,
} from './endpoints/types';
