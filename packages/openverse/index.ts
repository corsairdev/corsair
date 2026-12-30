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
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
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
	/** `managed_pricing` runs calls on Corsair's Openverse application, in Corsair Cloud. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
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
			'Submit a moderation report for one image. This sends the explanation to Openverse. Needs your own Openverse application.',
	},
	'audio.report': {
		riskLevel: 'destructive',
		description:
			'Submit a moderation report for one audio track. This sends the explanation to Openverse. Needs your own Openverse application.',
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
	'images.thumbnail': read(
		'Download an image as a preview up to 600 px wide, or at full size up to 25 MB. Read images.get for who to credit.',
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
	'audio.thumbnail': read(
		'Download the artwork of a recording, up to 25 MB. Only recordings with a `thumbnail` have one.',
	),
	'account.rateLimit': read(
		'Check usage and verification status for your own Openverse application.',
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
const managedCache = createManagedPricingCredentialCache();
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
	const options = { ...incoming, authType: incoming.authType ?? 'api_key' };
	// managed_pricing runs on Corsair's application, which core gets from Hub
	// without asking the keyBuilder, so a passed one would be dropped silently.
	if (
		options.authType === 'managed_pricing' &&
		(options.key || options.clientId)
	)
		throw new Error(
			"openverse: `key` and `clientId` can't be used with authType 'managed_pricing', which runs on Corsair's Openverse application. Drop them, or use authType 'api_key' to call Openverse with your own.",
		);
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
			if (ctx.authType === 'managed_pricing')
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'openverse',
					cache: managedCache,
					operation: ctx.meteredOperationId,
				});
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
