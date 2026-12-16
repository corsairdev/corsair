import { createLookerKeyBuilder } from './auth';
import { createLookerOperation } from './endpoints';
import type { LookerContext } from './index';

const instanceUrl = process.env.LOOKER_INSTANCE_URL;
const clientId = process.env.LOOKER_CLIENT_ID;
const clientSecret = process.env.LOOKER_CLIENT_SECRET;
const configured = Boolean(instanceUrl && clientId && clientSecret);
if (!configured)
	process.stderr.write(
		'Skipping Looker live suite. Set LOOKER_INSTANCE_URL, LOOKER_CLIENT_ID and LOOKER_CLIENT_SECRET.\n',
	);
const live = configured ? describe : describe.skip;

live('Looker read-only live smoke', () => {
	it('reads the current API user', async () => {
		const options = { instanceUrl, key: `${clientId}:${clientSecret}` };
		const key = await createLookerKeyBuilder()('default', options);
		expect(
			await createLookerOperation('users.me')(
				{
					key,
					options,
					$getAccountId: async () => 'test-account',
				} as LookerContext,
				{ fields: 'id' },
			),
		).toBeDefined();
	});
});
