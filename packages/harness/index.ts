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
	harnessEndpointMeta,
	harnessEndpointSchemas,
	harnessEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HarnessSchema } from './schema';

export const harnessAuthConfig = {
	api_key: { account: ['account_id'] },
} as const satisfies PluginAuthConfig;

export type HarnessPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	accountId?: string;
	hooks?: HarnessPlugin<HarnessPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof harnessEndpoints>;
};

export type HarnessContext = CorsairPluginContext<
	typeof HarnessSchema,
	HarnessPluginOptions,
	undefined,
	typeof harnessAuthConfig
>;
export type HarnessBoundEndpoints = BindEndpoints<typeof harnessEndpoints>;

export type HarnessPlugin<T extends HarnessPluginOptions> = CorsairPlugin<
	'harness',
	typeof HarnessSchema,
	typeof harnessEndpoints,
	{},
	T,
	'api_key',
	typeof harnessAuthConfig
>;

export { harnessEndpointSchemas };

export function harness<const T extends HarnessPluginOptions>(
	incoming: HarnessPluginOptions & T = {} as HarnessPluginOptions & T,
): HarnessPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'harness',
		authConfig: harnessAuthConfig,
		schema: HarnessSchema,
		options,
		hooks: options.hooks,
		endpoints: harnessEndpoints,
		webhooks: {},
		endpointMeta: harnessEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof harnessEndpoints
		>,
		endpointSchemas: harnessEndpointSchemas,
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
			ctx: KeyBuilderContext<HarnessPluginOptions, typeof harnessAuthConfig>,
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
				stored(() => ctx.keys?.get_account_id?.()),
			]);
			const [value, accountId] =
				fallback && saved.every((field) => field == null)
					? ([options.key, options.accountId] as const)
					: saved;

			if (!value?.trim() || /[\r\n]/.test(value))
				throw new AuthMissingError('harness', 'api_key');
			const key = value.trim();
			if (!accountId?.trim() || /[\s/?#]/.test(accountId))
				throw new AuthMissingError('harness', 'api_key');
			return JSON.stringify({ key, accountId });
		},
	};
}
export {
	harnessEndpointInputSchemas,
	harnessEndpointOutputSchemas,
} from './endpoints/types';
