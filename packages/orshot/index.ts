import type {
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
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { OrshotSchema } from './schema';
import {
	matchesOrshot,
	matchOrshotTenant,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	api_key: {
		account: [
			'workspace_id',
			'webhook_secrets',
			'render_webhook_secret',
		] as const,
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends OrshotOptions> = CorsairPlugin<
	'orshot',
	typeof OrshotSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;

type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};

export type OrshotOptions = {
	authType?: PickAuth<'api_key'>;
	/** Orshot API key for the default tenant. */
	key?: string;
	hooks?: Plugin<OrshotOptions>['hooks'];
	webhookHooks?: AfterHooks<NonNullable<Plugin<OrshotOptions>['webhookHooks']>>;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type OrshotContext = CorsairPluginContext<
	typeof OrshotSchema,
	OrshotOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<OrshotOptions, typeof authConfig>;

export {
	OrshotSchema,
	endpointSchemas as orshotEndpointSchemas,
	webhookSchemas as orshotWebhookSchemas,
};
export type {
	OrshotEndpointInputs,
	OrshotEndpointOutputs,
	OrshotOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function orshot<const T extends OrshotOptions>(
	incoming: OrshotOptions & T = {} as OrshotOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'orshot',
		options,
		schema: OrshotSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks: Object.fromEntries(
			Object.entries(options.webhookHooks ?? {}).map(([group, hooks]) => [
				group,
				Object.fromEntries(
					Object.entries(hooks ?? {}).map(([action, hook]) => [
						action,
						{ after: (hook as { after?: unknown } | undefined)?.after },
					]),
				),
			]),
		) as Plugin<T>['webhookHooks'],
		pluginWebhookMatcher: matchesOrshot,
		pluginTenantWebhookMatcher: matchOrshotTenant,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(custom, name),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source === 'webhook') {
				const [workspaceId, endpointSecrets, renderSecret] = await Promise.all([
					readStored(() => ctx.keys?.get_workspace_id()),
					readStored(() => ctx.keys?.get_webhook_secrets()),
					readStored(() => ctx.keys?.get_render_webhook_secret()),
				]);
				return JSON.stringify({ workspaceId, endpointSecrets, renderSecret });
			}
			const stored = await readStored(() => ctx.keys?.get_api_key());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('orshot', 'api_key');
			return key;
		},
	};
}
