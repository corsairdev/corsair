import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Account, Google, Instagram, Tiktok, Youtube } from './endpoints';
import type {
	ScrapingRabbitEndpointInputs,
	ScrapingRabbitEndpointOutputs,
} from './endpoints/types';
import {
	ScrapingRabbitEndpointInputSchemas,
	ScrapingRabbitEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ScrapingRabbitSchema } from './schema';

export type ScrapingRabbitPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalScrapingRabbitPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof scrapingRabbitEndpointsNested>;
};

export type ScrapingRabbitContext = CorsairPluginContext<
	typeof ScrapingRabbitSchema,
	ScrapingRabbitPluginOptions
>;

export type ScrapingRabbitKeyBuilderContext =
	KeyBuilderContext<ScrapingRabbitPluginOptions>;

export type ScrapingRabbitBoundEndpoints = BindEndpoints<
	typeof scrapingRabbitEndpointsNested
>;

export type ScrapingRabbitEndpoints = {
	[K in keyof ScrapingRabbitEndpointOutputs]: CorsairEndpoint<
		ScrapingRabbitContext,
		ScrapingRabbitEndpointInputs[K],
		ScrapingRabbitEndpointOutputs[K]
	>;
};

const scrapingRabbitEndpointsNested = {
	account: {
		credits: Account.credits,
	},
	youtube: {
		transcript: Youtube.transcript,
	},
	tiktok: {
		profile: Tiktok.profile,
	},
	instagram: {
		profile: Instagram.profile,
	},
	google: {
		searchLight: Google.searchLight,
		mapsSearch: Google.mapsSearch,
		mapsPlace: Google.mapsPlace,
		mapsReviews: Google.mapsReviews,
	},
} as const;

export const scrapingRabbitEndpointSchemas = {
	'account.credits': {
		input: ScrapingRabbitEndpointInputSchemas.accountCredits,
		output: ScrapingRabbitEndpointOutputSchemas.accountCredits,
	},
	'youtube.transcript': {
		input: ScrapingRabbitEndpointInputSchemas.youtubeTranscript,
		output: ScrapingRabbitEndpointOutputSchemas.youtubeTranscript,
	},
	'tiktok.profile': {
		input: ScrapingRabbitEndpointInputSchemas.tiktokProfile,
		output: ScrapingRabbitEndpointOutputSchemas.tiktokProfile,
	},
	'instagram.profile': {
		input: ScrapingRabbitEndpointInputSchemas.instagramProfile,
		output: ScrapingRabbitEndpointOutputSchemas.instagramProfile,
	},
	'google.searchLight': {
		input: ScrapingRabbitEndpointInputSchemas.googleSearchLight,
		output: ScrapingRabbitEndpointOutputSchemas.googleSearchLight,
	},
	'google.mapsSearch': {
		input: ScrapingRabbitEndpointInputSchemas.googleMapsSearch,
		output: ScrapingRabbitEndpointOutputSchemas.googleMapsSearch,
	},
	'google.mapsPlace': {
		input: ScrapingRabbitEndpointInputSchemas.googleMapsPlace,
		output: ScrapingRabbitEndpointOutputSchemas.googleMapsPlace,
	},
	'google.mapsReviews': {
		input: ScrapingRabbitEndpointInputSchemas.googleMapsReviews,
		output: ScrapingRabbitEndpointOutputSchemas.googleMapsReviews,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof scrapingRabbitEndpointsNested
>;

const scrapingRabbitEndpointMeta = {
	'account.credits': {
		riskLevel: 'read',
		description:
			'Read the credits left on the account; free, but it counts toward the rate limit',
	},
	'youtube.transcript': {
		riskLevel: 'read',
		description:
			'Get the transcript of a YouTube video from its captions, as timed lines or plain text; costs 10 credits a call',
	},
	'tiktok.profile': {
		riskLevel: 'read',
		description:
			'Get the public profile of a TikTok account with its follower, like and video counts; costs 10 credits',
	},
	'instagram.profile': {
		riskLevel: 'read',
		description:
			'Get the public profile of an Instagram account with its bio, links and counts; costs 10 credits',
	},
	'google.searchLight': {
		riskLevel: 'read',
		description:
			'Get the organic Google results for a search, about 10 a page; costs 25 credits a page',
	},
	'google.mapsSearch': {
		riskLevel: 'read',
		description:
			'Find places on Google Maps with their rating, address, phone and website, about 20 a page; costs 10 credits a page',
	},
	'google.mapsPlace': {
		riskLevel: 'read',
		description:
			'Get one Google Maps place by name, data_id or link, with its rating, address and opening hours; costs 10 credits',
	},
	'google.mapsReviews': {
		riskLevel: 'read',
		description:
			'Get the reviews of a Google Maps place, up to 20 a page, with a token for the next page; costs 10 credits a page',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof scrapingRabbitEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

export type BaseScrapingRabbitPlugin<T extends ScrapingRabbitPluginOptions> =
	CorsairPlugin<
		'scrapingrabbit',
		typeof ScrapingRabbitSchema,
		typeof scrapingRabbitEndpointsNested,
		{},
		T,
		typeof defaultAuthType
	>;

export type InternalScrapingRabbitPlugin =
	BaseScrapingRabbitPlugin<ScrapingRabbitPluginOptions>;

export type ExternalScrapingRabbitPlugin<
	T extends ScrapingRabbitPluginOptions,
> = BaseScrapingRabbitPlugin<T>;

/**
 * The key from the database, or nothing. Without a database there is no key manager, and Corsair throws for a tenant
 * that never stored anything: both mean that the key is missing.
 */
async function storedKey(ctx: ScrapingRabbitKeyBuilderContext) {
	try {
		return await ctx.keys?.get_api_key();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) {
			return null;
		}
		throw error;
	}
}

export function scrapingrabbit<const T extends ScrapingRabbitPluginOptions>(
	incomingOptions: ScrapingRabbitPluginOptions &
		T = {} as ScrapingRabbitPluginOptions & T,
): ExternalScrapingRabbitPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'scrapingrabbit',
		schema: ScrapingRabbitSchema,
		options,
		hooks: options.hooks,
		endpoints: scrapingRabbitEndpointsNested,
		webhooks: {},
		endpointMeta: scrapingRabbitEndpointMeta,
		endpointSchemas: scrapingRabbitEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: ScrapingRabbitKeyBuilderContext) => {
			// The configured key belongs to the default login only. Another tenant, or
			// an account chosen by name, must never spend its credits.
			const isDefaultLogin =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const key = (isDefaultLogin && options.key) || (await storedKey(ctx));
			if (!key) throw new AuthMissingError('scrapingrabbit', 'api_key');
			return key;
		},
	} satisfies InternalScrapingRabbitPlugin;
}

export type {
	ScrapingRabbitEndpointInputs,
	ScrapingRabbitEndpointOutputs,
} from './endpoints/types';
