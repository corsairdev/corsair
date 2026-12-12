import { createCorsair } from 'corsair/core';
import { signeasy } from './index';

const key = process.env.SIGNEASY_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Signeasy live tests. Set SIGNEASY_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('Signeasy V3 live API', () => {
	it('returns the connected user', async () => {
		const client = createCorsair({ plugins: [signeasy({ key })] });
		const user = await client.signeasy.api.users.me({});
		expect(user.id).toEqual(expect.any(Number));
	});
});
