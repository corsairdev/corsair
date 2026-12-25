import { createHmac } from 'node:crypto';
import { onfleet } from './index';

const plugin = onfleet({ key: 'fixture' });
const contract = plugin.webhookContract!;
const secret = 'a1'.repeat(32);
const sign = (body: string, by = secret) =>
	createHmac('sha512', Buffer.from(by, 'hex')).update(body).digest('hex');
const delivery = (value: object, by = secret) => {
	const rawBody = JSON.stringify(value);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json',
			'x-onfleet-signature': sign(rawBody, by),
		},
	};
};
// The deliveries of Onfleet's own examples, with the long records shortened.
const base = {
	actionContext: null,
	adminId: null,
	taskId: null,
	workerId: null,
};
const started = {
	...base,
	data: {
		task: {
			id: 'txiK2xHBIaUwAKB~BJrjscKu',
			shortId: 'c77ff497',
			worker: 'COwfwH~Zogm1LXIZYbPlLAyw',
			recipients: [{ name: 'Test', phone: '+17145555768' }],
		},
	},
	taskId: 'txiK2xHBIaUwAKB~BJrjscKu',
	workerId: 'COwfwH~Zogm1LXIZYbPlLAyw',
	time: 1613004361594,
	triggerId: 0,
	triggerName: 'taskStarted',
};
const handle = async (value: object, path: string) => {
	const [group, name] = path.split('.') as [string, string];
	const request = delivery(value);
	// The tree is read by name here.
	const hook = Reflect.get(Reflect.get(plugin.webhooks!, group), name);
	return hook.handler({ key: secret }, { ...request, payload: value });
};

it.each([
	[started, 'task.started', { shortId: 'c77ff497', time: 1613004361594 }],
	[
		{ ...started, triggerId: 1, triggerName: 'taskEta', etaSeconds: 298.26 },
		'task.approaching',
		{ etaSeconds: 298.26 },
	],
	[
		{ ...started, triggerId: 2, triggerName: 'taskArrival', distance: 134.6 },
		'task.arrived',
		{ distance: 134.6 },
	],
	[
		// The guide lists the arrival time inside the task.
		{
			...started,
			triggerId: 31,
			triggerName: 'taskPredictedEta',
			data: {
				task: { ...started.data.task, predictedArrivalTime: 1793383200000 },
			},
		},
		'task.arrivalPredicted',
		{ predictedArrivalTime: 1793383200000 },
	],
	[
		{ ...started, triggerId: 12, triggerName: 'taskDelayed', delay: 522.6 },
		'task.delayed',
		{ delay: 522.6 },
	],
	// The guide calls this one predictedTaskDelay.
	[
		{ ...started, triggerId: 30, triggerName: 'taskPredictedDelay' },
		'task.delayPredicted',
		{ workerId: 'COwfwH~Zogm1LXIZYbPlLAyw' },
	],
	[
		{
			...base,
			triggerId: 5,
			triggerName: 'workerDuty',
			status: 1,
			workerId: 'a',
		},
		'worker.dutyChanged',
		{ onDuty: true, workerId: 'a' },
	],
	[
		{
			...base,
			from: '+14155550100',
			to: '66358',
			body: 'OK',
			triggerId: 14,
			triggerName: 'smsRecipientResponseMissed',
			data: {},
			time: 1777584172623,
		},
		'sms.received',
		{ time: 1777584172623 },
	],
	[
		{
			...base,
			recipient: { id: '7LecFRKJw7ExfyhBsi9h0NXW', phone: '+17145555768' },
			SMS: 'STOP',
			triggerId: 17,
			triggerName: 'SMSRecipientOptOut',
			data: {},
		},
		'sms.optedOut',
		{ recipientId: '7LecFRKJw7ExfyhBsi9h0NXW' },
	],
	[
		{
			...base,
			jobId: 'C1i7NK46Jtxod2WIkZDGf1~1',
			status: 'completedWithErrors',
			tasksCreated: 2,
			tasksErrored: 1,
			newTasks: [{ id: 'a' }, { id: 'b' }],
			triggerId: 19,
			triggerName: 'taskBatchCreateJobCompleted',
		},
		'taskBatch.completed',
		{ status: 'completedWithErrors', tasksErrored: 1, taskIds: ['a', 'b'] },
	],
	[
		{
			...base,
			routePlanId: 'byoPybic2xdiFgDySsH8hwKr',
			triggerId: 28,
			triggerName: 'routePlanAssigned',
			data: { routePlan: { shortId: '22e2d598', worker: 'a', tasks: ['b'] } },
		},
		'routePlan.assigned',
		{ shortId: '22e2d598', workerId: 'a', taskIds: ['b'] },
	],
])('accepts a signed delivery: %#', async (value, name, data) => {
	const request = delivery(value);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(name);
	expect(
		plugin.pluginWebhookMatcher!({
			headers: request.headers,
			body: value,
		} as never),
	).toBe(true);
	const reply = await handle(value, name);
	expect(reply).toMatchObject({ success: true, data });
	// No event hands on a phone number or the text of a message.
	expect(JSON.stringify(reply)).not.toMatch(/\+1\d{10}|"(?:OK|STOP|66358)"/);
	expect(await handle(value, 'task.deleted')).toMatchObject({
		success: false,
		statusCode: 400,
	});
});

it('hands over ids, not the recipient', async () => {
	const reply = await handle(started, 'task.started');
	expect(JSON.stringify(reply)).not.toContain('+17145555768');
});

it('refuses a changed body, another secret, and a missing or doubled signature', async () => {
	const good = delivery(started);
	const signature = good.headers['x-onfleet-signature'];
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'b2'.repeat(32)],
		[good, ''],
		[good, 'not hexadecimal'],
		[{ ...good, headers: {} }, secret],
		[
			{
				...good,
				headers: { ...good.headers, 'X-Onfleet-Signature': signature },
			},
			secret,
		],
		// The secret is a hexadecimal key, not plain text.
		[
			{
				...good,
				headers: {
					'x-onfleet-signature': createHmac('sha512', secret)
						.update(good.rawBody)
						.digest('hex'),
				},
			},
			secret,
		],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
});

it('ignores a trigger it does not know and a delivery without a signature', async () => {
	// It is signed all the same, so it must not look forged.
	const later = delivery({ ...started, triggerId: 32 });
	expect(await contract.verify(later, secret)).toBe(true);
	expect(contract.eventName(later)).toBeNull();
	expect(await contract.verify(later, 'b2'.repeat(32))).toBe(false);
	expect(
		await handle({ ...started, triggerId: 32 }, 'task.started'),
	).toMatchObject({ success: false, statusCode: 400 });
	expect(
		plugin.pluginWebhookMatcher!({ headers: {}, body: started } as never),
	).toBe(false);
});

it('answers the check request of Onfleet with its text', () => {
	const ask = (check: string | string[] | undefined, rawBody = '') =>
		contract.handshake!(
			{
				headers: {},
				rawBody,
				query: { check },
				url: 'https://hooks.example.org/a',
			},
			'',
		);
	expect(ask('example')).toMatchObject({
		status: 200,
		body: 'example',
		headers: { 'Content-Type': 'text/plain' },
	});
	for (const check of [undefined, '', ['a', 'b'], '<script>', 'a b'])
		expect(ask(check)).toBeNull();
	expect(ask('example', '{}')).toBeNull();
});

it('runs a before hook only on a signed delivery', async () => {
	const seen: object[] = [];
	const guarded = onfleet({
		webhookHooks: {
			task: {
				started: {
					before: (ctx, args) => {
						seen.push(args.payload);
						return { ctx, args, continue: true };
					},
				},
			},
		},
	});
	const before = guarded.webhookHooks!.task!.started!.before!;
	const args = { ...delivery(started), payload: started };
	await before({ key: secret } as never, args as never);
	expect(seen).toHaveLength(1);
	expect(seen[0]).not.toHaveProperty('data');
	await before({ key: 'b2'.repeat(32) } as never, args as never);
	expect(seen).toHaveLength(1);
});
