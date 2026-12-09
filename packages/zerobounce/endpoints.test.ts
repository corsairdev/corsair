import { logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { classify, ZeroBounceAPIError } from './client';
import {
	Account,
	Files,
	Filters,
	InboxTests,
	ListEvaluator,
	Lookups,
	Validation,
} from './endpoints';
import * as F from './test-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const mockLog = jest.mocked(logEventFromContext);
const API_KEY = 'zb-test-key-0123456789abcdef';

// never parameters: every endpoint is assignable to this because parameters
// are contravariant; each returns its own output, so the shared return is unknown.
type AnyEndpoint = (ctx: never, input: never) => Promise<unknown>;

// unknown: negative cases pass values no schema accepts.
function invoke(
	endpoint: AnyEndpoint,
	input: unknown,
	region?: 'default' | 'us' | 'eu',
) {
	return endpoint(
		{ key: API_KEY, options: region ? { region } : {} } as never,
		input as never,
	);
}

let fetchMock: jest.SpyInstance;

// unknown: response bodies are arbitrary JSON.
function respond(body: unknown, status = 200) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

function respondFile(text: string) {
	fetchMock.mockResolvedValueOnce(
		new Response(text, {
			status: 200,
			headers: {
				'Content-Type': 'application/octet-stream',
				'Content-Disposition': 'attachment; filename="results.csv"',
			},
		}),
	);
}

function lastRequest() {
	const [url, init] = fetchMock.mock.calls.at(-1) as [string, RequestInit];
	const parsed = new URL(url);
	return {
		origin: parsed.origin,
		path: parsed.pathname,
		query: Object.fromEntries(parsed.searchParams),
		method: init.method,
		headers: new Headers(init.headers),
		body: init.body,
	};
}

// unknown: the fetch body arrives as an untyped value.
function formOf(body: unknown): Record<string, string> {
	expect(typeof body).toBe('string');
	return Object.fromEntries(new URLSearchParams(body as string));
}

// unknown: a rejection can be any value.
async function caught(promise: Promise<unknown>): Promise<unknown> {
	return promise.catch((error: unknown) => error);
}

beforeEach(() => {
	// Every expected call queues its own answer; anything else fails here
	// instead of reaching ZeroBounce.
	fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(() =>
			Promise.reject(new Error('unexpected fetch in a unit test')),
		);
	mockLog.mockClear();
});

afterEach(() => {
	fetchMock.mockRestore();
});

describe('account', () => {
	it('gets credits with a form POST that keeps the key out of the URL', async () => {
		respond(F.credits);
		const result = await invoke(Account.getCredits, {});

		const req = lastRequest();
		expect(req.method).toBe('POST');
		expect(req.origin).toBe('https://api.zerobounce.net');
		expect(req.path).toBe('/v2/getcredits');
		expect(req.query).toEqual({});
		expect(req.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(formOf(req.body)).toEqual({ api_key: API_KEY });
		expect(result).toEqual({ Credits: '2375323' });
	});

	it('reads {"Credits": -1} as a refused key', async () => {
		respond({ Credits: -1 });
		const error = await caught(invoke(Account.getCredits, {}));
		expect(error).toBeInstanceOf(ZeroBounceAPIError);
		expect((error as ZeroBounceAPIError).code).toBe(
			'INVALID_KEY_OR_NO_CREDITS',
		);
	});

	it('gets usage for a date range and keeps every sub_status count', async () => {
		respond(F.usage);
		const result = (await invoke(Account.getUsage, {
			start_date: '2018-01-01',
			end_date: '2019-12-12',
			// unknown: only the presence of fields is checked here.
		})) as Record<string, unknown>;

		const req = lastRequest();
		expect(req.path).toBe('/v2/getapiusage');
		expect(formOf(req.body)).toEqual({
			api_key: API_KEY,
			start_date: '2018-01-01',
			end_date: '2019-12-12',
		});
		expect(result.total).toBe(120);
		expect(result.sub_status_greylisted).toBe(6);
		expect(result.start_date).toBe('1/1/2023');
	});

	it('refuses a date that is not YYYY-MM-DD before calling', async () => {
		await expect(
			invoke(Account.getUsage, {
				start_date: '1/1/2023',
				end_date: '2023-01-30',
			}),
		).rejects.toThrow(/YYYY-MM-DD/);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('maps {"error": "Invalid Date"} to INVALID_INPUT', async () => {
		respond({ error: 'Invalid Date' });
		const error = await caught(
			invoke(Account.getUsage, {
				start_date: '2026-12-09',
				end_date: '2026-01-01',
			}),
		);
		expect((error as ZeroBounceAPIError).code).toBe('INVALID_INPUT');
		expect((error as Error).message).toBe('ZeroBounce: Invalid Date');
	});
});

describe('validation.validate', () => {
	it('sends the address and options in a form body', async () => {
		respond(F.validResult);
		const result = await invoke(Validation.validate, {
			email: 'john.doe@zerobounce.net',
			ip_address: '156.124.12.145',
			timeout: 10,
			activity_data: true,
			domain_info: true,
			await: true,
		});

		const req = lastRequest();
		expect(req.method).toBe('POST');
		expect(req.origin).toBe('https://api.zerobounce.net');
		expect(req.path).toBe('/v2/validate');
		expect(req.query).toEqual({});
		expect(formOf(req.body)).toEqual({
			api_key: API_KEY,
			email: 'john.doe@zerobounce.net',
			ip_address: '156.124.12.145',
			timeout: '10',
			activity_data: 'true',
			domain_info: 'true',
			await: 'true',
		});
		expect(result).toMatchObject({ status: 'valid', mx_found: 'true' });
	});

	it('uses the regional host for us and eu', async () => {
		respond(F.validResult);
		await invoke(Validation.validate, { email: 'valid@example.com' }, 'eu');
		expect(lastRequest().origin).toBe('https://api-eu.zerobounce.net');

		respond(F.validResult);
		await invoke(Validation.validate, { email: 'valid@example.com' }, 'us');
		expect(lastRequest().origin).toBe('https://api-us.zerobounce.net');
	});

	it('throws on a 200 that carries an error, and the key is not in it', async () => {
		respond(F.validateRefused);
		const error = await caught(
			invoke(Validation.validate, { email: 'valid@example.com' }),
		);
		expect(error).toBeInstanceOf(ZeroBounceAPIError);
		expect((error as ZeroBounceAPIError).code).toBe(
			'INVALID_KEY_OR_NO_CREDITS',
		);
		expect((error as ZeroBounceAPIError).paid).toBe(true);
		expect(JSON.stringify(error)).not.toContain(API_KEY);
		expect((error as Error).message).not.toContain(API_KEY);
	});

	it('logs the domain and the result, never the address', async () => {
		respond(F.invalidResult);
		await invoke(Validation.validate, { email: 'invalid@example.com' });
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'zerobounce.validation.validate',
			{
				domain: 'example.com',
				status: 'invalid',
				sub_status: 'mailbox_not_found',
			},
			'completed',
		);
		expect(JSON.stringify(mockLog.mock.calls)).not.toContain('invalid@');
	});

	it('refuses a timeout outside 3 to 60 seconds', async () => {
		await expect(
			invoke(Validation.validate, { email: 'valid@example.com', timeout: 90 }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('validation.validateBatch', () => {
	it('puts the key in the JSON body and sends timeout as a string', async () => {
		respond(F.batch);
		const result = (await invoke(Validation.validateBatch, {
			email_batch: [
				{ email_address: 'valid@example.com', ip_address: '1.1.1.1' },
				{ email_address: 'invalid@example.com' },
			],
			timeout: 30,
			activity_data: true,
			// unknown: only the batch length is checked here.
		})) as { email_batch: unknown[] };

		const req = lastRequest();
		expect(req.method).toBe('POST');
		expect(req.path).toBe('/v2/validatebatch');
		expect(req.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(req.body as string)).toEqual({
			api_key: API_KEY,
			email_batch: [
				{ email_address: 'valid@example.com', ip_address: '1.1.1.1' },
				{ email_address: 'invalid@example.com', ip_address: null },
			],
			timeout: '30',
			activity_data: true,
		});
		expect(result.email_batch).toHaveLength(2);
	});

	it('throws when the whole batch was refused ("all")', async () => {
		respond(F.batchRefused);
		const error = await caught(
			invoke(Validation.validateBatch, {
				email_batch: [{ email_address: 'valid@example.com' }],
			}),
		);
		expect((error as ZeroBounceAPIError).code).toBe(
			'INVALID_KEY_OR_NO_CREDITS',
		);
	});

	it('returns per-address errors without throwing', async () => {
		respond({
			email_batch: [F.validResult],
			errors: [{ error: 'Invalid email', email_address: 'nope' }],
		});
		const result = (await invoke(Validation.validateBatch, {
			email_batch: [
				{ email_address: 'john.doe@zerobounce.net' },
				{ email_address: 'nope' },
			],
			// unknown: only the error list length is checked here.
		})) as { errors: unknown[] };
		expect(result.errors).toHaveLength(1);
	});

	it('refuses more than 100 addresses', async () => {
		const email_batch = Array.from({ length: 101 }, (_, i) => ({
			email_address: `user${i}@example.com`,
		}));
		await expect(
			invoke(Validation.validateBatch, { email_batch }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('lookups', () => {
	it('scores an address', async () => {
		respond(F.score);
		const result = await invoke(Lookups.score, { email: 'mark@gmail.com' });
		const req = lastRequest();
		expect(req.path).toBe('/v2/scoring');
		expect(formOf(req.body)).toEqual({
			api_key: API_KEY,
			email: 'mark@gmail.com',
		});
		expect(result).toEqual({ email: 'mark@gmail.com', score: 10 });
	});

	it('maps a scoring syntax error to INVALID_INPUT', async () => {
		respond({ error: 'Please provide a valid email address' });
		const error = await caught(
			invoke(Lookups.score, { email: 'not-an-email' }),
		);
		expect((error as ZeroBounceAPIError).code).toBe('INVALID_INPUT');
	});

	it('gets activity data', async () => {
		respond(F.activityFound);
		const result = await invoke(Lookups.getActivity, {
			email: 'email@email.com',
		});
		expect(lastRequest().path).toBe('/v2/activity');
		expect(formOf(lastRequest().body).email).toBe('email@email.com');
		expect(result).toEqual(F.activityFound);
	});

	it('finds an email with a name and a domain', async () => {
		respond(F.emailFound);
		const result = await invoke(Lookups.findEmail, {
			domain: 'example.com',
			first_name: 'John',
			last_name: 'Doe',
		});
		const req = lastRequest();
		expect(req.path).toBe('/v2/guessformat');
		expect(formOf(req.body)).toEqual({
			api_key: API_KEY,
			domain: 'example.com',
			first_name: 'John',
			last_name: 'Doe',
		});
		expect(result).toMatchObject({ email: 'john.doe@example.com' });
	});

	it('needs a domain or a company name to find an email', async () => {
		await expect(
			invoke(Lookups.findEmail, { first_name: 'John' }),
		).rejects.toThrow(/domain/);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('reads the finder’s {"Message": ...} refusal as a key/credits error', async () => {
		respond(F.finderRefused);
		const error = await caught(
			invoke(Lookups.findEmail, { domain: 'example.com', first_name: 'John' }),
		);
		expect((error as ZeroBounceAPIError).code).toBe(
			'INVALID_KEY_OR_NO_CREDITS',
		);
	});

	it('searches a domain by company name, sending no name fields', async () => {
		respond(F.domainFormats);
		const result = await invoke(Lookups.searchDomain, {
			company_name: 'Example Company LLC',
		});
		expect(formOf(lastRequest().body)).toEqual({
			api_key: API_KEY,
			company_name: 'Example Company LLC',
		});
		expect(result).toMatchObject({
			format: 'first.last',
			other_domain_formats: expect.arrayContaining([
				{ format: 'first', confidence: 'high' },
			]),
		});
	});
});

describe('lookup event logging', () => {
	it('logs only the domain when a caller passes an address as the domain', async () => {
		respond({
			...F.domainFormats,
			domain: 'alice@example.com',
			format: null,
			failure_reason: 'DOMAIN_SYNTAX_ERROR',
		});
		await invoke(Lookups.searchDomain, { domain: 'alice@example.com' });
		// unknown: the event payload is whatever the endpoint logged.
		const payload = mockLog.mock.calls.at(-1)?.[2] as Record<string, unknown>;
		expect(payload.domain).toBe('example.com');
		expect(JSON.stringify(payload)).not.toContain('alice');
	});
});

describe('filters', () => {
	it('lists rules (a bare array)', async () => {
		respond(F.filters);
		const result = await invoke(Filters.list, {});
		expect(lastRequest().path).toBe('/v2/filters/list');
		expect(result).toEqual(F.filters);
	});

	it('adds a rule and reports the change', async () => {
		respond({ Message: 'Filter successfully added' });
		const result = await invoke(Filters.add, {
			rule: 'block',
			target: 'domain',
			value: 'example.com',
		});
		const req = lastRequest();
		expect(req.method).toBe('POST');
		expect(req.path).toBe('/v2/filters/add');
		expect(formOf(req.body)).toEqual({
			api_key: API_KEY,
			rule: 'block',
			target: 'domain',
			value: 'example.com',
		});
		expect(result).toEqual({
			success: true,
			message: 'Filter successfully added',
		});
	});

	it('answers success: false when the rule already exists', async () => {
		respond({ Message: 'Filter already exists' });
		const result = await invoke(Filters.add, {
			rule: 'block',
			target: 'domain',
			value: 'example.com',
		});
		expect(result).toEqual({
			success: false,
			message: 'Filter already exists',
		});
	});

	it('refuses a 200 with no Message instead of reporting a no-op', async () => {
		respond({});
		const error = await caught(
			invoke(Filters.add, {
				rule: 'block',
				target: 'domain',
				value: 'example.com',
			}),
		);
		expect(error).toBeInstanceOf(ZeroBounceAPIError);
		expect((error as ZeroBounceAPIError).code).toBe('REQUEST_FAILED');
	});

	it('deletes a rule', async () => {
		respond({ Message: 'Filter successfully deleted' });
		const result = await invoke(Filters.remove, {
			rule: 'allow',
			target: 'tld',
			value: '.com',
		});
		expect(lastRequest().path).toBe('/v2/filters/delete');
		expect(result).toEqual({
			success: true,
			message: 'Filter successfully deleted',
		});
	});

	it('keeps ZeroBounce’s reason on a 400 (live: bad domain syntax)', async () => {
		respond({ Error: 'Bad domain syntax for param: value' }, 400);
		const error = await caught(
			invoke(Filters.add, {
				rule: 'block',
				target: 'domain',
				value: 'x.example',
			}),
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(400);
		expect((error as Error).message).toBe(
			'ZeroBounce 400: Bad domain syntax for param: value',
		);
		// The rebuilt error holds the method and path only: no key, no form body.
		expect((error as ApiError).request).toEqual({
			method: 'POST',
			url: '/v2/filters/add',
		});
	});
});

describe('bulk files', () => {
	const file = {
		base64: Buffer.from('email\nvalid@example.com\n').toString('base64'),
		filename: 'list.csv',
	};

	it('uploads a validation file as multipart with the key as a field', async () => {
		respond(F.fileAccepted);
		const result = await invoke(Files.sendValidationFile, {
			file,
			email_address_column: 1,
			has_header_row: true,
			remove_duplicate: false,
		});

		const req = lastRequest();
		expect(req.method).toBe('POST');
		expect(req.origin).toBe('https://bulkapi.zerobounce.net');
		expect(req.path).toBe('/v2/sendfile');
		expect(req.query).toEqual({});
		const form = req.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect(form.get('api_key')).toBe(API_KEY);
		expect(form.get('email_address_column')).toBe('1');
		expect(form.get('has_header_row')).toBe('true');
		expect(form.get('remove_duplicate')).toBe('false');
		const part = form.get('file') as File;
		expect(part.name).toBe('list.csv');
		expect(part.type).toBe('text/csv');
		expect(await part.text()).toBe('email\nvalid@example.com\n');
		expect(result).toMatchObject({ file_id: F.fileAccepted.file_id });
	});

	it('uses the bulk host even when a region is set', async () => {
		respond(F.fileStatus);
		await invoke(
			Files.getValidationFileStatus,
			{ file_id: F.fileStatus.file_id },
			'eu',
		);
		expect(lastRequest().origin).toBe('https://bulkapi.zerobounce.net');
	});

	it('gets a file status with the key and id in the query', async () => {
		respond(F.fileStatus);
		const result = await invoke(Files.getValidationFileStatus, {
			file_id: F.fileStatus.file_id,
		});
		const req = lastRequest();
		expect(req.method).toBe('GET');
		expect(req.path).toBe('/v2/filestatus');
		expect(req.query).toEqual({
			api_key: API_KEY,
			file_id: F.fileStatus.file_id,
		});
		expect(result).toMatchObject({ file_status: 'Complete' });
	});

	it('maps "File cannot be found." to NOT_FOUND', async () => {
		respond(F.fileNotFound);
		const error = await caught(
			invoke(Files.getValidationFileStatus, { file_id: 'missing' }),
		);
		expect((error as ZeroBounceAPIError).code).toBe('NOT_FOUND');
		expect((error as Error).message).toBe('ZeroBounce: File cannot be found.');
	});

	it('downloads a results file as CSV text', async () => {
		respondFile('"email","ZB Status"\n"valid@example.com","valid"\n');
		const result = await invoke(Files.downloadValidationFile, {
			file_id: 'abc',
			download_type: 'combined',
			activity_data: true,
		});
		const req = lastRequest();
		expect(req.path).toBe('/v2/getfile');
		expect(req.query).toEqual({
			api_key: API_KEY,
			file_id: 'abc',
			activity_data: 'true',
			download_type: 'combined',
		});
		expect(result).toMatchObject({
			text: '"email","ZB Status"\n"valid@example.com","valid"\n',
			filename: 'abc.csv',
		});
	});

	it('returns a results file above core’s 700 KB inline default in full', async () => {
		const row = '"someone@example.com","valid"\n';
		const csv = '"email","ZB Status"\n' + row.repeat(30_000);
		expect(csv.length).toBeGreaterThan(700_000);
		respondFile(csv);
		const result = (await invoke(Files.downloadValidationFile, {
			file_id: 'big',
		})) as { text?: string };
		expect(result.text).toBe(csv);
	});

	it('reads a JSON body on download as an error, not a file', async () => {
		respond(F.fileNotFound);
		const error = await caught(
			invoke(Files.downloadValidationFile, { file_id: 'abc' }),
		);
		expect((error as ZeroBounceAPIError).code).toBe('NOT_FOUND');
	});

	it('leaves the content out when includeContent is false', async () => {
		respondFile('"email"\n');
		const result = await invoke(Files.downloadScoringFile, {
			file_id: 'abc',
			includeContent: false,
		});
		expect(lastRequest().path).toBe('/v2/scoring/getfile');
		expect(result).toMatchObject({ contentOmitted: 'not_requested' });
	});

	it('deletes a validation file', async () => {
		respond(F.fileDeleted);
		const result = await invoke(Files.deleteValidationFile, {
			file_id: F.fileDeleted.file_id,
		});
		const req = lastRequest();
		expect(req.method).toBe('GET');
		expect(req.path).toBe('/v2/deletefile');
		expect(req.query.file_id).toBe(F.fileDeleted.file_id);
		expect(result).toMatchObject({ message: 'File Deleted' });
	});

	it('requires has_header_row for a scoring upload', async () => {
		await expect(
			invoke(Files.sendScoringFile, { file, email_address_column: 1 }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('joins a list-valued message on a refused scoring upload', async () => {
		respond(F.scoringUploadRefused);
		const error = await caught(
			invoke(Files.sendScoringFile, {
				file,
				email_address_column: 1,
				has_header_row: true,
			}),
		);
		expect((error as Error).message).toBe('ZeroBounce: Error messages');
		expect((error as ZeroBounceAPIError).paid).toBe(true);
	});

	it.each([
		['sendScoringFile', '/v2/scoring/sendfile'],
		['sendEmailFinderFile', '/email-finder/sendfile'],
		['sendDomainSearchFile', '/domain-search/sendfile'],
	] as const)('%s posts to %s', async (name, path) => {
		respond(F.fileAccepted);
		const input =
			name === 'sendScoringFile'
				? { file, email_address_column: 1, has_header_row: true }
				: name === 'sendEmailFinderFile'
					? {
							file,
							domain_column: 3,
							first_name_column: 1,
							last_name_column: 2,
						}
					: { file, domain_column: 1 };
		await invoke(Files[name], input);
		expect(lastRequest().method).toBe('POST');
		expect(lastRequest().path).toBe(path);
	});

	it('needs a first-name or full-name column for a finder file', async () => {
		await expect(
			invoke(Files.sendEmailFinderFile, { file, domain_column: 1 }),
		).rejects.toThrow(/full_name_column/);
	});

	it.each([
		['getScoringFileStatus', '/v2/scoring/filestatus'],
		['deleteScoringFile', '/v2/scoring/deletefile'],
		['getEmailFinderFileStatus', '/email-finder/filestatus'],
		['deleteEmailFinderFile', '/email-finder/deletefile'],
		['getDomainSearchFileStatus', '/domain-search/filestatus'],
		['deleteDomainSearchFile', '/domain-search/deletefile'],
	] as const)('%s calls GET %s', async (name, path) => {
		respond(name.startsWith('get') ? F.fileStatus : F.fileDeleted);
		await invoke(Files[name], { file_id: 'abc' });
		expect(lastRequest()).toMatchObject({ method: 'GET', path });
		expect(lastRequest().query).toEqual({ api_key: API_KEY, file_id: 'abc' });
	});

	it.each([
		['downloadEmailFinderFile', '/email-finder/getfile'],
		['downloadDomainSearchFile', '/domain-search/getfile'],
	] as const)('%s downloads from %s', async (name, path) => {
		respondFile('"domain"\n"example.com"\n');
		await invoke(Files[name], { file_id: 'abc' });
		expect(lastRequest()).toMatchObject({ method: 'GET', path });
	});
});

describe('list evaluator', () => {
	it('uploads a list to /v2/listevaluator/ (trailing slash)', async () => {
		respond({ ...F.evaluation, status: 'processing', progress: 0 }, 201);
		const result = await invoke(ListEvaluator.evaluate, {
			file: { base64: Buffer.from('email\n').toString('base64') },
			email_address_column: 1,
		});
		const req = lastRequest();
		expect(req.path).toBe('/v2/listevaluator/');
		expect((req.body as FormData).get('email_address_column')).toBe('1');
		expect(((req.body as FormData).get('file') as File).name).toBe(
			'emails.csv',
		);
		expect(result).toMatchObject({ status: 'processing' });
	});

	it('gets a result by id in the path', async () => {
		respond(F.evaluation);
		const result = await invoke(ListEvaluator.get, {
			file_id: F.evaluation.file_id,
		});
		const req = lastRequest();
		expect(req.method).toBe('GET');
		expect(req.path).toBe(`/v2/listevaluator/${F.evaluation.file_id}/`);
		expect(req.query).toEqual({ api_key: API_KEY });
		expect(result).toMatchObject({ total_risky_percentage: 14 });
	});

	it('maps the 404 for an unknown id and keeps the reason', async () => {
		respond(
			{ detail: 'No ListEvaluatorUploads matches the given query.' },
			404,
		);
		const error = await caught(invoke(ListEvaluator.get, { file_id: 'x' }));
		expect((error as ApiError).status).toBe(404);
		expect((error as Error).message).toBe(
			'ZeroBounce 404: No ListEvaluatorUploads matches the given query.',
		);
	});

	it('sends an evaluated list on for validation', async () => {
		respond(F.evaluatedSent, 201);
		const result = await invoke(ListEvaluator.sendForValidation, {
			file_id: F.evaluation.file_id,
		});
		const req = lastRequest();
		expect(req.path).toBe('/v2/send-evaluated-file/');
		expect((req.body as FormData).get('file_id')).toBe(F.evaluation.file_id);
		expect((req.body as FormData).get('api_key')).toBe(API_KEY);
		expect(result).toMatchObject({ file_id: F.evaluatedSent.file_id });
	});
});

describe('inbox placement tests', () => {
	it('creates a test with a Bearer key and a JSON body', async () => {
		respond(F.inboxTestCreated, 201);
		const result = await invoke(InboxTests.create, {
			name: 'March campaign',
			testType: 3,
			providerIds: [1, 2],
		});
		const req = lastRequest();
		expect(req.method).toBe('POST');
		expect(req.origin).toBe('https://bulkapi.zerobounce.net');
		expect(req.path).toBe('/api/ipt/test');
		expect(req.query).toEqual({});
		expect(req.headers.get('authorization')).toBe(`Bearer ${API_KEY}`);
		expect(JSON.parse(req.body as string)).toEqual({
			name: 'March campaign',
			testType: 3,
			providerIds: [1, 2],
		});
		expect(result).toMatchObject({ identifier: 'abc123xyz789' });
	});

	it('needs senderEmail for test type 1', async () => {
		await expect(
			invoke(InboxTests.create, { name: 'March campaign', testType: 1 }),
		).rejects.toThrow(/senderEmail/);
	});

	it('lists tests with the query names ZeroBounce reads, and follows next', async () => {
		respond(F.inboxTestPage);
		const first = (await invoke(InboxTests.list, {
			status: 'finished',
			createdAfter: '2026-11-01',
			page_size: 25,
		})) as { next: string | null };
		expect(lastRequest()).toMatchObject({
			method: 'GET',
			path: '/api/ipt/tests',
		});
		expect(lastRequest().query).toEqual({
			status: 'finished',
			createdAfter: '2026-11-01',
			page_size: '25',
		});
		expect(first.next).toContain('page=2');

		respond({ ...F.inboxTestPage, next: null, results: [] });
		await invoke(InboxTests.list, { page: 2, page_size: 25 });
		expect(lastRequest().query).toEqual({ page: '2', page_size: '25' });
	});

	it('gets a test by id', async () => {
		respond(F.inboxTestPage.results[0]);
		await invoke(InboxTests.get, { id: '123' });
		expect(lastRequest()).toMatchObject({
			method: 'GET',
			path: '/api/ipt/test/123',
		});
	});

	it('deletes a finished test (200 body or 204)', async () => {
		respond({ id: '123', status: 'deleted' });
		const result = await invoke(InboxTests.remove, { id: '123' });
		expect(lastRequest()).toMatchObject({
			method: 'DELETE',
			path: '/api/ipt/test/123',
		});
		expect(result).toEqual({ id: '123', status: 'deleted' });

		fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		expect(await invoke(InboxTests.remove, { id: '124' })).toEqual({
			id: '124',
			status: 'deleted',
		});
	});

	it('does not read a null or truncated 200 as a deleted test', async () => {
		respond(null);
		expect(
			await caught(invoke(InboxTests.remove, { id: '125' })),
		).toBeInstanceOf(ZeroBounceAPIError);

		fetchMock.mockResolvedValueOnce(
			new Response('{"id": "12', {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		expect(
			await caught(invoke(InboxTests.remove, { id: '126' })),
		).toBeInstanceOf(Error);
	});

	it('keeps the reason when a running test cannot be deleted', async () => {
		respond(['In-progress tests cannot be deleted.'], 400);
		const error = await caught(invoke(InboxTests.remove, { id: '123' }));
		expect((error as Error).message).toBe(
			'ZeroBounce 400: In-progress tests cannot be deleted.',
		);
	});

	it('lists providers and test types', async () => {
		respond(F.inboxProviders);
		await invoke(InboxTests.listProviders, {});
		expect(lastRequest().path).toBe('/api/ipt/providers');

		respond(F.inboxTestTypes);
		const types = await invoke(InboxTests.listTypes, {});
		expect(lastRequest().path).toBe('/api/ipt/test-types');
		expect(types).toMatchObject({ testTypes: [{ key: 'auto_alias' }] });
	});
});

describe('classify', () => {
	it('reads the bulk host 404 text as NOT_FOUND', () => {
		expect(classify('No ListEvaluatorUploads matches the given query.')).toBe(
			'NOT_FOUND',
		);
	});

	it('stays fast on a long repeated message (CodeQL polynomial regex)', () => {
		const started = Date.now();
		expect(classify('no '.repeat(50_000))).toBe('REQUEST_FAILED');
		expect(Date.now() - started).toBeLessThan(200);
	});
});

describe('transport and firewall errors', () => {
	it('turns a firewall HTML 403 into a one-line message', async () => {
		fetchMock.mockResolvedValueOnce(
			new Response('<html>error code: 1020</html>', {
				status: 403,
				headers: { 'Content-Type': 'text/html' },
			}),
		);
		const error = await caught(invoke(Account.getCredits, {}));
		expect((error as ApiError).status).toBe(403);
		expect((error as Error).message).toMatch(/^ZeroBounce 403: refused by/);
		expect((error as ApiError).body).toEqual({});
	});

	it('marks a dropped paid request so it is not replayed', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await caught(
			invoke(Validation.validate, { email: 'valid@example.com' }),
		);
		expect(error).toBeInstanceOf(ZeroBounceAPIError);
		expect((error as ZeroBounceAPIError).transport).toBe(true);
		expect((error as ZeroBounceAPIError).paid).toBe(true);
	});

	it('marks a dropped free request as safe to replay', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await caught(invoke(Account.getCredits, {}));
		expect((error as ZeroBounceAPIError).paid).toBe(false);
		expect((error as ZeroBounceAPIError).replayable).toBe(true);
	});

	it('marks a dropped filter write as free but not replayable', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await caught(
			invoke(Filters.add, { rule: 'block', target: 'domain', value: 'a.com' }),
		);
		expect((error as ZeroBounceAPIError).paid).toBe(false);
		expect((error as ZeroBounceAPIError).replayable).toBe(false);
	});
});
