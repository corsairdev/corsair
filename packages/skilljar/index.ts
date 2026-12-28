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
import { SkilljarSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const skilljarAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SkilljarPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: SkilljarPlugin<SkilljarPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SkilljarContext = CorsairPluginContext<
	typeof SkilljarSchema,
	SkilljarPluginOptions,
	undefined,
	typeof skilljarAuthConfig
>;
export type SkilljarBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SkilljarPlugin<T extends SkilljarPluginOptions> = CorsairPlugin<
	'skilljar',
	typeof SkilljarSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof skilljarAuthConfig
>;

export { endpointSchemas as skilljarEndpointSchemas };
export {
	skilljarEndpointInputSchemas,
	skilljarEndpointOutputSchemas,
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

export function skilljar<const T extends SkilljarPluginOptions>(
	incoming: SkilljarPluginOptions & T = {} as SkilljarPluginOptions & T,
): SkilljarPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'skilljar',
		authConfig: skilljarAuthConfig,
		schema: SkilljarSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as SkilljarPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<SkilljarPluginOptions, typeof skilljarAuthConfig>,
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
					throw new AuthMissingError('skilljar', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('skilljar', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
