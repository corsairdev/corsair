import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { krea } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'test-krea-api-token';
const api = createCorsair({ plugins: [krea({ key: KEY })] }).krea.api;

afterEach(() => jest.restoreAllMocks());

function expectCall(
	method: string,
	url: string,
	response: Response,
	check?: (init: RequestInit | undefined) => void,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe(method);
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				`Bearer ${KEY}`,
			);
			check?.(init);
			return response;
		});
}

async function failure(promise: Promise<unknown>): Promise<ApiError> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof ApiError) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

// https://www.krea.ai/docs/developers/webhooks: the webhook URL goes in the X-Webhook-URL header.
it('sends a generation with its webhook URL as the X-Webhook-URL header', async () => {
	const pending = {
		job_id: '550e8400-e29b-41d4-a716-446655440000',
		status: 'backlogged',
		created_at: '2026-12-08T19:10:00.000Z',
		completed_at: null,
		type: 'krea-2',
		result: null,
		progress: null,
	};
	expectCall(
		'POST',
		'https://api.krea.ai/generate/image/krea/krea-2/medium',
		Response.json(pending),
		(init) => {
			expect(new Headers(init?.headers).get('X-Webhook-URL')).toBe(
				'https://hooks.example.com/krea?tenantId=default',
			);
			expect(JSON.parse(String(init?.body))).toEqual({
				prompt: 'A cinematic glass cabin beside a frozen lake at sunrise',
				aspect_ratio: '16:9',
				resolution: '1K',
			});
		},
	);
	await expect(
		api.image.krea2Medium({
			webhookUrl: 'https://hooks.example.com/krea?tenantId=default',
			prompt: 'A cinematic glass cabin beside a frozen lake at sunrise',
			aspect_ratio: '16:9',
			resolution: '1K',
		}),
	).resolves.toMatchObject({ job_id: pending.job_id, status: 'backlogged' });
});

// Live 12-08: a 404 and the service-token 403 answer `{status, message}`.
it('keeps the message of a {status, message} error', async () => {
	expectCall(
		'GET',
		'https://api.krea.ai/jobs/00000000-0000-4000-8000-000000000000',
		Response.json(
			{ status: 404, message: 'Job not found or unauthorized' },
			{ status: 404 },
		),
	);
	const error = await failure(
		api.jobs.get({ id: '00000000-0000-4000-8000-000000000000' }),
	);
	expect(error.status).toBe(404);
	expect(error.message).toBe('Krea 404: Job not found or unauthorized');
});

// Live 12-08: plan-gated routes answer `{error, code, required_plan}`.
it('keeps the reason of a plan-gated 403', async () => {
	expectCall(
		'GET',
		'https://api.krea.ai/bots',
		Response.json(
			{
				error:
					'Bots needs a Max plan or higher. Upgrade at https://www.krea.ai/pricing to work with bots.',
				code: 'entitlement_denied',
				required_plan: 'Max',
			},
			{ status: 403 },
		),
	);
	const error = await failure(api.bots.list({}));
	expect(error.message).toBe(
		'Krea 403: Bots needs a Max plan or higher. Upgrade at https://www.krea.ai/pricing to work with bots.',
	);
});

// Live 12-08: a 422 says "Validation failed" and names each field under `details`.
it('names each invalid field of a 422', async () => {
	expectCall(
		'POST',
		'https://api.krea.ai/generate/image/krea/krea-2/medium',
		Response.json(
			{
				error: 'Validation failed',
				details: [
					{
						field: 'aspect_ratio',
						message: 'Invalid option: expected one of "1:1"|"4:3"',
						code: 'invalid_value',
					},
					{
						field: '',
						message: 'Unrecognized key: "width"',
						code: 'unrecognized_keys',
					},
				],
			},
			{ status: 422 },
		),
	);
	const error = await failure(
		api.image.krea2Medium({
			prompt: 'A cinematic glass cabin beside a frozen lake at sunrise',
			aspect_ratio: '16:9',
			resolution: '1K',
		}),
	);
	expect(error.status).toBe(422);
	expect(error.message).toBe(
		'Krea 422: Validation failed: aspect_ratio: Invalid option: expected one of "1:1"|"4:3"; Unrecognized key: "width"',
	);
});

// Live 12-08: assets.upload sends a multipart form and answers the stored asset.
it('uploads an asset as a multipart form', async () => {
	const asset = {
		id: '73d3ed8f-b606-47bb-abae-02fc32fb4c14',
		image_url:
			'https://app-uploads.krea.ai/5e2b9c4a-7d1f-4e8b-a3c6-9f0d2b4e6a17/1796755886855-8c3e1f7a-2b9d-4a6e-b5c4-7d1e9f3a2b60-cabin.png',
		uploaded_at: '2026-12-08T18:51:27.184Z',
		width: 64,
		height: 64,
		size_bytes: 136,
		mime_type: 'image/png',
		description: 'Reference photo of the cabin',
	};
	expectCall(
		'POST',
		'https://api.krea.ai/assets',
		Response.json(asset),
		(init) => {
			expect(init?.body).toBeInstanceOf(FormData);
			const form = init?.body as FormData;
			expect(form.get('description')).toBe('Reference photo of the cabin');
			const file = form.get('file') as File;
			expect(file.name).toBe('cabin.png');
			expect(file.type).toBe('image/png');
		},
	);
	await expect(
		api.assets.upload({
			description: 'Reference photo of the cabin',
			file: {
				base64:
					'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGNgYPgPAAEDAQAIicLsAAAAAElFTkSuQmCC',
				filename: 'cabin.png',
				contentType: 'image/png',
			},
		}),
	).resolves.toEqual(asset);
});

// Live 12-08: the app's `id` answers 404 on GET /node-apps/{id}; it takes `node_app_version_id`.
it('reads a node app by its version id', async () => {
	const version = '9c550074-2fbb-421e-b4d7-9b0894de73f3';
	expectCall(
		'GET',
		`https://api.krea.ai/node-apps/${version}`,
		Response.json({ id: version, name: 'Video Prompt Gen' }),
	);
	await expect(api.nodeApps.getVersion({ id: version })).resolves.toMatchObject(
		{
			name: 'Video Prompt Gen',
		},
	);
});

// Krea allows a 300 second wait; the client times out at 60 seconds, so the input stops at 50.
it('caps the Agent wait under the client timeout', async () => {
	const fetchSpy = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.agent.waitForSession({
			sessionId: '4680863c-8850-4cf3-9ace-b59fcdfc27b5',
			timeoutSeconds: 300,
		}),
	).rejects.toThrow();
	expect(fetchSpy).not.toHaveBeenCalled();
});

// The client times out at 60 seconds and Krea's own default wait is 60, so 30 is sent when
// the caller leaves timeoutSeconds out; an explicit value still wins.
it.each([
	[undefined, 30],
	[50, 50],
])('sends timeoutSeconds %s as %s on the Agent wait', async (given, sent) => {
	const session = '4680863c-8850-4cf3-9ace-b59fcdfc27b5';
	expectCall(
		'POST',
		'https://api.krea.ai/agent/wait-for-session',
		Response.json({
			sessionId: session,
			status: 'running',
			finished: false,
			timedOut: true,
		}),
		(init) => {
			expect(JSON.parse(String(init?.body))).toEqual({
				sessionId: session,
				timeoutSeconds: sent,
			});
		},
	);
	await expect(
		api.agent.waitForSession({
			sessionId: session,
			...(given === undefined ? {} : { timeoutSeconds: given }),
		}),
	).resolves.toMatchObject({ timedOut: true });
});

// A 400 that quotes the caller's webhook URL (sent as a header) or a proxy reason phrase that
// repeats a sent value: neither reaches the rebuilt error.
it('scrubs header values and the status text from an error', async () => {
	const hook = 'https://hooks.acme-studio.dev/krea/7f3c2a10?tenantId=acme';
	const prompt = 'A cinematic glass cabin beside a frozen lake at sunrise';
	expectCall(
		'POST',
		'https://api.krea.ai/generate/image/krea/krea-2/medium',
		Response.json(
			{ status: 400, message: `Webhook URL ${hook} is not reachable` },
			{ status: 400, statusText: `Rejected: ${prompt}` },
		),
	);
	const error = await failure(
		api.image.krea2Medium({
			webhookUrl: hook,
			prompt,
			aspect_ratio: '16:9',
			resolution: '1K',
		}),
	);
	expect(error.status).toBe(400);
	expect(error.message).not.toContain(hook);
	expect(JSON.stringify(error.body)).not.toContain(hook);
	expect(error.statusText).not.toContain(prompt);
	expect(error.message).toContain('is not reachable');
});

// styles.getShareLink is a GET that makes a share link (destructive): a 5xx is not retried.
it('does not retry a share link GET after a 503', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ status: 503, message: 'Service unavailable' },
				{ status: 503 },
			),
		);
	await expect(
		api.styles.getShareLink({ id: 'cb4a6ec6-2557-4b48-8dd2-44924f865e2d' }),
	).rejects.toThrow();
	expect(fetchSpy).toHaveBeenCalledTimes(1);
});

// A node app's inputs are its own JSON body, keyed by the names nodeApps.getVersion lists.
it('sends a node app version its inputs as the body', async () => {
	expectCall(
		'POST',
		'https://api.krea.ai/node-apps/cb4a6ec6-2557-4b48-8dd2-44924f865e2d/execute',
		// The route answers a list of the jobs the run started.
		Response.json([
			{
				job_id: '550e8400-e29b-41d4-a716-446655440000',
				status: 'queued',
				created_at: '2026-12-08T19:10:00.000Z',
				completed_at: null,
				type: 'node-app',
				result: null,
				progress: null,
			},
		]),
		(init) => {
			expect(JSON.parse(String(init?.body))).toEqual({
				prompt: 'A cinematic glass cabin beside a frozen lake at sunrise',
			});
		},
	);
	await expect(
		api.nodeApps.execute({
			id: 'cb4a6ec6-2557-4b48-8dd2-44924f865e2d',
			inputs: {
				prompt: 'A cinematic glass cabin beside a frozen lake at sunrise',
			},
		}),
	).resolves.toMatchObject([{ status: 'queued' }]);
});
