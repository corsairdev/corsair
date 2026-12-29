import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { safetyculture } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			count: 1,
			total: 1,
			templates: [
				{
					template_id: 'a1b2c3',
					name: 'Acme',
					modified_at: '2026-01-15T09:00:00Z',
					created_at: '2026-01-15T09:00:00Z',
				},
			],
		}),
	);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'safetyculture', 'default');
		const app = createCorsair({
			plugins: [safetyculture({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.safetyculture.issue_new_dek();
		await app.safetyculture.keys.issue_new_dek();
		await app.safetyculture.api.templates.search({
			limit: 50,
			field: ['template_id', 'name', 'modified_at'],
			modified_after: '2026-12-01T00:00:00Z',
		});
		expect(sent(spy)).toBe('Bearer option');
		await app.safetyculture.keys.set_api_key('stored');
		await app.safetyculture.api.templates.search({
			limit: 50,
			field: ['template_id', 'name', 'modified_at'],
			modified_after: '2026-12-01T00:00:00Z',
		});
		expect(sent(spy)).toBe('Bearer stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [safetyculture(options)] });
		await expect(
			app.safetyculture.api.templates.search({
				limit: 50,
				field: ['template_id', 'name', 'modified_at'],
				modified_after: '2026-12-01T00:00:00Z',
			}),
		).rejects.toThrow('auth-missing');
		expect(spy).not.toHaveBeenCalled();
	},
);
