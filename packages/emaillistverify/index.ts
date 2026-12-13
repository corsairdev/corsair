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

export const emaillistverifyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type EmailListVerifyPluginOptions = {
	authType?: 'api_key';
	/** API key for the unselected default account. */
	key?: string;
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
		{},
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
		webhooks: {},
		endpointMeta:
			emaillistverifyEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof emaillistverifyEndpoints
			>,
		endpointSchemas: emaillistverifyEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
