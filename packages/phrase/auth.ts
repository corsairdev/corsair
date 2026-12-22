import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

/**
 * Values a connected account stores beside its access token: its data center
 * (eu or us), and the project its webhook deliveries route by.
 */
export const phraseAccountFields = ['data_center', 'project_id'] as const;

/** Phrase Strings API hosts per data center (https://developers.phrase.com/en/api/strings/getting-started). */
export const PHRASE_DATA_CENTERS = {
	eu: 'https://api.phrase.com/v2',
	us: 'https://api.us.app.phrase.com/v2',
} as const;

export type PhraseDataCenter = keyof typeof PHRASE_DATA_CENTERS;

/**
 * Phrase answers 400 to a request without a User-Agent naming the client
 * (https://developers.phrase.com/en/api/strings/getting-started).
 */
export const PHRASE_USER_AGENT = 'Corsair (https://corsair.dev)';

export type PhraseAuthOptions = {
	/** The account's data center: eu (api.phrase.com, the default) or us (api.us.app.phrase.com). */
	dataCenter?: PhraseDataCenter;
};

export type PhraseStoredKeys = {
	[K in (typeof phraseAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

function isDataCenter(value: string): value is PhraseDataCenter {
	return Object.hasOwn(PHRASE_DATA_CENTERS, value);
}

async function stored(read?: () => Promise<string | null | undefined>) {
	const value = read ? await tryGetStoredKey(read) : undefined;
	return value?.trim().toLowerCase() || undefined;
}

/**
 * The base URL and headers for one Phrase Strings call: the access token as
 * `Authorization: token <token>`, on the account's data center.
 */
export async function resolvePhraseTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: PhraseAuthOptions;
		keys?: PhraseStoredKeys;
	},
	_host?: string,
) {
	const options: typeof ctx.options =
		ctx.tenantId === undefined || ctx.tenantId === 'default' ? ctx.options : {};
	const center =
		options.dataCenter ?? (await stored(ctx.keys?.get_data_center)) ?? 'eu';
	if (!isDataCenter(center)) {
		throw new AuthMissingError(
			'phrase',
			'api_key',
			'Set dataCenter (or the stored data_center) to eu or us.',
		);
	}
	return {
		base: PHRASE_DATA_CENTERS[center],
		headers: {
			Authorization: `token ${ctx.key}`,
			'User-Agent': PHRASE_USER_AGENT,
		},
		query: {},
		secrets: [ctx.key],
	};
}
