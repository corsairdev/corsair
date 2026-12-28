import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { skilljarEndpointSchemas as schemas, skilljar } from './index';

const api = createCorsair({
	plugins: [skilljar({ key: 'fixture', permissions: { mode: 'open' } })],
}).skilljar.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const failure = (work: Promise<object | null>) =>
	work.then(
		() => new Error('no failure'),
		(error: Error) => error,
	);
const at = { domain_name: 'learn.example.com' };
const user = { id: 'u1', email: 'sam@example.org' };
const sent = (call = 0) => {
	const [url, init] = mock.mock.calls[call]!;
	return {
		url: new URL(String(url)),
		headers: init?.headers,
		body: init?.body && JSON.parse(String(init.body)),
	};
};

it('sends the key as a user name without a password', async () => {
	mock.mockResolvedValueOnce(Response.json({ results: [] }));
	await api.domains.list({});
	const { headers, url } = sent();
	expect(headers).toEqual({
		Accept: 'application/json',
		Authorization: `Basic ${Buffer.from('fixture:').toString('base64')}`,
	});
	expect(url.href).toBe('https://api.skilljar.com/v1/domains');
});

it('takes the students as pages and as a plain list, since the reference shows both', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			count: 1,
			next: null,
			previous: null,
			results: [{ user }],
		}),
	);
	await expect(api.students.list({})).resolves.toMatchObject({
		count: 1,
		results: [{ user }],
	});
	mock.mockResolvedValueOnce(Response.json([{ user }]));
	await expect(api.students.list({})).resolves.toEqual({ results: [{ user }] });
	mock.mockResolvedValueOnce(Response.json(['sam']));
	expect((await failure(api.students.list({}))).message).toContain(
		'does not know',
	);
});

it('always names a page for students, because the answer has another form without one', async () => {
	mock.mockImplementation(async () => Response.json({ results: [{ user }] }));
	await api.students.list({ email: 'sam@example.org' });
	await api.students.list({ page: 3 });
	await api.students.list({ page: undefined });
	expect(sent(0).url.search).toBe('?email=sam%40example.org&page=1');
	expect(sent(1).url.search).toBe('?page=3');
	expect(sent(2).url.search).toBe('?page=1');
});

describe('what signs a student in', () => {
	const invite = {
		id: 'v1',
		sent_at: '2026-12-01T10:00:00Z',
		token: 'private',
		invite_url: 'https://learn.example.com/join/private',
	};
	const who = { ...at, user_id: 'u1' };

	it('is not in the reply about a member', async () => {
		const member = { user, active: true, login_token: 'private' };
		mock.mockImplementation(async () => Response.json(member));
		const replies = [
			await api.members.add({ ...at, user: { email: 'sam@example.org' } }),
			await api.members.update({ ...who, active: true }),
		];
		expect(replies).toEqual(replies.map(() => ({ user, active: true })));
	});

	it.each([
		['list', () => api.members.list(at)],
		['get', () => api.members.get(who)],
		[
			'add',
			() => api.members.add({ ...at, user: { email: 'sam@example.org' } }),
		],
		['update', () => api.members.update({ ...who, active: true })],
	])(
		'is not in the reply of members.%s as an access code',
		async (name, read) => {
			const pool = { id: 'z1', name: 'Partners' };
			const member = {
				user,
				active: true,
				access_code: { id: 'c1', code: 'private', pool },
			};
			const shown = { user, active: true, access_code: { id: 'c1', pool } };
			const none = { user, active: true, access_code: null };
			mock.mockImplementation(async () =>
				Response.json(
					name === 'list' ? { count: 2, results: [member, none] } : member,
				),
			);
			await expect(read()).resolves.toEqual(
				name === 'list' ? { count: 2, results: [shown, none] } : shown,
			);
		},
	);

	it('is not in the reply about invitations', async () => {
		mock.mockResolvedValueOnce(
			Response.json({ count: 1, next: null, results: [invite] }),
		);
		mock.mockResolvedValueOnce(Response.json(invite));
		const shown = { id: 'v1', sent_at: invite.sent_at };
		await expect(api.members.listInvites(who)).resolves.toEqual({
			count: 1,
			next: null,
			results: [shown],
		});
		await expect(
			api.members.getInvite({ ...who, domain_user_invite_id: 'v1' }),
		).resolves.toEqual(shown);
	});

	it('comes as a link with a new invitation only', async () => {
		mock.mockResolvedValueOnce(Response.json(invite, { status: 201 }));
		const { token: _, ...shown } = invite;
		await expect(
			api.members.invite({ ...who, send_email: false }),
		).resolves.toEqual(shown);
		expect(sent().body).toEqual({ send_email: false });
	});
});

it('keeps what a payment service said out of a purchase', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			id: 'u3',
			state: 'SUCCESS',
			payment_processor_response_data: '{"card":"private"}',
		}),
	);
	await expect(api.purchases.get({ purchase_id: 'u3' })).resolves.toEqual({
		id: 'u3',
		state: 'SUCCESS',
	});
});

it('adds many people without a promise that they are there', async () => {
	const people = { ...at, users: [{ email: 'sam@example.org' }] };
	for (const answer of [
		new Response(null, { status: 202 }),
		Response.json({}, { status: 202 }),
		Response.json({ user, login_token: 'private' }, { status: 202 }),
	]) {
		mock.mockResolvedValueOnce(answer);
		await expect(api.members.addMany(people)).resolves.toBeNull();
	}
	for (const answer of [
		'Failed',
		false,
		0,
		[],
		['x'],
		{ detail: 'Not saved' },
		{ user: 'x' },
	]) {
		mock.mockResolvedValueOnce(Response.json(answer));
		const error = await failure(api.members.addMany(people));
		expect(error).not.toHaveProperty('status');
		expect(error.message).toMatch(/Look with members.list|Check the outcome/);
		expect(error.message).not.toContain('Not saved');
	}
	expect(sent()).toMatchObject({
		url: {
			href: 'https://api.skilljar.com/v1/domains/learn.example.com/users/bulk-create',
		},
		body: { users: people.users },
	});
	mock.mockResolvedValueOnce(
		Response.json({ users: [{ email: ['private'] }] }, { status: 400 }),
	);
	const { message } = await failure(api.members.addMany(people));
	expect(message).toContain('Check users.');
	expect(message).not.toContain('private');
});

it('takes a completion back with null', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ course_progress: { completed_at: null } }),
	);
	await api.students.updateCourseProgress({
		user_id: 'u1',
		published_course_id: 'p1',
		course_progress: { completed_at: null },
	});
	expect(sent().body).toEqual({ course_progress: { completed_at: null } });
});

const reads = (id: keyof typeof schemas, args: object) =>
	schemas[id].input.safeParse(args).success;
const lesson = { course_id: 'c1', title: 'Welcome', order: 1 };
const question = { quiz: 'q1', html: '<p>Which?</p>' };
const right = { answer_text: 'Paris', correct: true };
const wrong = { answer_text: 'Rome' };
const session = {
	lesson: 'l1',
	display_name: 'Live',
	instructor_email: 'sam@example.org',
	starts_at: '2027-01-15T15:00:00Z',
	ends_at: '2027-01-15T16:00:00Z',
	timezone: 'America/New_York',
};
const pool = { name: 'Spring', starts_at: '2027-03-01T00:00:00Z' };

it.each<[string, keyof typeof schemas, object]>([
	[
		'a lesson with its content',
		'lessons.create',
		{ ...lesson, type: 'HTML', content_html: '<p>Hi</p>' },
	],
	[
		'a heading without content',
		'lessons.create',
		{ ...lesson, type: 'SECTION' },
	],
	[
		'new content without a type',
		'lessons.update',
		{ lesson_id: 'l1', content_quiz_id: 'q1' },
	],
	[
		'content taken off',
		'lessons.update',
		{ lesson_id: 'l1', content_asset_id: null, content_quiz_id: 'q1' },
	],
	[
		'a free text question',
		'questions.create',
		{ ...question, type: 'FREEFORM' },
	],
	[
		'a question with one right answer',
		'questions.create',
		{ ...question, type: 'MULTIPLE_CHOICE', answers: [right, wrong] },
	],
	[
		'a gap with accepted answers',
		'questions.create',
		{ ...question, type: 'FILL_IN_THE_BLANK', answers: [wrong] },
	],
	[
		'a session with a place',
		'sessions.create',
		{ ...session, location: 'Room 1' },
	],
	[
		'a pool with a fixed price',
		'promoCodePools.create',
		{ ...pool, discount_type: 'PRICE_OVERRIDE', price_cents: 0 },
	],
	[
		'a pool without an end',
		'promoCodePools.create',
		{
			...pool,
			discount_type: 'PERCENT_OFF',
			percent_off: 10,
			expires_at: null,
		},
	],
	[
		'access without an end',
		'members.update',
		{ ...at, user_id: 'u1', expires_at: null },
	],
	[
		'a public mail service taken off a group',
		'groups.updateEmailDomains',
		{ group_id: 'g1', remove: ['gmail.com'] },
	],
	[
		'a company whose name begins like one',
		'groups.updateEmailDomains',
		{ group_id: 'g1', add: ['outlook-partners.com', 'live.example.org'] },
	],
	[
		'a seat by email',
		'licensePackages.addStudent',
		{ license_package_id: 'x1', student: { email: 'sam@example.org' } },
	],
])('takes %s', (_, id, args) => {
	expect(reads(id, args)).toBe(true);
});

it.each<[string, keyof typeof schemas, object]>([
	['a change without a value', 'members.update', { ...at, user_id: 'u1' }],
	[
		'progress without a value',
		'students.updateCourseProgress',
		{ user_id: 'u1', published_course_id: 'p1', course_progress: {} },
	],
	[
		'a whole address for a domain',
		'domains.get',
		{ domain_name: 'https://learn.example.com' },
	],
	['a domain that climbs up', 'domains.get', { domain_name: '..' }],
	[
		'content of another type',
		'lessons.create',
		{ ...lesson, type: 'QUIZ', content_html: '<p>Hi</p>' },
	],
	[
		'two kinds of content',
		'lessons.update',
		{ lesson_id: 'l1', content_html: '<p>Hi</p>', content_quiz_id: 'q1' },
	],
	[
		'a question for a quiz and a bank',
		'questions.create',
		{ ...question, quiz_question_bank: 'k1', type: 'FREEFORM' },
	],
	[
		'a question for neither',
		'questions.create',
		{ html: 'x', type: 'FREEFORM' },
	],
	[
		'a choice without answers',
		'questions.create',
		{ ...question, type: 'MULTIPLE_CHOICE' },
	],
	[
		'a choice without a right answer',
		'questions.create',
		{ ...question, type: 'MULTIPLE_CHOICE', answers: [wrong] },
	],
	[
		'a choice with two right answers',
		'questions.create',
		{ ...question, type: 'MULTIPLE_CHOICE', answers: [right, right] },
	],
	[
		'an address without a hyphen',
		'publishedCourses.publish',
		{ ...at, course: { id: 'c1' }, slug: 'started' },
	],
	[
		'registration that closes before it opens',
		'publishedCourses.update',
		{
			...at,
			published_course_id: 'p1',
			registration_starts_at: '2027-02-01T00:00:00Z',
			registration_ends_at: '2027-01-01T00:00:00Z',
		},
	],
	[
		'a course before itself',
		'publishedCourses.addPrerequisite',
		{ ...at, published_course_id: 'p1', published_course: { id: 'p1' } },
	],
	[
		'an enrollment that ends before it begins',
		'enrollments.create',
		{
			...at,
			published_course_id: 'p1',
			user: { id: 'u1' },
			enrolled_at: '2027-02-01T00:00:00Z',
			expires_at: '2027-01-01T00:00:00Z',
		},
	],
	[
		'a session without a lesson',
		'sessions.create',
		{ ...session, lesson: undefined },
	],
	[
		'a place for an online session',
		'sessions.create',
		{ ...session, provider: 'zoom.meeting', location: 'Room 1' },
	],
	[
		'a session that ends before it starts',
		'sessions.create',
		{ ...session, ends_at: session.starts_at },
	],
	[
		'seats for an event with several sessions',
		'sessions.create',
		{
			...session,
			lesson: undefined,
			multi_session_event: 'n1',
			seats_total: 5,
		},
	],
	[
		'a percentage with a fixed price',
		'promoCodePools.create',
		{ ...pool, discount_type: 'PRICE_OVERRIDE', percent_off: 10 },
	],
	[
		'a seat by ID and email',
		'licensePackages.addStudent',
		{
			license_package_id: 'x1',
			student: { id: 'u1', email: 'sam@example.org' },
		},
	],
	[
		'an email address for an email domain',
		'groups.updateEmailDomains',
		{ group_id: 'g1', add: ['sam@example.org'] },
	],
	...['gmail.com', 'GMail.com', 'yahoo.co.uk', 'hotmail.fr', 'web.de'].map(
		(name): [string, keyof typeof schemas, object] => [
			`${name} for a group`,
			'groups.updateEmailDomains',
			{ group_id: 'g1', add: ['example.org', name] },
		],
	),
	['no email domain', 'groups.updateEmailDomains', { group_id: 'g1' }],
	[
		'a new access code for a member',
		'members.update',
		{ ...at, user_id: 'u1', access_code: { id: 'x1' } },
	],
])('refuses %s', (_, id, args) => {
	expect(reads(id, args)).toBe(false);
});

it.each([
	['enrollments.create', { published_course_id: 'p1' }],
	['paths.enroll', { published_path_id: 'h1' }],
	['plans.enroll', { plan_id: 'j1' }],
] as const)(
	'refuses %s without a date, and takes the same with one',
	(id, to) => {
		const args = { ...at, ...to, user: { id: 'u1' } };
		expect(reads(id, args)).toBe(false);
		expect(reads(id, { ...args, enrolled_at: '2027-01-15T09:00:00Z' })).toBe(
			true,
		);
	},
);

it.each([
	[401, 'the API key was not accepted'],
	[403, 'A read-only key can change nothing'],
])('explains a %i', async (status, words) => {
	mock.mockResolvedValueOnce(Response.json({ detail: 'private' }, { status }));
	const error = await failure(api.domains.list({}));
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

it('names the fields Skilljar refuses, and not what it says about them', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				user: { email: ['private@example.org is taken'] },
				expires_at: ['private'],
				non_field_errors: ['private'],
				detail: 'private',
			},
			{ status: 400 },
		),
	);
	const { message } = await failure(
		api.members.add({ ...at, user: { email: 'sam@example.org' } }),
	);
	expect(message).toContain('Check user.email, expires_at.');
	expect(message).not.toContain('private');
});

it('says why a file cannot be deleted', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ detail: 'private' }, { status: 400 }),
	);
	const { message } = await failure(api.assets.delete({ asset_id: 'a1' }));
	expect(message).toContain('A lesson can still use it');
});
