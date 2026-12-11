import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { jamfApiError, readJamfBody } from './client';

export const jamfAccountFields = [
	'instance_url',
	'client_id',
	'client_secret',
	'webhook_name',
	'webhook_secret',
] as const;
export type JamfAuthOptions = {
	instanceUrl?: string;
	clientId?: string;
	clientSecret?: string;
};
type Keys = {
	[Field in (typeof jamfAccountFields)[number] as `get_${Field}`]?: () => Promise<
		string | null | undefined
	>;
};

export async function stored(
	getter?: () => Promise<string | null | undefined>,
) {
	try {
		return (await getter?.()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function originFor(value?: string): string {
	const url = value ? URL.parse(value) : null;
	if (
		!url ||
		url.protocol !== 'https:' ||
		!/^[a-z0-9-]+\.jamfcloud\.com$/i.test(url.hostname) ||
		url.port ||
		url.username ||
		url.password ||
		url.search ||
		url.hash ||
		url.pathname !== '/'
	) {
		throw new AuthMissingError(
			'jamf',
			'instance_url',
			'Set the HTTPS origin of your Jamf Cloud instance.',
		);
	}
	return url.origin;
}

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

type Credentials = { origin: string; clientId: string; clientSecret: string };
type Token = { token: string; renewAt: number };

async function exchange({
	origin,
	clientId,
	clientSecret,
}: Credentials): Promise<Token> {
	const path = '/api/v1/oauth/token';
	const response = await fetch(new URL(path, origin), {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Jamf Pro token endpoint');
	});
	const body = await readJamfBody(response).catch(() => undefined);
	if (!response.ok)
		throw jamfApiError({ method: 'POST', url: path }, response, body, [
			clientId,
			clientSecret,
		]);
	const result = tokenResponse.safeParse(body);
	if (!result.success)
		throw new Error(
			'Jamf Pro token response is missing access_token or expires_in',
		);
	const lifetime = result.data.expires_in * 1000;
	return {
		token: result.data.access_token,
		renewAt: Date.now() + lifetime - Math.min(30_000, lifetime / 10),
	};
}

export function createJamfTokenResolver() {
	const cache = new Map<
		string,
		{ credentials: Credentials; exchange: Promise<Token> }
	>();
	const resolve = async (
		tenant: string,
		options: JamfAuthOptions,
		keys?: Keys,
	) => {
		const useOptions =
			tenant === 'default' &&
			Boolean(options.instanceUrl || options.clientId || options.clientSecret);
		const [instanceUrl, clientId, clientSecret] = useOptions
			? [options.instanceUrl, options.clientId, options.clientSecret]
			: await Promise.all([
					stored(keys?.get_instance_url),
					stored(keys?.get_client_id),
					stored(keys?.get_client_secret),
				]);
		const origin = originFor(instanceUrl);
		if (!clientId || !clientSecret)
			throw new AuthMissingError(
				'jamf',
				'client_secret',
				'Set the API client ID and secret together.',
			);
		const credentials = { origin, clientId, clientSecret };
		const existing = cache.get(tenant);
		if (
			existing?.credentials.origin === origin &&
			existing.credentials.clientId === clientId &&
			existing.credentials.clientSecret === clientSecret
		) {
			const token = await existing.exchange;
			if (token.renewAt > Date.now())
				return JSON.stringify({ origin, token: token.token });
		}
		const latest = cache.get(tenant);
		const pending =
			latest &&
			latest !== existing &&
			latest.credentials.origin === origin &&
			latest.credentials.clientId === clientId &&
			latest.credentials.clientSecret === clientSecret
				? latest.exchange
				: exchange(credentials);
		cache.delete(tenant);
		cache.set(tenant, { credentials, exchange: pending });
		if (cache.size > 256) {
			const oldest = cache.keys().next().value;
			if (oldest !== undefined) cache.delete(oldest);
		}
		try {
			return JSON.stringify({ origin, token: (await pending).token });
		} catch (error) {
			if (cache.get(tenant)?.exchange === pending) cache.delete(tenant);
			throw error;
		}
	};
	return {
		resolve,
		async invalidate(tenant: string, rejected: string) {
			const current = cache.get(tenant);
			if (!current) return;
			const token = await current.exchange.catch(() => undefined);
			if (cache.get(tenant) === current && token?.token === rejected)
				cache.delete(tenant);
		},
	};
}
