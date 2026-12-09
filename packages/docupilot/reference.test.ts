import { createCorsair } from 'corsair/core';
import type { DocupilotPluginOptions } from './index';
import { docupilot } from './index';

const key = 'ZG9jdXBpbG90LXRlc3Q6Y3JlZGVudGlhbA==';
const api = () =>
	createCorsair({
		plugins: [docupilot({ key, workspaceId: 'workspace_default' })],
	}).docupilot.api;
const order = { order_number: 'ORD-1001', order_total: 350 };

afterEach(() => jest.restoreAllMocks());

it('queues the documented workflow JSON and returns its run identifier', async () => {
	const result = {
		run_id: '8b8d7d6e-6a5c-4a5f-91d7-8f91e2b0f3d2',
		status: 'queued',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result, { status: 201 }));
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
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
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
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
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
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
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
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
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
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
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
