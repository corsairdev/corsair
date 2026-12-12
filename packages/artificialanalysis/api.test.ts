import { createCorsair } from 'corsair/core';
import { artificialanalysis } from './index';

const key = process.env.ARTIFICIALANALYSIS_API_KEY;
const live = process.env.ARTIFICIALANALYSIS_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping Artificial Analysis live tests. Set ARTIFICIALANALYSIS_LIVE=1 and ARTIFICIALANALYSIS_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('Artificial Analysis live API', () => {
	it('calls language.listModelsFree', async () => {
		const corsair = createCorsair({ plugins: [artificialanalysis({ key })] });
		const result = await corsair.artificialanalysis.api.language.listModelsFree(
			{ page: 1 },
		);
		expect(result).toBeDefined();
	});
});
