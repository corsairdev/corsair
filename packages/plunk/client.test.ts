import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { send, server } from './client';
import { plunk } from './index';

const origin = 'https://next-api.useplunk.com';
const options = JSON.stringify({ key: 'sk_long' });
// Any reply body a test needs.
const json = (body: unknown, status = 200) => Response.json(body, { status });
const id = 'e94a8f70-d98b-4483-b678-43dd8c5d92a3';
const other = '71f67c4b-a136-44be-b49c-d520ff633d17';
const project = '11111111-1111-4111-8111-111111111111';
const refusal = (
	code: string,
	message: string,
	statusCode: number,
	errors?: object[],
) =>
	json(
		{ success: false, error: { code, message, statusCode, errors } },
		statusCode,
	);

let replies: Record<string, Response> = {};
let calls: { at: string; init: RequestInit }[] = [];
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	calls = [];
	replies = {};
	mock.mockReset().mockImplementation(async (url, init) => {
		const at = `${init?.method} ${String(url).replace(origin, '')}`;
		calls.push({ at, init: init ?? {} });
		const reply = replies[at];
		if (!reply) throw new Error(`offline ${at}`);
		return reply;
	});
});
afterAll(() => {
	mock.mockRestore();
});
const seen = () => calls.map(({ at }) => at);
const body = (at: string) =>
	JSON.parse(String(calls.find((call) => call.at === at)?.init.body));

test('uses the hosted service without an address, and an own server with one', async () => {
	replies = { [`GET /contacts/${id}`]: json({ id }) };
	await send(options, 'contacts.get', { id });
	expect(new Headers(calls[0]?.init.headers).get('Authorization')).toBe(
		'Bearer sk_long',
	);
	replies = {
		[`GET https://mail.example.org/api/contacts/${id}`]: json({ id }),
	};
	await send(
		JSON.stringify({ baseUrl: 'mail.example.org/api/', key: 'k' }),
		'contacts.get',
		{ id },
	);
	expect(seen()[1]).toBe(`GET https://mail.example.org/api/contacts/${id}`);
});

test.each([
	'http://mail.example.org',
	'https://a:b@example.org',
	'https://example.org\\@evil.example',
	'ftp://example.org',
])('refuses the address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

const LOOKUP = 'POST /contacts/lookup';
test('adds a contact that is not there yet', async () => {
	const args = {
		email: 'ana@example.org',
		subscribed: false,
		data: { plan: 'pro' },
	};
	replies = {
		[LOOKUP]: json({ found: [], notFound: ['ana@example.org'] }),
		'POST /contacts': json({ id }, 201),
	};
	await expect(send(options, 'contacts.create', args)).resolves.toEqual({ id });
	expect(body(LOOKUP)).toEqual({ emails: ['ana@example.org'] });
	expect(body('POST /contacts')).toEqual(args);
});

test('says so when another contact got in between', async () => {
	replies = {
		[LOOKUP]: json({ notFound: ['ana@example.org'] }),
		'POST /contacts': json({ id, _meta: { isNew: false, isUpdate: true } }),
	};
	await expect(
		send(options, 'contacts.create', {
			email: 'ana@example.org',
			subscribed: true,
		}),
	).rejects.toThrow('added at the same moment, and this changed it');
});

test.each([[{ found: ['ana@example.org'], notFound: [] }], [{}], [[]]])(
	'does not touch a contact when the lookup says %j',
	async (reply) => {
		replies = { [LOOKUP]: json(reply) };
		await expect(
			send(options, 'contacts.create', {
				email: 'ana@example.org',
				subscribed: true,
			}),
		).rejects.toThrow('Use contacts.update. Nothing was changed.');
		expect(seen()).toEqual([LOOKUP]);
	},
);

test('names contacts by id or by filter', async () => {
	replies = {
		'POST /contacts/bulk-delete': json({ jobId: 'j' }, 202),
		'POST /contacts/bulk-unsubscribe': json({ jobId: 'j' }, 202),
		'POST /contacts/bulk-subscribe': json({ jobId: 'j' }, 202),
	};
	await send(options, 'contacts.deleteMany', { contactIds: [id] });
	expect(body('POST /contacts/bulk-delete')).toEqual({
		mode: 'ids',
		contactIds: [id],
	});
	await send(options, 'contacts.unsubscribeMany', {
		filter: { search: 'old.example' },
		excludeIds: [other],
	});
	expect(body('POST /contacts/bulk-unsubscribe')).toEqual({
		mode: 'query',
		filter: { search: 'old.example' },
		excludeIds: [other],
	});
	await send(options, 'contacts.subscribeMany', { contactIds: [id, other] });
	expect(body('POST /contacts/bulk-subscribe')).toEqual({
		mode: 'ids',
		contactIds: [id, other],
	});
});

test('a job comes back without the uploaded file', async () => {
	replies = {
		'GET /contacts/import/j1': json({
			id: 'j1',
			state: 'completed',
			data: { csvData: 'ZW1haWw=' },
		}),
	};
	await expect(
		send(options, 'contacts.getImport', { jobId: 'j1' }),
	).resolves.toEqual({ id: 'j1', state: 'completed' });
});

const T = `/templates/${id}`;
test('changes a template nobody uses', async () => {
	replies = {
		[`GET ${T}/usage`]: json({ workflowSteps: 0, emailsSent: 0 }),
		[`PATCH ${T}`]: json({ id }),
	};
	await expect(
		send(options, 'templates.update', { id, subject: 'Hi' }),
	).resolves.toEqual({ id });
	expect(body(`PATCH ${T}`)).toEqual({ subject: 'Hi' });
});
test.each([
	[{ workflowSteps: 1, emailsSent: 0 }],
	[{ workflowSteps: 0, emailsSent: 9 }],
	[{}],
])('leaves a template alone when its usage is %j', async (usage) => {
	replies = { [`GET ${T}/usage`]: json(usage) };
	await expect(
		send(options, 'templates.update', { id, subject: 'Hi' }),
	).rejects.toThrow('Use templates.updateUsed');
	expect(seen()).toEqual([`GET ${T}/usage`]);
});

const C = `/campaigns/${id}`;
test('changes a draft', async () => {
	replies = {
		[`GET ${C}`]: json({ success: true, data: { status: 'DRAFT' } }),
		[`PUT ${C}`]: json({ success: true, data: { id } }),
	};
	await send(options, 'campaigns.update', { id, subject: 'Hi' });
	expect(body(`PUT ${C}`)).toEqual({ subject: 'Hi' });
});
test.each([[{ data: { status: 'SCHEDULED' } }], [{}]])(
	'leaves a campaign alone when it reads %j',
	async (reply) => {
		replies = { [`GET ${C}`]: json(reply) };
		await expect(
			send(options, 'campaigns.update', { id, subject: 'Hi' }),
		).rejects.toThrow('campaigns.cancel first. Nothing was changed.');
		expect(seen()).toEqual([`GET ${C}`]);
	},
);

test.each(['campaigns', 'templates', 'workflows'] as const)(
	'deletes many %s with the flag the server asks for',
	async (what) => {
		replies = { [`POST /${what}/bulk-update`]: json({ deleted: 1 }) };
		await send(options, `${what}.deleteMany`, { ids: [id] });
		expect(body(`POST /${what}/bulk-update`)).toEqual({
			ids: [id],
			delete: true,
		});
	},
);

const W = `/workflows/${id}`;
const RUNS = `GET ${W}/executions?status=RUNNING&pageSize=1`;
const WAITS = `GET ${W}/executions?status=WAITING&pageSize=1`;
const step = {
	type: 'WEBHOOK',
	name: 'Call',
	config: {
		url: 'https://hooks.example.org/T1/secret?k=1',
		headers: { 'X-Key': 'secret' },
		method: 'POST',
	},
	position: { x: 1, y: 2 },
};
const shown = {
	method: 'POST',
	url: 'https://hooks.example.org/[set]',
	headers: { 'X-Key': '[set]' },
};
const off = () => ({
	[`GET ${W}`]: json({ enabled: false }),
	[RUNS]: json({ total: 0 }),
	[WAITS]: json({ total: 0 }),
});

test('adds a step to a workflow that is off, and hides what its webhook knows', async () => {
	replies = {
		...off(),
		[`POST ${W}/steps`]: json({ id: other, ...step }, 201),
	};
	await expect(
		send(options, 'workflows.addStep', { id, ...step }),
	).resolves.toEqual({ id: other, ...step, config: shown });
	expect(body(`POST ${W}/steps`)).toEqual(step);
});
test.each([
	[`GET ${W}`, { enabled: true }, 'the workflow is on'],
	[`GET ${W}`, {}, 'the workflow is on'],
	[RUNS, { total: 2 }, 'contacts are still going through'],
	[WAITS, { total: 1 }, 'contacts are still going through'],
	[WAITS, {}, 'contacts are still going through'],
])('changes no step when %s says %j', async (at, reply, words) => {
	for (const [operation, more] of [
		['workflows.addStep', step],
		['workflows.updateStep', { stepId: other, name: 'x' }],
		['workflows.insertStep', { transitionId: other, ...step }],
		['workflows.connectSteps', { fromStepId: id, toStepId: other }],
	] as const) {
		replies = { ...off(), [at]: json(reply) };
		await expect(send(options, operation, { id, ...more })).rejects.toThrow(
			words,
		);
	}
	expect(seen().every((one) => one.startsWith('GET'))).toBe(true);
});
test.each([
	[{ url: shown.url }],
	[{ url: 'https://hooks.example.org/%5Bset%5D' }],
	[{ url: 'https://hooks.example.org/%5B%73et%5D' }],
	[{ url: 'https://a.example', headers: shown.headers }],
])('does not save the mask %j', async (config) => {
	replies = off();
	await expect(
		send(options, 'workflows.updateStep', { id, stepId: other, config }),
	).rejects.toThrow('give the real address and headers');
	expect(seen()).toHaveLength(3);
});
test('hides webhook secrets wherever a step shows, and nothing the customer stored', async () => {
	const plain = {
		type: 'WEBHOOK',
		config: { url: 'https://hooks.example.org' },
	};
	const odd = { type: 'WEBHOOK', config: { url: '{{hook}}' } };
	const context = {
		type: 'WEBHOOK',
		config: { url: 'https://example.org/own' },
	};
	replies = {
		[`GET ${W}`]: json({
			id,
			steps: [step, plain, odd, { type: 'DELAY', config: { amount: 1 } }],
		}),
		[`GET ${W}/executions/${other}`]: json({
			id: other,
			context,
			currentStep: step,
			stepExecutions: [
				{ step, output: { url: step.config.url, statusCode: 200 } },
				{ output: { url: 'x' } },
			],
		}),
	};
	await expect(send(options, 'workflows.get', { id })).resolves.toEqual({
		id,
		steps: [
			{ ...step, config: shown },
			plain,
			{ type: 'WEBHOOK', config: { url: '/[set]' } },
			{ type: 'DELAY', config: { amount: 1 } },
		],
	});
	await expect(
		send(options, 'workflows.getExecution', { id, executionId: other }),
	).resolves.toEqual({
		id: other,
		context,
		currentStep: { ...step, config: shown },
		stepExecutions: [
			{
				step: { ...step, config: shown },
				output: { url: shown.url, statusCode: 200 },
			},
			{ output: { url: 'x' } },
		],
	});
});

test.each([
	['workflows.list', {}, 'GET /workflows'],
	['workflows.duplicate', { id }, `POST ${W}/duplicate`],
	['workflows.listExecutions', { id }, `GET ${W}/executions`],
] as const)('%s hides webhook secrets too', async (operation, args, at) => {
	replies = {
		[at]: json({ data: [{ steps: [step], currentStep: step }], steps: [step] }),
	};
	const reply = await send(options, operation, args);
	expect(reply).toEqual({
		data: [
			{
				steps: [{ ...step, config: shown }],
				currentStep: { ...step, config: shown },
			},
		],
		steps: [{ ...step, config: shown }],
	});
});

test('sends an email with files and its own key', async () => {
	replies = { 'POST /v1/send': json({ success: true, data: { emails: [] } }) };
	await send(options, 'emails.send', {
		to: [{ email: 'ana@example.org' }],
		subject: 'Hi',
		body: '<img src="cid:logo">',
		idempotencyKey: 'one',
		attachments: [
			{
				file: {
					base64: 'SGVsbG8=',
					filename: 'a.txt',
					contentType: 'text/plain',
				},
			},
			{
				file: {
					base64: 'SGVsbG8=',
					filename: 'b.png',
					contentType: 'image/png',
				},
				contentId: 'logo',
			},
		],
	});
	expect(new Headers(calls[0]?.init.headers).get('Idempotency-Key')).toBe(
		'one',
	);
	expect(body('POST /v1/send')).toEqual({
		to: [{ email: 'ana@example.org' }],
		subject: 'Hi',
		body: '<img src="cid:logo">',
		attachments: [
			{ filename: 'a.txt', content: 'SGVsbG8=', contentType: 'text/plain' },
			{
				filename: 'b.png',
				content: 'SGVsbG8=',
				contentType: 'image/png',
				contentId: 'logo',
				disposition: 'inline',
			},
		],
	});
});
test('sends no more than 10 MB of files', async () => {
	const file = {
		base64: Buffer.alloc(6 * 1024 * 1024).toString('base64'),
		filename: 'a.bin',
		contentType: 'application/octet-stream',
	};
	await expect(
		send(options, 'emails.send', {
			to: [{ email: 'a@example.org' }],
			template: id,
			attachments: [{ file }, { file }],
		}),
	).rejects.toThrow('over 10 MB together');
	expect(seen()).toEqual([]);
});
const SEND = 'POST /v1/send';
const two = [{ email: 'ana@example.org' }, { email: 'ben@example.org' }];
test.each(['TRANSACTIONAL', 'HEADLESS'])(
	'sends a %s template to several people',
	async (type) => {
		replies = {
			[`GET ${T}`]: json({ id, type }),
			[SEND]: json({ success: true, data: { emails: [] } }),
		};
		await send(options, 'emails.send', { to: two, template: id });
		expect(body(SEND)).toEqual({ to: two, template: id });
	},
);
test.each([{ id, type: 'MARKETING' }, {}])(
	'sends the template %j to one person only',
	async (template) => {
		replies = { [`GET ${T}`]: json(template) };
		await expect(
			send(options, 'emails.send', { to: two, template: id }),
		).rejects.toThrow('campaigns.send. Nothing was changed.');
		expect(seen()).toEqual([`GET ${T}`]);
		calls = [];
		for (const to of ['ana@example.org', [{ email: 'ana@example.org' }]]) {
			replies = { [SEND]: json({ success: true, data: { emails: [] } }) };
			await send(options, 'emails.send', { to, template: id });
		}
		expect(seen()).toEqual([SEND, SEND]);
	},
);
test.each([
	[
		400,
		'BAD_REQUEST',
		'Cannot send marketing template to unsubscribed contact ben@example.org.',
	],
	[429, 'BILLING_LIMIT_EXCEEDED', 'Limit reached'],
])(
	'says that some may have got it when a send to several stops with %s',
	async (status, code, message) => {
		const said =
			'Some of these people may already have got it. Check activity.list';
		const text = { subject: 'Hi', body: 'Hi' };
		replies = { [SEND]: refusal(code, message, status) };
		const several = await send(options, 'emails.send', {
			to: two,
			...text,
		}).catch((e) => e);
		expect(several.message).toContain(said);
		expect(several).toBeInstanceOf(ApiError);
		expect(several.status).toBe(status);
		replies = { [SEND]: refusal(code, message, status) };
		const one = await send(options, 'emails.send', {
			to: [two[0]],
			...text,
		}).catch((e: Error) => e.message);
		expect(one).toContain(`(${status} ${code})`);
		expect(one).not.toContain(said);
		expect(one).not.toContain('ben@example.org');
	},
);

const RUN = `/workflows/${id}/executions/${other}`;
test.each(['RUNNING', 'WAITING'])('stops a run that is %s', async (status) => {
	replies = {
		[`GET ${RUN}`]: json({ id: other, status }),
		[`DELETE ${RUN}`]: json({ id: other, status: 'CANCELLED' }),
	};
	await expect(
		send(options, 'workflows.cancelExecution', { id, executionId: other }),
	).resolves.toEqual({ id: other, status: 'CANCELLED' });
});
test.each([{}, { id: other, status: 'WAITING' }])(
	'takes a run for stopped only when the reply says so, not %j',
	async (reply) => {
		replies = {
			[`GET ${RUN}`]: json({ id: other, status: 'WAITING' }),
			[`DELETE ${RUN}`]: json(reply),
		};
		await expect(
			send(options, 'workflows.cancelExecution', { id, executionId: other }),
		).rejects.toThrow('does not show that the run has stopped');
	},
);
test.each([{ status: 'COMPLETED' }, {}])(
	'leaves a run alone that reads %j',
	async (run) => {
		replies = { [`GET ${RUN}`]: json(run) };
		await expect(
			send(options, 'workflows.cancelExecution', { id, executionId: other }),
		).rejects.toThrow('has ended already. Nothing was changed.');
		expect(seen()).toEqual([`GET ${RUN}`]);
	},
);

test.each([true, false])(
	'says whether the steps after a deleted one stay: %s',
	async (splice) => {
		const at = `DELETE ${W}/steps/${other}?splice=${splice}`;
		replies = { [at]: new Response(null, { status: 204 }) };
		const { api } = createCorsair({
			plugins: [plunk({ key: 'sk_long', permissions: { mode: 'open' } })],
		}).plunk;
		await api.workflows.deleteStep({ id, stepId: other, splice });
		expect(seen()).toEqual([at]);
	},
);

test('moves an email', async () => {
	replies = { [`PATCH /emails/${id}`]: json({ id }) };
	await send(options, 'emails.reschedule', { id, at: '2099-12-29T09:00:00Z' });
	expect(body(`PATCH /emails/${id}`)).toEqual({
		delivery: { at: '2099-12-29T09:00:00Z' },
	});
});

const FIRST = 'GET /contacts?limit=1';
const DOMAINS = 'GET /domains/project/current';
const health = `GET /projects/${project}/security`;
test.each([
	['project.getSetup', 'setup-state'],
	['project.getDeliverability', 'security/deliverability'],
] as const)('%s asks for the project of the key', async (operation, path) => {
	const at = `GET /projects/${project}/${path}`;
	replies = {
		[FIRST]: json({ data: [{ projectId: project }] }),
		[at]: json({ success: true, data: { sent: 1 } }),
	};
	await expect(send(options, operation, {})).resolves.toEqual({
		success: true,
		data: { sent: 1 },
	});
	expect(seen()).toEqual([FIRST, at]);
});
test('finds the project by a contact, or else by a domain', async () => {
	replies = {
		[FIRST]: json({ data: [{ projectId: project }] }),
		[health]: json({ success: true, data: {} }),
	};
	await send(options, 'project.getHealth', {});
	expect(seen()).toEqual([FIRST, health]);
	calls = [];
	replies = {
		[FIRST]: json({ data: [] }),
		[DOMAINS]: json([{ projectId: project }]),
		[health]: json({ success: true, data: {} }),
	};
	await send(options, 'project.getHealth', {});
	expect(seen()).toEqual([FIRST, DOMAINS, health]);
});
test.each([[[]], [[{ projectId: '../users' }]], [{}]])(
	'asks for no project when the domains read %j',
	async (domains) => {
		replies = { [FIRST]: json({ data: [] }), [DOMAINS]: json(domains) };
		await expect(
			send(options, 'project.unsubscribeBouncing', {}),
		).rejects.toThrow('add a domain or a contact first');
		expect(seen()).toEqual([FIRST, DOMAINS]);
	},
);
test('adds a domain to the project of the key', async () => {
	replies = { 'POST /domains': json({ id }, 201) };
	await send(options, 'domains.add', { domain: 'mail.example.org' });
	expect(body('POST /domains')).toEqual({
		domain: 'mail.example.org',
		projectId: '00000000-0000-0000-0000-000000000000',
	});
});

test.each([
	[
		refusal('INVALID_API_KEY', 'Invalid secret API key.', 401),
		'(401 INVALID_API_KEY): the API key was not accepted.',
	],
	[
		refusal(
			'API_KEY_PERMISSION_DENIED',
			'This API key needs contacts: read.',
			403,
		),
		'the API key needs the permission contacts: read, which is set under Settings > API Keys',
	],
	[
		refusal(
			'API_KEY_PERMISSION_DENIED',
			'This API key needs contacts: read or emails: write.',
			403,
		),
		'the permission contacts: read or emails: write,',
	],
	[
		refusal(
			'API_KEY_PERMISSION_DENIED',
			'This API key needs private: read.',
			403,
		),
		'does not have the permission for this',
	],
	[
		refusal(
			'API_KEY_PERMISSION_DENIED',
			'This API key needs contacts: read or private text.',
			403,
		),
		'does not have the permission for this',
	],
	[
		refusal(
			'FORBIDDEN',
			'Domain "x.org" is not registered in this project.',
			403,
		),
		'the sender has to be on a verified domain',
	],
	[
		refusal('BAD_REQUEST', 'Campaign has no recipients', 400),
		'nobody would get this campaign',
	],
	[
		refusal(
			'CONFLICT',
			'Cannot delete workflow: it has 2 active execution(s).',
			409,
		),
		'the workflow has runs in progress',
	],
	[
		refusal('VALIDATION_ERROR', 'Request validation failed', 422, [
			{ field: 'email', message: 'private text' },
		]),
		'a value was not accepted. Check email.',
	],
	[new Response('oops', { status: 502 }), 'the server had a fault'],
])('explains a refusal: %#', async (reply, words) => {
	replies = { [`GET /contacts/${id}`]: reply };
	const error = await send(options, 'contacts.get', { id }).catch(
		(e: Error) => e.message,
	);
	expect(error).toContain(words);
	expect(error).not.toMatch(/sk_long|private text|x\.org/);
});

test.each([
	['campaigns.send', `POST ${C}/send`],
	['campaigns.cancel', `POST ${C}/cancel`],
	['campaigns.sendTest', `POST ${C}/test`],
] as const)('%s is done only when the reply says so', async (operation, at) => {
	const { api } = createCorsair({
		plugins: [plunk({ key: 'sk_long', permissions: { mode: 'open' } })],
	}).plunk;
	const call = () =>
		operation === 'campaigns.sendTest'
			? api.campaigns.sendTest({ id, email: 'sam@example.org' })
			: operation === 'campaigns.send'
				? api.campaigns.send({ id })
				: api.campaigns.cancel({ id });
	for (const reply of [
		{},
		{ status: 'rejected' },
		{ success: false },
		{ success: false, data: { id } },
	]) {
		replies = { [at]: json(reply) };
		await expect(call()).rejects.toThrow();
	}
	replies = { [at]: json({ success: true, data: { id } }) };
	await expect(call()).resolves.toMatchObject({ success: true });
});

test('refuses unclear input before any call', async () => {
	const { api } = createCorsair({
		plugins: [plunk({ key: 'sk_long', permissions: { mode: 'open' } })],
	}).plunk;
	const from = 'team@example.org';
	const to = [{ email: 'ana@example.org' }];
	const wrong = [
		() => api.contacts.deleteMany({ filter: {} }),
		() => api.contacts.deleteMany({}),
		() =>
			api.contacts.deleteMany({ contactIds: [id], filter: { search: 'a' } }),
		() => api.contacts.update({ id }),
		() => api.emails.send({ to, subject: 'only a subject' }),
		() => api.emails.send({ to: [], template: id }),
		() => api.segments.create({ name: 'a', type: 'DYNAMIC' }),
		() =>
			api.campaigns.create({
				name: 'a',
				subject: 'a',
				body: 'a',
				from,
				type: 'MARKETING',
				audienceType: 'SEGMENT',
			}),
		() =>
			api.campaigns.create({
				name: 'a',
				subject: 'a',
				body: 'a',
				from,
				type: 'MARKETING',
				audienceType: 'FILTERED',
			}),
		() => api.campaigns.send({ id, scheduledFor: 'tomorrow' }),
		() => api.templates.update({ id, subject: '' }),
		() => api.contacts.get({ id: '../users' }),
		// @ts-expect-error splice has to be given
		() => api.workflows.deleteStep({ id, stepId: other }),
		// @ts-expect-error consent is given per person
		() => api.contacts.subscribeMany({ filter: { status: 'unsubscribed' } }),
		() => api.contacts.deleteMany({ filter: { search: '@' } }),
		() => api.contacts.deleteMany({ filter: { search: '.co' } }),
		() => api.contacts.unsubscribeMany({ filter: { search: 'exam%' } }),
		() => api.contacts.unsubscribeMany({ filter: { search: 'exam_le' } }),
		() =>
			api.emails.send({
				to,
				template: id,
				delivery: { at: '2020-01-01T00:00:00Z' },
			}),
		() => api.emails.send({ to, template: id, delivery: { at: 'tomorrow' } }),
		// @ts-expect-error a throttle without a window means once, ever
		() => api.emails.send({ to, template: id, delivery: { throttle: {} } }),
		// @ts-expect-error the same for who enters a workflow
		() => api.workflows.configure({ id, throttle: { key: 'event.orgId' } }),
	];
	for (const call of wrong) await expect(call()).rejects.toThrow();
	expect(seen()).toEqual([]);
});

const open = () =>
	createCorsair({
		plugins: [plunk({ key: 'sk_long', permissions: { mode: 'open' } })],
	}).plunk.api;
const moment = '2026-12-25T06:25:17.534Z';
const made = {
	id: other,
	type: 'DELAY',
	name: 'Wait',
	position: { x: 0, y: 0 },
	config: { amount: 1, unit: 'days' },
	workflowId: id,
	templateId: null,
	createdAt: moment,
	updatedAt: moment,
};
const joined = {
	id: project,
	fromStepId: id,
	toStepId: other,
	condition: { branch: 'yes' },
	priority: 0,
	createdAt: moment,
	updatedAt: moment,
};

test('changes the steps of a workflow that is off', async () => {
	const { workflows } = open();
	const delay = {
		type: 'DELAY',
		name: 'Wait',
		config: { amount: 1, unit: 'days' },
	} as const;
	const join = {
		fromStepId: id,
		toStepId: other,
		condition: { branch: 'yes' },
	};
	for (const [at, run, sent, reply] of [
		[
			`POST ${W}/transitions/${project}/insert-step`,
			() => workflows.insertStep({ id, transitionId: project, ...delay }),
			delay,
			made,
		],
		[
			`PATCH ${W}/steps/${other}`,
			() => workflows.updateStep({ id, stepId: other, name: 'Wait' }),
			{ name: 'Wait' },
			made,
		],
		[
			`POST ${W}/transitions`,
			() => workflows.connectSteps({ id, ...join }),
			join,
			joined,
		],
	] as const) {
		calls = [];
		replies = { ...off(), [at]: json(reply) };
		await expect(run()).resolves.toEqual(reply);
		expect(seen()).toHaveLength(4);
		expect(seen().at(-1)).toBe(at);
		expect(body(at)).toEqual(sent);
	}
});

test('unsubscribes those whose emails bounce, in the project of the key', async () => {
	const at = `POST /projects/${project}/security/deliverability/unsubscribe-repeat-bounces`;
	const done = { success: true, data: { updated: 2 } };
	replies = {
		[FIRST]: json({ data: [{ projectId: project }] }),
		[at]: json(done),
	};
	await expect(open().project.unsubscribeBouncing({})).resolves.toEqual(done);
	expect(seen()).toEqual([FIRST, at]);
	expect(new Headers(calls[1]?.init.headers).get('Authorization')).toBe(
		'Bearer sk_long',
	);
});

test('a stored key without an address goes to the hosted service, except that of the default account', async () => {
	const plugin = plunk({ baseUrl: 'https://mail.example.org', key: 'sk_own' });
	const build = async (tenantId: string, hasExplicitAccount: boolean) =>
		// Only what the key builder reads.
		plugin.keyBuilder?.(
			{
				tenantId,
				hasExplicitAccount,
				authType: 'api_key',
				keys: {
					get_api_key: async () => 'sk_stored',
					get_base_url: async () => null,
				},
			} as never,
			'endpoint',
		);
	for (const [tenant, named] of [
		['acme', false],
		['default', true],
	] as const)
		expect(JSON.parse(String(await build(tenant, named)))).toEqual({
			baseUrl: undefined,
			key: 'sk_stored',
		});
	await expect(build('default', false)).rejects.toThrow('base_url');
});
