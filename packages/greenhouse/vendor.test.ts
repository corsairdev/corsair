import { createHmac } from 'node:crypto';
import { createHarvestTokenResolver } from './auth';
import { createGreenhouseOperation } from './endpoints';
import type { GreenhouseContext } from './index';
import { greenhouse } from './index';
import {
	greenhouseActions,
	greenhouseWebhooksNested,
	matchGreenhouseWebhook,
} from './webhooks';

const secret = 'fixture-signing-secret';

afterEach(() => jest.restoreAllMocks());

function context(key: string): GreenhouseContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as GreenhouseContext;
}

describe('Harvest client credentials', () => {
	it('shares an exchange across concurrent requests for one tenant', async () => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						access_token: 'fixture-access',
						expires_in: 3600,
					}),
				),
		);
		const getToken = createHarvestTokenResolver();
		const credential = {
			clientId: 'fixture-client',
			clientSecret: 'fixture-secret',
			userId: '42',
		};
		expect(
			await Promise.all([
				getToken('tenant', credential),
				getToken('tenant', credential),
			]),
		).toEqual(['fixture-access', 'fixture-access']);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0] ?? [];
		expect(url).toBe('https://auth.greenhouse.io/token');
		expect(init?.method).toBe('POST');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			`Basic ${Buffer.from('fixture-client:fixture-secret').toString('base64')}`,
		);
		expect(String(init?.body)).toBe('grant_type=client_credentials&sub=42');
	});

	it('selects the Job Board key independently of Harvest credentials', async () => {
		const plugin = greenhouse({
			key: 'fixture-harvest',
			jobBoardKey: 'fixture-board',
		});
		const resolve = plugin.keyBuilder as unknown as (
			ctx: { meteredOperationId: string },
			source: 'endpoint',
		) => Promise<string>;
		expect(
			await resolve(
				{ meteredOperationId: 'boardApplications.submit' },
				'endpoint',
			),
		).toBe('fixture-board');
		expect(
			await resolve({ meteredOperationId: 'boardJobs.list' }, 'endpoint'),
		).toBe('');
	});
});

describe('Harvest pagination', () => {
	it('extracts the next token and encodes filters and comma-separated ids', async () => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response('[{"id":42}]', {
					headers: {
						Link: '<https://harvest.greenhouse.io/v3/jobs?cursor=next%2Btoken>; rel="next"',
					},
				}),
		);
		const list = createGreenhouseOperation('jobs.list');
		const ctx = context('fixture-access');
		const result = await list(ctx, {
			ids: [42, 99],
			created_at: { gte: '2026-01-01T00:00:00Z' },
			per_page: 2,
		});
		expect(result).toEqual({ items: [{ id: 42 }], nextCursor: 'next+token' });
		const first = new URL(String(fetcher.mock.calls[0]?.[0]));
		expect(first.searchParams.get('ids')).toBe('42,99');
		expect(first.searchParams.get('created_at[gte]')).toBe(
			'2026-01-01T00:00:00Z',
		);
		await list(ctx, { cursor: result.nextCursor ?? undefined });
		expect(new URL(String(fetcher.mock.calls[1]?.[0])).search).toBe(
			'?cursor=next%2Btoken',
		);
		await expect(
			list(ctx, { cursor: 'next+token', per_page: 2 }),
		).rejects.toThrow(/only query parameter/);
		expect(fetcher).toHaveBeenCalledTimes(2);
	});
});

describe('Greenhouse Recruiting webhooks', () => {
	it.each(Object.entries(greenhouseActions))(
		'%s verifies raw bytes and strips provider data',
		async (name, action) => {
			const rawBody = `{"action":"${action}","payload":{"note":"\\u003cprivate\\u003e","candidate":{"email":"private@example.test"}}}`;
			const signature = createHmac('sha256', secret)
				.update(rawBody, 'utf8')
				.digest('hex');
			const headers = {
				'Greenhouse-Event-ID': 'fixture-delivery',
				Signature: `sha256 ${signature}`,
			};
			const webhook =
				greenhouseWebhooksNested.recruiting[
					name as keyof typeof greenhouseActions
				];
			const payload = JSON.parse(rawBody);
			expect(matchGreenhouseWebhook({ headers, body: rawBody })).toBe(true);
			expect(webhook.match?.({ headers, body: payload })).toBe(true);
			expect(
				await webhook.handler(context(secret), { headers, rawBody, payload }),
			).toEqual({
				success: true,
				data: { action, deliveryId: 'fixture-delivery' },
			});
			expect(
				await webhook.handler(context(secret), {
					headers,
					rawBody: JSON.stringify(payload),
					payload,
				}),
			).toMatchObject({ success: false, statusCode: 401 });
		},
	);
});
