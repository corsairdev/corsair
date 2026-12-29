import { createCorsair } from 'corsair/core';
import { jibble } from './index';

const { JIBBLE_LIVE, JIBBLE_CLIENT_ID, JIBBLE_CLIENT_SECRET } = process.env;
const live = JIBBLE_LIVE === '1' && JIBBLE_CLIENT_ID && JIBBLE_CLIENT_SECRET;
if (!live)
	process.stderr.write(
		'Jibble live test skipped. Set JIBBLE_LIVE=1, JIBBLE_CLIENT_ID and JIBBLE_CLIENT_SECRET to run it.\n',
	);
(live ? describe : describe.skip)('Jibble live API', () => {
	it('lists positions in the organization', async () => {
		const corsair = createCorsair({
			plugins: [
				jibble({
					clientId: JIBBLE_CLIENT_ID,
					clientSecret: JIBBLE_CLIENT_SECRET,
				}),
			],
		});
		expect(await corsair.jibble.api.positions.list({})).toMatchObject({
			value: expect.any(Array),
		});
	});
});
