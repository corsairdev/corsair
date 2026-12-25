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
import { FieldPulseSchema } from './schema';
export const fieldpulseAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;
export type FieldPulsePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: FieldPulsePlugin<FieldPulsePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type FieldPulseContext = CorsairPluginContext<
	typeof FieldPulseSchema,
	FieldPulsePluginOptions,
	undefined,
	typeof fieldpulseAuthConfig
>;
export type FieldPulseBoundEndpoints = BindEndpoints<typeof endpoints>;
export type FieldPulsePlugin<T extends FieldPulsePluginOptions> = CorsairPlugin<
	'fieldpulse',
	typeof FieldPulseSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof fieldpulseAuthConfig
>;
export { endpointSchemas as fieldpulseEndpointSchemas };
export {
	fieldpulseEndpointInputSchemas,
	fieldpulseEndpointOutputSchemas,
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
export function fieldpulse<const T extends FieldPulsePluginOptions>(
	// Options are optional even when a narrower literal type is inferred.
	incoming: FieldPulsePluginOptions & T = {} as FieldPulsePluginOptions & T,
): FieldPulsePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fieldpulse',
		authConfig: fieldpulseAuthConfig,
		schema: FieldPulseSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
				FieldPulsePluginOptions,
				typeof fieldpulseAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('fieldpulse', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
