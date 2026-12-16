import { createCorsair } from 'corsair/core';
import { leapsome } from './index';
import { vendorError } from './privacy';

const goalId = '58d55e3ffdc2eb20547edd0a';
const resultId = '58d55e3ffdc2eb20547edd0b';
const userId = '58d55e3ffdc2eb20547edd0c';

function api(key: string) {
	return createCorsair({ plugins: [leapsome({ key })] }).leapsome.api;
}

function token(value: string) {
	return Response.json({ token: value, expiresIn: 18_000 });
}

function reply(...responses: Response[]) {
	const fetch = jest.spyOn(globalThis, 'fetch');
	for (const response of responses) fetch.mockResolvedValueOnce(response);
	fetch.mockImplementation(async () => {
		throw new Error('Unexpected Leapsome test request');
	});
	return fetch;
}

afterEach(() => jest.restoreAllMocks());

it('exchanges the stored secret in a JSON POST and reuses the JWT for cursor paging', async () => {
	const first = {
		meta: {
			count: 1,
			cursor: goalId,
			nextPage: 'https://api.leapsome.com/v1/goals?cursor=' + goalId,
		},
		data: [{ id: goalId }],
	};
	const second = { meta: { count: 0, cursor: null, nextPage: null }, data: [] };
	const fetch = reply(
		token('opaque-token-one'),
		Response.json(first),
		Response.json(second),
	);
	const goals = api('fixture-paging-secret').goals;
	await expect(goals.list({ limit: 1 })).resolves.toEqual(first);
	await expect(goals.list({ cursor: goalId, limit: 1 })).resolves.toEqual(
		second,
	);
	expect(
		fetch.mock.calls.map(([url, init]) => [String(url), init?.method]),
	).toEqual([
		['https://api.leapsome.com/v1/token', 'POST'],
		['https://api.leapsome.com/v1/goals?limit=1', 'GET'],
		['https://api.leapsome.com/v1/goals?limit=1&cursor=' + goalId, 'GET'],
	]);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		secret: 'fixture-paging-secret',
	});
	expect(fetch.mock.calls[2]?.[1]?.headers).toMatchObject({
		Authorization: 'Bearer opaque-token-one',
	});
});

it('refreshes a 401 read once and updates the cache for subsequent reads', async () => {
	const fetch = reply(
		token('expired-jwt'),
		Response.json({ message: 'Expired JWT' }, { status: 401 }),
		token('renewed-jwt'),
		Response.json({ data: [] }),
		Response.json({ data: [] }),
	);
	const employees = api('fixture-refresh-secret').employees;
	await expect(employees.list({})).resolves.toEqual({ data: [] });
	await expect(employees.list({})).resolves.toEqual({ data: [] });
	expect(
		fetch.mock.calls.filter(([url]) => String(url).endsWith('/v1/token')),
	).toHaveLength(2);
	expect(fetch.mock.calls[4]?.[1]?.headers).toMatchObject({
		Authorization: 'Bearer renewed-jwt',
	});
});

it('invalidates a JWT after a write 401 without repeating that write', async () => {
	const fetch = reply(
		token('stale-write-jwt'),
		Response.json({ message: 'JWT expired' }, { status: 401 }),
		token('new-write-jwt'),
		Response.json({ data: [] }),
	);
	const client = api('fixture-write-secret');
	const patch = {
		goalId,
		keyResultId: resultId,
		metric: { type: 'numerical', start: 0, end: 100, current: 40 },
	} as const;
	await expect(client.keyResults.update(patch)).rejects.toMatchObject({
		status: 401,
		message: 'Leapsome 401: JWT expired',
	});
	expect(fetch.mock.calls).toHaveLength(2);
	const [url, request] = fetch.mock.calls[1] ?? [];
	expect(String(url)).toBe(
		`https://api.leapsome.com/v1/goals/${goalId}/key-results/${resultId}`,
	);
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual({ metric: patch.metric });
	await expect(client.employees.list({})).resolves.toEqual({ data: [] });
	expect(fetch.mock.calls[3]?.[1]?.headers).toMatchObject({
		Authorization: 'Bearer new-write-jwt',
	});
});

it('uploads the document file with its category in a multipart POST', async () => {
	const fetch = reply(
		token('document-jwt'),
		Response.json({ id: resultId }, { status: 201 }),
	);
	await api('fixture-upload-secret').documents.upload({
		userId,
		category: goalId,
		file: {
			base64: 'JVBERi0xLjcK',
			filename: 'review.pdf',
			contentType: 'application/pdf',
		},
		description: 'Annual performance review for 2024',
	});
	const [url, request] = fetch.mock.calls[1] ?? [];
	expect(String(url)).toBe(
		`https://api.leapsome.com/v1/users/${userId}/documents`,
	);
	expect(request?.method).toBe('POST');
	const form = request?.body as FormData;
	expect(form.get('category')).toBe(goalId);
	expect(form.get('description')).toBe('Annual performance review for 2024');
	expect(await (form.get('file') as Blob).text()).toBe('%PDF-1.7\n');
});

it('preserves the Idempotency-Key header on a recruiting application', async () => {
	const fetch = reply(
		token('recruiting-jwt'),
		Response.json({ id: resultId }, { status: 201 }),
	);
	const args = {
		jobId: goalId,
		sourceId: userId,
		firstName: 'Morgan',
		lastName: 'Reed',
		email: 'morgan@example.test',
		notifyCandidate: false,
	};
	await api('fixture-recruiting-secret').recruitingApplications.create({
		...args,
		idempotencyKey: 'app-2026-08-28',
	});
	const [url, request] = fetch.mock.calls[1] ?? [];
	expect(String(url)).toBe(
		'https://api.leapsome.com/v1/recruiting/applications',
	);
	expect(request).toMatchObject({
		method: 'POST',
		headers: { 'Idempotency-Key': 'app-2026-08-28' },
	});
	expect(JSON.parse(String(request?.body))).toEqual(args);
});

it.each(['15', '---'])(
	'scrubs a digit or punctuation-only auth secret without changing the numeric response',
	async (key) => {
		reply(
			token('temporary-jwt'),
			Response.json({ message: `Invalid value [${key}]` }, { status: 400 }),
			Response.json({ data: [], meta: { totalCount: 15 } }),
		);
		const employees = api(key).employees;
		await expect(employees.list({})).rejects.toThrow(
			'Invalid value [[REDACTED]]',
		);
		await expect(employees.list({})).resolves.toEqual({
			data: [],
			meta: { totalCount: 15 },
		});
	},
);

it('reports empty reads and malformed write responses', async () => {
	reply(
		token('receipt-jwt'),
		new Response(null, { status: 200 }),
		Response.json([{ accessToken: 'mock-provider-secret' }], { status: 200 }),
	);
	const client = api('fixture-receipt-secret');
	await expect(client.employees.list({})).rejects.toThrow(
		'returned an empty response (HTTP 200)',
	);
	await expect(
		client.keyResults.update({
			goalId,
			keyResultId: resultId,
			name: 'Customer retention',
		}),
	).rejects.toThrow('HTTP 200). The write may already have applied.');
});

it('preserves the reason when both a secret-named field and an ordinary field are empty', () => {
	const error = vendorError(
		{ message: 'Missing request data.' },
		'mock-secret',
		'keyResults.update',
		{
			method: 'POST',
			path: '/v1/goals/{goalId}/key-results/{keyResultId}',
			query: {},
			pathParameters: { goalId, keyResultId: resultId },
			body: { secret: '', name: '' },
		},
		400,
	);
	expect(error.message).toBe('Missing request data.');
});

it('creates a recruiting application and attaches its résumé in the same multipart request', async () => {
	const fetch = reply(
		token('multipart-recruiting-jwt'),
		Response.json({ id: resultId }, { status: 201 }),
	);
	await api(
		'fixture-multipart-recruiting-secret',
	).recruitingApplications.create({
		jobId: goalId,
		sourceId: userId,
		firstName: 'Morgan',
		lastName: 'Reed',
		email: 'morgan@example.test',
		resume: {
			base64: 'JVBERi0xLjcK',
			filename: 'resume.pdf',
			contentType: 'application/pdf',
		},
	});
	const [url, request] = fetch.mock.calls[1] ?? [];
	expect(String(url)).toBe(
		'https://api.leapsome.com/v1/recruiting/applications',
	);
	const form = request?.body as FormData;
	expect(form.get('jobId')).toBe(goalId);
	expect(form.get('email')).toBe('morgan@example.test');
	expect(await (form.get('resume') as Blob).text()).toBe('%PDF-1.7\n');
});

it('honors a short rate limit during token exchange', async () => {
	const mock = reply(
		Response.json(
			{ message: 'rate limited' },
			{ status: 429, headers: { 'Retry-After': '0' } },
		),
		token('fixture-retry-token'),
		Response.json({ data: [] }),
	);
	await expect(
		api('fixture-token-retry-secret').employees.list({}),
	).resolves.toEqual({ data: [] });
	expect(mock).toHaveBeenCalledTimes(3);
});

it('requires candidate filters and an actual update field before exchange', async () => {
	const mock = reply();
	const candidate = api('fixture-criteria-secret').recruitingCandidates;
	await expect(candidate.list({ page: 2 })).rejects.toThrow(
		'Supply email or updatedAfter',
	);
	await expect(
		candidate.update({
			candidateId: goalId,
			idempotencyKey: 'fixture-idempotency',
		}),
	).rejects.toThrow('Supply at least one candidate field');
	expect(mock).not.toHaveBeenCalled();
});

it('redacts short candidate names and filenames echoed by multipart errors', async () => {
	reply(
		token('fixture-form-privacy-token'),
		Response.json(
			{
				message: 'Invalid firstName: Al. File synthetic-resume.pdf rejected.',
			},
			{ status: 400 },
		),
	);
	const result = api(
		'fixture-form-privacy-secret',
	).recruitingApplications.create({
		jobId: goalId,
		sourceId: userId,
		firstName: 'Al',
		lastName: 'Lee',
		email: 'synthetic@example.test',
		resume: {
			base64: 'JVBERi0xLjcK',
			filename: 'synthetic-resume.pdf',
			contentType: 'application/pdf',
		},
	});
	await expect(result).rejects.toThrow(
		'Invalid firstName: [REDACTED]. File [REDACTED] rejected.',
	);
});

it('redacts a clipped candidate field echoed in a provider error', async () => {
	const currentCompany = 'Synthetic confidential employer. '.repeat(12);
	const fetch = reply(
		token('fixture-clipped-echo-token'),
		Response.json(
			{
				message: `Invalid candidate employer: ${currentCompany.slice(0, 42)}...`,
			},
			{ status: 422 },
		),
	);
	await expect(
		api('fixture-clipped-echo-key').recruitingCandidates.update({
			candidateId: goalId,
			currentCompany,
		}),
	).rejects.toThrow('Invalid candidate employer: [REDACTED]...');
	expect(fetch).toHaveBeenCalledTimes(2);
});
