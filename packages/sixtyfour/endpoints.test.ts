import { setTimeout as delay } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { getSixtyfourOutputSchema } from './endpoints';
import { sixtyfour } from './index';
import samples from './response-examples.json';

jest.mock('node:timers/promises', () => ({
	setTimeout: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-sixtyfour-key';
const { api } = createCorsair({ plugins: [sixtyfour({ key })] }).sixtyfour;
let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;

beforeEach(() => {
	jest.mocked(delay).mockClear();
	fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected fetch in a build-only test'));
});
afterEach(() => jest.restoreAllMocks());

function assertRequest(
	url: string | URL | Request,
	init: RequestInit | undefined,
	method: string,
	path: string,
) {
	expect(String(url)).toBe(`https://api.sixtyfour.ai${path}`);
	expect(init?.method).toBe(method);
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe(key);
}

it.each(samples)('parses the published $id response', ({ id, response }) => {
	expect(
		getSixtyfourOutputSchema(id).safeParse(response).error?.issues ?? [],
	).toEqual([]);
});

it('reads the credit balance with x-api-key', async () => {
	fetchMock.mockImplementationOnce(async (url, init) => {
		assertRequest(url, init, 'GET', '/v1/balance');
		expect(init?.body).toBeUndefined();
		return Response.json({ credits: 1842.5 });
	});
	await expect(api.account.getBalance({})).resolves.toEqual({
		credits: 1842.5,
	});
});

it('sends a contact request with an idempotency header and polls the returned ID', async () => {
	const jobId = 'job_3f8b2c1e-9d4a-4c1b-8e2f-6a7b5c4d3e21';
	const input = {
		person: { name: 'Alex Morgan', company: 'Acme' },
		find: ['work_email' as const],
	};
	fetchMock
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'POST', '/v1/people/contacts');
			expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
				'contact-lookup-1',
			);
			expect(JSON.parse(String(init?.body))).toEqual({
				...input,
				verify_emails: true,
				include_match_status: false,
				wait_seconds: 5,
			});
			return Response.json(
				{ job_id: jobId, status: 'queued' },
				{ status: 202 },
			);
		})
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'GET', `/v1/jobs/${jobId}`);
			return Response.json({
				job_id: jobId,
				status: 'succeeded',
				charge_credits: 0.5,
				result: {
					results_download_url:
						'https://api.sixtyfour.ai/storage/download/mock-signed-path',
				},
			});
		});
	await expect(
		api.contacts.find({ ...input, idempotencyKey: 'contact-lookup-1' }),
	).resolves.toMatchObject({ job_id: jobId, status: 'queued' });
	await expect(api.jobs.getJob({ job_id: jobId })).resolves.toMatchObject({
		job_id: jobId,
		status: 'succeeded',
		charge_credits: 0.5,
		result: {},
	});
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('sends a direct multipart file with no upload ticket', async () => {
	const content = 'company,name\nAcme,Alex Morgan';
	fetchMock.mockImplementationOnce(async (url, init) => {
		assertRequest(url, init, 'POST', '/v1/files');
		expect(new Headers(init?.headers).has('Content-Type')).toBe(false);
		const form = init?.body as FormData;
		expect([...form.keys()]).toEqual(['file']);
		const part = form.get('file') as File;
		expect(part.name).toBe('companies.csv');
		expect(await part.text()).toBe(content);
		return Response.json({
			file_id: 'file_8c2d4e6f-1a3b-4c5d-9e7f-0a1b2c3d4e5f',
			filename: 'companies.csv',
			download_url:
				'https://api.sixtyfour.ai/storage/download/mock-signed-path',
		});
	});
	await expect(
		api.files.createFile({
			file: {
				base64: Buffer.from(content).toString('base64'),
				filename: 'companies.csv',
			},
		}),
	).resolves.toEqual({
		file_id: 'file_8c2d4e6f-1a3b-4c5d-9e7f-0a1b2c3d4e5f',
		filename: 'companies.csv',
	});
});

it('returns the monitor snapshot as a file', async () => {
	const id = 'd5a8c2f1-7e6b-4a93-b012-8f6e3d9c5a42';
	const date = '2026-10-01T10:00:00+00:00';
	fetchMock.mockImplementationOnce(async (url, init) => {
		assertRequest(
			url,
			init,
			'GET',
			`/v1/monitors/${id}/snapshots/2026-10-01T10%3A00%3A00%2B00%3A00`,
		);
		return new Response('id,company\n1,Acme\n', {
			headers: { 'Content-Type': 'text/csv' },
		});
	});
	await expect(
		api.monitors.downloadSnapshot({ monitor_id: id, as_of: date }),
	).resolves.toMatchObject({
		text: 'id,company\n1,Acme\n',
		contentType: 'text/csv',
	});
});

it('does not replay an unkeyed LinkedIn enrichment job after a 503', async () => {
	fetchMock.mockImplementationOnce(async (url, init) => {
		assertRequest(url, init, 'POST', '/v1/people/linkedin-enrichment');
		return Response.json(
			{ detail: 'Temporarily unavailable', retryable: true },
			{ status: 503 },
		);
	});
	await expect(
		api.intelligence.enrichLinkedIn({
			linkedin_url: 'https://www.linkedin.com/in/example-person',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('retains the exact documented validation error fields', async () => {
	const body = {
		error_code: 'validation_error',
		detail: 'At least one field is required',
		param: 'body.fields',
		retryable: false,
		request_id: 'req_3f8b2c1e',
		errors: [
			{
				loc: ['body', 'fields'],
				msg: 'At least one field is required',
				type: 'value_error',
			},
		],
	};
	fetchMock.mockResolvedValueOnce(Response.json(body, { status: 422 }));
	const error = await api.account
		.getBalance({})
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({ status: 422, body });
});

it(
	'honors a short Retry-After delay and refuses a wait beyond a minute',
	async () => {
		const body = {
			error_code: 'rate_limited',
			detail: 'Rate limited',
			retryable: true,
		};
		fetchMock
			.mockResolvedValueOnce(
				Response.json(body, { status: 429, headers: { 'Retry-After': '0' } }),
			)
			.mockResolvedValueOnce(Response.json({ credits: 100 }))
			.mockResolvedValueOnce(
				Response.json(body, { status: 429, headers: { 'Retry-After': '61' } }),
			);
		await expect(api.account.getBalance({})).resolves.toEqual({ credits: 100 });
		await expect(api.account.getBalance({})).rejects.toMatchObject({
			status: 429,
			retryAfter: 61000,
		});
		expect(fetchMock).toHaveBeenCalledTimes(3);
	},
	process.env.CI ? 10_000 : 5_000,
);

it('rejects a whitespace-only idempotency key before submitting a paid lookup', async () => {
	await expect(
		api.contacts.find({
			person: { name: 'Alex Morgan', company: 'Acme' },
			find: ['work_email'],
			idempotencyKey: ' ',
		}),
	).rejects.toThrow(/idempotency/i);
	expect(fetchMock).not.toHaveBeenCalled();
});

it('redacts a large upload echoed by the server without changing the error type', async () => {
	const base64 = Buffer.alloc(65_536, 251).toString('base64');
	fetchMock.mockResolvedValueOnce(
		Response.json({ detail: `File rejected: ${base64}` }, { status: 400 }),
	);
	await expect(
		api.files.createFile({ file: { base64, filename: 'companies.csv' } }),
	).rejects.toMatchObject({
		status: 400,
		message: 'Sixtyfour HTTP 400: File rejected: [REDACTED]',
	});
});

it('fetches an export file server-side without returning its download URL', async () => {
	const job_id = 'job_3f8b2c1e-9d4a-4c1b-8e2f-6a7b5c4d3e21';
	const file_id = 'file_11111111-1111-4111-8111-111111111111';
	const metadata = {
		file_id,
		filename: 'export.csv',
		bytes: 7,
		download_url: 'https://api.sixtyfour.ai/storage/download/DOWNLOAD_TOKEN',
	};
	fetchMock
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'POST', '/v1/exports');
			expect(JSON.parse(String(init?.body))).toEqual({
				from: { job_id },
				format: 'csv',
				include_failed: false,
			});
			return Response.json({ job_id, status: 'queued' }, { status: 202 });
		})
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'GET', `/v1/jobs/${job_id}`);
			return Response.json({
				job_id,
				status: 'succeeded',
				result: { output_file_id: file_id },
			});
		})
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'GET', `/v1/files/${file_id}`);
			return Response.json(metadata);
		})
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'GET', '/storage/download/DOWNLOAD_TOKEN');
			return new Response('a,b\nc,d', {
				headers: { 'Content-Type': 'text/csv' },
			});
		});
	await expect(
		api.jobs.startExport({ from: { job_id }, format: 'csv' }),
	).resolves.toMatchObject({ job_id });
	await expect(api.jobs.getJob({ job_id })).resolves.toMatchObject({
		result: { output_file_id: file_id },
	});
	const file = await api.files.download({ file_id });
	expect(file).toMatchObject({ contentType: 'text/csv', byteLength: 7 });
	expect(fetchMock).toHaveBeenCalledTimes(4);
});

it('downloads a failed workflow result with a private URL and no file ID', async () => {
	const job_id = 'job_3f8b2c1e-9d4a-4c1b-8e2f-6a7b5c4d3e21';
	const result = [
		{
			filename: 'intelligence.csv',
			download_url: 'https://api.sixtyfour.ai/storage/download/FIRST',
		},
		{
			filename: 'intelligence.ndjson',
			download_url: 'https://api.sixtyfour.ai/storage/download/SECOND',
		},
	];
	fetchMock
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'GET', `/v1/jobs/${job_id}`);
			return Response.json({
				job_id,
				operation: 'workflows.run',
				status: 'failed',
				result,
			});
		})
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'GET', '/storage/download/SECOND');
			return new Response('{}', {
				headers: { 'Content-Type': 'application/x-ndjson' },
			});
		});
	await expect(
		api.jobs.downloadResult({ job_id, resultIndex: 1 }),
	).resolves.toEqual({
		filename: 'intelligence.ndjson',
		contentType: 'application/x-ndjson',
		byteLength: 2,
		text: '{}',
	});
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('downloads a job result through its output file ID', async () => {
	const job_id = 'job_3f8b2c1e-9d4a-4c1b-8e2f-6a7b5c4d3e21';
	const output_file_id = 'file_22222222-2222-4222-8222-222222222222';
	fetchMock
		.mockResolvedValueOnce(
			Response.json({ status: 'succeeded', result: { output_file_id } }),
		)
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'GET', `/v1/files/${output_file_id}`);
			return Response.json({
				filename: 'search.csv',
				download_url: 'https://api.sixtyfour.ai/storage/download/FILE_ID',
			});
		})
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'GET', '/storage/download/FILE_ID');
			return new Response('a,b', { headers: { 'Content-Type': 'text/csv' } });
		});
	await expect(api.jobs.downloadResult({ job_id })).resolves.toMatchObject({
		filename: 'search.csv',
		contentType: 'text/csv',
		byteLength: 3,
	});
});

it('refuses a file download URL outside the documented API origin', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json({
			download_url: 'https://example.test/storage/download/TOKEN',
		}),
	);
	await expect(api.files.download({ file_id: 'file_test' })).rejects.toThrow(
		'no trusted download URL',
	);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('reports a pending current PDF and later returns it with freshness headers', async () => {
	const investigation_id = '3f0e6a2c-8b1d-4c7e-9a52-1d2e3f4a5b6c';
	const path = `/v1/atlas/investigations/${investigation_id}/report.pdf`;
	fetchMock
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'GET', path);
			return new Response(null, {
				status: 202,
				headers: { 'Retry-After': '15' },
			});
		})
		.mockImplementationOnce(async (url, init) => {
			assertRequest(url, init, 'GET', path);
			return new Response('%PDF-', {
				headers: {
					'Content-Type': 'application/pdf',
					'X-Report-As-Of': '2026-11-17T12:00:00Z',
					'X-Report-Current': 'true',
				},
			});
		});
	await expect(
		api.atlas.getCurrentReportPdf({ investigation_id }),
	).resolves.toEqual({ status: 'pending', retryAfterSeconds: 15 });
	await expect(
		api.atlas.getCurrentReportPdf({ investigation_id }),
	).resolves.toMatchObject({
		contentType: 'application/pdf',
		byteLength: 5,
		reportAsOf: '2026-11-17T12:00:00Z',
		reportCurrent: true,
	});
});

it('continues Atlas through the documented idempotent route', async () => {
	const investigation_id = '3f0e6a2c-8b1d-4c7e-9a52-1d2e3f4a5b6c';
	const body = {
		resume: false,
		research_direction: 'Investigate recent publications.',
	};
	fetchMock.mockImplementationOnce(async (url, init) => {
		assertRequest(
			url,
			init,
			'POST',
			`/v1/atlas/investigations/${investigation_id}/continuations`,
		);
		expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
			'continue-atlas',
		);
		expect(JSON.parse(String(init?.body))).toEqual({
			...body,
			use_saved_instructions: true,
			keep_direction: true,
		});
		return Response.json(
			{ job_id: 'job_atlas', status: 'running' },
			{ status: 202 },
		);
	});
	await expect(
		api.atlas.continueInvestigation({
			investigation_id,
			idempotencyKey: 'continue-atlas',
			...body,
		}),
	).resolves.toMatchObject({ job_id: 'job_atlas' });
});

it('drops Atlas raw tool payloads while preserving event metadata', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json({
			events: [
				{
					id: 'evt_1',
					payload: {
						args: { password: 'fake' },
						result: 'secret',
						thinking: 'reasoning',
						storage_ref: {},
						event_id: 'evt_1',
					},
				},
			],
		}),
	);
	await expect(
		api.atlas.getEvents({ investigation_id: 'investigation_1' }),
	).resolves.toEqual({
		events: [{ id: 'evt_1', payload: { event_id: 'evt_1' } }],
	});
});

it('starts a saved workflow with capped inline rows and the vendor poll default', async () => {
	const workflow_id = '11111111-1111-4111-8111-111111111111';
	const input = [{ company_name: 'Sixtyfour' }];
	fetchMock.mockImplementationOnce(async (url, init) => {
		assertRequest(url, init, 'POST', `/v1/workflows/${workflow_id}/runs`);
		expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
			'workflow-run-1',
		);
		expect(JSON.parse(String(init?.body))).toEqual({ input, wait_seconds: 0 });
		return Response.json(
			{ job_id: 'job_test', status: 'running' },
			{ status: 202 },
		);
	});
	await expect(
		api.workflows.runWorkflow({
			workflow_id,
			input,
			idempotencyKey: 'workflow-run-1',
		}),
	).resolves.toMatchObject({ job_id: 'job_test' });
});

it('preserves the documented Atlas error code and support ID', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				detail: 'Insufficient API credits',
				code: 'payment_required',
				correlation_id: 'enrich_3f8b2c1e-9d4a-4c1b-8e2f-6a7b5c4d3e21',
				feedback:
					'Problem with this response? POST /feedback with comment and operation; include correlation_id in your comment.',
			},
			{ status: 402 },
		),
	);
	await expect(
		api.atlas.startInvestigation({
			lead_info: { name: 'Jane Doe', company: 'Acme' },
		}),
	).rejects.toMatchObject({
		message:
			'Sixtyfour HTTP 402: Insufficient API credits (payment_required) [request enrich_3f8b2c1e-9d4a-4c1b-8e2f-6a7b5c4d3e21]',
		body: {
			error_code: 'payment_required',
			request_id: 'enrich_3f8b2c1e-9d4a-4c1b-8e2f-6a7b5c4d3e21',
		},
	});
});

it('keeps engine guidance while masking the submitted lead name', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				detail: 'Engine scout cannot run task org_chart for Jane Doe.',
			},
			{ status: 403 },
		),
	);
	await expect(
		api.atlas.startInvestigation({
			engine: 'scout',
			task: 'org_chart',
			lead_info: { name: 'Jane Doe' },
		}),
	).rejects.toThrow('Engine scout cannot run task org_chart for [REDACTED].');
});

it('masks customer row values with control-like column names', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				detail: 'Profile is invalid for Confidential customer project Oriole.',
			},
			{ status: 422 },
		),
	);
	await expect(
		api.monitors.addMonitorRows({
			monitor_id: 'monitor_test',
			key_columns: ['company'],
			rows: [{ company: 'Acme', page: 'Confidential customer project Oriole' }],
		}),
	).rejects.toThrow('Profile is invalid for [REDACTED].');
});

it('reports the bulk cap and accepted input fields before fetch', async () => {
	const people = Array.from({ length: 26 }, () => ({ name: 'Example Person' }));
	await expect(
		api.contacts.find({ people, find: ['work_email'] }),
	).rejects.toThrow(/people: Too (?:big|long).*25/);
	const input = {
		person: { name: 'Example Person' },
		find: ['work_email'] as ['work_email'],
		wrongKey: true,
	};
	await expect(api.contacts.find(input)).rejects.toThrow(
		/this operation takes .*people/,
	);
	expect(fetchMock).not.toHaveBeenCalled();
});

it('sends a search continuation with only the cursor', async () => {
	fetchMock.mockResolvedValueOnce(Response.json({ results: [] }));
	await api.search.people({ cursor: 'cursor_example' });
	const request = fetchMock.mock.calls[0]?.[1];
	expect(JSON.parse(String(request?.body))).toEqual({
		cursor: 'cursor_example',
	});
});

it('does not send the bulk result default on a paged search', async () => {
	fetchMock.mockResolvedValueOnce(Response.json({ results: [] }));
	await api.search.companies({ query: 'A software company', page_size: 20 });
	const request = fetchMock.mock.calls[0]?.[1];
	expect(JSON.parse(String(request?.body))).toMatchObject({ page_size: 20 });
	expect(JSON.parse(String(request?.body))).not.toHaveProperty('max_results');
});

it('uses existing-Atlas defaults without adding row-only defaults', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json({ monitor_id: 'monitor_test' }),
	);
	await api.monitors.createMonitor({
		name: 'Atlas update',
		atlas: { investigation_id: 'inv_123' },
	} as never);
	const body = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body));
	expect(body).toMatchObject({
		first_check: 'next_tick',
		atlas: { investigation_id: 'inv_123' },
	});
	expect(body).not.toHaveProperty('type');
	expect(body).not.toHaveProperty('subject_type');
	expect(body).not.toHaveProperty('tier');
});

it('distinguishes the timeout and network failure for a paid search', async () => {
	fetchMock
		.mockRejectedValueOnce(new DOMException('Timeout', 'TimeoutError'))
		.mockRejectedValueOnce(new Error('DNS lookup failed'));
	await expect(api.search.people({ query: 'Example query' })).rejects.toThrow(
		'Sixtyfour request timed out after 90 seconds. The request may have been processed.',
	);
	await expect(api.search.people({ query: 'Example query' })).rejects.toThrow(
		'Sixtyfour request failed before receiving a response',
	);
});

it('preserves the declared monitor column and native support address', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				detail:
					'Key column domain is missing. Ask support@sixtyfour.ai about sixtyfour.ai.',
			},
			{ status: 400 },
		),
	);
	await expect(
		api.monitors.addMonitorRows({
			monitor_id: 'monitor_test',
			key_columns: ['domain'],
			rows: [{ domain: 'sixtyfour.ai' }],
		}),
	).rejects.toThrow(
		// The bare host is Sixtyfour's own (Y97 addendum).
		'Sixtyfour HTTP 400: Key column domain is missing. Ask support@sixtyfour.ai about sixtyfour.ai.',
	);
});

it('keeps a Sixtyfour docs URL but masks the rest of an overlapping row value', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				detail:
					'Row Private Client sixtyfour.ai is invalid; see https://docs.sixtyfour.ai/monitors.',
			},
			{ status: 400 },
		),
	);
	await expect(
		api.monitors.addMonitorRows({
			monitor_id: 'monitor_test',
			key_columns: ['domain'],
			rows: [{ domain: 'Private Client sixtyfour.ai' }],
		}),
	).rejects.toThrow(
		'Sixtyfour HTTP 400: Row [REDACTED] sixtyfour.ai is invalid; see https://docs.sixtyfour.ai/monitors.',
	);
});

it('lists both valid monitor field shapes when they are equally close matches', async () => {
	await expect(
		api.monitors.createMonitor({ name: 'Watch list', fields: false } as never),
	).rejects.toThrow('fields: Invalid input: expected object or array');
	expect(fetchMock).not.toHaveBeenCalled();
});

it('retries a transient Atlas GET without a retryable flag', async () => {
	fetchMock
		.mockResolvedValueOnce(
			Response.json(
				{ detail: 'Temporarily unavailable' },
				{
					status: 500,
					headers: { 'Retry-After': '0' },
				},
			),
		)
		.mockResolvedValueOnce(Response.json({ id: 'inv_123' }));
	await expect(
		api.atlas.getInvestigation({ investigation_id: 'inv_123' }),
	).resolves.toMatchObject({ id: 'inv_123' });
	expect(fetchMock).toHaveBeenCalledTimes(2);
	expect(delay).toHaveBeenCalledWith(0);
});

it('stops retrying when a second delay would exceed the total budget', async () => {
	const unavailable = () =>
		Response.json(
			{ detail: 'Temporarily unavailable' },
			{
				status: 500,
				headers: { 'Retry-After': '45' },
			},
		);
	fetchMock
		.mockResolvedValueOnce(unavailable())
		.mockResolvedValueOnce(unavailable());
	await expect(
		api.atlas.getInvestigation({ investigation_id: 'inv_123' }),
	).rejects.toThrow('Sixtyfour HTTP 500');
	expect(fetchMock).toHaveBeenCalledTimes(2);
	expect(delay).toHaveBeenCalledTimes(1);
	expect(delay).toHaveBeenCalledWith(45_000);
});

it('gives the webhook test receiver time to finish', async () => {
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	fetchMock.mockResolvedValueOnce(
		Response.json({
			attempts: 1,
			delivered: true,
			status_code: 200,
			test_event_id: '21b3e340-e326-4c01-9a42-7dc426ec4481',
		}),
	);
	await api.webhooks.sendTestEvent({
		type: 'outgoing_webhook.completed',
		url: 'https://example.test/hook',
	});
	expect(timeout).toHaveBeenCalledWith(130_000);
});

it.each([
	['an identifier', () => api.jobs.getJob({ job_id: ' ' } as never)],
	[
		'a phone number',
		() =>
			api.contacts.reverseLookup({
				phone: ' ',
				custom_id: 'lead-7',
			} as never),
	],
])(
	'keeps the vendor reason whole when %s is a lone space',
	async (_label, call) => {
		fetchMock.mockResolvedValueOnce(
			Response.json(
				{ detail: 'Invalid value: "" (empty) - add a value, then retry.' },
				{ status: 400 },
			),
		);
		await expect(call()).rejects.toThrow(
			'Sixtyfour HTTP 400: Invalid value: "" (empty) - add a value, then retry.',
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it.each([
	['an HTML page', '<html><body>Started</body></html>'],
	['an empty body', ''],
])(
	'returns a landed paid start that answered with %s',
	async (_label, body) => {
		fetchMock.mockResolvedValueOnce(new Response(body, { status: 202 }));
		await expect(
			api.jobs.cancelJob({ job_id: 'job_123' } as never),
		).resolves.toEqual({ status: 202, raw: body });
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it('returns a landed write of another shape with its status', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json({ job_id: 123, status: 'paused' }, { status: 201 }),
	);
	await expect(
		api.jobs.cancelJob({ job_id: 'job_123' } as never),
	).resolves.toEqual({
		status: 201,
		raw: { job_id: 123, status: 'paused' },
	});
});

it('gives a test-event timeout its own recovery text', async () => {
	fetchMock.mockRejectedValueOnce(new DOMException('Timeout', 'TimeoutError'));
	await expect(
		api.webhooks.sendTestEvent({
			type: 'job.succeeded',
			url: 'https://receiver.example.com/hooks',
		}),
	).rejects.toThrow(
		'The test event may still have been delivered: check your endpoint before sending another.',
	);
});
