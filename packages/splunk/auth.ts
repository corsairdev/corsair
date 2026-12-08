import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const splunkAccountFields = ['instance_url', 'auth_scheme'] as const;
export type SplunkAuthOptions = {
	instanceUrl?: string;
	authScheme?: 'Bearer' | 'Splunk';
};
type Getter = () => Promise<string | null | undefined>;
export type SplunkStoredKeys = {
	get_instance_url?: Getter;
	get_auth_scheme?: Getter;
};

function originOf(value?: string) {
	const parsed = value && URL.parse(value.trim());
	if (
		!parsed ||
		parsed.protocol !== 'https:' ||
		parsed.username ||
		parsed.password ||
		parsed.pathname !== '/' ||
		parsed.search ||
		parsed.hash
	) {
		throw new AuthMissingError(
			'splunk',
			'api_key',
			'Set the HTTPS management origin of the Splunk deployment.',
		);
	}
	return parsed.origin;
}

function storedOrigin(keys?: SplunkStoredKeys) {
	return tryGetStoredKey(async () => keys?.get_instance_url?.());
}

export async function checkSplunkStoredPairing(
	options: SplunkAuthOptions,
	keys?: SplunkStoredKeys,
) {
	if (
		options.instanceUrl &&
		originOf(options.instanceUrl) !== originOf(await storedOrigin(keys))
	) {
		throw new AuthMissingError(
			'splunk',
			'api_key',
			'The stored token belongs to a different Splunk deployment.',
		);
	}
	if (options.authScheme) {
		const stored =
			(await tryGetStoredKey(async () => keys?.get_auth_scheme?.())) ??
			'Bearer';
		if (stored !== options.authScheme) {
			throw new AuthMissingError(
				'splunk',
				'api_key',
				'Use the authorization scheme stored with the Splunk token.',
			);
		}
	}
}

export async function resolveSplunkTarget(
	ctx: { key: string; options: SplunkAuthOptions; keys?: SplunkStoredKeys },
	_host?: string,
) {
	const base = originOf(
		ctx.options.instanceUrl ?? (await storedOrigin(ctx.keys)),
	);
	const scheme =
		ctx.options.authScheme ??
		(await tryGetStoredKey(async () => ctx.keys?.get_auth_scheme?.())) ??
		'Bearer';
	if (scheme !== 'Bearer' && scheme !== 'Splunk') {
		throw new AuthMissingError(
			'splunk',
			'api_key',
			'Use Bearer for an authentication token or Splunk for a session key.',
		);
	}
	return {
		base,
		headers: { Authorization: `${scheme} ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}
