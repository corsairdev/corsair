import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { meshyOperationFor } from './endpoints/openapi-schema';
import { meshy } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'msy_test_meshy_api_key';
const api = createCorsair({ plugins: [meshy({ key: KEY })] }).meshy.api;
const TASK = '018a210d-8ba4-705c-b111-1f1776f7f578';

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

// https://docs.meshy.ai/api/v2/tasks#the-task-object: "A task in progress".
const pending = {
	id: TASK,
	type: 'image-to-3d',
	status: 'PENDING',
	progress: 0,
	created_at: 1791846275575,
	started_at: null,
	finished_at: null,
	expires_at: null,
	preceding_tasks: 0,
	consumed_credits: 30,
	task_error: null,
	input: {
		image_url: 'https://docs.meshy.ai/images/api/quick-start/source-photo.webp',
		texture_model: 'meshy-7',
	},
	output: null,
};

// https://docs.meshy.ai/api/v2/image-to-3d: the cURL example, answered with 202.
it('creates an Image to 3D task and returns the pending task', async () => {
	expectCall(
		'POST',
		'https://api.meshy.ai/openapi/v2/image-to-3d',
		Response.json(pending, {
			status: 202,
			headers: {
				Location: `/openapi/v2/tasks/${TASK}`,
				'Retry-After': '20',
			},
		}),
		(init) => {
			expect(JSON.parse(String(init?.body))).toEqual({
				image_url:
					'https://docs.meshy.ai/images/api/quick-start/source-photo.webp',
				texture_model: 'meshy-7',
			});
			expect(new Headers(init?.headers).has('X-Meshy-Metadata')).toBe(false);
		},
	);
	await expect(
		api.imageTo3d.create({
			image_url:
				'https://docs.meshy.ai/images/api/quick-start/source-photo.webp',
			texture_model: 'meshy-7',
		}),
	).resolves.toMatchObject({ id: TASK, status: 'PENDING', output: null });
});

// https://docs.meshy.ai/api/v2/metadata: tags go in the X-Meshy-Metadata header, not the body.
it('sends metadata as the X-Meshy-Metadata header', async () => {
	expectCall(
		'POST',
		'https://api.meshy.ai/openapi/v2/print/analyze',
		Response.json(
			{ ...pending, type: 'print-analyze', consumed_credits: 0 },
			{ status: 202 },
		),
		(init) => {
			expect(new Headers(init?.headers).get('X-Meshy-Metadata')).toBe(
				'user=alex@example.com,team=fab',
			);
			expect(JSON.parse(String(init?.body))).toEqual({
				model_url: 'https://cdn.meshy.ai/model/example_model_2.glb',
			});
		},
	);
	await expect(
		api.print.analyze({
			metadata: 'user=alex@example.com,team=fab',
			model_url: 'https://cdn.meshy.ai/model/example_model_2.glb',
		}),
	).resolves.toMatchObject({ type: 'print-analyze', consumed_credits: 0 });
});

// https://docs.meshy.ai/api/v2/tasks#delete-a-task: "200 with an empty body".
it('deletes a task that answers 200 with an empty body', async () => {
	expectCall(
		'DELETE',
		`https://api.meshy.ai/openapi/v2/tasks/${TASK}`,
		new Response(null, { status: 200 }),
	);
	const fetch = jest.spyOn(globalThis, 'fetch');
	await api.tasks.delete({ id: TASK });
	expect(fetch).toHaveBeenCalledTimes(1);
});

// https://docs.meshy.ai/api/v2/tasks#delete-a-task: an IN_PROGRESS task answers 409.
it('keeps the code and message of a 409 on delete', async () => {
	expectCall(
		'DELETE',
		`https://api.meshy.ai/openapi/v2/tasks/${TASK}`,
		Response.json(
			{
				type: 'conflict',
				code: 'task_in_progress',
				message: 'The task is in progress and cannot be deleted.',
				doc_url: null,
			},
			{ status: 409 },
		),
	);
	const error = await failure(api.tasks.delete({ id: TASK }));
	expect(error.status).toBe(409);
	expect(error.message).toBe(
		'Meshy 409 task_in_progress: The task is in progress and cannot be deleted.',
	);
});

// https://docs.meshy.ai/api/v2/animations#list-animations: a bare array, no `data` wrapper.
it('reads the animation library as a bare array', async () => {
	const wave = {
		action_id: 28,
		name: 'Big Wave Hello',
		key: 'Big_Wave_Hello',
		category: 'DailyActions',
		sub_category: 'Interacting',
		preview_url: 'https://cdn.meshy.ai/animations/Big_Wave_Hello.gif',
		rig_type: 'biped',
	};
	expectCall(
		'GET',
		'https://api.meshy.ai/openapi/v2/animations/library?search=wave',
		Response.json([wave]),
	);
	await expect(api.animations.listLibrary({ search: 'wave' })).resolves.toEqual(
		[wave],
	);
});

// https://docs.meshy.ai/api/v2/rate-limits: the 429 body; Retry-After is waited on, then retried.
it('waits out a 429 with Retry-After and retries the read', async () => {
	const balance = {
		balance: 1000,
		monthly_credits: 1000,
		permanent_credits: 0,
		monthly_resets_at: 1793000000000,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					type: 'rate_limited',
					code: 'rate_limit_exceeded',
					message: 'Rate limit exceeded',
					doc_url:
						'https://docs.meshy.ai/en/api/v2/rate-limits#how-limits-work',
				},
				{ status: 429, headers: { 'Retry-After': '0' } },
			),
		)
		.mockResolvedValueOnce(Response.json(balance));
	await expect(api.balance.get({})).resolves.toEqual(balance);
	expect(fetch).toHaveBeenCalledTimes(2);
});

// https://docs.meshy.ai/api/v2/errors#request-errors: the documented 400 body.
it('keeps the code and message of a request error', async () => {
	expectCall(
		'POST',
		'https://api.meshy.ai/openapi/v2/retexture',
		Response.json(
			{
				type: 'invalid_input',
				code: 'parameters_conflict',
				message: 'texture_prompt and texture_image_url are mutually exclusive',
				doc_url: null,
			},
			{ status: 400 },
		),
	);
	const error = await failure(
		api.retexture.create({
			model_url: 'https://cdn.meshy.ai/model/example_model_2.glb',
			texture_model: 'meshy-7',
			texture_prompt: 'weathered bronze with green patina',
			texture_image_url: 'https://example.com/style.png',
		}),
	);
	expect(error.status).toBe(400);
	expect(error.message).toContain(
		'texture_prompt and texture_image_url are mutually exclusive',
	);
	expect(error.message).toContain('parameters_conflict');
});

// https://docs.meshy.ai/api/v2/errors: Text to 3D can answer with only `message`.
it('keeps a Text to 3D error that has only a message', async () => {
	expectCall(
		'POST',
		'https://api.meshy.ai/openapi/v2/text-to-3d',
		Response.json({ message: 'Invalid prompt' }, { status: 400 }),
	);
	const error = await failure(
		api.textTo3d.create({
			prompt: 'a small wooden treasure chest with iron bands',
			should_texture: true,
			texture_model: 'meshy-7',
		}),
	);
	expect(error.status).toBe(400);
	expect(error.message).toContain('Invalid prompt');
});

// https://docs.meshy.ai/api/v2/tasks#list-tasks: the docs' query, a `+` sort encoded as %2B.
it('lists tasks with the documented filters', async () => {
	expectCall(
		'GET',
		'https://api.meshy.ai/openapi/v2/tasks?type=image-to-3d&page_size=2&sort_by=%2Bcreated_at',
		Response.json({ data: [], has_more: false }),
	);
	await expect(
		api.tasks.list({
			type: 'image-to-3d',
			page_size: 2,
			sort_by: '+created_at',
		}),
	).resolves.toEqual({ data: [], has_more: false });
});

// https://docs.meshy.ai/api/v2/text-to-motion: `duration` runs from 2 to 10 seconds in 0.5-second
// steps; "Other values return 400".
it('refuses a Text to Motion duration off the 0.5-second step before any request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.textToMotion.create({ prompt: 'A person waves', duration: 4.25 }),
	).rejects.toThrow(/duration/);
	expect(fetch).not.toHaveBeenCalled();
	expectCall(
		'POST',
		'https://api.meshy.ai/openapi/v2/text-to-motion',
		Response.json({ ...pending, type: 'text-to-motion' }, { status: 202 }),
		(init) => {
			expect(JSON.parse(String(init?.body))).toEqual({
				prompt: 'A person waves',
				duration: 4.5,
			});
		},
	);
	await expect(
		api.textToMotion.create({ prompt: 'A person waves', duration: 4.5 }),
	).resolves.toMatchObject({ type: 'text-to-motion' });
});

// The prompt limit counts characters, so 400 emoji (800 UTF-16 units) fit and 401 don't.
it('counts a length limit in characters, not UTF-16 units', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.textToMotion.create({ prompt: '😀'.repeat(401), duration: 3 }),
	).rejects.toThrow(/prompt/);
	await expect(
		api.textToMotion.create({ prompt: '', duration: 3 }),
	).rejects.toThrow(/prompt/);
	expect(fetch).not.toHaveBeenCalled();
	expectCall(
		'POST',
		'https://api.meshy.ai/openapi/v2/text-to-motion',
		Response.json({ ...pending, type: 'text-to-motion' }, { status: 202 }),
	);
	await expect(
		api.textToMotion.create({ prompt: '😀'.repeat(400), duration: 3 }),
	).resolves.toMatchObject({ type: 'text-to-motion' });
});

// https://docs.meshy.ai/api/v2/image-to-3d: "Leaving it out, or sending `null` or an empty list,
// gives `["glb"]`."
it('sends target_formats: null for the default format', async () => {
	expectCall(
		'POST',
		'https://api.meshy.ai/openapi/v2/image-to-3d',
		Response.json(pending, { status: 202 }),
		(init) => {
			expect(JSON.parse(String(init?.body))).toMatchObject({
				target_formats: null,
			});
		},
	);
	await expect(
		api.imageTo3d.create({
			image_url:
				'https://docs.meshy.ai/images/api/quick-start/source-photo.webp',
			texture_model: 'meshy-7',
			target_formats: null,
		}),
	).resolves.toMatchObject({ id: TASK });
});

// https://docs.meshy.ai/api/v2/text-to-3d: a refine takes `meshy-7` and `meshy-n1` as `ai_model`;
// a one-call or preview task with either returns 400.
it('takes refine-only texture models on a refine and refuses them elsewhere', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.textTo3d.create({ prompt: 'a monster mask', ai_model: 'meshy-n1' }),
	).rejects.toThrow(/refine/);
	await expect(
		api.textTo3d.create({
			mode: 'preview',
			prompt: 'a monster mask',
			ai_model: 'meshy-7',
		}),
	).rejects.toThrow(/refine/);
	expect(fetch).not.toHaveBeenCalled();
	expectCall(
		'POST',
		'https://api.meshy.ai/openapi/v2/text-to-3d',
		Response.json(
			{ ...pending, type: 'text-to-3d-refine', result: TASK },
			{ status: 202 },
		),
		(init) => {
			expect(JSON.parse(String(init?.body))).toEqual({
				mode: 'refine',
				preview_task_id: TASK,
				ai_model: 'meshy-7',
			});
		},
	);
	await api.textTo3d.create({
		mode: 'refine',
		preview_task_id: TASK,
		ai_model: 'meshy-7',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

// https://docs.meshy.ai/api/v2/tasks: `type` says which `output` a task has.
it('narrows a task from tasks.get by its type', async () => {
	expectCall(
		'GET',
		`https://api.meshy.ai/openapi/v2/tasks/${TASK}`,
		Response.json({
			...pending,
			type: 'text-to-image',
			status: 'SUCCEEDED',
			output: { image_urls: ['https://assets.meshy.ai/example/image.png'] },
		}),
	);
	const task = await api.tasks.get({ id: TASK });
	// Type-checks only because `type` narrows `output` to the Text to Image shape.
	const urls = task.type === 'text-to-image' ? task.output?.image_urls : null;
	expect(urls).toEqual(['https://assets.meshy.ai/example/image.png']);
});

// https://docs.meshy.ai/api/v2/print: Meshy downloads `model_url` (up to 120 seconds) before it
// answers the create, so the request waits longer than the 60-second default.
it('gives print.analyze time for the model download', () => {
	expect(meshyOperationFor('print.analyze').timeoutMs).toBe(150_000);
});
