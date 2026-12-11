import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { baseUrlOf } from './client';
import { errorHandlers } from './error-handlers';
import { tiktokads } from './index';

// Literal requests and responses from TikTok's Marketing API reference
// (business-api.tiktok.com/portal/docs: /campaign/get/, /campaign/create/,
// /report/integrated/get/ and the return codes appendix), independent of the
// generated route table.
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const token = 'f1d3a0f2c5e94b7f8a6b2c4d9e0f1a2b3c4d5e6f';
const api = () =>
	createCorsair({
		plugins: [tiktokads({ authType: 'api_key', key: token })],
	}).tiktokads.api;

type Call = { url: string; method?: string; headers: Headers; body?: string };
function record(response: (call: Call) => Response) {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (input, init) => {
		const call = {
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body: init?.body === undefined ? undefined : String(init.body),
		};
		calls.push(call);
		return response(call);
	});
	return calls;
}

const envelope = (data: unknown, code = 0, message = 'OK') => ({
	code,
	message,
	request_id: '202512081530120102151570401A3E1C55',
	data,
});

it('lists campaigns with the token in Access-Token and JSON query values', async () => {
	const campaign = {
		campaign_id: '1790123456789012',
		campaign_name: 'Trail gear spring push',
		objective_type: 'TRAFFIC',
		budget: 100,
		budget_mode: 'BUDGET_MODE_TOTAL',
		operation_status: 'ENABLE',
	};
	const calls = record(() =>
		Response.json(
			envelope({
				list: [campaign],
				page_info: { page: 1, page_size: 20, total_number: 1, total_page: 1 },
			}),
		),
	);
	const page = await api().campaigns.list({
		advertiser_id: '7012345678901234567',
		fields: ['campaign_id', 'campaign_name'],
		filtering: { campaign_ids: ['1790123456789012'] },
		page_size: 20,
	});
	expect(page.data).toMatchObject({ list: [campaign] });
	expect(calls).toHaveLength(1);
	const url = new URL(calls[0]?.url ?? '');
	expect(`${url.origin}${url.pathname}`).toBe(
		'https://business-api.tiktok.com/open_api/v1.3/campaign/get/',
	);
	expect(url.searchParams.get('advertiser_id')).toBe('7012345678901234567');
	expect(url.searchParams.get('fields')).toBe(
		'["campaign_id","campaign_name"]',
	);
	expect(url.searchParams.get('filtering')).toBe(
		'{"campaign_ids":["1790123456789012"]}',
	);
	expect(url.searchParams.get('page_size')).toBe('20');
	expect(calls[0]?.method).toBe('GET');
	expect(calls[0]?.headers.get('access-token')).toBe(token);
	expect(calls[0]?.headers.get('authorization')).toBeNull();
});

it("creates a campaign with the reference page's example body", async () => {
	const calls = record(() =>
		Response.json(envelope({ campaign_id: '1790123456789012' })),
	);
	const body = {
		advertiser_id: '7012345678901234567',
		objective_type: 'TRAFFIC',
		campaign_name: 'Trail gear spring push',
		budget_mode: 'BUDGET_MODE_TOTAL',
		budget: 100,
	};
	await expect(api().campaigns.create(body)).resolves.toMatchObject({
		code: 0,
		data: { campaign_id: '1790123456789012' },
	});
	expect(calls[0]?.url).toBe(
		'https://business-api.tiktok.com/open_api/v1.3/campaign/create/',
	);
	expect(calls[0]?.method).toBe('POST');
	expect(JSON.parse(calls[0]?.body ?? '')).toEqual(body);
});

it('reads page 2 of a list with page and page_size', async () => {
	const calls = record(() =>
		Response.json(
			envelope({
				list: [{ campaign_id: '1790123456789013' }],
				page_info: { page: 2, page_size: 1, total_number: 2, total_page: 2 },
			}),
		),
	);
	const page = await api().campaigns.list({
		advertiser_id: '7012345678901234567',
		page: 2,
		page_size: 1,
	});
	expect(page.data).toMatchObject({
		list: [{ campaign_id: '1790123456789013' }],
		page_info: { page: 2, total_page: 2 },
	});
	const url = new URL(calls[0]?.url ?? '');
	expect(url.searchParams.get('page')).toBe('2');
	expect(url.searchParams.get('page_size')).toBe('1');
});

it('deletes custom audiences with a POST of their ids', async () => {
	const calls = record(() => Response.json(envelope({})));
	const body = {
		advertiser_id: '7012345678901234567',
		custom_audience_ids: ['194567890123'],
	};
	await expect(
		api().audiences.deleteCustomAudience(body),
	).resolves.toMatchObject({ code: 0 });
	expect(calls[0]?.url).toBe(
		'https://business-api.tiktok.com/open_api/v1.3/dmp/custom_audience/delete/',
	);
	expect(calls[0]?.method).toBe('POST');
	expect(JSON.parse(calls[0]?.body ?? '')).toEqual(body);
});

it("rates spend, people's data, messages and access changes destructive", () => {
	const meta = tiktokads().endpointMeta as Record<
		string,
		{ riskLevel?: string }
	>;
	const risk = (id: string) => meta[id]?.riskLevel;
	for (const id of [
		'advertisers.update',
		'businessCenters.createAdvertiser',
		'businessCenters.transferPixel',
		'audiences.createCustomAudience',
		'audiences.uploadCustomAudienceFile',
		'audiences.updateCustomAudience',
		'segments.addMapping',
		'pixels.track',
		'pixels.trackBatch',
		'apps.track',
		'apps.trackBatch',
		'offlineEventSets.track',
		'offlineEventSets.trackBatch',
		'creatives.createAutoMessage',
		'audiences.deleteCustomAudience',
	]) {
		expect([id, risk(id)]).toEqual([id, 'destructive']);
	}
});

it('sends report dimensions and metrics as JSON lists', async () => {
	const calls = record(() =>
		Response.json(
			envelope({ list: [], page_info: { page: 1, total_number: 0 } }),
		),
	);
	await api().reports.getIntegrated({
		advertiser_id: '7012345678901234567',
		report_type: 'BASIC',
		data_level: 'AUCTION_CAMPAIGN',
		dimensions: ['campaign_id', 'stat_time_day'],
		metrics: ['spend', 'impressions'],
		start_date: '2026-12-01',
		end_date: '2026-12-07',
	});
	const url = new URL(calls[0]?.url ?? '');
	expect(url.pathname).toBe('/open_api/v1.3/report/integrated/get/');
	expect(url.searchParams.get('dimensions')).toBe(
		'["campaign_id","stat_time_day"]',
	);
	expect(url.searchParams.get('metrics')).toBe('["spend","impressions"]');
	expect(url.searchParams.get('report_type')).toBe('BASIC');
});

describe('invoice download (/bc/invoice/download/)', () => {
	// "Return pdf file stream. If the API call fails, the below parameters will
	// be returned": a PDF on success, TikTok's envelope on HTTP 200 otherwise.
	const pdf = new TextEncoder().encode(
		'%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF\n',
	);
	const download = () =>
		api().businessCenters.downloadInvoice({
			bc_id: '7012345678901234567',
			invoice_id: 'BillingInvoice_7398765432109876543',
		});

	it('returns the invoice PDF as a file', async () => {
		const calls = record(
			() =>
				new Response(pdf, {
					status: 200,
					headers: { 'content-type': 'application/pdf' },
				}),
		);
		const file = (await download()) as unknown as {
			contentType: string;
			byteLength: number;
			contentBase64?: string;
		};
		expect(calls[0]?.url).toContain('/bc/invoice/download/');
		expect(file.contentType).toBe('application/pdf');
		expect(file.byteLength).toBe(pdf.byteLength);
		expect(Buffer.from(file.contentBase64 ?? '', 'base64')).toEqual(
			Buffer.from(pdf),
		);
	});

	it("raises the docs' failure that arrives as JSON with HTTP 200", async () => {
		record(() =>
			Response.json({
				code: 40104,
				message: 'The access_token is empty.',
				request_id: '202512081530120102151570401A3E1C55',
			}),
		);
		const error = await download().then(
			() => {
				throw new Error('the call succeeded');
			},
			(caught: unknown) => caught as ApiError,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(200);
		expect(error.message).toContain('40104');
	});
});

describe('return codes', () => {
	const failWith = (code: number, message: string) =>
		record(() => Response.json(envelope({}, code, message)));
	const callError = async (): Promise<ApiError> => {
		try {
			await api().campaigns.list({ advertiser_id: '7012345678901234567' });
		} catch (error) {
			return error as ApiError;
		}
		throw new Error('the call succeeded');
	};

	it('raises a parameter error that arrives with HTTP 200', async () => {
		failWith(40002, 'advertiser_id: Field must be set to a valid value.');
		const error = await callError();
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(200);
		expect(error.message).toContain(
			'TikTok Ads code 40002: advertiser_id: Field must be set to a valid value.',
		);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(error)).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(false);
	});

	it('does not retry 40100 (too many requests)', async () => {
		const calls = failWith(
			40100,
			'Too many requests. Please retry in some time.',
		);
		const error = await callError();
		expect(calls).toHaveLength(1);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		failWith(
			40133,
			"Advertiser (7012345678901234567)'s QPS (21) reached limit.",
		);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(await callError())).toBe(true);
	});

	it('maps token, permission, missing-object and service codes', async () => {
		failWith(40105, 'Access token is incorrect or has been revoked.');
		expect(errorHandlers.AUTH_ERROR.match(await callError())).toBe(true);
		failWith(40001, "You don't have permission to operate this advertiser.");
		expect(errorHandlers.AUTH_ERROR.match(await callError())).toBe(true);
		failWith(40007, 'The campaign 1790123456789012 does not exist.');
		const missing = await callError();
		expect(errorHandlers.NOT_FOUND_ERROR.match(missing)).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(missing)).toBe(true);
		// A service error on a read: built by hand, so the test doesn't sit
		// through the real retry backoff.
		const server = new ApiError(
			{ method: 'GET', url: '/campaign/get/' },
			{
				url: 'https://business-api.tiktok.com/open_api/v1.3/campaign/get/',
				ok: false,
				status: 200,
				statusText: 'code 51003',
				body: envelope({}, 51003, 'Internal service error.'),
			},
			'TikTok Ads code 51003',
		);
		expect(errorHandlers.SERVER_ERROR.match(server)).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(server)).toBe(false);
		await expect(errorHandlers.SERVER_ERROR.handler(server)).resolves.toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('returns a partially successful call (20001) as a result', async () => {
		record(() =>
			Response.json(
				envelope(
					{ campaign_ids: ['1790123456789012'] },
					20001,
					'Partially successful.',
				),
			),
		);
		await expect(
			api().campaigns.list({ advertiser_id: '7012345678901234567' }),
		).resolves.toMatchObject({ code: 20001 });
	});

	it('keeps the access token out of the error', async () => {
		failWith(40002, `Invalid token ${token}`);
		const error = await callError();
		expect(error.message).not.toContain(token);
		expect(JSON.stringify(error.body)).not.toContain(token);
		expect(error.request.headers).toBeUndefined();
	});
});

it("gives a named tenant TikTok's own base, not the factory baseUrl (rule 13)", () => {
	const options = {
		baseUrl: 'https://tiktok-proxy.northwind-outfitters.com/open_api/v1.3',
	};
	expect(baseUrlOf({ key: token, options })).toBe(
		'https://tiktok-proxy.northwind-outfitters.com/open_api/v1.3',
	);
	expect(baseUrlOf({ key: token, tenantId: 'acme', options })).toBe(
		'https://business-api.tiktok.com/open_api/v1.3',
	);
});
