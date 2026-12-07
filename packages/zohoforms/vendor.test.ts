import { createCorsair } from 'corsair';
import { getZohoFormsInputSchema } from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import { zohoforms } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = () =>
	createCorsair({ plugins: [zohoforms({ key: 'fixture-access-token' })] })
		.zohoforms.api;

afterEach(() => jest.restoreAllMocks());

const formId = '4000000012001';

test('continues on the next page when records.info reports more', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				status: 'success',
				code: 'SUCCESS',
				data: {
					records: [
						{ id: '4000000123456', SingleLine: 'Senior Software Engineer' },
					],
					info: { page: 1, limit: 2, has_more: true },
				},
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				status: 'success',
				code: 'SUCCESS',
				data: { records: [], info: { page: 2, limit: 2, has_more: false } },
			}),
		);
	const records = api().records;
	const first = await records.list({ formId, page: 1, limit: 2 });
	expect(first.data?.info?.has_more).toBe(true);
	await expect(
		records.list({ formId, page: (first.data?.info?.page ?? 0) + 1, limit: 2 }),
	).resolves.toMatchObject({ data: { info: { has_more: false } } });
	expect(
		fetch.mock.calls.map(([url, request]) => [url, request?.method]),
	).toEqual([
		[
			'https://www.zohoapis.com/forms/v1/forms/4000000012001/records?page=1&limit=2',
			'GET',
		],
		[
			'https://www.zohoapis.com/forms/v1/forms/4000000012001/records?page=2&limit=2',
			'GET',
		],
	]);
});

test('retains the documented reason when the organization denies form access', async () => {
	const result = {
		status: 'error',
		code: 'FORBIDDEN',
		message: 'Access to this form has been denied.',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result, { status: 403 }));
	const error = await api()
		.records.create({ formId, data: { SingleLine: 'Engineer' } })
		.catch((reason: Error) => reason);
	expect(error).toMatchObject({
		status: 403,
		message: expect.stringContaining(result.message),
	});
	expect(error instanceof Error && errorHandlers.AUTH_ERROR.match(error)).toBe(
		true,
	);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/forms/v1/forms/4000000012001/records',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
});

test('submits a record with fields nested beneath data', async () => {
	const result = {
		status: 'success',
		code: 'SUCCESS',
		data: { id: '4000000123456' },
	};
	const data = {
		SubForm: [
			{ SingleLine1: 'Row 1', Number1: 2 },
			{ SingleLine1: 'Row 2', Number1: 5 },
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result, { status: 201 }));
	await expect(api().records.create({ formId, data })).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/forms/v1/forms/4000000012001/records',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({ data });
});

test('uses the separate Zoho download host and documented encoded file reference', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response('%PDF-1.7', {
			headers: { 'content-type': 'application/pdf' },
		}),
	);
	await api().files.download({
		formId: '2000022823087',
		fileReference: {
			path: '/JobApplicationForm/FileUpload/1754035200000_Resume.pdf',
			'x-field_id': '2000022828001',
			'x-record_id': '2000022830001',
		},
	});
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://download.zoho.com/v3/files/formsapi-v1/download/2000022823087?x-cli-msg=%7B%22path%22%3A%22%2FJobApplicationForm%2FFileUpload%2F1754035200000_Resume.pdf%22%2C%22x-field_id%22%3A%222000022828001%22%2C%22x-record_id%22%3A%222000022830001%22%7D',
	);
});

test('uses regional consent and sends the access token on List Forms', async () => {
	const plugin = zohoforms({ key: 'fixture-access-token', region: 'eu' });
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://accounts.zoho.eu/oauth/v2/token',
	);
	expect(plugin.oauthConfig?.authParams).toMatchObject({
		access_type: 'offline',
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ status: 'success', code: 'SUCCESS' }));
	await createCorsair({ plugins: [plugin] }).zohoforms.api.forms.list({});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.eu/forms/v1/forms',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken fixture-access-token');
});

test('enforces the report record window and numeric pagination', () => {
	const schema = getZohoFormsInputSchema('reports.listRecords');
	const args = { formId, reportId: '4000000019005', page: 1000, limit: 100 };
	expect(schema.safeParse(args).success).toBe(true);
	expect(
		schema.safeParse({ ...args, page: 1001 }).error?.issues[0]?.path,
	).toEqual(['page']);
	expect(schema.safeParse({ ...args, limit: '101' }).success).toBe(false);
});

test('requires a pattern for multi-condition searches', () => {
	const schema = getZohoFormsInputSchema('records.search');
	const conditions = [
		{ api_name: 'Email', operator: 'ends_with', value: '@example.com' },
		{ api_name: 'Date', operator: 'greater_equal', value: '2026-01-01' },
	];
	expect(schema.safeParse({ formId, search: { conditions } }).success).toBe(
		false,
	);
	expect(
		schema.safeParse({ formId, search: { conditions, pattern: '1 and 2' } })
			.success,
	).toBe(true);
});

test('requires the form ID and rejects unknown keys for the get route', () => {
	const schema = getZohoFormsInputSchema('forms.get');
	expect(schema.safeParse({ formId }).success).toBe(true);
	expect(schema.safeParse({}).success).toBe(false);
	expect(schema.safeParse({ formId, stray: 'field' }).success).toBe(false);
});
