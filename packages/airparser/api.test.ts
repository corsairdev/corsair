import { createCorsair } from 'corsair/core';
import { airparser } from './index';

const key = process.env.AIRPARSER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Airparser live tests. Set AIRPARSER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Airparser live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [airparser({ key })] });
		const result = await corsair.airparser.api.inboxes.list({});
		expect(
			Array.isArray(result) ||
				(result !== null &&
					typeof result === 'object' &&
					('inboxes' in result || 'items' in result || 'data' in result)),
		).toBe(true);
	});
});
