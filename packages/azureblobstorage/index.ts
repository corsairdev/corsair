import type {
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
import type { AzureBlobStorageAuthOptions } from './auth';
import {
	azureblobstorageAccountFields,
	createAzureBlobStorageTokenResolver,
} from './auth';
import { azureblobstorageEndpoints } from './endpoints';
import {
	AzureBlobStorageEndpointInputSchemas as inputs,
	AzureBlobStorageEndpointOutputSchemas as outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AzureBlobStorageSchema } from './schema';

const authConfig = {
	api_key: { account: azureblobstorageAccountFields },
} as const satisfies PluginAuthConfig;

export type AzureBlobStoragePluginOptions = AzureBlobStorageAuthOptions & {
	authType?: PickAuth<'api_key'>;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof azureblobstorageEndpoints>;
	hooks?: BaseAzureBlobStoragePlugin<AzureBlobStoragePluginOptions>['hooks'];
};
export type AzureBlobStorageContext = CorsairPluginContext<
	typeof AzureBlobStorageSchema,
	AzureBlobStoragePluginOptions,
	undefined,
	typeof authConfig
>;
type Keys = KeyBuilderContext<AzureBlobStoragePluginOptions, typeof authConfig>;
type BaseAzureBlobStoragePlugin<T extends AzureBlobStoragePluginOptions> =
	CorsairPlugin<
		'azureblobstorage',
		typeof AzureBlobStorageSchema,
		typeof azureblobstorageEndpoints,
		{},
		T,
		'api_key',
		typeof authConfig
	>;

const endpointMeta = {
	'account.getInfo': {
		riskLevel: 'read',
		description:
			'Read the storage account kind, SKU and hierarchical namespace flag.',
	},
	'containers.list': {
		riskLevel: 'read',
		description:
			'List containers by prefix and use nextMarker to fetch another page.',
	},
	'containers.create': {
		riskLevel: 'write',
		description: 'Create a private storage container with optional metadata.',
	},
	'containers.getProperties': {
		riskLevel: 'read',
		description:
			'Read system properties and allowed metadata names for one container.',
	},
	'containers.getMetadata': {
		riskLevel: 'read',
		description: 'List the metadata names defined on one container.',
	},
	'containers.setMetadata': {
		riskLevel: 'destructive',
		description:
			'Replace all metadata on a container. An empty object clears it.',
	},
	'containers.delete': {
		riskLevel: 'destructive',
		description: 'Delete a container and the blobs it contains.',
	},
	'containers.restore': {
		riskLevel: 'write',
		description: 'Restore a soft-deleted container using its deletion version.',
	},
	'blobs.list': {
		riskLevel: 'read',
		description:
			'List blobs by prefix with an optional delimiter. Use nextMarker to fetch the next page.',
	},
	'blobs.getProperties': {
		riskLevel: 'read',
		description:
			'Read the blob ETag, content properties and allowed metadata names.',
	},
	'blobs.download': {
		riskLevel: 'read',
		description:
			'Read blob contents as base64. The maximum response is 25 MiB and a byte range can read part of a larger blob.',
	},
	'blobs.upload': {
		riskLevel: 'destructive',
		description:
			'Write or replace a block blob with up to 25 MiB of base64 content. Use ifNoneMatch with * to require a new blob.',
	},
	'blobs.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a blob or a specific snapshot or version. The deleteSnapshots option controls whether the base blob or only its snapshots are removed.',
	},
	'blobs.undelete': {
		riskLevel: 'write',
		description: 'Restore a soft-deleted blob and any soft-deleted snapshots.',
	},
	'blobs.setMetadata': {
		riskLevel: 'destructive',
		description:
			'Replace all metadata on a blob. Pass ifMatch with the current ETag to guard against a concurrent update.',
	},
	'blobs.getTags': {
		riskLevel: 'read',
		description:
			'Read the index tags for a blob and omit credential-like keys and signed values.',
	},
	'blobs.setTags': {
		riskLevel: 'destructive',
		description:
			'Replace all blob index tags. An empty array clears those tags.',
	},
	'blobs.snapshot': {
		riskLevel: 'destructive',
		description:
			'Create a read-only snapshot. Storage for retained snapshots can incur charges.',
	},
	'blobs.setTier': {
		riskLevel: 'destructive',
		description:
			'Change a block blob access tier. Archive affects online access and rehydration can incur charges.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof azureblobstorageEndpoints
>;
const endpointSchemas = Object.fromEntries(
	Object.keys(inputs).map((key) => {
		const id = key as keyof typeof inputs;
		return [id, { input: inputs[id], output: outputs[id] }];
	}),
) as unknown as RequiredPluginEndpointSchemas<typeof azureblobstorageEndpoints>;

export function azureblobstorage<const T extends AzureBlobStoragePluginOptions>(
	incoming: AzureBlobStoragePluginOptions &
		T = {} as AzureBlobStoragePluginOptions & T,
): BaseAzureBlobStoragePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const resolve = createAzureBlobStorageTokenResolver();
	const { DEFAULT: builtin, ...handlers } = errorHandlers;
	const { DEFAULT: fallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'azureblobstorage',
		schema: AzureBlobStorageSchema,
		options,
		hooks: options.hooks,
		endpoints: azureblobstorageEndpoints,
		endpointMeta,
		endpointSchemas,
		webhooks: {},
		authConfig,
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...handlers, ...custom, DEFAULT: fallback ?? builtin },
		keyBuilder: (ctx: Keys, source) =>
			source === 'endpoint'
				? resolve(ctx.tenantId ?? 'default', options, ctx.keys)
				: Promise.resolve(''),
	};
}

export {
	inputs as AzureBlobStorageEndpointInputSchemas,
	outputs as AzureBlobStorageEndpointOutputSchemas,
};
