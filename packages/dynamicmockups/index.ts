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
import { DynamicmockupsSchema } from './schema';

const authConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends DynamicmockupsOptions> = CorsairPlugin<
	'dynamicmockups',
	typeof DynamicmockupsSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type DynamicmockupsOptions = {
	authType?: PickAuth<'api_key'>;
	/** Dynamic Mockups API key for the default tenant. */
	key?: string;
	hooks?: Plugin<DynamicmockupsOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type DynamicmockupsContext = CorsairPluginContext<
	typeof DynamicmockupsSchema,
	DynamicmockupsOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<DynamicmockupsOptions, typeof authConfig>;

export {
	DynamicmockupsSchema,
	endpointSchemas as dynamicmockupsEndpointSchemas,
};
export type {
	DynamicmockupsEndpointInputs,
	DynamicmockupsEndpointOutputs,
	DynamicmockupsOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function dynamicmockups<const T extends DynamicmockupsOptions>(
	incoming: DynamicmockupsOptions & T = {} as DynamicmockupsOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'dynamicmockups',
		options,
		schema: DynamicmockupsSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks: {},
		pluginWebhookMatcher: () => false,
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
			if (source !== 'endpoint') return '';
			const stored = await readStored(() => ctx.keys?.get_api_key());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('dynamicmockups', 'api_key');
			return key;
		},
	};
}
