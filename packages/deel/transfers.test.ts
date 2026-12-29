// Signed links and signed upload forms (BATCH-Y Y32, Y50, Y54). Deel answers the download routes
// with a short-lived signed link (`data.url`) and the upload routes with a signed S3 form
// (files.upload: `data.upload_parts[0]`; the timesheet upload: `data.upload_url` +
// `data.upload_fields`). The plugin reads and sends the file itself, so neither the link nor the
// form ever reaches the caller. Shapes from the spec's 200/201 schemas for GET /invoices/{id}/download,
// POST /files and POST /time-tracking/timesheets/upload-url.
import { createDeelOperation } from './endpoints';
import type { DeelContext } from './index';
import { appendFormField } from './transfers';

const KEY = 'deel-test-token-8f2c71';
const INVOICE = '7568acf4-42f7-59f7-9a88-c6fa3c51dbbc';
const SIGNED =
	'https://deel-invoices.s3.amazonaws.com/inv/7568acf4.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAEXAMPLE%2F20260410&X-Amz-Signature=9f86d081884c7d65';
const UPLOAD_FORM = 'https://deel-uploads.s3.amazonaws.com/';
const PDF = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 52, 10]);
const CSV = 'date,hours,description\n2026-04-06,8,Sprint planning\n';

type Sent = {
	url: string;
	method: string;
	headers: Headers;
	// `unknown` because the body is JSON text, a FormData or nothing.
	body: unknown;
};
let sent: Sent[] = [];

function context(): DeelContext {
	return {
		key: KEY,
		authType: 'api_key',
		options: { authType: 'api_key' },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DeelContext;
}

// `unknown` because each reply is its own JSON body, bytes or nothing.
function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			const request = input instanceof Request ? input : undefined;
			sent.push({
				url: String(request?.url ?? input),
				method: String(init?.method ?? request?.method ?? 'GET'),
				headers: new Headers(init?.headers ?? request?.headers),
				body: init?.body,
			});
			const [status, body, headers = {}] = replies[call++] ?? [500, undefined];
			if (body instanceof Uint8Array) {
				return new Response(body, { status, headers });
			}
			return body === undefined
				? new Response(null, { status, headers })
				: new Response(JSON.stringify(body), {
						status,
						headers: { 'content-type': 'application/json', ...headers },
					});
		});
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

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe('signed-link downloads (Y50, Y54)', () => {
	it('reads the invoice PDF from the signed link without Deel credentials and returns the file', async () => {
		respond(
			[200, { data: { url: SIGNED } }],
			[200, PDF, { 'content-type': 'application/pdf' }],
		);
		const file = await createDeelOperation('invoices.download')(context(), {
			id: INVOICE,
		});
		expect(sent).toHaveLength(2);
		expect(sent[0]?.url).toBe(
			`https://api.letsdeel.com/rest/invoices/${INVOICE}/download`,
		);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(sent[1]?.url).toBe(SIGNED);
		expect(sent[1]?.headers.get('authorization')).toBeNull();
		expect(file).toMatchObject({
			contentType: 'application/pdf',
			byteLength: PDF.byteLength,
			contentBase64: Buffer.from(PDF).toString('base64'),
		});
		expect(JSON.stringify(file)).not.toContain('X-Amz');
	});

	it('says a file still being prepared is not ready yet, with its task, and fetches nothing else', async () => {
		respond([
			200,
			{ data: { url: null, is_processing: true, task_id: 'task_8c1f2a' } },
		]);
		const error = await failure(
			createDeelOperation('eorAmendments.getPdf')(context(), {
				contract_id: 'm7q2v8d',
				amendment_id: 'c5b7e310-461a-5940-ab51-3da68c706cde',
			}),
		);
		expect(error.message).toBe(
			'Deel is still preparing this file (task task_8c1f2a): call eorAmendments.getPdf again in a minute',
		);
		expect(sent).toHaveLength(1);
	});

	it('keeps the signed link out of the error when it has expired', async () => {
		respond([200, { data: { url: SIGNED } }], [403, undefined]);
		const error = await failure(
			createDeelOperation('invoices.download')(context(), { id: INVOICE }),
		);
		expect(error.message).toBe(
			'Deel invoices.download: the file link answered 403; it lasts minutes, so call invoices.download again',
		);
		expect(JSON.stringify(error)).not.toContain('X-Amz');
	});

	it('refuses a link that is not https', async () => {
		respond([
			200,
			{ data: { url: 'http://deel-invoices.s3.amazonaws.com/inv.pdf' } },
		]);
		await expect(
			createDeelOperation('invoices.download')(context(), { id: INVOICE }),
		).rejects.toThrow(
			'Deel invoices.download answered with a file link that is not https',
		);
		expect(sent).toHaveLength(1);
	});
});

describe('signed upload forms (Y32)', () => {
	it('files.upload registers the file, sends it to the form (fields first, file last) and answers the handle only', async () => {
		respond(
			[
				201,
				{
					data: {
						file_id: 'f_93b7c2',
						upload_id: 'up_51d0',
						one_time_secret: 'ots_6e2a9f',
						upload_parts: [
							{
								url: UPLOAD_FORM,
								number: 1,
								size: 41,
								fields: {
									key: 'uploads/f_93b7c2',
									Policy: 'eyJleHBpcmF0aW9uIjoi',
									'X-Amz-Signature': 'a1b2c3',
								},
							},
						],
					},
				},
			],
			[204, undefined],
		);
		const handle = await createDeelOperation('files.upload')(context(), {
			file: {
				base64: Buffer.from(CSV).toString('base64'),
				filename: 'timesheet-april.csv',
				contentType: 'text/csv',
			},
			filename: 'timesheet-april.csv',
		});
		expect(sent).toHaveLength(2);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://api.letsdeel.com/rest/files');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			data: { filename: 'timesheet-april.csv', size: Buffer.byteLength(CSV) },
		});
		expect(sent[1]?.url).toBe(UPLOAD_FORM);
		expect(sent[1]?.headers.get('authorization')).toBeNull();
		const form = sent[1]?.body as FormData;
		expect([...form.keys()]).toEqual([
			'key',
			'Policy',
			'X-Amz-Signature',
			'file',
		]);
		expect(await (form.get('file') as File).text()).toBe(CSV);
		expect(handle).toEqual({
			data: { file_id: 'f_93b7c2', one_time_secret: 'ots_6e2a9f' },
		});
	});

	it('the timesheet upload sends the CSV to its form and answers the timesheet record', async () => {
		respond(
			[
				201,
				{
					data: {
						id: 'ts_2d81f0',
						created_at: '2026-04-10T09:00:00.000Z',
						updated_at: '2026-04-10T09:00:00.000Z',
						upload_url: UPLOAD_FORM,
						upload_fields: {
							key: 'timesheets/ts_2d81f0.csv',
							Policy: 'eyJ4Ijox',
						},
					},
				},
			],
			[204, undefined],
		);
		const record = await createDeelOperation('timeTrackingTimesheets.upload')(
			context(),
			{
				file: {
					base64: Buffer.from(CSV).toString('base64'),
					filename: 'week-14.csv',
					contentType: 'text/csv',
				},
				contract_id: 'm7q2v8d',
				start_date: '2026-04-06',
				end_date: '2026-04-12',
			},
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			data: {
				contract_id: 'm7q2v8d',
				start_date: '2026-04-06',
				end_date: '2026-04-12',
				file_name: 'week-14.csv',
			},
		});
		expect(sent[1]?.url).toBe(UPLOAD_FORM);
		expect([...(sent[1]?.body as FormData).keys()]).toEqual([
			'key',
			'Policy',
			'file',
		]);
		expect(record).toEqual({
			data: {
				id: 'ts_2d81f0',
				created_at: '2026-04-10T09:00:00.000Z',
				updated_at: '2026-04-10T09:00:00.000Z',
			},
		});
	});

	it('names the timesheet left without its file when the form refuses it, without the form in the error', async () => {
		respond(
			[
				201,
				{
					data: {
						id: 'ts_2d81f0',
						created_at: '2026-04-10T09:00:00.000Z',
						updated_at: '2026-04-10T09:00:00.000Z',
						upload_url: UPLOAD_FORM,
						upload_fields: {
							key: 'timesheets/ts_2d81f0.csv',
							Policy: 'eyJ4Ijox',
						},
					},
				},
			],
			[403, undefined],
		);
		const error = await failure(
			createDeelOperation('timeTrackingTimesheets.upload')(context(), {
				file: {
					base64: Buffer.from(CSV).toString('base64'),
					filename: 'week-14.csv',
				},
				contract_id: 'm7q2v8d',
				start_date: '2026-04-06',
				end_date: '2026-04-12',
			}),
		);
		expect(error.message).toBe(
			'Deel timeTrackingTimesheets.upload: the upload form answered 403. Deel made timesheet ts_2d81f0, which stays without its file (Deel can mark it UPLOAD_FAILED): read it with timeTrackingTimesheets.get before calling timeTrackingTimesheets.upload again, which makes another timesheet',
		);
		expect(JSON.stringify(error)).not.toContain('Policy');
	});
});

describe('multipart routes', () => {
	it('sends each right-to-work file as a data[files] form field', async () => {
		respond([201, { data: { id: 'rtw_1', status: 'PENDING' } }]);
		await createDeelOperation('immigration.uploadRightToWorkDocument')(
			context(),
			{
				case_id: '845615e7-e259-52af-a21b-5b27de6e6673',
				data: {
					files: [
						{
							base64: Buffer.from(PDF).toString('base64'),
							filename: 'residence-permit.pdf',
							contentType: 'application/pdf',
						},
						{
							base64: Buffer.from(PDF).toString('base64'),
							filename: 'residence-permit-back.pdf',
							contentType: 'application/pdf',
						},
					],
				},
			} as never,
		);
		const form = sent[0]?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		const files = form.getAll('data[files]') as File[];
		expect(files.map((file) => file.name)).toEqual([
			'residence-permit.pdf',
			'residence-permit-back.pdf',
		]);
		expect(sent[0]?.headers.get('content-type')).toBeNull();
	});

	it('nests objects in brackets and keeps a link-shaped object outside a file field as data', async () => {
		const form = new FormData();
		await appendFormField(
			form,
			'data',
			{
				reason: 'WORK_RELATED',
				used_time_off: { tracking_type: 'ON_PLATFORM' },
				tags: ['urgent', 'q2'],
				source: { url: 'https://boards.greenhouse.io/acme/candidates/58213' },
				is_employee_notified: true,
			},
			new Set(['data.files']),
			1024,
		);
		expect([...form.entries()]).toEqual([
			['data[reason]', 'WORK_RELATED'],
			['data[used_time_off][tracking_type]', 'ON_PLATFORM'],
			['data[tags]', 'urgent'],
			['data[tags]', 'q2'],
			[
				'data[source][url]',
				'https://boards.greenhouse.io/acme/candidates/58213',
			],
			['data[is_employee_notified]', 'true'],
		]);
		expect(sent).toHaveLength(0);
	});
});
