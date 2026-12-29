import type { EgnyteContext } from './index';
import { createEgnyteOperation } from './index';

const key = process.env.EGNYTE_ACCESS_TOKEN;
const domain = process.env.EGNYTE_DOMAIN;
const live = Boolean(key && domain);
if (!live)
	process.stderr.write(
		'Skipping the live Egnyte suite. Set EGNYTE_ACCESS_TOKEN and EGNYTE_DOMAIN.\n',
	);

(live ? describe : describe.skip)('Egnyte live API', () => {
	it('resolves the current user', async () => {
		const result = await createEgnyteOperation('users.getCurrent')(
			{
				key,
				options: { domain },
				$getAccountId: async () => 'live-account',
			} as EgnyteContext,
			{},
		);
		expect(result?.username).toBeTruthy();
	});
});
