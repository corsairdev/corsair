import type {
	BindEndpoints,
	CorsairEndpoint,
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
import { storedKey } from './client';
import {
	stepfunEndpointMeta as generatedEndpointMeta,
	stepfunEndpointSchemas,
	stepfunEndpointsNested,
} from './endpoints/catalog';
import type {
	StepfunEndpointInputs,
	StepfunEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { StepfunSchema } from './schema';
export type StepfunPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** StepFun API credential for the default tenant. */
	key?: string;

	hooks?: InternalStepfunPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof stepfunEndpointsNested>;
};

export const stepfunAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type StepfunContext = CorsairPluginContext<
	typeof StepfunSchema,
	StepfunPluginOptions,
	undefined,
	typeof stepfunAuthConfig
>;

export type StepfunKeyBuilderContext = KeyBuilderContext<
	StepfunPluginOptions,
	typeof stepfunAuthConfig
>;

export type StepfunBoundEndpoints = BindEndpoints<
	typeof stepfunEndpointsNested
>;

export type StepfunEndpoints = {
	[Id in keyof StepfunEndpointOutputs]: CorsairEndpoint<
		StepfunContext,
		StepfunEndpointInputs[Id],
		StepfunEndpointOutputs[Id]
	>;
};

export { stepfunEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const stepfunEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof stepfunEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseStepfunPlugin<T extends StepfunPluginOptions> = CorsairPlugin<
	'stepfun',
	typeof StepfunSchema,
	typeof stepfunEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof stepfunAuthConfig
>;

export type InternalStepfunPlugin = BaseStepfunPlugin<StepfunPluginOptions>;

export type ExternalStepfunPlugin<T extends StepfunPluginOptions> =
	BaseStepfunPlugin<T>;

export function stepfun<const T extends StepfunPluginOptions>(
	// Safe: every StepfunPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: StepfunPluginOptions & T = {} as StepfunPluginOptions & T,
): ExternalStepfunPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'stepfun',
		schema: StepfunSchema,
		options: options,
		hooks: options.hooks,
		endpoints: stepfunEndpointsNested,
		webhooks: {},
		authConfig: stepfunAuthConfig,
		endpointMeta: stepfunEndpointMeta,
		endpointSchemas: stepfunEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: StepfunKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('stepfun', 'api_key');
			return token.trim();
		},
	} satisfies InternalStepfunPlugin;
}

export {
	createStepfunOperation,
	getStepfunInputSchema,
	getStepfunOutputSchema,
	STEPFUN_OPERATION_IDS,
} from './endpoints';
export type {
	StepfunEndpointInputs,
	StepfunEndpointOutputs,
	StepfunJsonValue,
	StepfunOperationId,
} from './endpoints/types';
export {
	StepfunEndpointInputSchemas,
	StepfunEndpointOutputSchemas,
} from './endpoints/types';
