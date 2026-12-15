import type { ApiError } from 'corsair/http';
import { humanloop } from './index';

const key = 'hl_secret_key';
const projectId = 'pr_abc12345';

function calls() {
	const built = humanloop({ key });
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

describe('humanloop endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('sends the key as X-API-KEY', async () => {
		global.fetch = jest.fn(async () =>
			json({ id: projectId, name: 'Support drafts' }, 201),
		) as never;
		await calls().projects.create({ name: 'Support drafts' }, ctx());
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(url).toBe('https://api.humanloop.com/v4/projects');
		expect(new Headers(init.headers).get('x-api-key')).toBe(key);
		expect(new Headers(init.headers).get('authorization')).toBeNull();
		expect(JSON.parse(String(init.body))).toEqual({ name: 'Support drafts' });
	});

	it('returns a project id without member emails', async () => {
		global.fetch = jest.fn(async () =>
			json({
				id: projectId,
				name: 'Support drafts',
				users: [{ email_address: 'owner@example.com', full_name: 'Ada' }],
			}),
		) as never;
		const result = await calls().projects.create(
			{ name: 'Support drafts' },
			ctx(),
		);
		expect(result).toEqual({ id: projectId, name: 'Support drafts' });
		expect(JSON.stringify(result)).not.toContain('owner@example.com');
	});

	it('lists session ids without prompt text', async () => {
		global.fetch = jest.fn(async () =>
			json({
				records: [
					{
						id: 'sesh_1',
						last_output: 'the customer password is hunter2',
						first_inputs: { question: 'secret question' },
					},
				],
				page: 1,
				size: 10,
				total: 1,
			}),
		) as never;
		const result = await calls().sessions.list(
			{ project_id: projectId, page: 1, size: 10 },
			ctx(),
		);
		const [url] = (global.fetch as jest.Mock).mock.calls[0] as [string];
		expect(url).toContain('project_id=pr_abc12345');
		expect(result).toEqual({ sessions: [{ id: 'sesh_1' }] });
		expect(JSON.stringify(result)).not.toContain('hunter2');
	});

	it('redacts the key from an auth error', async () => {
		global.fetch = jest.fn(async () => json({ error: key }, 401)) as never;
		const thrown = calls().experiments.list({ project_id: projectId }, ctx());
		await expect(thrown).rejects.toMatchObject({ status: 401 });
		try {
			await thrown;
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('Humanloop HTTP 401');
			expect(api.url).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(key);
		}
	});
});
