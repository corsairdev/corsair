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
import { mailercloudEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MailercloudSchema } from './schema';

export type MailercloudPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key. */
	key?: string;
	hooks?: InternalMailercloudPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mailercloudEndpointsNested>;
};

export const mailercloudAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MailercloudContext = CorsairPluginContext<
	typeof MailercloudSchema,
	MailercloudPluginOptions,
	undefined,
	typeof mailercloudAuthConfig
>;

export type MailercloudKeyBuilderContext = KeyBuilderContext<
	MailercloudPluginOptions,
	typeof mailercloudAuthConfig
>;

const ids = [
	'lists.create',
	'properties.create',
	'properties.update',
	'properties.delete',
	'contacts.search',
	'plan.get',
] as const;

export const mailercloudEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof mailercloudEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const mailercloudEndpointMeta = {
	'lists.create': write('Create a contact list'),
	'properties.create': write('Create a custom contact property'),
	'properties.update': write('Rename a custom contact property'),
	'properties.delete': destructive('Delete a custom contact property'),
	'contacts.search': read('List contact ids and emails in one list'),
	'plan.get': read('Read the plan name and contact counts'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof mailercloudEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseMailercloudPlugin<T extends MailercloudPluginOptions> =
	CorsairPlugin<
		'mailercloud',
		typeof MailercloudSchema,
		typeof mailercloudEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof mailercloudAuthConfig
	>;

export type InternalMailercloudPlugin =
	BaseMailercloudPlugin<MailercloudPluginOptions>;
export type ExternalMailercloudPlugin<T extends MailercloudPluginOptions> =
	BaseMailercloudPlugin<T>;

export function mailercloud<const T extends MailercloudPluginOptions>(
	incomingOptions: MailercloudPluginOptions &
		T = {} as MailercloudPluginOptions & T,
): ExternalMailercloudPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'mailercloud',
		authConfig: mailercloudAuthConfig,
		schema: MailercloudSchema,
		options,
		hooks: options.hooks,
		endpoints: mailercloudEndpointsNested,
		webhooks: {},
		endpointMeta: mailercloudEndpointMeta,
		endpointSchemas: mailercloudEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: MailercloudKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('mailercloud', 'api_key');
		},
	} satisfies InternalMailercloudPlugin;
}
