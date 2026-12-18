import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { aweberTenantLinkDeps } from './auth';
import { withoutRequestData } from './client';
import { aweberEndpointMeta } from './endpoints/catalog';
import { aweberOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import {
	AWEBER_DEFAULT_SCOPES,
	AWEBER_OAUTH_AUTHORIZE_URL,
	AWEBER_OAUTH_TOKEN_URL,
	aweber,
	resolveAWeberTenantLink,
} from './index';
import { aweberWebhookKeyOf } from './webhooks';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof aweber>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

/** A body like AWeber's error schema (api.aweber.com, "API Errors"). */
function apiError(
	status: number,
	body: unknown = {},
	method = 'GET',
	url = '/accounts',
): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.aweber.com/1.0${url}`,
			ok: false,
			status,
			statusText: 'x',
			body,
		},
		`AWeber ${status}: ${
			(body as { error?: { message?: string } }).error?.message ?? ''
		}`,
	);
}

/** An account's stored OAuth values and the integration's app values. */
function oauthKeys(stored: {
	accessToken?: string;
	expiresAt?: string;
	refreshToken?: string;
	integration?: Record<string, string | undefined>;
}) {
	const saved: Record<string, string> = {};
	return {
		saved,
		keys: {
			get_integration_credentials: async () => ({
				client_id: 'aweber-client-id',
				client_secret: 'aweber-client-secret',
				redirect_url: 'https://app.example.com/oauth/aweber',
				...stored.integration,
			}),
			get_access_token: async () => stored.accessToken ?? null,
			get_expires_at: async () => stored.expiresAt ?? null,
			get_refresh_token: async () => stored.refreshToken ?? null,
			set_access_token: async (value: string) => {
				saved.access_token = value;
			},
			set_expires_at: async (value: string) => {
				saved.expires_at = value;
			},
			set_refresh_token: async (value: string) => {
				saved.refresh_token = value;
			},
			set_scope: async (value: string) => {
				saved.scope = value;
			},
		},
	};
}

const farFuture = () => String(Math.floor(Date.now() / 1000) + 100_000);

describe('aweber plugin', () => {
	it('registers every operation with meta and schemas, OAuth 2 only', () => {
		const plugin = aweber();
		expect(plugin.id).toBe('aweber');
		const ids = aweberOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({
			oauth_2: { integration: ['webhook_secret'], account: ['account_uuid'] },
			managed: { account: ['account_uuid'] },
		});
	});

	it("signs in with AWeber's documented OAuth endpoints, Basic client auth and every current scope", () => {
		const { oauthConfig } = aweber();
		expect(oauthConfig).toEqual({
			providerName: 'AWeber',
			authUrl: 'https://auth.aweber.com/oauth2/authorize',
			tokenUrl: 'https://auth.aweber.com/oauth2/token',
			tokenAuthMethod: 'basic',
			scopes: [
				'account.read',
				'list.read',
				'list.write',
				'subscriber.read',
				'subscriber.write',
				'email.read',
				'email.write',
				'landing-page.read',
			],
		});
		expect(AWEBER_OAUTH_AUTHORIZE_URL).toBe(oauthConfig?.authUrl);
		expect(AWEBER_OAUTH_TOKEN_URL).toBe(oauthConfig?.tokenUrl);
		expect(AWEBER_DEFAULT_SCOPES).not.toContain('subscriber.read-extended');
	});

	it('uses the option token for the default tenant only, never for a named tenant', async () => {
		const plugin = aweber({ key: 'option-token' });
		const { keys } = oauthKeys({
			accessToken: 'acme-token',
			expiresAt: farFuture(),
			refreshToken: 'acme-refresh',
		});
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default' }, 'endpoint'),
		).resolves.toBe('option-token');
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('acme-token');
	});

	it('asks for a connection when there are no keys', async () => {
		await expect(
			keyBuilderOf(aweber())({ tenantId: 'acme' }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it("refreshes an expired token at AWeber's token URL with Basic auth and every documented parameter (Y41)", async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					access_token: 'new-access-token',
					refresh_token: 'new-refresh-token',
					token_type: 'bearer',
					expires_in: 7200,
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		const { keys, saved } = oauthKeys({
			accessToken: 'expired-token',
			expiresAt: String(Math.floor(Date.now() / 1000) - 60),
			refreshToken: 'stored-refresh-token',
		});
		await expect(
			keyBuilderOf(aweber())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('new-access-token');
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(String(url)).toBe('https://auth.aweber.com/oauth2/token');
		expect(init.method).toBe('POST');
		const headers = new Headers(init.headers);
		expect(headers.get('authorization')).toBe(
			`Basic ${Buffer.from('aweber-client-id:aweber-client-secret').toString('base64')}`,
		);
		// AWeber documents grant_type and refresh_token, nothing else, for a refresh.
		const form = new URLSearchParams(String(init.body));
		expect(form.get('grant_type')).toBe('refresh_token');
		expect(form.get('refresh_token')).toBe('stored-refresh-token');
		expect(form.get('client_secret')).toBeNull();
		expect(saved).toMatchObject({
			access_token: 'new-access-token',
			refresh_token: 'new-refresh-token',
		});
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = aweber({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('webhook key (Y37: the Verification Key belongs to the app)', () => {
	it("gives the default tenant the option key and every other tenant the integration's", async () => {
		const plugin = aweber({ webhookSecret: 'option-verification-key' });
		const { keys } = oauthKeys({
			integration: { webhook_secret: 'integration-verification-key' },
		});
		const forDefault = aweberWebhookKeyOf(
			await keyBuilderOf(plugin)({ tenantId: 'default', keys }, 'webhook'),
		);
		// No account UUID stored: the key says so, and its deliveries are parked (Y104).
		expect(forDefault).toEqual({
			secret: 'option-verification-key',
			clientId: 'aweber-client-id',
			unlinked: true,
		});
		const forAcme = aweberWebhookKeyOf(
			await keyBuilderOf(plugin)({ tenantId: 'acme', keys }, 'webhook'),
		);
		expect(forAcme).toEqual({
			secret: 'integration-verification-key',
			clientId: 'aweber-client-id',
			unlinked: true,
		});
	});

	it('gives an empty key (every delivery refused) when nothing is stored', async () => {
		const { keys } = oauthKeys({});
		await expect(
			keyBuilderOf(aweber())({ tenantId: 'acme', keys }, 'webhook').then(
				aweberWebhookKeyOf,
			),
		).resolves.toEqual({
			secret: '',
			clientId: 'aweber-client-id',
			unlinked: true,
		});
		await expect(
			keyBuilderOf(aweber())({ tenantId: 'acme' }, 'webhook').then(
				aweberWebhookKeyOf,
			),
		).resolves.toEqual({ secret: '', unlinked: true });
	});
});

describe('tenant link after sign-in', () => {
	it("stores the account's UUID from accounts.list", async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					entries: [
						{
							id: 123,
							uuid: 'b619e767-9de6-43b7-a914-9a8d77a08ee5',
							company: 'Example Company 1',
						},
					],
					start: 0,
					total_size: 1,
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		await expect(
			resolveAWeberTenantLink({ access_token: 'fresh-token' } as never),
		).resolves.toEqual({
			linkType: 'account_uuid',
			externalId: 'b619e767-9de6-43b7-a914-9a8d77a08ee5',
		});
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe('https://api.aweber.com/1.0/accounts');
		expect(new Headers(init.headers).get('authorization')).toBe(
			'Bearer fresh-token',
		);
	});

	it('fails loudly, naming the repair, on a refused read or a value that is not a UUID; no token stores nothing', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						error: {
							status: 401,
							message: 'Consumer key is invalid.',
							type: 'UnauthorizedError',
							documentation_url: 'https://api.aweber.com',
						},
					}),
					{ status: 401 },
				),
			)
			.mockResolvedValueOnce(
				new Response(JSON.stringify({ entries: [{ uuid: '123' }] }), {
					status: 200,
				}),
			);
		await expect(
			resolveAWeberTenantLink({ access_token: 't' } as never),
		).rejects.toThrow(
			"AWeber: couldn't read the account UUID after sign-in (accounts answered 401). This account's webhook deliveries are parked as unrouted until keys.set_account_uuid stores it (accounts.get `uuid`) or the account reconnects.",
		);
		// A 401 is not tried again.
		expect(fetchMock).toHaveBeenCalledTimes(1);
		await expect(
			resolveAWeberTenantLink({ access_token: 't' } as never),
		).rejects.toThrow('(accounts held no account UUID)');
		await expect(resolveAWeberTenantLink({} as never)).resolves.toBeNull();
	});

	describe('retries (Y104)', () => {
		const ACCOUNTS = JSON.stringify({
			entries: [{ id: 123, uuid: 'b619e767-9de6-43b7-a914-9a8d77a08ee5' }],
			start: 0,
			total_size: 1,
		});
		let waits: number[] = [];
		beforeEach(() => {
			waits = [];
			aweberTenantLinkDeps.wait = async (ms) => {
				waits.push(ms);
			};
		});
		afterEach(() => {
			aweberTenantLinkDeps.wait = (ms) =>
				new Promise((done) => setTimeout(done, ms));
		});

		it("tries a 503 and AWeber's 403 rate limit again, 1 then 2 seconds apart, and stores the UUID", async () => {
			const fetchMock = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					new Response('Service Unavailable', { status: 503 }),
				)
				.mockResolvedValueOnce(
					new Response(
						JSON.stringify({
							error: {
								status: 403,
								message: 'Rate Limit Error',
								type: 'ForbiddenError',
							},
						}),
						{ status: 403 },
					),
				)
				.mockResolvedValueOnce(new Response(ACCOUNTS, { status: 200 }));
			await expect(
				resolveAWeberTenantLink({ access_token: 't' } as never),
			).resolves.toEqual({
				linkType: 'account_uuid',
				externalId: 'b619e767-9de6-43b7-a914-9a8d77a08ee5',
			});
			expect(fetchMock).toHaveBeenCalledTimes(3);
			expect(waits).toEqual([1000, 2000]);
		});

		it('tries a dropped connection again', async () => {
			jest
				.spyOn(globalThis, 'fetch')
				.mockRejectedValueOnce(new TypeError('fetch failed'))
				.mockResolvedValueOnce(new Response(ACCOUNTS, { status: 200 }));
			await expect(
				resolveAWeberTenantLink({ access_token: 't' } as never),
			).resolves.toMatchObject({ linkType: 'account_uuid' });
			expect(waits).toEqual([1000]);
		});

		it('gives up after three tries with the last reason, and never retries a 403 that is not the rate limit', async () => {
			const fetchMock = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValue(new Response('Bad Gateway', { status: 502 }));
			await expect(
				resolveAWeberTenantLink({ access_token: 't' } as never),
			).rejects.toThrow('(accounts answered 502)');
			expect(fetchMock).toHaveBeenCalledTimes(3);
			fetchMock.mockReset();
			fetchMock.mockResolvedValue(
				new Response(
					JSON.stringify({
						error: {
							status: 403,
							message: 'Account on hold',
							type: 'ForbiddenError',
						},
					}),
					{ status: 403 },
				),
			);
			await expect(
				resolveAWeberTenantLink({ access_token: 't' } as never),
			).rejects.toThrow('(accounts answered 403)');
			expect(fetchMock).toHaveBeenCalledTimes(1);
		});
	});
});

describe('error handlers', () => {
	const RATE_LIMIT = {
		error: {
			status: 403,
			message: 'Rate Limit Error',
			type: 'ForbiddenError',
			documentation_url: 'https://api.aweber.com#forbidden',
		},
	};
	const NOT_AUTHORIZED = {
		error: {
			status: 403,
			message: 'Application not authorized to manage email.',
			type: 'ForbiddenError',
			documentation_url: 'https://api.aweber.com#forbidden',
		},
	};

	it("takes AWeber's 403 Rate Limit Error as a rate limit (the client already retried it)", async () => {
		expect(
			errorHandlers.RATE_LIMIT_ERROR.match(apiError(403, RATE_LIMIT)),
		).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		expect(
			errorHandlers.RATE_LIMIT_ERROR.match(apiError(403, NOT_AUTHORIZED)),
		).toBe(false);
		expect(errorHandlers.AUTH_ERROR.match(apiError(403, NOT_AUTHORIZED))).toBe(
			true,
		);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(429))).toBe(true);
	});

	it('matches auth, not found and validation statuses', () => {
		expect(errorHandlers.AUTH_ERROR.match(apiError(401))).toBe(true);
		expect(errorHandlers.NOT_FOUND_ERROR.match(apiError(404))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(400))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(409))).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(apiError(503))).toBe(true);
	});

	it('never re-enters the endpoint on a 5xx: the client retried a read already', async () => {
		await expect(errorHandlers.SERVER_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});

describe('consent and replace semantics (Y71, Y73)', () => {
	const meta = aweberEndpointMeta as Record<
		string,
		{ riskLevel: string; description: string }
	>;

	it('rates a broadcast draft update destructive: its list fields replace who gets it', () => {
		expect(meta['broadcasts.update']?.riskLevel).toBe('destructive');
		expect(meta['broadcasts.update']?.description).toContain(
			'`include_lists` and `exclude_lists` replace the lists',
		);
	});

	it('says a subscriber update can undo an unsubscribe and replaces the custom fields', () => {
		for (const id of ['subscribers.update', 'subscribers.updateByEmail']) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
			expect(meta[id]?.description).toContain(
				'`subscribed` resubscribes someone who unsubscribed',
			);
			expect(meta[id]?.description).toContain(
				'`custom_fields` replaces the whole set',
			);
		}
	});
});

describe('error scrub (Y49, review 4)', () => {
	function failedWith(
		request: ConstructorParameters<typeof ApiError>[0],
		message: string,
	) {
		return new ApiError(
			request,
			{
				url: 'https://api.aweber.com/1.0/accounts/123',
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { error: { status: 400, type: 'WebServiceError', message } },
			},
			'Bad Request',
		);
	}

	it('scrubs a value sent under a credential key even when it equals a vendor word', () => {
		const error = withoutRequestData(
			failedWith(
				{
					method: 'POST',
					url: '/x',
					body: { secret: 'subscribed', status: 'subscribed' },
				},
				'secret subscribed was not accepted',
			),
			'aweber-test-token-7c2f',
			undefined,
			[],
			['subscribed'],
		);
		expect(error.message).toContain('secret [REDACTED] was not accepted');
	});

	it('leaves a short free value in the reason, and still scrubs a short id', () => {
		const error = withoutRequestData(
			failedWith(
				{
					method: 'GET',
					url: '/x',
					path: { subscriberId: '7' },
					// `ad_tracking` is free text; a subscriber's `name` is personal (Y100).
					query: { 'ws.op': 'find', ad_tracking: 'in' },
				},
				'operation in is not supported for subscriber 7',
			),
			'aweber-test-token-7c2f',
		);
		expect(error.message).toContain(
			'operation in is not supported for subscriber [REDACTED]',
		);
	});
});
