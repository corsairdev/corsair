import { createCorsair } from 'corsair/core';
import { dart } from './index';

const key = process.env.DART_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Dart live tests. Set DART_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Dart live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [dart({ key })] });
		const result = await corsair.dart.api.tasks.list({ limit: 1 });
		expect('results' in result && Array.isArray(result.results)).toBe(true);
	});
});
