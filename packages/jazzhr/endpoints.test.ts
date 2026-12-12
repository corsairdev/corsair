import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { jazzhr } from './index';

const key = 'mock-jazzhr-key';
const workflowId = 'workflow_20250128193941_YPNPSVBH26PCAXZX';
const workflow = {
	id: workflowId,
	name: 'Default Workflow',
	is_template: false,
	is_archived: false,
	steps: [{ id: 1, name: 'New', category: 'Active', number: 0 }],
};

function setup(apiKey = key) {
	return createCorsair({ plugins: [jazzhr({ key: apiKey })] }).jazzhr.api;
}

function response(
	status: number,
	body: unknown,
	headers?: Record<string, string>,
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers,
	});
}

function mockFetch(...responses: Response[]) {
	const fetch = jest.spyOn(globalThis, 'fetch');
	for (const result of responses) fetch.mockResolvedValueOnce(result);
	fetch.mockImplementation(async () => {
		throw new Error('Unexpected JazzHR test request');
	});
	return fetch;
}

afterEach(() => jest.restoreAllMocks());

it('writes the documented activity filter and next page in the URL path', async () => {
	const fetch = mockFetch(response(200, [{ id: 'act_a' }]), response(200, []));
	const api = setup();
	await expect(api.activities.list({ category: 'job_new' })).resolves.toEqual([
		{ id: 'act_a' },
	]);
	await expect(
		api.activities.list({ category: 'job_new', page: 2 }),
	).resolves.toEqual([]);
	expect(
		fetch.mock.calls.map(([url, init]) => [String(url), init?.method]),
	).toEqual([
		[
			'https://api.resumatorapi.com/v1/activities/category/job_new?apikey=mock-jazzhr-key',
			'GET',
		],
		[
			'https://api.resumatorapi.com/v1/activities/category/job_new/page/2?apikey=mock-jazzhr-key',
			'GET',
		],
	]);
});

it('gets a workflow using the ID format in the published model', async () => {
	const fetch = mockFetch(response(200, workflow));
	await expect(
		setup().workflows.get({ workflow_id: workflowId }),
	).resolves.toEqual(workflow);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://api.resumatorapi.com/v1/workflows/workflow_20250128193941_YPNPSVBH26PCAXZX?apikey=mock-jazzhr-key',
	);
	expect(init).toMatchObject({ method: 'GET', redirect: 'manual' });
});

it('uploads applicant files with a base64 JSON field and visibility setting', async () => {
	const fetch = mockFetch(response(200, { id: 'file_new' }));
	await expect(
		setup().files.upload({
			applicant_id: 'applicant_a',
			filename: 'john_smith_resume.pdf',
			file_data: 'JVBERi0xLjcK',
			file_privacy: '30',
		}),
	).resolves.toEqual({ id: 'file_new' });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://api.resumatorapi.com/v1/files?apikey=mock-jazzhr-key',
	);
	expect(init).toMatchObject({
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
	});
	expect(JSON.parse(String(init?.body))).toEqual({
		applicant_id: 'applicant_a',
		filename: 'john_smith_resume.pdf',
		file_data: 'JVBERi0xLjcK',
		file_privacy: '30',
	});
});

it('retains the documented 401 reason without including the request key', async () => {
	mockFetch(response(401, { message: 'Invalid API Key' }));
	const error = await setup()
		.jobs.list({})
		.catch((caught: unknown) => caught);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		message: 'JazzHR 401: Invalid API Key',
	});
	expect(JSON.stringify(error)).not.toContain(key);
});

it('reports an empty 200 read and keeps an empty successful write complete', async () => {
	mockFetch(response(200, undefined), response(202, undefined));
	const api = setup();
	await expect(api.jobs.list({})).rejects.toThrow(
		'JazzHR jobs.list returned an empty response (HTTP 200).',
	);
	await expect(
		api.categories.create({ name: 'Campus recruiting' }),
	).resolves.toEqual({ ok: true, status: 202 });
});

it('keeps a numeric output when the numeric API key has the same value', async () => {
	mockFetch(response(200, [{ number: 42, api_key: '42', ssn: '000-00-0000' }]));
	await expect(setup('42').users.list({})).resolves.toEqual([{ number: 42 }]);
});

it.each(['42', '---'])(
	'redacts a numeric or punctuation-only key when JazzHR echoes it',
	async (value) => {
		mockFetch(response(401, { message: `Invalid API Key [${value}]` }));
		await expect(setup(value).jobs.list({})).rejects.toThrow(
			'JazzHR 401: Invalid API Key [[REDACTED]]',
		);
	},
);

it('retains a provider diagnostic when two optional strings are empty', async () => {
	mockFetch(
		response(400, { message: 'The candidate did not meet the requirements.' }),
	);
	await expect(
		setup().applicants.create({
			first_name: 'Morgan',
			last_name: 'Reed',
			email: 'morgan@example.test',
			coverletter: '',
			address: '',
		}),
	).rejects.toThrow('JazzHR 400: The candidate did not meet the requirements.');
});

it('keeps the enum and vendor host when a provider diagnostic repeats them', async () => {
	mockFetch(
		response(400, {
			message: 'Status open is unavailable. See www.resumatorapi.com.',
		}),
	);
	await expect(
		setup().jobs.list({ status: 'open', title: 'www.resumatorapi.com' }),
	).rejects.toThrow(
		'JazzHR 400: Status open is unavailable. See www.resumatorapi.com.',
	);
});

it('removes credentials from a JSON write response', async () => {
	mockFetch(
		response(201, { access_token: key, message: `created with ${key}` }),
	);
	await expect(
		setup().categories.create({ name: 'Campus recruiting' }),
	).resolves.toEqual({ message: 'created with [REDACTED]' });
});

it('reports a failed successful write response stream with an uncertainty hint', async () => {
	const reply = response(201, {});
	jest.spyOn(reply, 'text').mockRejectedValueOnce(new Error(key));
	mockFetch(reply);
	await expect(
		setup().categories.create({ name: 'Campus recruiting' }),
	).rejects.toThrow(
		'Could not read JazzHR categories.create response (HTTP 201). The write may already have applied.',
	);
});

it.each([
	[
		new Response('<html>Error</html>', { status: 200 }),
		'returned an invalid JSON response (HTTP 200).',
	],
	[
		response(201, []),
		'response did not match its documented shape (HTTP 201).',
	],
	[response(200, undefined), 'returned an empty response (HTTP 200).'],
])(
	'rejects an unconfirmed write with an uncertainty hint',
	async (reply, reason) => {
		const fetch = mockFetch(reply);
		await expect(
			setup().categories.create({ name: 'Campus recruiting' }),
		).rejects.toThrow(
			`JazzHR categories.create ${reason} The write may already have applied.`,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
	},
);

it('redacts a clipped resume echo from JazzHR diagnostics', async () => {
	const attachment = 'QUJD'.repeat(32_768);
	mockFetch(
		response(400, {
			message: `Invalid attachment: ${attachment.slice(0, 200)}`,
		}),
	);
	await expect(
		setup().applicants.create({
			first_name: 'Li',
			last_name: 'Wu',
			email: 'candidate@example.test',
			'base64-resume': attachment,
		}),
	).rejects.toThrow('Invalid attachment: [REDACTED]');
});

it('rejects invalid calendar dates and accepts a large standard-base64 attachment', async () => {
	const args = {
		first_name: 'Li',
		last_name: 'Wu',
		email: 'candidate@example.test',
	};
	const fetch = mockFetch(response(200, { id: 'synthetic' }));
	await expect(
		setup().applicants.create({ ...args, apply_date: '2026-02-30' }),
	).rejects.toThrow('YYYY-MM-DD');
	await expect(
		setup().applicants.create({ ...args, 'base64-resume': 'AAAAA=' }),
	).rejects.toThrow('base64');
	const attachment = 'QUJD'.repeat(1024 * 1024);
	await expect(
		setup().applicants.create({
			...args,
			apply_date: '2024-02-29',
			'base64-resume': attachment,
		}),
	).resolves.toEqual({ id: 'synthetic' });
	expect(fetch).toHaveBeenCalledTimes(1);
	expect(
		JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))['base64-resume'],
	).toHaveLength(attachment.length);
});

it('redacts short personal names from JazzHR diagnostics', async () => {
	mockFetch(response(400, { message: 'Li and Wu could not be processed.' }));
	await expect(
		setup().applicants.create({
			first_name: 'Li',
			last_name: 'Wu',
			email: 'candidate@example.test',
		}),
	).rejects.toThrow('[REDACTED] and [REDACTED] could not be processed.');
});

it('rejects unknown request fields before sending', async () => {
	const fetch = mockFetch();
	await expect(
		setup().jobs.list({ page: 2, typo: 'open' } as { page: number }),
	).rejects.toThrow('1 unknown field');
	expect(fetch).not.toHaveBeenCalled();
});

it('bounds the total 429 wait and preserves Retry-After', async () => {
	const fetch = mockFetch(
		response(429, { message: 'Too Many Requests' }, { 'Retry-After': '3600' }),
	);
	await expect(setup().jobs.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 3_600_000,
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('retries a 429 only after the provider declines the request', async () => {
	const fetch = mockFetch(
		response(429, { message: 'Too Many Requests' }, { 'Retry-After': '0' }),
		response(200, []),
	);
	await expect(setup().jobs.list({})).resolves.toEqual([]);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('sends the remaining documented collection routes and filters', async () => {
	const api = setup();
	const cases = [
		[
			'/v1/applicants/from_apply_date/2025-01-01',
			() => api.applicants.list({ from_apply_date: '2025-01-01' }),
		],
		[
			'/v1/applicants2jobs/rating/5',
			() => api.applications.list({ rating: '5' }),
		],
		['/v1/categories/page/2', () => api.categories.list({ page: 2 })],
		[
			'/v1/categories2applicants/category_id/category_a',
			() => api.categoryMemberships.list({ category_id: 'category_a' }),
		],
		['/v1/contacts/page/2', () => api.contacts.list({ page: 2 })],
		[
			'/v1/files/applicant_id/applicant_a',
			() => api.files.list({ applicant_id: 'applicant_a' }),
		],
		['/v1/hires/page/2', () => api.hires.list({ page: 2 })],
		[
			'/v1/jobs/status/on%20hold/page/2',
			() => api.jobs.list({ status: 'on hold', page: 2 }),
		],
		[
			'/v1/questionnaire_answers/questionnaire_id/questionnaire_a',
			() =>
				api.questionnaireAnswers.list({ questionnaire_id: 'questionnaire_a' }),
		],
		[
			'/v1/questionnaire_questions/questionnaire_id/questionnaire_a',
			() =>
				api.questionnaireQuestions.list({
					questionnaire_id: 'questionnaire_a',
				}),
		],
		['/v1/questionnaires/page/2', () => api.questionnaires.list({ page: 2 })],
		['/v1/tasks/page/2', () => api.tasks.list({ page: 2 })],
		[
			'/v1/users/email/morgan%40example.test',
			() => api.users.list({ email: 'morgan@example.test' }),
		],
		['/v1/workflows/page/2', () => api.workflows.list({ page: 2 })],
	] as const;
	const fetch = mockFetch(...cases.map(() => response(200, [])));
	for (const [, run] of cases) await expect(run()).resolves.toEqual([]);
	expect(
		fetch.mock.calls.map(([url, init]) => [String(url), init?.method]),
	).toEqual(
		cases.map(([path]) => [
			`https://api.resumatorapi.com${path}?apikey=${key}`,
			'GET',
		]),
	);
});

it('sends the remaining documented detail routes with one encoded ID', async () => {
	const api = setup();
	const cases = [
		[
			'/v1/activities/act_a',
			() => api.activities.get({ activity_id: 'act_a' }),
		],
		[
			'/v1/applicants/applicant_a',
			() => api.applicants.get({ applicant_id: 'applicant_a' }),
		],
		[
			'/v1/applicants2jobs/appjob_a',
			() => api.applications.get({ appjob_id: 'appjob_a' }),
		],
		[
			'/v1/categories/category_a',
			() => api.categories.get({ category_id: 'category_a' }),
		],
		[
			'/v1/categories2applicants/pro2cat_a',
			() => api.categoryMemberships.get({ pro2cat_id: 'pro2cat_a' }),
		],
		[
			'/v1/contacts/contact_a',
			() => api.contacts.get({ contact_id: 'contact_a' }),
		],
		['/v1/files/file_a', () => api.files.get({ file_id: 'file_a' })],
		['/v1/jobs/job_a', () => api.jobs.get({ job_id: 'job_a' })],
		[
			'/v1/questionnaires/questionnaire_20250101000000_AAA',
			() =>
				api.questionnaires.get({
					questionnaire_id: 'questionnaire_20250101000000_AAA',
				}),
		],
		['/v1/tasks/task_a', () => api.tasks.get({ task_id: 'task_a' })],
		['/v1/users/usr_a', () => api.users.get({ user_id: 'usr_a' })],
	] as const;
	const answer = { id: 'object_a' };
	const fetch = mockFetch(...cases.map(() => response(200, answer)));
	for (const [, run] of cases) await expect(run()).resolves.toEqual(answer);
	expect(
		fetch.mock.calls.map(([url, init]) => [String(url), init?.method]),
	).toEqual(
		cases.map(([path]) => [
			`https://api.resumatorapi.com${path}?apikey=${key}`,
			'GET',
		]),
	);
});

it('sends the remaining documented write bodies as JSON', async () => {
	const api = setup();
	const applicant = {
		first_name: 'Morgan',
		last_name: 'Reed',
		email: 'morgan@example.test',
	};
	const application = {
		applicant_id: 'applicant_a',
		job_id: 'job_a',
		rating: '5',
	} as const;
	const category = { name: 'Campus recruiting' };
	const membership = { applicant_id: 'applicant_a', category_id: 'category_a' };
	const job = {
		title: 'Support Engineer',
		description: 'Help customers troubleshoot the product.',
		hiring_lead_id: 'usr_a',
		employment_type: '1',
		minimum_experience: '3',
		country: '61',
		workflow_id: workflowId,
		job_status: '2',
	} as const;
	const note = {
		applicant_id: 'applicant_a',
		contents: 'Initial interview completed.',
		security: '30',
	} as const;
	const questionnaire = {
		applicant_id: 'applicant_a',
		questionnaire_id: 'questionnaire_a',
		answer_value_01: 'Yes',
	};
	const cases = [
		['/v1/applicants', applicant, () => api.applicants.create(applicant)],
		[
			'/v1/applicants2jobs',
			application,
			() => api.applications.create(application),
		],
		['/v1/categories', category, () => api.categories.create(category)],
		[
			'/v1/categories2applicants',
			membership,
			() => api.categoryMemberships.create(membership),
		],
		['/v1/jobs', job, () => api.jobs.create(job)],
		['/v1/notes', note, () => api.notes.create(note)],
		[
			'/v1/questionnaire_answers',
			questionnaire,
			() => api.questionnaireAnswers.create(questionnaire),
		],
	] as const;
	const fetch = mockFetch(...cases.map(() => response(200, 'created')));
	for (const [, , run] of cases)
		await expect(run()).resolves.toEqual('created');
	expect(
		fetch.mock.calls.map(([url, init]) => [
			String(url),
			init?.method,
			JSON.parse(String(init?.body)),
		]),
	).toEqual(
		cases.map(([path, body]) => [
			`https://api.resumatorapi.com${path}?apikey=${key}`,
			'POST',
			body,
		]),
	);
});
