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
import { TeamworkDeskSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const teamworkdeskAuthConfig = {
	api_key: { account: ['site_name'] as const },
} as const satisfies PluginAuthConfig;

export type TeamworkDeskPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	site?: string;
	hooks?: TeamworkDeskPlugin<TeamworkDeskPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TeamworkDeskContext = CorsairPluginContext<
	typeof TeamworkDeskSchema,
	TeamworkDeskPluginOptions,
	undefined,
	typeof teamworkdeskAuthConfig
>;
export type TeamworkDeskBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TeamworkDeskPlugin<T extends TeamworkDeskPluginOptions> =
	CorsairPlugin<
		'teamworkdesk',
		typeof TeamworkDeskSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof teamworkdeskAuthConfig
	>;

export { endpointSchemas as teamworkdeskEndpointSchemas };
export {
	teamworkdeskEndpointInputSchemas,
	teamworkdeskEndpointOutputSchemas,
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

export function teamworkdesk<const T extends TeamworkDeskPluginOptions>(
	incoming: TeamworkDeskPluginOptions & T = {} as TeamworkDeskPluginOptions & T,
): TeamworkDeskPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'teamworkdesk',
		authConfig: teamworkdeskAuthConfig,
		schema: TeamworkDeskSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as TeamworkDeskPlugin<T>['webhookHooks'],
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
				TeamworkDeskPluginOptions,
				typeof teamworkdeskAuthConfig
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
					throw new AuthMissingError('teamworkdesk', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			// Asked for together, so they come from one read of the account and belong to each other.
			const values = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_site_name?.()),
			]);
			const stored = { key: values[0], site: values[1] };
			// Stored values and options are never mixed: options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { key, site } = inline ? options : stored;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('teamworkdesk', 'api_key');
			if (!site || /[^!-~]/.test(site))
				throw new AuthMissingError('teamworkdesk', 'site_name');
			return JSON.stringify({ key, site });
		},
	};
}
