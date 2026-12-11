import { createCorsair } from 'corsair/core';
import { autodesk } from './index';

const key = process.env.AUTODESK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Autodesk live tests. Set AUTODESK_API_KEY to enable them.\n',
	);
(key ? describe : describe.skip)('Autodesk APS live API', () => {
	it('lists APS hubs', async () => {
		const corsair = createCorsair({ plugins: [autodesk({ key })] });
		expect(await corsair.autodesk.api.hubs.list({})).toEqual(
			expect.objectContaining({ data: expect.any(Array) }),
		);
	});
});
