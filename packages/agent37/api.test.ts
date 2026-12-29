// Live suite against the real API. Needs AGENT37_API_KEY. It makes three
// sandboxes of the smallest size and one template, then deletes them, and one
// more sandbox through createCorsair.
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { agent37 } from './index';
import { runLive } from './tests/live-steps';

const apiKey = process.env.AGENT37_API_KEY;
if (!apiKey) {
	console.warn('[agent37] skipping live tests: set AGENT37_API_KEY');
}
const describeLive = apiKey ? describe : describe.skip;

describeLive('agent37 live', () => {
	jest.setTimeout(1_800_000);

	it('runs every operation and deletes what it made', async () => {
		await runLive(apiKey as string, (line) =>
			process.stdout.write(`${line}\n`),
		);
	});

	it('creates, runs and deletes a sandbox through createCorsair', async () => {
		const testDb = createTestDatabase();
		const run = `live-${Date.now().toString(36)}-client`;
		let id: string | undefined;
		try {
			await createIntegrationAndAccount(testDb.db, 'agent37', 'default');
			const corsair = createCorsair({
				plugins: [agent37()],
				database: testDb.db,
				kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
			});
			await corsair.agent37.keys.issue_new_dek();
			await corsair.agent37.keys.set_api_key(apiKey as string);
			const { sandboxes } = corsair.agent37.api;
			try {
				const made = await sandboxes
					.create({
						resources: { cpu: 2, memory: 4, disk: 2 },
						metadata: { purpose: 'corsair-live-test', run },
					})
					.catch((error) => {
						id = error.body?.id;
						throw error;
					});
				id = made.id;
				const result = await sandboxes.exec({ id, command: 'echo hi' });
				expect(result).toMatchObject({ exit_code: 0, stdout: 'hi\n' });
			} finally {
				// A create that got no answer has no id here, so look for the tag.
				if (!id) {
					const all = await sandboxes.list({ limit: 1000 });
					id = all.sandboxes.find((s) => s.metadata?.run === run)?.id;
				}
				if (id) {
					await sandboxes.delete({ id });
					await expect(sandboxes.get({ id })).rejects.toMatchObject({
						status: 404,
					});
				}
			}
		} finally {
			testDb.cleanup();
		}
	});
});
