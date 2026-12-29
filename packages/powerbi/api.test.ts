import { createCorsair } from 'corsair';
import { powerbi } from './index';

const key = process.env.POWERBI_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Microsoft API tests: set POWERBI_ACCESS_TOKEN to enable them.\n',
	);

const live = key ? describe : describe.skip;
live('powerbi live API', () => {
	it('reads from Microsoft with a delegated access token', async () => {
		const corsair = createCorsair({ plugins: [powerbi({ key })] });
		const result = await corsair.powerbi.api.workspaces.list({});
		expect(result).toMatchObject({ value: expect.any(Array) });
	});
});
