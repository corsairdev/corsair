import type { ApiError } from 'corsair/http';
import { planyo } from './index';

const key = 'planyo_secret_key';

function calls() {
	const built = planyo({ key });
	if (!built.endpoints) throw new Error('plugin is incomplete');
	return built.endpoints;
}

function ctx() {
	return { key, options: { key } } as never;
}

function json(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

function ok(data: unknown): Response {
	return json({ data, response_code: 0, response_message: 'ok' });
}

describe('planyo endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('sends the key as api_key', async () => {
		global.fetch = jest.fn(async () =>
			ok({ is_available: true, quantity_available: 2 }),
		) as never;
		await calls().availability.get(
			{
				resource_id: 12,
				start_time: '2026-06-01 09:00:00',
				end_time: '2026-06-01 10:00:00',
				quantity: 1,
			},
			ctx(),
		);
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(url).toContain('https://www.planyo.com/rest/');
		expect(url).toContain('method=is_resource_available');
		expect(url).toContain(`api_key=${key}`);
		expect(new Headers(init.headers).get('authorization')).toBeNull();
	});

	it('lists coupon ids without emails or codes', async () => {
		global.fetch = jest.fn(async () =>
			ok({
				results: [
					{
						id: 9,
						type: 1,
						email: 'buyer@example.com',
						coupon_code: 'SAVE20',
					},
				],
			}),
		) as never;
		const result = await calls().coupons.list({}, ctx());
		expect(result).toEqual({ coupons: [{ id: '9', type: '1' }] });
		expect(JSON.stringify(result)).not.toContain('buyer@example.com');
		expect(JSON.stringify(result)).not.toContain('SAVE20');
	});

	it('lists review ratings without reviewer names', async () => {
		global.fetch = jest.fn(async () =>
			ok({
				results: [
					{
						rating: 5,
						date: '2026-06-01 18:00:00',
						resource_id: 12,
						text: 'quiet room',
						first_name: 'Ada',
					},
				],
			}),
		) as never;
		const result = await calls().reviews.list(
			{ resource_id: 12, limit: 10 },
			ctx(),
		);
		expect(result.reviews).toEqual([
			{ rating: 5, date: '2026-06-01 18:00:00', resource_id: '12' },
		]);
		expect(JSON.stringify(result)).not.toContain('Ada');
		expect(JSON.stringify(result)).not.toContain('quiet room');
	});

	it('redacts the key from an auth error', async () => {
		global.fetch = jest.fn(async () => json({ error: key }, 401)) as never;
		const thrown = calls().addons.list({}, ctx());
		await expect(thrown).rejects.toMatchObject({ status: 401 });
		try {
			await thrown;
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('Planyo HTTP 401');
			expect(api.url).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(key);
		}
	});
});
