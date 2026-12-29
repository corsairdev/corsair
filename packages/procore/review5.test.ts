// Review-6 findings on Procore's own routes: Rails list keys (Y112), JSON records under */* (Y113),
// support PIN masks (Y114, Y110), empty 2xx answers (Y105), numeric strings in answers (Y13),
// whole-word secret keys and the letter/digit guard (Y78, Y106), 503 Retry-After (Y14), the hook
// Authorization (one secret), prose enums (Y17) and the CSV route's Accept header.
import { ApiError } from 'corsair/http';
import { createProcoreOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { ProcoreContext } from './index';

function context(stored: Record<string, string> = {}): ProcoreContext {
	return {
		key: 'procore-test-token-7d2a41',
		options: {},
		tenantId: 'acme',
		keys: {
			get_company_id: async () => '8',
			get_webhook_signature: async () => stored.webhook_signature ?? null,
		},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ProcoreContext;
}

// `unknown` because a rejection can carry any value.
async function failure(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof Error) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

type Sent = { url: string; method: string; headers: Headers; body: unknown };

function answer(
	status: number,
	body: unknown,
	contentType = 'application/json',
) {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		return new Response(
			body === undefined
				? null
				: typeof body === 'string'
					? body
					: JSON.stringify(body),
			{ status, headers: { 'content-type': contentType } },
		);
	});
	return sent;
}

afterEach(() => jest.restoreAllMocks());

describe('lists go out as Rails list keys (Y112)', () => {
	it('sends a filter list as filters[id][]=a&filters[id][]=b', async () => {
		const sent = answer(200, []);
		await createProcoreOperation('trades.list')(context(), {
			company_id: 8,
			filters: { id: [41, 42] },
		} as never);
		expect(sent[0]?.url).toContain(
			'filters%5Bid%5D%5B%5D=41&filters%5Bid%5D%5B%5D=42',
		);
		expect(sent[0]?.url).not.toMatch(/filters%5Bid%5D=41/);
	});

	it('sends a top-level list on a bulk delete as ids[]=a&ids[]=b', async () => {
		const sent = answer(200, { deleted_ids: [1201, 1202], errors: [] });
		await createProcoreOperation('bimModelRevisionViewpointBulkDelete.bulk')(
			context(),
			{
				project_id: 6778,
				ids: [1201, 1202],
			},
		);
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toContain('ids%5B%5D=1201&ids%5B%5D=1202');
	});
});

describe('a JSON record documented under */* is JSON (Y113)', () => {
	it('returns the context record, not a file', async () => {
		answer(200, { data: { id: '9f1c', context_type: 'drawing_revision' } });
		const result = await createProcoreOperation('context.getById')(context(), {
			company_id: '8',
			project_id: '6778',
			context_id: '9f1c',
		});
		expect(result).toEqual({
			data: { id: '9f1c', context_type: 'drawing_revision' },
		});
	});
});

describe('support PINs never reach the agent (Y114, Y110)', () => {
	it('masks pin_plaintext on the read', async () => {
		answer(200, {
			data: {
				id: 'pin-1',
				pin_plaintext: '482913',
				expires_at: '2026-12-11T00:00:00Z',
			},
		});
		const result = await createProcoreOperation('supportPins.getActive')(
			context(),
			{
				company_id: '8',
			},
		);
		expect(JSON.stringify(result)).not.toContain('482913');
		expect(result).toMatchObject({ data: { pin_plaintext: '[REDACTED]' } });
	});

	it('masks it in a create answer of an unexpected shape too', async () => {
		answer(201, { pin: { pin_plaintext: '771204' }, note: 'refreshed' });
		const result = await createProcoreOperation('supportPins.create')(
			context(),
			{
				company_id: '8',
			},
		);
		expect(JSON.stringify(result)).not.toContain('771204');
	});
});

describe('an empty 2xx answer is success (Y105)', () => {
	it('on a read', async () => {
		answer(200, '');
		await expect(
			createProcoreOperation('trades.list')(context(), { company_id: 8 }),
		).resolves.toEqual({ success: true });
	});

	it('on a write', async () => {
		answer(200, '', 'text/plain');
		await expect(
			createProcoreOperation('timesheets.updateStatus')(context(), {
				project_id: 6778,
				timesheets: [{ id: 312, status: 'approved' }],
			} as never),
		).resolves.toEqual({ success: true });
	});
});

describe('answers take numbers as decimal strings and strings as numbers (Y13)', () => {
	it('parses hours_worked "7.5" and a numeric full_number', async () => {
		answer(200, { id: 312, hours_worked: '7.5' });
		await expect(
			createProcoreOperation('timeAndMaterialTimecard.get')(context(), {
				project_id: 6778,
				id: 312,
			}),
		).resolves.toMatchObject({ hours_worked: '7.5' });
		jest.restoreAllMocks();
		answer(200, { id: 88, full_number: 16.4 });
		await expect(
			createProcoreOperation('alerts.getIncident')(context(), {
				project_id: 6778,
				id: 88,
			}),
		).resolves.toMatchObject({ full_number: 16.4 });
	});
});

describe('the scrub keeps codes and punctuation readable (Y78, Y106)', () => {
	it('keeps a country code and a dash the call sent', async () => {
		answer(422, {
			errors: { base: ['Country code US is not allowed - pick another'] },
		});
		const error = await failure(
			createProcoreOperation('projectVendors.create')(context(), {
				project_id: 6778,
				vendor: {
					name: 'Harbor Concrete',
					country_code: 'US',
					abbreviated_name: '-',
				},
			} as never),
		);
		expect(error.message).toBe(
			'Procore 422: base: Country code US is not allowed - pick another',
		);
	});

	it("keeps the message when ' ' or '---' is sent", async () => {
		answer(422, {
			errors: {
				abbreviated_name: ['--- is already taken'],
				name: ["can't be blank"],
			},
		});
		const error = await failure(
			createProcoreOperation('projectVendors.create')(context(), {
				project_id: 6778,
				vendor: { name: ' ', abbreviated_name: '---' },
			} as never),
		);
		expect(error.message).toBe(
			"Procore 422: abbreviated_name: --- is already taken; name: can't be blank",
		);
	});
});

describe('a 503 with Retry-After is retried once, writes too (Y14)', () => {
	it('waits the Retry-After before one retry of a POST', async () => {
		const error = new ApiError(
			{ method: 'POST', url: '/rest/v1.0/projects/{project_id}/rfis' },
			{
				url: 'https://api.procore.com/rest/v1.0/projects/6778/rfis',
				ok: false,
				status: 503,
				statusText: 'Service Unavailable',
				body: {},
			},
			'Procore 503',
			{ retryAfter: 4000 },
		);
		await expect(errorHandlers.SERVER_ERROR.handler(error)).resolves.toEqual({
			maxRetries: 1,
			headersRetryAfterMs: 4000,
		});
		const plain = new ApiError(
			{ method: 'POST', url: '/rest/v1.0/projects/{project_id}/rfis' },
			{
				url: 'https://api.procore.com/rest/v1.0/projects/6778/rfis',
				ok: false,
				status: 502,
				statusText: 'Bad Gateway',
				body: {},
			},
			'Procore 502',
		);
		await expect(errorHandlers.SERVER_ERROR.handler(plain)).resolves.toEqual({
			maxRetries: 0,
		});
	});
});

describe('a hook carries one secret (review 6, item 13)', () => {
	it('sends the first stored secret as the Authorization header', async () => {
		const sent = answer(201, {
			id: 3,
			destination_url: 'https://hooks.harbor.test/procore',
		});
		await createProcoreOperation('hooks.createForCompany')(
			context({
				webhook_signature:
					'Bearer first-hook-secret\nBearer second-hook-secret',
			}),
			{
				company_id: '8',
				payload_version: 'v4.0',
				namespace: 'harbor-sync',
				destination_url: 'https://hooks.harbor.test/procore',
			},
		);
		expect(JSON.parse(String(sent[0]?.body))).toMatchObject({
			destination_headers: { Authorization: 'Bearer first-hook-secret' },
		});
	});
});

describe('prose enums are enums (Y17)', () => {
	it('refuses a misspelled timesheet status', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createProcoreOperation('timesheets.updateStatus')(context(), {
				project_id: 6778,
				timesheets: [{ id: 312, status: 'aproved' }],
			} as never),
		);
		expect(error.message).toContain('expected one of "pending"|"approved"');
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('the CSV route asks for CSV', () => {
	it('sends Accept: text/csv first and returns the file', async () => {
		const sent = answer(
			200,
			'Project or Company Name,Tool Name\nTower B,RFIs\n',
			'text/csv',
		);
		const file = await createProcoreOperation(
			'workflowBulkReplaceRequests.downloadErrorsCsv',
		)(context(), { company_id: '8', id: '373502' });
		expect(sent[0]?.headers.get('accept')).toBe(
			'application/json;q=0.5, text/csv',
		);
		expect(file).toMatchObject({ contentType: 'text/csv' });
	});
});

describe('request strings keep the spec format (Y103)', () => {
	it('refuses a date that is not one and a uuid that is not one, before any request', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const date = await failure(
			createProcoreOperation('accidentLogs.list')(context(), {
				project_id: 6778,
				log_date: 'yesterday',
			} as never),
		);
		expect(date.message).toContain(
			'log_date: Invalid input: expected a date (YYYY-MM-DD)',
		);
		const uuid = await failure(
			createProcoreOperation('adjustments.getChangeHistoryFor')(context(), {
				company_id: '8',
				project_id: '6778',
				id: '1201',
			} as never),
		);
		expect(uuid.message).toContain('id: Invalid input: expected a UUID');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('still takes a date range in a filter', async () => {
		const sent = answer(200, []);
		await createProcoreOperation('trades.list')(context(), {
			company_id: 8,
			filters: { updated_at: '2026-11-01...2026-12-01' },
		} as never);
		expect(sent[0]?.url).toContain(
			'filters%5Bupdated_at%5D=2026-11-01...2026-12-01',
		);
	});
});
