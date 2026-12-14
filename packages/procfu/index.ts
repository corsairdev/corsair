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
import { procfuEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ProcfuSchema } from './schema';

export type ProcfuPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** ProcFu secret token. Sent as HTTP Basic authorization. */
	key?: string;
	hooks?: InternalProcfuPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof procfuEndpointsNested>;
};

export const procfuAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ProcfuContext = CorsairPluginContext<
	typeof ProcfuSchema,
	ProcfuPluginOptions,
	undefined,
	typeof procfuAuthConfig
>;

export type ProcfuKeyBuilderContext = KeyBuilderContext<
	ProcfuPluginOptions,
	typeof procfuAuthConfig
>;

const ids = [
	'arrays.diffNew',
	'arrays.diffSame',
	'arrays.diffRemoved',
	'arrays.sort',
	'gpt.ask',
	'gpt.image',
	'files.toFtp',
	'data.dummy',
	'sheets.get',
	'sheets.headers',
	'drive.delete',
	'podio.uploadImage',
] as const;

export const procfuEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof procfuEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const gone = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const procfuEndpointMeta = {
	'arrays.diffNew': read('Return values added between two arrays'),
	'arrays.diffSame': read('Return values shared by two arrays'),
	'arrays.diffRemoved': read('Return values removed between two arrays'),
	'arrays.sort': read('Sort an array'),
	'gpt.ask': write('Ask ProcFu to query a language model'),
	'gpt.image': write('Ask ProcFu to generate an image'),
	'files.toFtp': write('Copy Podio files to an FTP directory'),
	'data.dummy': read('Generate one dummy value'),
	'sheets.get': read('Count rows and list column names in a sheet'),
	'sheets.headers': read('Read the header row of a sheet'),
	'drive.delete': gone('Delete a Google Drive file'),
	'podio.uploadImage': write('Upload an image URL to a Podio field'),
} as const satisfies RequiredPluginEndpointMeta<typeof procfuEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseProcfuPlugin<T extends ProcfuPluginOptions> = CorsairPlugin<
	'procfu',
	typeof ProcfuSchema,
	typeof procfuEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof procfuAuthConfig
>;

export type InternalProcfuPlugin = BaseProcfuPlugin<ProcfuPluginOptions>;
export type ExternalProcfuPlugin<T extends ProcfuPluginOptions> =
	BaseProcfuPlugin<T>;

export function procfu<const T extends ProcfuPluginOptions>(
	incomingOptions: ProcfuPluginOptions & T = {} as ProcfuPluginOptions & T,
): ExternalProcfuPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'procfu',
		authConfig: procfuAuthConfig,
		schema: ProcfuSchema,
		options,
		hooks: options.hooks,
		endpoints: procfuEndpointsNested,
		webhooks: {},
		endpointMeta: procfuEndpointMeta,
		endpointSchemas: procfuEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: ProcfuKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('procfu', 'api_key');
		},
	} satisfies InternalProcfuPlugin;
}
