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
import { callerapiEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CallerapiSchema } from './schema';

export type CallerapiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** CallerAPI key sent in the x-auth header. */
	key?: string;
	hooks?: InternalCallerapiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof callerapiEndpointsNested>;
};

export const callerapiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CallerapiContext = CorsairPluginContext<
	typeof CallerapiSchema,
	CallerapiPluginOptions,
	undefined,
	typeof callerapiAuthConfig
>;

export type CallerapiKeyBuilderContext = KeyBuilderContext<
	CallerapiPluginOptions,
	typeof callerapiAuthConfig
>;

const ids = [
	'phones.lookup',
	'account.get',
	'reports.list',
	'reports.subscribe',
	'reports.unsubscribe',
	'reports.dispatch',
	'reports.test',
] as const;

export const callerapiEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof callerapiEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const callerapiEndpointMeta = {
	'phones.lookup': read('Look up reputation for one phone number'),
	'account.get': read('Read the account email and status'),
	'reports.list': read('List complaint report webhook subscriptions'),
	'reports.subscribe': write('Subscribe an HTTPS URL to daily spam reports'),
	'reports.unsubscribe': destructive(
		'Remove a daily spam report webhook subscription',
	),
	'reports.dispatch': destructive('Dispatch todays spam report webhooks'),
	'reports.test': destructive('Send a sample complaint list to an HTTPS URL'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof callerapiEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseCallerapiPlugin<T extends CallerapiPluginOptions> =
	CorsairPlugin<
		'callerapi',
		typeof CallerapiSchema,
		typeof callerapiEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof callerapiAuthConfig
	>;

export type InternalCallerapiPlugin =
	BaseCallerapiPlugin<CallerapiPluginOptions>;
export type ExternalCallerapiPlugin<T extends CallerapiPluginOptions> =
	BaseCallerapiPlugin<T>;

export function callerapi<const T extends CallerapiPluginOptions>(
	incomingOptions: CallerapiPluginOptions & T = {} as CallerapiPluginOptions &
		T,
): ExternalCallerapiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'callerapi',
		authConfig: callerapiAuthConfig,
		schema: CallerapiSchema,
		options,
		hooks: options.hooks,
		endpoints: callerapiEndpointsNested,
		webhooks: {},
		endpointMeta: callerapiEndpointMeta,
		endpointSchemas: callerapiEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: CallerapiKeyBuilderContext, source) => {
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
			throw new AuthMissingError('callerapi', 'api_key');
		},
	} satisfies InternalCallerapiPlugin;
}
