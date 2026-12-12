import { createCorsair } from 'corsair/core';
import { stepfun } from './index';

const key = process.env.STEPFUN_API_KEY;
const live = process.env.STEPFUN_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping StepFun live tests. Set STEPFUN_LIVE=1 and STEPFUN_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('StepFun live API', () => {
	it('calls models.list', async () => {
		const corsair = createCorsair({ plugins: [stepfun({ key })] });
		const result = await corsair.stepfun.api.models.list({});
		expect(result).toBeDefined();
	});
});
