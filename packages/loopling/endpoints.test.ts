import {
	AuthMissingError,
	createCorsair,
	logEventFromContext,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { LooplingAPIError } from './client';
import { VIDEO_STATUSES } from './endpoints/types';
import type { LooplingEndpointInputs } from './index';
import { loopling, looplingEndpointSchemas } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

/**
 * Every call goes through createCorsair and core's request(), with only fetch
 * replaced, so core's own retries are part of what is tested. Bodies follow the
 * examples in https://loopling.ai/developers/docs.
 */
const API_KEY = 'lpl_test_key';
const VIDEO_ID = 'vgen_0b7c6f1e-2d4a-4e8b-9c3f-5a1d7e2b8c40';

const queued = {
	id: VIDEO_ID,
	object: 'video.generation',
	status: 'queued',
	model: 'happywan',
	created_at: '2026-12-20T08:12:04Z',
	seed: 1234567,
	ink_reserved: 8,
	usd_payg_reserved: 0.08,
	request: { model: 'happywan', prompt: 'A paper boat', duration: 2 },
	estimated_seconds: 138,
	deadline_at: '2026-12-20T08:42:04Z',
	running_late: false,
};
const succeeded = {
	...queued,
	status: 'succeeded',
	completed_at: '2026-12-20T08:14:22Z',
	ink_charged: 8,
	usd_payg_charged: 0.08,
	video: {
		url: 'https://files.example.com/video.mp4?signature=abc',
		expires_at: '2026-12-27T08:14:22Z',
		content_type: 'video/mp4',
		duration_seconds: 2,
		resolution: '480p',
		aspect_ratio: '16:9',
		size_bytes: 812345,
	},
};
// Two seconds of happywan at 480p cost 2 × $0.0385, rounded up to $0.08.
const textToVideo: LooplingEndpointInputs['videosCreate'] = {
	model: 'happywan',
	prompt: 'A paper boat',
	resolution: '480p',
	duration: 2,
	max_price_usd: 0.08,
};
const happywan = {
	id: 'happywan',
	object: 'model',
	type: 'video',
	label: 'HappyWan',
	available: true,
	availability: { resolutions: { '480p': true, '1080p': true } },
	pricing: {
		unit: 'second',
		usd_payg_per_second: { '480p': 0.0385, '1080p': 0.154 },
		volume_tiers: [],
	},
	constraints: {
		resolutions: ['480p', '1080p'],
		aspect_ratios: ['16:9', '9:16'],
		duration_seconds: { min: 2, max: 45 },
		frames: true,
		sound_always: false,
		max_prompt_chars: 25000,
	},
};
const closed = (resolutions: Record<string, boolean>) => ({
	availability: { resolutions },
});

const json = (status: number, body: object) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
const refusal = (status: number, type: string, message: string) =>
	json(status, { error: { type, code: 'a_code', message, request_id: 'r1' } });
const page = (status: number) =>
	new Response('<html>Bad gateway</html>', {
		status,
		headers: { 'Content-Type': 'text/html' },
	});
const lostConnection = () => new TypeError('fetch failed');

const fetchMock = jest.fn<
	Promise<Response>,
	[string, RequestInit | undefined]
>();

/** Every read of the models on sale answers with these. */
const readModels = jest.fn<Promise<Response>, []>();
const onSale = (...models: object[]) =>
	readModels.mockImplementation(async () =>
		json(200, { object: 'list', data: models }),
	);

/** Answers every other request, in order; an Error is a failed connection. */
function answer(...answers: (Response | Error)[]) {
	for (const next of answers) {
		if (next instanceof Error) fetchMock.mockRejectedValueOnce(next);
		else fetchMock.mockResolvedValueOnce(next);
	}
}

function sent(call = 0) {
	const [url, init] = fetchMock.mock.calls[call] ?? [];
	const headers = new Headers(init?.headers);
	return { url, method: init?.method, body: init?.body, headers };
}
const sentKeys = () =>
	fetchMock.mock.calls.map((_, call) =>
		sent(call).headers.get('idempotency-key'),
	);

// unknown: whatever the call answers.
const failure = (call: Promise<unknown>) =>
	call.then(
		() => Promise.reject(new Error('expected the call to fail')),
		(error: Error) => error,
	);

const { api } = createCorsair({
	plugins: [loopling({ key: API_KEY })],
}).loopling;

beforeEach(() => {
	fetchMock.mockReset();
	readModels.mockReset();
	onSale(happywan);
	jest.mocked(logEventFromContext).mockReset();
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation((url, init) =>
			String(url) === 'https://loopling.ai/v1/models'
				? readModels()
				: fetchMock(String(url), init),
		);
	jest.spyOn(console, 'log').mockImplementation(() => {});
	// Core waits between retries; nothing here needs the real time.
	jest
		.spyOn(globalThis, 'setTimeout')
		.mockImplementation((run) => setImmediate(run) as never);
});
afterEach(() => jest.restoreAllMocks());

describe('videos.create', () => {
	it('starts a video from text', async () => {
		answer(json(202, queued));

		await expect(api.videos.create(textToVideo)).resolves.toEqual(queued);

		const request = sent();
		expect(request.method).toBe('POST');
		expect(request.url).toBe('https://loopling.ai/v1/video/generations');
		expect(request.headers.get('authorization')).toBe(`Bearer ${API_KEY}`);
		expect(request.headers.get('idempotency-key')).toMatch(/^[\w-]{36}$/);
		expect(JSON.parse(String(request.body))).toEqual({
			model: 'happywan',
			prompt: 'A paper boat',
			resolution: '480p',
			duration: 2,
			metadata: { client: 'corsair' },
		});
	});

	it('starts a video from a first and a last frame', async () => {
		answer(json(202, queued));
		const frames = {
			first_frame_url: 'https://example.com/first.png',
			last_frame_url: `file_${'a'.repeat(32)}`,
		};

		await api.videos.create({ ...textToVideo, prompt: undefined, ...frames });

		expect(JSON.parse(String(sent().body))).toMatchObject(frames);
	});

	// Core reads the 400 as "nothing was sent" and gives an approval back.
	it.each([
		[
			'over its price limit',
			{ max_price_usd: 0.07 },
			'This video costs $0.08, more than its max_price_usd of 0.07.',
		],
		[
			'without a price limit',
			{ max_price_usd: undefined },
			/^max_price_usd: .*/,
		],
		[
			'with a field it would not send',
			{ reference_image_urls: ['https://x.io/a'] },
			/reference_image_urls/,
		],
		['at a closed resolution', { resolution: '1080p' }, /1080p is not on sale/],
		['on an unknown model', { model: 'happywam' }, /happywam at 480p is not/],
	])(
		'refuses a video %s before anything is sent',
		async (_, change, reason) => {
			onSale({ ...happywan, ...closed({ '480p': true, '1080p': false }) });
			const input = { ...textToVideo, ...change } as typeof textToVideo;

			const error = await failure(api.videos.create(input));

			expect(error).toBeInstanceOf(ApiError);
			expect(error).toHaveProperty('status', 400);
			expect(error.message).toEqual(
				typeof reason === 'string'
					? `${reason} Nothing was sent.`
					: expect.stringMatching(reason),
			);
			expect(error.message).toMatch(/Nothing was sent\.$/);
			expect(fetchMock).not.toHaveBeenCalled();
		},
	);

	it.each([
		[45, 1.74],
		[20, 0.77],
		[3, 0.12],
	])('prices %i seconds as loopling charges them', async (duration, price) => {
		answer(json(202, queued));

		await failure(
			api.videos.create({
				...textToVideo,
				duration,
				max_price_usd: price - 0.01,
			}),
		);
		expect(fetchMock).not.toHaveBeenCalled();
		await api.videos.create({
			...textToVideo,
			duration,
			max_price_usd: price,
		});
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it.each([
		['a lost connection', lostConnection],
		["a gateway's page", () => page(502)],
		['an unreadable acceptance', () => page(202)],
		['a 500', () => refusal(500, 'server_error', 'Something failed.')],
		['a 409', () => refusal(409, 'invalid_request_error', 'In use; retry.')],
		['a 429', () => refusal(429, 'rate_limit_error', 'Too many requests.')],
	])(
		'repeats the same request with the same key after %s',
		async (_, first) => {
			answer(first(), json(202, queued));

			await expect(api.videos.create(textToVideo)).resolves.toEqual(queued);

			const keys = sentKeys();
			expect(keys).toHaveLength(2);
			expect(new Set(keys).size).toBe(1);
			expect(sent(1).body).toBe(sent(0).body);
		},
	);

	it('repeats a submit without asking for the price again', async () => {
		answer(lostConnection(), json(202, queued));
		readModels
			.mockResolvedValueOnce(json(200, { data: [happywan] }))
			.mockRejectedValue(lostConnection());

		await expect(api.videos.create(textToVideo)).resolves.toEqual(queued);

		expect(readModels).toHaveBeenCalledTimes(1);
		expect(new Set(sentKeys()).size).toBe(1);
	});

	it('names the video of an answer it cannot read', async () => {
		const odd = () => json(202, { ...queued, status: 'a new word' });
		answer(odd(), odd(), odd());

		const error = await failure(api.videos.create(textToVideo));

		expect(error.message).toContain(`it names ${VIDEO_ID}`);
		expect(error.message).toContain(`idempotency_key "${sentKeys()[0]}"`);
	});

	it('names the key once it gives up, and keeps it for the same call', async () => {
		answer(lostConnection(), lostConnection(), page(504));

		const error = await failure(api.videos.create(textToVideo));

		const [key] = sentKeys();
		expect(sentKeys()).toEqual([key, key, key]);
		expect(error.message).toContain(`idempotency_key "${key}"`);

		answer(json(202, queued), json(202, queued));
		await api.videos.create(textToVideo);
		await api.videos.create(textToVideo);
		expect(sentKeys()[3]).toBe(key);
		expect(sentKeys()[4]).not.toBe(key);
	});

	it.each([
		[402, 'insufficient_ink_error'],
		[503, 'provider_error'],
	])(
		'keeps the key when a repeat is refused with a %i',
		async (status, type) => {
			answer(lostConnection(), refusal(status, type, 'Not now.'));

			const error = await failure(api.videos.create(textToVideo));

			const [key] = sentKeys();
			expect(sentKeys()).toEqual([key, key]);
			expect(error).toHaveProperty('status', status);
			expect(error.message).toContain('Not now.');
			expect(error.message).toContain(`idempotency_key "${key}"`);

			answer(json(202, queued));
			await api.videos.create(textToVideo);
			expect(sentKeys()[2]).toBe(key);
		},
	);

	it('never sends a kept key with another request', async () => {
		answer(lostConnection(), lostConnection(), lostConnection());
		const input = { ...textToVideo };
		await failure(api.videos.create(input));

		input.prompt = 'A paper plane';
		answer(json(202, queued));
		await api.videos.create(input);

		expect(sentKeys()[3]).not.toBe(sentKeys()[0]);
	});

	it.each([
		[402, 'insufficient_ink_error', 'This request needs $0.08.'],
		[422, 'invalid_request_error', 'The content check refused the prompt.'],
		[502, 'provider_error', 'The model refused these settings.'],
		[503, 'provider_error', 'The model is busy.'],
	])('takes a %i of loopling as final', async (status, type, message) => {
		answer(refusal(status, type, message));

		const error = await failure(api.videos.create(textToVideo));

		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toHaveProperty('status', status);
		expect(error.message).toContain(message);
		expect(error.message).not.toContain('idempotency_key');

		answer(json(202, queued));
		await api.videos.create(textToVideo);
		expect(sentKeys()[1]).not.toBe(sentKeys()[0]);
	});

	it("sends the caller's own key and never puts it in the body", async () => {
		answer(lostConnection(), json(202, queued));

		await api.videos.create({ ...textToVideo, idempotency_key: 'job-42' });

		expect(sentKeys()).toEqual(['job-42', 'job-42']);
		expect(String(sent().body)).not.toContain('job-42');
	});

	it("names the caller's own key too once it gives up", async () => {
		answer(lostConnection(), lostConnection(), lostConnection());

		const error = await failure(
			api.videos.create({ ...textToVideo, idempotency_key: 'job-42' }),
		);

		expect(error.message).toContain('idempotency_key "job-42"');
	});

	it('gives two calls that share one input a key each', async () => {
		answer(lostConnection(), json(202, queued), json(202, queued));

		await Promise.all([
			api.videos.create(textToVideo),
			api.videos.create(textToVideo),
		]);

		expect(new Set(sentKeys()).size).toBe(2);
	});

	it('answers with the video even when the event log fails', async () => {
		jest.mocked(logEventFromContext).mockRejectedValue(new Error('no table'));
		jest.spyOn(console, 'warn').mockImplementation(() => {});
		answer(json(202, queued));

		await expect(api.videos.create(textToVideo)).resolves.toEqual(queued);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('logs the id and the model, not the prompt', async () => {
		answer(json(202, queued));

		await api.videos.create(textToVideo);

		expect(logEventFromContext).toHaveBeenCalledWith(
			expect.anything(),
			'loopling.videos.create',
			{ id: VIDEO_ID, model: 'happywan' },
			'completed',
		);
	});
});

describe('videos.get', () => {
	it('gives the download link and the cost of a finished video', async () => {
		answer(json(200, succeeded));

		await expect(api.videos.get({ id: VIDEO_ID })).resolves.toEqual(succeeded);

		expect(sent().method).toBe('GET');
		expect(sent().url).toBe(
			`https://loopling.ai/v1/video/generations/${VIDEO_ID}`,
		);
		// The signed link is handed over, never opened with the key.
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('states no cost while the video runs', async () => {
		answer(json(200, { ...queued, status: 'running', progress: 40 }));

		const video = await api.videos.get({ id: VIDEO_ID });

		expect(video).toMatchObject({ status: 'running', progress: 40 });
		expect(video).not.toHaveProperty('usd_payg_charged');
	});

	it('gives the reason of a failed video', async () => {
		const error = {
			code: 'provider_failed',
			message: "The provider didn't finish the render.",
			reason: 'render_failed',
			retryable: true,
			retry_after_seconds: 0,
		};
		answer(
			json(200, { ...queued, status: 'failed', usd_payg_charged: 0, error }),
		);

		await expect(api.videos.get({ id: VIDEO_ID })).resolves.toMatchObject({
			status: 'failed',
			usd_payg_charged: 0,
			error,
		});
	});

	it('repeats a read that got no answer', async () => {
		answer(lostConnection(), page(503), json(200, succeeded));

		await expect(api.videos.get({ id: VIDEO_ID })).resolves.toEqual(succeeded);
	});

	it('refuses an id that is not a video', async () => {
		await expect(api.videos.get({ id: '../me' })).rejects.toThrow(
			/^id: .* Nothing was sent\.$/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('videos.cancel', () => {
	it('cancels a waiting video', async () => {
		const cancelled = { ...queued, status: 'cancelled', usd_payg_charged: 0 };
		answer(json(200, cancelled));

		await expect(api.videos.cancel({ id: VIDEO_ID })).resolves.toEqual(
			cancelled,
		);

		expect(sent().method).toBe('POST');
		expect(sent().url).toBe(
			`https://loopling.ai/v1/video/generations/${VIDEO_ID}/cancel`,
		);
	});

	it('passes on the refusal of one that is rendering, once', async () => {
		answer(
			refusal(409, 'invalid_request_error', 'It can no longer be cancelled.'),
		);

		const error = await failure(api.videos.cancel({ id: VIDEO_ID }));

		expect(error.message).toContain('It can no longer be cancelled.');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('models.list', () => {
	it('lists what can be ordered now', async () => {
		onSale(
			{ ...happywan, ...closed({ '480p': true, '1080p': false }) },
			{ ...happywan, id: 'off-sale', available: false },
			{ ...happywan, id: 'none', ...closed({ '480p': false, '1080p': false }) },
			{ id: 'a-still-model', type: 'image', available: true },
		);

		await expect(api.models.list({})).resolves.toEqual({
			data: [
				{
					id: 'happywan',
					label: 'HappyWan',
					pricing: { usd_payg_per_second: { '480p': 0.0385 } },
					constraints: { ...happywan.constraints, resolutions: ['480p'] },
				},
			],
		});
		expect(readModels).toHaveBeenCalledTimes(1);
	});
});

describe('files.upload', () => {
	const uploaded = {
		id: `file_${'a'.repeat(32)}`,
		object: 'file',
		kind: 'image',
		content_type: 'image/png',
		bytes: 3,
		expires_at: null,
	};

	it('sends the image as a form and answers with its id', async () => {
		answer(json(201, uploaded));

		const file = {
			base64: Buffer.from('png').toString('base64'),
			contentType: 'image/png',
			filename: 'first.png',
		};
		await expect(api.files.upload({ file })).resolves.toEqual(uploaded);

		expect(sent().url).toBe('https://loopling.ai/v1/files');
		const part = (sent().body as FormData).get('file') as File;
		expect(part.name).toBe('first.png');
		expect(part.type).toBe('image/png');
		await expect(part.text()).resolves.toBe('png');
	});

	it('refuses a file over 20 MiB before sending it', async () => {
		const base64 = Buffer.alloc(20 * 1024 * 1024 + 1).toString('base64');

		await expect(api.files.upload({ file: { base64 } })).rejects.toThrow(
			/20 MB/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('account.get', () => {
	it('reads the balance', async () => {
		const account = {
			object: 'account',
			key: { name: 'production', prefix: 'lpl_a1b2c3d4', ink_limit: null },
			ink: { balance: 8716, usd_payg_equivalent: 87.16 },
		};
		answer(json(200, account));

		await expect(api.account.get({})).resolves.toEqual(account);
		expect(sent().url).toBe('https://loopling.ai/v1/me');
	});

	it('reports a wrong key once', async () => {
		answer(refusal(401, 'authentication_error', 'The API key is invalid.'));

		await expect(api.account.get({})).rejects.toThrow(/The API key is invalid/);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('says so when no answer came', async () => {
		answer(lostConnection(), lostConnection(), lostConnection());

		const error = await failure(api.account.get({}));

		expect(error).toBeInstanceOf(LooplingAPIError);
		expect(error.message).toBe('No answer from loopling: fetch failed');
	});
});

describe('the API key', () => {
	const stored = (key: string | null) =>
		({ authType: 'api_key', keys: { get_api_key: async () => key } }) as never;

	it('comes from the plugin option first, then from the account', async () => {
		await expect(
			loopling({ key: 'option' }).keyBuilder?.(stored('stored'), 'endpoint'),
		).resolves.toBe('option');
		await expect(
			loopling().keyBuilder?.(stored('stored'), 'endpoint'),
		).resolves.toBe('stored');
	});

	it('is asked for when there is none', async () => {
		await expect(
			loopling().keyBuilder?.(stored(null), 'endpoint'),
		).rejects.toThrow(AuthMissingError);
	});
});

describe('operation metadata', () => {
	const meta = loopling().endpointMeta;

	it('lets a job be followed to every end it can have', () => {
		const job = meta?.['videos.create']?.job;
		expect(job?.status.op).toBe('videos.get');
		expect(job?.cancel?.op).toBe('videos.cancel');
		expect(
			looplingEndpointSchemas['videos.get'].input.safeParse({
				[job?.status.idArg ?? '']: VIDEO_ID,
			}).success,
		).toBe(true);
		expect(
			['queued', 'running'].concat(
				job?.status.done ?? [],
				job?.status.failed ?? [],
			),
		).toEqual([...VIDEO_STATUSES]);
	});

	it('marks only the paid operation destructive', () => {
		expect(
			Object.entries(meta ?? {}).flatMap(([op, { riskLevel }]) =>
				riskLevel === 'destructive' ? [op] : [],
			),
		).toEqual(['videos.create']);
	});
});
