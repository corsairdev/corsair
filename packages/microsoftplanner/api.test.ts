import { createCorsair } from 'corsair';
import { microsoftplanner } from './index';

const key = process.env.MICROSOFTPLANNER_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Microsoft API tests: set MICROSOFTPLANNER_ACCESS_TOKEN to enable them.\n',
	);

const live = key ? describe : describe.skip;
live('microsoftplanner live API', () => {
	it('reads from Microsoft with a delegated access token', async () => {
		const corsair = createCorsair({ plugins: [microsoftplanner({ key })] });
		const result = await corsair.microsoftplanner.api.tasks.listMine({});
		expect(result).toMatchObject({ value: expect.any(Array) });
	});
});
