import { instagram } from './index';
import { comments } from './webhooks/comments';

type Stored = { access: string | null; expiresAt: string | null };
type Creds = { client_id: string | null; client_secret: string | null };

const NO_CREDS: Creds = { client_id: null, client_secret: null };
const SELF_HOSTED: Creds = { client_id: 'app-id', client_secret: 'app-secret' };

// `never`: the context is a test double cast to the keyBuilder's parameter.
function oauthContext(stored: Stored, credentials: Creds): never {
	return {
		authType: 'oauth_2',
		tenantId: 'tenant-1',
		keys: {
			get_access_token: async () => stored.access,
			set_access_token: async (value: string) => {
				stored.access = value;
			},
			get_expires_at: async () => stored.expiresAt,
			set_expires_at: async (value: string) => {
				stored.expiresAt = value;
			},
			get_integration_credentials: async () => ({
				...credentials,
				redirect_url: null,
			}),
		},
	} as never;
}

const inSeconds = (seconds: number) =>
	String(Math.floor(Date.now() / 1000) + seconds);

describe('instagram oauth_2 keyBuilder', () => {
	afterEach(() => jest.restoreAllMocks());

	it('uses the stored token as issued when the app secret lives in Hub', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = instagram();
		const ctx = oauthContext(
			{ access: 'EAAlong', expiresAt: inSeconds(59 * 24 * 3600) },
			NO_CREDS,
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe('EAAlong');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('uses a Hub token with no stored expiry too', async () => {
		const plugin = instagram();
		const ctx = oauthContext({ access: 'EAAlong', expiresAt: null }, NO_CREDS);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe('EAAlong');
	});

	it('asks for a new sign-in once a Hub token has expired', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = instagram();
		const ctx = oauthContext(
			{ access: 'EAAexpired', expiresAt: inSeconds(-60) },
			NO_CREDS,
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType: 'oauth_2',
		});
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('still swaps a token near expiry itself when it holds both app credentials', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(
					JSON.stringify({ access_token: 'EAArenewed', expires_in: 5183944 }),
					{ status: 200, headers: { 'content-type': 'application/json' } },
				),
			);
		const plugin = instagram();
		const stored: Stored = { access: 'EAAold', expiresAt: inSeconds(3600) };
		await expect(
			plugin.keyBuilder?.(oauthContext(stored, SELF_HOSTED), 'endpoint'),
		).resolves.toBe('EAArenewed');

		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0] ?? [];
		expect(String(url)).toBe(
			'https://graph.facebook.com/v25.0/oauth/access_token',
		);
		const body = new URLSearchParams(String(init?.body));
		expect(body.get('grant_type')).toBe('fb_exchange_token');
		expect(body.get('client_secret')).toBe('app-secret');
		expect(stored.access).toBe('EAArenewed');
	});

	it('uses a fresh self-hosted token without calling Meta', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = instagram();
		const ctx = oauthContext(
			{ access: 'EAAlong', expiresAt: inSeconds(30 * 24 * 3600) },
			SELF_HOSTED,
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe('EAAlong');
		expect(fetchSpy).not.toHaveBeenCalled();
	});
});

describe('instagram webhooks without a local app secret', () => {
	// The webhook handlers read the secret only for deliveries that did not come
	// through Hub; Hub checks the signature of the ones it forwards.
	it('refuses an unverified delivery when the runtime has no app secret', async () => {
		// `as unknown as`: test doubles that fill in only the fields the handler
		// reads, cast to the handler's full context and request types.
		const ctx = {
			options: { authType: 'oauth_2' },
			keys: { get_integration_credentials: async () => NO_CREDS },
			db: { comments: { upsertByEntityId: jest.fn() } },
		} as unknown as Parameters<typeof comments.handler>[0];
		const request = {
			hubVerified: false,
			rawBody: '{}',
			headers: { 'x-hub-signature-256': 'sha256=00' },
			payload: { entry: [] },
		} as unknown as Parameters<typeof comments.handler>[1];

		await expect(comments.handler(ctx, request)).resolves.toMatchObject({
			success: false,
			statusCode: 401,
			error: 'Missing app secret',
		});
	});
});
