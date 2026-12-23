import crypto from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kalshi } from './index';

afterEach(() => {
	jest.restoreAllMocks();
});

const rsa = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const PRIVATE_KEY = rsa.privateKey
	.export({ type: 'pkcs8', format: 'pem' })
	.toString();

describe('kalshi plugin', () => {
	it('declares api_key auth with the private key as an account field, and every operation', () => {
		const plugin = kalshi();
		expect(plugin.id).toBe('kalshi');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['private_key'] },
		});
		expect(Object.keys(plugin.endpointMeta as object)).toHaveLength(125);
		expect(plugin.webhooks).toEqual({});
	});

	it('reads market data unsigned and moves cash between shards signed, through createCorsair', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input) =>
				Response.json(
					String(input).includes('/markets')
						? { markets: [], cursor: '' }
						: { transfer_id: 't-1' },
				),
			);
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'kalshi', 'default');
		const corsair = createCorsair({
			plugins: [
				kalshi({
					keyId: 'key-id',
					privateKey: PRIVATE_KEY,
					environment: 'demo',
				}),
			],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.kalshi.api.markets.list({
			limit: 1,
			series_ticker: 'KXNBAGAME',
		});
		const transfer = await corsair.kalshi.api.portfolio.transfers.create({
			source: 'event_contract',
			destination: 'event_contract',
			amount: 250000,
			destination_exchange_shard: 3,
		});
		expect(transfer).toEqual({ transfer_id: 't-1' });

		const [marketsUrl, marketsInit] = fetchSpy.mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(marketsUrl).toBe(
			'https://external-api.demo.kalshi.co/trade-api/v2/markets?limit=1&series_ticker=KXNBAGAME',
		);
		expect(
			new Headers(marketsInit.headers).get('KALSHI-ACCESS-KEY'),
		).toBeNull();

		const [transferUrl, transferInit] = fetchSpy.mock.calls[1] as [
			string,
			RequestInit,
		];
		expect(transferUrl).toBe(
			'https://external-api.demo.kalshi.co/trade-api/v2/portfolio/intra_exchange_instance_transfer',
		);
		const headers = new Headers(transferInit.headers);
		expect(headers.get('KALSHI-ACCESS-KEY')).toBe('key-id');
		const timestamp = headers.get('KALSHI-ACCESS-TIMESTAMP') ?? '';
		// The signature verifies with the public key over timestamp + method + path.
		const verified = crypto.verify(
			'sha256',
			Buffer.from(
				`${timestamp}POST/trade-api/v2/portfolio/intra_exchange_instance_transfer`,
			),
			{
				key: rsa.publicKey,
				padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
				saltLength: crypto.constants.RSA_PSS_SALTLEN_DIGEST,
			},
			Buffer.from(headers.get('KALSHI-ACCESS-SIGNATURE') ?? '', 'base64'),
		);
		expect(verified).toBe(true);
		expect(JSON.parse(String(transferInit.body))).toEqual({
			source: 'event_contract',
			destination: 'event_contract',
			amount: 250000,
			destination_exchange_shard: 3,
		});
		await testDb.cleanup?.();
	});

	it('builds the key from the stored pair, and an environment-only key without one', async () => {
		const plugin = kalshi({ environment: 'demo' });
		const stored = {
			get_api_key: async () => 'key-id',
			get_private_key: async () => PRIVATE_KEY,
		};
		const full = await plugin.keyBuilder?.(
			{ authType: 'api_key', keys: stored } as never,
			'endpoint',
		);
		expect(JSON.parse(full ?? '')).toMatchObject({
			keyId: 'key-id',
			environment: 'demo',
		});
		await expect(
			plugin.keyBuilder?.(
				{
					authType: 'api_key',
					keys: { ...stored, get_api_key: async () => null },
				} as never,
				'endpoint',
			),
		).resolves.toBe(JSON.stringify({ environment: 'demo' }));
		await expect(
			plugin.keyBuilder?.(
				{
					authType: 'api_key',
					keys: {
						get_api_key: async () => {
							throw new Error('no key stored');
						},
						get_private_key: async () => null,
					},
				} as never,
				'endpoint',
			),
		).resolves.toBe(JSON.stringify({ environment: 'demo' }));
		await expect(
			plugin.keyBuilder?.({ keys: stored } as never, 'webhook'),
		).rejects.toThrow();
	});
});
