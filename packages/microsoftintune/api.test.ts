import { createCorsair } from 'corsair';
import { microsoftintune } from './index';

const key = process.env.MICROSOFTINTUNE_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Microsoft API tests: set MICROSOFTINTUNE_ACCESS_TOKEN to enable them.\n',
	);

const live = key ? describe : describe.skip;
live('microsoftintune live API', () => {
	it('reads from Microsoft with a delegated access token', async () => {
		const corsair = createCorsair({ plugins: [microsoftintune({ key })] });
		const result = await corsair.microsoftintune.api.managedDevices.list({});
		expect(result).toMatchObject({ value: expect.any(Array) });
	});
});
