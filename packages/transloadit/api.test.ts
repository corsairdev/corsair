import { createTransloaditOperation } from './endpoints';
import type { TransloaditContext } from './index';

const authKey = process.env.TRANSLOADIT_AUTH_KEY;
const authSecret = process.env.TRANSLOADIT_AUTH_SECRET;
if (!authKey || !authSecret)
	process.stderr.write(
		'Skipping Transloadit live test. Set TRANSLOADIT_AUTH_KEY and TRANSLOADIT_AUTH_SECRET.\n',
	);
(authKey && authSecret ? it : it.skip)(
	'lists the authenticated workspace’s Templates',
	async () => {
		const result = await createTransloaditOperation('templates.list')(
			{
				key: JSON.stringify({ authKey, authSecret }),
				options: {},
				$getAccountId: async () => 'live-test',
			} as TransloaditContext,
			{},
		);
		expect(result).toBeDefined();
	},
);
