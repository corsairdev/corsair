import util from 'node:util';
import { ApiError } from 'corsair/http';
import { Agents, Projects, Tasks, Webhooks, Workspaces } from './endpoints';
import { taskadeTestContext } from './test-fixtures';

// Live round against the Taskade API. Excluded from `pnpm test`, run with:
//   TASKADE_API_KEY=... TASKADE_SPACE_ID=... pnpm --filter @corsair-dev/taskade test:live
// It creates one scratch project in TASKADE_SPACE_ID and archives it at the end.
// Optional, and each one spends something on the account:
//   TASKADE_AGENT_ID     prompts that agent once (AI credits)
//   TASKADE_WEBHOOK_URL  registers and deletes one webhook (Pro plan or higher)

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const API_KEY = process.env.TASKADE_API_KEY;
const SPACE_ID = process.env.TASKADE_SPACE_ID;
const AGENT_ID = process.env.TASKADE_AGENT_ID;
const WEBHOOK_URL = process.env.TASKADE_WEBHOOK_URL;
const describeLive = API_KEY && SPACE_ID ? describe : describe.skip;

if (!API_KEY || !SPACE_ID) {
	console.warn(
		'TASKADE_API_KEY or TASKADE_SPACE_ID is not set; skipping live @corsair-dev/taskade tests.',
	);
}

// Taskade allows 40 requests per 60 seconds for each IP. The round stays far
// below that.
const GAP_MS = 6_500;
let lastCallAt = 0;
async function pace() {
	const wait = lastCallAt + GAP_MS - Date.now();
	if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
	lastCallAt = Date.now();
}

describeLive('Taskade live API', () => {
	jest.setTimeout(120_000);
	const apiKey = API_KEY ?? '';
	const spaceId = SPACE_ID ?? '';
	const ctx = taskadeTestContext(apiKey);
	let projectId: string | undefined;
	let taskId: string | undefined;

	afterAll(async () => {
		if (!projectId) return;
		await pace();
		const archived = await Projects.archive(ctx, { projectId });
		expect(archived.item.id).toBe(projectId);
	});

	it('workspaces.list includes the test workspace', async () => {
		await pace();
		const result = await Workspaces.list(ctx, {});
		expect(result.items.some((space) => space.id === spaceId)).toBe(true);
	});

	it('projects.create makes a scratch project', async () => {
		await pace();
		const result = await Projects.create(ctx, {
			spaceId,
			content: '# Corsair test\n',
		});
		projectId = result.item.id;
		expect(projectId).toBeTruthy();
	});

	it('tasks.create adds a task', async () => {
		if (!projectId) throw new Error('No scratch project');
		await pace();
		const result = await Tasks.create(ctx, {
			projectId,
			tasks: [{ content: 'Check the Corsair plugin' }],
		});
		taskId = result.items[0]?.id;
		expect(taskId).toBeTruthy();
	});

	it('tasks.list returns the new task', async () => {
		if (!projectId || !taskId) throw new Error('No scratch task');
		await pace();
		const result = await Tasks.list(ctx, { projectId, limit: 10 });
		const task = result.items.find((item) => item.id === taskId);
		expect(task?.text).toContain('Check the Corsair plugin');
		expect(task?.completed).toBe(false);
	});

	it('tasks.update replaces the text', async () => {
		if (!projectId || !taskId) throw new Error('No scratch task');
		await pace();
		const result = await Tasks.update(ctx, {
			projectId,
			taskId,
			content: 'Checked the Corsair plugin',
		});
		expect(result.item.id).toBe(taskId);
	});

	it('tasks.complete checks the task off', async () => {
		if (!projectId || !taskId) throw new Error('No scratch task');
		await pace();
		const result = await Tasks.complete(ctx, { projectId, taskId });
		expect(result.item.id).toBe(taskId);
		expect(result.item.recurred).toBe(false);
	});

	it('tasks.list with completed: true returns the completed task', async () => {
		if (!projectId || !taskId) throw new Error('No scratch task');
		await pace();
		const result = await Tasks.list(ctx, { projectId, completed: true });
		const task = result.items.find((item) => item.id === taskId);
		expect(task?.text).toContain('Checked the Corsair plugin');
		expect(task?.completed).toBe(true);
	});

	it('projects.get reads the scratch project', async () => {
		if (!projectId) throw new Error('No scratch project');
		await pace();
		const result = await Projects.get(ctx, { projectId });
		expect(result.item.id).toBe(projectId);
	});

	it('agents.list lists the agents of the workspace', async () => {
		await pace();
		const result = await Agents.list(ctx, { spaceId });
		expect(Array.isArray(result.items)).toBe(true);
	});

	(AGENT_ID ? it : it.skip)('agents.prompt returns a reply', async () => {
		await pace();
		const result = await Agents.prompt(ctx, {
			spaceId,
			agentId: AGENT_ID ?? '',
			prompt: 'Reply with one short sentence.',
		});
		expect(result.summary.length).toBeGreaterThan(0);
	});

	(WEBHOOK_URL ? it : it.skip)(
		'webhooks.create, list and delete round trip',
		async () => {
			const targetUrl = WEBHOOK_URL ?? '';
			await pace();
			const created = await Webhooks.create(ctx, {
				targetUrl,
				events: ['project.created'],
				spaceIds: [spaceId],
			});
			expect(created.secret.length).toBeGreaterThan(0);
			try {
				await pace();
				const listed = await Webhooks.list(ctx, {});
				expect(listed.items.some((hook) => hook.id === targetUrl)).toBe(true);
			} finally {
				await pace();
				const deleted = await Webhooks.delete(ctx, { id: targetUrl });
				expect(deleted.deleted).toBe(true);
			}
		},
	);

	it('a bad token fails with 401 and the error does not contain it', async () => {
		const badToken = 'tskdp_not_a_real_token_0000';
		await pace();
		let caught: unknown;
		try {
			await Workspaces.list(taskadeTestContext(badToken), {});
		} catch (error) {
			caught = error;
		}
		expect(caught).toBeInstanceOf(ApiError);
		expect(caught instanceof ApiError && caught.status).toBe(401);
		expect(util.inspect(caught, { depth: 10 })).not.toContain(badToken);
	});
});
