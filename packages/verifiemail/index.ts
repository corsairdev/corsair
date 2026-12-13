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
	verifiemailEndpointMeta,
	verifiemailEndpointSchemas,
	verifiemailEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { VerifiEmailSchema } from './schema';

export const verifiemailAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type VerifiEmailPluginOptions = {
	authType?: 'api_key';
	/** API key for the unselected default account. */
	key?: string;
	hooks?: VerifiEmailPlugin<VerifiEmailPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof verifiemailEndpoints>;
};

export type VerifiEmailContext = CorsairPluginContext<
	typeof VerifiEmailSchema,
	VerifiEmailPluginOptions,
	undefined,
	typeof verifiemailAuthConfig
>;
export type VerifiEmailBoundEndpoints = BindEndpoints<
	typeof verifiemailEndpoints
>;

export type VerifiEmailPlugin<T extends VerifiEmailPluginOptions> =
	CorsairPlugin<
		'verifiemail',
		typeof VerifiEmailSchema,
		typeof verifiemailEndpoints,
		{},
		T,
		'api_key',
		typeof verifiemailAuthConfig
	>;

export { verifiemailEndpointSchemas };

export function verifiemail<const T extends VerifiEmailPluginOptions>(
	incoming: VerifiEmailPluginOptions & T = {} as VerifiEmailPluginOptions & T,
): VerifiEmailPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'verifiemail',
		authConfig: verifiemailAuthConfig,
		schema: VerifiEmailSchema,
		options,
		hooks: options.hooks,
		endpoints: verifiemailEndpoints,
		webhooks: {},
		endpointMeta: verifiemailEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof verifiemailEndpoints
		>,
		endpointSchemas: verifiemailEndpointSchemas,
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
				VerifiEmailPluginOptions,
				typeof verifiemailAuthConfig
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
				throw new AuthMissingError('verifiemail', 'api_key');
			return key;
		},
	};
}

export {
	verifiemailEndpointInputSchemas,
	verifiemailEndpointOutputSchemas,
} from './endpoints/types';
