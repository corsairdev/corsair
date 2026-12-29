import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { SignrequestSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const signrequestAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SignrequestPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Signrequest API key. A stored account key takes precedence. */
	key?: string;
	/** The Signrequest signing secret for the default tenant. */
	webhookSecret?: string;
	hooks?: SignrequestPlugin<SignrequestPluginOptions>['hooks'];
	webhookHooks?: SignrequestPlugin<SignrequestPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SignrequestContext = CorsairPluginContext<
	typeof SignrequestSchema,
	SignrequestPluginOptions,
	undefined,
	typeof signrequestAuthConfig
>;
export type SignrequestBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SignrequestPlugin<T extends SignrequestPluginOptions> =
	CorsairPlugin<
		'signrequest',
		typeof SignrequestSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof signrequestAuthConfig
	>;

export { endpointSchemas as signrequestEndpointSchemas };
async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function signrequest<const T extends SignrequestPluginOptions>(
	incoming: SignrequestPluginOptions & T = {} as SignrequestPluginOptions & T,
): SignrequestPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'signrequest',
		authConfig: signrequestAuthConfig,
		schema: SignrequestSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
				SignrequestPluginOptions,
				typeof signrequestAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('signrequest', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('signrequest', 'api_key');
			return key;
		},
	};
}

export {
	signrequestEndpointInputSchemas,
	signrequestEndpointOutputSchemas,
} from './endpoints/types';
