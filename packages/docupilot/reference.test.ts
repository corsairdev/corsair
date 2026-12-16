import { createCorsair } from 'corsair/core';
import type { DocupilotPluginOptions } from './index';
import { docupilot } from './index';
import transform from './transform-example.json';

const key = 'ZG9jdXBpbG90LXRlc3Q6Y3JlZGVudGlhbA==';
const api = () =>
	createCorsair({
		plugins: [docupilot({ key, workspaceId: 'workspace_default' })],
	}).docupilot.api;
const order = { order_number: 'ORD-1001', order_total: 350 };

function mockFetch() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(
			new Error('Unexpected Docupilot request in a mocked test'),
		);
}

afterEach(() => jest.restoreAllMocks());

it('queues the documented workflow JSON and returns its run identifier', async () => {
	const result = {
		run_id: '8b8d7d6e-6a5c-4a5f-91d7-8f91e2b0f3d2',
		status: 'queued',
	};
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json(result, { status: 201 }),
	);
	expect(
		await api().workflows.run({
			workspace_unique: 'workspace_test',
			workflow_unique: 'workflow_test',
			version: 'live',
			data: order,
		}),
	).toEqual(result);
	expect(fetch).toHaveBeenCalledWith(
		'https://api-us1.docupilot.app/dashboard/workflows/workspace_test/workflow_test/execute/?version=live',
		expect.objectContaining({
			method: 'POST',
			body: '{"order_number":"ORD-1001","order_total":350}',
		}),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe(`Bearer ${key}`);
});

it('generates a document with the scoped workspace and forwards its merge fields', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json(
			{
				file_name: 'Order confirmation.pdf',
				file_url: 'https://example.test/temporary/order.pdf',
			},
			{ status: 201 },
		),
	);
	const result = await api().documents.generate({
		id: '42',
		download: 'true',
		data: order,
	});
	expect(result).toHaveProperty('file_name', 'Order confirmation.pdf');
	expect(fetch).toHaveBeenCalledWith(
		'https://api-us1.docupilot.app/dashboard/api/v2/templates/42/generate/?download=true',
		expect.objectContaining({
			method: 'POST',
			body: '{"order_number":"ORD-1001","order_total":350}',
		}),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('x-workspace'),
	).toBe('workspace_default');
});

it('returns a conversion streamed as PDF bytes', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(
		new Response('PDF', {
			status: 201,
			headers: { 'content-type': 'application/pdf' },
		}),
	);
	const result = await api().files.convert({
		file: { url: 'https://example.com/order.docx', type: 'docx' },
		output_file_name: 'Order.pdf',
		output_type: 'pdf',
		response_type: 'stream',
	});
	expect(result).toMatchObject({
		contentBase64: 'UERG',
		contentType: 'application/pdf',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api-us1.docupilot.app/dashboard/api/v2/convert/?response_type=stream',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		file: { url: 'https://example.com/order.docx', type: 'docx' },
		output_file_name: 'Order.pdf',
		output_type: 'pdf',
	});
});

it('appends PDF files as repeated multipart file fields', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(
		new Response('PDF', {
			status: 201,
			headers: { 'content-type': 'application/pdf' },
		}),
	);
	const file = { base64: 'JVBERi0xLjQKJSVFT0YK', filename: 'order.pdf' };
	const result = await api().files.append({
		files: [file, { ...file, filename: 'receipt.pdf' }],
		output_file_name: 'Packet.pdf',
	});
	expect(result).toHaveProperty('contentBase64', 'UERG');
	const [url, init] = fetch.mock.calls[0]!;
	expect(url).toBe('https://api-us1.docupilot.app/dashboard/api/v2/append/');
	expect(init?.method).toBe('POST');
	const form = init?.body as FormData;
	expect(form.getAll('files').map((part) => (part as File).name)).toEqual([
		'order.pdf',
		'receipt.pdf',
	]);
	expect(form.get('output_file_name')).toBe('Packet.pdf');
	await expect(
		api().files.append({ files: Array(11).fill(file) }),
	).rejects.toThrow('Invalid input');
});

it('forwards the named tenant’s selected workspace and removes stored passwords', async () => {
	const plugin = docupilot<DocupilotPluginOptions>({
		key,
		workspaceId: 'workspace_default',
	});
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json({
			id: 42,
			title: 'Order confirmation',
			preferences: { password: 'stored-password', output_type: 'pdf' },
		}),
	);
	const client = createCorsair({
		multiTenancy: true,
		plugins: [
			{
				...plugin,
				keyBuilder: async () => 'named-account-key',
			},
		],
	}).withTenant('named').docupilot.api;
	// A caller may explicitly select the corresponding workspace for its account.
	const result = await client.templates.get({
		id: '42',
		workspaceId: 'workspace_named',
	});
	expect(result).toMatchObject({ id: 42, preferences: { output_type: 'pdf' } });
	expect(JSON.stringify(result)).not.toContain('stored-password');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('x-workspace'),
	).toBe('workspace_named');
});

it('keeps the documented authentication detail', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{
				detail: 'Authentication credentials were not provided.',
			},
			{ status: 401 },
		),
	);
	const error = await api()
		.users.getMe({})
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 401,
		message: expect.stringContaining(
			'Authentication credentials were not provided.',
		),
	});
});

it('sends the selected delivery variant and leaves its server-assigned ID out of the create body', async () => {
	const callback = 'https://example.com/docupilot-delivery';
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json({
			id: 7,
			name: 'Customer orders',
			type: 'webhook',
			url: callback,
		}),
	);
	const input = {
		id: 8,
		template_id: 1,
		name: 'Customer orders',
		type: 'webhook' as const,
		url: callback,
	};
	expect(await api().deliveries.create(input)).toHaveProperty('id', 7);
	const [url, init] = fetch.mock.calls[0]!;
	expect(url).toBe(
		'https://api-us1.docupilot.app/dashboard/api/v2/templates/1/deliveries/',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Customer orders',
		type: 'webhook',
		url: callback,
	});
});

it('validates signers for a known DocuSign delivery response', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json({
			id: 7,
			type: 'docu_sign',
			name: 'Signature',
			signers: 'unexpected',
		}),
	);
	await expect(
		api().deliveries.get({ id: '7', template_id: 1 }),
	).rejects.toThrow('did not match');
});

it('retains template-defined merge fields named headers', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json({ headers: ['Item', 'Price'], an_order: 19 }),
	);
	await expect(api().documents.getTestData({ id: '7' })).resolves.toEqual({
		headers: ['Item', 'Price'],
		an_order: 19,
	});
});

it('validates workspace arguments before any request', async () => {
	const fetch = mockFetch();
	await expect(
		api().documents.generate({
			id: '7',
			workspaceId: '',
			data: { amount: 42 },
		}),
	).rejects.toThrow('Supply workspaceId');
	expect(fetch).not.toHaveBeenCalled();
});

it('rejects a non-JSON proxy response and masks malformed JSON conversion content', async () => {
	mockFetch()
		.mockResolvedValueOnce(
			new Response('maintenance', {
				headers: { 'content-type': 'text/plain' },
			}),
		)
		.mockResolvedValueOnce(
			new Response('private-response-body', {
				headers: { 'content-type': 'application/json' },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				file_name: 1,
				contentType: 'application/pdf',
				byteLength: 3,
			}),
		);
	const input = {
		file: { url: 'https://example.com/order.docx', type: 'docx' as const },
		output_file_name: 'order',
		output_type: 'pdf' as const,
		response_type: 'url' as const,
	};
	await expect(api().files.convert(input)).rejects.toThrow(
		'did not return the requested conversion format',
	);
	await expect(api().files.convert(input)).rejects.toThrow(
		/^Docupilot files[.]convert answered without valid JSON$/,
	);
	await expect(api().files.convert(input)).rejects.toThrow('did not match');
});

it('keeps the folder path ID and excludes copied server-owned properties', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json({ id: 7, name: 'Customer orders' }),
	);
	const input = {
		id: '7',
		name: 'Customer orders',
		created_by: 1,
		created_time: '2026-12-01T10:00:00Z',
	};
	await api().folders.update(input);
	expect(String(fetch.mock.calls[0]?.[0])).toContain('/folders/7/');
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		name: 'Customer orders',
	});
});

it('masks a webhook delivery URL and payload templates on reads and write echoes', async () => {
	const delivery = {
		type: 'webhook' as const,
		id: 7,
		name: 'Transfer to automation',
		url: 'https://hooks.zapier.com/hooks/catch/1/mock-token/',
		headers: { Authorization: 'Bearer mock-delivery-token' },
		payload: { api_token: 'mock-payload-token' },
		success_callback_url: 'https://example.test/mock-callback-token',
		success_callback_headers: { Authorization: 'Bearer mock-callback-header' },
		success_callback_payload: { token: 'mock-callback-payload' },
	};
	const fetch = mockFetch()
		.mockResolvedValueOnce(Response.json(delivery))
		.mockResolvedValueOnce(Response.json([delivery]))
		.mockResolvedValueOnce(Response.json(delivery));
	const client = api().deliveries;
	const get = await client.get({ template_id: 1, id: '7' });
	const list = await client.list({ template_id: 1 });
	const { id, ...input } = delivery;
	const created = await client.create({ template_id: 1, ...input });
	for (const item of [get, list[0], created]) {
		expect(item).toMatchObject({ id, name: delivery.name, type: 'webhook' });
		expect(JSON.stringify(item)).not.toMatch(
			/mock-token|mock-delivery-token|mock-payload-token|mock-callback/,
		);
	}
	expect(fetch).toHaveBeenCalledTimes(3);
});

it('preserves DRF error fields and the email enum when the API rejects delivery input', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{
				errors: {
					delivery: {
						to_email: ['This field is required for email deliveries.'],
					},
				},
				non_field_errors: [
					'Merge field items.sku is not valid for this delivery.',
				],
			},
			{ status: 400 },
		),
	);
	await expect(
		api().deliveries.create({
			template_id: 1,
			name: 'Send statement',
			type: 'email',
			account: 1,
			to_email: ['billing@example.test'],
		}),
	).rejects.toHaveProperty(
		'message',
		'Docupilot 400: delivery.to_email: This field is required for email deliveries.; Merge field items.sku is not valid for this delivery.',
	);
});

it('checks batch row spend before sending the literal trigger call', async () => {
	const fetch = mockFetch()
		.mockResolvedValueOnce(
			Response.json({ id: 7, delimiter: ',', row_count: 31 }),
		)
		.mockResolvedValueOnce(
			Response.json({ id: 7, delimiter: ',', row_count: 22 }),
		)
		.mockResolvedValueOnce(Response.json({ id: 7 }));
	const args = {
		id: 7,
		template_id: 1,
		maxRows: 25,
		delimiter: ',',
		mapping: { order_number: 'order_id' },
	};
	await expect(api().batches.trigger(args)).rejects.toThrow(
		'row count between 1 and 25',
	);
	await expect(api().batches.trigger(args)).resolves.toHaveProperty('id', 7);
	expect(fetch.mock.calls.map(([url, init]) => [url, init?.method])).toEqual([
		[
			'https://api-us1.docupilot.app/dashboard/api/v2/templates/1/generate/bulk/7/draft/',
			'GET',
		],
		[
			'https://api-us1.docupilot.app/dashboard/api/v2/templates/1/generate/bulk/7/draft/',
			'GET',
		],
		[
			'https://api-us1.docupilot.app/dashboard/api/v2/templates/1/generate/bulk/7/trigger/',
			'PUT',
		],
	]);
	expect(JSON.parse(String(fetch.mock.calls[2]?.[1]?.body))).toEqual({
		delimiter: ',',
		mapping: { order_number: 'order_id' },
	});
});

it('sends the spec’s compose, rotate and page-number example unchanged', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json({
			file_url: 'https://example.com/processed.pdf',
			file_name: 'processed.pdf',
		}),
	);
	await expect(
		api().files.transformPdf({
			...transform,
			operations: transform.operations.map((operation) =>
				Object.fromEntries(
					Object.entries(operation).filter(([, value]) => value !== undefined),
				),
			),
			response_type: 'url',
			test: true,
		}),
	).resolves.toMatchObject({ file_name: 'processed.pdf' });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api-us1.docupilot.app/dashboard/api/v2/pdf/transform/?response_type=url&test=true',
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(transform);
});

it('scrubs private merge data nested under a schema-shaped property', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{ detail: 'Rejected synthetic-customer-value' },
			{ status: 400 },
		),
	);
	await expect(
		api().documents.generate({
			id: 'mock-template',
			data: {
				schema: { type: 'object', customer: 'synthetic-customer-value' },
			},
		}),
	).rejects.toThrow('Rejected [REDACTED]');
});

it('drops callback data from a delivery with a null type', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json({
			id: 7,
			type: null,
			name: 'Example',
			url: 'https://example.test/mock-token',
			payload: { reference: 'mock-token' },
		}),
	);
	const result = await api().deliveries.get({ template_id: 1, id: '7' });
	expect(result).toEqual({ id: 7, type: null, name: 'Example' });
});

it('drops Eversign signer PINs from a delivery', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json({
			id: 7,
			type: 'eversign',
			name: 'Example',
			signers: [
				{
					name: 'Jane Doe',
					email: 'jane@example.com',
					order: '1',
					pin: '4821',
				},
			],
		}),
	);
	const result = await api().deliveries.get({ template_id: 1, id: '7' });
	expect(JSON.stringify(result)).not.toContain('4821');
	expect(result).toMatchObject({
		signers: [{ name: 'Jane Doe', email: 'jane@example.com', order: '1' }],
	});
});

it('preserves the original CSV header names in the batch upload response', async () => {
	const payload = {
		id: 7,
		created_by: 1,
		updated_by: 1,
		row_count: 1,
		delimiter: ',',
		data: { headers: ['priority'] },
		suggested_mapping: {
			header_mapping: { headers: 'priority' },
			merge_field_mapping: {},
		},
	};
	mockFetch().mockResolvedValueOnce(Response.json(payload));
	await expect(
		api().batches.upload({
			template_id: 1,
			file: { filename: 'orders.csv', base64: 'aGVhZGVycwpwcmlvcml0eQo=' },
		}),
	).resolves.toMatchObject({
		data: payload.data,
		suggested_mapping: { header_mapping: { headers: 'priority' } },
	});
});

it('reads the current organization from its documented account route', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json({
			name: 'Example Workspace',
			subdomain: 'example',
			logo: null,
		}),
	);
	await expect(api().organization.get({})).resolves.toMatchObject({
		name: 'Example Workspace',
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api-us1.docupilot.app/dashboard/accounts/v2/organization/current/',
	);
});

it('reads verification records from the documented domain route', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json({
			id: 42,
			domain_name: 'example.com',
			spf_record: 'v=spf1 -all',
			txt_record: 'example-verification',
		}),
	);
	await expect(api().domains.get({ id: '42' })).resolves.toMatchObject({
		domain_name: 'example.com',
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api-us1.docupilot.app/dashboard/api/v2/domain/42/',
	);
});

it('lists only the selected template’s merge links on the published route', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json([{ id: 9, path: '/merge/example' }]),
	);
	await expect(
		api().mergeLinks.list({ template_id: 42 }),
	).resolves.toMatchObject([{ id: 9, path: '/merge/example' }]);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api-us1.docupilot.app/dashboard/api/v2/templates/42/merge_links/',
	);
});

const emptyPage = { count: 0, results: [] };
const accountUser = {
	id: 7,
	guid: 'user-7',
	first_name: 'Test',
	last_name: 'Reviewer',
	email: 'reviewer@example.com',
	timezone: 'UTC',
	locale: null,
	theme: 'system',
	g2_verified: false,
	role: 'member',
	is_mfa_enabled: true,
};

it.each([
	[
		'/dashboard/api/v2/content_blocks/',
		() => api().contentBlocks.list({}),
		emptyPage,
	],
	[
		'/dashboard/esign/envelopes/8/documents/3/download/?response_type=url',
		() =>
			api().envelopeDocuments.download({
				id: '8',
				document_id: '3',
				response_type: 'url',
			}),
		{
			file_url: 'https://example.com/supplier-agreement.pdf',
			file_name: 'supplier-agreement.pdf',
		},
	],
	[
		'/dashboard/esign/envelopes/8/recipients/',
		() => api().envelopeRecipients.list({ envelope_id: '8' }),
		emptyPage,
	],
	[
		'/dashboard/esign/envelopes/count/',
		() => api().envelopes.countByStatus({}),
		{ completed: 2, created: 1, declined: 0, pending: 3, voided: 0 },
	],
	[
		'/dashboard/extensions/workspace_test/extension_test/config/',
		() =>
			api().extensions.get({
				workspace_unique: 'workspace_test',
				extension_unique: 'extension_test',
			}),
		{ config: { display_name: 'Contract review' } },
	],
	[
		'/dashboard/api/v2/folders/',
		() => api().folders.list({}),
		[
			{
				id: 5,
				name: 'Vendor contracts',
				created_time: null,
				updated_time: null,
				created_by: 7,
				updated_by: null,
			},
		],
	],
	['/dashboard/api/v2/history/', () => api().history.list({}), emptyPage],
	[
		'/dashboard/accounts/v2/team/',
		() => api().team.list({}),
		[{ id: 12, role: 'member', user: accountUser }],
	],
	[
		'/dashboard/api/v2/templates/42/versions/',
		() => api().templateVersions.list({ template_id: 42 }),
		emptyPage,
	],
	['/dashboard/api/v2/templates/', () => api().templates.list({}), emptyPage],
	[
		'/dashboard/accounts/v2/users/me/',
		() => api().users.getMe({}),
		accountUser,
	],
	[
		'/dashboard/ai/word-add-in/list_prompt_suggestions/',
		() =>
			api().wordAddIn.listPromptSuggestions({ title: 'Supplier agreement' }),
		{ title: 'Supplier agreement', prompts: ['Summarize the payment terms'] },
	],
	[
		'/dashboard/accounts/v2/workspaces/',
		() => api().workspaces.list({}),
		[
			{
				active: true,
				created_time: '2026-01-01T00:00:00Z',
				id: 6,
				mfa_enforced: true,
				org_name: 'Example Workspace',
				plan_id: null,
				plan_status: 'active',
				role: 'member',
				timezone: 'UTC',
				unique_key: 'workspace_test',
			},
		],
	],
] as const)(
	'parses the published response fields and sends %s',
	async (path, call, body) => {
		const fetch = mockFetch().mockResolvedValueOnce(Response.json(body));
		await expect(call()).resolves.toEqual(body);
		expect(fetch.mock.calls[0]?.[0]).toBe(
			`https://api-us1.docupilot.app${path}`,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
	},
);
