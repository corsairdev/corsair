import { createCorsair } from 'corsair/core';
import type { FileOutput } from 'corsair/http';
import { ApiError, downloadPublicFile } from 'corsair/http';
import { createClearoutOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { ClearoutContext } from './index';
import { clearout } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-clearout-key';
const { api } = createCorsair({ plugins: [clearout({ key })] }).clearout;

afterEach(() => jest.restoreAllMocks());

function wire(
	method: string,
	url: string,
	data: unknown,
	body?: unknown,
	init?: ResponseInit,
) {
	return async (input: string | URL | Request, options?: RequestInit) => {
		expect(String(input)).toBe(url);
		expect(options?.method).toBe(method);
		expect(new Headers(options?.headers).get('Authorization')).toBe(
			`Bearer ${key}`,
		);
		if (body !== undefined)
			expect(JSON.parse(String(options?.body))).toEqual(body);
		else expect(options?.body).toBeUndefined();
		return Response.json(data, init);
	};
}

it('checks account credits with the developer API token', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		wire('GET', 'https://api.clearout.io/v2/account/credits', {
			status: 'success',
			data: { total_remaining_credits: 100 },
		}),
	);
	await expect(api.account.getCredits({})).resolves.toMatchObject({
		data: { total_remaining_credits: 100 },
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('follows the list cursor using a second POST', async () => {
	const list = 'https://api.clearout.io/v2/email_finder/list';
	const cursor = '610097bf5c6d3469958acd29';
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			wire(
				'POST',
				list,
				{
					data: [{ list_id: cursor }],
					page_info: { last_cursor: cursor },
				},
				{ limit: 1 },
			),
		)
		.mockImplementationOnce(
			wire(
				'POST',
				list,
				{
					data: [],
					page_info: { last_cursor: null },
				},
				{ limit: 1, start_after: cursor },
			),
		);
	const first = await api.finderLists.list({ limit: 1 });
	expect(first.page_info?.last_cursor).toBe(cursor);
	await expect(
		api.finderLists.list({
			limit: 1,
			start_after: first.page_info?.last_cursor,
		}),
	).resolves.toMatchObject({ data: [] });
	expect(mock).toHaveBeenCalledTimes(2);
});

it('posts the documented removal body', async () => {
	const id = '5d076c8e3b53f9b0f3cf6abb';
	const result = {
		status: 'success',
		data: {
			name: 'email_verify.xlsx',
			source: 'upload',
			created_on: '2022-05-16 10:41:30.427Z',
		},
	};
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			wire(
				'POST',
				'https://api.clearout.io/v2/email_finder/list/remove',
				result,
				{ list_id: id, ignore_result: true },
			),
		);
	await expect(
		api.finderLists.delete({ list_id: id, ignore_result: true }),
	).resolves.toEqual(result);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('refuses an upload over 100 data rows before sending it', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	const csv = [
		'Email',
		...Array.from({ length: 101 }, (_, row) => `contact+${row}@clearout.io`),
	].join('\n');
	await expect(api.verificationLists.start({ csv })).rejects.toThrow(
		'100 data rows',
	);
	expect(mock).not.toHaveBeenCalled();
});

it('keeps the error code and honors the documented reset header', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		wire(
			'POST',
			'https://api.clearout.io/v2/email_verify/instant',
			{
				status: 'failed',
				error: {
					code: 1030,
					message: 'API rate limit reached. Retry after 91 seconds.',
				},
			},
			{ email: 'test@clearout.io', timeout: 130000 },
			{ status: 429, headers: { 'x-ratelimit-reset': '91' } },
		),
	);
	const err = await api.emailVerifier
		.verify({ email: 'test@clearout.io' })
		.catch((error: unknown) => error);
	expect(err).toBeInstanceOf(ApiError);
	expect(err).toMatchObject({
		status: 429,
		retryAfter: 91000,
		message: expect.stringContaining('code 1030'),
		body: {
			code: 1030,
			message: 'API rate limit reached. Retry after 91 seconds.',
		},
	});
	expect(errorHandlers.RATE_LIMIT_ERROR.match(err as Error)).toBe(true);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('uses the named account’s reserved API origin ahead of the default tenant option', async () => {
	const ctx = {
		key,
		tenantId: 'europe',
		keys: { get_api_base: async () => 'https://api.eu.clearout.io/v2' },
		options: { baseUrl: 'https://api.clearout.io' },
	} as unknown as ClearoutContext;
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		wire('GET', 'https://api.eu.clearout.io/v2/account/credits', {
			status: 'success',
			data: { total_remaining_credits: 100 },
		}),
	);
	await expect(
		createClearoutOperation('account.getCredits')(ctx, {}),
	).resolves.toMatchObject({ status: 'success' });
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	[
		'https://api.clearout.io/v2/email_finder/bulk',
		'Name,Domain\nExample Contact,example.com',
		'clearout-finder.csv',
		'610097bf5c6d3469958acd29',
	],
	[
		'https://api.clearout.io/v2/email_verify/bulk',
		'Email\ntest@clearout.io',
		'clearout-verifier.csv',
		'5d076c8e3b53f9b0f3cf6abb',
	],
])(
	'uploads a CSV file part and returns the list ID at %s',
	async (url, csv, filename, listId) => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementationOnce(async (input, options) => {
				expect(String(input)).toBe(url);
				expect(options?.method).toBe('POST');
				expect(new Headers(options?.headers).has('Content-Type')).toBe(false);
				expect(new Headers(options?.headers).get('Authorization')).toBe(
					`Bearer ${key}`,
				);
				expect(options?.body).toBeInstanceOf(FormData);
				const form = options?.body as FormData;
				expect(form.get('ignore_duplicate_file')).toBe('false');
				expect(form.get('optimize')).toBe(
					url.includes('email_verify') ? 'highest_accuracy' : null,
				);
				expect([...form.keys()]).toEqual(
					url.includes('email_verify')
						? ['file', 'optimize', 'ignore_duplicate_file']
						: ['file', 'ignore_duplicate_file'],
				);
				const file = form.get('file');
				expect(file).toBeInstanceOf(File);
				expect(file).toMatchObject({ name: filename, type: 'text/csv' });
				expect(await (file as File).text()).toBe(csv);
				return Response.json({ status: 'success', data: { list_id: listId } });
			});
		const lists =
			filename === 'clearout-finder.csv'
				? api.finderLists
				: api.verificationLists;
		await expect(lists.start({ csv })).resolves.toMatchObject({
			data: { list_id: listId },
		});
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it.each([
	[
		'finder',
		'https://api.clearout.io/v2/email_finder/bulk/progress_status?list_id=5d076c8e3b53f9b0f3cf6abb',
	],
	[
		'verify',
		'https://api.clearout.io/v2/email_verify/bulk/progress_status?list_id=5d076c8e3b53f9b0f3cf6abb',
	],
])(
	'polls %s by the list ID and returns the documented percentile',
	async (kind, url) => {
		const data = { progress_status: 'running', percentile: 18 };
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementationOnce(wire('GET', url, { status: 'success', data }));
		const lists = kind === 'finder' ? api.finderLists : api.verificationLists;
		await expect(
			lists.getStatus({ list_id: '5d076c8e3b53f9b0f3cf6abb' }),
		).resolves.toMatchObject({ data });
	},
);

it.each([
	['finder', 'https://api.clearout.io/v2/email_finder/download/result'],
	['verify', 'https://api.clearout.io/v2/download/result'],
])(
	'requests a %s download using the documented POST body',
	async (kind, url) => {
		const data = {
			url: 'https://downloads.example.com/clearout-export.csv?X-Amz-Signature=fake',
		};
		jest.mocked(downloadPublicFile).mockResolvedValueOnce({
			url: data.url,
			bytes: Buffer.from('a,b'),
			contentType: 'text/csv',
		});
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementationOnce(
				wire(
					'POST',
					url,
					{ status: 'success', data },
					{ list_id: '5d076c8e3b53f9b0f3cf6abb' },
				),
			);
		const lists = kind === 'finder' ? api.finderLists : api.verificationLists;
		const result: FileOutput = await lists.download({
			list_id: '5d076c8e3b53f9b0f3cf6abb',
		});
		expect(result).toMatchObject({
			byteLength: 3,
			contentType: 'text/csv',
			text: 'a,b',
		});
		expect(result).not.toHaveProperty('url');
		expect(downloadPublicFile).toHaveBeenCalledWith(data.url, {
			maxBytes: 26214400,
			timeoutMs: 60000,
		});
	},
);

it('returns a safe origin error instead of serializing an invalid customer value', async () => {
	const ctx = {
		key,
		tenantId: 'europe',
		keys: { get_api_base: async () => 'invalid-with-private-value' },
		options: {},
	} as unknown as ClearoutContext;
	const error = await createClearoutOperation('account.getCredits')(
		ctx,
		{},
	).catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		message: 'Use the HTTPS Clearout API origin from the account dashboard',
	});
	expect(error).not.toHaveProperty('input');
});

it.each([true, undefined])(
	'retains only the queue identifier with queue=%s',
	async (queue) => {
		const queueId = 'qid_5d076c8e3b53f9b0f3cf6abb';
		const body = {
			name: 'Jane Doe',
			domain: 'example.test',
			...(queue === undefined ? {} : { queue }),
		};
		jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
			wire(
				'POST',
				'https://api.clearout.io/v2/email_finder/instant',
				{
					status: 'error',
					error: {
						message: 'A Timeout Occurred',
						additional_info: { queue_id: queueId, resource_value: 'Jane Doe' },
					},
				},
				{ ...body, queue: queue ?? true, timeout: 30000 },
				{ status: 524 },
			),
		);
		const error = await api.emailFinder
			.find(body)
			.catch((failure: unknown) => failure);
		expect(error).toMatchObject({ status: 524 });
		expect(error).toHaveProperty('body.message', 'A Timeout Occurred');
		expect(error).toHaveProperty('body.additional_info');
		expect((error as ApiError).body).toEqual({
			message: 'A Timeout Occurred',
			additional_info: { queue_id: queueId },
		});
	},
);

it('counts a quoted newline as part of one contact record and sends the original bytes', async () => {
	const csv = [
		'Name,Domain',
		'"Jane\nDoe",example.test',
		...Array.from({ length: 99 }, (_, i) => `Contact ${i},example.test`),
	].join('\r\n');
	const id = '5d076c8e3b53f9b0f3cf6abb';
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (_url, options) => {
			const file = (options?.body as FormData).get('file') as File;
			expect(await file.text()).toBe(csv);
			return Response.json({ status: 'success', data: { list_id: id } });
		});
	await expect(api.finderLists.start({ csv })).resolves.toHaveProperty(
		'data.list_id',
		id,
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('returns a landed start with a numeric list identifier as its raw answer', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ status: 'success', data: { list_id: 42 } }),
		);
	// The upload was accepted and billed: a throw would invite a second job (Y90).
	await expect(
		api.finderLists.start({ csv: 'Name,Domain\nJane Doe,example.test' }),
	).resolves.toEqual({
		status: 200,
		raw: { status: 'success', data: { list_id: 42 } },
	});
});

it.each([
	['an HTML page', '<html><body>Queued</body></html>'],
	['an empty body', ''],
])(
	'returns a landed bulk start that answered with %s',
	async (_label, body) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(body, { status: 200 }));
		await expect(
			api.verificationLists.start({ csv: 'Email\njane@example.test' } as never),
		).resolves.toEqual({ status: 200, raw: body });
	},
);

it('strips a signed link from a landed answer of another shape', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			status: 'success',
			data: {
				list_id: 42,
				url: 'https://exports.example.test/list.csv?signature=secret-sig&id=7',
			},
		}),
	);
	// `list_id` as a number does not match the documented schema.
	const result = await api.verificationLists.start({
		csv: 'Email\njane@example.test',
	} as never);
	expect(result).toMatchObject({ status: 200 });
	expect(JSON.stringify(result)).not.toContain('secret-sig');
});

it.each([
	[
		'an identifier',
		() => api.verificationLists.getStatus({ list_id: ' ' } as never),
	],
	['a person name', () => api.names.validate({ name: ' ' } as never)],
])(
	'keeps the vendor reason whole when %s is a lone space',
	async (_label, call) => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					status: 'failed',
					error: {
						code: 1000,
						message: 'Invalid value: "" (empty) - add a value, then retry.',
					},
				},
				{ status: 400 },
			),
		);
		await expect(call()).rejects.toThrow(
			'Invalid value: "" (empty) - add a value, then retry.',
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it('preserves Clearout status while redacting an echoed large CSV', async () => {
	const csv = `Name,Domain\n${'a'.repeat(100_000)},example.test`;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: { code: 3001, message: `File rejected: ${csv}` } },
				{ status: 400 },
			),
		);
	await expect(api.finderLists.start({ csv })).rejects.toMatchObject({
		status: 400,
		body: { code: 3001, message: 'File rejected: [REDACTED]' },
	});
});

it('preserves the vendor autocomplete validation reasons', async () => {
	const reasons = [
		{
			field: ['query'],
			location: 'query',
			messages: ['"query" is required'],
			types: ['any.required'],
		},
	];
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ status: 'failed', error: { message: 'validation failed', reasons } },
				{ status: 400 },
			),
		);
	await expect(
		api.companies.suggestDomains({ query: 'Apple' }),
	).rejects.toMatchObject({
		status: 400,
		message: 'Clearout HTTP 400: validation failed: "query" is required',
		body: { message: 'validation failed', reasons },
	});
});

it('keeps the documented 401 reason and the 402 required credit count', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					status: 'failed',
					error: {
						code: 1000,
						message: 'Invalid API Token, please generate new token',
					},
				},
				{ status: 401 },
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{
					status: 'failed',
					error: {
						message: 'Insufficient credits',
						additional_info: { required_credits: 20 },
					},
				},
				{ status: 402 },
			),
		);
	await expect(api.account.getCredits({})).rejects.toMatchObject({
		status: 401,
		body: {
			code: 1000,
			message: 'Invalid API Token, please generate new token',
		},
	});
	await expect(
		api.finderLists.start({ csv: 'Name,Domain\nExample Contact,example.com' }),
	).rejects.toMatchObject({
		status: 402,
		message: expect.stringContaining('requires 20 credits'),
		body: { additional_info: { required_credits: 20 } },
	});
});

it('honors a reset epoch on the public autocomplete endpoint', async () => {
	jest.spyOn(Date, 'now').mockReturnValue(1796869800000);
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				status: 'failed',
				error: {
					code: 1030,
					message: 'API rate limit reached. Retry after 133 seconds.',
				},
			},
			{ status: 429, headers: { 'x-ratelimit-reset': '1796869933' } },
		),
	);
	await expect(
		api.companies.suggestDomains({ query: 'Apple' }),
	).rejects.toMatchObject({ status: 429, retryAfter: 133000 });
	expect(mock).toHaveBeenCalledTimes(1);
});

it('refuses a nested list filter typo before sending it', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.finderLists.list({
			limit: 1,
			filter: { date_range: 'ps_today', bogus: 1 },
		} as never),
	).rejects.toThrow('filter: 1 unknown field');
	expect(mock).not.toHaveBeenCalled();
});

it('strips signed query parameters from URLs embedded in other results', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			status: 'success',
			data: { url: 'https://example.test/results.csv?X-Amz-Signature=fake' },
		}),
	);
	await expect(api.account.getCredits({})).resolves.toMatchObject({
		data: { url: 'https://example.test/results.csv' },
	});
});

it('keeps CSV headers and vendor support in a bulk validation error', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					message:
						'Name and Domain columns are required; contact support@clearout.io about Example Contact.',
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		api.finderLists.start({ csv: 'Name,Domain\nExample Contact,example.com' }),
	).rejects.toMatchObject({
		message:
			'Clearout HTTP 400: Name and Domain columns are required; contact support@clearout.io about [REDACTED].',
	});
});

it('keeps the declared threshold values in a vendor validation error', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					message: 'gibberish_threshold must be one of [off, medium, high]',
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		api.names.validate({
			name: 'Example Contact',
			settings: { gibberish_threshold: 'medium' },
		}),
	).rejects.toMatchObject({
		message:
			'Clearout HTTP 400: gibberish_threshold must be one of [off, medium, high]',
	});
});

it('preserves the storage failure without exposing the signed result URL', async () => {
	const url = 'https://downloads.example.com/export.csv?X-Amz-Signature=fake';
	jest
		.mocked(downloadPublicFile)
		.mockRejectedValueOnce(
			new Error(
				'Could not download the file (403). Its URL must be publicly reachable.',
			),
		);
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ status: 'success', data: { url } }));
	await expect(
		api.verificationLists.download({ list_id: '5d076c8e3b53f9b0f3cf6abb' }),
	).rejects.toMatchObject({
		message:
			'Could not download the file (403). Its URL must be publicly reachable.',
	});
});

it('preserves an invalid storage redirect reason without retaining its signed URL', async () => {
	const url =
		'https://downloads.example.com/export.csv?X-Amz-Signature=synthetic';
	const invalid = Object.assign(new TypeError('Invalid URL'), {
		code: 'ERR_INVALID_URL',
		base: url,
	});
	jest.mocked(downloadPublicFile).mockRejectedValueOnce(invalid);
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ status: 'success', data: { url } }));
	const error = await api.verificationLists
		.download({ list_id: '5d076c8e3b53f9b0f3cf6abb' })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		message: 'Clearout storage returned an invalid redirect URL.',
	});
	expect(error).not.toHaveProperty('base');
	expect(error).not.toHaveProperty('cause');
});

it('redacts a short name from a person validation error', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: { message: 'Invalid name Li.' } },
				{ status: 400 },
			),
		);
	await expect(api.names.validate({ name: 'Li' })).rejects.toThrow(
		'Invalid name [REDACTED].',
	);
});

it('keeps CSV column names with a quoted header and a carriage-return record separator', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: { message: 'Email column rejected for Example Contact.' } },
				{ status: 400 },
			),
		);
	await expect(
		api.finderLists.start({
			csv: '"Name,Initial",Email\rExample Contact,example@example.com',
		}),
	).rejects.toThrow('Email column rejected for [REDACTED].');
});

it('keeps short prose and case-sensitive field labels in a vendor error', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					message: 'Data field must be in range; data remains optional.',
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		api.companies.suggestDomains({ query: 'Data' }),
	).rejects.toMatchObject({
		message:
			'Clearout HTTP 400: [REDACTED] field must be in range; data remains optional.',
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					message: 'IN must be in range.',
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		api.companies.suggestDomains({ query: 'IN' }),
	).rejects.toMatchObject({
		message: 'Clearout HTTP 400: IN must be in range.',
	});
});

it('keeps a CSV row number while redacting an input email', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					message: 'Row 1 is invalid; valid@example.com failed verification.',
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		api.verificationLists.start({ csv: 'Email,Rank\nvalid@example.com,1' }),
	).rejects.toMatchObject({
		message:
			'Clearout HTTP 400: Row 1 is invalid; [REDACTED] failed verification.',
	});
});

it('adds the app hint only on an oversized export', async () => {
	jest
		.mocked(downloadPublicFile)
		.mockRejectedValueOnce(
			new Error('The file is larger than the 25 MB limit.'),
		);
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			status: 'success',
			data: {
				url: 'https://downloads.example.com/export.csv?signature=synthetic',
			},
		}),
	);
	await expect(
		api.verificationLists.download({ list_id: '5d076c8e3b53f9b0f3cf6abb' }),
	).rejects.toMatchObject({
		message:
			'The file is larger than the 25 MB limit. Download it from My Activities in the Clearout app.',
	});
});

it('keeps a storage DNS error without adding the oversized-file hint', async () => {
	jest
		.mocked(downloadPublicFile)
		.mockRejectedValueOnce(
			new Error('Could not resolve downloads.example.com.'),
		);
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			status: 'success',
			data: {
				url: 'https://downloads.example.com/export.csv?signature=synthetic',
			},
		}),
	);
	await expect(
		api.verificationLists.download({ list_id: '5d076c8e3b53f9b0f3cf6abb' }),
	).rejects.toMatchObject({
		message: 'Could not resolve downloads.example.com.',
	});
});
