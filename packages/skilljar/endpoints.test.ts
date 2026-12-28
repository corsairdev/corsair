import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { skilljar, skilljarEndpointSchemas } from './index';
import type { Raw, Route } from './transport';

type Id = keyof typeof skilljarEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, Raw>;
	method: string;
	url: string;
	// Request and reply bodies differ per operation.
	body: Raw;
	encode: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: Raw;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: Raw;
	risk: string;
	/** Every request of an operation that takes several or builds its own. The case itself shows the one that counts. */
	steps?: Step[];
};
type Step = Pick<Case, 'method' | 'url' | 'body' | 'accept' | 'status'> & {
	// Reply bodies differ per operation. A reply that is no JSON is text, or bytes as base64.
	response?: Raw;
	text?: string;
	base64?: string;
	headers?: Record<string, string>;
};
// wire.json is made from the API reference, not from the plugin's routes.
const every: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const wire = every.filter((c) => !c.steps);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: Raw; output?: Raw }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { key: 'fixture' };
const plugin = skilljar({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).skilljar
	.api as unknown as Record<
	string,
	Record<string, (args: Raw) => Promise<Raw>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: Raw) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') {
		try {
			return JSON.parse(body);
		} catch {
			return body;
		}
	}
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: Raw): Raw[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

const isPlain = (c: Pick<Case, 'accept' | 'response'>) =>
	typeof c.response === 'string' && c.accept !== 'application/json';
const answer = (c: Case | Step) =>
	new Response(
		'base64' in c
			? Buffer.from(String(c.base64), 'base64')
			: 'text' in c
				? c.text
				: c.response === null
					? null
					: 'risk' in c && isPlain(c)
						? String(c.response)
						: JSON.stringify(c.response),
		{
			status: c.status,
			headers: 'headers' in c ? c.headers : { 'Content-Type': c.accept },
		},
	);

it.each(wire)('$id sends $method $url', async (c) => {
	const plain = isPlain(c);
	mock.mockResolvedValueOnce(answer(c));
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	const wanted = new URL(c.url);
	expect(url.origin + url.pathname).toBe(wanted.origin + wanted.pathname);
	expect([...url.searchParams].sort()).toEqual([...wanted.searchParams].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Basic Zml4dHVyZTo=',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json' ? 'application/json' : null,
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(every.map((c) => c.id).sort()).toEqual(
		Object.keys(skilljarEndpointSchemas).sort(),
	);
});

it.each(every.filter((c) => c.steps))(
	'$id sends its requests in order',
	async (c) => {
		const steps = c.steps!;
		// The time and the waits between two requests are fixed here.
		const now = globalThis.setTimeout;
		const fixed = [
			jest.spyOn(Date, 'now').mockReturnValue(1_800_000_000_000),
			jest
				.spyOn(globalThis, 'setTimeout')
				.mockImplementation((then: () => void) => now(then, 0)),
		];
		for (const step of steps) mock.mockResolvedValueOnce(answer(step));
		try {
			const reply = await call(c.id, c.args);
			expect(reply).toEqual(c.expected);
		} finally {
			for (const one of fixed) one.mockRestore();
		}
		expect(
			await Promise.all(
				mock.mock.calls.map(async ([url, init]) => ({
					method: init?.method,
					url: String(url),
					body: await sent(init),
					accept: new Headers(init?.headers).get('Accept'),
				})),
			),
		).toEqual(
			steps.map(({ method, url, body, accept }) => ({
				method,
				url,
				body,
				accept,
			})),
		);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	},
);

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = skilljarEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
});

it('takes its own parsed input again, as the adapters for agents send it', () => {
	// Arguments differ per operation.
	const inputs: [string, z.ZodType, Raw][] = [
		...every.map((c) => [c.id, c.args] as const),
		...examples.flatMap((e) =>
			'input' in e ? [[e.id, e.input] as const] : [],
		),
	].map(([id, args]) => [id, skilljarEndpointSchemas[id].input, args]);
	for (const [id, schema, args] of inputs)
		expect([id, schema.safeParse(schema.parse(args)).success]).toEqual([
			id,
			true,
		]);
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of every) {
		// The name can be personal, so the error does not repeat it.
		const extra = call(c.id, { ...c.args, notAField: 1 });
		await expect(extra).rejects.toMatchObject({
			status: 400,
			body: {
				message: expect.stringContaining(
					'a field this operation does not know',
				),
			},
		});
		await expect(extra).rejects.not.toThrow('notAField');
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of [
				'..',
				'.',
				'a/b',
				'a\\b',
				'',
				'a\nb',
				'a%2Fb',
				'a%252Fb',
				'a?b',
				'a#b',
				'a b',
			])
				await expect(
					call(c.id, { ...c.args, [name]: bad }),
				).rejects.toMatchObject({
					status: 400,
					message: expect.stringContaining(name),
				});
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '[]', 'null']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			...[
				'false',
				'true',
				'0',
				'["done"]',
				'{"status":"rejected"}',
				'{"message":"Not saved"}',
			].map((odd) => [odd, 'its reply has a shape'] as const),
			['"Failed"', 'its reply has a shape'],
			['{"error":"private"}', 'the answer reports an error'],
		] as const) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
			// A status would say that nothing ran.
			expect(error).not.toHaveProperty('status');
		}
	}
});

it('takes no odd answer to a change for its result', async () => {
	const odd = [
		{},
		{ status: 'rejected' },
		{ message: 'Not saved' },
		false,
		0,
		'Failed',
	];
	for (const c of every.filter((v) => v.risk !== 'read')) {
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = skilljarEndpointSchemas[c.id].output;
		expect(odd.filter((body) => schema.safeParse(body).success)).toEqual([]);
	}
	for (const c of wire.filter(
		(v) => v.risk !== 'read' && !(routes[v.id] as Route).empty,
	))
		for (const body of odd) {
			mock.mockResolvedValueOnce(Response.json(body));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[401, 'the API key'],
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status,
			body: { message: expect.stringContaining(words) },
		});
		expect(JSON.stringify(Object(error).body)).not.toContain('private');
		expect(error!.message).toContain(words);
		expect(error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: { get_api_key: async () => 'stored' },
	});
	expect(JSON.parse(String(stored))).toMatchObject({ key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_api_key: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'domains.get': ['domain_name'],
	'domains.listSignupFields': ['domain_name'],
	'students.get': ['user_id'],
	'students.update': ['user_id'],
	'students.anonymize': ['user_id'],
	'students.listGroups': ['user_id'],
	'students.listCourses': ['user_id'],
	'students.getCourse': ['user_id', 'published_course_id'],
	'students.updateCourseProgress': ['user_id', 'published_course_id'],
	'students.listLessons': ['user_id', 'published_course_id'],
	'students.getLesson': ['user_id', 'published_course_id', 'lesson_id'],
	'students.updateLessonProgress': [
		'user_id',
		'published_course_id',
		'lesson_id',
	],
	'students.listPathEnrollments': ['user_id'],
	'students.listPlanEnrollments': ['user_id'],
	'members.list': ['domain_name'],
	'members.add': ['domain_name'],
	'members.get': ['domain_name', 'user_id'],
	'members.update': ['domain_name', 'user_id'],
	'members.addMany': ['domain_name'],
	'members.listInvites': ['domain_name', 'user_id'],
	'members.invite': ['domain_name', 'user_id'],
	'members.getInvite': ['domain_name', 'user_id', 'domain_user_invite_id'],
	'members.revokeManagerAccess': ['domain_name', 'user_id'],
	'members.listSignupFields': ['domain_name', 'user_id'],
	'members.setSignupFields': ['domain_name', 'user_id'],
	'courses.get': ['course_id'],
	'courses.update': ['course_id'],
	'courses.delete': ['course_id'],
	'courses.listLabels': ['course_id'],
	'courses.addLabel': ['course_id'],
	'courses.removeLabel': ['course_id', 'label_id'],
	'lessons.get': ['lesson_id'],
	'lessons.update': ['lesson_id'],
	'lessons.delete': ['lesson_id'],
	'lessons.listContentItems': ['lesson_id'],
	'lessons.addContentItem': ['lesson_id'],
	'lessons.getContentItem': ['lesson_id', 'lesson_content_item_id'],
	'lessons.updateContentItem': ['lesson_id', 'lesson_content_item_id'],
	'assets.get': ['asset_id'],
	'assets.delete': ['asset_id'],
	'webPackages.get': ['web_package_id'],
	'webPackages.delete': ['web_package_id'],
	'quizzes.get': ['quiz_id'],
	'quizzes.update': ['quiz_id'],
	'quizzes.delete': ['quiz_id'],
	'quizzes.listQuestions': ['quiz_id'],
	'quizzes.listQuestionBanks': ['quiz_id'],
	'questionBanks.get': ['question_bank_id'],
	'questionBanks.update': ['question_bank_id'],
	'questionBanks.delete': ['question_bank_id'],
	'questionBanks.listQuestions': ['question_bank_id'],
	'questions.get': ['question_id'],
	'questions.update': ['question_id'],
	'questions.delete': ['question_id'],
	'publishedCourses.list': ['domain_name'],
	'publishedCourses.publish': ['domain_name'],
	'publishedCourses.get': ['domain_name', 'published_course_id'],
	'publishedCourses.update': ['domain_name', 'published_course_id'],
	'publishedCourses.unpublish': ['domain_name', 'published_course_id'],
	'publishedCourses.listTags': ['domain_name', 'published_course_id'],
	'publishedCourses.addTag': ['domain_name', 'published_course_id'],
	'publishedCourses.removeTag': [
		'domain_name',
		'published_course_id',
		'tag_id',
	],
	'publishedCourses.listPrerequisites': ['domain_name', 'published_course_id'],
	'publishedCourses.addPrerequisite': ['domain_name', 'published_course_id'],
	'publishedCourses.removePrerequisite': [
		'domain_name',
		'published_course_id',
		'prerequisite_published_course_id',
	],
	'publishedCourses.listGroupPrerequisites': [
		'domain_name',
		'published_course_id',
	],
	'publishedCourses.addGroupPrerequisite': [
		'domain_name',
		'published_course_id',
	],
	'publishedCourses.removeGroupPrerequisite': [
		'domain_name',
		'published_course_id',
		'student_group_id',
	],
	'publishedCourses.listGroupVisibility': [
		'domain_name',
		'published_course_id',
	],
	'publishedCourses.setGroupVisibility': ['domain_name', 'published_course_id'],
	'publishedCourses.removeGroupVisibility': [
		'domain_name',
		'published_course_id',
		'student_group_id',
	],
	'publishedCourses.getReenrollmentRule': [
		'domain_name',
		'published_course_id',
	],
	'enrollments.list': ['domain_name', 'published_course_id'],
	'enrollments.create': ['domain_name', 'published_course_id'],
	'enrollments.get': ['domain_name', 'published_course_id', 'enrollment_id'],
	'enrollments.update': ['domain_name', 'published_course_id', 'enrollment_id'],
	'paths.list': ['domain_name'],
	'paths.create': ['domain_name'],
	'paths.get': ['domain_name', 'published_path_id'],
	'paths.update': ['domain_name', 'published_path_id'],
	'paths.delete': ['domain_name', 'published_path_id'],
	'paths.updateContent': ['path_id'],
	'paths.listItems': ['domain_name', 'published_path_id'],
	'paths.addItem': ['domain_name', 'published_path_id'],
	'paths.updateItem': ['domain_name', 'published_path_id', 'path_item_id'],
	'paths.removeItem': ['domain_name', 'published_path_id', 'path_item_id'],
	'paths.listLabels': ['domain_name', 'published_path_id'],
	'paths.addLabel': ['domain_name', 'published_path_id'],
	'paths.removeLabel': ['domain_name', 'published_path_id', 'label_id'],
	'paths.listTags': ['domain_name', 'published_path_id'],
	'paths.addTag': ['domain_name', 'published_path_id'],
	'paths.removeTag': ['domain_name', 'published_path_id', 'tag_id'],
	'paths.listGroupVisibility': ['domain_name', 'published_path_id'],
	'paths.setGroupVisibility': ['domain_name', 'published_path_id'],
	'paths.removeGroupVisibility': [
		'domain_name',
		'published_path_id',
		'student_group_id',
	],
	'paths.listEnrollments': ['domain_name', 'published_path_id'],
	'paths.enroll': ['domain_name', 'published_path_id'],
	'paths.getEnrollment': [
		'domain_name',
		'published_path_id',
		'published_path_enrollment_id',
	],
	'paths.updateEnrollment': [
		'domain_name',
		'published_path_id',
		'published_path_enrollment_id',
	],
	'plans.list': ['domain_name'],
	'plans.get': ['domain_name', 'plan_id'],
	'plans.listEnrollments': ['domain_name', 'plan_id'],
	'plans.enroll': ['domain_name', 'plan_id'],
	'plans.getEnrollment': ['domain_name', 'plan_id', 'plan_enrollment_id'],
	'plans.updateEnrollment': ['domain_name', 'plan_id', 'plan_enrollment_id'],
	'courseFamilies.list': ['domain_name'],
	'courseFamilies.get': ['domain_name', 'course_series_id'],
	'courseFamilies.listCourses': ['domain_name', 'course_series_id'],
	'groups.get': ['group_id'],
	'groups.update': ['group_id'],
	'groups.delete': ['group_id'],
	'groups.listUsers': ['group_id'],
	'groups.addUser': ['group_id'],
	'groups.removeUser': ['group_id', 'user_id'],
	'groups.listEmailDomains': ['group_id'],
	'groups.updateEmailDomains': ['group_id'],
	'labels.update': ['label_id'],
	'labels.delete': ['label_id'],
	'tags.update': ['tag_id'],
	'tags.delete': ['tag_id'],
	'sessions.get': ['ilt_session_id'],
	'sessions.getEvent': ['vilt_session_event_id'],
	'registrations.get': ['vilt_session_registration_id'],
	'registrations.update': ['vilt_session_registration_id'],
	'registrations.delete': ['vilt_session_registration_id'],
	'licensePackages.get': ['license_package_id'],
	'licensePackages.listStudents': ['license_package_id'],
	'licensePackages.addStudent': ['license_package_id'],
	'licensePackages.updateStudent': ['license_package_id', 'student_id'],
	'offers.get': ['offer_id'],
	'offers.update': ['offer_id'],
	'promoCodePools.get': ['promo_code_pool_id'],
	'promoCodePools.update': ['promo_code_pool_id'],
	'promoCodePools.delete': ['promo_code_pool_id'],
	'promoCodePools.listOffers': ['promo_code_pool_id'],
	'promoCodePools.addOffer': ['promo_code_pool_id'],
	'promoCodePools.removeOffer': ['promo_code_pool_id', 'offer_id'],
	'promoCodes.get': ['promo_code_id'],
	'promoCodes.update': ['promo_code_id'],
	'promoCodes.delete': ['promo_code_id'],
	'trainingCreditCodes.get': ['training_credit_code_id'],
	'purchases.get': ['purchase_id'],
	'catalogPages.list': ['domain_name'],
	'catalogPages.get': ['domain_name', 'catalog_page_id'],
};
const LISTS: readonly Id[] = [
	'domains.list',
	'domains.listSignupFields',
	'students.list',
	'students.listGroups',
	'students.listLessons',
	'members.list',
	'members.listInvites',
	'members.listSignupFields',
	'courses.list',
	'courses.listLabels',
	'lessons.list',
	'lessons.listContentItems',
	'assets.list',
	'webPackages.list',
	'quizzes.list',
	'quizzes.listQuestions',
	'quizzes.listQuestionBanks',
	'questionBanks.list',
	'questionBanks.listQuestions',
	'publishedCourses.list',
	'publishedCourses.listTags',
	'publishedCourses.listPrerequisites',
	'publishedCourses.listGroupPrerequisites',
	'publishedCourses.listGroupVisibility',
	'enrollments.list',
	'paths.list',
	'paths.listItems',
	'paths.listLabels',
	'paths.listTags',
	'paths.listGroupVisibility',
	'paths.listEnrollments',
	'plans.list',
	'plans.listEnrollments',
	'courseFamilies.list',
	'courseFamilies.listCourses',
	'groups.list',
	'groups.listUsers',
	'groups.listEmailDomains',
	'groupCategories.list',
	'labels.list',
	'tags.list',
	'instructors.list',
	'sessions.list',
	'sessions.listEvents',
	'registrations.list',
	'licensePackages.list',
	'licensePackages.listStudents',
	'offers.list',
	'promoCodePools.list',
	'promoCodePools.listOffers',
	'promoCodes.list',
	'trainingCreditCodes.list',
	'catalogPages.list',
];
