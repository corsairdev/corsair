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
import { serializeAwsCredentials } from './client';
import {
	awsEndpointSchemas,
	awsEndpointsNested,
	awsEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { AwsSchema } from './schema';

export type AwsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * Credentials to sign every call with, in place of the stored ones: an IAM
	 * user's access key, or temporary credentials with their session token.
	 * Normally stored per account instead (the access key id as the API key,
	 * `secret_access_key` and `region` beside it).
	 */
	credentials?: {
		accessKeyId: string;
		secretAccessKey: string;
		sessionToken?: string;
	};
	/** The region for calls that don't name one. Overrides the stored region; defaults to us-east-1. */
	region?: string;
	hooks?: InternalAwsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof awsEndpointsNested>;
};

/**
 * An account stores an IAM access key: the access key id (AKIA…) as the API
 * key, the secret access key as `secret_access_key`, and optionally the
 * default region as `region`. The SDK's default credential chain is never
 * used (see client.ts).
 */
export const awsAuthConfig = {
	api_key: {
		account: ['secret_access_key', 'region'] as const,
	},
} as const satisfies PluginAuthConfig;

export type AwsContext = CorsairPluginContext<
	typeof AwsSchema,
	AwsPluginOptions,
	undefined,
	typeof awsAuthConfig
>;

export type AwsKeyBuilderContext = KeyBuilderContext<
	AwsPluginOptions,
	typeof awsAuthConfig
>;

export type AwsBoundEndpoints = BindEndpoints<typeof awsEndpointsNested>;

export const awsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof awsEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAwsPlugin<T extends AwsPluginOptions> = CorsairPlugin<
	'aws',
	typeof AwsSchema,
	typeof awsEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof awsAuthConfig
>;

export type InternalAwsPlugin = BaseAwsPlugin<AwsPluginOptions>;

export type ExternalAwsPlugin<T extends AwsPluginOptions> = BaseAwsPlugin<T>;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/** A stored value, or undefined when the account has none (or no DEK yet). */
async function stored(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!getter) return undefined;
	try {
		return (await getter())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

export function aws<const T extends AwsPluginOptions>(
	// Safe: every AwsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AwsPluginOptions & T = {} as AwsPluginOptions & T,
): ExternalAwsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'aws',
		schema: AwsSchema,
		options: options,
		authConfig: awsAuthConfig,
		hooks: options.hooks,
		endpoints: awsEndpointsNested,
		webhooks: {},
		endpointMeta: awsEndpointMeta,
		endpointSchemas: awsEndpointSchemas,
		pluginWebhookMatcher: () => false,
		// Keep DEFAULT last: it matches everything, so a handler after it never runs.
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers ?? {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		// The resolved key is the credentials as JSON; operations read it from ctx.key.
		keyBuilder: async (ctx: AwsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.credentials) {
				return serializeAwsCredentials({
					...options.credentials,
					...(options.region ? { region: options.region } : {}),
				});
			}
			if (ctx.authType === 'api_key') {
				const [accessKeyId, secretAccessKey, region] = await Promise.all([
					stored(ctx.keys.get_api_key),
					stored(ctx.keys.get_secret_access_key),
					stored(ctx.keys.get_region),
				]);
				if (!accessKeyId || !secretAccessKey) {
					throw new AuthMissingError('aws', 'api_key');
				}
				const defaultRegion = options.region ?? region;
				return serializeAwsCredentials({
					accessKeyId,
					secretAccessKey,
					...(defaultRegion ? { region: defaultRegion } : {}),
				});
			}
			throw new AuthMissingError('aws', ctx.authType);
		},
	} satisfies InternalAwsPlugin;
}

export type { AwsCredentials } from './client';
export {
	AWS_CLIENT_NAMES,
	AWS_DEFAULT_REGION,
	parseAwsCredentials,
	serializeAwsCredentials,
} from './client';
export { awsEndpointSchemas, awsEndpointsNested };
export type {
	AwsCallInput,
	AwsCallOutput,
	AwsRequestInput,
	AwsRequestOutput,
} from './endpoints/generic-types';
export {
	getAwsInputSchema,
	getAwsOutputSchema,
} from './endpoints/schema';
export type { AwsServiceKey } from './endpoints/services';
export { AWS_SERVICES } from './endpoints/services';
export type {
	AwsEndpointInputs,
	AwsEndpointOutputs,
	AwsOperationId,
} from './endpoints/types';
export type {
	AwsBlobInput,
	AwsBodyInput,
	AwsDocument,
	AwsTimestampInput,
} from './endpoints/values';
