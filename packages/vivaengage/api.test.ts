import { createCorsair } from 'corsair';
import { vivaengage } from './index';

const key = process.env.VIVAENGAGE_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Microsoft API tests: set VIVAENGAGE_ACCESS_TOKEN to enable them.\n',
	);

const live = key ? describe : describe.skip;
live('vivaengage live API', () => {
	it('reads from Microsoft with a delegated access token', async () => {
		const corsair = createCorsair({ plugins: [vivaengage({ key })] });
		const result = await corsair.vivaengage.api.users.getCurrent({});
		expect(result).toEqual(expect.any(Object));
	});
});
