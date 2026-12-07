import { ApiError } from 'corsair/http';
import {
	BOXD_DEFAULT_BASE_URL,
	createBoxdClient,
	setBoxdSdkLoader,
	toBoxdApiError,
	withBoxd,
} from './client';

const sdk = jest.requireActual('@boxd-sh/sdk');

describe('createBoxdClient (real SDK, no network)', () => {
	const saved = { ...process.env };
	afterEach(() => {
		process.env = { ...saved };
	});

	it('ignores the host BOXD_REGION', async () => {
		process.env.BOXD_REGION = 'nyc';
		const client = createBoxdClient(sdk, { apiKey: 'key_tenant' });
		try {
			expect(client.region).toBeUndefined();
		} finally {
			await client.close();
		}
	});

	it('uses the account region when set', async () => {
		process.env.BOXD_REGION = 'nyc';
		const client = createBoxdClient(sdk, {
			apiKey: 'key_tenant',
			region: 'fra',
		});
		try {
			expect(client.region).toBe('fra');
		} finally {
			await client.close();
		}
	});

	it('always passes the key and the endpoint, never leaving them to the host', () => {
		process.env.BOXD_API_KEY = 'key_host';
		process.env.BOXD_TOKEN = 'host-token';
		process.env.BOXD_BASE_URL = 'https://host.example:9443';
		const seen: unknown[] = [];
		class Recorder {
			constructor(options: unknown) {
				seen.push(options);
			}
		}
		createBoxdClient({ ...sdk, Boxd: Recorder }, { apiKey: 'key_tenant' });
		createBoxdClient(
			{ ...sdk, Boxd: Recorder },
			{ apiKey: 'key_tenant', baseUrl: 'https://staging:9443' },
			{ readOnly: true },
		);
		expect(seen).toEqual([
			{
				apiKey: 'key_tenant',
				baseURL: BOXD_DEFAULT_BASE_URL,
				region: '',
				maxRetries: 0,
			},
			{
				apiKey: 'key_tenant',
				baseURL: 'https://staging:9443',
				region: '',
				maxRetries: 2,
			},
		]);
	});
});

describe('toBoxdApiError', () => {
	it.each([
		['AuthenticationError', 16, 401],
		['PermissionDeniedError', 7, 403],
		['NotFoundError', 5, 404],
		['ConflictError', 9, 409],
		['RateLimitError', 8, 429],
		['APIConnectionError', 14, 503],
		['APIStatusError', 3, 400],
		['APIStatusError', 13, 500],
	])('%s (gRPC %i) becomes HTTP %i', (name, code, status) => {
		const error = toBoxdApiError(
			new sdk[name]('detail text', code),
			'machines.get',
			sdk,
		) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(status);
		expect(error.statusText).toBe(name);
		expect(error.message).toBe(
			`boxd machines.get failed (${name}): detail text`,
		);
		expect(error.url).toBe(`${BOXD_DEFAULT_BASE_URL}/machines.get`);
	});

	it.each([
		['AuthenticationError', 401],
		['NotFoundError', 404],
		['RateLimitError', 429],
		['APIConnectionError', 503],
	])('%s without a gRPC code becomes HTTP %i', (name, status) => {
		const error = toBoxdApiError(new sdk[name]('x'), 'op', sdk) as ApiError;
		expect(error.status).toBe(status);
	});

	it.each([
		['MachineFileNotFoundError', 5, 404],
		['MachinePermissionError', 7, 403],
		['MachineFileExistsError', 6, 409],
		['MachineIsADirectoryError', 9, 400],
		['MachineNotADirectoryError', 9, 400],
	])('%s becomes HTTP %i whatever its gRPC code', (name, code, status) => {
		const error = toBoxdApiError(
			new sdk[name]('fs', code, '/p'),
			'files.stat',
			sdk,
		) as ApiError;
		expect(error.status).toBe(status);
	});

	it('reports a missing checkpoint (INVALID_ARGUMENT, "not found") as 404', () => {
		const error = toBoxdApiError(
			new sdk.APIStatusError('checkpoint not found', 3),
			'checkpoints.delete',
			sdk,
		) as ApiError;
		expect(error.status).toBe(404);
		// Only for checkpoint calls: the API-key exchange can also answer a
		// 400 whose body ends in "not found".
		const other = toBoxdApiError(
			new sdk.APIStatusError('user not found', undefined, { httpStatus: 400 }),
			'machines.list',
			sdk,
		) as ApiError;
		expect(other.status).toBe(400);
	});

	it('reports the exec deadline as 504', () => {
		const error = toBoxdApiError(
			new sdk.BoxdError('exec timed out after 2000ms'),
			'machines.exec',
			sdk,
		) as ApiError;
		expect(error.status).toBe(504);
	});

	it('leaves errors that are not boxd errors alone', () => {
		const plain = new Error('zod said no');
		expect(toBoxdApiError(plain, 'op', sdk)).toBe(plain);
		expect(toBoxdApiError('text', 'op', sdk)).toBe('text');
		const api = toBoxdApiError(new sdk.NotFoundError('x', 5), 'op', sdk);
		expect(toBoxdApiError(api, 'op', sdk)).toBe(api);
	});

	it('keeps the request down to the operation name', () => {
		const error = toBoxdApiError(
			new sdk.NotFoundError('VM not found', 5),
			'machines.get',
			sdk,
		) as ApiError;
		expect(error.request).toEqual({
			method: 'POST',
			url: `${BOXD_DEFAULT_BASE_URL}/machines.get`,
		});
		expect(error.body).toEqual({
			error: 'NotFoundError',
			grpcCode: 5,
			retryable: false,
		});
	});

	it('marks only a plain rate limit on a read as retryable', () => {
		const limited = () => new sdk.RateLimitError('rate limit exceeded', 8);
		const body = (e: unknown) => (e as ApiError).body;
		expect(
			body(toBoxdApiError(limited(), 'machines.list', sdk, { readOnly: true })),
		).toMatchObject({ retryable: true });
		expect(
			body(toBoxdApiError(limited(), 'machines.create', sdk, {})),
		).toMatchObject({ retryable: false });
		for (const message of [
			"machine 'box-1' is busy. Try again in a few minutes.",
			'org machine limit reached',
			'RESOURCE_EXHAUSTED',
		]) {
			expect(
				body(
					toBoxdApiError(new sdk.RateLimitError(message, 8), 'op', sdk, {
						readOnly: true,
					}),
				),
			).toMatchObject({ retryable: false });
		}
	});

	it('keeps the HTTP status of a failed key exchange', () => {
		const status = (httpStatus: number) =>
			(
				toBoxdApiError(
					new sdk.APIStatusError(
						`could not exchange the API key: the exchange answered ${httpStatus}`,
						undefined,
						{ httpStatus },
					),
					'machines.list',
					sdk,
				) as ApiError
			).status;
		expect(status(400)).toBe(400);
		expect(status(503)).toBe(503);
		// Only an error status counts; anything else falls back to the class.
		expect(status(200)).toBe(502);
	});

	it('leaves the path out of the message of a file call', () => {
		const stream = toBoxdApiError(
			new sdk.BoxdError(
				'reading /exports/alice@example.com/a.csv stopped before the end of the file (3 bytes arrived)',
			),
			'files.download',
			sdk,
		) as ApiError;
		expect(stream.message).toBe('boxd files.download failed (BoxdError)');
		const missing = toBoxdApiError(
			new sdk.MachineFileNotFoundError(
				'ENOENT /exports/alice@example.com',
				5,
				'/exports/alice@example.com',
			),
			'files.stat',
			sdk,
		) as ApiError;
		expect(missing.status).toBe(404);
		expect(missing.message).not.toContain('example.com');
	});

	it('reports a readiness deadline as 504', () => {
		const error = toBoxdApiError(
			new sdk.BoxdError("machine box-1 did not reach 'running' within 90000ms"),
			'machines.create',
			sdk,
		) as ApiError;
		expect(error.status).toBe(504);
	});
});

describe('withBoxd', () => {
	afterEach(() => setBoxdSdkLoader(undefined));

	it('closes the client when the operation throws', async () => {
		const closed: boolean[] = [];
		class FakeClient {
			async close() {
				closed.push(true);
			}
		}
		setBoxdSdkLoader(async () => ({ ...sdk, Boxd: FakeClient }));
		await expect(
			withBoxd({ apiKey: 'key_a' }, 'machines.get', async () => {
				throw new sdk.NotFoundError('nope', 5);
			}),
		).rejects.toMatchObject({ status: 404 });
		expect(closed).toEqual([true]);
	});

	it('loads the SDK again after a failed import', async () => {
		let attempts = 0;
		class FakeClient {
			async close() {}
		}
		setBoxdSdkLoader(async () => {
			attempts += 1;
			if (attempts === 1) throw new Error('import failed');
			return { ...sdk, Boxd: FakeClient };
		});
		const op = async () => 'ok';
		await expect(withBoxd({ apiKey: 'k' }, 'x', op)).rejects.toThrow(
			'import failed',
		);
		await expect(withBoxd({ apiKey: 'k' }, 'x', op)).resolves.toBe('ok');
	});
});
