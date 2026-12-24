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

import {
	pubmedEndpointMeta,
	pubmedEndpointSchemas,
	pubmedEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PubMedSchema } from './schema';

export type PubMedPluginOptions = {
	hooks?: PubMedPlugin<PubMedPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pubmedEndpoints>;
};

export type PubMedContext = CorsairPluginContext<
	typeof PubMedSchema,
	PubMedPluginOptions,
	undefined
>;
export type PubMedBoundEndpoints = BindEndpoints<typeof pubmedEndpoints>;

export type PubMedPlugin<T extends PubMedPluginOptions> = CorsairPlugin<
	'pubmed',
	typeof PubMedSchema,
	typeof pubmedEndpoints,
	{},
	T,
	undefined
>;

export { pubmedEndpointSchemas };

export function pubmed<const T extends PubMedPluginOptions>(
	incoming: PubMedPluginOptions & T = {} as PubMedPluginOptions & T,
): PubMedPlugin<T> {
	const options = incoming;
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'pubmed',

		schema: PubMedSchema,
		options,
		hooks: options.hooks,
		endpoints: pubmedEndpoints,
		webhooks: {},
		endpointMeta: pubmedEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof pubmedEndpoints
		>,
		endpointSchemas: pubmedEndpointSchemas,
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
	};
}
export {
	pubmedEndpointInputSchemas,
	pubmedEndpointOutputSchemas,
} from './endpoints/types';
