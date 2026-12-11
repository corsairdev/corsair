import { createCorsair } from 'corsair/core';
import { cardly } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.CARDLY_API_KEY?.startsWith('test_')
			? process.env.CARDLY_API_KEY
			: undefined
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Cardly live API tests. Set CORSAIR_PLUGIN_LIVE=1 and CARDLY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Cardly live API', () => {
	it('fetches the account balance', async () => {
		const client = createCorsair({ plugins: [cardly({ key })] });
		expect(await client.cardly.api.account.getBalance({})).toEqual(
			expect.objectContaining({ data: expect.any(Object) }),
		);
	});
});
