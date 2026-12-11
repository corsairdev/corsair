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
import { pushbytechulusEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PushbytechulusSchema } from './schema';

export type PushbytechulusPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key. */
	key?: string;
	hooks?: InternalPushbytechulusPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pushbytechulusEndpointsNested>;
};

export const pushbytechulusAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PushbytechulusContext = CorsairPluginContext<
	typeof PushbytechulusSchema,
	PushbytechulusPluginOptions,
	undefined,
	typeof pushbytechulusAuthConfig
>;

export type PushbytechulusKeyBuilderContext = KeyBuilderContext<
	PushbytechulusPluginOptions,
	typeof pushbytechulusAuthConfig
>;

const ids = [
	'notifications.send',
	'notifications.sendAsync',
	'notifications.sendToGroup',
	'notifications.webhook',
	'teams.invite',
	'teams.remove',
] as const;

export const pushbytechulusEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof pushbytechulusEndpointsNested>;

const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const pushbytechulusEndpointMeta = {
	'notifications.send': write('Send a notification and wait for delivery'),
	'notifications.sendAsync': write('Send a notification without waiting'),
	'notifications.sendToGroup': write('Send a notification to a device group'),
	'notifications.webhook': write(
		'Send a notification with the key in the path',
	),
	'teams.invite': write('Invite a user to a team'),
	'teams.remove': destructive('Remove a team invite or member'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof pushbytechulusEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BasePushbytechulusPlugin<T extends PushbytechulusPluginOptions> =
	CorsairPlugin<
		'pushbytechulus',
		typeof PushbytechulusSchema,
		typeof pushbytechulusEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof pushbytechulusAuthConfig
	>;

export type InternalPushbytechulusPlugin =
	BasePushbytechulusPlugin<PushbytechulusPluginOptions>;
export type ExternalPushbytechulusPlugin<
	T extends PushbytechulusPluginOptions,
> = BasePushbytechulusPlugin<T>;

export function pushbytechulus<const T extends PushbytechulusPluginOptions>(
	incomingOptions: PushbytechulusPluginOptions &
		T = {} as PushbytechulusPluginOptions & T,
): ExternalPushbytechulusPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'pushbytechulus',
		authConfig: pushbytechulusAuthConfig,
		schema: PushbytechulusSchema,
		options,
		hooks: options.hooks,
		endpoints: pushbytechulusEndpointsNested,
		webhooks: {},
		endpointMeta: pushbytechulusEndpointMeta,
		endpointSchemas: pushbytechulusEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: PushbytechulusKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('pushbytechulus', 'api_key');
		},
	} satisfies InternalPushbytechulusPlugin;
}
