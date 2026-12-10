import { AuthMissingError } from 'corsair/core';
import type { LarkAppCredential } from './auth';
import {
	createLarkTokenResolver,
	forgetLarkTenantToken,
	larkRegionFor,
} from './auth';

// The custom-app exchange (auth-v3/auth/tenant_access_token_internal) and the
// codes of server-docs "common error codes". Lark answers a refusal with a
// non-zero `code` and its `msg`.

const HARBOR: LarkAppCredential = {
	appId: 'cli_a5f0c2e9d4b81013',
	appSecret: 'test-harbor-app-secret',
	region: 'lark',
};

function answer(body: unknown, status = 200, headers?: Record<string, string>) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

function token(value: string, expire = 7200) {
	return answer({ code: 0, msg: 'ok', tenant_access_token: value, expire });
}

/** The error a refused exchange raises. */
async function refusal(response: Response): Promise<Error> {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(response);
	const error = await createLarkTokenResolver()('harbor', HARBOR).catch(
		(caught: unknown) => caught,
	);
	if (!(error instanceof Error)) throw new Error('the exchange did not fail');
	return error;
}

afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

describe('tenant token cache', () => {
	it('keeps one token per tenant and mints each tenant its own', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (_input, init) => {
				const body = JSON.parse(String(init?.body)) as { app_id: string };
				return token(`t-${body.app_id}`);
			});
		const resolve = createLarkTokenResolver();
		const northside = {
			...HARBOR,
			appId: 'cli_b7e1d3f5a9c20468',
			appSecret: 'test-northside-app-secret',
		};
		await expect(resolve('harbor', HARBOR)).resolves.toBe(
			't-cli_a5f0c2e9d4b81013',
		);
		await expect(resolve('northside', northside)).resolves.toBe(
			't-cli_b7e1d3f5a9c20468',
		);
		await expect(resolve('harbor', HARBOR)).resolves.toBe(
			't-cli_a5f0c2e9d4b81013',
		);
		expect(fetchSpy).toHaveBeenCalledTimes(2);
	});

	it('shares one exchange between concurrent calls', async () => {
		let release: (value: Response) => void = () => undefined;
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockImplementation(
			() =>
				new Promise<Response>((done) => {
					release = done;
				}),
		);
		const resolve = createLarkTokenResolver();
		const all = Promise.all([
			resolve('harbor', HARBOR),
			resolve('harbor', HARBOR),
			resolve('harbor', HARBOR),
		]);
		await new Promise((done) => setTimeout(done, 0));
		release(token('t-shared-5a1c'));
		await expect(all).resolves.toEqual([
			't-shared-5a1c',
			't-shared-5a1c',
			't-shared-5a1c',
		]);
		expect(fetchSpy).toHaveBeenCalledTimes(1);
	});

	it('mints again within five minutes of expiry', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('t-short-0001', 240))
			.mockResolvedValueOnce(token('t-long-0002'));
		const resolve = createLarkTokenResolver();
		await expect(resolve('harbor', HARBOR)).resolves.toBe('t-short-0001');
		await expect(resolve('harbor', HARBOR)).resolves.toBe('t-long-0002');
		await expect(resolve('harbor', HARBOR)).resolves.toBe('t-long-0002');
		expect(fetchSpy).toHaveBeenCalledTimes(2);
	});

	it('mints again when the App Secret or region changes', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('t-old-secret'))
			.mockResolvedValueOnce(token('t-new-secret'))
			.mockResolvedValueOnce(token('t-feishu'));
		const resolve = createLarkTokenResolver();
		await resolve('harbor', HARBOR);
		const rotated = { ...HARBOR, appSecret: 'test-rotated-app-secret' };
		await expect(resolve('harbor', rotated)).resolves.toBe('t-new-secret');
		await expect(
			resolve('harbor', { ...rotated, region: 'feishu' }),
		).resolves.toBe('t-feishu');
		expect(String(fetchSpy.mock.calls[2]?.[0])).toBe(
			'https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal',
		);
	});

	it('mints again for a token Lark refused before its expiry', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('t-refused-9e9e'))
			.mockResolvedValueOnce(token('t-fresh-1f1f'));
		const resolve = createLarkTokenResolver();
		await resolve('harbor', HARBOR);
		forgetLarkTenantToken('t-refused-9e9e');
		await expect(resolve('harbor', HARBOR)).resolves.toBe('t-fresh-1f1f');
	});

	it('ignores a token that is not a tenant token', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(token('t-kept-2c2c'));
		const resolve = createLarkTokenResolver();
		await resolve('harbor', HARBOR);
		forgetLarkTenantToken('u-a-user-token');
		await expect(resolve('harbor', HARBOR)).resolves.toBe('t-kept-2c2c');
	});

	it('drops a failed exchange so the next call tries again', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer({ code: 10012, msg: 'get app access token fail' }),
			)
			.mockResolvedValueOnce(token('t-second-try'));
		const resolve = createLarkTokenResolver();
		await expect(resolve('harbor', HARBOR)).rejects.toThrow('code 10012');
		await expect(resolve('harbor', HARBOR)).resolves.toBe('t-second-try');
		expect(fetchSpy).toHaveBeenCalledTimes(2);
	});

	it('sends the App ID and App Secret as JSON and follows no redirect', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(token('t-json-3d3d'));
		await createLarkTokenResolver()('harbor', HARBOR);
		const [url, init] = fetchSpy.mock.calls[0] ?? [];
		expect(String(url)).toBe(
			'https://open.larksuite.com/open-apis/auth/v3/tenant_access_token/internal',
		);
		const sent = init as RequestInit;
		expect(sent.method).toBe('POST');
		expect(sent.redirect).toBe('error');
		expect(new Headers(sent.headers).get('content-type')).toBe(
			'application/json; charset=utf-8',
		);
		expect(JSON.parse(String(sent.body))).toEqual({
			app_id: HARBOR.appId,
			app_secret: HARBOR.appSecret,
		});
	});
});

describe('a refused exchange keeps Lark code and reason (Y75)', () => {
	it.each([
		[10015, 'wrong app secret'],
		[10003, 'invalid param'],
		[10005, 'app id unauthorized'],
		[99991543, 'app_id or app_secret does not exist'],
	])('code %i asks the account to connect again', async (code, msg) => {
		const error = await refusal(answer({ code, msg }, 400));
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error.message).toBe(
			`Lark token exchange 400: ${msg} (code ${code})`,
		);
	});

	it('says the app must be enabled for 10014 (app deactivated)', async () => {
		const error = await refusal(
			answer({ code: 10014, msg: 'app unauthorized' }),
		);
		expect(error).not.toBeInstanceOf(AuthMissingError);
		expect(error.message).toBe(
			'Lark token exchange 200: app unauthorized (code 10014). The app must be enabled in the Lark Developer Console',
		);
	});

	it('keeps any other code as a plain error', async () => {
		const error = await refusal(
			answer({ code: 10013, msg: 'get tenant access token fail' }, 500),
		);
		expect(error).not.toBeInstanceOf(AuthMissingError);
		expect(error.message).toBe(
			'Lark token exchange 500: get tenant access token fail (code 10013)',
		);
	});

	it('never repeats the App ID or App Secret, even when Lark quotes one', async () => {
		const error = await refusal(
			answer(
				{
					code: 10015,
					msg: `wrong app secret for ${HARBOR.appId}: ${HARBOR.appSecret}`,
				},
				400,
			),
		);
		expect(error.message).not.toContain(HARBOR.appId);
		expect(error.message).not.toContain(HARBOR.appSecret);
		expect(error.message).toBe(
			'Lark token exchange 400: wrong app secret for [REDACTED]: [REDACTED] (code 10015)',
		);
	});

	it('shortens a long reason to one line', async () => {
		const error = await refusal(
			answer({ code: 10012, msg: `first line\n\n${'x'.repeat(600)}` }),
		);
		expect(error.message).not.toContain('\n');
		expect(error.message.length).toBeLessThan(360);
	});

	it('says when to try again after the rate limit', async () => {
		const limited = await refusal(
			answer({ code: 99991400, msg: 'request trigger frequency limit' }, 429, {
				'x-ogw-ratelimit-reset': '12',
			}),
		);
		expect(limited.message).toBe(
			'Lark token exchange was rate limited (request trigger frequency limit); retry after 12 seconds',
		);
		const odd = await refusal(
			answer({ code: 99991400 }, 200, { 'x-ogw-ratelimit-reset': 'soon' }),
		);
		expect(odd.message).toBe('Lark token exchange was rate limited');
	});

	it('names a server error or an answer that is not JSON', async () => {
		const down = await refusal(
			new Response('<html>Bad Gateway</html>', { status: 502 }),
		);
		expect(down.message).toBe('Lark token exchange failed with HTTP 502');
		const odd = await refusal(
			new Response('<html>portal</html>', { status: 200 }),
		);
		expect(odd.message).toBe(
			"Lark token exchange 200: the answer was not Lark's JSON",
		);
	});

	it('refuses an answer with code 0 but no token', async () => {
		const error = await refusal(answer({ code: 0, msg: 'ok' }));
		expect(error.message).toBe(
			'Lark token exchange 200: no tenant_access_token in the answer',
		);
	});

	it('says the endpoint was unreachable, without the request', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new TypeError(`fetch failed ${HARBOR.appSecret}`));
		const error = (await createLarkTokenResolver()('harbor', HARBOR).catch(
			(caught: unknown) => caught,
		)) as Error;
		expect(error.message).toBe('Could not reach the Lark token endpoint');
	});
});

describe('region', () => {
	it('uses the option for oauth_2, whatever an account stores', async () => {
		await expect(
			larkRegionFor({
				tenantId: 'harbor',
				options: { authType: 'oauth_2', region: 'feishu' },
				keys: { get_region: async () => 'lark' },
			}),
		).resolves.toBe('feishu');
		await expect(
			larkRegionFor({ options: { authType: 'oauth_2' } }),
		).resolves.toBe('lark');
	});

	it("uses the option when the default tenant's credential comes from options", async () => {
		await expect(
			larkRegionFor({
				options: { authType: 'api_key', appId: 'cli_x', region: 'feishu' },
				keys: { get_region: async () => 'lark' },
			}),
		).resolves.toBe('feishu');
	});

	it("prefers an account's stored region, else the option, else lark", async () => {
		await expect(
			larkRegionFor({
				tenantId: 'harbor',
				options: { authType: 'api_key', region: 'lark' },
				keys: { get_region: async () => 'Feishu ' },
			}),
		).resolves.toBe('feishu');
		await expect(
			larkRegionFor({
				tenantId: 'harbor',
				options: { authType: 'api_key', region: 'feishu' },
				keys: { get_region: async () => null },
			}),
		).resolves.toBe('feishu');
		await expect(
			larkRegionFor({
				tenantId: 'harbor',
				options: { authType: 'api_key' },
				keys: {
					get_region: () => Promise.reject(new Error('No DEK found')),
				},
			}),
		).resolves.toBe('lark');
	});
});
