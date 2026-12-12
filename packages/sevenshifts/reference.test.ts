import { createCorsair } from 'corsair/core';
import { sevenshifts } from './index';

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

it('reports an empty 200 read but returns the HTTP status of a completed write', async () => {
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
	).resolves.toEqual({ ok: true, status: 201, response: [{}] });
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
