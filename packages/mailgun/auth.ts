import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

const hosts = {
	us: 'https://api.mailgun.net',
	eu: 'https://api.eu.mailgun.net',
	au: 'https://api.au.mailgun.net',
} as const;

export const mailgunAccountFields = ['region', 'mailgun_callback_id'] as const;
export type MailgunAuthOptions = { region?: keyof typeof hosts };
export type MailgunStoredKeys = {
	get_region?: () => Promise<string | null | undefined>;
};

function regionOf(region?: string) {
	if (region === undefined || region === 'us') return 'us';
	if (region === 'eu' || region === 'au') return region;
	throw new AuthMissingError(
		'mailgun',
		'api_key',
		'Choose the US, EU, or AU sending region.',
	);
}

async function storedRegion(keys?: MailgunStoredKeys) {
	return regionOf(
		await tryGetStoredKey(
			() => keys?.get_region?.() ?? Promise.resolve(undefined),
		),
	);
}

export async function checkMailgunStoredPairing(
	options: MailgunAuthOptions,
	keys?: MailgunStoredKeys,
) {
	if (options.region && options.region !== (await storedRegion(keys))) {
		throw new AuthMissingError(
			'mailgun',
			'api_key',
			'Use the sending region stored with the Mailgun account.',
		);
	}
}

export async function resolveMailgunTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: MailgunAuthOptions;
		keys?: MailgunStoredKeys;
	},
	_host?: string,
) {
	const configured =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options.region : undefined;
	const region = configured ?? (await storedRegion(ctx.keys));
	const authorization =
		'Basic ' + Buffer.from(`api:${ctx.key}`).toString('base64');
	return {
		base: hosts[regionOf(region)],
		headers: { Authorization: authorization },
		secrets: [ctx.key, authorization],
		query: {},
	};
}
