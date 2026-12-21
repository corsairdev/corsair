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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints/index.js';

import { errorHandlers } from './error-handlers.js';
import { ChecklySchema } from './schema';
// Keep the explicit ESM path in the published declarations for NodeNext consumers.
import type { ChecklyDatabaseSchema } from './schema/index.js';
export const checklyAuthConfig = {
	api_key: { account: ['account_id'] as const },
} as const satisfies PluginAuthConfig;

export type ChecklyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Checkly API key. A stored account key takes precedence. */
	key?: string;
	accountId?: string;
	hooks?: ChecklyPlugin<ChecklyPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ChecklyContext = CorsairPluginContext<
	ChecklyDatabaseSchema,
	ChecklyPluginOptions,
	undefined,
	typeof checklyAuthConfig
>;
export type ChecklyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ChecklyPlugin<T extends ChecklyPluginOptions> = CorsairPlugin<
	'checkly',
	ChecklyDatabaseSchema,
	typeof endpoints,
	Record<string, never>,
	T,
	'api_key',
	typeof checklyAuthConfig
>;

export { endpointSchemas as checklyEndpointSchemas };
export {
	checklyEndpointInputSchemas,
	checklyEndpointOutputSchemas,
} from './endpoints/types.js';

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

export function checkly<const T extends ChecklyPluginOptions>(
	incoming: ChecklyPluginOptions & T = {} as ChecklyPluginOptions & T,
): ChecklyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'checkly',
		authConfig: checklyAuthConfig,
		schema: ChecklySchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhooks: {},
		webhookSchemas: {},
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
			ctx: KeyBuilderContext<ChecklyPluginOptions, typeof checklyAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			// A saved connection and the factory defaults may identify different accounts.
			// Never complete a partial saved connection with fields from the other source.
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_account_id?.()),
			]);
			const [key, accountId] =
				fallback && saved.every((field) => field == null)
					? ([options.key?.trim(), options.accountId?.trim()] as const)
					: saved;
			if (!key) throw new AuthMissingError('checkly', 'api_key');
			if (!accountId && ctx.meteredOperationId !== 'accounts.list')
				throw new AuthMissingError('checkly', 'account_id');
			return JSON.stringify({ key, accountId });
		},
	};
}
