import { createCorsair } from 'corsair/core';
import { predictleads } from './index';

const key = process.env.PREDICTLEADS_API_KEY;
const apiToken = process.env.PREDICTLEADS_API_TOKEN;

if (!key || !apiToken)
	process.stderr.write(
		'Skipping PredictLeads live tests. Set PREDICTLEADS_API_KEY and PREDICTLEADS_API_TOKEN to enable them.\n',
	);

(key && apiToken ? describe : describe.skip)('PredictLeads live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [predictleads({ key, apiToken })],
		});
		const result = await corsair.predictleads.api.account.getUsage({});
		expect(
			result.data?.some(
				(record) =>
					record?.type === 'api_access' && typeof record.id === 'string',
			),
		).toBe(true);
	});
});
