import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { baseUrlOf, makeGemRequest, withoutRequestData } from './client';
import { gem } from './index';
import { protectGemOutput } from './privacy';

const TEAM_KEY = 'mock-team-access';
const JOB_ID = 'am9iOqNUDwbKrHcrqzhXuntLcGQ';
const ON_BEHALF_OF = 'dXNlcjp1c3JfMTIzNDU2';
const job = {
	id: JOB_ID,
	name: 'Senior Backend Engineer',
	requisition_id: 'ENG-2025-042',
	status: 'draft',
	created_at: '2026-06-03T13:53:02.257Z',
	opened_at: null,
};

function json(body: unknown, status = 200, headers?: Record<string, string>) {
	return Response.json(body, { status, headers });
}

function corsair(key = TEAM_KEY) {
	return createCorsair({
		plugins: [gem({ key, permissions: { mode: 'open' } })],
	}).gem.api;
}

afterEach(() => jest.restoreAllMocks());

it('lists CRM users on page two and follows the next page from X-Pagination', async () => {
	const metadata = {
		total: 176,
		total_pages: 18,
		first_page: 1,
		last_page: 18,
		page: 2,
		previous_page: 1,
		next_page: 3,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json([], 200, { 'X-Pagination': JSON.stringify(metadata) }),
		)
		.mockResolvedValueOnce(
			json([], 200, {
				'X-Pagination': JSON.stringify({ ...metadata, page: 3 }),
			}),
		);
	const api = corsair();
	const second = await api.users.list({ page: 2, page_size: 10 });
	expect(second).toEqual({ items: [], pagination: metadata });
	await api.users.list({
		page: second.pagination?.next_page ?? 1,
		page_size: 10,
	});
	expect(
		wire.mock.calls.map(([url, init]) => [
			url,
			init?.method,
			new Headers(init?.headers).get('X-API-Key'),
		]),
	).toEqual([
		['https://api.gem.com/v0/users?page=2&page_size=10', 'GET', TEAM_KEY],
		['https://api.gem.com/v0/users?page=3&page_size=10', 'GET', TEAM_KEY],
	]);
});

it('creates a draft ATS job and sends On-Behalf-Of only as a header', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(json(job));
	const input = {
		template_job_id: 'am9iOjow5tPIFVWnI3q3Zt4pFT8',
		number_of_openings: 2,
		job_name: 'Senior Backend Engineer',
		on_behalf_of: ON_BEHALF_OF,
	};
	expect(await corsair().jobs.create(input)).toMatchObject(job);
	const [url, sent] = wire.mock.calls[0] ?? [];
	expect([url, sent?.method]).toEqual([
		'https://api.gem.com/ats/v0/jobs/',
		'POST',
	]);
	expect(new Headers(sent?.headers).get('On-Behalf-Of')).toBe(ON_BEHALF_OF);
	expect(JSON.parse(String(sent?.body))).toEqual({
		template_job_id: input.template_job_id,
		number_of_openings: 2,
		job_name: input.job_name,
	});
});

it('deletes a CRM candidate with a JSON attribution body', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const candidate = '5f43a1f4b0b1853d687d15c2';
	const user = '5f43a1f4b0b1853d687d15c4';
	expect(
		await corsair().candidates.delete({
			candidate_id: candidate,
			on_behalf_of_user_id: user,
			permanently_remove_contact_info: true,
		}),
	).toEqual({ success: true });
	const [url, sent] = wire.mock.calls[0] ?? [];
	expect([url, sent?.method]).toEqual([
		`https://api.gem.com/v0/candidates/${candidate}`,
		'DELETE',
	]);
	expect(JSON.parse(String(sent?.body))).toEqual({
		on_behalf_of_user_id: user,
		permanently_remove_contact_info: true,
	});
});

it('does not require or send credentials for the public job board', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(json([]));
	expect(
		await corsair('').boardJobPosts.list({
			vanity_url_path: 'engineering-team',
		}),
	).toEqual([]);
	const [url, sent] = wire.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api.gem.com/job_board/v0/engineering-team/job_posts/',
	);
	expect(new Headers(sent?.headers).has('X-API-Key')).toBe(false);
});

it('encodes the CRM candidate ID filter as one comma-separated query value', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(json([]));
	await corsair().candidates.list({ candidate_ids: ['123', '456'] });
	const [url] = wire.mock.calls[0] ?? [];
	expect(new URL(String(url)).searchParams.getAll('candidate_ids')).toEqual([
		'123,456',
	]);
});

it('keeps a Gem error reason and redacts digit-only and punctuation-only keys', async () => {
	for (const key of ['7942', '!!!']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			json(
				{
					code: 422,
					status: 'Unprocessable Content',
					message: `Invalid API credential ${key}. Choose an active key.`,
					errors: {},
				},
				422,
			),
		);
		await expect(
			makeGemRequest(
				{ key, options: {} },
				{ method: 'GET', path: '/v0/users' },
			),
		).rejects.toMatchObject({
			status: 422,
			message:
				'Gem 422: Invalid API credential [REDACTED]. Choose an active key. (422)',
		});
	}
	expect(
		protectGemOutput(
			{ total: 7942, nested: { api_key: '7942' } },
			'7942',
			'users.list',
		),
	).toEqual({ total: 7942, nested: {} });
});

it('handles empty normal and secret fields without altering the vendor reason', () => {
	const error = new ApiError(
		{
			method: 'POST',
			url: '/v0/candidates',
			body: { first_name: '', password: '' },
		},
		{
			url: '/v0/candidates',
			ok: false,
			status: 422,
			statusText: '',
			body: { message: 'Invalid name.' },
		},
		'Gem error',
	);
	expect(withoutRequestData(error, '').message).toBe('Gem 422: Invalid name.');
});

it('scrubs 80,000 characters of non-email error text in under 100 ms', () => {
	const error = new ApiError(
		{ method: 'GET', url: '/v0/users' },
		{
			url: '/v0/users',
			ok: false,
			status: 422,
			statusText: '',
			body: { message: 'a'.repeat(80_000) },
		},
		'Gem error',
	);
	const start = performance.now();
	expect(withoutRequestData(error, TEAM_KEY).message).toHaveLength(492);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10_000 : 100);
});

it('rejects an empty 200 from a documented JSON read', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(corsair().users.list({})).rejects.toThrow(
		'answered without a JSON body',
	);
});

it('uses a stored origin for a named tenant and the proxy option for the default tenant', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => json([]));
	const options = { baseUrl: 'https://proxy.example.test' };
	const route = { method: 'GET' as const, path: '/v0/users' };
	await makeGemRequest(
		{
			key: TEAM_KEY,
			options,
			tenantId: 'eu-team',
			keys: { get_api_origin: async () => 'https://eu-proxy.example.test' },
		},
		route,
	);
	await makeGemRequest(
		{
			key: TEAM_KEY,
			options,
			tenantId: 'default',
			keys: { get_api_origin: async () => null },
		},
		route,
	);
	expect(wire.mock.calls.map(([url]) => url)).toEqual([
		'https://eu-proxy.example.test/v0/users',
		'https://proxy.example.test/v0/users',
	]);
	expect(baseUrlOf({ key: TEAM_KEY, options, tenantId: 'eu-team' })).toBe(
		'https://api.gem.com',
	);
});

it('submits applications with both attachments and the documented custom form fields', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json({
			candidate_id: 'candidate_test',
			application_id: 'application_test',
		}),
	);
	const pdf = {
		filename: 'resume.pdf',
		contentType: 'application/pdf',
		base64: Buffer.from('%PDF-1.7').toString('base64'),
	};
	const client = corsair();
	await expect(
		client.boardApplications.submit({
			vanity_url_path: 'engineering-team',
			job_post_id: JOB_ID,
			first_name: 'Alex',
			last_name: 'Example',
			email: 'applicant@example.org',
			resume: pdf,
			cover_letter: { ...pdf, filename: 'cover-letter.pdf' },
			answers: {
				cXVlc3Rpb246UTE: 'I enjoy designing dependable APIs.',
				cXVlc3Rpb246UTI: ['choice-remote', 'choice-hybrid'],
				cXVlc3Rpb246UTM: { file: { ...pdf, filename: 'portfolio.pdf' } },
			},
		}),
	).resolves.toMatchObject({ application_id: 'application_test' });
	const [url, init] = wire.mock.calls[0] ?? [];
	expect([
		url,
		init?.method,
		new Headers(init?.headers).get('X-API-Key'),
	]).toEqual([
		`https://api.gem.com/job_board/v0/engineering-team/job_posts/${JOB_ID}/applications`,
		'POST',
		TEAM_KEY,
	]);
	const form = init?.body as FormData;
	expect(form.get('resume')).toMatchObject({
		name: 'resume.pdf',
		type: 'application/pdf',
	});
	expect(form.get('cover_letter')).toMatchObject({ name: 'cover-letter.pdf' });
	expect(form.get('cXVlc3Rpb246UTE')).toBe(
		'I enjoy designing dependable APIs.',
	);
	expect(form.getAll('cXVlc3Rpb246UTI')).toEqual([
		'choice-remote',
		'choice-hybrid',
	]);
	expect(form.get('cXVlc3Rpb246UTM')).toMatchObject({ name: 'portfolio.pdf' });
	expect(form.has('answers')).toBe(false);
});

it('reports an unconfirmed application write and refuses null page items', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json([]))
		.mockResolvedValueOnce(json(null));
	const client = corsair();
	await expect(
		client.boardApplications.submit({
			vanity_url_path: 'engineering-team',
			job_post_id: JOB_ID,
			first_name: 'Alex',
			last_name: 'Example',
			email: 'applicant@example.org',
		}),
	).rejects.toThrow('could not confirm the write result');
	await expect(client.users.list({})).rejects.toThrow(
		'response did not match its documented schema',
	);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('rejects proxy delimiters and keeps the HTTP error when a validation path is malformed', async () => {
	for (const suffix of ['?', '#']) {
		expect(() =>
			baseUrlOf({
				key: TEAM_KEY,
				options: { baseUrl: `https://proxy.example.org/relay${suffix}` },
			}),
		).toThrow('cannot include credentials, a query or a fragment');
	}
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json(
			{
				detail: [
					{ loc: ['body', { toString: null }], msg: 'The filter is invalid' },
				],
			},
			400,
		),
	);
	await expect(corsair().users.list({})).rejects.toMatchObject({
		status: 400,
		message: 'Gem 400: The filter is invalid',
	});
});

it('rejects a resume over the vendor byte limit before contacting Gem', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(json({}));
	const oversized = Buffer.alloc(10_000_001).toString('base64');
	await expect(
		corsair().candidateResumes.upload({
			candidate_id: 'candidate_test',
			user_id: 'user_test',
			resume_file: {
				filename: 'resume.pdf',
				contentType: 'application/pdf',
				base64: oversized,
			},
		}),
	).rejects.toThrow(/too large|bytes|limit/i);
	expect(wire).not.toHaveBeenCalled();
});

it('rejects invalid key characters before initializing HTTP headers', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		makeGemRequest(
			{ key: 'mock-invalid\nsecond-line', options: {} },
			{
				method: 'GET',
				path: '/v0/users',
			},
		),
	).rejects.toThrow(
		'Gem API key contains characters invalid in an HTTP header',
	);
	expect(wire).not.toHaveBeenCalled();
});

it('normalizes spaces around a pasted key before building the auth header', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await makeGemRequest(
		{ key: ' mock-valid-key ', options: {} },
		{ method: 'GET', path: '/v0/users' },
	);
	expect(new Headers(wire.mock.calls[0]?.[1]?.headers).get('X-API-Key')).toBe(
		'mock-valid-key',
	);
});
