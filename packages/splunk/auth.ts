import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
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
	get_api_key?: Getter;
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

const read = (get?: Getter) => tryGetStoredKey(async () => get?.());
const prefix = 'splunk-bound:';
const credentialSchema = z.object({
	origin: z.string(),
	scheme: z.enum(['Bearer', 'Splunk']),
	key: z.string().min(1),
});

function schemeOf(value?: string) {
	if (value === undefined || value === 'Bearer') return 'Bearer';
	if (value === 'Splunk') return 'Splunk';
	throw new AuthMissingError(
		'splunk',
		'api_key',
		'Use Bearer for an authentication token or Splunk for a session key.',
	);
}

export async function bindSplunkKey(
	options: SplunkAuthOptions & { key?: string },
	keys?: SplunkStoredKeys,
) {
	if (options.key) {
		return (
			prefix +
			JSON.stringify({
				origin: originOf(options.instanceUrl),
				scheme: schemeOf(options.authScheme),
				key: options.key,
			})
		);
	}
	const [storedKey, storedOrigin, storedScheme] = await Promise.all([
		read(keys?.get_api_key),
		read(keys?.get_instance_url),
		read(keys?.get_auth_scheme),
	]);
	if (!storedKey) throw new AuthMissingError('splunk', 'api_key');
	const origin = originOf(storedOrigin);
	const scheme = schemeOf(storedScheme);
	if (options.instanceUrl && originOf(options.instanceUrl) !== origin) {
		throw new AuthMissingError(
			'splunk',
			'api_key',
			'The stored token belongs to a different Splunk deployment.',
		);
	}
	if (options.authScheme && options.authScheme !== scheme) {
		throw new AuthMissingError(
			'splunk',
			'api_key',
			'Use the authorization scheme stored with the Splunk token.',
		);
	}
	return prefix + JSON.stringify({ origin, scheme, key: storedKey });
}

export async function resolveSplunkTarget(
	ctx: { key: string; options: SplunkAuthOptions; keys?: SplunkStoredKeys },
	_host?: string,
) {
	const bindings = ctx.key.startsWith(prefix)
		? credentialSchema.parse(JSON.parse(ctx.key.slice(prefix.length)))
		: {
				origin: originOf(
					ctx.options.instanceUrl ?? (await read(ctx.keys?.get_instance_url)),
				),
				scheme: schemeOf(ctx.options.authScheme),
				key: ctx.key,
			};
	return {
		base: originOf(bindings.origin),
		headers: { Authorization: `${bindings.scheme} ${bindings.key}` },
		query: {},
		secrets: [bindings.key],
	};
}
