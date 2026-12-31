import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { originFor } from './client';
import { stepfunEndpointMeta } from './endpoints/catalog';
import { StepfunManifestSchema, stepfunManifest } from './endpoints/manifest';
import {
	getStepfunInputSchema,
	getStepfunOutputSchema,
} from './endpoints/openapi-schema';
import type { StepfunContext, StepfunOperationId } from './index';
import { createStepfunOperation, stepfun } from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-stepfun-connection';
const ctx = { key: key } as StepfunContext;

function response(body: unknown = null, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), { status });
}

// The lookup of a key's platform runs once per key. These tests are about the
// calls after it; platform.test.ts covers the lookup.
beforeEach(async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => response({ object: 'list', data: [] }));
	for (const known of [key, 'stored-stepfun-connection', '12.5'])
		await originFor(known);
	fetch.mockRestore();
});

it('covers every operation and gates billed generation', () => {
	expect(
		StepfunManifestSchema.parse(stepfunManifest).operations.map((op) => op.id),
	).toEqual(fixtures.map((fixture) => fixture.id));
	expect(stepfunEndpointMeta['music.submit'].riskLevel).toBe('destructive');
	expect(stepfunEndpointMeta['music.get'].riskLevel).toBe('read');
	expect(stepfunEndpointMeta['tokens.count'].riskLevel).toBe('read');
});

it.each(fixtures)(
	'$id sends the documented request',
	async ({ id, method, url, media, args, body, status, response: result }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(result, status));
		const output = await createStepfunOperation(id as StepfunOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(String(actual)).toBe(url);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(`Bearer ${key}`);
		expect(headers.get('anthropic-version')).toBe(
			id === 'messages.create' ? '2023-06-01' : null,
		);
		if (media === 'application/json') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(JSON.parse(String(init?.body))).toEqual(body);
		} else if (
			media === 'application/x-www-form-urlencoded' &&
			body &&
			typeof body === 'object'
		) {
			expect(headers.get('Content-Type')).toBe(media);
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual(
				Object.fromEntries(
					Object.entries(body).map(([name, value]) => [name, String(value)]),
				),
			);
		} else if (media === 'text/plain') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(init?.body).toBe(body);
		} else expect(init?.body).toBeUndefined();
		expect(getStepfunOutputSchema(id).safeParse(output).success).toBe(true);
	},
);

it('scrubs credential echoes and handles blank and punctuation-only values', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['name', ''],
		['name', ' '],
		['password', '--..'],
	] as const) {
		collectEcho(value, {}, name, echoes);
	}
	expect(scrubText('Bad input: --..', echoes)).toBe('Bad input: [REDACTED]');
});

it('uses the stored credential and uses the default option when storage is empty', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'stepfun', 'default');
		const corsair = createCorsair({
			plugins: [stepfun({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => response({ object: 'list', data: [] }));
		await corsair.stepfun.api.models.list({});
		await corsair.stepfun.keys.issue_new_dek();
		await corsair.stepfun.keys.set_api_key('stored-stepfun-connection');
		await corsair.stepfun.api.models.list({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer stored-stepfun-connection']);
	} finally {
		db.cleanup();
	}
});

it('submits and polls a music task without replaying a rejected creation', async () => {
	const task = {
		task: 'text_to_music',
		model_id: 'stepaudio-3-music',
		caption: 'Instrumental piano',
		instrumental: true,
	} as const;
	const submitted = { task_id: 'mock-step-task' };
	const completed = { status: 'SUCCESS', audio: 'bW9jayBhdWRpbw==' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(submitted))
		.mockResolvedValueOnce(response(completed))
		.mockResolvedValueOnce(
			response(
				{ error: { code: 'insufficient_balance', message: 'Balance too low' } },
				503,
			),
		);
	const submit = createStepfunOperation('music.submit');
	await expect(submit(ctx, task)).resolves.toEqual(submitted);
	await expect(
		createStepfunOperation('music.get')(ctx, submitted),
	).resolves.toMatchObject(completed);
	await expect(submit(ctx, task)).rejects.toMatchObject({ status: 503 });
	expect(fetch).toHaveBeenCalledTimes(3);
});

it('validates music constraints and rejects an empty read response', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response());
	await expect(
		createStepfunOperation('music.submit')(ctx, {
			task: 'music_cover',
			model_id: 'stepaudio-3-music',
			caption: 'Jazz version',
		}),
	).rejects.toThrow('requires lyrics and song_audio');
	await expect(createStepfunOperation('models.list')(ctx, {})).rejects.toThrow(
		'empty response body',
	);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('preserves numeric balance and bounds long error messages', async () => {
	const info = { balance: 12.5, api_key: '12.5' };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(response(info));
	await expect(
		createStepfunOperation('account.get')({ ...ctx, key: '12.5' }, {}),
	).resolves.toEqual({ balance: 12.5 });
	const start = performance.now();
	expect(scrubText('A'.repeat(80_000), [])).toBe('[REDACTED]');
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('keeps a provider 2xx receipt separate when there is no usable task id', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		createStepfunOperation('music.submit')(ctx, {
			task: 'text_to_music',
			model_id: 'stepaudio-3-music',
			caption: 'Quiet piano',
		}),
	).resolves.toEqual({ ok: true, status: 200, body: {} });
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('passes the documented pronunciation object and keeps the music quota type', async () => {
	const quota = new Response(
		JSON.stringify({
			error: {
				type: 'project_credit_limit_exceeded',
				message: 'Limit exhausted',
			},
		}),
		{ status: 429, headers: { 'Retry-After': '30' } },
	);
	const audio = {
		created: 1780000000,
		data: { url: 'https://example.com/voice.mp3' },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(audio))
		.mockResolvedValueOnce(quota);
	const pronunciation_map = { tone: ['LOL/laugh out loudly'] };
	await expect(
		createStepfunOperation('audio.synthesize')(ctx, {
			model: 'stepaudio-3-tts',
			voice: 'lively-girl',
			input: 'Read LOL',
			pronunciation_map,
		}),
	).resolves.toEqual(audio);
	expect(
		JSON.parse(String(fetch.mock.calls[0]?.[1]?.body)).pronunciation_map,
	).toEqual(pronunciation_map);
	await expect(
		createStepfunOperation('music.submit')(ctx, {
			task: 'text_to_music',
			model_id: 'stepaudio-3-music',
			caption: 'Quiet piano',
		}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 30_000,
		body: { error: { type: 'project_credit_limit_exceeded' } },
	});
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('preserves tool inputs and thinking signatures in Messages results', async () => {
	const result = {
		id: 'mock-step-msg',
		type: 'message',
		role: 'assistant',
		model: 'step-3.7-flash',
		content: [
			{ type: 'thinking', thinking: 'Think', signature: 'mock-signature' },
			{
				type: 'tool_use',
				name: 'test',
				id: 'mock-call',
				input: { token: 'input-value' },
			},
		],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ ...result, api_key: 'secret' }));
	await expect(
		createStepfunOperation('messages.create')(ctx, {
			model: 'step-3.7-flash',
			messages: [{ role: 'user', content: 'Use a mock tool' }],
			max_tokens: 100,
		}),
	).resolves.toEqual(result);
});

it('masks a short message echoed into an error diagnostic', async () => {
	const error = {
		type: 'request_params_invalid',
		message: 'Invalid content Li',
	};
	const response = Response.json({ error }, { status: 400 });
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(response);
	await expect(
		createStepfunOperation('chat.complete')(ctx, {
			model: 'step-3.7-flash',
			messages: [{ role: 'user', content: 'Li' }],
		}),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Invalid content [REDACTED]'),
	});
});

it('retries documented transient 429 reads and surfaces quota exhaustion immediately', async () => {
	const limit = (type: string) =>
		Response.json(
			{ error: { type } },
			{
				status: 429,
				headers: { 'Retry-After': '0' },
			},
		);
	const models = { object: 'list', data: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(limit('rate_limited'))
		.mockResolvedValueOnce(Response.json(models))
		.mockResolvedValueOnce(limit('member_project_credit_limit_exceeded'));
	const list = createStepfunOperation('models.list');
	await expect(list(ctx, {})).resolves.toEqual(models);
	await expect(list(ctx, {})).rejects.toMatchObject({
		status: 429,
		body: { error: { type: 'member_project_credit_limit_exceeded' } },
	});
	expect(fetch).toHaveBeenCalledTimes(3);
});

it('takes the released StepAudio 3 IDs, not the preview IDs that stop on 2026-12-31', () => {
	const audio = { task: 'text_to_audio', instruction: 'Rain on a roof' };
	const music = { task: 'text_to_music', caption: 'Quiet piano' };
	const accepts = (id: StepfunOperationId, input: object) =>
		getStepfunInputSchema(id).safeParse(input).success;
	for (const [suffix, accepted] of [
		['', true],
		['-preview', false],
	] as const) {
		expect(
			accepts('audio.generate', {
				...audio,
				model: `stepaudio-3-gen${suffix}`,
			}),
		).toBe(accepted);
		expect(
			accepts('music.submit', {
				...music,
				model_id: `stepaudio-3-music${suffix}`,
			}),
		).toBe(accepted);
	}
});
