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
import { DittofeedSchema } from './schema';

export const dittofeedAuthConfig = {
	api_key: { account: ['base_url', 'workspace_id'] as const },
} as const satisfies PluginAuthConfig;

export type DittofeedPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	workspaceId?: string;
	key?: string;
	hooks?: DittofeedPlugin<DittofeedPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DittofeedContext = CorsairPluginContext<
	typeof DittofeedSchema,
	DittofeedPluginOptions,
	undefined,
	typeof dittofeedAuthConfig
>;
export type DittofeedBoundEndpoints = BindEndpoints<typeof endpoints>;
export type DittofeedPlugin<T extends DittofeedPluginOptions> = CorsairPlugin<
	'dittofeed',
	typeof DittofeedSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof dittofeedAuthConfig
>;

export { endpointSchemas as dittofeedEndpointSchemas };
export {
	dittofeedEndpointInputSchemas,
	dittofeedEndpointOutputSchemas,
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

export function dittofeed<const T extends DittofeedPluginOptions>(
	incoming: DittofeedPluginOptions & T = {} as DittofeedPluginOptions & T,
): DittofeedPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'dittofeed',
		authConfig: dittofeedAuthConfig,
		schema: DittofeedSchema,
		options,
		hooks: options.hooks,
		endpoints,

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
				DittofeedPluginOptions,
				typeof dittofeedAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				workspaceId: await storedValue(() => ctx.keys?.get_workspace_id?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, workspaceId, key } = inline ? options : stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('dittofeed', 'base_url');
			if (!workspaceId || /[^!-~]/.test(workspaceId))
				throw new AuthMissingError('dittofeed', 'workspace_id');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('dittofeed', 'api_key');
			return JSON.stringify({ baseUrl, workspaceId, key });
		},
	};
}
