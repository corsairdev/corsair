import { logEventFromContext } from 'corsair/core';
import * as client from './client';
import { outlineEndpointsNested } from './endpoints';

type EndpointContext = Parameters<
	typeof outlineEndpointsNested.accessRequests.create
>[0];
jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});
jest.mock('./client', () => {
	const actual = jest.requireActual('./client');
	return { ...actual, makeOutlineRequest: jest.fn() };
});
const mockedRequest = jest.mocked(client.makeOutlineRequest);
const mockedLogEvent = jest.mocked(logEventFromContext);
const API_KEY = 'test-outline-api-key';
const BASE_URL = 'https://outline.example.test/api';
function buildContext(): EndpointContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-workspace'),
		key: API_KEY,
		options: { baseUrl: BASE_URL },
		keys: {
			get_dek: () => Promise.resolve('test-dek'),
			issue_new_dek: () => Promise.resolve('test-dek'),
			get_api_key: () => Promise.resolve(API_KEY),
			set_api_key: () => Promise.resolve(),
			get_webhook_signature: () => Promise.resolve(null),
			set_webhook_signature: () => Promise.resolve(),
		},
		db: {},
	};
}
const ctx = buildContext();
beforeEach(() => {
	mockedRequest.mockReset();
	mockedLogEvent.mockReset();
});

describe('accessRequests.create', () => {
	it('calls POST /accessRequests.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.accessRequests.create
		>[1] = { documentId: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.accessRequests.create(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/accessRequests.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.accessRequests.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.accessRequests.create
		>[1] = { documentId: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.accessRequests.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('accessRequests.info', () => {
	it('calls POST /accessRequests.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.accessRequests.info
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.accessRequests.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/accessRequests.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.accessRequests.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.accessRequests.info
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.accessRequests.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('accessRequests.approve', () => {
	it('calls POST /accessRequests.approve and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.accessRequests.approve
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.accessRequests.approve(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/accessRequests.approve',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.accessRequests.approve',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.accessRequests.approve
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.accessRequests.approve(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('accessRequests.dismiss', () => {
	it('calls POST /accessRequests.dismiss and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.accessRequests.dismiss
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.accessRequests.dismiss(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/accessRequests.dismiss',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.accessRequests.dismiss',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.accessRequests.dismiss
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.accessRequests.dismiss(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('apiKeys.create', () => {
	it('calls POST /apiKeys.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.apiKeys.create>[1] = {
			name: 'example',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.apiKeys.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/apiKeys.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.apiKeys.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.apiKeys.create>[1] = {
			name: 'example',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.apiKeys.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('apiKeys.list', () => {
	it('calls POST /apiKeys.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.apiKeys.list>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.apiKeys.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/apiKeys.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.apiKeys.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.apiKeys.list>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.apiKeys.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('apiKeys.delete', () => {
	it('calls POST /apiKeys.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.apiKeys.delete>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.apiKeys.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/apiKeys.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.apiKeys.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.apiKeys.delete>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.apiKeys.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('attachments.create', () => {
	it('calls POST /attachments.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.attachments.create
		>[1] = { name: 'example', contentType: 'example', size: 0 };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.attachments.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/attachments.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.attachments.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.attachments.create
		>[1] = { name: 'example', contentType: 'example', size: 0 };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.attachments.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('attachments.delete', () => {
	it('calls POST /attachments.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.attachments.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.attachments.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/attachments.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.attachments.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.attachments.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.attachments.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('attachments.list', () => {
	it('calls POST /attachments.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.attachments.list>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.attachments.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/attachments.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.attachments.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.attachments.list>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.attachments.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('attachments.createFromUrl', () => {
	it('calls POST /attachments.createFromUrl and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.attachments.createFromUrl
		>[1] = { url: 'https://example.com/resource' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.attachments.createFromUrl(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/attachments.createFromUrl',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.attachments.createFromUrl',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.attachments.createFromUrl
		>[1] = { url: 'https://example.com/resource' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.attachments.createFromUrl(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('auth.info', () => {
	it('calls POST /auth.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.auth.info>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.auth.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/auth.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: undefined,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.auth.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.auth.info>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.auth.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('auth.config', () => {
	it('calls POST /auth.config and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.auth.config>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.auth.config(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/auth.config',
			undefined,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: undefined,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.auth.config',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.auth.config>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.auth.config(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('auth.delete', () => {
	it('calls POST /auth.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.auth.delete>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.auth.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/auth.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.auth.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.auth.delete>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.auth.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.info', () => {
	it('calls POST /collections.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.collections.info>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.collections.info>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.documents', () => {
	it('calls POST /collections.documents and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.documents
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.documents(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.documents',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.documents',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.documents
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.documents(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.list', () => {
	it('calls POST /collections.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.collections.list>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.collections.list>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.create', () => {
	it('calls POST /collections.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.create
		>[1] = { name: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.create
		>[1] = { name: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.duplicate', () => {
	it('calls POST /collections.duplicate and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.duplicate
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.duplicate(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.duplicate',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.duplicate',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.duplicate
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.duplicate(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.update', () => {
	it('calls POST /collections.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.update
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.update
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.add_user', () => {
	it('calls POST /collections.add_user and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.add_user
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			userId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.add_user(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.add_user',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.add_user',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.add_user
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			userId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.add_user(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.remove_user', () => {
	it('calls POST /collections.remove_user and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.remove_user
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			userId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.remove_user(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.remove_user',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.remove_user',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.remove_user
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			userId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.remove_user(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.memberships', () => {
	it('calls POST /collections.memberships and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.memberships
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.memberships(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.memberships',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.memberships',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.memberships
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.memberships(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.add_group', () => {
	it('calls POST /collections.add_group and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.add_group
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			groupId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.add_group(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.add_group',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.add_group',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.add_group
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			groupId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.add_group(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.remove_group', () => {
	it('calls POST /collections.remove_group and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.remove_group
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			groupId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.remove_group(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.remove_group',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.remove_group',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.remove_group
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			groupId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.remove_group(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.group_memberships', () => {
	it('calls POST /collections.group_memberships and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.group_memberships
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.group_memberships(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.group_memberships',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.group_memberships',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.group_memberships
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.group_memberships(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.delete', () => {
	it('calls POST /collections.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.export', () => {
	it('calls POST /collections.export and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.export
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.export(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.export',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.export',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.export
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.export(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.export_all', () => {
	it('calls POST /collections.export_all and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.export_all
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.export_all(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.export_all',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.export_all',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.export_all
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.export_all(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.archive', () => {
	it('calls POST /collections.archive and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.archive
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.archive(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.archive',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.archive',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.archive
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.archive(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.restore', () => {
	it('calls POST /collections.restore and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.restore
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.restore(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.restore',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.restore',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.restore
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.restore(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.move', () => {
	it('calls POST /collections.move and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.collections.move>[1] =
			{ id: '00000000-0000-4000-8000-000000000001', index: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.move(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.move',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.move',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.collections.move>[1] =
			{ id: '00000000-0000-4000-8000-000000000001', index: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.move(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('collections.import', () => {
	it('calls POST /collections.import and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.import
		>[1] = { attachmentId: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.collections.import(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/collections.import',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.collections.import',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.collections.import
		>[1] = { attachmentId: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.collections.import(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('comments.create', () => {
	it('calls POST /comments.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.create>[1] =
			{ documentId: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.comments.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/comments.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.comments.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.create>[1] =
			{ documentId: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.comments.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('comments.info', () => {
	it('calls POST /comments.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.info>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.comments.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/comments.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.comments.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.info>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.comments.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('comments.update', () => {
	it('calls POST /comments.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.update>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.comments.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/comments.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.comments.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.update>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.comments.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('comments.delete', () => {
	it('calls POST /comments.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.delete>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.comments.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/comments.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.comments.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.delete>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.comments.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('comments.list', () => {
	it('calls POST /comments.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.list>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.comments.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/comments.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.comments.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.list>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.comments.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('comments.resolve', () => {
	it('calls POST /comments.resolve and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.resolve>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.comments.resolve(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/comments.resolve',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.comments.resolve',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.comments.resolve>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.comments.resolve(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('comments.unresolve', () => {
	it('calls POST /comments.unresolve and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.comments.unresolve
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.comments.unresolve(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/comments.unresolve',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.comments.unresolve',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.comments.unresolve
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.comments.unresolve(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('comments.add_reaction', () => {
	it('calls POST /comments.add_reaction and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.comments.add_reaction
		>[1] = { id: '00000000-0000-4000-8000-000000000001', emoji: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.comments.add_reaction(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/comments.add_reaction',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.comments.add_reaction',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.comments.add_reaction
		>[1] = { id: '00000000-0000-4000-8000-000000000001', emoji: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.comments.add_reaction(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('comments.remove_reaction', () => {
	it('calls POST /comments.remove_reaction and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.comments.remove_reaction
		>[1] = { id: '00000000-0000-4000-8000-000000000001', emoji: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.comments.remove_reaction(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/comments.remove_reaction',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.comments.remove_reaction',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.comments.remove_reaction
		>[1] = { id: '00000000-0000-4000-8000-000000000001', emoji: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.comments.remove_reaction(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('dataAttributes.info', () => {
	it('calls POST /dataAttributes.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.dataAttributes.info
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.dataAttributes.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/dataAttributes.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.dataAttributes.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.dataAttributes.info
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.dataAttributes.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('dataAttributes.list', () => {
	it('calls POST /dataAttributes.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.dataAttributes.list
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.dataAttributes.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/dataAttributes.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.dataAttributes.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.dataAttributes.list
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.dataAttributes.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('dataAttributes.create', () => {
	it('calls POST /dataAttributes.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.dataAttributes.create
		>[1] = { name: 'example', dataType: 'string' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.dataAttributes.create(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/dataAttributes.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.dataAttributes.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.dataAttributes.create
		>[1] = { name: 'example', dataType: 'string' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.dataAttributes.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('dataAttributes.update', () => {
	it('calls POST /dataAttributes.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.dataAttributes.update
		>[1] = { id: '00000000-0000-4000-8000-000000000001', name: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.dataAttributes.update(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/dataAttributes.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.dataAttributes.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.dataAttributes.update
		>[1] = { id: '00000000-0000-4000-8000-000000000001', name: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.dataAttributes.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('dataAttributes.delete', () => {
	it('calls POST /dataAttributes.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.dataAttributes.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.dataAttributes.delete(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/dataAttributes.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.dataAttributes.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.dataAttributes.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.dataAttributes.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.info', () => {
	it('calls POST /documents.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.info>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.info>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.insights', () => {
	it('calls POST /documents.insights and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.insights
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.insights(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.insights',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.insights',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.insights
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.insights(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.import', () => {
	it('calls POST /documents.import and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.import>[1] =
			{
				file: {
					base64: 'IyBFeGFtcGxl',
					filename: 'example.md',
					contentType: 'text/markdown',
				},
				collectionId: 'personal',
			};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.import(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.import',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				formData: expect.objectContaining({
					collectionId: 'personal',
					file: expect.any(File),
				}),
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.import',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.import>[1] =
			{
				file: {
					base64: 'IyBFeGFtcGxl',
					filename: 'example.md',
					contentType: 'text/markdown',
				},
				collectionId: 'personal',
			};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.import(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.export', () => {
	it('calls POST /documents.export and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.export>[1] =
			{ id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.export(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.export',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.export',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.export>[1] =
			{ id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.export(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.list', () => {
	it('calls POST /documents.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.list>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.list>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.documents', () => {
	it('calls POST /documents.documents and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.documents
		>[1] = { id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.documents(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.documents',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.documents',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.documents
		>[1] = { id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.documents(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.drafts', () => {
	it('calls POST /documents.drafts and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.drafts>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.drafts(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.drafts',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.drafts',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.drafts>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.drafts(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.viewed', () => {
	it('calls POST /documents.viewed and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.viewed>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.viewed(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.viewed',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.viewed',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.viewed>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.viewed(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.answerQuestion', () => {
	it('calls POST /documents.answerQuestion and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.answerQuestion
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.answerQuestion(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.answerQuestion',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.answerQuestion',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.answerQuestion
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.answerQuestion(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.search_titles', () => {
	it('calls POST /documents.search_titles and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.search_titles
		>[1] = { query: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.search_titles(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.search_titles',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.search_titles',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.search_titles
		>[1] = { query: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.search_titles(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.search', () => {
	it('calls POST /documents.search and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.search>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.search(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.search',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.search',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.search>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.search(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.create', () => {
	it('calls POST /documents.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.create>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.create>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.update', () => {
	it('calls POST /documents.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.update>[1] =
			{ id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.update>[1] =
			{ id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.templatize', () => {
	it('calls POST /documents.templatize and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.templatize
		>[1] = { id: '00000000-0000-4000-8000-000000000001', publish: false };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.templatize(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.templatize',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.templatize',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.templatize
		>[1] = { id: '00000000-0000-4000-8000-000000000001', publish: false };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.templatize(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.unpublish', () => {
	it('calls POST /documents.unpublish and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.unpublish
		>[1] = { id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.unpublish(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.unpublish',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.unpublish',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.unpublish
		>[1] = { id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.unpublish(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.move', () => {
	it('calls POST /documents.move and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.move>[1] = {
			id: 'example',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.move(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.move',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.move',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.move>[1] = {
			id: 'example',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.move(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.archive', () => {
	it('calls POST /documents.archive and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.archive
		>[1] = { id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.archive(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.archive',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.archive',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.archive
		>[1] = { id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.archive(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.restore', () => {
	it('calls POST /documents.restore and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.restore
		>[1] = { id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.restore(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.restore',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.restore',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.restore
		>[1] = { id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.restore(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.delete', () => {
	it('calls POST /documents.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.delete>[1] =
			{ id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.delete>[1] =
			{ id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.users', () => {
	it('calls POST /documents.users and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.users>[1] =
			{ id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.users(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.users',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.users',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.documents.users>[1] =
			{ id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.users(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.memberships', () => {
	it('calls POST /documents.memberships and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.memberships
		>[1] = { id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.memberships(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.memberships',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.memberships',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.memberships
		>[1] = { id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.memberships(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.add_user', () => {
	it('calls POST /documents.add_user and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.add_user
		>[1] = { id: 'example', userId: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.add_user(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.add_user',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.add_user',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.add_user
		>[1] = { id: 'example', userId: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.add_user(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.remove_user', () => {
	it('calls POST /documents.remove_user and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.remove_user
		>[1] = { id: 'example', userId: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.remove_user(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.remove_user',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.remove_user',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.remove_user
		>[1] = { id: 'example', userId: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.remove_user(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.archived', () => {
	it('calls POST /documents.archived and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.archived
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.archived(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.archived',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.archived',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.archived
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.archived(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.deleted', () => {
	it('calls POST /documents.deleted and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.deleted
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.deleted(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.deleted',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.deleted',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.deleted
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.deleted(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.duplicate', () => {
	it('calls POST /documents.duplicate and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.duplicate
		>[1] = { id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.duplicate(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.duplicate',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.duplicate',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.duplicate
		>[1] = { id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.duplicate(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.add_group', () => {
	it('calls POST /documents.add_group and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.add_group
		>[1] = { id: 'example', groupId: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.add_group(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.add_group',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.add_group',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.add_group
		>[1] = { id: 'example', groupId: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.add_group(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.remove_group', () => {
	it('calls POST /documents.remove_group and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.remove_group
		>[1] = { id: 'example', groupId: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.remove_group(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.remove_group',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.remove_group',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.remove_group
		>[1] = { id: 'example', groupId: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.remove_group(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.group_memberships', () => {
	it('calls POST /documents.group_memberships and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.group_memberships
		>[1] = { id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.group_memberships(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.group_memberships',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.group_memberships',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.group_memberships
		>[1] = { id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.group_memberships(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('documents.empty_trash', () => {
	it('calls POST /documents.empty_trash and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.empty_trash
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.documents.empty_trash(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/documents.empty_trash',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: undefined,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.documents.empty_trash',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.documents.empty_trash
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.documents.empty_trash(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('events.list', () => {
	it('calls POST /events.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.events.list>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.events.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/events.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.events.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.events.list>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.events.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('fileOperations.info', () => {
	it('calls POST /fileOperations.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.fileOperations.info
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.fileOperations.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/fileOperations.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.fileOperations.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.fileOperations.info
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.fileOperations.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('fileOperations.delete', () => {
	it('calls POST /fileOperations.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.fileOperations.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.fileOperations.delete(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/fileOperations.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.fileOperations.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.fileOperations.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.fileOperations.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('fileOperations.list', () => {
	it('calls POST /fileOperations.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.fileOperations.list
		>[1] = { type: 'export' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.fileOperations.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/fileOperations.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.fileOperations.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.fileOperations.list
		>[1] = { type: 'export' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.fileOperations.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('groupMemberships.list', () => {
	it('calls POST /groupMemberships.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.groupMemberships.list
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.groupMemberships.list(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/groupMemberships.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.groupMemberships.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.groupMemberships.list
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.groupMemberships.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('groups.info', () => {
	it('calls POST /groups.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.info>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.groups.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/groups.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.groups.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.info>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.groups.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('groups.list', () => {
	it('calls POST /groups.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.list>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.groups.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/groups.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.groups.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.list>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.groups.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('groups.create', () => {
	it('calls POST /groups.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.create>[1] = {
			name: 'example',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.groups.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/groups.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.groups.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.create>[1] = {
			name: 'example',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.groups.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('groups.update', () => {
	it('calls POST /groups.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.update>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			name: 'example',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.groups.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/groups.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.groups.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.update>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			name: 'example',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.groups.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('groups.delete', () => {
	it('calls POST /groups.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.delete>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.groups.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/groups.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.groups.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.delete>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.groups.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('groups.memberships', () => {
	it('calls POST /groups.memberships and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.groups.memberships
		>[1] = { id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.groups.memberships(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/groups.memberships',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.groups.memberships',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.groups.memberships
		>[1] = { id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.groups.memberships(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('groups.add_user', () => {
	it('calls POST /groups.add_user and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.add_user>[1] =
			{
				id: '00000000-0000-4000-8000-000000000001',
				userId: '00000000-0000-4000-8000-000000000001',
			};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.groups.add_user(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/groups.add_user',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.groups.add_user',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.groups.add_user>[1] =
			{
				id: '00000000-0000-4000-8000-000000000001',
				userId: '00000000-0000-4000-8000-000000000001',
			};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.groups.add_user(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('groups.remove_user', () => {
	it('calls POST /groups.remove_user and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.groups.remove_user
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			userId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.groups.remove_user(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/groups.remove_user',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.groups.remove_user',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.groups.remove_user
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			userId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.groups.remove_user(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('groups.update_user', () => {
	it('calls POST /groups.update_user and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.groups.update_user
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			userId: '00000000-0000-4000-8000-000000000001',
			permission: 'member',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.groups.update_user(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/groups.update_user',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.groups.update_user',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.groups.update_user
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			userId: '00000000-0000-4000-8000-000000000001',
			permission: 'member',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.groups.update_user(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('notifications.list', () => {
	it('calls POST /notifications.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.notifications.list
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.notifications.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/notifications.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.notifications.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.notifications.list
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.notifications.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('notifications.update', () => {
	it('calls POST /notifications.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.notifications.update
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.notifications.update(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/notifications.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.notifications.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.notifications.update
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.notifications.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('notifications.update_all', () => {
	it('calls POST /notifications.update_all and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.notifications.update_all
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.notifications.update_all(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/notifications.update_all',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.notifications.update_all',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.notifications.update_all
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.notifications.update_all(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('oauthAuthentications.list', () => {
	it('calls POST /oauthAuthentications.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthAuthentications.list
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.oauthAuthentications.list(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/oauthAuthentications.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.oauthAuthentications.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthAuthentications.list
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.oauthAuthentications.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('oauthAuthentications.delete', () => {
	it('calls POST /oauthAuthentications.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthAuthentications.delete
		>[1] = { oauthClientId: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.oauthAuthentications.delete(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/oauthAuthentications.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.oauthAuthentications.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthAuthentications.delete
		>[1] = { oauthClientId: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.oauthAuthentications.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('oauthClients.info', () => {
	it('calls POST /oauthClients.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.info
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.oauthClients.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/oauthClients.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.oauthClients.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.info
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.oauthClients.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('oauthClients.list', () => {
	it('calls POST /oauthClients.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.list
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.oauthClients.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/oauthClients.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.oauthClients.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.list
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.oauthClients.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('oauthClients.create', () => {
	it('calls POST /oauthClients.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.create
		>[1] = { name: 'example', redirectUris: ['example'] };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.oauthClients.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/oauthClients.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.oauthClients.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.create
		>[1] = { name: 'example', redirectUris: ['example'] };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.oauthClients.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('oauthClients.update', () => {
	it('calls POST /oauthClients.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.update
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.oauthClients.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/oauthClients.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.oauthClients.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.update
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.oauthClients.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('oauthClients.rotate_secret', () => {
	it('calls POST /oauthClients.rotate_secret and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.rotate_secret
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.oauthClients.rotate_secret(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/oauthClients.rotate_secret',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.oauthClients.rotate_secret',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.rotate_secret
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.oauthClients.rotate_secret(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('oauthClients.delete', () => {
	it('calls POST /oauthClients.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.oauthClients.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/oauthClients.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.oauthClients.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.oauthClients.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.oauthClients.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('pins.create', () => {
	it('calls POST /pins.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.pins.create>[1] = {
			documentId: 'example',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.pins.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/pins.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.pins.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.pins.create>[1] = {
			documentId: 'example',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.pins.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('pins.info', () => {
	it('calls POST /pins.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.pins.info>[1] = {
			documentId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.pins.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/pins.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.pins.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.pins.info>[1] = {
			documentId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.pins.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('pins.list', () => {
	it('calls POST /pins.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.pins.list>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.pins.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/pins.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.pins.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.pins.list>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.pins.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('pins.update', () => {
	it('calls POST /pins.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.pins.update>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			index: 'example',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.pins.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/pins.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.pins.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.pins.update>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			index: 'example',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.pins.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('pins.delete', () => {
	it('calls POST /pins.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.pins.delete>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.pins.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/pins.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.pins.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.pins.delete>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.pins.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('reactions.list', () => {
	it('calls POST /reactions.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.reactions.list>[1] = {
			commentId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.reactions.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/reactions.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.reactions.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.reactions.list>[1] = {
			commentId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.reactions.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('revisions.info', () => {
	it('calls POST /revisions.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.revisions.info>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.revisions.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/revisions.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.revisions.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.revisions.info>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.revisions.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('revisions.list', () => {
	it('calls POST /revisions.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.revisions.list>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.revisions.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/revisions.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.revisions.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.revisions.list>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.revisions.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('revisions.update', () => {
	it('calls POST /revisions.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.revisions.update>[1] =
			{ id: '00000000-0000-4000-8000-000000000001', name: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.revisions.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/revisions.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.revisions.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.revisions.update>[1] =
			{ id: '00000000-0000-4000-8000-000000000001', name: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.revisions.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('revisions.delete', () => {
	it('calls POST /revisions.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.revisions.delete>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.revisions.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/revisions.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.revisions.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.revisions.delete>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.revisions.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('revisions.export', () => {
	it('calls POST /revisions.export and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.revisions.export>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.revisions.export(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/revisions.export',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.revisions.export',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.revisions.export>[1] =
			{ id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.revisions.export(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('shares.info', () => {
	it('calls POST /shares.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.shares.info>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.shares.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/shares.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.shares.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.shares.info>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.shares.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('shares.list', () => {
	it('calls POST /shares.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.shares.list>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.shares.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/shares.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.shares.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.shares.list>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.shares.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('shares.create', () => {
	it('calls POST /shares.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.shares.create>[1] = {
			documentId: 'outline-api-example',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.shares.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/shares.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.shares.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.shares.create>[1] = {
			documentId: 'outline-api-example',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.shares.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('shares.update', () => {
	it('calls POST /shares.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.shares.update>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			published: false,
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.shares.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/shares.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.shares.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.shares.update>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			published: false,
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.shares.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('shares.revoke', () => {
	it('calls POST /shares.revoke and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.shares.revoke>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.shares.revoke(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/shares.revoke',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.shares.revoke',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.shares.revoke>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.shares.revoke(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('stars.create', () => {
	it('calls POST /stars.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.stars.create>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.stars.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/stars.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.stars.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.stars.create>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.stars.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('stars.list', () => {
	it('calls POST /stars.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.stars.list>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.stars.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/stars.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.stars.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.stars.list>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.stars.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('stars.update', () => {
	it('calls POST /stars.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.stars.update>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			index: 'example',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.stars.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/stars.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.stars.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.stars.update>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			index: 'example',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.stars.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('stars.delete', () => {
	it('calls POST /stars.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.stars.delete>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.stars.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/stars.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.stars.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.stars.delete>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.stars.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('subscriptions.list', () => {
	it('calls POST /subscriptions.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.subscriptions.list
		>[1] = {
			event: 'documents',
			documentId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.subscriptions.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/subscriptions.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.subscriptions.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.subscriptions.list
		>[1] = {
			event: 'documents',
			documentId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.subscriptions.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('subscriptions.info', () => {
	it('calls POST /subscriptions.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.subscriptions.info
		>[1] = {
			event: 'documents',
			documentId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.subscriptions.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/subscriptions.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.subscriptions.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.subscriptions.info
		>[1] = {
			event: 'documents',
			documentId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.subscriptions.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('subscriptions.create', () => {
	it('calls POST /subscriptions.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.subscriptions.create
		>[1] = {
			event: 'documents',
			documentId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.subscriptions.create(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/subscriptions.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.subscriptions.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.subscriptions.create
		>[1] = {
			event: 'documents',
			documentId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.subscriptions.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('subscriptions.delete', () => {
	it('calls POST /subscriptions.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.subscriptions.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.subscriptions.delete(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/subscriptions.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.subscriptions.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.subscriptions.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.subscriptions.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('templates.create', () => {
	it('calls POST /templates.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.templates.create>[1] =
			{ title: 'example', data: {} };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.templates.create(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/templates.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.templates.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.templates.create>[1] =
			{ title: 'example', data: {} };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.templates.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('templates.list', () => {
	it('calls POST /templates.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.templates.list>[1] =
			{};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.templates.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/templates.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.templates.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.templates.list>[1] =
			{};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.templates.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('templates.info', () => {
	it('calls POST /templates.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.templates.info>[1] = {
			id: 'example',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.templates.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/templates.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.templates.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.templates.info>[1] = {
			id: 'example',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.templates.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('templates.update', () => {
	it('calls POST /templates.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.templates.update>[1] =
			{ id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.templates.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/templates.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.templates.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.templates.update>[1] =
			{ id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.templates.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('templates.delete', () => {
	it('calls POST /templates.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.templates.delete>[1] =
			{ id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.templates.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/templates.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.templates.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.templates.delete>[1] =
			{ id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.templates.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('templates.restore', () => {
	it('calls POST /templates.restore and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.templates.restore
		>[1] = { id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.templates.restore(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/templates.restore',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.templates.restore',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.templates.restore
		>[1] = { id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.templates.restore(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('templates.duplicate', () => {
	it('calls POST /templates.duplicate and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.templates.duplicate
		>[1] = { id: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.templates.duplicate(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/templates.duplicate',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.templates.duplicate',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.templates.duplicate
		>[1] = { id: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.templates.duplicate(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('userMemberships.list', () => {
	it('calls POST /userMemberships.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.userMemberships.list
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.userMemberships.list(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/userMemberships.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.userMemberships.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.userMemberships.list
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.userMemberships.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('userMemberships.update', () => {
	it('calls POST /userMemberships.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.userMemberships.update
		>[1] = { id: '00000000-0000-4000-8000-000000000001', index: 'example' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.userMemberships.update(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/userMemberships.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.userMemberships.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.userMemberships.update
		>[1] = { id: '00000000-0000-4000-8000-000000000001', index: 'example' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.userMemberships.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.invite', () => {
	it('calls POST /users.invite and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.invite>[1] = {
			invites: [{}],
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.invite(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.invite',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.invite',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.invite>[1] = {
			invites: [{}],
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.invite(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.info', () => {
	it('calls POST /users.info and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.info>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.info(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.info',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.info',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.info>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.info(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.list', () => {
	it('calls POST /users.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.list>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.list>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.update', () => {
	it('calls POST /users.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.update>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.update(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.update>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.update_role', () => {
	it('calls POST /users.update_role and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.users.update_role
		>[1] = { id: '00000000-0000-4000-8000-000000000001', role: 'admin' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.update_role(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.update_role',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.update_role',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.users.update_role
		>[1] = { id: '00000000-0000-4000-8000-000000000001', role: 'admin' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.update_role(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.suspend', () => {
	it('calls POST /users.suspend and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.suspend>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.suspend(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.suspend',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.suspend',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.suspend>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.suspend(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.activate', () => {
	it('calls POST /users.activate and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.activate>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.activate(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.activate',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.activate',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.activate>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.activate(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.delete', () => {
	it('calls POST /users.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.delete>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.delete(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.users.delete>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.resendInvite', () => {
	it('calls POST /users.resendInvite and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.users.resendInvite
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.resendInvite(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.resendInvite',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.resendInvite',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.users.resendInvite
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.resendInvite(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.notificationsSubscribe', () => {
	it('calls POST /users.notificationsSubscribe and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.users.notificationsSubscribe
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.notificationsSubscribe(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.notificationsSubscribe',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.notificationsSubscribe',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.users.notificationsSubscribe
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.notificationsSubscribe(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.notificationsUnsubscribe', () => {
	it('calls POST /users.notificationsUnsubscribe and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.users.notificationsUnsubscribe
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.users.notificationsUnsubscribe(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/users.notificationsUnsubscribe',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.users.notificationsUnsubscribe',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.users.notificationsUnsubscribe
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.users.notificationsUnsubscribe(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('views.list', () => {
	it('calls POST /views.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<typeof outlineEndpointsNested.views.list>[1] = {
			documentId: '00000000-0000-4000-8000-000000000001',
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.views.list(ctx, input);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/views.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.views.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<typeof outlineEndpointsNested.views.list>[1] = {
			documentId: '00000000-0000-4000-8000-000000000001',
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.views.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('webhookSubscriptions.list', () => {
	it('calls POST /webhookSubscriptions.list and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.webhookSubscriptions.list
		>[1] = {};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.webhookSubscriptions.list(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/webhookSubscriptions.list',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.webhookSubscriptions.list',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.webhookSubscriptions.list
		>[1] = {};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.webhookSubscriptions.list(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('webhookSubscriptions.create', () => {
	it('calls POST /webhookSubscriptions.create and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.webhookSubscriptions.create
		>[1] = {
			name: 'example',
			url: 'https://example.com/resource',
			events: ['example'],
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.webhookSubscriptions.create(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/webhookSubscriptions.create',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.webhookSubscriptions.create',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.webhookSubscriptions.create
		>[1] = {
			name: 'example',
			url: 'https://example.com/resource',
			events: ['example'],
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.webhookSubscriptions.create(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('webhookSubscriptions.update', () => {
	it('calls POST /webhookSubscriptions.update and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.webhookSubscriptions.update
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			name: 'example',
			url: 'https://example.com/resource',
			events: ['example'],
		};
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.webhookSubscriptions.update(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/webhookSubscriptions.update',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.webhookSubscriptions.update',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.webhookSubscriptions.update
		>[1] = {
			id: '00000000-0000-4000-8000-000000000001',
			name: 'example',
			url: 'https://example.com/resource',
			events: ['example'],
		};
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.webhookSubscriptions.update(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('webhookSubscriptions.delete', () => {
	it('calls POST /webhookSubscriptions.delete and returns schema-checked data without logging payloads', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.webhookSubscriptions.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		const output = {};
		mockedRequest.mockResolvedValue(output);
		const result = await outlineEndpointsNested.webhookSubscriptions.delete(
			ctx,
			input,
		);
		expect(result).toEqual(output);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/webhookSubscriptions.delete',
			API_KEY,
			expect.objectContaining({
				baseUrl: BASE_URL,
				body: input,
				formData: undefined,
			}),
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'outline.webhookSubscriptions.delete',
			{ status: 'success' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			API_KEY,
		);
	});
	it('rejects undocumented request properties before network I/O', async () => {
		const input: Parameters<
			typeof outlineEndpointsNested.webhookSubscriptions.delete
		>[1] = { id: '00000000-0000-4000-8000-000000000001' };
		Object.defineProperty(input, 'undocumentedField', {
			value: true,
			enumerable: true,
		});
		await expect(
			outlineEndpointsNested.webhookSubscriptions.delete(ctx, input),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});
