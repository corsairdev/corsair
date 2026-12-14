import { createCorsair } from 'corsair/core';
import { detrack } from './index';

const key = process.env.DETRACK_API_KEY;
const live = process.env.DETRACK_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping Detrack live tests. Set DETRACK_LIVE=1 and DETRACK_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('Detrack live API', () => {
	it('calls jobs.list', async () => {
		const corsair = createCorsair({ plugins: [detrack({ key })] });
		const result = await corsair.detrack.api.jobs.list({ page: 1, limit: 2 });
		expect(result).toBeDefined();
	});
});
