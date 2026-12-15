import { humanloop } from './index';

const key = process.env.HUMANLOOP_API_KEY;
const projectId = process.env.HUMANLOOP_PROJECT_ID;

describe('humanloop live', () => {
	const run = key && projectId ? it : it.skip;

	run('lists experiments', async () => {
		const secret = process.env.HUMANLOOP_API_KEY;
		const project = process.env.HUMANLOOP_PROJECT_ID;
		if (!secret || !project) return;
		const plugin = humanloop({ key: secret });
		if (!plugin.endpoints || !plugin.keyBuilder)
			throw new Error('plugin is incomplete');
		const built = await plugin.keyBuilder({} as never, 'endpoint');
		const result = await plugin.endpoints.experiments.list(
			{ project_id: project },
			{ key: built, options: { key: secret } } as never,
		);
		expect(Array.isArray(result.experiments)).toBe(true);
	});
});

if (!key || !projectId)
	console.warn('HUMANLOOP_API_KEY is unset; live call skipped');
