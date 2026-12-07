import { createCorsair } from 'corsair';
import { microsofttodo } from './index';

const key = process.env.MICROSOFTTODO_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Microsoft API tests: set MICROSOFTTODO_ACCESS_TOKEN to enable them.\n',
	);

const live = key ? describe : describe.skip;
live('microsofttodo live API', () => {
	it('reads from Microsoft with a delegated access token', async () => {
		const corsair = createCorsair({ plugins: [microsofttodo({ key })] });
		const result = await corsair.microsofttodo.api.lists.list({});
		expect(result).toMatchObject({ value: expect.any(Array) });
	});
});
