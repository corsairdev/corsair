import { ApiError, request } from 'corsair/http';
import { formsite } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return {
		key: 'test-key',
		options: { server: 'fs18', userDir: 'demo' },
	} as never;
}

function calls() {
	const plugin = formsite({ key: 'test-key' });
	if (!plugin.endpoints) throw new Error('missing endpoints');
	return plugin.endpoints;
}

function sent() {
	return {
		config: mockRequest.mock.calls[0]?.[0],
		options: mockRequest.mock.calls[0]?.[1],
	};
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('formsite endpoints', () => {
	it('lists forms and drops embed code', async () => {
		mockRequest.mockResolvedValue({
			forms: [
				{
					directory: 'demoform',
					name: 'Demo',
					state: 'open',
					embed_code: '<script>',
				},
			],
		});
		const result = await calls().forms.list(ctx(), {});
		expect(result).toEqual({
			forms: [{ directory: 'demoform', name: 'Demo', state: 'open' }],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://fs18.formsite.com',
			HEADERS: { Accept: 'application/json', Authorization: 'bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/v2/demo/forms',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});
	it('reads one form', async () => {
		mockRequest.mockResolvedValue({
			directory: 'demoform',
			name: 'Demo',
			embed_code: '<script>',
		});
		const result = await calls().forms.get(ctx(), { form_dir: 'demoform' });
		expect(result).toEqual({ directory: 'demoform', name: 'Demo' });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://fs18.formsite.com',
			HEADERS: { Accept: 'application/json', Authorization: 'bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/v2/demo/forms/demoform',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});
	it('lists item labels', async () => {
		mockRequest.mockResolvedValue({
			items: [{ id: '1', position: 2, label: 'Email' }],
		});
		const result = await calls().items.list(ctx(), { form_dir: 'demoform' });
		expect(result).toEqual({
			items: [{ id: '1', position: 2, label: 'Email' }],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://fs18.formsite.com',
			HEADERS: { Accept: 'application/json', Authorization: 'bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/v2/demo/forms/demoform/items',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});
	it('lists result ids and string answers', async () => {
		mockRequest.mockResolvedValue({
			results: [
				{
					id: '9',
					date_finish: '2024-01-01',
					items: { '1': { value: 'Ada' } },
				},
			],
		});
		const result = await calls().results.list(ctx(), {
			form_dir: 'demoform',
			limit: 10,
			page: 1,
		});
		expect(result).toEqual({
			results: [{ id: '9', date: '2024-01-01', values: { '1': 'Ada' } }],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://fs18.formsite.com',
			HEADERS: { Accept: 'application/json', Authorization: 'bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/v2/demo/forms/demoform/results',
		});
		expect(options?.query).toEqual({ limit: '10', page: '1' });
		expect(options?.body).toBeUndefined();
	});
	it('reads the documented results items array, multiple choice included', async () => {
		mockRequest.mockResolvedValue({
			results: [
				{
					id: '123000',
					date_finish: '2019-06-01T17:13:50Z',
					items: [
						{ id: '100', position: 0, value: 'text answer' },
						{
							id: '200',
							position: 1,
							values: [
								{ position: 0, value: 'Red' },
								{ position: 2, value: 'Other', other: 'Teal' },
							],
						},
					],
				},
			],
		});
		const result = await calls().results.list(ctx(), { form_dir: 'demoform' });
		expect(result).toEqual({
			results: [
				{
					id: '123000',
					date: '2019-06-01T17:13:50Z',
					values: { '100': 'text answer', '200': 'Red, Other (Teal)' },
				},
			],
		});
	});
	it('lists webhook urls and drops the handshake key', async () => {
		mockRequest.mockResolvedValue({
			webhooks: [
				{
					event: 'result',
					url: 'https://example.com/hook',
					handshake_key: 'secret',
				},
			],
		});
		const result = await calls().webhooks.list(ctx(), { form_dir: 'demoform' });
		expect(result).toEqual({
			webhooks: [{ event: 'result', url: 'https://example.com/hook' }],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://fs18.formsite.com',
			HEADERS: { Accept: 'application/json', Authorization: 'bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/v2/demo/forms/demoform/webhooks',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});

	it('rejects a server that is not an fs host', async () => {
		await expect(
			calls().forms.list(
				{
					key: 'test-key',
					options: { server: 'evil.com', userDir: 'demo' },
				} as never,
				{},
			),
		).rejects.toThrow('invalid server');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://example.test/path?apikey=test-key',
				},
				{
					url: 'https://example.test/path',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.forms.list(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Formsite HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
