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
import { tryGetStoredKey } from './client';
import { timelinesaiEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TimelinesaiSchema } from './schema';

export type TimelinesaiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** TimelinesAI public API token sent as a bearer token. */
	key?: string;
	hooks?: InternalTimelinesaiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof timelinesaiEndpointsNested>;
};

export const timelinesaiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TimelinesaiContext = CorsairPluginContext<
	typeof TimelinesaiSchema,
	TimelinesaiPluginOptions,
	undefined,
	typeof timelinesaiAuthConfig
>;

export type TimelinesaiKeyBuilderContext = KeyBuilderContext<
	TimelinesaiPluginOptions,
	typeof timelinesaiAuthConfig
>;

const ids = [
	'accounts.list',
	'chats.list',
	'chats.messages',
	'chats.send',
	'messages.send',
	'files.list',
	'files.get',
	'files.delete',
	'webhooks.list',
	'webhooks.get',
	'webhooks.create',
	'webhooks.update',
	'webhooks.delete',
] as const;

export const timelinesaiEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof timelinesaiEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const timelinesaiEndpointMeta = {
	'accounts.list': read('List connected WhatsApp account status'),
	'chats.list': read('List chats by id and name'),
	'chats.messages': read('List message ids and timestamps for a chat'),
	'chats.send': destructive('Send a text message into an existing chat'),
	'messages.send': destructive('Send a text message to a phone number'),
	'files.list': read('List uploaded files'),
	'files.get': read('Read one uploaded file'),
	'files.delete': destructive('Delete an uploaded file'),
	'webhooks.list': read('List webhook subscriptions'),
	'webhooks.get': read('Read one webhook subscription'),
	'webhooks.create': write('Create a webhook subscription'),
	'webhooks.update': write('Enable or pause a webhook subscription'),
	'webhooks.delete': destructive('Delete a webhook subscription'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof timelinesaiEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseTimelinesaiPlugin<T extends TimelinesaiPluginOptions> =
	CorsairPlugin<
		'timelinesai',
		typeof TimelinesaiSchema,
		typeof timelinesaiEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof timelinesaiAuthConfig
	>;

export type InternalTimelinesaiPlugin =
	BaseTimelinesaiPlugin<TimelinesaiPluginOptions>;
export type ExternalTimelinesaiPlugin<T extends TimelinesaiPluginOptions> =
	BaseTimelinesaiPlugin<T>;

export function timelinesai<const T extends TimelinesaiPluginOptions>(
	incomingOptions: TimelinesaiPluginOptions &
		T = {} as TimelinesaiPluginOptions & T,
): ExternalTimelinesaiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'timelinesai',
		authConfig: timelinesaiAuthConfig,
		schema: TimelinesaiSchema,
		options,
		hooks: options.hooks,
		endpoints: timelinesaiEndpointsNested,
		webhooks: {},
		endpointMeta: timelinesaiEndpointMeta,
		endpointSchemas: timelinesaiEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: TimelinesaiKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The configured key belongs to the default account: a tenant or an
			// explicitly selected account must use its own stored key.
			if (
				(ctx.tenantId ?? 'default') === 'default' &&
				!ctx.hasExplicitAccount &&
				options.key?.trim()
			) {
				return options.key.trim();
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('timelinesai', 'api_key');
		},
	} satisfies InternalTimelinesaiPlugin;
}
