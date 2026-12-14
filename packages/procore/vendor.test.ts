// Literal Procore wire tests: method, URL, headers and bodies written out by
// hand from Procore's reference (developers.procore.com/reference/rest/...),
// never rebuilt from the manifest (rule 1). Response bodies are the reference's
// own examples where it has one.
import { ApiError } from 'corsair/http';
import { createProcoreOperation } from './endpoints';
import type { ProcoreContext } from './index';

const TOKEN = 'procore-test-token-7d2a41';

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or a FormData.
	body: unknown;
};

let sent: Sent[] = [];

/** Queues one answer per call, in order; a call past the queue fails (the jest setup default). */
function answers(
	...list: {
		status: number;
		// `unknown` because each answer is its own documented JSON body.
		body?: unknown;
		headers?: Record<string, string>;
	}[]
) {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const item of list) {
		spy.mockImplementationOnce(async (input, init) => {
			const headers: Record<string, string> = {};
			new Headers(init?.headers).forEach((value, key) => {
				headers[key] = value;
			});
			sent.push({
				url: String(input instanceof Request ? input.url : input),
				method: init?.method ?? 'GET',
				headers,
				body: init?.body,
			});
			return new Response(
				item.body === undefined ? null : JSON.stringify(item.body),
				{
					status: item.status,
					headers: {
						...(item.body === undefined
							? {}
							: { 'content-type': 'application/json' }),
						...(item.headers ?? {}),
					},
				},
			);
		});
	}
}

function context(
	stored: { company_id?: string; webhook_signature?: string } = {},
	options: Record<string, string> = {},
): ProcoreContext {
	return {
		key: TOKEN,
		options,
		keys: {
			get_company_id: async () => stored.company_id ?? null,
			get_webhook_signature: async () => stored.webhook_signature ?? null,
		},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ProcoreContext;
}

beforeEach(() => {
	sent = [];
});

afterEach(() => jest.restoreAllMocks());

// The project returned by List Projects in Procore's client credentials guide
// (developers.procore.com/documentation/oauth-client-credentials).
const PROJECT = {
	id: 123456,
	name: 'Demo Account Project',
	display_name: 'Demo Account Project',
	project_number: null,
	address: '5678 First Street',
	city: 'Anytown',
	state_code: 'CA',
	country_code: 'US',
	zip: '93013',
	active: true,
	company: { id: 1234, name: 'My Construction Company' },
};

describe('Procore wire', () => {
	it('lists projects with page and per_page and returns the Total, Per-Page and Link headers', async () => {
		answers({
			status: 200,
			body: [PROJECT],
			headers: {
				Total: '150',
				'Per-Page': '100',
				Link: '<https://api.procore.com/rest/v1.1/projects?company_id=1234&page=1&per_page=100>; rel="first", <https://api.procore.com/rest/v1.1/projects?company_id=1234&page=2&per_page=100>; rel="next", <https://api.procore.com/rest/v1.1/projects?company_id=1234&page=2&per_page=100>; rel="last"',
			},
		});
		const result = await createProcoreOperation('projects.list')(context(), {
			company_id: 1234,
			page: 1,
			per_page: 100,
		});
		expect(sent).toHaveLength(1);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe(
			'https://api.procore.com/rest/v1.1/projects?company_id=1234&page=1&per_page=100',
		);
		expect(sent[0]?.headers.authorization).toBe(`Bearer ${TOKEN}`);
		// The call's own company_id is the Procore-Company-Id header too.
		expect(sent[0]?.headers['procore-company-id']).toBe('1234');
		expect(result.total).toBe(150);
		expect(result.per_page).toBe(100);
		expect(result.next_page).toBe(2);
		expect(result.data[0]?.name).toBe('Demo Account Project');
	});

	it('reads the last page: no rel="next" means next_page is null', async () => {
		answers({
			status: 200,
			body: [PROJECT],
			headers: {
				Total: '150',
				'Per-Page': '100',
				Link: '<https://api.procore.com/rest/v1.1/projects?company_id=1234&page=1&per_page=100>; rel="first", <https://api.procore.com/rest/v1.1/projects?company_id=1234&page=1&per_page=100>; rel="prev"',
			},
		});
		const result = await createProcoreOperation('projects.list')(context(), {
			company_id: 1234,
			page: 2,
			per_page: 100,
		});
		expect(result.next_page).toBeNull();
	});

	it('creates an RFI with the JSON body as sent and the account company as the header', async () => {
		answers({ status: 201, body: { id: 4521, subject: 'Wall Color' } });
		await createProcoreOperation('rfis.create')(
			context({ company_id: '1234' }),
			{
				project_id: 6778,
				rfi: {
					subject: 'Wall Color',
					question: { body: 'What color should the kitchen wall be?' },
					rfi_manager_id: 1,
					due_date: '2021-07-26',
				},
			},
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://api.procore.com/rest/v1.0/projects/6778/rfis',
		);
		expect(sent[0]?.headers['procore-company-id']).toBe('1234');
		expect(sent[0]?.headers['content-type']).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			rfi: {
				subject: 'Wall Color',
				question: { body: 'What color should the kitchen wall be?' },
				rfi_manager_id: 1,
				due_date: '2021-07-26',
			},
		});
	});

	it('deletes a punch item (204) with project_id in the query', async () => {
		answers({ status: 204 });
		const result = await createProcoreOperation('punchItems.delete')(
			context({ company_id: '1234' }),
			{ id: 98765, project_id: 6778 },
		);
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			'https://api.procore.com/rest/v1.1/punch_items/98765?project_id=6778',
		);
		expect(result).toEqual({ success: true });
	});

	it('sends filters as their documented filters[...] keys', async () => {
		answers({ status: 200, body: [] });
		await createProcoreOperation('rfis.list')(context({ company_id: '1234' }), {
			project_id: 6778,
			filters: { status: 'open', created_at: '2021-07-01...2021-07-31' },
		});
		const url = new URL(String(sent[0]?.url));
		expect(url.pathname).toBe('/rest/v1.0/projects/6778/rfis');
		expect(url.searchParams.get('filters[status]')).toBe('open');
		expect(url.searchParams.get('filters[created_at]')).toBe(
			'2021-07-01...2021-07-31',
		);
	});

	it('calls a REST v2 route with the company and project in the path', async () => {
		answers({ status: 200, body: { data: [] } });
		await createProcoreOperation('submittals.list')(context(), {
			company_id: '1234',
			project_id: '6778',
			per_page: 10,
		});
		expect(sent[0]?.url).toBe(
			'https://api.procore.com/rest/v2.0/companies/1234/projects/6778/submittals?per_page=10',
		);
		expect(sent[0]?.headers['procore-company-id']).toBe('1234');
	});

	it('uses sandbox.procore.com for the sandbox environment', async () => {
		answers({
			status: 200,
			body: { id: 160586, login: 'carl.contractor@acme.com' },
		});
		await createProcoreOperation('me.get')(
			context({}, { environment: 'sandbox' }),
			{},
		);
		expect(sent[0]?.url).toBe('https://sandbox.procore.com/rest/v1.0/me');
		// Show User Info needs no Procore-Company-Id header.
		expect(sent[0]?.headers).not.toHaveProperty('procore-company-id');
	});

	it('refuses a company-scoped call with no company before sending anything', async () => {
		await expect(
			createProcoreOperation('rfis.list')(context(), { project_id: 6778 }),
		).rejects.toThrow(/needs the company: pass company_id/);
		expect(sent).toHaveLength(0);
	});

	it('sends a multipart body as Rails params with the file in its own part', async () => {
		answers({ status: 201, body: { id: 31, name: 'Daily Safety Inspection' } });
		await createProcoreOperation('formTemplates.createForCompany')(context(), {
			company_id: 1234,
			form_template: {
				name: 'Daily Safety Inspection',
				description: 'Checklist for the morning site walk',
				assign_to_new_projects: true,
			},
			fillable_pdf: {
				base64: 'JVBERi0xLjQK',
				filename: 'inspection.pdf',
				contentType: 'application/pdf',
			},
		});
		const form = sent[0]?.body;
		expect(form).toBeInstanceOf(FormData);
		const fields = form as FormData;
		expect(fields.get('form_template[name]')).toBe('Daily Safety Inspection');
		expect(fields.get('form_template[description]')).toBe(
			'Checklist for the morning site walk',
		);
		expect(fields.get('form_template[assign_to_new_projects]')).toBe('true');
		const file = fields.get('fillable_pdf');
		expect(file).toBeInstanceOf(Blob);
		expect((file as File).name).toBe('inspection.pdf');
	});

	it("fills a new hook's Authorization header from the stored webhook secret and masks it in the answer", async () => {
		answers({
			status: 201,
			body: {
				data: {
					id: '12345',
					status: 'active',
					payload_version: 'v4.0',
					namespace: 'acme-invoice-sync',
					destination_url: 'https://webhooks.acme.com/events?token=abc123',
					destination_headers: { Authorization: 'Bearer hook-secret-55' },
					company_id: '1234',
				},
			},
		});
		const result = await createProcoreOperation('hooks.createForCompany')(
			context({ webhook_signature: 'Bearer hook-secret-55' }),
			{
				company_id: '1234',
				payload_version: 'v4.0',
				namespace: 'acme-invoice-sync',
				destination_url: 'https://webhooks.acme.com/events?token=abc123',
			},
		);
		expect(sent[0]?.url).toBe(
			'https://api.procore.com/rest/v2.0/companies/1234/webhooks/hooks',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			payload_version: 'v4.0',
			namespace: 'acme-invoice-sync',
			destination_url: 'https://webhooks.acme.com/events?token=abc123',
			destination_headers: { Authorization: 'Bearer hook-secret-55' },
		});
		expect(JSON.stringify(result)).not.toContain('hook-secret-55');
		expect(JSON.stringify(result)).not.toContain('abc123');
		expect(result.data?.destination_headers).toEqual({
			Authorization: '[REDACTED]',
		});
	});

	it('refuses destination_headers from the caller (the secret never passes through the agent)', async () => {
		await expect(
			createProcoreOperation('hooks.createForCompany')(context(), {
				company_id: '1234',
				payload_version: 'v4.0',
				namespace: 'acme-invoice-sync',
				destination_url: 'https://webhooks.acme.com/events',
				destination_headers: { Authorization: 'Bearer leaked' },
			} as never),
		).rejects.toThrow(/unknown field/);
		expect(sent).toHaveLength(0);
	});

	it('masks the header values and URL path on a hook read', async () => {
		answers({
			status: 200,
			body: {
				data: {
					id: '12345',
					destination_url: 'https://hooks.zapier.com/hooks/catch/1/abc/',
					destination_headers: { Authorization: 'Bearer hook-secret-55' },
				},
			},
		});
		const result = await createProcoreOperation('hooks.getForCompany')(
			context(),
			{ company_id: '1234', id: '12345' },
		);
		expect(result.data?.destination_url).toBe(
			'https://hooks.zapier.com/[REDACTED]',
		);
		expect(result.data?.destination_headers).toEqual({
			Authorization: '[REDACTED]',
		});
	});
});

describe('Procore rate limits', () => {
	it('waits out a spike-window 429 (X-Rate-Limit-Reset a second away) and retries', async () => {
		const reset = String(Math.ceil(Date.now() / 1000) + 1);
		answers(
			{
				status: 429,
				body: { message: 'Rate limit exceeded' },
				headers: {
					'X-Rate-Limit-Limit': '3600',
					'X-Rate-Limit-Remaining': '0',
					'X-Rate-Limit-Reset': reset,
				},
			},
			{ status: 200, body: { id: 160586, login: 'carl.contractor@acme.com' } },
		);
		const result = await createProcoreOperation('me.get')(context(), {});
		expect(sent).toHaveLength(2);
		expect(result.id).toBe(160586);
	}, 10_000);

	it('returns an hourly-window 429 at once, without retryAfter, naming the reset time', async () => {
		const resetSeconds = Math.ceil(Date.now() / 1000) + 1800;
		answers({
			status: 429,
			body: { message: 'Rate limit exceeded' },
			headers: {
				'X-Rate-Limit-Limit': '3600',
				'X-Rate-Limit-Remaining': '0',
				'X-Rate-Limit-Reset': String(resetSeconds),
			},
		});
		const error = await createProcoreOperation('me.get')(context(), {}).catch(
			(caught: unknown) => caught,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(sent).toHaveLength(1);
		expect((error as ApiError).status).toBe(429);
		expect((error as ApiError).retryAfter).toBeUndefined();
		expect((error as ApiError).message).toContain(
			new Date(resetSeconds * 1000).toISOString(),
		);
	});
});

describe('files.download', () => {
	it('sends the token to Procore only and follows the redirect to storage without it', async () => {
		const pdf = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 52]);
		const calls: { url: string; auth: string | null }[] = [];
		const spy = jest.spyOn(globalThis, 'fetch');
		spy.mockImplementationOnce(async (input, init) => {
			calls.push({
				url: String(input),
				auth: new Headers(init?.headers).get('authorization'),
			});
			return new Response(null, {
				status: 302,
				headers: {
					location:
						'https://procore-storage.s3.amazonaws.com/files/drawing.pdf?X-Amz-Signature=abc',
				},
			});
		});
		spy.mockImplementationOnce(async (input, init) => {
			calls.push({
				url: String(input),
				auth: new Headers(init?.headers).get('authorization'),
			});
			return new Response(pdf, {
				status: 200,
				headers: {
					'content-type': 'application/pdf',
					'content-disposition': 'attachment; filename="A101.pdf"',
				},
			});
		});
		const { downloadProcoreFile } = await import('./endpoints/files');
		const file = await downloadProcoreFile(context(), {
			url: 'https://storage.procore.com/api/v5/files/us-east-1/pro-core.com/companies/8/01JMYXMZRBVKK0PC6XS8SA4QRE',
		});
		expect(calls[0]).toEqual({
			url: 'https://storage.procore.com/api/v5/files/us-east-1/pro-core.com/companies/8/01JMYXMZRBVKK0PC6XS8SA4QRE',
			auth: `Bearer ${TOKEN}`,
		});
		expect(calls[1]?.auth).toBeNull();
		expect(file).toMatchObject({
			contentType: 'application/pdf',
			byteLength: 8,
			filename: 'A101.pdf',
		});
	});

	it('follows a link on another public host without the token', async () => {
		const { downloadProcoreFile } = await import('./endpoints/files');
		const seen: (string | null)[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
			seen.push(new Headers(init?.headers).get('authorization'));
			return new Response(new Uint8Array([37, 80, 68, 70]), {
				status: 200,
				headers: { 'content-type': 'application/pdf' },
			});
		});
		const file = await downloadProcoreFile(context(), {
			url: 'https://files.harbor-storage.net/a101.pdf',
		});
		expect(seen).toEqual([null]);
		expect(file).toMatchObject({
			contentType: 'application/pdf',
			byteLength: 4,
		});
	});

	it('refuses an http link, an IP literal and an internal name', async () => {
		const { downloadProcoreFile } = await import('./endpoints/files');
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		for (const url of [
			'http://app.procore.com/x',
			'https://169.254.169.254/latest',
			'https://localhost/x',
			'https://files.internal/x',
		]) {
			await expect(downloadProcoreFile(context(), { url })).rejects.toThrow(
				'the url must be an https link on a public host',
			);
		}
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('keeps the reason: an expired storage link (403) and the size limit', async () => {
		const { downloadProcoreFile } = await import('./endpoints/files');
		const spy = jest.spyOn(globalThis, 'fetch');
		spy.mockImplementationOnce(
			async () =>
				new Response(null, {
					status: 302,
					headers: {
						location: 'https://procore-storage.s3.amazonaws.com/x.pdf',
					},
				}),
		);
		spy.mockImplementationOnce(
			async () => new Response('expired', { status: 403 }),
		);
		await expect(
			downloadProcoreFile(context(), {
				url: 'https://storage.procore.com/api/v5/files/x',
			}),
		).rejects.toThrow('the storage link was refused (403): it has expired');
		spy.mockImplementationOnce(
			async () =>
				new Response('x', {
					status: 200,
					headers: { 'content-length': String(30 * 1024 * 1024) },
				}),
		);
		await expect(
			downloadProcoreFile(context(), {
				url: 'https://storage.procore.com/api/v5/files/y',
			}),
		).rejects.toThrow('over the 25 MiB limit');
	});
});
