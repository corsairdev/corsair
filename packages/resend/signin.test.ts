import { AuthMissingError, createCorsair } from 'corsair/core';
import { resend } from './index';
import type { AuthType, Sent } from './signin-test-support';
import {
	accountDatabase,
	bearer,
	FRESH,
	hub,
	kek,
	mockVendor,
	STORED,
	saveCredentials,
} from './signin-test-support';

const TOKEN_URL = 'https://api.resend.com/oauth/token';

let cleanup: (() => void) | undefined;

async function connect(
	authType: AuthType,
	reply: (sent: Sent) => Response,
	withHub = true,
) {
	const testDb = await accountDatabase('resend');
	cleanup = () => testDb.cleanup();
	const corsair = createCorsair({
		plugins: [
			resend({
				authType,
				// A key in the options must never reach a signed-in connection.
				...(authType === 'api_key' ? {} : { key: 'options-key' }),
				permissions: { mode: 'open' },
			}),
		],
		database: testDb.db,
		kek,
		...(withHub ? { hub } : {}),
	});
	await saveCredentials(corsair.keys.resend, corsair.resend.keys, authType);
	return { api: corsair.resend.api, ...mockVendor(TOKEN_URL, reply) };
}

afterEach(() => {
	jest.restoreAllMocks();
	cleanup?.();
	cleanup = undefined;
});

const refused = () =>
	Response.json({ name: 'invalid_token', message: 'x' }, { status: 401 });
const page = () => Response.json({ object: 'list', has_more: false, data: [] });

const segment = { name: 'Customers' };
const madeSegment = () =>
	Response.json(
		{ object: 'segment', id: 'seg_1', name: 'Customers' },
		{ status: 201 },
	);

it('keeps the API key as the default and describes the Resend sign-in', () => {
	expect(resend().options?.authType).toBe('api_key');
	expect(resend().oauthConfig).toEqual({
		providerName: 'Resend',
		authUrl: 'https://api.resend.com/oauth/authorize',
		tokenUrl: TOKEN_URL,
		scopes: ['full_access'],
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
		pkce: true,
	});
});

describe.each(['managed', 'oauth_2'] as const)('signed in (%s)', (authType) => {
	it('sends the token and never the key', async () => {
		const { api, sent, renewals } = await connect(authType, page);
		await api.segments.list({});
		expect(sent.map(bearer)).toEqual([`Bearer ${STORED.token}`]);
		expect(renewals).toHaveLength(0);
	});

	it.each([
		[
			'a generated write',
			(api: Awaited<ReturnType<typeof connect>>['api']) =>
				api.segments.create(segment),
		],
		[
			'a hand-written write',
			(api: Awaited<ReturnType<typeof connect>>['api']) =>
				api.emails.batch({
					emails: [
						{ from: 'a@example.com', to: 'b@example.com', subject: 'Hi' },
					],
				} as never),
		],
	])(
		'renews once on a 401 and repeats only that request: %s',
		async (_, run) => {
			const { api, sent, renewals } = await connect(authType, (request) =>
				bearer(request) === `Bearer ${FRESH}`
					? request.url.endsWith('/emails/batch')
						? Response.json({ data: [{ id: 'email_1' }] })
						: madeSegment()
					: refused(),
			);
			await run(api);
			expect(sent.map(bearer)).toEqual([
				`Bearer ${STORED.token}`,
				`Bearer ${FRESH}`,
			]);
			expect(sent[1]?.url).toBe(sent[0]?.url);
			expect(sent[1]?.body).toBe(sent[0]?.body);
			expect(renewals).toHaveLength(1);
		},
	);

	it('stops after a second 401, for reads and writes', async () => {
		const { api, sent, renewals } = await connect(authType, refused);
		await expect(api.segments.create(segment)).rejects.toMatchObject({
			status: 401,
		});
		expect(sent).toHaveLength(2);
		await expect(api.emails.list({})).rejects.toMatchObject({ status: 401 });
		expect(sent).toHaveLength(4);
		expect(renewals).toHaveLength(2);
	});
});

it('without Hub, renews with your own client through the token endpoint', async () => {
	const { api, renewals } = await connect(
		'oauth_2',
		(request) =>
			bearer(request) === `Bearer ${FRESH}` ? madeSegment() : refused(),
		false,
	);
	await api.segments.create(segment);
	expect(renewals[0]?.url).toBe(TOKEN_URL);
	expect(Object.fromEntries(new URLSearchParams(renewals[0]?.body))).toEqual({
		grant_type: 'refresh_token',
		refresh_token: 'old-refresh',
		client_id: 'own-client',
		client_secret: 'own-secret',
	});
});

it('sends a stored API key as before and never renews it', async () => {
	const { api, sent, renewals } = await connect('api_key', refused);
	await expect(api.segments.create(segment)).rejects.toMatchObject({
		status: 401,
	});
	expect(sent.map(bearer)).toEqual([`Bearer ${STORED.key}`]);
	expect(renewals).toHaveLength(0);
});

it('asks to connect when a sign-in has no token, even with a key in the options', async () => {
	const ctx = {
		authType: 'managed',
		tenantId: 'default',
		hub,
		keys: {
			get_access_token: async () => null,
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
			get_api_key: async () => STORED.key,
		},
	};
	await expect(
		// The fake context only has the fields the key builder and core read.
		resend({ authType: 'managed', key: 'options-key' }).keyBuilder?.(
			ctx as never,
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it('reads the webhook secret the same way for both', async () => {
	for (const authType of ['api_key', 'managed'] as const) {
		const ctx = {
			authType,
			keys: { get_webhook_signature: async () => 'whsec_test' },
		};
		await expect(
			// The fake context only has the field a webhook reads.
			resend({ authType }).keyBuilder?.(ctx as never, 'webhook'),
		).resolves.toBe('whsec_test');
	}
});
