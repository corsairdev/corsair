import type { HoneycombContext } from './index';
import { createHoneycombOperation } from './index';

const key = process.env.HONEYCOMB_CONFIGURATION_KEY;
const region = process.env.HONEYCOMB_REGION === 'eu' ? 'eu' : 'us';

if (!key)
	process.stderr.write(
		'Skipping Honeycomb live test. Set HONEYCOMB_CONFIGURATION_KEY.\n',
	);

(key ? describe : describe.skip)('Honeycomb live API', () => {
	it('lists datasets visible to the configuration key', async () => {
		const result = await createHoneycombOperation('datasets.list')(
			{
				key,
				options: { region },
				$getAccountId: async () => 'test-account',
			} as HoneycombContext,
			{},
		);
		expect(result).toBeInstanceOf(Array);
	});
});
