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
	domainsPurge,
	domainsRead,
	domainsRevoke,
	domainsSet,
	domainsUsage,
	imagesAdaptive,
	imagesCleanup,
	imagesOptimize,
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
	domains: {
		add: domainsAdd,
		read: domainsRead,
		set: domainsSet,
		revoke: domainsRevoke,
		usage: domainsUsage,
		purge: domainsPurge,
	},
	images: {
		optimize: imagesOptimize,
		status: imagesStatus,
		cleanup: imagesCleanup,
		upload: imagesUpload,
		adaptive: imagesAdaptive,
	},
} as const;
const shortpixelWebhooksNested = {} as const;
export const shortpixelEndpointSchemas = {
	'account.status': {
		input: EndpointInputSchemas['account.status'],
		output: EndpointOutputSchemas['account.status'],
	},
	'domains.add': {
		input: EndpointInputSchemas['domains.add'],
		output: EndpointOutputSchemas['domains.add'],
	},
	'domains.read': {
		input: EndpointInputSchemas['domains.read'],
		output: EndpointOutputSchemas['domains.read'],
	},
	'domains.set': {
		input: EndpointInputSchemas['domains.set'],
		output: EndpointOutputSchemas['domains.set'],
	},
	'domains.revoke': {
		input: EndpointInputSchemas['domains.revoke'],
		output: EndpointOutputSchemas['domains.revoke'],
	},
	'domains.usage': {
		input: EndpointInputSchemas['domains.usage'],
		output: EndpointOutputSchemas['domains.usage'],
	},
	'domains.purge': {
		input: EndpointInputSchemas['domains.purge'],
		output: EndpointOutputSchemas['domains.purge'],
	},
	'images.optimize': {
		input: EndpointInputSchemas['images.optimize'],
		output: EndpointOutputSchemas['images.optimize'],
	},
	'images.status': {
		input: EndpointInputSchemas['images.status'],
		output: EndpointOutputSchemas['images.status'],
	},
	'images.cleanup': {
		input: EndpointInputSchemas['images.cleanup'],
		output: EndpointOutputSchemas['images.cleanup'],
	},
	'images.upload': {
		input: EndpointInputSchemas['images.upload'],
		output: EndpointOutputSchemas['images.upload'],
	},
	'images.adaptive': {
		input: EndpointInputSchemas['images.adaptive'],
		output: EndpointOutputSchemas['images.adaptive'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof shortpixelEndpointsNested
>;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;
const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const shortpixelEndpointMeta = {
	'account.status': read(
		'Get the ShortPixel API key status. Image URLs are not stored.',
	),
	'domains.add': write('Associate a domain with the ShortPixel CDN key.'),
	'domains.read': read('Read the CDN quota status for a domain.'),
	'domains.set': write(
		'Associate the API key with an existing ShortPixel domain.',
	),
	'domains.revoke': destructive(
		'Revoke the ShortPixel CDN association for a domain.',
	),
	'domains.usage': read(
		'Read CDN usage for a domain. Image URLs are not stored.',
	),
	'domains.purge': destructive('Purge stored ShortPixel files for a domain.'),
	'images.optimize': write(
		'Optimize an image by URL. Download URLs are not stored.',
	),
	'images.status': read(
		'Check the optimization status of an image URL. Download URLs are not stored.',
	),
	'images.cleanup': destructive(
		'Remove an image URL from the ShortPixel queue.',
	),
	'images.upload': write(
		'Continue a ShortPixel upload optimization with a temporary file URL. File bytes are not uploaded or stored.',
	),
	'images.adaptive': read('Fetch an adaptive CDN image and discard the bytes.'),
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
