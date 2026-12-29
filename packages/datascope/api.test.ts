import { createCorsair } from 'corsair/core';
import { datascope } from './index';

const key = process.env.DATASCOPE_API_KEY;
const live = process.env.DATASCOPE_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping DataScope live tests. Set DATASCOPE_LIVE=1 and DATASCOPE_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('DataScope live API', () => {
	it('calls answers.list', async () => {
		const corsair = createCorsair({ plugins: [datascope({ key })] });
		const result = await corsair.datascope.api.answers.list({});
		expect(result).toBeDefined();
	});
});
