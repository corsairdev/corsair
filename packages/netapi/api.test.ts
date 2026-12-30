import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { netapiRequest } from './client';
import type { NetapiContext } from './context';
import {
	checkCompromised,
	getDomainRank,
	lookupDomain,
	lookupIp,
} from './endpoints/lookups';

// compromised.check and domains.rank answer without a key, so the live suite
// is opt-in: set NETAPI_LIVE=1, and NETAPI_API_KEY to test the lookups.
const apiKey = process.env.NETAPI_API_KEY;
const enabled = process.env.NETAPI_LIVE === '1' || Boolean(apiKey);
if (!enabled) {
	console.warn(
		'NETAPI_LIVE and NETAPI_API_KEY are not set. Skipping live NetAPI calls.',
	);
} else if (!apiKey) {
	console.warn('NETAPI_API_KEY is not set. Skipping the live lookups.');
}
const live = enabled ? it : it.skip;
const liveWithKey = apiKey ? it : it.skip;

function context(key?: string): NetapiContext {
	// unknown: a partial context with only the key these endpoints read.
	return { key } as unknown as NetapiContext;
}

live('checks a domain against the compromised feed', async () => {
	const result = await checkCompromised(context(apiKey), {
		value: 'example.com',
	});
	expect(result.type).toBe('domain');
	expect(result.listed_now).toBe(false);
});

live('reads the Top 1M rank of github.com', async () => {
	const result = await getDomainRank(context(apiKey), { domain: 'github.com' });
	expect(result.in_top_1m).toBe(true);
	expect(typeof result.rank).toBe('number');
});

live('gets 401 missing_token from lookup-domain without a token', async () => {
	const error = await netapiRequest(undefined, 'lookup-domain', {
		domain: 'github.com',
	}).then(
		() => undefined,
		// unknown: a promise can be rejected with any value; the lines below narrow it.
		(e: unknown) => e,
	);
	expect(error).toBeInstanceOf(ApiError);
	expect(error instanceof ApiError ? error.status : undefined).toBe(401);
	await expect(
		lookupDomain(context(), { domain: 'github.com' }),
	).rejects.toBeInstanceOf(AuthMissingError);
});

liveWithKey('looks up a domain', async () => {
	const result = await lookupDomain(context(apiKey), { domain: 'github.com' });
	expect(result.found).toBe(true);
});

liveWithKey('lists domains on an IP', async () => {
	const result = await lookupIp(context(apiKey), {
		ip: '140.82.121.3',
		limit: 5,
	});
	expect(result.limit).toBe(5);
});
