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
import { isContact } from './client';
import {
	articEndpointMeta,
	articEndpointSchemas,
	articEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ArticSchema } from './schema';

export { articEndpointMeta, articEndpointSchemas };
export type { ArticEndpointInputs, ArticEndpointOutputs } from './endpoints';
export {
	articEndpointInputSchemas,
	articEndpointOutputSchemas,
} from './endpoints/types';

export const articAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type ArticPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The name of your project and your contact email address, such as Example Research (admin@example.org). The museum asks for both with each call. */
	key?: string;
	hooks?: ArticPlugin<ArticPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof articEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type ArticContext = CorsairPluginContext<
	typeof ArticSchema,
	ArticPluginOptions,
	undefined,
	typeof articAuthConfig
>;
export type ArticBoundEndpoints = BindEndpoints<typeof articEndpoints>;
export type ArticPlugin<T extends ArticPluginOptions> = CorsairPlugin<
	'artic',
	typeof ArticSchema,
	typeof articEndpoints,
	{},
	T,
	'api_key',
	typeof articAuthConfig
>;

export function artic<const T extends ArticPluginOptions>(
	// Without options T is inferred as {}, which every caller may pass. TypeScript cannot check a default against T.
	incoming: ArticPluginOptions & T = {} as ArticPluginOptions & T,
): ArticPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'artic',
		authConfig: articAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<ArticPluginOptions, typeof articAuthConfig>,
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
			// The option is for the default account only. A named account never borrows it.
			const isDefault =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const key = saved ?? (isDefault ? options.key : undefined);
			const contact = key?.trim();
			// It becomes a header, so only a plain name and address get through.
			if (!contact || !isContact(contact))
				throw new AuthMissingError(
					'artic',
					'api_key',
					'The museum asks every caller for a project name and a contact email address. None is saved, or the text is not valid. Add your own to this connection, in the form: Example Research (admin@example.org). Use plain letters without accents. An address at example.org is not accepted.',
				);
			return contact;
		},
		schema: ArticSchema,
		options,
		hooks: options.hooks,
		endpoints: articEndpoints,
		webhooks: {},
		endpointSchemas: articEndpointSchemas,
		endpointMeta: articEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof articEndpoints
		>,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
