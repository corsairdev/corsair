import { createCorsair } from 'corsair/core';
import { sevenshifts } from './index';
import { vendorError } from './privacy';

const key = 'mock-sevenshifts-token';

function api(token = key) {
	return createCorsair({ plugins: [sevenshifts({ key: token })] }).sevenshifts
		.api;
}

function reply(...responses: Response[]) {
	const fetch = jest.spyOn(globalThis, 'fetch');
	for (const response of responses) fetch.mockResolvedValueOnce(response);
	fetch.mockImplementation(async () => {
		throw new Error('Unexpected 7shifts test request');
	});
	return fetch;
}

afterEach(() => jest.restoreAllMocks());

it('follows meta.cursor.next and preserves comma-separated shift IDs', async () => {
	const first = {
		data: [{ id: 123 }],
		meta: { cursor: { next: 'next-page' } },
	};
	const second = { data: [], meta: { cursor: { next: null } } };
	const fetch = reply(Response.json(first), Response.json(second));
	const shifts = api().shifts;
	await expect(
		shifts.list({ company_id: 1234, shift_ids: [123, 231] }),
	).resolves.toEqual(first);
	await expect(
		shifts.list({
			company_id: 1234,
			shift_ids: [123, 231],
			cursor: first.meta.cursor.next,
		}),
	).resolves.toEqual(second);
	expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
		'https://api.7shifts.com/v2/company/1234/shifts?shift_ids=123%2C231',
		'https://api.7shifts.com/v2/company/1234/shifts?cursor=next-page&shift_ids=123%2C231',
	]);
	expect(fetch.mock.calls[0]?.[1]).toMatchObject({
		method: 'GET',
		headers: {
			Authorization: 'Bearer mock-sevenshifts-token',
			'x-api-version': '2026-01-01',
		},
	});
});

it('sends projected sales overrides as the documented bare array', async () => {
	const fetch = reply(new Response(null, { status: 204 }));
	const row = {
		start: '2020-12-30T20:00:00Z',
		end: '2020-12-30T20:15:00Z',
		value: 1200,
	};
	await expect(
		api().forecastIntervals.createMany({
			company_id: 1234,
			location_id: 555,
			overrides: [row],
		}),
	).resolves.toEqual({ success: true });
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://api.7shifts.com/v2/company/1234/locations/555/forecast_overrides_intervals',
	);
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual([row]);
});

it('includes the same company ID in the task tag route and JSON body', async () => {
	const fetch = reply(new Response(null, { status: 204 }));
	const tags = [{ user_id: 555, task_id: 231 }];
	await expect(
		api().taskTags.create({ company_id: 1234, tags }),
	).resolves.toEqual({ success: true });
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.7shifts.com/v2/company/1234/task_tags');
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual({ company_id: 1234, tags });
});

it('deletes the specified shift and accepts its 204', async () => {
	const fetch = reply(new Response(null, { status: 204 }));
	await expect(
		api().shifts.delete({ company_id: 1234, shift_id: 231 }),
	).resolves.toEqual({ success: true });
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://api.7shifts.com/v2/company/1234/shifts/231',
	);
	expect(request?.method).toBe('DELETE');
});

it('preserves the vendor error code and leaves empty punch codes and notes out of echo scanning', async () => {
	reply(
		Response.json(
			{ status: 'error', message: 'Invalid user', error: 'invalid_id' },
			{ status: 400 },
		),
	);
	await expect(
		api().users.update({
			company_id: 1234,
			identifier: 555,
			punch_id: '',
			notes: '',
		}),
	).rejects.toMatchObject({
		status: 400,
		message: '7shifts 400: Invalid user (invalid_id)',
	});
});

it.each(['555', '---'])(
	'redacts a digit or punctuation-only token without altering ID fields',
	async (token) => {
		reply(
			Response.json(
				{
					status: 'error',
					message: `Invalid token [${token}]`,
					error: 'unauthorized',
				},
				{ status: 401 },
			),
			Response.json({
				object: 'companies',
				data: [{ id: 555, meta: { api_key: '555' } }],
			}),
		);
		await expect(api(token).companies.list({})).rejects.toThrow(
			'Invalid token [[REDACTED]] (unauthorized)',
		);
		await expect(api(token).companies.list({})).resolves.toEqual({
			object: 'companies',
			data: [{ id: 555, meta: {} }],
		});
	},
);

it('reports an empty 200 read and rejects a malformed write response', async () => {
	reply(
		new Response(null, { status: 200 }),
		Response.json([{ api_key: key }], { status: 201 }),
	);
	await expect(api().companies.list({})).rejects.toThrow(
		'returned an empty response (HTTP 200)',
	);
	await expect(
		api().locations.create({
			company_id: 1234,
			name: 'Downtown',
			country: 'US',
		}),
	).rejects.toThrow('HTTP 201). The write may already have applied.');
});

it('keeps Retry-After and skips a rate-limit wait longer than 60 seconds', async () => {
	const fetch = reply(
		Response.json(
			{ status: 'error', message: 'Too Many Requests' },
			{
				status: 429,
				headers: { 'Retry-After': '120' },
			},
		),
	);
	await expect(api().companies.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 120_000,
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('reports interrupted response bodies even for operations with a documented empty response', async () => {
	reply(
		new Response(
			new ReadableStream({
				start(controller) {
					controller.error(new Error(key));
				},
			}),
			{ status: 200 },
		),
	);
	await expect(
		api().roles.delete({ company_id: 1, role_id: 2 }),
	).rejects.toThrow(
		'Could not read the 7shifts response (HTTP 200). The write may already have applied.',
	);
});

it('keeps explicit null distinct from an omitted deleted filter', async () => {
	const fetch = reply(Response.json({ data: [] }), Response.json({ data: [] }));
	await api().timePunches.list({ company_id: 1, deleted: null });
	await api().timePunches.list({ company_id: 1 });
	expect(
		new URL(String(fetch.mock.calls[0]?.[0])).searchParams.get('deleted'),
	).toBe('null');
	expect(
		new URL(String(fetch.mock.calls[1]?.[0])).searchParams.has('deleted'),
	).toBe(false);
});

it('validates sort lists without backtracking on long invalid inputs', async () => {
	const fetch = reply(Response.json({ data: [] }));
	await api().timePunches.list({
		company_id: 1,
		sort_by: 'location.desc,user_id.asc',
	});
	await expect(
		api().timePunches.list({
			company_id: 1,
			sort_by: `${'a'.repeat(80_000)}!`,
		}),
	).rejects.toThrow('Invalid input');
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('redacts a short name and preserves the redaction of an echoed long private note', async () => {
	const note = 'Private staff note. '.repeat(1300);
	reply(
		Response.json({ message: 'Invalid first name: Li' }, { status: 400 }),
		Response.json(
			{ message: `Invalid private note: ${note}` },
			{ status: 400 },
		),
	);
	await expect(
		api().users.update({ company_id: 1, identifier: 2, first_name: 'Li' }),
	).rejects.toThrow('Invalid first name: [REDACTED]');
	await expect(
		api().timePunches.update({
			company_id: 1,
			time_punch_id: 2,
			notes: note,
			breaks: [],
		}),
	).rejects.toThrow('Invalid private note: [REDACTED]');
});

it('bounds redaction work when a long submitted string has many overlapping prefixes', async () => {
	const message = `${'a'.repeat(16_000)}b`;
	const fetch = reply(
		Response.json({ message: `${'a'.repeat(80_000)}c` }, { status: 400 }),
	);
	await expect(
		api().logBookComments.create({ company_id: 1, log_book_id: 2, message }),
	).rejects.toThrow('7shifts 400');
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('redacts a clipped private note when the error itself fits the diagnostic budget', async () => {
	const note = 'Synthetic private staff note. '.repeat(750);
	const fetch = reply(
		Response.json(
			{ message: `Invalid private note: ${note.slice(0, 200)}...` },
			{ status: 400 },
		),
	);
	await expect(
		api().timePunches.update({ company_id: 1, time_punch_id: 2, notes: note }),
	).rejects.toThrow('Invalid private note: [REDACTED]...');
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('redacts a short echo clipped by the local diagnostic limit', async () => {
	const message = 'Hidden note'.padEnd(16_371, 'x');
	reply(Response.json({ message: `${message} | ${message}` }, { status: 400 }));
	await expect(
		api().logBookComments.create({ company_id: 1, log_book_id: 2, message }),
	).rejects.toThrow('7shifts 400: [REDACTED] | [REDACTED]');
});

it('keeps an opaque string identifier and strips a credential field', async () => {
	reply(
		Response.json({
			object: 'companies',
			data: [{ id: 555, opaqueId: key, api_key: key }],
		}),
	);
	await expect(api().companies.list({})).resolves.toEqual({
		object: 'companies',
		data: [{ id: 555, opaqueId: key }],
	});
});

it('scrubs an 80k response diagnostic without an email marker in linear time', () => {
	const value = 'x'.repeat(16_000);
	const start = performance.now();
	const result = vendorError(
		{ message: 'x'.repeat(80_000) },
		key,
		'logBookComments.create',
		{
			method: 'POST',
			path: '/v2/company/{company_id}/log_book_comments',
			pathParameters: { company_id: '1' },
			query: {},
			body: { message: value },
		},
		400,
	);
	expect(performance.now() - start).toBeLessThan(1_000);
	expect(result.message).toBe('[REDACTED]');
});

it('returns user identifiers and removes employee clock-in codes from user responses', async () => {
	reply(
		Response.json({
			data: { id: 55, employee_id: 'synthetic-employee', punch_id: '1234' },
		}),
	);
	await expect(
		api().users.get({ company_id: 1, identifier: '55' }),
	).resolves.toEqual({
		data: { id: 55, employee_id: 'synthetic-employee' },
	});
});
