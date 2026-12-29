import { createCorsair, processWebhook } from 'corsair';
import { skilljar } from './index';

const plugin = skilljar();
const contract = plugin.webhookContract!;
const secret = 'a-made-up-secret';
const HEADER = 'x-skilljar-secret';
const delivery = (value: object, by = secret) => ({
	rawBody: JSON.stringify(value),
	query: {},
	url: 'https://hooks.example.org/a',
	headers: {
		'content-type': 'application/json',
		'user-agent': 'skilljar',
		[HEADER]: by,
	} as Record<string, string>,
});

// The completions are those of Skilljar's help page. It shows no body for the other events.
const common = {
	timestamp: '2021-04-30T16:50:25.159717+00:00',
	course: {
		url: 'https://learn.example.com/a',
		published_course_id: 'p1',
		id: 'c1',
		title: 'private',
	},
	user: {
		first_name: 'private',
		last_name: 'private',
		email: 'private@example.org',
		id: 'u1',
	},
	domain: { name: 'learn.example.com', id: 'd1' },
	course_progress: {
		completed_lesson_count: '8',
		total_lesson_count: '8',
		enrolled_at: '2021-04-29T16:50:25+00:00',
		completed_at: '2021-04-30T16:50:25+00:00',
		latest_activity: '2021-04-30T16:50:25+00:00',
		success_status: 'PASSED',
		score: '7',
		max_score: '9',
		credits_earned: '5',
		credit_unit_plural: 'hours',
	},
	certificate: {
		code: 'private',
		validate_url: 'https://verify.example.org/c/private',
		issued_at: '2021-04-30T16:50:25+00:00',
		expires_at: null,
	},
	signup_fields: { Company: 'private' },
};
const course = {
	time: common.timestamp,
	userId: 'u1',
	domainId: 'd1',
	domainName: 'learn.example.com',
	courseId: 'c1',
	publishedCourseId: 'p1',
	enrolledAt: '2021-04-29T16:50:25+00:00',
	completedAt: '2021-04-30T16:50:25+00:00',
	successStatus: 'PASSED',
};
const lesson = {
	...common,
	course_progress: { ...common.course_progress, completed_at: null },
	lesson: { id: 'l1', title: 'private', type: 'HTML' },
	lesson_progress: { id: 'r1', completed_at: '2021-04-30T16:45:00+00:00' },
};
const bare = { timestamp: common.timestamp, user: common.user };
const who = { time: common.timestamp, userId: 'u1' };
const samples: [string, string, object, object][] = [
	['COURSE_COMPLETION', 'course.completed', common, course],
	[
		'LESSON_COMPLETION',
		'lesson.completed',
		lesson,
		{
			...course,
			completedAt: '2021-04-30T16:45:00+00:00',
			lessonId: 'l1',
			lessonType: 'HTML',
			lessonProgressId: 'r1',
		},
	],
	['COURSE_ENROLLMENT', 'course.enrolled', bare, who],
	['DOMAIN_ENROLLMENT', 'domain.enrolled', bare, who],
	[
		'QUIZ_COMPLETION',
		'quiz.completed',
		{ ...bare, quiz: { id: 'q1', name: 'private' } },
		{ ...who, otherIds: { quiz: 'q1' } },
	],
	[
		'PATH_ENROLLMENT',
		'path.enrolled',
		{ ...bare, published_path: { id: 'h1', title: 'private' } },
		{ ...who, otherIds: { published_path: 'h1' } },
	],
	['PATH_COMPLETION', 'path.completed', bare, who],
	[
		'PURCHASE_FULFILLMENT',
		'purchase.fulfilled',
		{ ...bare, purchase: { id: 'u3' }, card: { id: 'private@example.org' } },
		{ ...who, otherIds: { purchase: 'u3' } },
	],
	['VILT_EVENT_REGISTRATION', 'training.registered', bare, who],
	[
		'DASHBOARD_TASK_CREATED',
		'task.created',
		{ timestamp: common.timestamp },
		{ time: common.timestamp },
	],
];
const wrap = (event_type: string, value: object = common) => ({
	event_type,
	...value,
});
type Handler = {
	handler(ctx: object, request: object): Promise<{ data: object }>;
};
const handle = (path: string, value: object) => {
	const [group = '', name = ''] = path.split('.');
	const tree = plugin.webhooks as object as Record<
		string,
		Record<string, Handler>
	>;
	return tree[group]![name]!.handler(
		{ key: secret },
		{ ...delivery(value), payload: value },
	);
};
const receive = (value: object, by = secret, hooks = {}) => {
	const corsair = createCorsair({
		plugins: [skilljar({ webhookSecret: secret, webhookHooks: hooks })],
	});
	const { headers, rawBody } = delivery(value, by);
	return processWebhook(corsair, headers, rawBody);
};

it.each(samples)('reads %s as %s', async (event, path, body, expected) => {
	const value = wrap(event, body);
	const request = delivery(value);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(path);
	expect(await receive(value)).toMatchObject({
		plugin: 'skilljar',
		action: path,
		response: { success: true },
	});
	const { data } = await handle(path, value);
	// Nothing beyond ids, times and states.
	expect(JSON.parse(JSON.stringify(data))).toEqual({ event, ...expected });
	expect(plugin.webhookSchemas![path]!.payload!.safeParse(data).success).toBe(
		true,
	);
});

it('has a sample for every event', () => {
	expect(samples.map(([, path]) => path).sort()).toEqual(
		Object.keys(plugin.webhookSchemas!).sort(),
	);
});

it('keeps an event with odd or missing fields', async () => {
	for (const odd of [
		{ user: null, course: null, course_progress: null, domain: null },
		{ user: 'x', course: 'x', course_progress: 7, lesson: [], timestamp: 7 },
		{ user: { id: 7 }, course: { id: {} } },
	])
		await expect(
			handle('course.completed', { ...wrap('COURSE_COMPLETION'), ...odd }),
		).resolves.toMatchObject({
			success: true,
			data: {
				event: 'COURSE_COMPLETION',
				userId: undefined,
				courseId: undefined,
			},
		});
});

it('refuses another secret, and a missing or doubled header', async () => {
	const good = delivery(wrap('COURSE_COMPLETION'));
	for (const [request, by] of [
		[good, 'another'],
		[good, ''],
		[{ ...good, headers: {} }, secret],
		[{ ...good, headers: { [HEADER]: '' } }, ''],
		[
			{ ...good, headers: { ...good.headers, 'X-Skilljar-Secret': secret } },
			secret,
		],
		[{ ...good, headers: { [HEADER]: `${secret} ` } }, secret],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	const result = await receive(wrap('COURSE_COMPLETION'), 'another');
	expect(result.response).toMatchObject({ success: false, statusCode: 401 });
});

it('leaves alone what is not one of its events', () => {
	const matches = (headers: object, body: object) =>
		plugin.pluginWebhookMatcher!({ headers, body } as never);
	const value = wrap('COURSE_COMPLETION');
	const { headers } = delivery(value);
	expect(matches(headers, value)).toBe(true);
	expect(matches({}, value)).toBe(false);
	for (const wrong of [wrap('PING'), { hello: 'world' }]) {
		expect(matches(headers, wrong)).toBe(false);
		expect(contract.eventName(delivery(wrong))).toBeNull();
	}
});

describe('hooks of your own', () => {
	it('get ids and states, and hand on what they change', async () => {
		const seen = jest.fn();
		const after = jest.fn();
		await receive(wrap('COURSE_COMPLETION'), secret, {
			course: {
				completed: {
					before: (ctx: object, args: { payload: object }) => {
						seen(args.payload);
						return {
							ctx,
							args: {
								...args,
								payload: { ...args.payload, successStatus: 'mine' },
							},
							continue: true,
						};
					},
					after: (_: object, response: { data: object }) =>
						after(response.data),
				},
			},
		});
		expect(seen).toHaveBeenCalledTimes(1);
		expect(JSON.stringify(seen.mock.calls)).not.toContain('private');
		expect(after).toHaveBeenCalledWith(
			expect.objectContaining({ userId: 'u1', successStatus: 'mine' }),
		);
	});

	it('never see a delivery with a wrong secret', async () => {
		const before = jest.fn();
		await receive(wrap('COURSE_COMPLETION'), 'another', {
			course: { completed: { before } },
		});
		expect(before).not.toHaveBeenCalled();
	});
});

describe('setting up a webhook', () => {
	const ctx = { key: JSON.stringify({ key: 'fixture' }) };
	const target = 'https://hooks.example.org/ours';
	const form = {
		target_url: target,
		active: true,
		event_type: null,
		additional_headers: { [HEADER]: 'hub' } as Record<string, string>,
	};
	const hook = (hookId: string, more = {}) => ({
		id: hookId,
		...form,
		...more,
	});
	const mine = {
		target_url: 'https://example.org/mine',
		event_type: 'COURSE_COMPLETION',
		additional_headers: {},
	};
	let there: { id: string }[];
	let calls: string[];
	let answers: Record<string, () => Response>;
	beforeEach(() => {
		calls = [];
		answers = {};
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			expect(init?.headers).toMatchObject({
				Authorization: 'Basic Zml4dHVyZTo=',
			});
			const { pathname, searchParams } = new URL(String(url));
			const hookId = pathname.replace('/v1/webhooks', '').slice(1);
			const call = `${init?.method} ${hookId}`.trim();
			if (init?.method !== 'GET') calls.push(call);
			if (answers[call]) return answers[call]();
			const body = init?.body && JSON.parse(String(init.body));
			const has = ({ id }: { id: string }) => id === hookId;
			if (init?.method === 'POST') {
				there = [...there, { id: 'new', ...body }];
				return Response.json({ id: 'new', ...body }, { status: 201 });
			}
			if (init?.method === 'PATCH') {
				there = there.map((one) => (has(one) ? { ...one, ...body } : one));
				return Response.json(there.find(has));
			}
			if (init?.method === 'DELETE') {
				const found = there.some(has);
				there = there.filter((one) => !has(one));
				return new Response(null, { status: found ? 204 : 404 });
			}
			const size = Number(searchParams.get('page_size'));
			const end = Number(searchParams.get('page')) * size;
			return Response.json({
				count: there.length,
				next:
					end < there.length
						? 'https://api.skilljar.com/v1/webhooks?page=2'
						: null,
				results: there.slice(end - size, end),
			});
		});
	});
	afterEach(() => jest.restoreAllMocks());
	const subscribe = (current?: { vendorId: string }) =>
		contract.subscribe!(ctx, { target, secret: 'hub', resource: '', current });
	const saved = (hookId: string) => ({ vendorId: `${hookId} ${target}` });

	it('makes one that a delivery then fits', async () => {
		there = [hook('a', mine)];
		await expect(subscribe()).resolves.toEqual(saved('new'));
		expect(there).toEqual([hook('a', mine), hook('new')]);
		expect(
			await contract.verify(
				delivery({}, form.additional_headers[HEADER]),
				'hub',
			),
		).toBe(true);
	});

	it('takes the one that is there as it is', async () => {
		there = [
			hook('b', {
				additional_headers: { 'X-Skilljar-Secret': 'hub', other: 'x' },
			}),
		];
		await expect(subscribe()).resolves.toEqual(saved('b'));
		expect(calls).toEqual([]);
	});

	it.each([
		['switched off after a refused delivery', { active: false }],
		['with another secret', { additional_headers: { [HEADER]: 'old' } }],
		['without a secret', { additional_headers: null }],
		['whose headers are not shown', { additional_headers: '***' }],
		['with one event only', { event_type: 'COURSE_COMPLETION' }],
	])('repairs one %s', async (_, wrong) => {
		there = [hook('b', wrong)];
		await expect(subscribe({ vendorId: `b ${target}` })).resolves.toEqual(
			saved('b'),
		);
		expect(calls).toEqual(['PATCH b']);
		expect(there).toEqual([hook('b')]);
	});

	it('looks at every page', async () => {
		there = [
			...Array.from({ length: 100 }, (_, n) => ({
				id: `x${n}`,
				target_url: null,
			})),
			hook('b'),
		];
		await expect(subscribe()).resolves.toEqual(saved('b'));
		expect(calls).toEqual([]);
	});

	it('keeps the saved one and removes a second one', async () => {
		there = [hook('b'), hook('c')];
		await expect(subscribe({ vendorId: `c ${target}` })).resolves.toEqual(
			saved('c'),
		);
		expect(there).toEqual([hook('c')]);
	});

	it('works when the second one cannot be removed', async () => {
		there = [hook('b'), hook('c')];
		answers['DELETE c'] = () => new Response(null, { status: 500 });
		await expect(subscribe()).resolves.toEqual(saved('b'));
	});

	it('keeps the second one when the first cannot be switched on', async () => {
		there = [hook('b', { active: false }), hook('c')];
		answers['PATCH b'] = () => Response.json(hook('b', { active: false }));
		await expect(subscribe()).rejects.toThrow('could not be switched on');
		expect(calls).toEqual(['PATCH b']);
	});

	it('does not count a new one that is switched off', async () => {
		there = [];
		answers.POST = () =>
			Response.json(hook('new', { active: false }), { status: 201 });
		await expect(subscribe()).rejects.toThrow('could not be switched on');
	});

	it('says that a read-only key is not enough', async () => {
		there = [];
		answers.POST = () => Response.json({ detail: 'private' }, { status: 403 });
		await expect(subscribe()).rejects.toMatchObject({
			name: 'WebhookSubscribeError',
			code: 'missing_scope',
			message: expect.stringContaining('read-only'),
		});
		answers.GET = () => Response.json({ detail: 'private' }, { status: 401 });
		await expect(subscribe()).rejects.toMatchObject({ status: 401 });
	});

	it('removes every one at its own address, and no other', async () => {
		there = [hook('a', mine), hook('b'), hook('c')];
		await contract.unsubscribe!(ctx, { vendorId: `b ${target}`, resource: '' });
		expect(there).toEqual([hook('a', mine)]);
		await contract.unsubscribe!(ctx, { vendorId: `b ${target}`, resource: '' });
		expect(there).toEqual([hook('a', mine)]);
	});
});
