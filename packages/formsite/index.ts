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
import { formsiteEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FormsiteSchema } from './schema';

export type FormsitePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key. */
	key?: string;
	/** Server prefix such as fs18. */
	server?: string;
	/** Account directory in the Formsite URL. */
	userDir?: string;
	hooks?: InternalFormsitePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof formsiteEndpointsNested>;
};

export const formsiteAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FormsiteContext = CorsairPluginContext<
	typeof FormsiteSchema,
	FormsitePluginOptions,
	undefined,
	typeof formsiteAuthConfig
>;

export type FormsiteKeyBuilderContext = KeyBuilderContext<
	FormsitePluginOptions,
	typeof formsiteAuthConfig
>;

const ids = [
	'forms.list',
	'forms.get',
	'items.list',
	'results.list',
	'webhooks.list',
] as const;

export const formsiteEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof formsiteEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const formsiteEndpointMeta = {
	'forms.list': read('List form directories and names'),
	'forms.get': read('Read one form directory and name'),
	'items.list': read('List item ids and labels'),
	'results.list': read('List result ids, dates, and answer text'),
	'webhooks.list': read('List webhook events and callback URLs'),
} as const satisfies RequiredPluginEndpointMeta<typeof formsiteEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseFormsitePlugin<T extends FormsitePluginOptions> = CorsairPlugin<
	'formsite',
	typeof FormsiteSchema,
	typeof formsiteEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof formsiteAuthConfig
>;

export type InternalFormsitePlugin = BaseFormsitePlugin<FormsitePluginOptions>;
export type ExternalFormsitePlugin<T extends FormsitePluginOptions> =
	BaseFormsitePlugin<T>;

export function formsite<const T extends FormsitePluginOptions>(
	incomingOptions: FormsitePluginOptions & T = {} as FormsitePluginOptions & T,
): ExternalFormsitePlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'formsite',
		authConfig: formsiteAuthConfig,
		schema: FormsiteSchema,
		options,
		hooks: options.hooks,
		endpoints: formsiteEndpointsNested,
		webhooks: {},
		endpointMeta: formsiteEndpointMeta,
		endpointSchemas: formsiteEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: FormsiteKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('formsite', 'api_key');
		},
	} satisfies InternalFormsitePlugin;
}
