import { createCorsair } from 'corsair/core';
import { adobesign } from './index';

const key = process.env.ADOBESIGN_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Acrobat Sign live tests. Set ADOBESIGN_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('Acrobat Sign live API', () => {
	it('reads one page of agreements', async () => {
		const client = createCorsair({
			plugins: [
				adobesign({ key, apiOrigin: process.env.ADOBESIGN_API_ORIGIN }),
			],
		});
		const result = await client.adobesign.api.agreements.list({ pageSize: 1 });
		expect(result).toEqual(
			expect.objectContaining({ userAgreementList: expect.any(Array) }),
		);
	});
});
