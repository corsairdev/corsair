import { createCorsair } from 'corsair';
import { microsoftentraid } from './index';

const key = process.env.MICROSOFTENTRAID_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Microsoft API tests: set MICROSOFTENTRAID_ACCESS_TOKEN to enable them.\n',
	);

const live = key ? describe : describe.skip;
live('microsoftentraid live API', () => {
	it('reads from Microsoft with a delegated access token', async () => {
		const corsair = createCorsair({ plugins: [microsoftentraid({ key })] });
		const result = await corsair.microsoftentraid.api.users.list({});
		expect(result).toMatchObject({ value: expect.any(Array) });
	});
});
