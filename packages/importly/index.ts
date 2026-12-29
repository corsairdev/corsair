import type {
	AuthTypes,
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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Account, Collection, Media, Metadata, Transcript } from './endpoints';
import type {
	ImportlyEndpointInputs,
	ImportlyEndpointOutputs,
} from './endpoints/types';
import {
	ImportlyEndpointInputSchemas,
	ImportlyEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ImportlySchema } from './schema';

export type ImportlyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalImportlyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof importlyEndpointsNested>;
};

export type ImportlyContext = CorsairPluginContext<
	typeof ImportlySchema,
	ImportlyPluginOptions
>;

export type ImportlyKeyBuilderContext =
	KeyBuilderContext<ImportlyPluginOptions>;

export type ImportlyBoundEndpoints = BindEndpoints<
	typeof importlyEndpointsNested
>;

type ImportlyEndpoint<K extends keyof ImportlyEndpointOutputs> =
	CorsairEndpoint<
		ImportlyContext,
		ImportlyEndpointInputs[K],
		ImportlyEndpointOutputs[K]
	>;

export type ImportlyEndpoints = {
	accountBalance: ImportlyEndpoint<'accountBalance'>;
	mediaStartImport: ImportlyEndpoint<'mediaStartImport'>;
	mediaGetImport: ImportlyEndpoint<'mediaGetImport'>;
	transcriptStart: ImportlyEndpoint<'transcriptStart'>;
	transcriptGet: ImportlyEndpoint<'transcriptGet'>;
	metadataStart: ImportlyEndpoint<'metadataStart'>;
	metadataGet: ImportlyEndpoint<'metadataGet'>;
	metadataStartBasic: ImportlyEndpoint<'metadataStartBasic'>;
	metadataGetBasic: ImportlyEndpoint<'metadataGetBasic'>;
	collectionStart: ImportlyEndpoint<'collectionStart'>;
	collectionGet: ImportlyEndpoint<'collectionGet'>;
};

const importlyEndpointsNested = {
	account: {
		balance: Account.balance,
	},
	media: {
		startImport: Media.startImport,
		getImport: Media.getImport,
	},
	transcript: {
		start: Transcript.start,
		get: Transcript.get,
	},
	metadata: {
		start: Metadata.start,
		get: Metadata.get,
		startBasic: Metadata.startBasic,
		getBasic: Metadata.getBasic,
	},
	collection: {
		start: Collection.start,
		get: Collection.get,
	},
} as const;

/**
 * Importly has no webhook capability in Corsair: jobs are polled with the
 * matching `get` operation. (The API can also post a finished job to a
 * `webhookUrl` you pass when starting it.)
 */
const importlyWebhooksNested = {} as const;

export const importlyEndpointSchemas = {
	'account.balance': {
		input: ImportlyEndpointInputSchemas.accountBalance,
		output: ImportlyEndpointOutputSchemas.accountBalance,
	},
	'media.startImport': {
		input: ImportlyEndpointInputSchemas.mediaStartImport,
		output: ImportlyEndpointOutputSchemas.mediaStartImport,
	},
	'media.getImport': {
		input: ImportlyEndpointInputSchemas.mediaGetImport,
		output: ImportlyEndpointOutputSchemas.mediaGetImport,
	},
	'transcript.start': {
		input: ImportlyEndpointInputSchemas.transcriptStart,
		output: ImportlyEndpointOutputSchemas.transcriptStart,
	},
	'transcript.get': {
		input: ImportlyEndpointInputSchemas.transcriptGet,
		output: ImportlyEndpointOutputSchemas.transcriptGet,
	},
	'metadata.start': {
		input: ImportlyEndpointInputSchemas.metadataStart,
		output: ImportlyEndpointOutputSchemas.metadataStart,
	},
	'metadata.get': {
		input: ImportlyEndpointInputSchemas.metadataGet,
		output: ImportlyEndpointOutputSchemas.metadataGet,
	},
	'metadata.startBasic': {
		input: ImportlyEndpointInputSchemas.metadataStartBasic,
		output: ImportlyEndpointOutputSchemas.metadataStartBasic,
	},
	'metadata.getBasic': {
		input: ImportlyEndpointInputSchemas.metadataGetBasic,
		output: ImportlyEndpointOutputSchemas.metadataGetBasic,
	},
	'collection.start': {
		input: ImportlyEndpointInputSchemas.collectionStart,
		output: ImportlyEndpointOutputSchemas.collectionStart,
	},
	'collection.get': {
		input: ImportlyEndpointInputSchemas.collectionGet,
		output: ImportlyEndpointOutputSchemas.collectionGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof importlyEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const importlyEndpointMeta = {
	'account.balance': {
		riskLevel: 'read',
		description: 'Retrieve your remaining credit balance in US dollars',
	},
	'media.startImport': {
		riskLevel: 'destructive',
		description:
			'Start a job that turns a media URL into a downloadable video or audio file',
	},
	'media.getImport': {
		riskLevel: 'read',
		description:
			'Retrieve the status of an import job and, once complete, the download link',
	},
	'transcript.start': {
		riskLevel: 'destructive',
		description:
			'Start a transcript job for a media URL, from captions or speech-to-text',
	},
	'transcript.get': {
		riskLevel: 'read',
		description: 'Retrieve the status or result of a transcript job',
	},
	'metadata.start': {
		riskLevel: 'write',
		description:
			"Start a job that reads a media URL's full metadata and download options",
	},
	'metadata.get': {
		riskLevel: 'read',
		description: 'Retrieve the status or result of a metadata job',
	},
	'metadata.startBasic': {
		riskLevel: 'write',
		description:
			"Start a job that reads a media URL's title, duration and thumbnail",
	},
	'metadata.getBasic': {
		riskLevel: 'read',
		description: 'Retrieve the status or result of a basic metadata job',
	},
	'collection.start': {
		riskLevel: 'write',
		description:
			'Start a job that lists one page of items in a playlist, channel or podcast feed',
	},
	'collection.get': {
		riskLevel: 'read',
		description: 'Retrieve the status or result of a collection listing job',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof importlyEndpointsNested>;

export const importlyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseImportlyPlugin<T extends ImportlyPluginOptions> = CorsairPlugin<
	'importly',
	typeof ImportlySchema,
	typeof importlyEndpointsNested,
	typeof importlyWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalImportlyPlugin = BaseImportlyPlugin<ImportlyPluginOptions>;

export type ExternalImportlyPlugin<T extends ImportlyPluginOptions> =
	BaseImportlyPlugin<T>;

export function importly<const T extends ImportlyPluginOptions>(
	incomingOptions: ImportlyPluginOptions & T = {} as ImportlyPluginOptions & T,
): ExternalImportlyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'importly',
		authConfig: importlyAuthConfig,
		schema: ImportlySchema,
		options: options,
		hooks: options.hooks,
		endpoints: importlyEndpointsNested,
		webhooks: importlyWebhooksNested,
		endpointMeta: importlyEndpointMeta,
		endpointSchemas: importlyEndpointSchemas,
		webhookSchemas: {},
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: ImportlyKeyBuilderContext) => {
			if (options.key) {
				return options.key;
			}

			if (ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (res) {
					return res;
				}
				throw new AuthMissingError('importly', 'api_key');
			}

			throw new AuthMissingError('importly', 'api_key');
		},
	} satisfies InternalImportlyPlugin;
}

export type {
	AccountBalanceInput,
	AccountBalanceOutput,
	CollectionGetInput,
	CollectionGetOutput,
	CollectionStartInput,
	CollectionStartOutput,
	ImportlyEndpointInputs,
	ImportlyEndpointOutputs,
	MediaGetImportInput,
	MediaGetImportOutput,
	MediaStartImportInput,
	MediaStartImportOutput,
	MetadataGetBasicInput,
	MetadataGetBasicOutput,
	MetadataGetInput,
	MetadataGetOutput,
	MetadataStartBasicInput,
	MetadataStartBasicOutput,
	MetadataStartInput,
	MetadataStartOutput,
	TranscriptGetInput,
	TranscriptGetOutput,
	TranscriptStartInput,
	TranscriptStartOutput,
} from './endpoints/types';
export {
	ImportlyEndpointInputSchemas,
	ImportlyEndpointOutputSchemas,
} from './endpoints/types';
export type {
	ImportlyBalance,
	ImportlyBasicMetadata,
	ImportlyBasicMetadataStatus,
	ImportlyCollection,
	ImportlyCollectionItem,
	ImportlyCollectionStatus,
	ImportlyDownloadOptions,
	ImportlyErrorPayload,
	ImportlyImportResult,
	ImportlyImportStatus,
	ImportlyImportTranscript,
	ImportlyJobStatusValue,
	ImportlyMetadata,
	ImportlyMetadataStatus,
	ImportlyQueuedJob,
	ImportlyS3Location,
	ImportlyTranscript,
	ImportlyTranscriptionStatus,
	ImportlyTranscriptSegment,
} from './schema/database';
