import { createCorsair } from 'corsair';
import { businesscentral } from './index';

const key = process.env.BUSINESSCENTRAL_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Microsoft API tests: set BUSINESSCENTRAL_ACCESS_TOKEN to enable them.\n',
	);

const live = key ? describe : describe.skip;
live('businesscentral live API', () => {
	it('reads from Microsoft with a delegated access token', async () => {
		const corsair = createCorsair({ plugins: [businesscentral({ key })] });
		const result = await corsair.businesscentral.api.companies.list({
			environment: process.env.BUSINESSCENTRAL_ENVIRONMENT ?? 'Production',
		});
		expect(result).toMatchObject({ value: expect.any(Array) });
	});
});
