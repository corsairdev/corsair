import type { ApiError } from 'corsair/http';
import { serveravatar } from './index';

const key = 'sa_secret_key';

function calls() {
	const built = serveravatar({ key });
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

describe('serveravatar endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('sends the token as Authorization', async () => {
		global.fetch = jest.fn(async () =>
			json({
				organizations: [
					{
						id: 5,
						name: 'Studio',
						members: [{ email: 'admin@example.com', name: 'Ada' }],
					},
				],
			}),
		) as never;
		const result = await calls().organizations.list({}, ctx());
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(url).toBe('https://api.serveravatar.com/organizations');
		expect(new Headers(init.headers).get('authorization')).toBe(key);
		expect(result).toEqual({ organizations: [{ id: '5', name: 'Studio' }] });
		expect(JSON.stringify(result)).not.toContain('admin@example.com');
	});

	it('lists storage providers without account emails', async () => {
		global.fetch = jest.fn(async () =>
			json({
				data: [
					{ id: 1, provider: 'gdrive', email: 'user@gmail.com', name: '' },
				],
			}),
		) as never;
		const result = await calls().providers.storage(
			{ organization_id: 5, page: 1 },
			ctx(),
		);
		expect(result).toEqual({ providers: [{ id: '1', provider: 'gdrive' }] });
		expect(JSON.stringify(result)).not.toContain('user@gmail.com');
	});

	it('deletes backups by id', async () => {
		global.fetch = jest.fn(async () =>
			json({ message: 'Backup files successfully deleted' }),
		) as never;
		const result = await calls().backups.destroy(
			{ organization_id: 5, ids: [10] },
			ctx(),
		);
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(url).toBe(
			'https://api.serveravatar.com/organizations/5/backups/destroy',
		);
		expect(init.method).toBe('POST');
		expect(JSON.parse(String(init.body))).toEqual({ ids: [10] });
		expect(result).toEqual({ ok: true });
	});

	it('redacts the key from an auth error', async () => {
		global.fetch = jest.fn(async () => json({ message: key }, 401)) as never;
		const thrown = calls().languages.list({}, ctx());
		await expect(thrown).rejects.toMatchObject({ status: 401 });
		try {
			await thrown;
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('ServerAvatar HTTP 401');
			expect(api.url).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(key);
		}
	});
});
