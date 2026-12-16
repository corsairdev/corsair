import type { SignNowContext } from './index';
import { createSignNowOperation } from './index';

const key = process.env.SIGNNOW_ACCESS_TOKEN;
const environment =
	process.env.SIGNNOW_ENVIRONMENT === 'sandbox' ? 'sandbox' : 'production';
if (!key)
	process.stderr.write(
		'Skipping the live SignNow suite. Set SIGNNOW_ACCESS_TOKEN. SIGNNOW_ENVIRONMENT selects production or sandbox.\n',
	);

(key ? describe : describe.skip)('SignNow live read', () => {
	it('gets the current user', async () => {
		const result = await createSignNowOperation('users.getCurrent')(
			{
				key,
				options: { environment },
				$getAccountId: async () => 'signnow-live',
			} as SignNowContext,
			{},
		);
		expect(result.id).toEqual(expect.any(String));
	});
});
