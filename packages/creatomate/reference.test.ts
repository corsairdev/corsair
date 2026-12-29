import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { creatomate } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'creatomate_test_project_key';
const api = createCorsair({ plugins: [creatomate({ key: KEY })] }).creatomate
	.api;
const RENDER = 'a862048b-d0dc-4029-a4ef-e172e8ded827';
const TEMPLATE = '087d94b5-cef6-44b7-96d4-4c651beec61d';

afterEach(() => jest.restoreAllMocks());

function expectCall(
	method: string,
	url: string,
	response: Response,
	check?: (body: unknown) => void,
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
			check?.(
				typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
			);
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

function noFetch() {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('no request expected');
	});
}

// https://creatomate.com/docs/api/reference/create-a-render: the request and its 202 response.
it('renders a template with modifications', async () => {
	const request = {
		template_id: 'YOUR_TEMPLATE_ID_HERE',
		modifications: {
			'Text-1': 'This text is placed in the element Text-1',
			'Video-1': 'https://cdn.creatomate.com/demo/video1.mp4',
		},
		render_scale: 0.75,
		max_width: 1080,
		max_height: 1080,
		webhook_url: 'https://example.com/webhook',
		metadata: 'Any text value',
	};
	const planned = {
		id: RENDER,
		status: 'planned',
		url: `https://cdn.creatomate.com/renders/${RENDER}.mp4`,
		template_id: 'YOUR_TEMPLATE_ID',
		output_format: 'mp4',
		render_scale: 0.75,
		modifications: request.modifications,
		webhook_url: 'https://example.com/webhook',
		metadata: 'Any text value',
	};
	expectCall(
		'POST',
		'https://api.creatomate.com/v2/renders',
		Response.json(planned, { status: 202 }),
		(body) => expect(body).toEqual(request),
	);
	await expect(api.renders.create(request)).resolves.toEqual(planned);
});

// https://creatomate.com/docs/api/quick-start/create-a-video-by-render-script, step 1:
// RenderScript goes at the top level of the body, not under a `source` key.
it('renders RenderScript sent at the top level', async () => {
	const request = {
		output_format: 'mp4' as const,
		width: 1280,
		height: 720,
		duration: 3,
		elements: [
			{
				type: 'text' as const,
				text: 'My first video generated with RenderScript!',
				fill_color: '#ff0000',
				width: '50%',
				height: '25%',
			},
		],
	};
	expectCall(
		'POST',
		'https://api.creatomate.com/v2/renders',
		Response.json(
			{ id: RENDER, status: 'planned', output_format: 'mp4' },
			{ status: 202 },
		),
		(body) => expect(body).toEqual(request),
	);
	await expect(api.renders.create(request)).resolves.toMatchObject({
		status: 'planned',
	});
});

// The element type takes element-specific properties in an inline call (no excess-property error).
it('takes element properties in an inline RenderScript call', async () => {
	expectCall(
		'POST',
		'https://api.creatomate.com/v2/renders',
		Response.json(
			{ id: RENDER, status: 'planned', output_format: 'mp4' },
			{ status: 202 },
		),
		(body) =>
			expect(body).toEqual({
				output_format: 'mp4',
				elements: [{ type: 'text', text: 'Hello', fill_color: '#ff0000' }],
			}),
	);
	await expect(
		api.renders.create({
			output_format: 'mp4',
			elements: [{ type: 'text', text: 'Hello', fill_color: '#ff0000' }],
		}),
	).resolves.toMatchObject({ status: 'planned' });
});

// https://creatomate.com/llms/quick-start.md: `dry_run` answers 200 with the validation result.
it('validates a render with dry_run', async () => {
	const result = {
		valid: true,
		errors: [],
		warnings: ['The modification "Title-2" matches no element.'],
		source: {
			output_format: 'mp4',
			elements: [{ type: 'text', name: 'Title-1', text: 'Your headline here' }],
		},
	};
	expectCall(
		'POST',
		'https://api.creatomate.com/v2/renders',
		Response.json(result),
		(body) =>
			expect(body).toEqual({
				template_id: 'YOUR_TEMPLATE_ID',
				dry_run: true,
				modifications: { 'Title-1': 'Your headline here' },
			}),
	);
	await expect(
		api.renders.create({
			template_id: 'YOUR_TEMPLATE_ID',
			dry_run: true,
			modifications: { 'Title-1': 'Your headline here' },
		}),
	).resolves.toEqual(result);
});

it('refuses render fields Creatomate does not document, before any request', async () => {
	const fetch = noFetch();
	await expect(
		api.renders.create({
			template_id: TEMPLATE,
			source: { elements: [] },
		} as unknown as Parameters<typeof api.renders.create>[0]),
	).rejects.toThrow();
	await expect(
		api.renders.create({
			elements: [{ text: 'no type' }],
		} as unknown as Parameters<typeof api.renders.create>[0]),
	).rejects.toThrow();
	await expect(
		api.renders.create({ template_id: TEMPLATE, frame_rate: 120 }),
	).rejects.toThrow();
	expect(fetch).not.toHaveBeenCalled();
});

// https://creatomate.com/docs/api/reference/get-the-status-of-a-render: the documented response.
it('gets a finished render', async () => {
	const succeeded = {
		id: RENDER,
		status: 'succeeded',
		url: `https://cdn.creatomate.com/renders/${RENDER}.mp4`,
		snapshot_url: `https://cdn.creatomate.com/snapshots/${RENDER}.jpg`,
		output_format: 'mp4',
		render_scale: 1,
		width: 1280,
		height: 720,
		frame_rate: 60,
		duration: 3,
		file_size: 10804,
	};
	expectCall(
		'GET',
		`https://api.creatomate.com/v2/renders/${RENDER}`,
		Response.json(succeeded),
	);
	await expect(api.renders.get({ id: RENDER })).resolves.toEqual(succeeded);
});

// https://creatomate.com/llms/api.md: POST /v1/renders renders every template with the tags and
// answers with an array.
it('renders every template carrying a tag through the v1 route', async () => {
	const renders = [
		{ id: RENDER, status: 'planned', template_tags: ['Instagram'] },
		{
			id: 'b0d3c9f6-6a52-4d4f-9a5f-0b7d6a3b2e11',
			status: 'planned',
			template_tags: ['Instagram', 'Square'],
		},
	];
	expectCall(
		'POST',
		'https://api.creatomate.com/v1/renders',
		Response.json(renders, { status: 202 }),
		(body) =>
			expect(body).toEqual({
				tags: ['Instagram'],
				modifications: { Title: 'Autumn sale' },
			}),
	);
	await expect(
		api.renders.createForTags({
			tags: ['Instagram'],
			modifications: { Title: 'Autumn sale' },
		}),
	).resolves.toEqual(renders);
});

// https://creatomate.com/docs/api/reference/get-all-templates-in-a-project: tags filter and response.
it('lists templates filtered by tags', async () => {
	const templates = [
		{
			id: 'c937d125-b99b-4690-96f0-6aa1f09438c9',
			name: 'My Template',
			tags: ['My', 'Assigned', 'Tags'],
			created_at: '2026-01-01T10:00:00.000Z',
			updated_at: '2026-01-01T10:00:00.000Z',
		},
		{
			id: 'bf95f053-28e1-4300-ac86-b52e5a3e0e5e',
			name: 'Another Template',
			tags: [],
			created_at: '2026-01-01T10:00:00.000Z',
			updated_at: '2026-01-01T10:00:00.000Z',
		},
	];
	expectCall(
		'GET',
		'https://api.creatomate.com/v2/templates?tags=Product%2CMarketing',
		Response.json(templates),
	);
	await expect(
		api.templates.list({ tags: 'Product,Marketing' }),
	).resolves.toEqual(templates);
});

// https://creatomate.com/docs/api/reference/get-a-template-by-its-id
it('gets a template with its source', async () => {
	const template = {
		id: TEMPLATE,
		name: 'My Template',
		tags: ['My', 'Assigned', 'Tags'],
		created_at: '2026-01-01T10:00:00.000Z',
		updated_at: '2026-01-01T10:00:00.000Z',
		source: {},
	};
	expectCall(
		'GET',
		`https://api.creatomate.com/v2/templates/${TEMPLATE}`,
		Response.json(template),
	);
	await expect(api.templates.get({ id: TEMPLATE })).resolves.toEqual(template);
});

// https://creatomate.com/docs/api/reference/create-a-template: the request and its 201 response.
it('creates a template from RenderScript', async () => {
	const request = {
		name: 'My Template',
		tags: ['Product', 'Marketing'],
		source: {
			output_format: 'mp4',
			width: 1080,
			height: 1920,
			elements: [{ type: 'text', text: 'Hello world' }],
		},
	};
	const created = {
		id: TEMPLATE,
		name: 'My Template',
		tags: ['Product', 'Marketing'],
		created_at: '2026-01-01T10:00:00.000Z',
		updated_at: '2026-01-01T10:00:00.000Z',
		source: request.source,
	};
	expectCall(
		'POST',
		'https://api.creatomate.com/v2/templates',
		Response.json(created, { status: 201 }),
		(body) => expect(body).toEqual(request),
	);
	await expect(api.templates.create(request)).resolves.toEqual(created);
});

it('refuses a template without a name or source, before any request', async () => {
	const fetch = noFetch();
	await expect(
		api.templates.create({
			name: 'No source',
		} as unknown as Parameters<typeof api.templates.create>[0]),
	).rejects.toThrow();
	await expect(
		api.templates.create({ name: '', source: {} }),
	).rejects.toThrow();
	expect(fetch).not.toHaveBeenCalled();
});

// https://creatomate.com/docs/api/reference/update-a-template: a partial update.
it('renames a template and replaces its tags', async () => {
	const updated = {
		id: TEMPLATE,
		name: 'Renamed Template',
		tags: ['Archived'],
		created_at: '2026-01-01T10:00:00.000Z',
		updated_at: '2026-01-02T07:30:00.000Z',
		source: {},
	};
	expectCall(
		'PATCH',
		`https://api.creatomate.com/v2/templates/${TEMPLATE}`,
		Response.json(updated),
		(body) =>
			expect(body).toEqual({ name: 'Renamed Template', tags: ['Archived'] }),
	);
	await expect(
		api.templates.update({
			id: TEMPLATE,
			name: 'Renamed Template',
			tags: ['Archived'],
		}),
	).resolves.toEqual(updated);
});

// https://creatomate.com/docs/api/reference/update-a-template: at least one of name, tags or source.
it('refuses an update that changes nothing, and clears tags with an empty list', async () => {
	const fetch = noFetch();
	await expect(api.templates.update({ id: TEMPLATE })).rejects.toThrow(
		'at least one of: name, tags, source',
	);
	expect(fetch).not.toHaveBeenCalled();
	fetch.mockRestore();
	expectCall(
		'PATCH',
		`https://api.creatomate.com/v2/templates/${TEMPLATE}`,
		Response.json({ id: TEMPLATE, name: 'Promo', tags: [] }),
		(body) => expect(body).toEqual({ tags: [] }),
	);
	await expect(
		api.templates.update({ id: TEMPLATE, tags: [] }),
	).resolves.toMatchObject({ tags: [] });
});

// https://creatomate.com/docs/api/reference/delete-a-template: 204 with an empty body.
it('deletes a template', async () => {
	expectCall(
		'DELETE',
		`https://api.creatomate.com/v2/templates/${TEMPLATE}`,
		new Response(null, { status: 204 }),
	);
	await expect(api.templates.delete({ id: TEMPLATE })).resolves.toEqual({
		success: true,
	});
});

// https://creatomate.com/llms/api.md: the three read-only feed routes.
it('reads feeds and a feed sample', async () => {
	const FEED = 'bf95f053-28e1-4300-ac86-b52e5a3e0e5e';
	expectCall(
		'GET',
		'https://api.creatomate.com/v1/feeds',
		Response.json([{ id: FEED, name: 'Product catalog' }]),
	);
	await expect(api.feeds.list({})).resolves.toEqual([
		{ id: FEED, name: 'Product catalog' },
	]);
	expectCall(
		'GET',
		`https://api.creatomate.com/v1/feeds/${FEED}`,
		Response.json({ id: FEED, name: 'Product catalog' }),
	);
	await expect(api.feeds.get({ id: FEED })).resolves.toEqual({
		id: FEED,
		name: 'Product catalog',
	});
	expectCall(
		'GET',
		`https://api.creatomate.com/v1/feeds/${FEED}/sample`,
		Response.json([{ Title: 'Weekender Duffel' }]),
	);
	await expect(api.feeds.getSample({ id: FEED })).resolves.toEqual([
		{ Title: 'Weekender Duffel' },
	]);
});

// https://creatomate.com/docs/api/reference/introduction: every error names its reason in `hint`.
it('reports the hint of a 400', async () => {
	expectCall(
		'POST',
		'https://api.creatomate.com/v2/renders',
		Response.json(
			{
				hint: 'The template_id is not a valid template ID.',
				documentation:
					'https://creatomate.com/docs/api/reference/create-a-render',
			},
			{ status: 400 },
		),
	);
	const error = await failure(api.renders.create({ template_id: 'nope' }));
	expect(error.status).toBe(400);
	expect(error.message).toBe(
		'Creatomate 400: The template_id is not a valid template ID.',
	);
});

it('reports the hint of a 402 without retrying', async () => {
	const fetch = expectCall(
		'POST',
		'https://api.creatomate.com/v2/renders',
		Response.json(
			{ hint: 'Your credit balance is exhausted.' },
			{ status: 402 },
		),
	);
	const error = await failure(api.renders.create({ template_id: TEMPLATE }));
	expect(error.status).toBe(402);
	expect(error.message).toBe(
		'Creatomate 402: Your credit balance is exhausted.',
	);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('scrubs a sent value from a proxy reason phrase', async () => {
	expectCall(
		'GET',
		`https://api.creatomate.com/v2/renders/${RENDER}`,
		new Response(null, {
			status: 404,
			statusText: `No render ${RENDER}`,
		}),
	);
	const error = await failure(api.renders.get({ id: RENDER }));
	expect(error.message).not.toContain(RENDER);
	expect(error.statusText).not.toContain(RENDER);
});

// Creatomate can name an address the call never sent (the owner of a project the key can't reach).
it('keeps email addresses out of an error', async () => {
	const OWNER = 'owner.name@example.com';
	expectCall(
		'GET',
		`https://api.creatomate.com/v2/renders/${RENDER}`,
		Response.json(
			{
				hint: `This render belongs to a project owned by ${OWNER}.`,
				owners: { [OWNER]: 'admin' },
			},
			{ status: 403 },
		),
	);
	const error = await failure(api.renders.get({ id: RENDER }));
	expect(error.status).toBe(403);
	expect(error.message).toBe(
		'Creatomate 403: This render belongs to a project owned by [email].',
	);
	expect(error.body).toEqual({
		hint: 'This render belongs to a project owned by [email].',
		owners: { '[email]#0': 'admin' },
	});
});

it('scrubs a sent coordinate from an error, as text and as a number', async () => {
	expectCall(
		'POST',
		'https://api.creatomate.com/v2/renders',
		Response.json(
			{
				hint: 'Latitude 40.712776 is out of range.',
				max: 40.712776,
				limit: 10,
			},
			{ status: 400 },
		),
	);
	const error = await failure(
		api.renders.create({
			template_id: TEMPLATE,
			modifications: { 'Map.latitude': 40.712776 },
		}),
	);
	expect(error.message).toBe(
		'Creatomate 400: Latitude [REDACTED] is out of range.',
	);
	expect(error.body).toEqual({
		hint: 'Latitude [REDACTED] is out of range.',
		max: '[REDACTED]',
		limit: 10,
	});
});

it('numbers each redacted key', async () => {
	expectCall(
		'POST',
		'https://api.creatomate.com/v2/renders',
		Response.json(
			{
				hint: 'Two modifications match no element.',
				unmatched: { 'Title-9': 'no element', 'Logo-9': 'no element' },
			},
			{ status: 400 },
		),
	);
	const error = await failure(
		api.renders.create({
			template_id: TEMPLATE,
			modifications: {
				'Title-9': 'Sale',
				'Logo-9': 'https://example.com/logo.png',
			},
		}),
	);
	expect(error.body).toEqual({
		hint: 'Two modifications match no element.',
		unmatched: { '[REDACTED]#0': 'no element', '[REDACTED]#1': 'no element' },
	});
});

it('drops the details of an error when the request nests past the key scan', async () => {
	// 40 compositions deep: 80 levels of objects and lists, past the 64 the scans reach.
	let element: Record<string, unknown> = {
		type: 'text',
		text: 'Deep caller text',
	};
	for (let level = 0; level < 40; level++) {
		element = { type: 'composition', elements: [element] };
	}
	expectCall(
		'POST',
		'https://api.creatomate.com/v2/renders',
		Response.json({ hint: 'Deep caller text is too long.' }, { status: 400 }),
	);
	const error = await failure(
		api.renders.create({
			output_format: 'mp4',
			elements: [element],
		} as unknown as Parameters<typeof api.renders.create>[0]),
	);
	expect(error.status).toBe(400);
	expect(error.body).toBeUndefined();
	expect(error.message).not.toContain('Deep caller text');
	expect(error.message).toContain('details dropped');
});

// CodeRabbit round 2 on corsair#3201: the email scan is linear, so a long hint without an
// address (or with a stray `@`) can't stall the event loop.
it('finds emails in a long error body in linear time', async () => {
	const filler = 'a'.repeat(200_000);
	expectCall(
		'GET',
		`https://api.creatomate.com/v2/renders/${RENDER}`,
		Response.json(
			{
				hint: `${filler}@ ${filler} owner@example.com @@ x@y`,
				detail: filler,
			},
			{ status: 400 },
		),
	);
	const started = Date.now();
	const error = await failure(api.renders.get({ id: RENDER }));
	expect(Date.now() - started).toBeLessThan(1000);
	const body = error.body as { hint: string; detail: string };
	expect(body.hint).toBe(`${filler}@ ${filler} [email] @@ x@y`);
	expect(body.detail).toBe(filler);
});
