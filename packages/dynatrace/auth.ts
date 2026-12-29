import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const dynatraceCallInstance = Symbol('dynatraceCallInstance');

export const dynatraceAccountFields = ['instance_url'] as const;

export type DynatraceAuthOptions = {
	/** HTTPS SaaS environment origin or ActiveGate URL ending in /e/{environment}. */
	instanceUrl?: string;
};

export type DynatraceStoredKeys = {
	get_instance_url?: () => Promise<string | null | undefined>;
};

function baseUrl(input: string): string {
	const url = URL.parse(input);
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.search ||
		url.hash
	) {
		throw new AuthMissingError(
			'dynatrace',
			'api_key',
			'Use the HTTPS Dynatrace environment or ActiveGate URL.',
		);
	}
	if (
		/^[a-z0-9][a-z0-9-]*\.live\.dynatrace\.com$/i.test(url.hostname) &&
		!url.port &&
		url.pathname === '/'
	) {
		return url.origin;
	}
	if (/^\/e\/[a-z0-9][a-z0-9-]*\/?$/i.test(url.pathname)) {
		return url.origin + url.pathname.replace(/\/$/, '');
	}
	throw new AuthMissingError(
		'dynatrace',
		'api_key',
		'Use a Dynatrace SaaS origin or an ActiveGate environment URL.',
	);
}

export async function storedInstance(keys?: DynatraceStoredKeys) {
	return keys?.get_instance_url
		? (await tryGetStoredKey(keys.get_instance_url))?.trim()
		: undefined;
}

export async function resolveDynatraceTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: DynatraceAuthOptions;
		keys?: DynatraceStoredKeys;
		[dynatraceCallInstance]?: string;
	},
	_host?: string,
) {
	const options: typeof ctx.options =
		ctx.tenantId === undefined || ctx.tenantId === 'default' ? ctx.options : {};
	const instance =
		ctx[dynatraceCallInstance] ??
		(options.instanceUrl?.trim() || (await storedInstance(ctx.keys)));
	if (!instance)
		throw new AuthMissingError(
			'dynatrace',
			'api_key',
			'Set the Dynatrace environment URL.',
		);
	return {
		base: baseUrl(instance),
		headers: { Authorization: `Api-Token ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}

export function checkDynatraceStoredPairing(
	options: DynatraceAuthOptions,
	instance: string | undefined,
) {
	const override = options.instanceUrl?.trim();
	if (!override) return;
	if (!instance || baseUrl(instance) !== baseUrl(override)) {
		throw new AuthMissingError(
			'dynatrace',
			'api_key',
			'The stored token belongs to a different environment.',
		);
	}
}
