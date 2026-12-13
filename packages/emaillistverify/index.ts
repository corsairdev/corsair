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
	emaillistverifyEndpointMeta,
	emaillistverifyEndpointSchemas,
	emaillistverifyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { EmailListVerifySchema } from './schema';
import { matches, webhookSchemas, webhooks } from './webhooks';

export const emaillistverifyAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type EmailListVerifyPluginOptions = {
	authType?: 'api_key';
	/** API key for the unselected default account. */
	key?: string;
	webhookHooks?: {
		schedules?: Partial<
			Record<
				keyof typeof webhooks.schedules,
				Pick<
					NonNullable<
						NonNullable<
							NonNullable<
								EmailListVerifyPlugin<EmailListVerifyPluginOptions>['webhookHooks']
							>['schedules']
						>['completed']
					>,
					'after'
				>
			>
		>;
	};
	hooks?: EmailListVerifyPlugin<EmailListVerifyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof emaillistverifyEndpoints>;
};

export type EmailListVerifyContext = CorsairPluginContext<
	typeof EmailListVerifySchema,
	EmailListVerifyPluginOptions,
	undefined,
	typeof emaillistverifyAuthConfig
>;
export type EmailListVerifyBoundEndpoints = BindEndpoints<
	typeof emaillistverifyEndpoints
>;

export type EmailListVerifyPlugin<T extends EmailListVerifyPluginOptions> =
	CorsairPlugin<
		'emaillistverify',
		typeof EmailListVerifySchema,
		typeof emaillistverifyEndpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof emaillistverifyAuthConfig
	>;

export { emaillistverifyEndpointSchemas };

export function emaillistverify<const T extends EmailListVerifyPluginOptions>(
	incoming: EmailListVerifyPluginOptions &
		T = {} as EmailListVerifyPluginOptions & T,
): EmailListVerifyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'emaillistverify',
		authConfig: emaillistverifyAuthConfig,
		schema: EmailListVerifySchema,
		options,
		hooks: options.hooks,
		endpoints: emaillistverifyEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: {
			schedules: {
				completed: { after: options.webhookHooks?.schedules?.completed?.after },
				skipped: { after: options.webhookHooks?.schedules?.skipped?.after },
				failed: { after: options.webhookHooks?.schedules?.failed?.after },
				test: { after: options.webhookHooks?.schedules?.test?.after },
			},
		},
		endpointMeta:
			emaillistverifyEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof emaillistverifyEndpoints
			>,
		endpointSchemas: emaillistverifyEndpointSchemas,
		pluginWebhookMatcher: matches,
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
				EmailListVerifyPluginOptions,
				typeof emaillistverifyAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			if (
				!saved &&
				((await storedValue(() => ctx.keys?.get_webhook_id?.())) ||
					(await storedValue(() => ctx.keys?.get_webhook_secret?.())))
			)
				throw new AuthMissingError('emaillistverify', 'api_key');
			// Older SDKs cannot distinguish an unnamed selection from default scope.
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\0]/.test(key))
				throw new AuthMissingError('emaillistverify', 'api_key');
			return key;
		},
	};
}

export {
	emaillistverifyEndpointInputSchemas,
	emaillistverifyEndpointOutputSchemas,
} from './endpoints/types';
