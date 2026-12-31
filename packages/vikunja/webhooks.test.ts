import { createHmac } from 'node:crypto';
import { vikunja } from './index';

const plugin = vikunja();
const contract = plugin.webhookContract!;
const secret = 'a-long-random-secret';
const sign = (body: string, by = secret) =>
	createHmac('sha256', by).update(body).digest('hex');
const delivery = (value: object, by = secret) => {
	const rawBody = JSON.stringify(value);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json',
			'user-agent': 'Vikunja/v2.9.1',
			'x-vikunja-signature': sign(rawBody, by),
		} as Record<string, string>,
	};
};
// What Vikunja 2.9.1 sent for a comment, shortened.
const doer = { id: 1, name: '', username: 'admin' };
const task = {
	id: 9,
	title: 'Send the invoice today',
	project_id: 14,
	identifier: 'LSHCF-1',
	done: false,
	due_date: '0001-01-01T00:00:00Z',
	priority: 3,
	assignees: [{ id: 2, username: 'sam' }],
};
const project = { id: 14, title: 'Launch', parent_project_id: 0 };
const sample = {
	event_name: 'task.comment.created',
	time: '2026-12-25T06:22:23.238467569Z',
	data: {
		comment: { id: 2, comment: '<p>Sent today</p>', author: doer },
		doer,
		project,
		task,
	},
};
const handle = (value: object, by = secret) =>
	plugin.webhooks!.comment.created.handler(
		{ key: secret } as never,
		{ ...delivery(value, by), payload: value } as never,
	);

it('accepts a signed delivery and hands over ids', async () => {
	const request = delivery(sample);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('comment.created');
	const reply = await handle(sample);
	expect(reply).toEqual({
		success: true,
		data: {
			event: 'task.comment.created',
			time: sample.time,
			taskId: 9,
			projectId: 14,
			identifier: 'LSHCF-1',
			done: false,
			dueDate: '0001-01-01T00:00:00Z',
			priority: 3,
			doerId: 1,
			commentId: 2,
		},
	});
	const { payload } = plugin.webhookSchemas!['comment.created']!;
	expect(payload!.safeParse(Object(reply).data).success).toBe(true);
});

it.each([
	[
		'task.purged',
		{ task, project, doer: null },
		'task.purged',
		{ taskId: 9, doerId: undefined },
	],
	[
		'task.assignee.created',
		{ task, doer, assignee: { id: 2 } },
		'assignee.created',
		{ userId: 2, projectId: 14 },
	],
	[
		'task.relation.created',
		{ task, relation: { other_task_id: 10, relation_kind: 'subtask' } },
		'relation.created',
		{ otherTaskId: 10, relationKind: 'subtask' },
	],
	[
		'task.reminder.fired',
		{ task, project, user: { id: 1 }, reminder: {} },
		'task.reminderFired',
		{ userId: 1 },
	],
	[
		'project.shared.team',
		{ project, doer, team: { id: 4 } },
		'project.sharedTeam',
		{ teamId: 4, projectId: 14, taskId: undefined },
	],
	['project.deleted', { project, doer }, 'project.deleted', { projectId: 14 }],
])('reads %s', async (event_name, data, name, expected) => {
	const value = { event_name, time: sample.time, data };
	expect(contract.eventName(delivery(value))).toBe(name);
	const [group, action] = name.split('.');
	const hook = Object(plugin.webhooks)[group!][action!];
	await expect(
		hook.handler({ key: secret }, { ...delivery(value), payload: value }),
	).resolves.toMatchObject({
		success: true,
		data: { event: event_name, ...expected },
	});
});

it('keeps an event with an odd field', async () => {
	await expect(
		handle({
			...sample,
			time: 5,
			data: { task: { ...task, priority: 'x' }, comment: 'x' },
		}),
	).resolves.toMatchObject({ success: true, data: { taskId: 9 } });
});

it('refuses a changed body, another secret, and a missing or doubled signature', async () => {
	const good = delivery(sample);
	const signature = good.headers['x-vikunja-signature']!;
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[{ ...good, headers: {} }, secret],
		[
			{
				...good,
				headers: { ...good.headers, 'X-Vikunja-Signature': signature },
			},
			secret,
		],
		[
			{ ...good, headers: { 'x-vikunja-signature': signature.slice(2) } },
			secret,
		],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	await expect(handle(sample, 'another')).resolves.toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('leaves alone what is not one of its events', async () => {
	for (const other of [
		{ event_name: 'tasks.overdue', time: sample.time, data: { tasks: [task] } },
		{ event_name: 'task.created', data: { project } },
		{ hello: 'world' },
	]) {
		expect(await contract.verify(delivery(other), secret)).toBe(true);
		expect(contract.eventName(delivery(other))).toBeNull();
	}
	const matches = (headers: object, body: object) =>
		plugin.pluginWebhookMatcher!({ headers, body } as never);
	const { headers } = delivery(sample);
	expect(matches(headers, sample)).toBe(true);
	expect(matches({}, sample)).toBe(false);
	expect(matches(headers, { hello: 'world' })).toBe(false);
});

it('runs a before hook only on a signed delivery, with the ids', async () => {
	const seen: object[] = [];
	const guarded = vikunja({
		webhookHooks: {
			comment: {
				created: {
					before: (ctx, args) => {
						seen.push(args.payload);
						return { ctx, args, continue: true };
					},
				},
			},
		},
	});
	const before = guarded.webhookHooks!.comment!.created!.before!;
	const ctx = { key: secret } as never;
	await before(ctx, {
		...delivery(sample, 'another'),
		payload: sample,
	} as never);
	expect(seen).toEqual([]);
	await before(ctx, { ...delivery(sample), payload: sample } as never);
	expect(seen).toMatchObject([{ taskId: 9, commentId: 2 }]);
	expect(JSON.stringify(seen)).not.toContain('Sent today');
});
