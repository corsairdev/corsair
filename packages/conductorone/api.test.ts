import { createCorsair } from 'corsair/core';
import { conductorone } from './index';

const key = process.env.CONDUCTORONE_API_KEY;
const clientId = process.env.CONDUCTORONE_CLIENT_ID;
const ready = key && clientId;

if (!ready)
	process.stderr.write(
		'Skipping ConductorOne live tests. Set CONDUCTORONE_API_KEY and CONDUCTORONE_CLIENT_ID to enable them.\n',
	);

(ready ? describe : describe.skip)('ConductorOne live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [conductorone({ key, clientId })],
		});
		const result = await corsair.conductorone.api.apps.list({ page_size: 1 });
		expect(result.list).toBeDefined();
	}, 90_000);
});
