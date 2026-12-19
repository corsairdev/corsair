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
import {
	langsmithEndpointMeta,
	langsmithEndpointSchemas,
	langsmithEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LangSmithSchema } from './schema';

export const langsmithAuthConfig = {
	api_key: { account: ['workspace_id', 'region'] },
} as const satisfies PluginAuthConfig;

export type LangSmithPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	workspaceId?: string;
	region?: 'us' | 'eu' | 'apac' | 'aws' | 'azure';
	hooks?: LangSmithPlugin<LangSmithPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof langsmithEndpoints>;
};

export type LangSmithContext = CorsairPluginContext<
	typeof LangSmithSchema,
	LangSmithPluginOptions,
	undefined,
	typeof langsmithAuthConfig
>;
export type LangSmithBoundEndpoints = BindEndpoints<typeof langsmithEndpoints>;

export type LangSmithPlugin<T extends LangSmithPluginOptions> = CorsairPlugin<
	'langsmith',
	typeof LangSmithSchema,
	typeof langsmithEndpoints,
	{},
	T,
	'api_key',
	typeof langsmithAuthConfig
>;

export { langsmithEndpointSchemas };

export function langsmith<const T extends LangSmithPluginOptions>(
	incoming: LangSmithPluginOptions & T = {} as LangSmithPluginOptions & T,
): LangSmithPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'langsmith',
		authConfig: langsmithAuthConfig,
		schema: LangSmithSchema,
		options,
		hooks: options.hooks,
		endpoints: langsmithEndpoints,
		webhooks: {},
		endpointMeta: langsmithEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof langsmithEndpoints
		>,
		endpointSchemas: langsmithEndpointSchemas,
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
				LangSmithPluginOptions,
				typeof langsmithAuthConfig
			>,
			source,
		) => {
			const stored = async (
				get: () => Promise<string | null | undefined> | undefined,
			) => {
				try {
					return await get();
				} catch (error) {
					if (!(error instanceof Error && /no dek found/i.test(error.message)))
						throw error;
					return undefined;
				}
			};
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			// A saved connection and the factory defaults may identify different accounts.
			// Never complete a partial saved connection with fields from the other source.
			const saved = await Promise.all([
				stored(() => ctx.keys?.get_api_key?.()),
				stored(() => ctx.keys?.get_workspace_id?.()),
				stored(() => ctx.keys?.get_region?.()),
			]);
			const [value, workspaceId, region] =
				fallback && saved.every((field) => field == null)
					? ([options.key, options.workspaceId, options.region] as const)
					: saved;

			if (!value?.trim() || /[\r\n]/.test(value))
				throw new AuthMissingError('langsmith', 'api_key');
			const key = value.trim();
			if (
				workspaceId &&
				!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(workspaceId)
			)
				throw new AuthMissingError('langsmith', 'api_key');
			if (region && !['us', 'eu', 'apac', 'aws', 'azure'].includes(region))
				throw new AuthMissingError('langsmith', 'api_key');
			return JSON.stringify({
				key,
				workspaceId: workspaceId ?? undefined,
				region: region ?? undefined,
			});
		},
	};
}
export {
	langsmithEndpointInputSchemas,
	langsmithEndpointOutputSchemas,
} from './endpoints/types';
