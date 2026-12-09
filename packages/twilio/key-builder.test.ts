import { AuthMissingError } from 'corsair/core';
import type { TwilioKeyBuilderContext, TwilioPluginOptions } from './index';
import { twilio } from './index';

type KeySource = 'endpoint' | 'webhook';

/** Minimal in-memory credential values backing the stub key manager. */
type KeyStore = {
	apiKey: string | null;
	webhookSignature: string | null;
};

const emptyStore = (): KeyStore => ({ apiKey: null, webhookSignature: null });

type ApiKeyCtx = Extract<TwilioKeyBuilderContext, { authType: 'api_key' }>;

/**
 * Stub account key manager. keyBuilder only reads get_api_key and
 * get_webhook_signature; the remaining methods satisfy the typed
 * manager contract so no cast is needed.
 */
function stubKeys(store: KeyStore): ApiKeyCtx['keys'] {
	const ignoreSetter = async (): Promise<void> => undefined;
	return {
		get_dek: async () => 'test-dek',
		issue_new_dek: async () => 'test-dek',
		get_api_key: async () => store.apiKey,
		set_api_key: ignoreSetter,
		get_webhook_signature: async () => store.webhookSignature,
		set_webhook_signature: ignoreSetter,
		get_accountSid: async () => null,
		set_accountSid: ignoreSetter,
	};
}

/** Minimal keyBuilder context: api_key auth, default tenant, stubbed keys. */
function stubCtx(
	store: KeyStore,
	options: TwilioPluginOptions = {},
): ApiKeyCtx {
	return {
		authType: 'api_key',
		options,
		keys: stubKeys(store),
		tenantId: 'default',
	};
}

async function resolveKey(
	plugin: ReturnType<typeof twilio>,
	ctx: TwilioKeyBuilderContext,
	source: KeySource,
): Promise<string> {
	const build = plugin.keyBuilder;
	if (!build) {
		throw new Error('twilio plugin must define keyBuilder');
	}
	return build(ctx, source);
}

describe('twilio keyBuilder authentication', () => {
	const plugin = twilio();

	it('throws AuthMissingError for endpoint source when api key is absent', async () => {
		await expect(
			resolveKey(plugin, stubCtx(emptyStore()), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('throws AuthMissingError for webhook source when credentials are absent', async () => {
		await expect(
			resolveKey(plugin, stubCtx(emptyStore()), 'webhook'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('never returns an empty key — that would build Accounts//Messages.json', async () => {
		// Regression guard for the original bug: an empty string flowed into
		// endpoint URL building and produced a confusing transport 401.
		const out = await resolveKey(
			plugin,
			stubCtx(emptyStore()),
			'endpoint',
		).then(
			(key) => key,
			() => null,
		);
		expect(out).not.toBe('');
	});

	it('reports twilio / api_key on the thrown error', async () => {
		// The rejection value carries no static type, so it stays unknown
		// here until instanceof narrows it to AuthMissingError below.
		const err: unknown = await resolveKey(
			plugin,
			stubCtx(emptyStore()),
			'endpoint',
		).catch((e: unknown) => e);

		expect(err).toBeInstanceOf(AuthMissingError);
		if (!(err instanceof AuthMissingError)) {
			throw new Error('expected AuthMissingError');
		}
		expect(err.pluginId).toBe('twilio');
		expect(err.authType).toBe('api_key');
	});

	it('returns options.key for endpoint source', async () => {
		const withOptionsKey = twilio({ key: 'test-auth-token' });
		const out = await resolveKey(
			withOptionsKey,
			stubCtx(emptyStore()),
			'endpoint',
		);
		expect(out).toBe('test-auth-token');
	});

	it('reads api key from the key manager for endpoint source', async () => {
		const ctx = stubCtx({ apiKey: 'test-api-key', webhookSignature: null });

		await expect(resolveKey(plugin, ctx, 'endpoint')).resolves.toBe(
			'test-api-key',
		);
	});

	it('prefers options.webhookSecret for webhook source', async () => {
		const withSecret = twilio({ webhookSecret: 'test-webhook-secret' });
		const out = await resolveKey(withSecret, stubCtx(emptyStore()), 'webhook');
		expect(out).toBe('test-webhook-secret');
	});

	it('falls back to the stored webhook signature', async () => {
		const ctx = stubCtx({ apiKey: null, webhookSignature: 'test-signature' });

		await expect(resolveKey(plugin, ctx, 'webhook')).resolves.toBe(
			'test-signature',
		);
	});

	it('falls back to the api key for webhook signature verification', async () => {
		const ctx = stubCtx({ apiKey: 'test-api-key', webhookSignature: null });

		await expect(resolveKey(plugin, ctx, 'webhook')).resolves.toBe(
			'test-api-key',
		);
	});
});

describe('twilio keyBuilder: managed (Twilio Connect through Hub)', () => {
	const plugin = twilio({ authType: 'managed' });
	type ManagedCtx = Extract<TwilioKeyBuilderContext, { authType: 'managed' }>;
	const SUB = `AC${'1'.repeat(32)}`;
	const ignoreSetter = async (): Promise<void> => undefined;
	const managedCtx = (
		hub?: ManagedCtx['hub'],
		accessToken: string | null = null,
	): ManagedCtx => ({
		authType: 'managed',
		options: { authType: 'managed' },
		keys: {
			get_dek: async () => 'test-dek',
			issue_new_dek: async () => 'test-dek',
			get_access_token: async () => accessToken,
			set_access_token: ignoreSetter,
			get_refresh_token: async () => null,
			set_refresh_token: ignoreSetter,
			get_expires_at: async () => null,
			set_expires_at: ignoreSetter,
			get_scope: async () => null,
			set_scope: ignoreSetter,
			get_webhook_signature: async () => null,
			set_webhook_signature: ignoreSetter,
			get_accountSid: async () => null,
			set_accountSid: ignoreSetter,
		},
		tenantId: 'tenant-1',
		hub,
	});

	it('packs the Hub config and tenant; no Twilio secret is involved', async () => {
		const key = await resolveKey(
			plugin,
			managedCtx({
				apiUrl: 'https://auth.corsair.dev',
				projectApiKey: 'ck_project',
				instanceKey: 'inst',
				signingSecret: 'test-signing-secret',
			}),
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({
			kind: 'twilio_managed',
			tenantId: 'tenant-1',
			hub: {
				apiUrl: 'https://auth.corsair.dev',
				projectApiKey: 'ck_project',
				instanceKey: 'inst',
			},
		});
	});

	it('asks for hub when it is missing', async () => {
		await expect(
			resolveKey(plugin, managedCtx(undefined), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});

describe('twilio keyBuilder: managed account selection', () => {
	it("carries the selected connection's account SID to Hub", async () => {
		const plugin = twilio({ authType: 'managed' });
		const build = plugin.keyBuilder;
		if (!build) throw new Error('twilio plugin must define keyBuilder');
		const sub = `AC${'2'.repeat(32)}`;
		const key = await build(
			{
				authType: 'managed',
				options: { authType: 'managed' },
				keys: {
					get_dek: async () => 'd',
					issue_new_dek: async () => 'd',
					get_access_token: async () => sub,
					set_access_token: async () => undefined,
					get_refresh_token: async () => null,
					set_refresh_token: async () => undefined,
					get_expires_at: async () => null,
					set_expires_at: async () => undefined,
					get_scope: async () => null,
					set_scope: async () => undefined,
					get_webhook_signature: async () => null,
					set_webhook_signature: async () => undefined,
					get_accountSid: async () => null,
					set_accountSid: async () => undefined,
				},
				tenantId: 'tenant-1',
				hub: {
					apiUrl: 'https://auth.corsair.dev',
					projectApiKey: 'ck',
					signingSecret: 'test-signing-secret',
				},
			},
			'endpoint',
		);
		expect(JSON.parse(key).account).toBe(sub);
	});
});
