import type { AhaContext } from './index';
import { createAhaOperation } from './index';

const key = process.env.AHA_API_KEY;
const domain = process.env.AHA_DOMAIN;
const live = Boolean(key && domain);
if (!live)
	process.stderr.write(
		'Skipping the live Aha! suite. Set AHA_API_KEY and AHA_DOMAIN.\n',
	);

(live ? describe : describe.skip)('Aha! live API', () => {
	it('reads one page of authorized features', async () => {
		const result = await createAhaOperation('features.list')(
			{
				key,
				options: { domain },
				$getAccountId: async () => 'live-account',
			} as AhaContext,
			{ per_page: 1 },
		);
		expect(result?.records).toEqual(expect.any(Array));
	});
});
