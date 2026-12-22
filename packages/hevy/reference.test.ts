import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeHevyRequest, withoutRequestData } from './client';
import { hevy } from './index';
import { protectHevyOutput } from './privacy';

const KEY = 'mock-hevy-access';
const WORKOUT_ID = 'b459cba5-cd6d-463c-abd6-54f8eafcadcb';
const PNG =
	'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jf2sAAAAASUVORK5CYII=';
const workout = { id: WORKOUT_ID, title: 'Morning Workout 💪', exercises: [] };

function api(key = KEY) {
	return createCorsair({
		plugins: [hevy({ key, permissions: { mode: 'open' } })],
	}).hevy.api;
}

afterEach(() => jest.restoreAllMocks());

it('follows the workout page using page_count and the api-key header', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ page: 1, page_count: 2, workouts: [workout] }),
		)
		.mockResolvedValueOnce(
			Response.json({ page: 2, page_count: 2, workouts: [] }),
		);
	const first = await api().workouts.list({ page: 1, pageSize: 5 });
	expect(first).toMatchObject({ page: 1, page_count: 2, workouts: [workout] });
	expect(
		await api().workouts.list({ page: (first.page ?? 1) + 1, pageSize: 5 }),
	).toMatchObject({ workouts: [] });
	expect(
		wire.mock.calls.map(([url, init]) => [
			url,
			init?.method,
			new Headers(init?.headers).get('api-key'),
		]),
	).toEqual([
		['https://api.hevyapp.com/v1/workouts?page=1&pageSize=5', 'GET', KEY],
		['https://api.hevyapp.com/v1/workouts?page=2&pageSize=5', 'GET', KEY],
	]);
});

it('sends the vendor workout body and reads the single-element creation array', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ workout: [workout] }, { status: 201 }),
		);
	const payload = {
		workout: {
			title: 'Friday Leg Day 🔥',
			start_time: '2024-08-14T12:00:00Z',
			end_time: '2024-08-14T12:30:00Z',
			is_private: true,
			exercises: [
				{
					exercise_template_id: 'D04AC939',
					sets: [{ type: 'normal' as const, weight_kg: 100, reps: 8 }],
				},
			],
		},
	};
	expect(await api().workouts.create(payload)).toMatchObject({
		workout: [workout],
	});
	const [url, sent] = wire.mock.calls[0] ?? [];
	expect([url, sent?.method]).toEqual([
		'https://api.hevyapp.com/v1/workouts',
		'POST',
	]);
	expect(JSON.parse(String(sent?.body))).toEqual(payload);
});

it('uploads PNG as the unchanged raw bytes and actual media type on both image routes', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(workout, { status: 201 }))
		.mockResolvedValueOnce(
			Response.json({ date: '2024-08-14', weight_kg: 80.5 }),
		);
	const file = {
		base64: PNG,
		filename: 'progress.png',
		contentType: 'image/png',
	};
	await api().workouts.uploadImage({ workoutId: WORKOUT_ID, file });
	await api().bodyMeasurements.replaceImage({ date: '2024-08-14', file });
	for (const [idx, url, method] of [
		[0, `https://api.hevyapp.com/v1/workouts/${WORKOUT_ID}/images`, 'POST'],
		[1, 'https://api.hevyapp.com/v1/body_measurements/2024-08-14/image', 'PUT'],
	] as const) {
		const [actual, init] = wire.mock.calls[idx] ?? [];
		expect([
			actual,
			init?.method,
			new Headers(init?.headers).get('Content-Type'),
		]).toEqual([url, method, 'image/png']);
		expect(init?.body).toBeInstanceOf(Blob);
		expect(
			Buffer.from(await (init?.body as Blob).arrayBuffer()).toString('base64'),
		).toBe(PNG);
	}
});

it('deletes a pinned note and treats the documented empty 204 as success', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api().pinnedNotes.delete({
			noteId: '7c0e5c8e-4c2f-4a59-9b0e-0f6c2a3b4d5e',
		}),
	).toEqual({ success: true });
	expect(wire).toHaveBeenCalledWith(
		'https://api.hevyapp.com/v1/pinned_notes/7c0e5c8e-4c2f-4a59-9b0e-0f6c2a3b4d5e',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('allows reuse of a measurement without sending its server-owned image URL', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(null, { status: 204 }));
	const measurement = {
		date: '2024-08-14',
		weight_kg: 80.5,
		picture_url: 'https://example.org/measurement.png',
	};
	await api().bodyMeasurements.create(measurement);
	await api().bodyMeasurements.update(measurement);
	expect(
		wire.mock.calls.map(([, init]) => JSON.parse(String(init?.body))),
	).toEqual([{ date: '2024-08-14', weight_kg: 80.5 }, { weight_kg: 80.5 }]);
});

it('does not retry the empty vendor 429 from a fixed rate-limit window', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 429 }));
	await expect(api().workouts.list({})).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(1);
});

it('rejects an empty 200 from a documented JSON read', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api().workouts.list({})).rejects.toThrow(
		'answered without a valid JSON body',
	);
});

it('redacts keys from errors for digit and punctuation keys while preserving numeric outputs', async () => {
	for (const key of ['7942', '!!!']) {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: `Invalid key ${key}. Choose an active key.` },
					{ status: 401 },
				),
			);
		await expect(api(key).workouts.list({})).rejects.toMatchObject({
			status: 401,
			message: 'Hevy 401: Invalid key [REDACTED]. Choose an active key.',
		});
	}
	expect(
		protectHevyOutput({ workout_count: 7942, api_key: '7942' }, '7942'),
	).toEqual({ workout_count: 7942 });
});

function hevyError(body: unknown, requestBody?: unknown) {
	return new ApiError(
		{ method: 'POST', url: '/v1/workouts', body: requestBody },
		{ url: '/v1/workouts', status: 400, ok: false, statusText: '', body },
		'HTTP 400',
	);
}

it('removes provider error fields keyed by the API key without colliding with diagnostics', () => {
	const original = hevyError({
		error: 'Invalid key.',
		context: { [`echo_${KEY}`]: true, stable: 'retained' },
	});
	expect(withoutRequestData(original, KEY).body).toEqual({
		error: 'Invalid key.',
		context: { stable: 'retained' },
	});
});

it('preserves error text when sent normal and secret fields are empty', () => {
	expect(
		withoutRequestData(
			hevyError(
				{ error: 'Invalid workout body.' },
				{ title: '', password: '' },
			),
			'',
		).message,
	).toBe('Hevy 400: Invalid workout body.');
});

it('scrubs a long vendor reason without an email in under 100 ms', () => {
	const error = hevyError({ error: 'a'.repeat(80_000) });
	const start = performance.now();
	expect(
		withoutRequestData(error, KEY).message.startsWith('Hevy 400: aa'),
	).toBe(true);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10_000 : 100);
});

it('uses the named tenant origin before the default proxy option', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ workouts: [] }));
	const route = { method: 'GET' as const, path: '/v1/workouts' };
	const options = { baseUrl: 'https://hevy-proxy.example.test' };
	await makeHevyRequest(
		{
			key: KEY,
			options,
			tenantId: 'athlete',
			keys: {
				get_api_origin: async () => 'https://athlete-proxy.example.test',
			},
		},
		route,
	);
	await makeHevyRequest(
		{
			key: KEY,
			options,
			tenantId: 'default',
			keys: { get_api_origin: async () => null },
		},
		route,
	);
	expect(wire.mock.calls.map(([url]) => url)).toEqual([
		'https://athlete-proxy.example.test/v1/workouts',
		'https://hevy-proxy.example.test/v1/workouts',
	]);
});

it('rejects invalid key characters before initializing HTTP headers', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		makeHevyRequest(
			{ key: 'mock-invalid\nsecond-line', options: {} },
			{
				method: 'GET',
				path: '/v1/workouts',
			},
		),
	).rejects.toThrow(
		'Hevy credential contains characters invalid in an HTTP header',
	);
	expect(wire).not.toHaveBeenCalled();
});

it('normalizes spaces around a pasted key before building the auth header', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await makeHevyRequest(
		{ key: ' mock-valid-key ', options: {} },
		{ method: 'GET', path: '/v1/workouts' },
	);
	expect(new Headers(wire.mock.calls[0]?.[1]?.headers).get('api-key')).toBe(
		'mock-valid-key',
	);
});
