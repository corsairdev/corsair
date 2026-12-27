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
import { PracticebetterSchema } from './schema';

export const practicebetterAuthConfig = {
	api_key: { account: ['client_id', 'client_secret'] as const },
} as const satisfies PluginAuthConfig;

export type PracticebetterPluginOptions = {
	authType?: PickAuth<'api_key'>;
	clientId?: string;
	clientSecret?: string;
	hooks?: PracticebetterPlugin<PracticebetterPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PracticebetterContext = CorsairPluginContext<
	typeof PracticebetterSchema,
	PracticebetterPluginOptions,
	undefined,
	typeof practicebetterAuthConfig
>;
export type PracticebetterBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PracticebetterPlugin<T extends PracticebetterPluginOptions> =
	CorsairPlugin<
		'practicebetter',
		typeof PracticebetterSchema,
		typeof endpoints,
		never,
		T,
		'api_key',
		typeof practicebetterAuthConfig
	>;

export { endpointSchemas as practicebetterEndpointSchemas };
export {
	practicebetterEndpointInputSchemas,
	practicebetterEndpointOutputSchemas,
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

export function practicebetter<const T extends PracticebetterPluginOptions>(
	incoming: PracticebetterPluginOptions &
		T = {} as PracticebetterPluginOptions & T,
): PracticebetterPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'practicebetter',
		authConfig: practicebetterAuthConfig,
		schema: PracticebetterSchema,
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
				PracticebetterPluginOptions,
				typeof practicebetterAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			// Asked for together, so they come from one read of the account and belong to each other.
			const values = await Promise.all([
				storedValue(() => ctx.keys?.get_client_id?.()),
				storedValue(() => ctx.keys?.get_client_secret?.()),
			]);
			const stored = { clientId: values[0], clientSecret: values[1] };
			// Stored values and options are never mixed: options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { clientId, clientSecret } = inline ? options : stored;
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('practicebetter', 'client_id');
			if (!clientSecret || /[^!-~]/.test(clientSecret))
				throw new AuthMissingError('practicebetter', 'client_secret');
			return JSON.stringify({ clientId, clientSecret });
		},
	};
}
