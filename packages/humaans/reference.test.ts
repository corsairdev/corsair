import { createCorsair } from 'corsair/core';
import documented from './documented-responses.json';
import { getHumaansOutputSchema } from './endpoints';
import { humaans } from './index';

function api(key = 'mock-humaans-key') {
	return createCorsair({ plugins: [humaans({ key })] }).humaans.api;
}

function reply(...responses: Response[]) {
	const fetch = jest.spyOn(globalThis, 'fetch');
	for (const response of responses) fetch.mockResolvedValueOnce(response);
	fetch.mockImplementation(async () => {
		throw new Error('Unexpected Humaans test request');
	});
	return fetch;
}

afterEach(() => jest.restoreAllMocks());

it.each(Object.entries(documented))(
	'parses the published response for %s',
	(id, response) => {
		expect(getHumaansOutputSchema(id).safeParse(response).success).toBe(true);
	},
);

it('sends offset, sort and multi-status filters in the published bracket notation', async () => {
	const fetch = reply(
		Response.json({
			total: 1,
			skip: 0,
			limit: 1,
			data: [{ id: 'VMB1yzL5uL8VvNNCJc9rykJz' }],
		}),
		Response.json({ total: 1, skip: 1, limit: 1, data: [] }),
	);
	const people = api().people;
	const filter = {
		status: { $in: ['active', 'offboarded'] },
		$sort: { updatedAt: 1 },
		$limit: 1,
	};
	await expect(people.list(filter)).resolves.toMatchObject({
		total: 1,
		data: [{ id: 'VMB1yzL5uL8VvNNCJc9rykJz' }],
	});
	await expect(people.list({ ...filter, $skip: 1 })).resolves.toMatchObject({
		skip: 1,
		data: [],
	});
	const [url, request] = fetch.mock.calls[0] ?? [];
	const target = new URL(String(url));
	expect(target.origin + target.pathname).toBe(
		'https://app.humaans.io/api/people',
	);
	expect(target.searchParams.getAll('status[$in]')).toEqual([
		'active',
		'offboarded',
	]);
	expect(target.searchParams.get('$sort[updatedAt]')).toBe('1');
	expect(
		new URL(String(fetch.mock.calls[1]?.[0])).searchParams.get('$skip'),
	).toBe('1');
	expect(request).toMatchObject({
		method: 'GET',
		headers: { Authorization: 'Bearer mock-humaans-key' },
	});
});

it('posts the documented webhook draft and strips the signing secret from its reply', async () => {
	const fetch = reply(
		Response.json({
			id: '2ehafnPohpOY49mlQx0i3SHL',
			name: 'Payroll integration',
			prodEndpointSignature: 'mock-signer',
		}),
	);
	await expect(
		api().webhooks.create({ name: 'Payroll integration' }),
	).resolves.toEqual({
		id: '2ehafnPohpOY49mlQx0i3SHL',
		name: 'Payroll integration',
	});
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://app.humaans.io/api/webhooks');
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual({
		name: 'Payroll integration',
	});
});

it('deletes the selected employee and returns its deletion acknowledgement', async () => {
	const id = 'VMB1yzL5uL8VvNNCJc9rykJz';
	const fetch = reply(Response.json({ id, deleted: true }));
	await expect(api().people.delete({ id })).resolves.toEqual({
		id,
		deleted: true,
	});
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		'https://app.humaans.io/api/people/VMB1yzL5uL8VvNNCJc9rykJz',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

it('preserves the validation name and reason for empty optional and protected fields', async () => {
	reply(
		Response.json(
			{
				code: 422,
				name: 'ValidationError',
				message: 'The request parameters are invalid',
			},
			{ status: 422 },
		),
	);
	await expect(
		api().people.update({ id: 'VMB1yzL5uL8VvNNCJc9rykJz', taxId: '', bio: '' }),
	).rejects.toThrow(
		'Humaans 422: The request parameters are invalid (ValidationError)',
	);
});

it.each(['100', '---'])(
	'redacts the credential in errors while leaving numeric output intact',
	async (key) => {
		reply(
			Response.json(
				{
					code: 401,
					name: 'NotAuthenticated',
					message: `Invalid token [${key}]`,
				},
				{ status: 401 },
			),
			Response.json({
				total: 100,
				limit: 100,
				skip: 0,
				data: [{ id: 'x', calendarFeedToken: 'mock-feed' }],
			}),
		);
		await expect(api(key).people.list({})).rejects.toThrow(
			'Invalid token [[REDACTED]] (NotAuthenticated)',
		);
		await expect(api(key).people.list({})).resolves.toEqual({
			total: 100,
			limit: 100,
			skip: 0,
			data: [{ id: 'x' }],
		});
	},
);

it('refuses a bodyless read and returns the validated record from a successful write', async () => {
	reply(
		new Response(null, { status: 200 }),
		Response.json(
			{ id: 'synthetic', password: 'mock-credential' },
			{ status: 201 },
		),
	);
	await expect(api().companies.list({})).rejects.toThrow(
		'returned an empty response (HTTP 200)',
	);
	await expect(
		api().webhooks.create({ name: 'Payroll integration' }),
	).resolves.toEqual({ id: 'synthetic' });
});
