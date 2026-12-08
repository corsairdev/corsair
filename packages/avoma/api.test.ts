import { createAvomaOperation } from './endpoints';
import type { AvomaContext } from './index';

const key = process.env.AVOMA_API_KEY;
if (!key)
	process.stderr.write('Skipping Avoma live test. Set AVOMA_API_KEY.\n');

(key ? it : it.skip)(
	'lists meeting types accessible to the scoped Avoma key',
	async () => {
		const value = await createAvomaOperation('meetingTypes.list')(
			{
				key,
				options: {},
				$getAccountId: async () => 'live-test',
			} as AvomaContext,
			{},
		);
		expect(value).toBeDefined();
	},
);
