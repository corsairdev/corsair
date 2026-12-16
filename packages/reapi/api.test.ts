import { createCorsair } from 'corsair/core';
import { reapi } from './index';

const key = process.env.REAPI_API_KEY;
const taskId = process.env.REAPI_TEST_TASK_ID;
const live = process.env.REAPI_LIVE === '1' && key && taskId;
if (!live)
	process.stderr.write(
		'Skipping reAPI live tests. Set REAPI_LIVE=1, REAPI_API_KEY, and REAPI_TEST_TASK_ID to enable them.\n',
	);
(live ? describe : describe.skip)('reAPI live API', () => {
	it('reads a task already owned by the account', async () => {
		if (!taskId) throw new Error('Set REAPI_TEST_TASK_ID');
		const corsair = createCorsair({ plugins: [reapi({ key })] });
		expect((await corsair.reapi.api.tasks.get({ id: taskId })).id).toBe(taskId);
	});
});
