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
	mailercheckEndpointMeta,
	mailercheckEndpointSchemas,
	mailercheckEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MailerCheckSchema } from './schema';

export const mailercheckAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MailerCheckPluginOptions = {
	authType?: 'api_key';
	/** API key for the unselected default account. */
	key?: string;
	hooks?: MailerCheckPlugin<MailerCheckPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mailercheckEndpoints>;
};

export type MailerCheckContext = CorsairPluginContext<
	typeof MailerCheckSchema,
	MailerCheckPluginOptions,
	undefined,
	typeof mailercheckAuthConfig
>;
export type MailerCheckBoundEndpoints = BindEndpoints<
	typeof mailercheckEndpoints
>;

export type MailerCheckPlugin<T extends MailerCheckPluginOptions> =
	CorsairPlugin<
		'mailercheck',
		typeof MailerCheckSchema,
		typeof mailercheckEndpoints,
		{},
		T,
		'api_key',
		typeof mailercheckAuthConfig
	>;

export { mailercheckEndpointSchemas };

export function mailercheck<const T extends MailerCheckPluginOptions>(
	incoming: MailerCheckPluginOptions & T = {} as MailerCheckPluginOptions & T,
): MailerCheckPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mailercheck',
		authConfig: mailercheckAuthConfig,
		schema: MailerCheckSchema,
		options,
		hooks: options.hooks,
		endpoints: mailercheckEndpoints,
		webhooks: {},
		endpointMeta: mailercheckEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mailercheckEndpoints
		>,
		endpointSchemas: mailercheckEndpointSchemas,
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
				MailerCheckPluginOptions,
				typeof mailercheckAuthConfig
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
				throw new AuthMissingError('mailercheck', 'api_key');
			return key;
		},
	};
}

export {
	mailercheckEndpointInputSchemas,
	mailercheckEndpointOutputSchemas,
} from './endpoints/types';
