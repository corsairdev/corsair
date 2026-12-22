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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tokenSource } from './client';
import { openverseEndpoints } from './endpoints';
import type { OpenverseOperation } from './endpoints/types';
import {
	OpenverseEndpointInputSchemas,
	OpenverseEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OpenverseSchema } from './schema';

export { OpenverseEndpointInputSchemas, OpenverseEndpointOutputSchemas };
export type {
	OpenverseEndpointInputs,
	OpenverseEndpointOutputs,
	OpenverseOperation,
} from './endpoints/types';

export const openverseAuthConfig = {
	api_key: { account: ['client_id'] as const },
} as const satisfies PluginAuthConfig;

export type OpenversePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Openverse application secret for the default account. Leave both fields unset for anonymous searches. */
	key?: string;
	clientId?: string;
	hooks?: OpenversePlugin<OpenversePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof openverseEndpoints>;
};
export type OpenverseContext = CorsairPluginContext<
	typeof OpenverseSchema,
	OpenversePluginOptions,
	undefined,
	typeof openverseAuthConfig
>;
export type OpenverseBoundEndpoints = BindEndpoints<typeof openverseEndpoints>;
export type OpenversePlugin<T extends OpenversePluginOptions> = CorsairPlugin<
	'openverse',
	typeof OpenverseSchema,
	typeof openverseEndpoints,
	{},
	T,
	'api_key',
	typeof openverseAuthConfig
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'images.report': {
		riskLevel: 'destructive',
		description:
			'Submit a moderation report for one image. This sends the explanation to Openverse.',
	},
	'audio.report': {
		riskLevel: 'destructive',
		description:
			'Submit a moderation report for one audio track. This sends the explanation to Openverse.',
	},
	'images.search': read(
		'Search openly licensed images by keyword, creator, license, source and format.',
	),
	'images.get': read(
		'Read an Openverse image record with attribution and license links.',
	),
	'images.related': read('Find records related to a single image identifier.'),
	'images.sources': read('List image sources and indexed media counts.'),
	'images.oembed': read(
		'Read oEmbed attribution and dimensions for an Openverse image.',
	),
	'audio.search': read(
		'Search openly licensed audio by keyword, creator, license, source and format.',
	),
	'audio.get': read(
		'Read an Openverse audio record with attribution and license links.',
	),
	'audio.related': read('Find records related to a single audio identifier.'),
	'audio.sources': read('List audio sources and indexed media counts.'),
	'audio.waveform': read(
		'Read waveform peaks for a recording without downloading audio.',
	),
	'account.rateLimit': read(
		'Check usage and verification status for an authenticated application.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof openverseEndpoints>;

type Schemas = {
	[K in OpenverseOperation]: {
		input: (typeof OpenverseEndpointInputSchemas)[K];
		output: (typeof OpenverseEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const openverseEndpointSchemas = Object.fromEntries(
	(Object.keys(OpenverseEndpointInputSchemas) as OpenverseOperation[]).map(
		(id) => [
			id,
			{
				input: OpenverseEndpointInputSchemas[id],
				output: OpenverseEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof openverseEndpoints>;

type KeyContext = KeyBuilderContext<
	OpenversePluginOptions,
	typeof openverseAuthConfig
>;
async function stored(
	read: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await read();
	} catch (error) {
		if (
			error instanceof Error &&
			/^(No DEK found for account|Account not found for tenant)/.test(
				error.message,
			)
		)
			return undefined;
		throw new Error('Could not read stored Openverse credentials');
	}
}
export function openverse<const T extends OpenversePluginOptions>(
	incoming: OpenversePluginOptions & T = {} as OpenversePluginOptions & T,
): OpenversePlugin<T> {
	const exchange = tokenSource();
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openverse',
		schema: OpenverseSchema,
		authConfig: openverseAuthConfig,
		options,
		hooks: options.hooks,
		endpoints: openverseEndpoints,
		webhooks: {},
		endpointSchemas: openverseEndpointSchemas,
		endpointMeta: meta,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			// A saved connection and the factory defaults may identify different accounts.
			// Never complete a partial saved connection with fields from the other source.
			const saved = await Promise.all([
				stored(() => ctx.keys?.get_api_key?.()),
				stored(() => ctx.keys?.get_client_id?.()),
			]);
			const [secret, clientId] =
				fallback && saved.every((field) => field == null)
					? ([options.key, options.clientId] as const)
					: saved;

			if (
				!secret &&
				!clientId &&
				ctx.meteredOperationId !== 'account.rateLimit'
			)
				return '';
			if (!secret?.trim()) throw new AuthMissingError('openverse', 'api_key');
			if (!clientId?.trim())
				throw new AuthMissingError('openverse', 'client_id');
			return exchange(ctx.tenantId, clientId, secret);
		},
	};
}
