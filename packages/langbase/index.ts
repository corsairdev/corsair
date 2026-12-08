import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { tryGetStoredKey } from './client';
import { langbaseEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LangbaseSchema } from './schema';

export type LangbasePluginOptions = {
	/** `managed_pricing` runs calls on Corsair's Langbase key, billed in Corsair credits. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Langbase user or org API key, sent as `Authorization: Bearer`. */
	key?: string;
	hooks?: InternalLangbasePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof langbaseEndpointsNested>;
};

export const langbaseAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LangbaseContext = CorsairPluginContext<
	typeof LangbaseSchema,
	LangbasePluginOptions,
	undefined,
	typeof langbaseAuthConfig
>;

export type LangbaseKeyBuilderContext = KeyBuilderContext<
	LangbasePluginOptions,
	typeof langbaseAuthConfig
>;

const ids = [
	'health.get',
	'models.list',
	'pipes.list',
	'pipes.get',
	'pipes.create',
	'pipes.update',
	'memory.list',
	'memory.create',
	'memory.delete',
	'memory.documents',
	'threads.create',
	'threads.get',
	'threads.update',
	'threads.delete',
	'messages.list',
	'messages.create',
	'messages.update',
	'messages.delete',
	'chunks.create',
	'traces.list',
] as const;

export const langbaseEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof langbaseEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const langbaseEndpointMeta = {
	'health.get': read('Check that the Langbase API is up'),
	'models.list': read('List model ids'),
	'pipes.list': read('List pipes without their prompts'),
	'pipes.get': read('Read one pipe without its prompt'),
	'pipes.create': write('Create a pipe'),
	'pipes.update': write('Update a pipe description, model, or status'),
	'memory.list': read('List memories'),
	'memory.create': write('Create a memory'),
	'memory.delete': destructive('Delete a memory'),
	'memory.documents': read('List document names in a memory'),
	'threads.create': write('Create a thread'),
	'threads.get': read('Read a thread id and metadata'),
	'threads.update': write('Replace thread metadata'),
	'threads.delete': destructive('Delete a thread'),
	'messages.list': read('List messages in a thread'),
	'messages.create': write('Append messages to a thread'),
	'messages.update': write('Update one thread message'),
	'messages.delete': destructive('Delete one thread message'),
	'chunks.create': write('Split text into chunks'),
	'traces.list': read('List trace ids for one primitive'),
} as const satisfies RequiredPluginEndpointMeta<typeof langbaseEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;
const langbaseManagedPricingCache = createManagedPricingCredentialCache();

export type BaseLangbasePlugin<T extends LangbasePluginOptions> = CorsairPlugin<
	'langbase',
	typeof LangbaseSchema,
	typeof langbaseEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof langbaseAuthConfig
>;

export type InternalLangbasePlugin = BaseLangbasePlugin<LangbasePluginOptions>;
export type ExternalLangbasePlugin<T extends LangbasePluginOptions> =
	BaseLangbasePlugin<T>;

export function langbase<const T extends LangbasePluginOptions>(
	incomingOptions: LangbasePluginOptions & T = {} as LangbasePluginOptions & T,
): ExternalLangbasePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"langbase: `key` can't be used with authType 'managed_pricing', which runs on Corsair's Langbase key. Drop `key`, or use authType 'api_key' to call Langbase with your own key.",
		);
	}
	return {
		id: 'langbase',
		authConfig: langbaseAuthConfig,
		schema: LangbaseSchema,
		options,
		hooks: options.hooks,
		endpoints: langbaseEndpointsNested,
		webhooks: {},
		endpointMeta: langbaseEndpointMeta,
		endpointSchemas: langbaseEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: LangbaseKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'langbase',
					cache: langbaseManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('langbase', 'api_key');
		},
	} satisfies InternalLangbasePlugin;
}
