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
import { sendlaneEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SendlaneSchema } from './schema';

export type SendlanePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key. */
	key?: string;
	hooks?: InternalSendlanePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sendlaneEndpointsNested>;
};

export const sendlaneAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SendlaneContext = CorsairPluginContext<
	typeof SendlaneSchema,
	SendlanePluginOptions,
	undefined,
	typeof sendlaneAuthConfig
>;

export type SendlaneKeyBuilderContext = KeyBuilderContext<
	SendlanePluginOptions,
	typeof sendlaneAuthConfig
>;

const ids = [
	'lists.list',
	'lists.create',
	'lists.delete',
	'tags.create',
	'campaigns.list',
	'fields.list',
] as const;

export const sendlaneEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof sendlaneEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const sendlaneEndpointMeta = {
	'lists.list': read('List list ids and names'),
	'lists.create': write('Create a list'),
	'lists.delete': destructive('Delete a list'),
	'tags.create': write('Create a tag'),
	'campaigns.list': read('List campaign ids and names'),
	'fields.list': read('List custom field ids and names'),
} as const satisfies RequiredPluginEndpointMeta<typeof sendlaneEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseSendlanePlugin<T extends SendlanePluginOptions> = CorsairPlugin<
	'sendlane',
	typeof SendlaneSchema,
	typeof sendlaneEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof sendlaneAuthConfig
>;

export type InternalSendlanePlugin = BaseSendlanePlugin<SendlanePluginOptions>;
export type ExternalSendlanePlugin<T extends SendlanePluginOptions> =
	BaseSendlanePlugin<T>;

export function sendlane<const T extends SendlanePluginOptions>(
	incomingOptions: SendlanePluginOptions & T = {} as SendlanePluginOptions & T,
): ExternalSendlanePlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'sendlane',
		authConfig: sendlaneAuthConfig,
		schema: SendlaneSchema,
		options,
		hooks: options.hooks,
		endpoints: sendlaneEndpointsNested,
		webhooks: {},
		endpointMeta: sendlaneEndpointMeta,
		endpointSchemas: sendlaneEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: SendlaneKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('sendlane', 'api_key');
		},
	} satisfies InternalSendlanePlugin;
}
