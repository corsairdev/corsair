import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { clearPipedreamTokens, PIPEDREAM_TOKEN_URL } from './auth';
import { pipedreamEndpointMeta } from './endpoints/catalog';
import type { PipedreamContext } from './index';
import { createPipedreamOperation } from './index';

// Pipedream Connect as its docs and SDK describe it: an access token minted
// from the workspace's OAuth client (`POST /v1/oauth/token`), the project
// environment in `x-pd-environment`, and the proxy's base64 URL and
// `x-pd-proxy-` headers (ProxyClient). Literal URLs and bodies.

const PROJECT = 'proj_BgsRyvp';
const USER = 'user-abc-123';
const ACCOUNT = 'apn_kVh9AoD';
const CLIENT_ID = 'pd-client-4f2a9c';
const CLIENT_SECRET = 'pd-secret-5b1e7a9c';

const login = (environment = 'production', secret = CLIENT_SECRET) =>
	JSON.stringify({ clientId: CLIENT_ID, clientSecret: secret, environment });

const ctx = (key: string = login()) =>
	({
		key,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as PipedreamContext;

function answer(
	status: number,
	body?: unknown,
	headers: Record<string, string> = {},
) {
	return new Response(
		body === undefined
			? null
			: typeof body === 'string' || body instanceof Uint8Array
				? body
				: JSON.stringify(body),
		{
			status,
			headers:
				body === undefined ||
				typeof body === 'string' ||
				body instanceof Uint8Array
					? headers
					: { 'content-type': 'application/json', ...headers },
		},
	);
}

const token = (accessToken: string, expiresIn = 3600) =>
	answer(200, {
		access_token: accessToken,
		token_type: 'Bearer',
		expires_in: expiresIn,
	});

const urlOf = (call: unknown[] | undefined) => String(call?.[0]);
const initOf = (call: unknown[] | undefined) =>
	call?.[1] as RequestInit | undefined;
const headersOf = (call: unknown[] | undefined) =>
	new Headers(initOf(call)?.headers);
const bodyOf = (call: unknown[] | undefined) =>
	JSON.parse(String(initOf(call)?.body));

const ACCOUNT_ANSWER = {
	id: ACCOUNT,
	name: 'Sheets (finance team)',
	external_id: USER,
	healthy: true,
	dead: false,
	app: {
		name_slug: 'google_sheets',
		name: 'Google Sheets',
		img_src: 'https://assets.pipedream.net/s.v0/app_168hvn/logo/orig',
		categories: ['Productivity'],
		scope_profiles: [],
	},
	created_at: '2026-12-01T09:30:00Z',
	updated_at: '2026-12-08T11:05:00Z',
	credentials: {
		oauth_client_id: 'gsheets-client-81',
		oauth_access_token: 'ya29.leak-access-7f3e',
		oauth_refresh_token: '1//leak-refresh-91',
	},
};

beforeEach(() => {
	clearPipedreamTokens();
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('access tokens (client credentials)', () => {
	it('mints a token with the OAuth client and sends it with the environment', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(answer(200, { data: [], page_info: {} }));
		await createPipedreamOperation('users.list')(ctx(login('development')), {
			project_id: PROJECT,
			limit: 10,
		});
		expect(urlOf(fetch.mock.calls[0])).toBe(PIPEDREAM_TOKEN_URL);
		expect(PIPEDREAM_TOKEN_URL).toBe(
			'https://api.pipedream.com/v1/oauth/token',
		);
		expect(initOf(fetch.mock.calls[0])?.method).toBe('POST');
		expect(bodyOf(fetch.mock.calls[0])).toEqual({
			grant_type: 'client_credentials',
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
		});
		expect(urlOf(fetch.mock.calls[1])).toBe(
			`https://api.pipedream.com/v1/connect/${PROJECT}/users?limit=10`,
		);
		const sent = headersOf(fetch.mock.calls[1]);
		expect(sent.get('authorization')).toBe('Bearer pd-at-1');
		expect(sent.get('x-pd-environment')).toBe('development');
	});

	it('reuses a token for the same client, and never for another secret', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(answer(200, { data: [], page_info: {} }))
			.mockResolvedValueOnce(answer(200, { data: [], page_info: {} }))
			.mockResolvedValueOnce(token('pd-at-2'))
			.mockResolvedValueOnce(answer(200, { data: [], page_info: {} }));
		const list = createPipedreamOperation('users.list');
		await list(ctx(), { project_id: PROJECT });
		await list(ctx(), { project_id: PROJECT });
		await list(ctx(login('production', 'pd-secret-other-31')), {
			project_id: PROJECT,
		});
		expect(fetch.mock.calls.map((call) => urlOf(call))).toEqual([
			PIPEDREAM_TOKEN_URL,
			`https://api.pipedream.com/v1/connect/${PROJECT}/users`,
			`https://api.pipedream.com/v1/connect/${PROJECT}/users`,
			PIPEDREAM_TOKEN_URL,
			`https://api.pipedream.com/v1/connect/${PROJECT}/users`,
		]);
		expect(headersOf(fetch.mock.calls[2]).get('authorization')).toBe(
			'Bearer pd-at-1',
		);
		expect(headersOf(fetch.mock.calls[4]).get('authorization')).toBe(
			'Bearer pd-at-2',
		);
	});

	it('renews a token two minutes before it expires', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-short', 100))
			.mockResolvedValueOnce(answer(200, { data: [], page_info: {} }))
			.mockResolvedValueOnce(token('pd-at-new'))
			.mockResolvedValueOnce(answer(200, { data: [], page_info: {} }));
		const list = createPipedreamOperation('users.list');
		await list(ctx(), { project_id: PROJECT });
		await list(ctx(), { project_id: PROJECT });
		expect(urlOf(fetch.mock.calls[2])).toBe(PIPEDREAM_TOKEN_URL);
		expect(headersOf(fetch.mock.calls[3]).get('authorization')).toBe(
			'Bearer pd-at-new',
		);
	});

	it('mints a new token and retries once when a cached one gets a 401', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-old'))
			.mockResolvedValueOnce(answer(200, { data: [], page_info: {} }))
			.mockResolvedValueOnce(answer(401, { error: 'token revoked' }))
			.mockResolvedValueOnce(token('pd-at-fresh'))
			.mockResolvedValueOnce(answer(200, { data: [], page_info: {} }));
		const list = createPipedreamOperation('users.list');
		await list(ctx(), { project_id: PROJECT });
		await expect(list(ctx(), { project_id: PROJECT })).resolves.toEqual({
			data: [],
			page_info: {},
		});
		expect(fetch).toHaveBeenCalledTimes(5);
		expect(headersOf(fetch.mock.calls[4]).get('authorization')).toBe(
			'Bearer pd-at-fresh',
		);
	});

	it('does not retry a 401 on a token minted for the call', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(
				answer(401, { error: 'project not in workspace' }),
			);
		const error = await createPipedreamOperation('users.list')(ctx(), {
			project_id: PROJECT,
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect(fetch).toHaveBeenCalledTimes(2);
	});

	it('asks for a new login when Pipedream refuses the client, without the secret', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(401, {
				error: 'invalid_client',
				error_description: `client ${CLIENT_ID} with secret ${CLIENT_SECRET} is unknown`,
			}),
		);
		const error = await createPipedreamOperation('users.list')(ctx(), {
			project_id: PROJECT,
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(AuthMissingError);
		const said = String((error as Error).message);
		expect(said).toContain('invalid_client');
		expect(said).not.toContain(CLIENT_SECRET);
		expect(said).not.toContain(CLIENT_ID);
	});

	it('retries the token endpoint after a 429 with Retry-After', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(429, { error: 'slow down' }, { 'retry-after': '0' }),
			)
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(answer(200, { data: [], page_info: {} }));
		await createPipedreamOperation('users.list')(ctx(), {
			project_id: PROJECT,
		});
		expect(fetch).toHaveBeenCalledTimes(3);
		expect(headersOf(fetch.mock.calls[2]).get('authorization')).toBe(
			'Bearer pd-at-1',
		);
	});

	it('keeps the client secret and token out of an API error', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-echo-77'))
			.mockResolvedValueOnce(
				answer(400, {
					error: `bad request with Bearer pd-at-echo-77 from ${CLIENT_SECRET}`,
				}),
			);
		const error = await createPipedreamOperation('users.list')(ctx(), {
			project_id: PROJECT,
		}).catch((e: unknown) => e);
		const text = JSON.stringify({
			message: (error as ApiError).message,
			body: (error as ApiError).body,
			request: (error as ApiError).request,
		});
		expect(text).not.toContain('pd-at-echo-77');
		expect(text).not.toContain(CLIENT_SECRET);
	});

	it('refuses a key that is not a client login before sending anything', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createPipedreamOperation('users.list')(ctx('pd-bare-token'), {
				project_id: PROJECT,
			}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetch).not.toHaveBeenCalled();
	});
});

describe('proxy (Pipedream SDK, ProxyClient)', () => {
	it('sends the target URL with its query as base64 in the path', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(answer(200, { ok: true, channels: [] }));
		const result = await createPipedreamOperation('proxy.get')(ctx(), {
			project_id: PROJECT,
			external_user_id: USER,
			account_id: ACCOUNT,
			url: 'https://slack.com/api/conversations.list',
			params: { limit: '20' },
		});
		expect(result).toEqual({ ok: true, channels: [] });
		// base64("https://slack.com/api/conversations.list?limit=20")
		expect(urlOf(fetch.mock.calls[1])).toBe(
			`https://api.pipedream.com/v1/connect/${PROJECT}/proxy/aHR0cHM6Ly9zbGFjay5jb20vYXBpL2NvbnZlcnNhdGlvbnMubGlzdD9saW1pdD0yMA%3D%3D?external_user_id=${USER}&account_id=${ACCOUNT}`,
		);
		expect(initOf(fetch.mock.calls[1])?.method).toBe('GET');
	});

	it('encodes query values as the SDK does (%20, and & after a query in the URL)', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(answer(200, { total_count: 0, items: [] }));
		await createPipedreamOperation('proxy.get')(ctx(), {
			project_id: PROJECT,
			external_user_id: USER,
			account_id: ACCOUNT,
			url: 'https://api.github.com/search/issues?state=open',
			params: { q: 'label:bug repo:acme/web' },
		});
		const path = new URL(urlOf(fetch.mock.calls[1])).pathname;
		const sent = Buffer.from(
			decodeURIComponent(path.split('/proxy/')[1] ?? ''),
			'base64',
		).toString('utf8');
		expect(sent).toBe(
			'https://api.github.com/search/issues?state=open&q=label%3Abug%20repo%3Aacme%2Fweb',
		);
	});

	it('sends each header with the x-pd-proxy- prefix and the JSON body as given', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(answer(200, { object: 'page', archived: true }));
		await createPipedreamOperation('proxy.patch')(ctx(), {
			project_id: PROJECT,
			external_user_id: USER,
			account_id: ACCOUNT,
			url: 'https://api.notion.com/v1/pages/59833787-2cf9-4fdf-8782-e53db20768a5',
			headers: { 'Notion-Version': '2022-06-28' },
			body: { archived: true },
		});
		const sent = headersOf(fetch.mock.calls[1]);
		expect(sent.get('x-pd-proxy-notion-version')).toBe('2022-06-28');
		expect(sent.get('notion-version')).toBeNull();
		expect(sent.get('authorization')).toBe('Bearer pd-at-1');
		expect(initOf(fetch.mock.calls[1])?.method).toBe('PATCH');
		expect(bodyOf(fetch.mock.calls[1])).toEqual({ archived: true });
	});

	it.each([
		[
			{ url: 'ftp://files.acme.example/report.csv' },
			'url must be http or https',
		],
		[{ url: 'slack.com/api/users.list' }, 'url must be an absolute URL'],
		[
			{ url: 'https://bob:hunter2@api.acme.example/v1/me' },
			'url cannot hold a user or password',
		],
		[
			{
				url: 'https://api.acme.example/v1/me',
				headers: { 'X-Note': 'one\r\nX-Admin: yes' },
			},
			'a header value cannot hold a line break',
		],
		[
			{ url: 'https://api.acme.example/v1/me', headers: { 'Bad Name': 'x' } },
			'not a header name',
		],
	])('refuses %j before sending anything', async (extra, reason) => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createPipedreamOperation('proxy.get')(ctx(), {
				project_id: PROJECT,
				external_user_id: USER,
				account_id: ACCOUNT,
				...extra,
			} as never),
		).rejects.toThrow(reason);
		expect(fetch).not.toHaveBeenCalled();
	});

	it.each([
		['JSON', answer(200, { id: 7 }), { id: 7 }],
		[
			'JSON sent as */* (Y113)',
			answer(200, '{"id":8}', { 'content-type': '*/*' }),
			{ id: 8 },
		],
		[
			'text',
			answer(200, 'ok', { 'content-type': 'text/plain; charset=utf-8' }),
			{ text: 'ok', contentType: 'text/plain; charset=utf-8' },
		],
		[
			'JSON that does not parse, as text (Y90)',
			answer(201, '<html>Created</html>', {
				'content-type': 'application/json',
			}),
			{ text: '<html>Created</html>', contentType: 'application/json' },
		],
		['an empty 204 (Y105)', answer(204), { success: true }],
		[
			'an empty 200 (Y105)',
			answer(200, '', { 'content-type': 'application/json' }),
			{ success: true },
		],
	])('returns the app answer: %s', async (_, response, expected) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(response);
		await expect(
			createPipedreamOperation('proxy.post')(ctx(), {
				project_id: PROJECT,
				external_user_id: USER,
				account_id: ACCOUNT,
				url: 'https://slack.com/api/chat.postMessage',
				body: { channel: 'C0123456789', text: 'Deploy finished' },
			}),
		).resolves.toEqual(expected);
	});

	it('returns a file the app sends as a file', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(
				answer(200, new Uint8Array([37, 80, 68, 70]), {
					'content-type': 'application/pdf',
				}),
			);
		const result = (await createPipedreamOperation('proxy.get')(ctx(), {
			project_id: PROJECT,
			external_user_id: USER,
			account_id: ACCOUNT,
			url: 'https://www.googleapis.com/drive/v3/files/1a2b3c/export',
		})) as Record<string, unknown>;
		expect(result.contentType).toBe('application/pdf');
		expect(JSON.stringify(result)).toContain('pipedream-proxy-get');
	});

	it('scrubs the URL, query and header values from an error the app quotes back', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(
				answer(404, {
					message:
						'No route https://api.acme.example/v1/ledger for cursor c7f3e91ab and key ledger-key-5521',
				}),
			);
		const error = await createPipedreamOperation('proxy.get')(ctx(), {
			project_id: PROJECT,
			external_user_id: USER,
			account_id: ACCOUNT,
			url: 'https://api.acme.example/v1/ledger',
			params: { cursor: 'c7f3e91ab' },
			headers: { 'X-Ledger-Key': 'ledger-key-5521' },
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const text = JSON.stringify({
			message: (error as ApiError).message,
			body: (error as ApiError).body,
		});
		expect(text).not.toContain('api.acme.example/v1/ledger');
		expect(text).not.toContain('c7f3e91ab');
		expect(text).not.toContain('ledger-key-5521');
		expect((error as ApiError).message).toContain('No route');
	});
});

describe('stored credentials never leave in an answer (secrets.ts)', () => {
	it('drops a connected account’s credentials from accounts.retrieve', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(answer(200, ACCOUNT_ANSWER));
		const result = await createPipedreamOperation('accounts.retrieve')(ctx(), {
			project_id: PROJECT,
			account_id: ACCOUNT,
		});
		expect(result).toMatchObject({ id: ACCOUNT, healthy: true });
		expect(result).not.toHaveProperty('credentials');
		expect(JSON.stringify(result)).not.toContain('leak');
	});

	it('drops credentials from every account in accounts.list', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(
				answer(200, {
					data: [
						ACCOUNT_ANSWER,
						{
							...ACCOUNT_ANSWER,
							id: 'apn_2',
							credentials: { api_key: 'leak-key-2' },
						},
					],
					page_info: { count: 2, total_count: 2 },
				}),
			);
		const result = await createPipedreamOperation('accounts.list')(ctx(), {
			project_id: PROJECT,
		});
		expect(JSON.stringify(result)).not.toContain('leak');
		expect(JSON.stringify(result)).toContain('apn_2');
	});

	it('drops a webhook signing key from a read and keeps it where returning it is the point', async () => {
		const webhookAnswer = {
			data: {
				id: 'wh_8XkQ2',
				url: 'https://hooks.acme.example/pd?token=hook-token-31',
				signing_key: 'leak-signing-key-a1',
				signing_key_set: true,
				created_at: 1765180800,
				updated_at: 1765180800,
			},
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(answer(200, webhookAnswer))
			.mockResolvedValueOnce(answer(200, webhookAnswer));
		const read = await createPipedreamOperation(
			'deployedTriggers.retrieveWebhook',
		)(ctx(), {
			project_id: PROJECT,
			trigger_id: 'dc_Wr8Gm3',
			webhook_id: 'wh_8XkQ2',
			external_user_id: USER,
		});
		expect(JSON.stringify(read)).not.toContain('leak-signing-key');
		// A secret in the webhook URL's query is masked too.
		expect(JSON.stringify(read)).not.toContain('hook-token-31');
		const regenerated = await createPipedreamOperation(
			'deployedTriggers.regenerateWebhookSigningKey',
		)(ctx(), {
			project_id: PROJECT,
			trigger_id: 'dc_Wr8Gm3',
			webhook_id: 'wh_8XkQ2',
			external_user_id: USER,
		});
		expect(JSON.stringify(regenerated)).toContain('leak-signing-key-a1');
		expect(JSON.stringify(regenerated)).not.toContain('hook-token-31');
	});

	it('masks a prop value the component marks secret, whatever it is called', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('pd-at-1'))
			.mockResolvedValueOnce(
				answer(200, {
					data: {
						id: 'dc_Wr8Gm3',
						owner_id: 'exu_Mv1Zq',
						component_id: 'sc_x7Ql9p',
						configurable_props: [
							{ name: 'sheetId', type: 'string' },
							{ name: 'ledgerPin', type: 'string', secret: true },
						],
						configured_props: {
							sheetId: '1BxiMVs0XRA5',
							ledgerPin: 'leak-pin-4821',
						},
						active: true,
						created_at: 1765180800,
						updated_at: 1765180800,
						name: 'New row (finance)',
						name_slug: 'google_sheets-new-row-added',
						type: 'DeployedComponent',
						webhook_signing_key: 'leak-signing-key-b2',
					},
				}),
			);
		const result = await createPipedreamOperation('deployedTriggers.retrieve')(
			ctx(),
			{ project_id: PROJECT, trigger_id: 'dc_Wr8Gm3', external_user_id: USER },
		);
		const text = JSON.stringify(result);
		expect(text).not.toContain('leak');
		expect(text).toContain('1BxiMVs0XRA5');
	});

	it('rates every operation that returns a signing key or Connect token destructive', () => {
		for (const id of [
			'tokens.create',
			'triggers.deploy',
			'deployedTriggers.updateWebhooks',
			'deployedTriggers.regenerateWebhookSigningKey',
			'projectEnvironment.updateWebhook',
			'projectEnvironment.regenerateWebhookSigningKey',
		]) {
			expect([
				id,
				pipedreamEndpointMeta[id as keyof typeof pipedreamEndpointMeta]
					?.riskLevel,
			]).toEqual([id, 'destructive']);
		}
	});

	it('rates the operations that change who connects, and how, destructive', () => {
		for (const id of [
			'accounts.create',
			'oauthApps.update',
			'appOverrides.update',
			'projects.update',
		]) {
			expect([
				id,
				pipedreamEndpointMeta[id as keyof typeof pipedreamEndpointMeta]
					?.riskLevel,
			]).toEqual([id, 'destructive']);
		}
	});
});
