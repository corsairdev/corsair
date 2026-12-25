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

import type { Credential } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { SmartsuiteSchema } from './schema';
export const smartsuiteAuthConfig = {
	api_key: { account: ['workspace_id'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type SmartsuitePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** The 8 characters after app.smartsuite.com/ in the browser's address. */
	workspaceId?: string;
	hooks?: SmartsuitePlugin<SmartsuitePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SmartsuiteContext = CorsairPluginContext<
	typeof SmartsuiteSchema,
	SmartsuitePluginOptions,
	undefined,
	typeof smartsuiteAuthConfig
>;
export type SmartsuiteBoundEndpoints = BindEndpoints<typeof endpoints>;

export type SmartsuitePlugin<T extends SmartsuitePluginOptions> = CorsairPlugin<
	'smartsuite',
	typeof SmartsuiteSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof smartsuiteAuthConfig
>;

export { endpointSchemas as smartsuiteEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

/** Takes the ID, or an address someone copied from their browser. */
function workspaceOf(value: string) {
	const text = value.trim();
	const id =
		/^(?:https?:\/\/)?app\.smartsuite\.com\/(\w+)/i.exec(text)?.[1] ?? text;
	return /^\w{8}$/.test(id) ? id : undefined;
}

export function smartsuite<const T extends SmartsuitePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: SmartsuitePluginOptions & T = {} as SmartsuitePluginOptions & T,
): SmartsuitePlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'smartsuite',
		authConfig: smartsuiteAuthConfig,
		schema: SmartsuiteSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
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
				SmartsuitePluginOptions,
				typeof smartsuiteAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup. A stored value always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('smartsuite', 'api_key');
			const workspace = workspaceOf(
				(await stored(() => ctx.keys?.get_workspace_id?.())) ??
					(fallback ? options.workspaceId : undefined) ??
					'',
			);
			if (!workspace) throw new AuthMissingError('smartsuite', 'workspace_id');
			const credential: Credential = { key, workspace };
			return JSON.stringify(credential);
		},
	};
}
