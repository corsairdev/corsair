import { createCorsair } from 'corsair/core';
import { threads } from './index';

const key = process.env.THREADS_ACCESS_TOKEN;
if (!key) {
	process.stderr.write(
		'Skipping Threads live tests. Set THREADS_ACCESS_TOKEN to run them.\n',
	);
}

(key ? describe : describe.skip)('Threads live', () => {
	it('reads the connected profile', async () => {
		const api = createCorsair({ plugins: [threads({ key })] }).threads.api;
		const result = await api.users.get({
			threads_user_id: 'me',
			fields: 'id,username',
		});
		expect(result).toBeDefined();
	});
});
