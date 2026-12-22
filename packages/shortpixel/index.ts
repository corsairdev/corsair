import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { ShortpixelContext } from './context';
import {
	accountStatus,
	domainsAdd,
	domainsPurgeCdn,
	domainsPurgeStorage,
	domainsRead,
	domainsRevoke,
	domainsSet,
	domainsUsage,
	imagesAdaptive,
	imagesAdaptiveUrl,
	imagesCheckUpload,
	imagesCleanup,
	imagesOptimize,
	imagesOptimizeSync,
	imagesStatus,
	imagesUpload,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ShortpixelSchema } from './schema';

export type { ShortpixelContext };

const shortpixelEndpointsNested = {
	account: {
		status: accountStatus,
	},
	images: {
		optimize: imagesOptimize,
		optimizeSync: imagesOptimizeSync,
		upload: imagesUpload,
		checkUpload: imagesCheckUpload,
		status: imagesStatus,
		cleanup: imagesCleanup,
		adaptiveUrl: imagesAdaptiveUrl,
		adaptive: imagesAdaptive,
	},
	domains: {
		read: domainsRead,
		usage: domainsUsage,
		add: domainsAdd,
		set: domainsSet,
		revoke: domainsRevoke,
		purgeStorage: domainsPurgeStorage,
		purgeCdn: domainsPurgeCdn,
	},
} as const;

const shortpixelWebhooksNested = {} as const;

export const shortpixelEndpointSchemas = {
	'account.status': {
		input: EndpointInputSchemas['account.status'],
		output: EndpointOutputSchemas['account.status'],
	},
	'images.optimize': {
		input: EndpointInputSchemas['images.optimize'],
		output: EndpointOutputSchemas['images.optimize'],
	},
	'images.optimizeSync': {
		input: EndpointInputSchemas['images.optimizeSync'],
		output: EndpointOutputSchemas['images.optimizeSync'],
	},
	'images.upload': {
		input: EndpointInputSchemas['images.upload'],
		output: EndpointOutputSchemas['images.upload'],
	},
	'images.checkUpload': {
		input: EndpointInputSchemas['images.checkUpload'],
		output: EndpointOutputSchemas['images.checkUpload'],
	},
	'images.status': {
		input: EndpointInputSchemas['images.status'],
		output: EndpointOutputSchemas['images.status'],
	},
	'images.cleanup': {
		input: EndpointInputSchemas['images.cleanup'],
		output: EndpointOutputSchemas['images.cleanup'],
	},
	'images.adaptiveUrl': {
		input: EndpointInputSchemas['images.adaptiveUrl'],
		output: EndpointOutputSchemas['images.adaptiveUrl'],
	},
	'images.adaptive': {
		input: EndpointInputSchemas['images.adaptive'],
		output: EndpointOutputSchemas['images.adaptive'],
	},
	'domains.read': {
		input: EndpointInputSchemas['domains.read'],
		output: EndpointOutputSchemas['domains.read'],
	},
	'domains.usage': {
		input: EndpointInputSchemas['domains.usage'],
		output: EndpointOutputSchemas['domains.usage'],
	},
	'domains.add': {
		input: EndpointInputSchemas['domains.add'],
		output: EndpointOutputSchemas['domains.add'],
	},
	'domains.set': {
		input: EndpointInputSchemas['domains.set'],
		output: EndpointOutputSchemas['domains.set'],
	},
	'domains.revoke': {
		input: EndpointInputSchemas['domains.revoke'],
		output: EndpointOutputSchemas['domains.revoke'],
	},
	'domains.purgeStorage': {
		input: EndpointInputSchemas['domains.purgeStorage'],
		output: EndpointOutputSchemas['domains.purgeStorage'],
	},
	'domains.purgeCdn': {
		input: EndpointInputSchemas['domains.purgeCdn'],
		output: EndpointOutputSchemas['domains.purgeCdn'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof shortpixelEndpointsNested
>;

// Optimizing spends credits and runs paid AI jobs (upscale, background
// removal), so it is destructive (PLUGIN_PR_RULES R8), like deleting stored
// files or results. Status reads and CDN fetches are metered reads.
const meta = (
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
) => ({ riskLevel, description }) as const;

const shortpixelEndpointMeta = {
	'account.status': meta(
		'read',
		"Read the API key's credits: monthly and one-time quota, calls used, captions quota, plan. Pass siteUrl to also check that ShortPixel can reach that site.",
	),
	'images.optimize': meta(
		'destructive',
		'Optimize up to 100 public image or PDF URLs (Reducer API): lossy, glossy or lossless, resize or AI smart crop, AI upscale, AI background removal, WebP/AVIF conversion. Spends one credit per image that shrinks by more than 5%; each extra WebP/AVIF copy (convertto +webp/+avif) and the AI options (upscale, background removal) use more credits. Status.Code 1 means still processing: call again with the same URLs; 2 means done, with download URLs and sizes.',
	),
	'images.optimizeSync': meta(
		'destructive',
		'Optimize one public image URL and return the optimized file itself, base64 (reducer-sync). Same settings and credit cost as images.optimize.',
	),
	'images.upload': meta(
		'destructive',
		'Upload up to 10 image files (base64) and optimize them (Post-Reducer API). Same settings and credit cost as images.optimize. A file still processing (code 1) returns a temporary OriginalURL: poll it with images.checkUpload instead of uploading again.',
	),
	'images.checkUpload': meta(
		'read',
		'Check uploaded files that were still processing, by the OriginalURL images.upload returned. Only checks the status; pass the same settings as the upload.',
	),
	'images.status': meta(
		'read',
		'Check whether ShortPixel has a result for an image URL sent to images.optimize (code 0 Not found when it has none).',
	),
	'images.cleanup': meta(
		'destructive',
		'Drop optimized results for up to 100 image URLs from ShortPixel, so the next optimize of the same URL starts fresh. The download URLs stop working.',
	),
	'images.adaptiveUrl': meta(
		'read',
		'Build an Adaptive Images CDN URL that resizes, crops, compresses and converts an image on the fly. Makes no request; the image domain must be associated with the account (domains.add).',
	),
	'images.adaptive': meta(
		'read',
		"Fetch an image through the Adaptive Images CDN with the given resize, crop, quality and format settings, and return it base64 with its size and type. Uses the domain's CDN traffic and credits.",
	),
	'domains.read': meta(
		'read',
		'Read the CDN status of a domain: 2 OK, 1 credits almost used up, -1 used up, -2 used up a while ago, -3 unreachable, plus quota and whether an account owns it. Needs no key.',
	),
	'domains.usage': meta(
		'read',
		"Read CDN traffic and credits used per day for a domain owned by this key, with the account's quotas.",
	),
	'domains.add': meta(
		'write',
		'Add a domain to the ShortPixel CDN and associate it with this key. Safe to repeat; a domain another account owns is refused.',
	),
	'domains.set': meta(
		'write',
		'Associate an existing CDN domain that has no owner with this key. Does not create the domain.',
	),
	'domains.revoke': meta(
		'destructive',
		"Remove this key's association with a CDN domain. Only the owner's key can do it.",
	),
	'domains.purgeStorage': meta(
		'destructive',
		'Delete every file ShortPixel stores for a domain owned by this key. example.com and www.example.com are purged separately.',
	),
	'domains.purgeCdn': meta(
		'destructive',
		'Purge every file of a domain owned by this key from the CDN cache and from ShortPixel storage. example.com and www.example.com are purged separately.',
	),
} as const satisfies RequiredPluginEndpointMeta<
	typeof shortpixelEndpointsNested
>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;
export const shortpixelAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;
export type ShortpixelPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalShortpixelPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof shortpixelEndpointsNested>;
};
export type ShortpixelKeyBuilderContext =
	KeyBuilderContext<ShortpixelPluginOptions>;
export type BaseShortpixelPlugin<T extends ShortpixelPluginOptions> =
	CorsairPlugin<
		'shortpixel',
		typeof ShortpixelSchema,
		typeof shortpixelEndpointsNested,
		typeof shortpixelWebhooksNested,
		T,
		typeof defaultAuthType
	>;
export type InternalShortpixelPlugin =
	BaseShortpixelPlugin<ShortpixelPluginOptions>;
export type ExternalShortpixelPlugin<T extends ShortpixelPluginOptions> =
	BaseShortpixelPlugin<T>;
export function shortpixel<const T extends ShortpixelPluginOptions>(
	incomingOptions: ShortpixelPluginOptions & T = {} as ShortpixelPluginOptions &
		T,
): ExternalShortpixelPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'shortpixel',
		authConfig: shortpixelAuthConfig,
		schema: ShortpixelSchema,
		options,
		hooks: options.hooks,
		endpoints: shortpixelEndpointsNested,
		webhooks: shortpixelWebhooksNested,
		endpointMeta: shortpixelEndpointMeta,
		endpointSchemas: shortpixelEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: ShortpixelKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('shortpixel', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('shortpixel', 'api_key');
			return '';
		},
	} satisfies InternalShortpixelPlugin;
}
