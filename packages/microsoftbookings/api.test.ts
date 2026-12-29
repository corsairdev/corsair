import { createCorsair } from 'corsair';
import { microsoftbookings } from './index';

const key = process.env.MICROSOFTBOOKINGS_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Microsoft API tests: set MICROSOFTBOOKINGS_ACCESS_TOKEN to enable them.\n',
	);

const live = key ? describe : describe.skip;
live('microsoftbookings live API', () => {
	it('reads from Microsoft with a delegated access token', async () => {
		const corsair = createCorsair({ plugins: [microsoftbookings({ key })] });
		const result = await corsair.microsoftbookings.api.bookingBusinesses.list(
			{},
		);
		expect(result).toMatchObject({ value: expect.any(Array) });
	});
});
