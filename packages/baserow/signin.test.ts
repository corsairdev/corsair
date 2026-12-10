import { ApiError } from 'corsair/http';
import {
	BASEROW_API_BASE,
	baserowJwt,
	makeBaserowRequest,
	retryAfterMs,
} from './client';
import { baserowEndpointsNested } from './endpoints/catalog';
import type { BaserowContext } from './index';

// Sign-in, per-call credentials and key-pattern inputs. Only fetch is fake.

type Sent = {
	url: string;
	method: string;
	headers: Headers;
	init: RequestInit | undefined;
};

const jwtFor = (n: number) =>
	`e30.${btoa(JSON.stringify({ exp: 4102444800, n }))}.sig`;

let sent: Sent[] = [];
let accountCounter = 0;

/** A fresh email per test, so no case reuses another's cached token. */
function freshEmail(): string {
	accountCounter += 1;
	return `signin-${accountCounter}-${Date.now()}@example.com`;
}

function ctx(options: Record<string, string> = {}, key = ''): BaserowContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key,
		options: { email: freshEmail(), password: 'pw-signin', ...options },
		keys: { get_api_key: () => Promise.resolve(key || null) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as BaserowContext;
}

function fakeFetch(
	answer: (url: string, init: RequestInit | undefined) => Response,
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
			init,
		});
		return answer(String(input), init);
	});
}

const json = (
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});

const isSignIn = (url: string) => url.endsWith('/api/user/token-auth/');

// `unknown` because the walk goes through nested groups of endpoints.
function endpoint(id: string) {
	let node: unknown = baserowEndpointsNested;
	for (const part of id.split('.'))
		node = (node as Record<string, unknown>)[part];
	return node as (ctx: BaserowContext, input: unknown) => Promise<unknown>;
}

beforeEach(() => {
	sent = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('password sign-in', () => {
	it('signs in once without a database token, refusing redirects, with a deadline', async () => {
		fakeFetch((url) =>
			isSignIn(url) ? json({ access_token: jwtFor(1) }) : json([]),
		);
		await endpoint('workspaces.list')(ctx(), {});
		expect(sent.map((s) => isSignIn(s.url))).toEqual([true, false]);
		expect(sent[0]?.init?.redirect).toBe('error');
		expect(sent[0]?.init?.signal).toBeInstanceOf(AbortSignal);
		expect(sent[1]?.headers.get('authorization')).toBe(`JWT ${jwtFor(1)}`);
	});

	it('signs in again when the password changes, and reuses the token when it does not', async () => {
		let n = 0;
		fakeFetch((url) =>
			isSignIn(url) ? json({ access_token: jwtFor(++n) }) : json([]),
		);
		const email = freshEmail();
		const a = await baserowJwt(BASEROW_API_BASE, email, 'first');
		const again = await baserowJwt(BASEROW_API_BASE, email, 'first');
		const b = await baserowJwt(BASEROW_API_BASE, email, 'second');
		expect(again).toBe(a);
		expect(b).not.toBe(a);
		expect(sent.filter((s) => isSignIn(s.url))).toHaveLength(2);
	});

	it('shares one sign-in between calls that miss the cache together', async () => {
		fakeFetch(() => json({ access_token: jwtFor(7) }));
		const email = freshEmail();
		const tokens = await Promise.all(
			[1, 2, 3].map(() => baserowJwt(BASEROW_API_BASE, email, 'pw')),
		);
		expect(new Set(tokens).size).toBe(1);
		expect(sent).toHaveLength(1);
	});

	it('reports a two-factor challenge instead of caching its token', async () => {
		fakeFetch(() => json({ two_factor_auth: 'totp', token: 'challenge-abc' }));
		const email = freshEmail();
		await expect(baserowJwt(BASEROW_API_BASE, email, 'pw')).rejects.toThrow(
			/two-factor/,
		);
		await expect(baserowJwt(BASEROW_API_BASE, email, 'pw')).rejects.toThrow(
			/two-factor/,
		);
		expect(sent).toHaveLength(2);
	});

	it('keeps the status and Retry-After of a refused sign-in, not the provider text', async () => {
		fakeFetch(() =>
			json(
				{ error: 'ERROR_INVALID_CREDENTIALS', detail: 'pw-signin was wrong' },
				429,
				{
					'retry-after': '5',
				},
			),
		);
		const error = await baserowJwt(
			BASEROW_API_BASE,
			freshEmail(),
			'pw-signin',
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const apiError = error as ApiError;
		expect(apiError.status).toBe(429);
		expect(apiError.retryAfter).toBe(5000);
		expect(JSON.stringify(apiError)).not.toContain('pw-signin');
		expect(apiError.message).toContain('ERROR_INVALID_CREDENTIALS');
	});

	it('keeps an unknown error value, which could echo input, out of the error', async () => {
		fakeFetch(() => json({ error: 'PW_SIGNIN_ECHO' }, 400));
		const error = (await baserowJwt(BASEROW_API_BASE, freshEmail(), 'pw').catch(
			(e: unknown) => e,
		)) as ApiError;
		expect(error.status).toBe(400);
		expect(JSON.stringify(error)).not.toContain('PW_SIGNIN_ECHO');
		expect(error.message).not.toContain('PW_SIGNIN_ECHO');
	});

	it('refuses a base URL with a query or fragment', async () => {
		fakeFetch(() => json([]));
		await expect(
			endpoint('workspaces.list')(
				ctx({ baseUrl: 'https://proxy.example.test/baserow?region=eu' }),
				{},
			),
		).rejects.toThrow(/query or a fragment/);
		expect(sent).toHaveLength(0);
	});

	it('scrubs the JWT from an error body that quotes it back', async () => {
		fakeFetch((url) =>
			isSignIn(url)
				? json({ access_token: jwtFor(9) })
				: json({ error: 'ERROR', detail: `bad header JWT ${jwtFor(9)}` }, 400),
		);
		const error = await makeBaserowRequest(ctx(), {
			method: 'GET',
			path: '/api/workspaces/',
			auth: ['jwt'],
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(JSON.stringify(error)).not.toContain(jwtFor(9));
	});
});

describe('per-call credentials', () => {
	it('sends a published-app user token, and nothing (no sign-in) without one', async () => {
		fakeFetch(() => json({ id: 3, pages: [] }));
		await endpoint('builder.public.getById')(ctx(), {
			builder_id: 3,
			user_source_token: 'visitor-jwt',
		});
		await endpoint('builder.public.getById')(ctx(), { builder_id: 3 });
		expect(sent.map((s) => s.headers.get('authorization'))).toEqual([
			'JWT visitor-jwt',
			null,
		]);
		expect(sent.some((s) => isSignIn(s.url))).toBe(false);
	});

	it('sends the two-factor challenge token as a Bearer header to auth.verifyTotp', async () => {
		fakeFetch(() => json({ access_token: jwtFor(4) }));
		await endpoint('auth.verifyTotp')(ctx(), {
			email: 'ada@example.com',
			code: '123456',
			challenge_token: 'challenge-abc',
		});
		expect(sent).toHaveLength(1);
		expect(sent[0]?.headers.get('authorization')).toBe('Bearer challenge-abc');
		expect(String(sent[0]?.init?.body)).not.toContain('challenge-abc');
	});
});

describe('key-pattern inputs', () => {
	it('sends concrete filter__ and table__ keys as query parameters', async () => {
		fakeFetch(() =>
			json({ count: 0, results: [], next: null, previous: null }),
		);
		await endpoint('rows.list')(ctx({}, 'db-token'), {
			table_id: 28,
			filter__field_1__equal: 'test',
		});
		fakeFetch(() => json({ '28': {} }));
		await endpoint('rows.listNames')(ctx({}, 'db-token'), {
			table__28: '42,43',
		});
		const list = new URL(String(sent[0]?.url));
		expect(list.searchParams.get('filter__field_1__equal')).toBe('test');
		const names = new URL(String(sent[1]?.url));
		expect(names.searchParams.get('table__28')).toBe('42,43');
	});

	it('repeats select_option once per value, with the wire values spelled out', async () => {
		fakeFetch((url) =>
			isSignIn(url) ? json({ access_token: jwtFor(6) }) : json({ rows: {} }),
		);
		await endpoint('views.kanban.listRows')(ctx(), {
			view_id: 5,
			select_option: ['1', 'null'],
		});
		await endpoint('views.kanban.listRows')(ctx(), {
			view_id: 5,
			select_option: '1,10,20',
		});
		const [first, second] = sent
			.filter((s) => !isSignIn(s.url))
			.map((s) => new URL(s.url));
		expect(first?.search).toBe('?select_option=1&select_option=null');
		expect(second?.searchParams.getAll('select_option')).toEqual(['1,10,20']);
	});

	it('still refuses an unknown key', async () => {
		fakeFetch(() => json({}));
		await expect(
			endpoint('rows.list')(ctx({}, 'db-token'), {
				table_id: 28,
				not_a_param: 1,
			}),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(0);
	});
});

describe('chat run streams', () => {
	const stream = (text: string) =>
		new Response(text, {
			status: 200,
			headers: { 'content-type': 'text/event-stream' },
		});

	it('returns a stream that ends with run.finished', async () => {
		fakeFetch((url) =>
			isSignIn(url)
				? json({ access_token: jwtFor(11) })
				: stream(
						'{"type":"run.output","cursor":"3"}\n\n{"type":"run.finished","cursor":"4"}\n\n',
					),
		);
		const result = (await endpoint('chatRuns.stream')(ctx(), {
			run_id: 'r1',
		})) as { text: string };
		expect(result.text).toContain('run.finished');
	});

	it('reports a stream cut off before run.finished, with the cursor to resume', async () => {
		fakeFetch((url) =>
			isSignIn(url)
				? json({ access_token: jwtFor(12) })
				: stream(
						'{"type":"run.output","cursor":"7"}\n\n{"type":"run.heartbeat"}\n\n',
					),
		);
		await expect(
			endpoint('chatRuns.stream')(ctx(), { run_id: 'r1' }),
		).rejects.toThrow(/before run.finished; resume with cursor 7/);
	});
});

describe('chat run end detection', () => {
	it('needs a run.finished record, not the words in a text field', async () => {
		const { chatRunEnd } = await import('./endpoints/operations');
		expect(
			chatRunEnd(
				'{"type":"run.output","text":"run.finished","cursor":"7"}\n\n',
			),
		).toEqual({ finished: false, cursor: '7' });
		expect(
			chatRunEnd('{\n"type": "run.finished",\n"cursor": "8"\n}\n\n'),
		).toEqual({ finished: true, cursor: '8' });
	});
});

describe('mixed-auth routes', () => {
	it('run with only a per-call token when the account has no credential', async () => {
		const { baserow } = await import('./index');
		const plugin = baserow({});
		// `unknown` because the test calls the keyBuilder outside a full Corsair setup.
		const keyBuilder = plugin.keyBuilder as unknown as (
			ctx: unknown,
			source: string,
		) => Promise<string>;
		const key = await keyBuilder(
			{
				meteredOperationId: 'builder.dataSources.getRecordNames',
				keys: { get_api_key: () => Promise.resolve(null) },
			},
			'endpoint',
		);
		expect(key).toBe('');
		await expect(
			keyBuilder(
				{
					meteredOperationId: 'workspaces.list',
					keys: { get_api_key: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).rejects.toThrow();
	});
});

describe('dispatch answers', () => {
	it('returns the data a data source dispatch answers with', async () => {
		fakeFetch((url) =>
			isSignIn(url)
				? json({ access_token: jwtFor(5) })
				: json({ results: [{ id: 1 }], has_next_page: false }),
		);
		const result = await endpoint('builder.dataSources.dispatch')(ctx(), {
			data_source_id: 12,
		});
		expect(result).toEqual({ results: [{ id: 1 }], has_next_page: false });
	});

	it('returns every source of a page dispatch, errors included', async () => {
		fakeFetch((url) =>
			isSignIn(url)
				? json({ access_token: jwtFor(13) })
				: json({ '1': { results: [] }, '2': { _error: 'ERROR_DATA_SOURCE' } }),
		);
		const result = await endpoint('builder.dataSources.dispatchAll')(ctx(), {
			page_id: 9,
		});
		expect(result).toEqual({
			'1': { results: [] },
			'2': { _error: 'ERROR_DATA_SOURCE' },
		});
	});
});

describe('retryAfterMs', () => {
	it('reads delay seconds and HTTP dates', () => {
		expect(retryAfterMs('3')).toBe(3000);
		const at = new Date(Date.now() + 10_000).toUTCString();
		const ms = retryAfterMs(at) ?? 0;
		expect(ms).toBeGreaterThan(8000);
		expect(ms).toBeLessThanOrEqual(10_000);
		expect(retryAfterMs('soon')).toBeUndefined();
		expect(retryAfterMs(null)).toBeUndefined();
	});
});
