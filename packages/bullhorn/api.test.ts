import { createCorsair } from 'corsair/core';
import { bullhorn } from './index';

const key = process.env.BULLHORN_ACCESS_TOKEN;
const candidate = Number(process.env.BULLHORN_CANDIDATE_ID);
const configured = Boolean(
	key && Number.isSafeInteger(candidate) && candidate > 0,
);
if (!configured)
	process.stderr.write(
		'Skipping Bullhorn live tests. Set BULLHORN_ACCESS_TOKEN and BULLHORN_CANDIDATE_ID to enable them.\\n',
	);

(configured ? describe : describe.skip)('Bullhorn REST API', () => {
	it('reads the configured candidate', async () => {
		const corsair = createCorsair({
			plugins: [
				bullhorn({ key, dataCenter: process.env.BULLHORN_DATA_CENTER }),
			],
		});
		const result = await corsair.bullhorn.api.candidates.get({
			id: candidate,
			fields: ['id'],
		});
		expect(result).toHaveProperty('data.id', candidate);
	});
});
