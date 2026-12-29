import { createCorsair } from 'corsair';
import { microsoftdefender } from './index';

const key = process.env.MICROSOFTDEFENDER_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Microsoft API tests: set MICROSOFTDEFENDER_ACCESS_TOKEN to enable them.\n',
	);

const live = key ? describe : describe.skip;
live('microsoftdefender live API', () => {
	it('reads from Microsoft with a delegated access token', async () => {
		const corsair = createCorsair({ plugins: [microsoftdefender({ key })] });
		const result = await corsair.microsoftdefender.api.incidents.list({});
		expect(result).toMatchObject({ value: expect.any(Array) });
	});
});
