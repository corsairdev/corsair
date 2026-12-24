import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { learndash, learndashEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = {
	key: 'abcd EFGH 1234',
	username: 'course.admin@example.org',
	siteUrl:
		'https://school.example.org/wp-admin/admin.php?page=learndash_lms_settings#x',
};
const plugin = learndash({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.learndash.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
// The outline and essay grades have their own tests: what callers see differs from the wire.
it.each(
	wire.filter((t) => !('outline' in routes[t.id]) && t.id !== 'essays.grade'),
)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.response === null
			? new Response(null, { status: t.status })
			: Response.json(t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(
		'list' in routes[t.id] ? { items: t.response } : t.response,
	);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'manual' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe(
		t.args.body === undefined ? null : 'application/json',
	);
	expect(headers.get('authorization')).toBe(
		'Basic ' +
			Buffer.from('course.admin@example.org:abcdEFGH1234').toString('base64'),
	);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		t.args.body,
	);
});
const first = wire.find((t) => t.id === 'account.get')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				code: 'slow_down',
				message: 'private',
				data: { status: 429, params: { per_page: 'private' } },
			},
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('slow_down');
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = {
		get_api_key: async () => 'stored',
		get_username: async () => null,
		get_site_url: async () => null,
	};
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'tab\there']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});

it('finds the site from the home page or an admin page, and only trusts https', async () => {
	const plain = wire.find((t) => t.id === 'courses.list')!;
	for (const [site, root] of [
		['https://school.example.org/', 'https://school.example.org'],
		['school.example.org', 'https://school.example.org'],
		[
			'https://school.example.org/shop/wp-admin/admin.php?page=x#y',
			'https://school.example.org/shop',
		],
		['https://school.example.org/wp-json/', 'https://school.example.org'],
		[
			'https://school.example.org/wp-login.php?redirect_to=x',
			'https://school.example.org',
		],
		['http://localhost:8080/site', 'http://localhost:8080/site'],
	] as const) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json([]));
		const c = createCorsair({
			plugins: [learndash({ ...opts, siteUrl: site })],
		});
		await c.learndash.api.courses.list({});
		expect(String(mock.mock.calls.at(-1)![0]).split('?')[0]).toBe(
			root + plain.url.split('?')[0]!.replace('https://school.example.org', ''),
		);
		mock.mockRestore();
	}
	for (const site of [
		'http://school.example.org',
		'https://a:b@school.example.org',
		'https://school.example.org\\@evil.org',
		'ftp://school.example.org',
		'https://',
	])
		await expect(
			createCorsair({
				plugins: [learndash({ ...opts, siteUrl: site })],
			}).learndash.api.courses.list({}),
		).rejects.toThrow();
});
it('does not follow a redirect with the key', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 301,
			headers: { Location: 'https://www.school.example.org/' },
		}),
	);
	await expect(call(first.id, {})).rejects.toThrow('with or without www');
	expect(mock.mock.calls.at(-1)![1]?.redirect).toBe('manual');
});

it('returns WordPress totals and takes a single record in either documented shape', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			Response.json([], {
				headers: { 'X-WP-Total': '31', 'X-WP-TotalPages': '4' },
			}),
		)
		.mockResolvedValueOnce(Response.json([{ id: 5 }]))
		.mockResolvedValueOnce(Response.json([]));
	expect(await app.learndash.api.lessons.list({ page: 4 })).toEqual({
		items: [],
		total: 31,
		total_pages: 4,
	});
	expect(await app.learndash.api.quizzes.get({ id: 5 })).toEqual({ id: 5 });
	await expect(app.learndash.api.quizzes.get({ id: 5 })).rejects.toThrow();
});
it('says which setting WordPress refused and what to do about sign-in errors', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			Response.json(
				{
					code: 'rest_invalid_param',
					message: 'private',
					data: {
						status: 400,
						params: { price_type: 'private is not one of' },
					},
				},
				{ status: 400 },
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{
					code: 'incorrect_password',
					message: 'private',
					data: { status: 401 },
				},
				{ status: 401 },
			),
		);
	await expect(
		call('courses.update', { id: 1, body: { price_type: 'free' } }),
	).rejects.toThrow(
		'LearnDash courses.update invalid request 400 (rest_invalid_param, field price_type)',
	);
	await expect(call('account.get', {})).rejects.toThrow(
		'WordPress refused the application password',
	);
});
it('only offers the grades LearnDash can store', async () => {
	// The server approves an assignment for any text it gets here, not_approved included, and never takes it back.
	const grade = (body: object) =>
		schemas['assignments.grade'].input.safeParse({ id: 1, body }).success;
	expect(grade({ approved_status: 'approved' })).toBe(true);
	for (const body of [
		{ approved_status: 'not_approved' },
		{ approved_status: '' },
		{ points_enabled: true },
		{ points_max: 5 },
		{},
	])
		expect(grade(body)).toBe(false);
	// Without points the quiz never counts the essay as graded, and not_graded keeps the points.
	for (const body of [
		{},
		{ status: 'graded' },
		{ status: 'not_graded', points_awarded: 2 },
	])
		expect(
			schemas['essays.grade'].input.safeParse({ id: 1, body }).success,
		).toBe(false);
});
it('gives an essay its points first and marks it graded second', async () => {
	// The server adds one to the quiz score only while the essay is not marked graded yet.
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json({ id: 1, status: 'not_graded' }))
		.mockResolvedValueOnce(Response.json({ id: 1, status: 'graded' }));
	expect(
		await app.learndash.api.essays.grade({
			id: 1,
			body: { points_awarded: 4 },
		}),
	).toEqual({ id: 1, status: 'graded' });
	expect(
		mock.mock.calls
			.slice(-2)
			.map(([, init]) => [init?.method, JSON.parse(String(init?.body))]),
	).toEqual([
		['PATCH', { points_awarded: 4 }],
		['PATCH', { status: 'graded' }],
	]);
	mock
		.mockResolvedValueOnce(Response.json({ id: 1 }))
		.mockResolvedValueOnce(new Response(null, { status: 500 }));
	await expect(
		app.learndash.api.essays.grade({ id: 1, body: { points_awarded: 4 } }),
	).rejects.toThrow('saved the points');
});
it('gives 0 points only to an essay that already has a grade', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ id: 1, status: 'not_graded' }));
	const before = mock.mock.calls.length;
	await expect(
		app.learndash.api.essays.grade({ id: 1, body: { points_awarded: 0 } }),
	).rejects.toThrow('nothing was changed');
	expect(mock.mock.calls.slice(before).map(([, init]) => init?.method)).toEqual(
		['GET'],
	);
	mock
		.mockResolvedValueOnce(Response.json({ id: 1, status: 'graded' }))
		.mockResolvedValueOnce(Response.json({ id: 1 }))
		.mockResolvedValueOnce(Response.json({ id: 1, status: 'graded' }));
	expect(
		await app.learndash.api.essays.grade({
			id: 1,
			body: { points_awarded: 0 },
		}),
	).toEqual({ id: 1, status: 'graded' });
});
it('refuses the ID 0, which the site would skip without a word', () => {
	expect(
		schemas['courses.addUsers'].input.safeParse({
			id: 1,
			body: { user_ids: [9, 0] },
		}).success,
	).toBe(false);
	expect(
		schemas['users.removeCourses'].input.safeParse({ id: 1, course_ids: [0] })
			.success,
	).toBe(false);
});
it('deletes a question for good and takes the bare true LearnDash answers', async () => {
	expect(
		schemas['questions.remove'].input.safeParse({ id: 1, force: false })
			.success,
	).toBe(false);
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json(true));
	expect(await app.learndash.api.questions.remove({ id: 1 })).toBe(true);
	expect(String(mock.mock.calls.at(-1)![0])).not.toContain('force');
});
it('passes on who could not be added or removed', async () => {
	const failed = [
		{
			user_id: 9,
			status: 'failed',
			code: 'rest_user_invalid_id',
			message: 'Invalid User ID.',
		},
	];
	const none = [
		{
			course_id: 101,
			status: 'failed',
			code: 'learndash_rest_unenroll_failed',
			message: 'User not enrolled from course.',
		},
	];
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json(failed))
		.mockResolvedValueOnce(Response.json(none, { status: 422 }))
		.mockResolvedValueOnce(
			Response.json(
				{
					code: 'learndash_rest_rejected_course_open',
					message: 'private',
					data: { status: 406 },
				},
				{ status: 406 },
			),
		);
	expect(
		await app.learndash.api.courses.addUsers({
			id: 1,
			body: { user_ids: [9] },
		}),
	).toEqual(failed);
	// When nobody could be removed the list comes with a 422.
	expect(
		await app.learndash.api.users.removeCourses({ id: 9, course_ids: [101] }),
	).toEqual(none);
	await expect(
		app.learndash.api.courses.addUsers({ id: 1, body: { user_ids: [9] } }),
	).rejects.toThrow('open to everyone');
	expect(endpointMeta['courses.addUsers'].description).toContain(
		'status failed',
	);
});
it('keeps publishing, prices and access out of the plain writes', async () => {
	for (const g of [
		'courses',
		'lessons',
		'topics',
		'quizzes',
		'questions',
		'groups',
	] as const) {
		const draft = wire.find((x) => x.id === g + '.createDraft')!;
		// Each operation takes its own fields, so a fixture is read as names and values.
		const body = draft.args.body as Record<string, unknown>;
		expect(
			schemas[draft.id].input.safeParse({
				body: { ...body, status: 'publish' },
			}).success,
		).toBe(false);
		expect(
			schemas[(g + '.updateContent') as Id].input.safeParse({
				id: 1,
				body: { status: 'publish' },
			}).success,
		).toBe(false);
		const { status: _, ...rest } = body;
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json({ id: 1 }, { status: 201 }));
		await call(draft.id, { body: rest });
		expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).status).toBe(
			'draft',
		);
		mock.mockRestore();
	}
	expect(
		schemas['courses.createDraft'].input.safeParse({
			body: { title: 'x', price_type: 'open' },
		}).success,
	).toBe(false);
});
it('keeps the lesson order, which JavaScript would sort by ID', async () => {
	// Every shape the reference documents: maps, ID lists and PHP's empty arrays.
	const reply =
		'{"sfwd-lessons":{"20":{"sfwd-topic":{"9":{"sfwd-quiz":[7,5]},"4":{"sfwd-quiz":[]}},"sfwd-quiz":[]},"10":{"sfwd-topic":[],"sfwd-quiz":[8]}},"sfwd-quiz":{"6":[],"3":[]}}';
	const mock = intercept();
	const json = () =>
		new Response(reply, { headers: { 'Content-Type': 'application/json' } });
	mock.mockResolvedValueOnce(json()).mockResolvedValueOnce(json());
	const got = await app.learndash.api.courses.getSteps({ id: 1 });
	expect(got).toEqual({
		lessons: [
			{
				id: 20,
				topics: [
					{ id: 9, quizzes: [7, 5] },
					{ id: 4, quizzes: [] },
				],
				quizzes: [],
			},
			{ id: 10, topics: [], quizzes: [8] },
		],
		quizzes: [6, 3],
	});
	expect(
		await app.learndash.api.courses.setSteps({ id: 1, body: got }),
	).toEqual(got);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(
		'https://school.example.org/wp-json/ldlms/v2/sfwd-courses/1/steps',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.body).toBe(
		'{"sfwd-lessons":{"20":{"sfwd-topic":{"9":{"sfwd-quiz":{"7":{},"5":{}}},"4":{"sfwd-quiz":{}}},"sfwd-quiz":{}},"10":{"sfwd-topic":{},"sfwd-quiz":{"8":{}}}},"sfwd-quiz":{"6":{},"3":{}}}',
	);
});
it('never reads a broken outline as an empty course', async () => {
	const mock = intercept();
	for (const reply of [
		{ 'sfwd-lessons': 'invalid', 'sfwd-quiz': [] },
		{ 'sfwd-lessons': { '20': { 'sfwd-topic': 5 } }, 'sfwd-quiz': [] },
		{ 'sfwd-lessons': [], 'sfwd-quiz': true },
		{ message: 'x' },
		{ 'sfwd-lessons': { '20': 5 }, 'sfwd-quiz': [] },
		{
			'sfwd-lessons': { '20': { 'sfwd-topic': { '9': 'x' }, 'sfwd-quiz': [] } },
			'sfwd-quiz': [],
		},
		{ 'sfwd-lessons': { '20': { 'sfwd-topic': [] } }, 'sfwd-quiz': [] },
		{ 'sfwd-lessons': { '20': { message: 'x' } }, 'sfwd-quiz': [] },
		{ 'sfwd-lessons': [], 'sfwd-quiz': { '7': 3 } },
		{ 'sfwd-lessons': {} },
	]) {
		mock.mockResolvedValueOnce(Response.json(reply));
		await expect(
			app.learndash.api.courses.getSteps({ id: 1 }),
		).rejects.toThrow();
	}
	for (const reply of [
		[],
		{ 'sfwd-lessons': [], 'sfwd-quiz': [] },
		{ 'sfwd-lessons': {}, 'sfwd-quiz': {} },
	]) {
		mock.mockResolvedValueOnce(Response.json(reply));
		expect(await app.learndash.api.courses.getSteps({ id: 1 })).toEqual({
			lessons: [],
			quizzes: [],
		});
	}
});
it('refuses an outline that names a step twice in one place', () => {
	const ok = (body: object) =>
		schemas['courses.setSteps'].input.safeParse({ id: 1, body }).success;
	expect(
		ok({
			lessons: [
				{ id: 20, topics: [{ id: 9 }] },
				{ id: 10, topics: [{ id: 9 }] },
			],
			quizzes: [],
		}),
	).toBe(true);
	expect(
		ok({
			lessons: [
				{ id: 20, topics: [{ id: 9 }] },
				{ id: 20, topics: [{ id: 4 }] },
			],
			quizzes: [],
		}),
	).toBe(false);
	expect(
		ok({ lessons: [{ id: 20, topics: [{ id: 9 }, { id: 9 }] }], quizzes: [] }),
	).toBe(false);
	expect(ok({ lessons: [], quizzes: [3, 3] })).toBe(false);
});
it('saves back the raw text it read', async () => {
	const raw = '<p>Your code is 123456</p>[learndash_login token="abc"]';
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			Response.json({ id: 1, content: { raw, rendered: '<p>x</p>' } }),
		)
		.mockResolvedValueOnce(Response.json({ id: 1 }));
	const course = await app.learndash.api.courses.get({
		id: 1,
		context: 'edit',
	});
	await app.learndash.api.courses.updateContent({
		id: 1,
		body: { content: (course.content as { raw: string }).raw },
	});
	expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body))).toEqual({
		content: raw,
	});
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'account.get')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				code: 'rest_not_logged_in',
				message: 'You are not currently logged in.',
				data: { status: 401 },
			},
			{ status: 401 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) => !schemas[t.id].output.safeParse([[]]).success,
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
});
