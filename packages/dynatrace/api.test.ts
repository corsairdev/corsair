import type { DynatraceContext } from './index';
import { createDynatraceOperation } from './index';

const key = process.env.DYNATRACE_API_TOKEN;
const instanceUrl = process.env.DYNATRACE_INSTANCE_URL;
const hasLiveKeys = Boolean(instanceUrl && key);

if (!hasLiveKeys) {
	process.stderr.write(
		'Skipping Dynatrace live test. Set DYNATRACE_INSTANCE_URL and DYNATRACE_API_TOKEN.\n',
	);
}

(hasLiveKeys ? describe : describe.skip)('Dynatrace Environment API', () => {
	it('reads the latest problems with problems.read', async () => {
		const result = await createDynatraceOperation('problems.list')(
			{
				key,
				options: { instanceUrl },
				$getAccountId: async () => 'test-account',
			} as DynatraceContext,
			{ pageSize: 1 },
		);
		expect(result?.problems).toBeInstanceOf(Array);
	});
});
