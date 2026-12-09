import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import type { PromptLayerOperationId } from './index';
import { getPromptLayerOutputSchema, promptlayer } from './index';
import examples from './response-examples.json';

const responseExamples = examples as [
	PromptLayerOperationId,
	string,
	unknown,
][];

const api = () =>
	createCorsair({
		plugins: [promptlayer({ key: 'promptlayer-test-credential' })],
	}).promptlayer.api;

function response(body: unknown, status = 200) {
	return Response.json(body, { status });
}

afterEach(() => jest.restoreAllMocks());

it('follows the Tables list cursor on the next request', async () => {
	const first = {
		data: [
			{ id: 'f2c10645-bc08-4e15-9f43-88f05a27130c', title: 'Regression suite' },
		],
		next_cursor: 'page-2',
		has_more: true,
	};
	const last = { data: [], next_cursor: null, has_more: false };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(first))
		.mockResolvedValueOnce(response(last));
	const client = api().tables;
	const result = await client.list({ limit: 1 });
	expect(result).toEqual(first);
	expect(result.next_cursor).toBe('page-2');
	expect(
		await client.list({ limit: 1, cursor: result.next_cursor ?? undefined }),
	).toEqual(last);
	expect(fetch.mock.calls.map(([url, init]) => [url, init?.method])).toEqual([
		['https://api.promptlayer.com/api/public/v2/tables?limit=1', 'GET'],
		[
			'https://api.promptlayer.com/api/public/v2/tables?cursor=page-2&limit=1',
			'GET',
		],
	]);
});

it('sends the documented create table body', async () => {
	const body = { title: 'Regression suite' };
	const result = {
		success: true,
		table: {
			id: 'f2c10645-bc08-4e15-9f43-88f05a27130c',
			title: 'Regression suite',
		},
		default_sheet: {
			id: '0635ad75-4425-4170-9af7-6177d760c358',
			name: 'Sheet 1',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(result, 201));
	expect(await api().tables.create(body)).toMatchObject({
		success: true,
		table: { id: result.table.id },
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.promptlayer.com/api/public/v2/tables',
		expect.objectContaining({
			method: 'POST',
			body: '{"title":"Regression suite"}',
		}),
	);
});

it('deletes a prompt label at the literal route and accepts 204', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api().promptLabels.delete({ prompt_label_id: 123 })).toEqual({
		success: true,
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.promptlayer.com/prompt-labels/123',
		expect.objectContaining({
			method: 'DELETE',
			body: undefined,
		}),
	);
});

it('identifies the provider 401 and keeps its message', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ success: false, message: 'Invalid API key' }, 401),
		);
	const result = await api()
		.prompts.list({ page: 1 })
		.catch((error: unknown) => error);
	expect(result).toMatchObject({
		status: 401,
		message: expect.stringContaining('Invalid API key'),
	});
	expect(errorHandlers.AUTH_ERROR.match(result as Error)).toBe(true);
});

it('uses the resolved workspace API key in X-API-Key', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ items: [] }));
	await api().prompts.list({ page: 1, per_page: 10, label: 'prod' });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api.promptlayer.com/prompt-templates?page=1&per_page=10&label=prod',
	);
	expect(new Headers(fetch.mock.calls[0]?.[1]?.headers).get('x-api-key')).toBe(
		'promptlayer-test-credential',
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).has('authorization'),
	).toBe(false);
});

it('sends prompt label and input variables on the documented POST', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 123 }));
	await api().prompts.get({
		identifier: 'support-reply',
		label: 'production',
		input_variables: { customer_name: 'Ada' },
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.promptlayer.com/prompt-templates/support-reply',
		expect.objectContaining({
			method: 'POST',
			body: '{"label":"production","input_variables":{"customer_name":"Ada"}}',
		}),
	);
});

it('keeps validation locations and messages while dropping echoed inputs', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				detail: [
					{
						loc: ['body', 'title'],
						msg: 'String should have at least 1 character',
						type: 'string_too_short',
						input: 'Regression suite',
					},
				],
			},
			{ status: 422 },
		),
	);
	const result = await api()
		.tables.create({ title: 'Regression suite' })
		.catch((error: unknown) => error);
	expect(result).toMatchObject({
		status: 422,
		body: {
			detail: [
				{
					loc: ['body', 'title'],
					msg: 'String should have at least 1 character',
					type: 'string_too_short',
				},
			],
		},
		message: expect.stringContaining(
			'title: String should have at least 1 character',
		),
	});
	expect(JSON.stringify(result)).not.toContain('Regression suite');
});

it.each(responseExamples)(
	'parses the documented %s %s response',
	(id, _, example) => {
		expect(getPromptLayerOutputSchema(id).safeParse(example)).toMatchObject({
			success: true,
		});
	},
);
