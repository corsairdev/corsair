import { createCorsair } from 'corsair/core';
import { docupilot } from './index';

const key = process.env.DOCUPILOT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Docupilot live tests. Set DOCUPILOT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Docupilot live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [docupilot({ key })] });
		const result = await corsair.docupilot.api.users.getMe({});
		expect(result.id).toBeDefined();
	});
});
