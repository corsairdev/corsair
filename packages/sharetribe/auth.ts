import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

/** What the key builder hands over: the application of the marketplace. */
export type Credential = { clientId: string; clientSecret: string };
type Grant = { token: string; until: number };

// A token lasts an hour. Calls that need one at once share the request for it.
const grants = new Map<string, Promise<Grant>>();

async function issue({ clientId, clientSecret }: Credential): Promise<Grant> {
	const response = await fetch(
		'https://flex-api.sharetribe.com/v1/auth/token',
		{
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8',
			},
			body: new URLSearchParams({
				client_id: clientId,
				client_secret: clientSecret,
				grant_type: 'client_credentials',
				scope: 'integ',
			}).toString(),
			redirect: 'manual',
			signal: AbortSignal.timeout(20_000),
		},
	).catch(() => {
		throw new Error('Sharetribe sign-in connection failed.');
	});
	if (!response.ok) {
		// A wrong client ID or secret is a sign-in failure, whatever status it has.
		const refused = [400, 401, 403].includes(response.status);
		const status = refused ? 401 : response.status;
		const wait = Number(response.headers.get('retry-after'));
		throw new ApiError(
			{ method: 'POST', url: 'sign-in' },
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: 'sign-in',
				body: {},
			},
			'Sharetribe sign-in failed with ' +
				status +
				'. ' +
				(refused
					? 'Check the client ID and the client secret, and that they are of an Integration API application.'
					: 'Try again later.'),
			{ retryAfter: wait > 0 ? wait * 1000 : undefined },
		);
	}
	// OAuth names these fields. Each one is checked before it is used.
	const data = (await response.json().catch(() => null)) as {
		access_token?: string;
		expires_in?: number;
	} | null;
	const token = data?.access_token;
	if (typeof token !== 'string' || !token || /[^!-~]/.test(token))
		throw new Error('Sharetribe sign-in returned no token.');
	return {
		token,
		until: Date.now() + (Number(data?.expires_in) || 600) * 1000,
	};
}

/** The token to use now. `refused` is one that Sharetribe has just turned down. */
export async function accessToken(
	key: string,
	refused?: string,
): Promise<string> {
	// Made by the key builder in index.ts.
	const credential = JSON.parse(key) as Credential;
	const { clientId, clientSecret } = credential;
	if (![clientId, clientSecret].every((v) => v && !/[^!-~]/.test(v)))
		throw new AuthMissingError('sharetribe', 'api_key');
	const app = createHash('sha256')
		.update(JSON.stringify([clientId, clientSecret]))
		.digest('hex');
	const running = grants.get(app);
	const known = await running?.catch(() => undefined);
	if (known && known.token !== refused && known.until > Date.now() + 60_000)
		return known.token;
	const current = grants.get(app);
	if (current && current !== running) return (await current).token;
	const next = issue(credential);
	if (grants.size >= 256) grants.delete(grants.keys().next().value!);
	grants.set(app, next);
	try {
		return (await next).token;
	} catch (error) {
		if (grants.get(app) === next) grants.delete(app);
		throw error;
	}
}
