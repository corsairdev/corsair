import { createCorsair } from 'corsair/core';
import { fairing } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.FAIRING_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Fairing live API tests. Set CORSAIR_PLUGIN_LIVE=1 and FAIRING_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Fairing live API', () => {
	it('reads questions in the connected shop', async () => {
		const client = createCorsair({ plugins: [fairing({ key })] });
		expect(await client.fairing.api.questions.list({})).toMatchObject({
			data: expect.any(Array),
		});
	});
});
