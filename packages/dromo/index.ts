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
import { dromoEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DromoSchema } from './schema';

export type DromoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Dromo backend license key. Sent as X-Dromo-License-Key. */
	key?: string;
	hooks?: InternalDromoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dromoEndpointsNested>;
};

export const dromoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DromoContext = CorsairPluginContext<
	typeof DromoSchema,
	DromoPluginOptions,
	undefined,
	typeof dromoAuthConfig
>;

export type DromoKeyBuilderContext = KeyBuilderContext<
	DromoPluginOptions,
	typeof dromoAuthConfig
>;

const ids = [
	'schemas.list',
	'schemas.get',
	'schemas.create',
	'schemas.update',
	'schemas.delete',
	'uploads.list',
	'imports.create',
	'imports.upload',
] as const;

export const dromoEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof dromoEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const dromoEndpointMeta = {
	'schemas.list': read('List Dromo import schemas'),
	'schemas.get': read('Get a Dromo import schema'),
	'schemas.create': {
		riskLevel: 'write',
		description: 'Create a Dromo import schema',
	},
	'schemas.update': {
		riskLevel: 'write',
		description: 'Replace a Dromo import schema',
	},
	'schemas.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Dromo import schema',
	},
	'uploads.list': read('List Dromo uploads'),
	'imports.create': {
		riskLevel: 'write',
		description: 'Create a Dromo headless import',
	},
	'imports.upload': {
		riskLevel: 'write',
		description: 'Upload a file to a Dromo headless import',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof dromoEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseDromoPlugin<T extends DromoPluginOptions> = CorsairPlugin<
	'dromo',
	typeof DromoSchema,
	typeof dromoEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof dromoAuthConfig
>;

export type InternalDromoPlugin = BaseDromoPlugin<DromoPluginOptions>;
export type ExternalDromoPlugin<T extends DromoPluginOptions> =
	BaseDromoPlugin<T>;

export function dromo<const T extends DromoPluginOptions>(
	incomingOptions: DromoPluginOptions & T = {} as DromoPluginOptions & T,
): ExternalDromoPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'dromo',
		authConfig: dromoAuthConfig,
		schema: DromoSchema,
		options,
		hooks: options.hooks,
		endpoints: dromoEndpointsNested,
		webhooks: {},
		endpointMeta: dromoEndpointMeta,
		endpointSchemas: dromoEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: DromoKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			if (
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false &&
				options.key?.trim()
			)
				return options.key.trim();
			throw new AuthMissingError('dromo', 'api_key');
		},
	} satisfies InternalDromoPlugin;
}
