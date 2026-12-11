import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import { skyvern } from './index';

const api = () =>
	createCorsair({ plugins: [skyvern({ key: 'skyvern-test-key' })] }).skyvern
		.api;
const folder = {
	folder_id: 'fld_123',
	title: 'Invoice Processing',
	description: null,
	organization_id: 'o_123',
	workflow_count: 0,
	created_at: '2026-09-30T15:20:42.160725',
	modified_at: '2026-09-30T15:20:42.160725',
};

afterEach(() => jest.restoreAllMocks());

it('pages through the folders collection', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([folder]))
		.mockResolvedValueOnce(Response.json([]));
	const folders = api().folders;
	expect(await folders.list({ page: 1, page_size: 1 })).toEqual([folder]);
	expect(await folders.list({ page: 2, page_size: 1 })).toEqual([]);
	expect(fetch.mock.calls.map(([url, req]) => [url, req?.method])).toEqual([
		['https://api.skyvern.com/v1/folders?page=1&page_size=1', 'GET'],
		['https://api.skyvern.com/v1/folders?page=2&page_size=1', 'GET'],
	]);
});

it('sends the exact JSON body to create the folder', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(folder));
	expect(await api().folders.create({ title: 'Invoice Processing' })).toEqual(
		folder,
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.skyvern.com/v1/folders',
		expect.objectContaining({
			method: 'POST',
			body: '{"title":"Invoice Processing"}',
		}),
	);
});

it('sends the delete workflow option on the query string', async () => {
	const response = { success: true };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	expect(
		await api().folders.delete({
			folder_id: 'fld_123',
			delete_workflows: false,
		}),
	).toEqual(response);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.skyvern.com/v1/folders/fld_123?delete_workflows=false',
		expect.objectContaining({
			method: 'DELETE',
			body: undefined,
		}),
	);
});

it('retains the provider detail on the documented not-found response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ detail: 'Folder not found' }, { status: 404 }),
		);
	const error = await api()
		.folders.get({ folder_id: 'fld_123' })
		.catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 404,
		message: expect.stringContaining('Folder not found'),
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(error as Error)).toBe(true);
});

it('sends the tenant key using x-api-key', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ version: 'b7fdd9a' }));
	expect(await api().server.getVersion({})).toEqual({ version: 'b7fdd9a' });
	expect(fetch.mock.calls[0]?.[0]).toBe('https://api.skyvern.com/v1/version');
	expect(new Headers(fetch.mock.calls[0]?.[1]?.headers).get('x-api-key')).toBe(
		'skyvern-test-key',
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).has('authorization'),
	).toBe(false);
});

it('starts a login run with a stored Skyvern credential', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			run_id: 'wr_123',
			status: 'queued',
			run_type: 'workflow_run',
		}),
	);
	expect(
		await api().tasks.login({
			url: 'https://example.com',
			credential_type: 'skyvern',
			credential_id: 'cred_123',
		}),
	).toHaveProperty('run_id', 'wr_123');
	expect(fetch).toHaveBeenCalledWith(
		'https://api.skyvern.com/v1/run/tasks/login',
		expect.objectContaining({
			method: 'POST',
			body: '{"url":"https://example.com","credential_type":"skyvern","credential_id":"cred_123"}',
		}),
	);
});

it('starts a file download run using the documented suffix', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			run_id: 'wr_123',
			status: 'queued',
			run_type: 'workflow_run',
		}),
	);
	expect(
		await api().tasks.downloadFiles({
			url: 'https://example.com/downloads',
			navigation_goal: 'Click Download PDF',
			download_suffix: 'report.pdf',
		}),
	).toHaveProperty('run_id', 'wr_123');
	expect(fetch).toHaveBeenCalledWith(
		'https://api.skyvern.com/v1/run/tasks/download_files',
		expect.objectContaining({
			method: 'POST',
			body: '{"url":"https://example.com/downloads","navigation_goal":"Click Download PDF","download_suffix":"report.pdf"}',
		}),
	);
});

it.each(['get', 'move'] as const)(
	'masks HTTP request headers, bodies and query values on agents.%s',
	async (action) => {
		const http = {
			block_type: 'http_request',
			label: 'precheck',
			url: 'https://example.test/work?api_key=stored-token',
			headers: { Authorization: 'Bearer stored-token' },
			body: { secret: 'stored-body' },
		};
		const workflow = {
			workflow_permanent_id: 'wpid_123',
			workflow_definition: {
				parameters: [],
				blocks: [
					http,
					{ block_type: 'for_loop', label: 'retry', loop_blocks: [http] },
				],
			},
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(workflow));
		const result = await api().agents[action]({
			workflow_permanent_id: 'wpid_123',
		});
		const masked = {
			...http,
			url: 'https://example.test/work',
			headers: { Authorization: '***' },
			body: null,
		};
		expect(result.workflow_definition?.blocks).toEqual([
			masked,
			{ block_type: 'for_loop', label: 'retry', loop_blocks: [masked] },
		]);
	},
);

it('returns run metadata and strips signed links and its live browser address', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			run_id: 'wr_123',
			status: 'completed',
			run_type: 'workflow_run',
			downloaded_files: [
				{
					filename: 'report.pdf',
					url: 'https://example.test/download?token=private',
				},
			],
			recording_url: 'https://example.test/recording?token=private',
			screenshot_urls: ['https://example.test/screenshot?token=private'],
			run_request: {
				browser_address: 'wss://example.test/browser?token=private',
			},
		}),
	);
	const result = await api().runs.get({ run_id: 'wr_123' });
	expect(result).toMatchObject({ run_id: 'wr_123', status: 'completed' });
	expect(JSON.stringify(result)).not.toContain('token=private');
});

it('returns a named tenant to Skyvern Cloud when the default tenant uses a proxy', async () => {
	const plugin = skyvern({ baseUrl: 'https://skyvern.example.test' });
	const tenant = createCorsair({
		multiTenancy: true,
		plugins: [{ ...plugin, keyBuilder: async () => 'named-account-key' }],
	}).withTenant('named');
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ version: 'b7fdd9a' }));
	await tenant.skyvern.api.server.getVersion({});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.skyvern.com/v1/version',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('retries a short Skyvern browser startup limit', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					detail: 'Too many browser sessions starting at once',
					error_code: 'too_many_starting_browser_sessions',
				},
				{ status: 429, headers: { 'Retry-After': '0' } },
			),
		)
		.mockResolvedValueOnce(Response.json({ browser_session_id: 'pbs_123' }));
	expect(await api().browserSessions.create({ timeout: 30 })).toHaveProperty(
		'browser_session_id',
		'pbs_123',
	);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('does not follow a redirect while sending the organization key', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { Location: 'https://example.com/redirect' },
		}),
	);
	await expect(api().folders.list({})).rejects.toMatchObject({ status: 302 });
	expect(fetch).toHaveBeenCalledTimes(1);
	expect(fetch.mock.calls[0]?.[1]?.redirect).toBe('manual');
});

it('rejects an ordinary success body that is not JSON', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('upstream unavailable'));
	await expect(api().server.getVersion({})).rejects.toThrow(
		'without a valid JSON body',
	);
});

it('checks known run variants before removing their provider links', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		Response.json({
			run_id: 'wr_123',
			run_type: 'workflow_run',
			status: 'completed',
			attempt: '2',
		}),
	);
	await expect(api().runs.get({ run_id: 'wr_123' })).rejects.toThrow(
		'did not match',
	);

	fetch.mockResolvedValueOnce(
		Response.json({
			run_id: 'wr_123',
			run_type: 'workflow_run',
			status: 'completed',
			recording_url: 123,
		}),
	);
	await expect(api().runs.get({ run_id: 'wr_123' })).rejects.toThrow(
		'did not match',
	);

	fetch.mockResolvedValueOnce(
		Response.json({
			run_id: 'wr_123',
			run_type: 'workflow_run',
			status: 'completed',
			recording_url: 'https://example.com/private-recording',
			output: { file_url: 'https://example.com/application-report' },
		}),
	);
	const run = await api().runs.get({ run_id: 'wr_123' });
	expect(run).not.toHaveProperty('recording_url');
	expect(run).toHaveProperty(
		'output.file_url',
		'https://example.com/application-report',
	);
});

it('rejects misspelled task and nested credential fields before fetching', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const run = { prompt: 'Read the headline', browser_sesion_id: 'pbs_1' };
	const login = {
		name: 'Portal',
		credential_type: 'password' as const,
		credential: {
			username: 'example',
			password: 'mock-password',
			unexpected: true,
		},
	};
	await expect(api().tasks.run(run)).rejects.toThrow('unknown field');
	await expect(api().credentials.create(login)).rejects.toThrow('credential');
	expect(fetch).not.toHaveBeenCalled();
});

it('keeps the browser session error code next to the vendor message', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				message: 'Browser session has expired',
				error_code: 'browser_session_expired',
			},
			{ status: 410 },
		),
	);
	await expect(
		api().browserSessions.get({ browser_session_id: 'pbs_1' }),
	).rejects.toThrow('Browser session has expired (browser_session_expired)');
});

it('clears the persisted browser profile through the documented 204 route', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api().agents.resetBrowserProfile({ workflow_permanent_id: 'wpid_123' }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.skyvern.com/v1/agents/wpid_123/browser_session/reset_profile',
		expect.objectContaining({ method: 'POST', body: undefined }),
	);
});

it('uploads a file with retention_days and downloads existing artifact bytes', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				file_id: 'file_example',
				url: 'https://example.com/file',
			}),
		)
		.mockResolvedValueOnce(
			new Response(new Uint8Array([1, 2, 3]), {
				headers: { 'content-type': 'application/octet-stream' },
			}),
		);
	await api().files.upload({
		file: {
			base64: 'AQID',
			filename: 'report.pdf',
			contentType: 'application/pdf',
		},
		retention_days: 3,
	});
	await expect(
		api().artifacts.download({ artifact_id: 'art_example' }),
	).resolves.toMatchObject({ byteLength: 3 });
	expect(fetch.mock.calls.map(([url, init]) => [url, init?.method])).toEqual([
		['https://api.skyvern.com/v1/upload_file', 'POST'],
		['https://api.skyvern.com/v1/artifacts/art_example/content', 'GET'],
	]);
	const form = fetch.mock.calls[0]?.[1]?.body as FormData;
	expect(form.get('file')).toMatchObject({
		name: 'report.pdf',
		type: 'application/pdf',
	});
	expect(form.get('retention_days')).toBe('3');
});

it('sends task and agent run inputs without changing their wire names', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				run_id: 'tsk_example',
				status: 'queued',
				run_type: 'task_v2',
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				run_id: 'wr_example',
				status: 'queued',
				run_type: 'workflow_run',
			}),
		);
	await api().tasks.run({ prompt: 'Collect the page title' });
	await api().agents.run({ agent_id: 'wpid_123', max_steps_override: 17 });
	expect(
		fetch.mock.calls.map(([url, init]) => [url, init?.method, init?.body]),
	).toEqual([
		[
			'https://api.skyvern.com/v1/run/tasks',
			'POST',
			'{"prompt":"Collect the page title"}',
		],
		[
			'https://api.skyvern.com/v1/run/agents',
			'POST',
			'{"agent_id":"wpid_123"}',
		],
	]);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('x-max-steps-override'),
	).toBe('17');
});

it('masks signed artifacts and live browser addresses on workflow retry', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			run_id: 'wr_123',
			run_type: 'workflow_run',
			status: 'running',
			recording_url: 'https://example.com/recording?signature=mock-signature',
			run_request: { browser_address: 'wss://example.com/live?key=mock-key' },
		}),
	);
	const run = await api().runs.retry({ workflow_run_id: 'wr_122' });
	expect(run).toMatchObject({ run_id: 'wr_123', status: 'running' });
	expect(run).not.toHaveProperty('recording_url');
	expect(run).not.toHaveProperty('run_request.browser_address');
});

it('preserves the full error when a two-letter proxy country appears in it', async () => {
	const message = 'No proxy is available in US region for this run';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message, error_code: 'proxy_unavailable' },
				{ status: 422 },
			),
		);
	await expect(
		api().tasks.run({
			prompt: 'Read the title',
			proxy_location: { country: 'US' },
		}),
	).rejects.toHaveProperty(
		'message',
		`Skyvern 422: ${message} (proxy_unavailable)`,
	);
});

it('sends Idempotency-Key as a header when creating an agent', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			workflow_permanent_id: 'wpid_123',
			workflow_definition: { parameters: [], blocks: [] },
		}),
	);
	await api().agents.create({
		yaml_definition:
			'title: Invoice Processing\nworkflow_definition:\n  parameters: []\n  blocks: []',
		idempotency_key: 'example-invoice-processing-key',
	});
	expect(fetch.mock.calls[0]?.[0]).toBe('https://api.skyvern.com/v1/agents');
	const init = fetch.mock.calls[0]?.[1];
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'example-invoice-processing-key',
	);
	expect(String(init?.body)).not.toContain('idempotency_key');
});

describe('error scrub of sent values', () => {
	const vendorError = (detail: string, status = 422) =>
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ detail }, { status }));

	it.each(['', ' ', '-'])(
		'leaves the vendor reason whole when %j is sent under a secret-named and a normal field (Y91, Y106)',
		async (blank) => {
			const detail = 'Invalid profile: (x) - add a value, then retry.';
			vendorError(detail);
			await expect(
				api().browserProfiles.create({
					name: 'Account QA',
					description: blank,
					proxy_session_id: blank,
				} as never),
			).rejects.toHaveProperty('message', `Skyvern 422: ${detail}`);
			vendorError(detail);
			await expect(
				api().agents.create({
					yaml_definition: 'title: Invoice Processing',
					idempotency_key: blank,
				} as never),
			).rejects.toHaveProperty('message', `Skyvern 422: ${detail}`);
		},
	);

	it('keeps only the vendor address and hosts inside an overlapping sent value (Y97, Y117)', async () => {
		vendorError(
			'Profile Private Client support@skyvern.com and bob@notskyvern.com refused; see https://docs.skyvern.com/errors and https://app.skyvern.com/profiles/acme-prod.',
		);
		await expect(
			api().browserProfiles.create({
				name: 'Private Client support@skyvern.com',
				description: 'bob@notskyvern.com',
				browser_session_id: 'acme-prod',
				workflow_run_id: 'skyvern.com',
			} as never),
		).rejects.toHaveProperty(
			'message',
			'Skyvern 422: Profile [REDACTED] support@skyvern.com and [REDACTED] refused; see https://docs.skyvern.com/errors and https://app.skyvern.com/profiles/[REDACTED].',
		);
	});

	it('masks other addresses at the vendor domain and look-alike hosts', async () => {
		vendorError('Ask jane@skyvern.com or open skyvern.com.evil.net.');
		await expect(
			api().browserProfiles.create({
				name: 'skyvern.com.evil.net',
			} as never),
		).rejects.toHaveProperty(
			'message',
			'Skyvern 422: Ask [REDACTED] or open [REDACTED].',
		);
	});
});
