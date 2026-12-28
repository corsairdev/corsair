import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { readme } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			data: {
				id: '65b0c1d2e3f4a5b6c7d8e9f0',
				name: 'Acme docs',
				subdomain: 'acme',
				description: 'How to use Acme',
				custom_login: {
					login_url: 'https://example.org/login',
					jwt_secret: 'private',
				},
				integrations: {
					segment: { key: 'private' },
					postman: { key: 'private', client_secret: 'private' },
				},
				mcp: { has_password: false, openai_challenge_token: 'private' },
				webhooks: [{ url: 'https://hooks.example.org/readme?key=private' }],
				privacy: { view: 'public' },
			},
			access: 'full',
		}),
	);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'readme', 'default');
		const app = createCorsair({
			plugins: [readme({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.readme.issue_new_dek();
		await app.readme.keys.issue_new_dek();
		await app.readme.api.project.get({});
		expect(sent(spy)).toBe('Bearer option');
		await app.readme.keys.set_api_key('stored');
		await app.readme.api.project.get({});
		expect(sent(spy)).toBe('Bearer stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [readme(options)] });
		await expect(app.readme.api.project.get({})).rejects.toThrow(
			'auth-missing',
		);
		expect(spy).not.toHaveBeenCalled();
	},
);
