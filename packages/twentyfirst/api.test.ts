import { createCorsair } from 'corsair';
import { twentyfirst } from './index';

const key = process.env.API_KEY_21ST;
const runLive = process.env.CORSAIR_RUN_LIVE === '1';

function client(key: string | undefined) {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [twentyfirst({ key })],
	}).twentyfirst.api;
}

if (!runLive || !key) {
	console.warn(
		'Set CORSAIR_RUN_LIVE=1 and API_KEY_21ST to run the authenticated 21st test.',
	);
}

const publicTest = runLive ? it : it.skip;
const authenticatedTest = runLive && key ? it : it.skip;

publicTest('recognizes the live 21st authentication boundary', async () => {
	await expect(
		client('corsair-invalid-test-key').account.get({}),
	).rejects.toMatchObject({ status: 401 });
});

authenticatedTest(
	'reads the live account, libraries, and public registry',
	async () => {
		const api = client(key);
		const account = await api.account.get({});
		expect(account.user.id).toEqual(expect.any(String));
		const libraries = await api.libraries.list({});
		expect(Array.isArray(libraries.libraries)).toBe(true);
		const result = await api.components.search({
			q: 'calendar',
			scope: 'public',
			limit: 3,
		});
		expect(result.results.length).toBeLessThanOrEqual(3);
	},
);
