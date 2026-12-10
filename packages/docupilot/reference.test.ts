import { createCorsair } from 'corsair/core';
import type { DocupilotPluginOptions } from './index';
import { docupilot } from './index';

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
		'answered without valid JSON',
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
