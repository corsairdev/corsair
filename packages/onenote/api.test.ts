import { createCorsair } from 'corsair';
import { onenote } from './index';

const key = process.env.ONENOTE_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Microsoft API tests: set ONENOTE_ACCESS_TOKEN to enable them.\n',
	);

const live = key ? describe : describe.skip;
live('onenote live API', () => {
	it('reads from Microsoft with a delegated access token', async () => {
		const corsair = createCorsair({ plugins: [onenote({ key })] });
		const result = await corsair.onenote.api.notebooks.list({});
		expect(result).toMatchObject({ value: expect.any(Array) });
	});
});
