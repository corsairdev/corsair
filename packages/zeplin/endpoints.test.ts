import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import examples from './fixtures/documented-examples.json';
import routes from './fixtures/routes.json';
import type { ZeplinContext, ZeplinOperationId } from './index';
import { createZeplinOperation, getZeplinOutputSchema, zeplin } from './index';

const token = 'mock-zeplin-access';
const secret = 'mock-zeplin-signature';
const projectId = '5db81e73e1e36ee19f138c1a';
const screenId = '5ed05ecf3356a7967b21f12b';
const noteId = '5dbad85a76ea51c1f35b6f69';
const context = {
	key: token,
	tenantId: 'default',
	options: { webhookSecret: secret },
} as ZeplinContext;

function queue(
	body?: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		async () =>
			new Response(body === undefined ? null : JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json', ...headers },
			}),
	);
}

function target(mock: jest.SpiedFunction<typeof fetch>, index = 0) {
	const [input, init] = mock.mock.calls[index] ?? [];
	expect(input).toBeDefined();
	const url = new URL(String(input));
	return { url, init, headers: new Headers(init?.headers) };
}

const documented = examples as Record<string, unknown[]>;
const sourceRoutes = routes as [
	ZeplinOperationId,
	string,
	string,
	Record<string, unknown>,
][];
const cases = sourceRoutes.map(
	([id, method, path, args]) => [id, method, path, args] as const,
);

it.each(cases)(
	'%s follows the OpenAPI request route',
	async (id, method, path, args) => {
		const response = documented[id]?.[0];
		const fetch = queue(response, response === undefined ? 204 : 200);
		await createZeplinOperation(id)(context, args as never);
		const { url, init, headers } = target(fetch);
		expect(url.origin).toBe('https://api.zeplin.dev');
		expect(url.pathname).toBe(
			path.replace(/\{(\w+)\}/g, (_, name: string) =>
				encodeURIComponent(String(args[name])),
			),
		);
		expect(init?.method).toBe(method);
		expect(headers.get('authorization')).toBe(`Bearer ${token}`);
		expect(init?.redirect).toBe('manual');
		if (typeof args.limit === 'number')
			expect(url.searchParams.get('limit')).toBe(String(args.limit));
	},
);

it.each(Object.entries(documented))(
	'%s parses its published success examples',
	(id, samples) => {
		expect(samples.length).toBeGreaterThan(0);
		for (const sample of samples) {
			const result = getZeplinOutputSchema(id).safeParse(sample);
			expect(result.error?.issues).toBeUndefined();
		}
	},
);

it('follows the next project offset and preserves the documented project name', async () => {
	const projects = examples['projects.list'][0] ?? [];
	const fetch = queue([projects[0]]);
	queue([projects[1]]);
	const api = createCorsair({ plugins: [zeplin({ key: token })] }).zeplin.api;
	expect(
		await api.projects.list({ limit: 1, offset: 0, status: 'active' }),
	).toMatchObject([{ id: projectId, name: 'HAL 9000' }]);
	expect(
		await api.projects.list({ limit: 1, offset: 1, status: 'active' }),
	).toMatchObject([{ id: projects[1]?.id }]);
	expect(target(fetch).url.href).toBe(
		'https://api.zeplin.dev/v1/projects?limit=1&status=active&offset=0',
	);
	expect(target(fetch, 1).url.href).toBe(
		'https://api.zeplin.dev/v1/projects?limit=1&status=active&offset=1',
	);
});

it('sends a screen note as JSON with its nested position', async () => {
	const fetch = queue(examples['notes.create'][0], 201);
	const result = await createZeplinOperation('notes.create')(context, {
		project_id: projectId,
		screen_id: screenId,
		content: 'Update the button label.',
		position: { x: 0.5, y: 0.25 },
		color: 'yellow',
	});
	const { url, init, headers } = target(fetch);
	expect(url.href).toBe(
		`https://api.zeplin.dev/v1/projects/${projectId}/screens/${screenId}/notes`,
	);
	expect(init?.method).toBe('POST');
	expect(headers.get('content-type')).toBe('application/json');
	expect(JSON.parse(String(init?.body))).toEqual({
		content: 'Update the button label.',
		position: { x: 0.5, y: 0.25 },
		color: 'yellow',
	});
	expect(result).toMatchObject({ id: examples['notes.create'][0]?.id });
});

it('rejects an unknown field in a nested note position without sending it', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createZeplinOperation('notes.create')(context, {
			project_id: projectId,
			screen_id: screenId,
			content: 'Update the button label.',
			position: { x: 0.5, y: 0.25, extra: true },
			color: 'yellow',
		} as never),
	).rejects.toThrow(/position.*unknown field/);
	expect(fetch).not.toHaveBeenCalled();
});

const image = {
	base64:
		'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGD4DwABBAEAX+XDSwAAAABJRU5ErkJggg==',
	filename: 'login.png',
	contentType: 'image/png',
};

it('uploads a screen with one CSV tags part and a binary image', async () => {
	const fetch = queue(examples['screens.create'][0], 201);
	await createZeplinOperation('screens.create')(context, {
		project_id: projectId,
		name: 'Login',
		image,
		tags: ['handoff', 'mobile'],
	});
	const { init, url } = target(fetch);
	expect(init?.method).toBe('POST');
	expect(url.href).toBe(
		`https://api.zeplin.dev/v1/projects/${projectId}/screens`,
	);
	expect(init?.body).toBeInstanceOf(FormData);
	const body = init?.body as FormData;
	expect([...body.keys()]).toEqual(['name', 'image', 'tags']);
	expect(body.getAll('tags')).toEqual(['handoff,mobile']);
	expect(body.get('image')).toMatchObject({
		name: 'image.png',
		type: 'image/png',
		size: 70,
	});
});

it('uploads a screen version with the vendor commit fields', async () => {
	const fetch = queue(examples['versions.create'][0], 201);
	await createZeplinOperation('versions.create')(context, {
		project_id: projectId,
		screen_id: screenId,
		image,
		commit_message: 'Updated layout',
		commit_color: 'green',
	});
	const { init, url } = target(fetch);
	expect(init?.method).toBe('POST');
	expect(url.href).toBe(
		`https://api.zeplin.dev/v1/projects/${projectId}/screens/${screenId}/versions`,
	);
	const body = init?.body as FormData;
	expect([...body.keys()]).toEqual(['image', 'commit_message', 'commit_color']);
	expect(body.get('commit_message')).toBe('Updated layout');
	expect(body.get('commit_color')).toBe('green');
});

it('deletes a note and returns a successful 204 acknowledgment', async () => {
	const fetch = queue(undefined, 204);
	expect(
		await createZeplinOperation('notes.delete')(context, {
			project_id: projectId,
			screen_id: screenId,
			note_id: noteId,
		}),
	).toEqual({ success: true, status: 204 });
	const { init, url } = target(fetch);
	expect(init?.method).toBe('DELETE');
	expect(init?.body).toBeUndefined();
	expect(url.href).toBe(
		`https://api.zeplin.dev/v1/projects/${projectId}/screens/${screenId}/notes/${noteId}`,
	);
});

it('preserves the documented 404 reason on the real read path', async () => {
	queue({ message: 'Project is not found' }, 404);
	await expect(
		createZeplinOperation('projects.get')(context, {
			project_id: projectId,
		}),
	).rejects.toMatchObject({
		status: 404,
		message: 'Zeplin 404: Project is not found',
	});
});

it('uses its configured signing secret and masks it on an unexpected success body', async () => {
	const fetch = queue(
		[{ secret, url: `https://www.example.com/base?secret=${secret}` }],
		201,
	);
	expect(
		await createZeplinOperation('projectWebhooks.create')(context, {
			project_id: projectId,
			events: ['project.screen'],
			url: 'https://www.example.com/base',
		}),
	).toEqual({ success: true, status: 201, body: [{ url: '[REDACTED]' }] });
	expect(JSON.parse(String(target(fetch).init?.body))).toEqual({
		events: ['project.screen'],
		url: 'https://www.example.com/base',
		secret,
	});
});

it('acknowledges an empty 200 read', async () => {
	queue();
	expect(await createZeplinOperation('projects.list')(context, {})).toEqual({
		success: true,
		status: 200,
	});
});

it.each(['', ' '])(
	'preserves the error reason when the sent content is %j',
	async (content) => {
		queue({ message: 'The content value cannot be blank' }, 422);
		await expect(
			createZeplinOperation('comments.create')(context, {
				project_id: projectId,
				screen_id: screenId,
				note_id: noteId,
				content,
			}),
		).rejects.toMatchObject({
			status: 422,
			message: 'Zeplin 422: The content value cannot be blank',
		});
	},
);

it('uses inline credentials with a database and prefers a subsequently stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'zeplin', 'default');
		const corsair = createCorsair({
			plugins: [zeplin({ key: token })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = queue([]);
		await corsair.zeplin.api.projects.list({});
		expect(target(fetch).headers.get('authorization')).toBe(`Bearer ${token}`);
		await corsair.zeplin.keys.issue_new_dek();
		await corsair.zeplin.keys.set_api_key('mock-stored-access');
		queue([]);
		await corsair.zeplin.api.projects.list({});
		expect(target(fetch, 1).headers.get('authorization')).toBe(
			'Bearer mock-stored-access',
		);
	} finally {
		db.cleanup();
	}
});

it('keeps Zeplin rate-limit headers and refuses a wait longer than one minute', async () => {
	const reset = Date.now() + 70_000;
	const fetch = queue({ message: 'Rate limit exceeded' }, 429, {
		'Zeplin-RateLimit-Reset': String(reset),
		'Zeplin-RateLimit-Limit': '200',
		'Zeplin-RateLimit-Remaining': '0',
	});
	await expect(
		createZeplinOperation('projects.list')(context, {}),
	).rejects.toMatchObject({
		status: 429,
		message: 'Zeplin 429: Rate limit exceeded',
		rateLimitReset: reset,
		rateLimitLimit: 200,
		rateLimitRemaining: 0,
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it.each([{ id: [] }, { type: [] }])(
	'refuses an empty notification filter before sending',
	async (filter) => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createZeplinOperation('notifications.updateMany')(context, {
				is_read: true,
				...filter,
			}),
		).rejects.toThrow(/expected array to have >=1/);
		expect(fetch).not.toHaveBeenCalled();
	},
);
