import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

/**
 * influxdb is self-hosted or InfluxDB Cloud (TSM): every instance has its
 * own API, at `<instance>/api/v2`, and its own API tokens.
 * The instance URL is account config beside the key.
 */
export const influxdbAccountFields = [
	'instance_url',
	'webhook_signature',
	'webhook_endpoint_id',
] as const;

export type InfluxdbAuthOptions = {
	/**
	 * The influxdb instance the key belongs to (`https://influx.example.test`,
	 * `https://us-west-2-1.aws.cloud2.influxdata.com`), with or without `/api/v2`. Overrides the
	 * account's stored `instance_url`.
	 */
	instanceUrl?: string;
};

export type InfluxdbStoredKeys = {
	get_webhook_endpoint_id?: () => Promise<string | null | undefined>;
	get_instance_url?: () => Promise<string | null | undefined>;
};

export type InfluxdbTarget = {
	base: string;
	headers: Record<string, string>;
	query: Record<string, string>;
	/** Credential values to scrub from error bodies. */
	secrets: string[];
};

/**
 * Loopback hosts only: `localhost`, `127.x.x.x` and `::1`. A `.local` name can
 * resolve to another machine, and plain HTTP to it would carry the key across
 * the network.
 */
export function isLocalHost(hostname: string): boolean {
	const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
	return (
		host === 'localhost' || host === '::1' || /^127(\.\d{1,3}){3}$/.test(host)
	);
}

/**
 * The API root for an instance URL. The account may store the instance
 * address (`https://influx.example.test`) or the API root
 * (`https://influx.example.test/api/v2`); both land on `<instance>/api/v2`.
 */
export function normalizeInfluxdbInstanceUrl(raw: string | undefined): string {
	const trimmed = (raw ?? '').trim();
	if (!trimmed) throw new Error('[influxdb] instance URL is required');
	let parsed: URL;
	try {
		parsed = new URL(trimmed);
	} catch {
		throw new Error(
			'[influxdb] instance URL must be an absolute http(s) URL, for example https://influx.example.test',
		);
	}
	if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
		throw new Error('[influxdb] instance URL must use http or https');
	}
	if (parsed.protocol === 'http:' && !isLocalHost(parsed.hostname)) {
		// The key travels in a header, which plain HTTP would carry in the clear.
		throw new Error(
			'[influxdb] instance URL must use https (plain http is allowed only for loopback hosts: localhost, 127.0.0.1, [::1])',
		);
	}
	if (parsed.username || parsed.password) {
		throw new Error('[influxdb] instance URL must not include credentials');
	}
	if (parsed.search || parsed.hash) {
		throw new Error(
			'[influxdb] instance URL must not include a query or fragment',
		);
	}
	let path = parsed.pathname;
	// A loop rather than /\/+$/, which CodeQL flags as ReDoS on long slash runs.
	while (path.endsWith('/')) path = path.slice(0, -1);
	if (path.endsWith('/api/v2')) path = path.slice(0, -'/api/v2'.length);
	return `${parsed.origin}${path}`;
}

async function storedInstance(keys?: InfluxdbStoredKeys): Promise<string> {
	const getter = keys?.get_instance_url;
	return getter ? ((await tryGetStoredKey(getter))?.trim() ?? '') : '';
}

/**
 * Where a call goes and how it signs in: the `instanceUrl` option when set,
 * else the account's stored `instance_url`, with the key in `Authorization`.
 */
export async function resolveInfluxdbTarget(
	ctx: {
		key: string;
		options: InfluxdbAuthOptions;
		keys?: InfluxdbStoredKeys;
		tenantId?: string;
	},
	_host?: string,
): Promise<InfluxdbTarget> {
	const configured =
		ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.instanceUrl
			: undefined;
	const instance = configured?.trim() || (await storedInstance(ctx.keys));
	if (!instance) {
		throw new AuthMissingError(
			'influxdb',
			'api_key',
			'[influxdb] instance URL is not set: connect the account with its influxdb address (for example https://influx.example.test)',
		);
	}
	return {
		base: normalizeInfluxdbInstanceUrl(instance),
		headers: { Authorization: `Token ${ctx.key}` },
		query: {},
		secrets: [],
	};
}

/**
 * A stored key belongs to the stored instance. An `instanceUrl` option that
 * points elsewhere would send it to another host's operator.
 */
export async function checkInfluxdbStoredPairing(
	options: InfluxdbAuthOptions,
	keys?: InfluxdbStoredKeys,
): Promise<void> {
	if (!options.instanceUrl?.trim()) return;
	const stored = await storedInstance(keys);
	if (
		!stored ||
		normalizeInfluxdbInstanceUrl(stored) !==
			normalizeInfluxdbInstanceUrl(options.instanceUrl)
	) {
		throw new AuthMissingError(
			'influxdb',
			'api_key',
			'[influxdb] the stored key belongs to another instance than the instanceUrl option: pass key with instanceUrl, or connect an account for that instance',
		);
	}
}
