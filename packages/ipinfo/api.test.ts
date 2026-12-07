import util from 'node:util';
import { ZodError } from 'zod';
import { IpinfoAPIError, makeIpinfoRequest } from './client';
import { Account, Asn, Domains, Ip } from './endpoints';
import { IpinfoEndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ipinfoTestContext } from './test-fixtures';

// Live smoke tests against IPinfo. Excluded from default `pnpm test` via
// jest.config.cjs and CI's testPathIgnorePatterns; run explicitly with:
//   IPINFO_API_KEY=... pnpm --filter @corsair-dev/ipinfo test:live

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const API_KEY = process.env.IPINFO_API_KEY;
const describeLive = API_KEY ? describe : describe.skip;

if (!API_KEY) {
	console.warn(
		'IPINFO_API_KEY is not set; skipping live @corsair-dev/ipinfo smoke tests.',
	);
}

type HandlerName = keyof typeof errorHandlers;

function classifyError(error: Error): HandlerName {
	const name = (Object.keys(errorHandlers) as HandlerName[]).find((key) =>
		errorHandlers[key].match(error),
	);
	if (!name) throw new Error('DEFAULT handler should always match');
	return name;
}

async function runOrExpectPlanError<T>(
	fn: () => Promise<T>,
	apiKey: string,
): Promise<
	{ status: 'ok'; data: T } | { status: 'plan_error'; error: IpinfoAPIError }
> {
	try {
		return { status: 'ok', data: await fn() };
	} catch (err) {
		if (!(err instanceof IpinfoAPIError)) throw err;
		expect(err.isPlanError).toBe(true);
		expect(err.isAuthError).toBe(false);
		expect(classifyError(err)).toBe('PLAN_ERROR');
		expect(err.message).not.toContain(apiKey);
		expect(util.inspect(err, { depth: 10 })).not.toContain(apiKey);
		return { status: 'plan_error', error: err };
	}
}

describeLive('IPinfo live API smoke suite', () => {
	const apiKey = API_KEY as string;
	const ctx = ipinfoTestContext(apiKey);

	describe('account and free-tier lookups', () => {
		it('account.getQuota parses /me and strips the echoed token', async () => {
			const result = IpinfoEndpointOutputSchemas.accountGetQuota.parse(
				await Account.getQuota(ctx, {}),
			);

			expect(typeof result.requests.limit).toBe('number');
			expect(typeof result.requests.remaining).toBe('number');
			expect('token' in result).toBe(false);
			expect(JSON.stringify(result)).not.toContain(apiKey);
		});

		it('ip.lookupLite resolves 8.8.8.8 on api.ipinfo.io/lite', async () => {
			const result = IpinfoEndpointOutputSchemas.ipLookupLite.parse(
				await Ip.lookupLite(ctx, { ip: '8.8.8.8' }),
			);

			expect(result.ip).toBe('8.8.8.8');
			expect(result.asn).toBe('AS15169');
			expect(result.country_code).toBe('US');
		});

		it('ip.lookup resolves IPv4 (8.8.8.8) on ipinfo.io', async () => {
			const result = IpinfoEndpointOutputSchemas.ipLookup.parse(
				await Ip.lookup(ctx, { ip: '8.8.8.8' }),
			);

			expect(result.ip).toBe('8.8.8.8');
			expect(result.hostname).toBe('dns.google');
			expect(result.country).toBe('US');
			expect(result.anycast).toBe(true);
		});

		it('ip.lookup resolves IPv6 (2001:4860:4860::8888) on ipinfo.io', async () => {
			const result = IpinfoEndpointOutputSchemas.ipLookup.parse(
				await Ip.lookup(ctx, { ip: '2001:4860:4860::8888' }),
			);

			expect(result.ip).toBe('2001:4860:4860::8888');
			expect(result.country).toBe('US');
		});

		it('ip.batch resolves multiple IPs on lite and legacy tiers', async () => {
			const liteBatch = IpinfoEndpointOutputSchemas.ipBatch.parse(
				await Ip.batch(ctx, {
					queries: ['8.8.8.8', '1.1.1.1'],
					tier: 'lite',
				}),
			);
			expect(liteBatch.count).toBe(2);
			expect(
				IpinfoEndpointOutputSchemas.ipLookupLite.parse(
					liteBatch.results['8.8.8.8'],
				).asn,
			).toBe('AS15169');
			expect(
				IpinfoEndpointOutputSchemas.ipLookupLite.parse(
					liteBatch.results['1.1.1.1'],
				).asn,
			).toBe('AS13335');

			const legacyBatch = IpinfoEndpointOutputSchemas.ipBatch.parse(
				await Ip.batch(ctx, {
					queries: ['8.8.8.8', '1.1.1.1'],
					tier: 'legacy',
				}),
			);
			expect(legacyBatch.count).toBe(2);
			expect(
				IpinfoEndpointOutputSchemas.ipLookup.parse(
					legacyBatch.results['8.8.8.8'],
				).hostname,
			).toBe('dns.google');
		});
	});

	describe('plan-gated endpoints', () => {
		it('ip.lookupCore parses response or classifies plan restriction as PLAN_ERROR', async () => {
			const outcome = await runOrExpectPlanError(
				() => Ip.lookupCore(ctx, { ip: '8.8.8.8' }),
				apiKey,
			);
			if (outcome.status === 'ok') {
				const parsed = IpinfoEndpointOutputSchemas.ipLookupCore.parse(
					outcome.data,
				);
				expect(parsed.ip).toBe('8.8.8.8');
			} else {
				expect(outcome.error.status).toBe(403);
			}
		});

		it('ip.batch (default lookup tier) parses response or classifies plan restriction as PLAN_ERROR', async () => {
			const outcome = await runOrExpectPlanError(
				() => Ip.batch(ctx, { queries: ['8.8.8.8', '1.1.1.1'] }),
				apiKey,
			);
			if (outcome.status === 'ok') {
				const parsed = IpinfoEndpointOutputSchemas.ipBatch.parse(outcome.data);
				expect(parsed.count).toBe(2);
				expect(
					IpinfoEndpointOutputSchemas.ipLookupCore.parse(
						parsed.results['8.8.8.8'],
					).ip,
				).toBe('8.8.8.8');
			} else {
				expect(outcome.error.isPlanError).toBe(true);
			}
		});

		it('ip.getResidentialProxy parses response or classifies plan restriction as PLAN_ERROR', async () => {
			const outcome = await runOrExpectPlanError(
				() => Ip.getResidentialProxy(ctx, { ip: '175.107.211.204' }),
				apiKey,
			);
			if (outcome.status === 'ok') {
				const parsed = IpinfoEndpointOutputSchemas.ipGetResidentialProxy.parse(
					outcome.data,
				);
				expect(parsed).toBeDefined();
			} else {
				expect([401, 403]).toContain(outcome.error.status);
			}
		});

		it('asn.get parses response or classifies plan restriction as PLAN_ERROR', async () => {
			const outcome = await runOrExpectPlanError(
				() => Asn.get(ctx, { asn: 'AS15169' }),
				apiKey,
			);
			if (outcome.status === 'ok') {
				const parsed = IpinfoEndpointOutputSchemas.asnGet.parse(outcome.data);
				expect(parsed.asn).toBe('AS15169');
			} else {
				expect([401, 403]).toContain(outcome.error.status);
			}
		});

		it('domains.listHosted parses response or classifies plan restriction as PLAN_ERROR', async () => {
			const outcome = await runOrExpectPlanError(
				() =>
					Domains.listHosted(ctx, {
						ip: '198.35.26.96',
						page: 0,
						limit: 5,
					}),
				apiKey,
			);
			if (outcome.status === 'ok') {
				const parsed = IpinfoEndpointOutputSchemas.domainsListHosted.parse(
					outcome.data,
				);
				expect(Array.isArray(parsed.domains)).toBe(true);
			} else {
				expect([401, 403]).toContain(outcome.error.status);
			}
		});

		it('domains.getRanges parses response or classifies plan restriction as PLAN_ERROR', async () => {
			const outcome = await runOrExpectPlanError(
				() => Domains.getRanges(ctx, { domain: 'nytimes.com' }),
				apiKey,
			);
			if (outcome.status === 'ok') {
				const parsed = IpinfoEndpointOutputSchemas.domainsGetRanges.parse(
					outcome.data,
				);
				expect(parsed.domain).toBe('nytimes.com');
			} else {
				expect([401, 403]).toContain(outcome.error.status);
			}
		});
	});

	describe('error paths', () => {
		it('classifies a bad token as 403 Unknown token AUTH_ERROR without retries', async () => {
			const badCtx = ipinfoTestContext('invalid-token-probe-000');

			const err = await Ip.lookup(badCtx, { ip: '8.8.8.8' }).catch(
				// unknown: a rejection can be any value until the test checks it.
				(e: unknown) => e,
			);
			expect(err).toBeInstanceOf(IpinfoAPIError);
			const apiErr = err as IpinfoAPIError;
			expect(apiErr.status).toBe(403);
			expect(apiErr.title).toBe('Unknown token');
			expect(apiErr.isAuthError).toBe(true);
			expect(apiErr.isPlanError).toBe(false);
			expect(classifyError(apiErr)).toBe('AUTH_ERROR');
			expect(await errorHandlers.AUTH_ERROR.handler()).toEqual({
				maxRetries: 0,
			});
		});

		it('classifies a bad token on legacy batch HTTP 200 envelope as AUTH_ERROR', async () => {
			const badCtx = ipinfoTestContext('invalid-token-probe-000');

			const err = await Ip.batch(badCtx, {
				queries: ['8.8.8.8'],
				tier: 'legacy',
				// unknown: a rejection can be any value until the test checks it.
			}).catch((e: unknown) => e);
			expect(err).toBeInstanceOf(IpinfoAPIError);
			const apiErr = err as IpinfoAPIError;
			expect(apiErr.status).toBe(403);
			expect(apiErr.title).toBe('Unknown token');
			expect(apiErr.isAuthError).toBe(true);
			expect(classifyError(apiErr)).toBe('AUTH_ERROR');
		});

		it('handles malformed IP locally (ZodError) and remotely (404 legacy, 400 lite)', async () => {
			const localErr = await Ip.lookup(ctx, { ip: 'not-an-ip' }).catch(
				// unknown: a rejection can be any value until the test checks it.
				(e: unknown) => e,
			);
			expect(localErr).toBeInstanceOf(ZodError);
			expect(classifyError(localErr as Error)).toBe('VALIDATION_ERROR');

			const legacyErr = await makeIpinfoRequest(apiKey, {
				host: 'legacy',
				method: 'GET',
				path: '/not-an-ip',
				// unknown: a rejection can be any value until the test checks it.
			}).catch((e: unknown) => e);
			expect(legacyErr).toBeInstanceOf(IpinfoAPIError);
			expect((legacyErr as IpinfoAPIError).status).toBe(404);
			expect((legacyErr as IpinfoAPIError).title).toBe('Wrong ip');
			expect(classifyError(legacyErr as Error)).toBe('NOT_FOUND_ERROR');

			const liteErr = await makeIpinfoRequest(apiKey, {
				host: 'api',
				method: 'GET',
				path: '/lite/not-an-ip',
				// unknown: a rejection can be any value until the test checks it.
			}).catch((e: unknown) => e);
			expect(liteErr).toBeInstanceOf(IpinfoAPIError);
			expect((liteErr as IpinfoAPIError).status).toBe(400);
			expect((liteErr as IpinfoAPIError).isAuthError).toBe(false);
			expect(classifyError(liteErr as Error)).toBe('VALIDATION_ERROR');
		});

		it('classifies unknown ASN live response cleanly (NOT_FOUND_ERROR or PLAN_ERROR)', async () => {
			const err = await Asn.get(ctx, { asn: 'AS9999999999' }).catch(
				// unknown: a rejection can be any value until the test checks it.
				(e: unknown) => e,
			);
			expect(err).toBeInstanceOf(IpinfoAPIError);
			const apiErr = err as IpinfoAPIError;
			const classification = classifyError(apiErr);
			if (apiErr.status === 404) {
				expect(classification).toBe('NOT_FOUND_ERROR');
			} else {
				expect([401, 403]).toContain(apiErr.status);
				expect(apiErr.isPlanError).toBe(true);
				expect(classification).toBe('PLAN_ERROR');
			}
		});
	});
});
