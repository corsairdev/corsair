import { createCorsair } from 'corsair/core';
import { makePromptLayerRequest } from './client';
import { promptlayerEndpointsNested } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { PromptLayerContext, PromptLayerOperationId } from './index';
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

it('rejects misspelled fields on top-level and nested request objects', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const badTable = { title: 'Regression suite', titel: 'Typo' };
	const badWorkflow = {
		nodes: [
			{
				name: 'External Validator',
				node_type: 'ENDPOINT',
				is_output_node: true,
				dependencies: [],
				configuration: { url: 'https://api.example.com/validate' },
				bogus: true,
			},
		],
	};
	await expect(api().tables.create(badTable)).rejects.toThrow('unknown field');
	await expect(api().workflows.create(badWorkflow)).rejects.toThrow(
		'nodes.0: 1 unknown field',
	);
	expect(fetch).not.toHaveBeenCalled();
});

it('masks stored ENDPOINT and MCP authorization on reads and writes', async () => {
	const configuration = {
		url: 'https://api.example.com/validate',
		headers: { Authorization: 'Bearer token123' },
	};
	const node = {
		name: 'External Validator',
		node_type: 'ENDPOINT',
		is_output_node: true,
		dependencies: [],
		configuration,
	};
	const column = {
		title: 'External Validator',
		type: 'ENDPOINT',
		config: configuration,
	};
	const tool = {
		type: 'mcp',
		config: {
			headers: { Authorization: 'Bearer token123' },
			authorization: 'Bearer token123',
			authorization_token: 'token123',
		},
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ nodes: [node] }))
		.mockResolvedValueOnce(response({ data: [column] }))
		.mockResolvedValueOnce(response({ success: true, column }))
		.mockResolvedValueOnce(response({ nodes: [node] }))
		.mockResolvedValueOnce(response({ prompt_template: { tools: [tool] } }));
	const client = api();
	const ids = {
		table_id: 'f2c10645-bc08-4e15-9f43-88f05a27130c',
		sheet_id: '0635ad75-4425-4170-9af7-6177d760c358',
	};
	const header = { Authorization: '***' };
	await expect(
		client.workflows.get({ workflow_id_or_name: 'my-workflow' }),
	).resolves.toMatchObject({ nodes: [{ configuration: { headers: header } }] });
	await expect(client.sheetColumns.list(ids)).resolves.toMatchObject({
		data: [{ config: { headers: header } }],
	});
	await expect(
		client.sheetColumns.create({
			...ids,
			title: 'External Validator',
			type: 'ENDPOINT',
		}),
	).resolves.toMatchObject({ column: { config: { headers: header } } });
	await expect(
		client.workflows.create({ nodes: [node] }),
	).resolves.toMatchObject({ nodes: [{ configuration: { headers: header } }] });
	await expect(
		client.prompts.get({ identifier: 'support-reply' }),
	).resolves.toMatchObject({
		prompt_template: {
			tools: [
				{
					config: {
						headers: header,
						authorization: '***',
						authorization_token: '***',
					},
				},
			],
		},
	});
});

it('associates a request and group on the documented route', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ success: true, message: 'Group tracked successfully' }),
		);
	await expect(
		api().requests.trackGroup({ request_id: 123, group_id: 456 }),
	).resolves.toEqual({ success: true, message: 'Group tracked successfully' });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.promptlayer.com/rest/track-group',
		expect.objectContaining({
			method: 'POST',
			body: '{"request_id":123,"group_id":456}',
		}),
	);
});

it('fills a stored workspace ID for the account scope and refuses a missing workspace', async () => {
	const account = (workspace: string | null) =>
		({
			tenantId: 'named-tenant',
			key: 'named-account-key',
			options: {},
			keys: { get_workspace_id: async () => workspace },
		}) as PromptLayerContext;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ folder_id: 8 }))
		.mockResolvedValueOnce(Response.json({ entities: [] }));
	const { folders, folderEntities } = promptlayerEndpointsNested;
	await folders.resolveId(account('14'), { path: 'My Folder.Subfolder' });
	await folderEntities.list(account('14'), {});
	expect(
		fetch.mock.calls.map(([url]) =>
			new URL(String(url)).searchParams.get('workspace_id'),
		),
	).toEqual(['14', '14']);
	await expect(
		folders.resolveId(account(null), { path: 'My Folder.Subfolder' }),
	).rejects.toThrow('Supply workspace_id or store it');
	await expect(folderEntities.list(account(null), {})).rejects.toThrow(
		'Supply workspace_id or store it',
	);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('preserves data returned by a workflow when it resembles an ENDPOINT configuration', async () => {
	const output = {
		type: 'ENDPOINT',
		config: { headers: { 'Content-Type': 'text/plain' } },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(output));
	await expect(
		api().workflowRuns.get({ workflow_version_execution_id: 123 }),
	).resolves.toEqual(output);
});

it('redacts values from open request parameters even when they contain a type field', async () => {
	const key = 'mock-echoed-credential';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: `Invalid request parameter ${key}` },
				{ status: 400 },
			),
		);
	await expect(
		makePromptLayerRequest(
			{ key: 'mock-account-key', options: {} },
			{
				method: 'POST',
				path: '/log-request',
				body: { parameters: { type: 'credentials', api_key: key } },
			},
		),
	).rejects.toThrow('Invalid request parameter [REDACTED]');
});

it('scrubs free-form workflow input that resembles an API schema', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response(
				{ success: false, message: 'Invalid synthetic-sensitive-value' },
				400,
			),
		);
	await expect(
		api().workflows.run({
			workflow_name: 'example-workflow',
			input_variables: {
				schema: { schema: { api_key: 'synthetic-sensitive-value' } },
			},
		}),
	).rejects.toThrow('Invalid [REDACTED]');
});

it('masks ENDPOINT column configurations without changing JSON cell values', async () => {
	const value = {
		type: 'MCP',
		config: { headers: { 'Content-Type': 'text/plain' } },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			data: [
				{
					row_index: 0,
					cells: {
						'f2c10645-bc08-4e15-9f43-88f05a27130c': { value },
					},
				},
			],
			columns: [
				{
					type: 'ENDPOINT',
					config: {
						headers: { Authorization: 'Bearer token123' },
						url: 'https://example.com/hook?api_key=sample-secret',
					},
				},
			],
		}),
	);
	await expect(
		api().sheetRows.list({
			table_id: 'f2c10645-bc08-4e15-9f43-88f05a27130c',
			sheet_id: '0635ad75-4425-4170-9af7-6177d760c358',
		}),
	).resolves.toMatchObject({
		data: [{ cells: { 'f2c10645-bc08-4e15-9f43-88f05a27130c': { value } } }],
		columns: [
			{
				config: {
					headers: { Authorization: '***' },
					url: 'https://example.com/hook',
				},
			},
		],
	});
});

it('masks stored MCP tools while preserving prompt function parameter schemas', async () => {
	const legalValue = {
		type: 'MCP',
		config: { headers: { 'Content-Type': 'text/plain' } },
	};
	const functions = [
		{
			name: 'route_request',
			parameters: {
				type: 'object',
				properties: { route: { enum: [legalValue] } },
			},
		},
	];
	const mcpTool = {
		type: 'mcp',
		config: { headers: { Authorization: 'Bearer token123' } },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			prompt_template: { type: 'chat', tools: [mcpTool], functions },
		}),
	);
	const result = await api().prompts.updateVersion({
		identifier: 'support-reply',
		functions,
	});
	expect(result).toMatchObject({
		prompt_template: {
			functions,
			tools: [{ config: { headers: { Authorization: '***' } } }],
		},
	});
});

it('masks stored MCP headers in the blueprint returned with a request log', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			success: true,
			request_id: 123,
			prompt_blueprint: {
				prompt_template: {
					type: 'chat',
					tools: [
						{
							type: 'mcp',
							config: {
								headers: { Authorization: 'Bearer token123' },
								url: 'https://example.com/mcp/mock-secret-path?token=mock-query-secret',
								server_url:
									'https://tools.example.com/private/mock-api-key?api_key=mock-key',
							},
						},
					],
				},
			},
		}),
	);
	await expect(api().requests.get({ request_id: 123 })).resolves.toMatchObject({
		request_id: 123,
		prompt_blueprint: {
			prompt_template: {
				tools: [
					{
						type: 'mcp',
						config: {
							headers: { Authorization: '***' },
							url: 'https://example.com',
							server_url: 'https://tools.example.com',
						},
					},
				],
			},
		},
	});
});

it('keeps the complete trace analytics error when an operator appears in prose', async () => {
	const message =
		"Operator 'is' is not supported for field trace_nam in this query; use one of: is, in, contains";
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ message }, 400));
	await expect(
		api().traces.queryAnalytics({
			filter_group: {
				filters: [
					{ field: 'trace_nam', operator: 'is', value: 'sample-value' },
				],
			},
			customCharts: [{ id: 'requests', chartType: 'bar' }],
		}),
	).rejects.toHaveProperty('message', `PromptLayer 400: ${message}`);
});

describe('error scrub of sent values', () => {
	const vendorError = (message: string, status = 400) =>
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ message }, status));

	it.each(['', ' ', '-', '""'])(
		'leaves the vendor reason whole when %j is sent under a secret-named and a normal field (Y91, Y106)',
		async (blank) => {
			const message = 'Invalid input: (x) - add a value, then retry.';
			vendorError(message);
			await expect(
				api().workflows.run({
					workflow_name: 'example-workflow',
					input_variables: { api_key: blank, access_code: blank, note: blank },
				}),
			).rejects.toHaveProperty('message', `PromptLayer 400: ${message}`);
		},
	);

	it.each([
		['access_code', '42'],
		['accessCode', 123456],
	])(
		'masks a sent %s (secret-named, any length, numbers too)',
		async (field, code) => {
			vendorError(`Invalid access code ${code}`);
			await expect(
				api().workflows.run({
					workflow_name: 'example-workflow',
					input_variables: { [field]: code },
				}),
			).rejects.toHaveProperty(
				'message',
				'PromptLayer 400: Invalid access code [REDACTED]',
			);
		},
	);

	it('keeps the support address when the docs example sends "support" (Y97)', async () => {
		vendorError('Variable not found: write to support@promptlayer.com.', 404);
		await expect(
			api().workspaceVariables.update({ var_id: 1, value: 'support' }),
		).rejects.toHaveProperty(
			'message',
			'PromptLayer 404: Variable not found: write to support@promptlayer.com.',
		);
	});

	it('keeps only the vendor address and hosts inside an overlapping sent value (Y117)', async () => {
		vendorError(
			'Customer Private Client support@promptlayer.com and bob@notpromptlayer.com refused; see https://docs.promptlayer.com/errors and https://promptlayer.com/workspaces/acme-prod.',
		);
		await expect(
			api().workflows.run({
				workflow_name: 'example-workflow',
				input_variables: {
					customer: 'Private Client support@promptlayer.com',
					other: 'bob@notpromptlayer.com',
					site: 'promptlayer.com',
					workspace: 'acme-prod',
				},
			}),
		).rejects.toHaveProperty(
			'message',
			'PromptLayer 400: Customer [REDACTED] support@promptlayer.com and [REDACTED] refused; see https://docs.promptlayer.com/errors and https://promptlayer.com/workspaces/[REDACTED].',
		);
	});

	it('masks other addresses at the vendor domain and look-alike hosts', async () => {
		vendorError(
			'Contact jane@promptlayer.com or visit promptlayer.com.evil.net.',
		);
		await expect(
			api().workflows.run({
				workflow_name: 'example-workflow',
				input_variables: { site: 'promptlayer.com.evil.net' },
			}),
		).rejects.toHaveProperty(
			'message',
			'PromptLayer 400: Contact [REDACTED] or visit [REDACTED].',
		);
	});
});
