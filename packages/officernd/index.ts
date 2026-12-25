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
import { OfficeRnDSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const officerndAuthConfig = {
	api_key: { account: ['client_id', 'client_secret', 'org_slug'] as const },
} as const satisfies PluginAuthConfig;

export type OfficeRnDPluginOptions = {
	authType?: PickAuth<'api_key'>;
	clientId?: string;
	clientSecret?: string;
	orgSlug?: string;
	hooks?: OfficeRnDPlugin<OfficeRnDPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OfficeRnDContext = CorsairPluginContext<
	typeof OfficeRnDSchema,
	OfficeRnDPluginOptions,
	undefined,
	typeof officerndAuthConfig
>;
export type OfficeRnDBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OfficeRnDPlugin<T extends OfficeRnDPluginOptions> = CorsairPlugin<
	'officernd',
	typeof OfficeRnDSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof officerndAuthConfig
>;

export { endpointSchemas as officerndEndpointSchemas };
export {
	officerndEndpointInputSchemas,
	officerndEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function officernd<const T extends OfficeRnDPluginOptions>(
	incoming: OfficeRnDPluginOptions & T = {} as OfficeRnDPluginOptions & T,
): OfficeRnDPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'officernd',
		authConfig: officerndAuthConfig,
		schema: OfficeRnDSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as OfficeRnDPlugin<T>['webhookHooks'],
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
				OfficeRnDPluginOptions,
				typeof officerndAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('officernd', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('officernd', 'client_id');
			const clientSecret =
				(await storedValue(() => ctx.keys?.get_client_secret?.())) ??
				(fallback ? options.clientSecret : undefined);
			if (!clientSecret || /[^!-~]/.test(clientSecret))
				throw new AuthMissingError('officernd', 'client_secret');
			const orgSlug =
				(await storedValue(() => ctx.keys?.get_org_slug?.())) ??
				(fallback ? options.orgSlug : undefined);
			if (!orgSlug || /[^!-~]/.test(orgSlug))
				throw new AuthMissingError('officernd', 'org_slug');
			return JSON.stringify({ clientId, clientSecret, orgSlug });
		},
	};
}
