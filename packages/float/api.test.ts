import type { FloatContext } from './index';
import { createFloatOperation } from './index';

const key = process.env.FLOAT_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping the live Float suite. Set FLOAT_ACCESS_TOKEN.\n',
	);

(key ? describe : describe.skip)('Float live read', () => {
	it('lists people from the account', async () => {
		const output = await createFloatOperation('people.list')(
			{
				key,
				options: {},
				$getAccountId: async () => 'float-live',
			} as FloatContext,
			{ page: 1, perPage: 1 },
		);
		expect(Array.isArray(output.items)).toBe(true);
	});
});
