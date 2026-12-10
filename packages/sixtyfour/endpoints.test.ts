import { createCorsair } from 'corsair/core';
import { getSixtyfourOutputSchema } from './endpoints';
import { sixtyfour } from './index';
import samples from './response-examples.json';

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
			expect(JSON.parse(String(init?.body))).toEqual(input);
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

const liveKey = process.env.SIXTYFOUR_API_KEY;
(liveKey ? it : it.skip)('reads the live team credit balance', async () => {
	jest.restoreAllMocks();
	const live = createCorsair({
		plugins: [sixtyfour({ key: liveKey })],
	}).sixtyfour;
	await expect(live.api.account.getBalance({})).resolves.toHaveProperty(
		'credits',
	);
});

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
