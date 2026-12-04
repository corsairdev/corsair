import {
	canCallPrivateApi,
	isOAuthAccessToken,
	isPersonalApiKey,
	makePostHogApiRequest,
	PERSONAL_KEY_REQUIRED_MESSAGE,
	PostHogAPIError,
	PROJECT_ID_REQUIRED_MESSAGE,
	packPostHogCredentials,
	resetPostHogClientCache,
	resolveCaptureTarget,
} from './client';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn(async () => null),
}));

// Imported after the mock so endpoint modules get the stubbed logger.
import { eventCreate } from './endpoints/events';
import { projectsGet } from './endpoints/organization';

// An OAuth access token (pha_...) from signing in to PostHog through Corsair
// goes everywhere a personal key (phx_...) goes.

type FetchCall = { url: string; init: RequestInit };

function mockFetch(
	handler: (
		url: string,
		init: RequestInit,
		// Mocked response body: any JSON a test wants fetch to return.
	) => { status: number; body: unknown },
): FetchCall[] {
	const calls: FetchCall[] = [];
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async (input: string | URL | Request, init?: RequestInit) => {
				const url = String(input);
				const call = { url, init: init ?? {} };
				calls.push(call);
				const { status, body } = handler(url, call.init);
				return new Response(JSON.stringify(body), {
					status,
					headers: { 'Content-Type': 'application/json' },
				});
			},
		);
	return calls;
}

function authHeader(call: FetchCall): string | undefined {
	const headers = call.init.headers as Headers | Record<string, string>;
	return headers instanceof Headers
		? (headers.get('Authorization') ?? undefined)
		: headers.Authorization;
}

function jsonBody(call: FetchCall): Record<string, unknown> {
	return JSON.parse(String(call.init.body));
}

const PHA = 'pha_test_oauth_token';
const PHX = 'phx_test_personal_key';

// Handlers only read `key`, `$getAccountId` and `db` from their context; the
// full plugin context type is large, so the stub is cast with `as never`.
const ctxFor = (credentials: Parameters<typeof packPostHogCredentials>[0]) =>
	({
		key: packPostHogCredentials(credentials),
		$getAccountId: async () => 'account',
		db: {},
	}) as never;

const paths = (calls: FetchCall[]) =>
	calls.map((c) => `${new URL(c.url).host}${new URL(c.url).pathname}`);

beforeEach(() => {
	resetPostHogClientCache();
	jest.restoreAllMocks();
});

describe('PostHog OAuth access tokens', () => {
	it('are told apart from personal keys and project tokens', () => {
		expect(isOAuthAccessToken(PHA)).toBe(true);
		expect(isOAuthAccessToken(PHX)).toBe(false);
		expect(isPersonalApiKey(PHA)).toBe(false);
		expect(canCallPrivateApi(PHA)).toBe(true);
		expect(canCallPrivateApi(PHX)).toBe(true);
		expect(canCallPrivateApi('phc_project')).toBe(false);
		expect(canCallPrivateApi('phr_refresh')).toBe(false);
	});

	it('still refuse a project token for read calls', async () => {
		const calls = mockFetch(() => ({ status: 200, body: {} }));
		await expect(
			makePostHogApiRequest({ key: 'phc_abc', projectId: '1' }, '/api/x/'),
		).rejects.toThrow(PERSONAL_KEY_REQUIRED_MESSAGE);
		expect(calls).toHaveLength(0);
	});

	it('go as Bearer to the US cloud first', async () => {
		const calls = mockFetch(() => ({ status: 200, body: { id: 7 } }));
		await makePostHogApiRequest(
			{ key: PHA, projectId: '7' },
			'/api/projects/{project_id}/',
		);
		expect(calls[0]!.url).toBe('https://us.posthog.com/api/projects/7/');
		expect(authHeader(calls[0]!)).toBe(`Bearer ${PHA}`);
	});

	it('retry on the EU cloud after a US 401, and the region is remembered', async () => {
		const calls = mockFetch((url) =>
			new URL(url).host === 'us.posthog.com'
				? { status: 401, body: { detail: 'invalid token' } }
				: { status: 200, body: { id: 7 } },
		);
		const creds = { key: PHA, projectId: '7' };
		await makePostHogApiRequest(creds, '/api/projects/{project_id}/');
		await makePostHogApiRequest(creds, '/api/projects/{project_id}/insights/');
		expect(calls.map((c) => new URL(c.url).host)).toEqual([
			'us.posthog.com',
			'eu.posthog.com',
			'eu.posthog.com',
		]);
	});

	it('pass the 401 on when neither region accepts the token', async () => {
		mockFetch(() => ({ status: 401, body: { detail: 'expired' } }));
		const error = await makePostHogApiRequest(
			{ key: PHA, projectId: '7' },
			'/api/projects/{project_id}/',
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(PostHogAPIError);
		expect((error as PostHogAPIError).status).toBe(401);
	});

	it('refuse plain http to a remote host', async () => {
		const calls = mockFetch(() => ({ status: 200, body: {} }));
		await expect(
			makePostHogApiRequest(
				{ key: PHA, projectId: '1', host: 'http://posthog.example.com' },
				'/api/projects/{project_id}/',
			),
		).rejects.toThrow('over plain http');
		expect(calls).toHaveLength(0);
	});
});

describe('PostHog capture with an OAuth access token', () => {
	it('looks up the project token once and captures with it', async () => {
		const calls = mockFetch((url) =>
			url.includes('/api/projects/')
				? { status: 200, body: { id: 9, api_token: 'phc_from_project' } }
				: { status: 200, body: { status: 1 } },
		);
		const creds = { key: PHA, projectId: '9' };
		const first = await resolveCaptureTarget(creds);
		const second = await resolveCaptureTarget(creds);
		expect(first).toEqual({
			token: 'phc_from_project',
			base: 'https://us.i.posthog.com',
		});
		expect(second).toEqual(first);
		expect(calls).toHaveLength(1);
		expect(authHeader(calls[0]!)).toBe(`Bearer ${PHA}`);
	});

	it('captures on the EU ingestion host when the token is an EU one', async () => {
		const calls = mockFetch((url) => {
			if (new URL(url).host === 'us.posthog.com') {
				return { status: 401, body: { detail: 'invalid token' } };
			}
			if (url.includes('/api/projects/')) {
				return { status: 200, body: { id: 9, api_token: 'phc_eu' } };
			}
			return { status: 200, body: { status: 1 } };
		});
		await eventCreate(ctxFor({ key: PHA, projectId: '9' }), {
			distinct_id: 'user-1',
			event: 'signed_up',
		});
		const capture = calls[calls.length - 1]!;
		expect(capture.url).toBe('https://eu.i.posthog.com/capture/');
		expect(jsonBody(capture).api_key).toBe('phc_eu');
	});

	it('looks the project token up again when PostHog rejects the cached one', async () => {
		let projectLookups = 0;
		let captures = 0;
		const calls = mockFetch((url) => {
			if (url.includes('/api/projects/')) {
				projectLookups += 1;
				return {
					status: 200,
					body: { id: 9, api_token: `phc_v${projectLookups}` },
				};
			}
			captures += 1;
			return captures === 1
				? { status: 401, body: { detail: 'rotated' } }
				: { status: 200, body: { status: 1 } };
		});
		await eventCreate(ctxFor({ key: PHA, projectId: '9' }), {
			distinct_id: 'user-1',
			event: 'signed_up',
		});
		const sent = calls.filter((c) => c.url.endsWith('/capture/'));
		expect(sent.map((c) => jsonBody(c).api_key)).toEqual(['phc_v1', 'phc_v2']);
	});
});

describe('PostHog current project for an OAuth token without a project id', () => {
	const me = { id: 1, email: 'someone@example.com', team: { id: 4321 } };

	it('reads team.id from /api/users/@me/ and uses it', async () => {
		const calls = mockFetch((url) =>
			url.includes('/api/users/@me/')
				? { status: 200, body: me }
				: { status: 200, body: { results: [] } },
		);
		await makePostHogApiRequest(
			{ key: PHA },
			'/api/projects/{project_id}/insights/',
		);
		expect(paths(calls)).toEqual([
			'us.posthog.com/api/users/@me/',
			'us.posthog.com/api/projects/4321/insights/',
		]);
		expect(authHeader(calls[0]!)).toBe(`Bearer ${PHA}`);
	});

	it('looks it up once per token, also for calls made at the same time', async () => {
		const calls = mockFetch((url) =>
			url.includes('/api/users/@me/')
				? { status: 200, body: me }
				: { status: 200, body: {} },
		);
		await Promise.all([
			makePostHogApiRequest({ key: PHA }, '/api/projects/{project_id}/'),
			makePostHogApiRequest({ key: PHA }, '/api/projects/{project_id}/'),
		]);
		await makePostHogApiRequest({ key: PHA }, '/api/projects/{project_id}/');
		expect(calls.filter((c) => c.url.includes('/@me/'))).toHaveLength(1);

		await makePostHogApiRequest(
			{ key: 'pha_another_token' },
			'/api/projects/{project_id}/',
		);
		expect(calls.filter((c) => c.url.includes('/@me/'))).toHaveLength(2);
	});

	it('finds the EU region on the way', async () => {
		const calls = mockFetch((url) => {
			if (new URL(url).host === 'us.posthog.com') {
				return { status: 401, body: { detail: 'invalid token' } };
			}
			return url.includes('/api/users/@me/')
				? { status: 200, body: me }
				: { status: 200, body: {} };
		});
		await makePostHogApiRequest({ key: PHA }, '/api/projects/{project_id}/');
		expect(paths(calls)).toEqual([
			'us.posthog.com/api/users/@me/',
			'eu.posthog.com/api/users/@me/',
			'eu.posthog.com/api/projects/4321/',
		]);
	});

	it('does not look it up when the call or the connection names a project', async () => {
		const calls = mockFetch(() => ({ status: 200, body: {} }));
		await makePostHogApiRequest({ key: PHA }, '/api/projects/{project_id}/', {
			projectId: 55,
		});
		await makePostHogApiRequest(
			{ key: PHA, projectId: '66' },
			'/api/projects/{project_id}/',
		);
		expect(paths(calls)).toEqual([
			'us.posthog.com/api/projects/55/',
			'us.posthog.com/api/projects/66/',
		]);
	});

	it('runs an endpoint against the current project', async () => {
		const calls = mockFetch((url) =>
			url.includes('/api/users/@me/')
				? { status: 200, body: me }
				: { status: 200, body: { id: 4321, name: 'Default project' } },
		);
		const result = await projectsGet(ctxFor({ key: PHA }), {});
		expect(result).toMatchObject({ id: 4321 });
		expect(paths(calls)[1]).toBe('us.posthog.com/api/projects/4321/');
	});

	it('captures to the current project', async () => {
		const calls = mockFetch((url) => {
			if (url.includes('/api/users/@me/')) return { status: 200, body: me };
			if (url.includes('/api/projects/')) {
				return { status: 200, body: { id: 4321, api_token: 'phc_current' } };
			}
			return { status: 200, body: { status: 1 } };
		});
		await eventCreate(ctxFor({ key: PHA }), {
			distinct_id: 'user-1',
			event: 'signed_up',
		});
		expect(paths(calls)).toEqual([
			'us.posthog.com/api/users/@me/',
			'us.posthog.com/api/projects/4321/',
			'us.i.posthog.com/capture/',
		]);
		expect(jsonBody(calls[2]!).api_key).toBe('phc_current');
	});

	it('gives the usual project id error when the lookup fails', async () => {
		const calls = mockFetch(() => ({
			status: 403,
			body: { detail: 'missing scope user:read' },
		}));
		const error = await makePostHogApiRequest(
			{ key: PHA },
			'/api/projects/{project_id}/',
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(PostHogAPIError);
		expect((error as PostHogAPIError).message).toBe(
			PROJECT_ID_REQUIRED_MESSAGE,
		);
		expect((error as PostHogAPIError).code).toBe('project_id');
		expect(paths(calls)).toEqual(['us.posthog.com/api/users/@me/']);
	});

	it('gives the usual project id error when PostHog names no current project', async () => {
		mockFetch(() => ({ status: 200, body: { id: 1, team: null } }));
		await expect(
			makePostHogApiRequest({ key: PHA }, '/api/projects/{project_id}/'),
		).rejects.toThrow(PROJECT_ID_REQUIRED_MESSAGE);
	});

	it('passes a 401 on, so an expired token can be refreshed', async () => {
		mockFetch(() => ({ status: 401, body: { detail: 'expired' } }));
		const error = await makePostHogApiRequest(
			{ key: PHA },
			'/api/projects/{project_id}/',
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(PostHogAPIError);
		expect((error as PostHogAPIError).status).toBe(401);
	});

	it('tries again after a failed lookup instead of caching the failure', async () => {
		let meCalls = 0;
		mockFetch((url) => {
			if (url.includes('/api/users/@me/')) {
				meCalls += 1;
				return meCalls === 1
					? { status: 503, body: { detail: 'unavailable' } }
					: { status: 200, body: me };
			}
			return { status: 200, body: {} };
		});
		await expect(
			makePostHogApiRequest({ key: PHA }, '/api/projects/{project_id}/'),
		).rejects.toThrow(PROJECT_ID_REQUIRED_MESSAGE);
		await expect(
			makePostHogApiRequest({ key: PHA }, '/api/projects/{project_id}/'),
		).resolves.toEqual({});
	});

	it('is never used for a personal key', async () => {
		const calls = mockFetch(() => ({ status: 200, body: me }));
		await expect(
			makePostHogApiRequest({ key: PHX }, '/api/projects/{project_id}/'),
		).rejects.toThrow(PROJECT_ID_REQUIRED_MESSAGE);
		await expect(resolveCaptureTarget({ key: PHX })).rejects.toThrow(
			PROJECT_ID_REQUIRED_MESSAGE,
		);
		expect(calls).toHaveLength(0);
	});
});
