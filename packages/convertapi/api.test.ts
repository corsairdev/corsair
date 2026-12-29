import { createCorsair } from 'corsair/core';
import { convertapi } from './index';

const key = process.env.CONVERTAPI_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping ConvertAPI live tests. Set CONVERTAPI_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('ConvertAPI live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [convertapi({ key })] });
		const result = await corsair.convertapi.api.info.canConvert({
			from: 'docx',
			to: 'pdf',
		});
		expect(result.Message).toBeDefined();
	});
});
