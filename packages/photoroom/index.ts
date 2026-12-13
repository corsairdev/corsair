import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';

import {
	photoroomEndpointMeta,
	photoroomEndpointSchemas,
	photoroomEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PhotoroomSchema } from './schema';

export const photoroomAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PhotoroomPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: PhotoroomPlugin<PhotoroomPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof photoroomEndpoints>;
};

export type PhotoroomContext = CorsairPluginContext<
	typeof PhotoroomSchema,
	PhotoroomPluginOptions,
	undefined,
	typeof photoroomAuthConfig
>;
export type PhotoroomBoundEndpoints = BindEndpoints<typeof photoroomEndpoints>;

export type PhotoroomPlugin<T extends PhotoroomPluginOptions> = CorsairPlugin<
	'photoroom',
	typeof PhotoroomSchema,
	typeof photoroomEndpoints,
	{},
	T,
	'api_key',
	typeof photoroomAuthConfig
>;

export { photoroomEndpointSchemas };

export function photoroom<const T extends PhotoroomPluginOptions>(
	incoming: PhotoroomPluginOptions & T = {} as PhotoroomPluginOptions & T,
): PhotoroomPlugin<T> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'photoroom',
		authConfig: photoroomAuthConfig,
		schema: PhotoroomSchema,
		options,
		hooks: options.hooks,
		endpoints: photoroomEndpoints,
		webhooks: {},
		endpointMeta: photoroomEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof photoroomEndpoints
		>,
		endpointSchemas: photoroomEndpointSchemas,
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
				PhotoroomPluginOptions,
				typeof photoroomAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('photoroom', 'api_key');
			return key;
		},
	};
}

export {
	photoroomEndpointInputSchemas,
	photoroomEndpointOutputSchemas,
} from './endpoints/types';
