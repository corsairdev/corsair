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
import { TeamupcalendarSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const teamupcalendarAuthConfig = {
	api_key: { account: ['calendar_key'] as const },
} as const satisfies PluginAuthConfig;

export type TeamupcalendarPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	calendarKey?: string;
	hooks?: TeamupcalendarPlugin<TeamupcalendarPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TeamupcalendarContext = CorsairPluginContext<
	typeof TeamupcalendarSchema,
	TeamupcalendarPluginOptions,
	undefined,
	typeof teamupcalendarAuthConfig
>;
export type TeamupcalendarBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TeamupcalendarPlugin<T extends TeamupcalendarPluginOptions> =
	CorsairPlugin<
		'teamupcalendar',
		typeof TeamupcalendarSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof teamupcalendarAuthConfig
	>;

export { endpointSchemas as teamupcalendarEndpointSchemas };
export {
	teamupcalendarEndpointInputSchemas,
	teamupcalendarEndpointOutputSchemas,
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

export function teamupcalendar<const T extends TeamupcalendarPluginOptions>(
	incoming: TeamupcalendarPluginOptions &
		T = {} as TeamupcalendarPluginOptions & T,
): TeamupcalendarPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'teamupcalendar',
		authConfig: teamupcalendarAuthConfig,
		schema: TeamupcalendarSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as TeamupcalendarPlugin<T>['webhookHooks'],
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
				TeamupcalendarPluginOptions,
				typeof teamupcalendarAuthConfig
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
					throw new AuthMissingError('teamupcalendar', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('teamupcalendar', 'api_key');
			const calendarKey =
				(await storedValue(() => ctx.keys?.get_calendar_key?.())) ??
				(fallback ? options.calendarKey : undefined);
			if (!calendarKey || /[^!-~]/.test(calendarKey))
				throw new AuthMissingError('teamupcalendar', 'calendar_key');
			return JSON.stringify({ key, calendarKey });
		},
	};
}
