import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { ConvexAPIError } from './client';
import {
	convexEndpointMeta,
	convexEndpointSchemas,
	convexEndpointsNested,
} from './endpoints';
import { deploymentRoutes } from './endpoints/deployment-routes';
import { fileRoutes } from './endpoints/files';
import { managementRoutes } from './endpoints/management-routes';
import type { ConvexRoute } from './endpoints/route';
import { errorHandlers } from './error-handlers';
import type { ConvexContext } from './index';
import spec from './spec-calls.json';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(async () => undefined),
}));

const TOKEN = 'team:acme|sign-in';
const where = { subdomain: 'happy-otter-123' };
const BASE = {
	management: 'https://api.convex.dev/v1',
	deployment: 'https://happy-otter-123.convex.cloud/api/v1',
	functions: 'https://happy-otter-123.convex.cloud/api',
};

type Sent = {
	url: string;
	method: string;
	headers: Headers;
	// `unknown` because a body is JSON of any shape, a form or a file.
	body: unknown;
};
let sent: Sent[] = [];

/** Answers every request in turn, the last answer again after that. */
function answer(...replies: Array<() => Response>) {
	sent = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		sent.push({
			url: String(url),
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return (replies[sent.length - 1] ?? replies.at(-1))!();
	});
}

function context(db: Record<string, unknown> = {}) {
	// Safe: a sign-in's context has no stored fields, and these are all the handlers read.
	return { key: TOKEN, options: {}, keys: {}, db } as unknown as ConvexContext;
}

const endpoint = (id: string) => {
	const [group, name] = id.split('.') as [string, string];
	// Safe: the id comes from the route tables, and every input is checked by the route's own schema.
	const tree = convexEndpointsNested as unknown as Record<
		string,
		Record<string, (ctx: ConvexContext, input: object) => Promise<unknown>>
	>;
	const found = tree[group]?.[name];
	if (!found) throw new Error(`[test] no endpoint ${id}`);
	return found;
};

/** A value the schema takes, from its JSON Schema. */
// `unknown` because each schema has its own kind of value.
function example(schema: z.core.JSONSchema.BaseSchema, name = ''): unknown {
	const choice = (schema.anyOf ?? schema.oneOf)?.[0];
	if (choice) return example(choice as typeof schema, name);
	if (schema.const !== undefined) return schema.const;
	if (schema.enum) return schema.enum[0];
	if (schema.type === 'object')
		return Object.fromEntries(
			Object.entries(schema.properties ?? {}).map(([key, value]) => [
				key,
				example(value as typeof schema, key),
			]),
		);
	if (schema.type === 'array')
		return [example((schema.items ?? {}) as typeof schema)];
	if (schema.type === 'integer' || schema.type === 'number')
		return Math.max(3, Number(schema.minimum ?? 0));
	if (schema.type === 'boolean') return true;
	return name.endsWith('_id') ? '41' : 'text';
}

const routes = Object.entries<ConvexRoute>({
	...managementRoutes,
	...deploymentRoutes,
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every call', () => {
	/**
	 * spec-calls.json is read from Convex's OpenAPI files, not from the route
	 * tables, so a wrong address or a misplaced field in a route fails here.
	 */
	const calls = Object.entries(spec.calls);
	const table: Record<string, ConvexRoute> = Object.fromEntries(routes);

	it('is in the spec under the same name', () => {
		expect(calls.map(([id]) => id).sort()).toEqual(Object.keys(table).sort());
	});

	it.each(calls)(
		'%s sends each input where Convex reads it',
		async (id, call) => {
			const route = table[id]!;
			const schema = (part: z.ZodType, io: 'input' | 'output') =>
				z.toJSONSchema(part, { io, unrepresentable: 'any' });
			const {
				deploymentUrl: _url,
				deployKey: _key,
				subdomain: _name,
				...fields
			} = example(schema(route.input, 'input')) as Record<string, unknown>;
			const input =
				call.api === 'management' ? fields : { ...fields, ...where };
			const reply = example(schema(route.output, 'output'));
			answer(() => Response.json(reply));
			await expect(endpoint(id)(context(), input)).resolves.toEqual(reply);

			const pick = (names: string[]) =>
				Object.fromEntries(
					names.flatMap((n) => (n in fields ? [[n, fields[n]]] : [])),
				);
			const url = new URL(sent[0]!.url);
			expect(sent).toHaveLength(1);
			expect(sent[0]!.method).toBe(call.method);
			expect(url.origin + url.pathname).toBe(
				BASE[call.api as keyof typeof BASE] +
					call.path.replace(/\{(\w+)\}/g, (_, n) => String(fields[n])),
			);
			expect(sent[0]!.headers.get('Authorization')).toBe(
				`${call.api === 'management' ? 'Bearer' : 'Convex'} ${TOKEN}`,
			);
			expect([...url.searchParams.keys()].sort()).toEqual(call.queryFields);
			expect(Object.fromEntries(url.searchParams)).toEqual(
				Object.fromEntries(
					Object.entries(pick(call.queryFields)).map(([n, v]) => [
						n,
						String(v),
					]),
				),
			);
			if (call.method === 'GET' || call.method === 'DELETE') {
				expect(sent[0]!.body).toBeUndefined();
				return;
			}
			const body = sent[0]!.body as Record<string, unknown>;
			// An integration's body is one of several shapes, so it has some of all their fields.
			if (route.bodyField) {
				expect(call.bodyFields).toEqual(
					expect.arrayContaining(Object.keys(body)),
				);
				expect(body).toEqual(fields[route.bodyField]);
			} else {
				expect(Object.keys(body).sort()).toEqual(call.bodyFields);
				expect(body).toEqual(pick(call.bodyFields));
			}
		},
	);

	it('has a risk level, a description and schemas, and asks before a key is made', () => {
		for (const [id, route] of [...routes, ...Object.entries(fileRoutes)]) {
			expect(convexEndpointMeta[id as keyof typeof convexEndpointMeta]).toEqual(
				expect.objectContaining({
					riskLevel: route.riskLevel,
					description: route.description,
				}),
			);
			expect(convexEndpointSchemas).toHaveProperty([id, 'input']);
			if (route.method === 'GET') expect(route.riskLevel).toBe('read');
			if (route.method === 'DELETE' || /\.delete/.test(id))
				expect(route.riskLevel).toBe('destructive');
		}
		for (const id of [
			// Sends an email.
			'team.invite',
			// What these do is up to the app.
			'functions.mutation',
			'functions.action',
			'functions.run',
			'deployKeys.create',
			'deployKeys.createPreview',
			'accessTokens.createTeam',
			'accessTokens.createPersonal',
		] as const)
			expect(convexEndpointMeta[id].riskLevel).toBe('destructive');
	});
});

describe('answers', () => {
	it('passes a reply on as it came, and says success for an empty one', async () => {
		answer(() => Response.json({ status: 'success', value: ['a'], more: 1 }));
		await expect(
			endpoint('functions.query')(context(), { ...where, path: 'notes:list' }),
		).resolves.toEqual({ status: 'success', value: ['a'], more: 1 });
		expect(sent[0]!.body).toEqual({ path: 'notes:list', args: {} });
		answer(() => new Response(null, { status: 200 }));
		await expect(
			endpoint('deployment.pause')(context(), where),
		).resolves.toEqual({ success: true });
	});

	it('refuses a read that lacks a required part, by name', async () => {
		answer(() => Response.json({ createdAt: 'now', state: 'uploading' }));
		await expect(
			endpoint('imports.get')(context(), { ...where, id: 'imp1' }),
		).rejects.toMatchObject({
			status: 502,
			message: expect.stringMatching(/^imports\.get: Convex's reply lacks /),
		});
		answer(() => new Response(null, { status: 200 }));
		await expect(endpoint('backups.list')(context(), where)).rejects.toThrow(
			'lacks the reply itself',
		);
	});

	it('reads a list where an optional field came in another form', async () => {
		const page = {
			items: [{ name: 'prod' }, { name: 'web', color: 'red' }],
			pagination: { hasMore: false, nextCursor: 5 },
		};
		answer(() => Response.json(page));
		await expect(
			endpoint('projects.listTags')(context(), { team_id: '41' }),
		).resolves.toEqual(page);
	});

	it("takes data sync's timestamps, which pass the safe integers", async () => {
		const ts = 1_800_000_000_000_000_000;
		const page = {
			status: { type: 'upToDate', snapshotTs: ts },
			truncates: [],
			values: [
				{
					component: '',
					table: 'notes',
					ts,
					deleted: false,
					value: { _id: 'n1' },
				},
			],
			syncId: 's1',
			pagination: { hasMore: true, nextCursor: 'c1' },
		};
		answer(() => Response.json(page));
		await expect(endpoint('data.sync')(context(), where)).resolves.toEqual(
			page,
		);
	});

	it('never calls a finished change a failure because its reply is odd', async () => {
		answer(() => Response.json({ renamed: true }));
		await expect(
			endpoint('projects.update')(context(), { project_id: '101' }),
		).resolves.toEqual({ renamed: true });
		for (const nothing of [
			() => new Response(null, { status: 200 }),
			() => Response.json(null),
		])
			for (const [id, input] of [
				['projects.update', { project_id: '101' }],
				['imports.create', { ...where, format: 'csv' }],
			] as const) {
				answer(nothing);
				await expect(endpoint(id)(context(), input)).rejects.toMatchObject({
					status: 502,
					message: expect.stringContaining('check before you try again'),
				});
			}
	});

	it('keeps null, which says that a deployment has no backup schedule', async () => {
		answer(() => Response.json(null));
		await expect(
			endpoint('backups.getSchedule')(context(), where),
		).resolves.toBeNull();
	});
});

describe('errors', () => {
	const failure = (run: Promise<unknown>) =>
		run.then(
			() => {
				throw new Error('[test] expected a failure');
			},
			(error: ConvexAPIError) => error,
		);

	it("keeps core's error for what Convex said, without what was sent", async () => {
		const said = { code: 'NotAllowed', message: 'No' };
		answer(() => Response.json(said, { status: 403 }));
		const error = await failure(
			endpoint('functions.mutation')(context(), {
				...where,
				path: 'users:add',
				args: { password: 'my-secret' },
			}),
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 403,
			code: 'NotAllowed',
			body: said,
			url: `${BASE.functions}/mutation`,
		});
		expect(JSON.stringify(error)).not.toMatch(/my-secret|sign-in/);
	});

	it('names a wrong field, not its value, with a 400 and before sending', async () => {
		answer(() => Response.json({}));
		const error = await failure(
			endpoint('usageLimits.create')(context(), {
				...where,
				metric: 'my-secret',
			}),
		);
		expect(error.status).toBe(400);
		expect(error.message).toMatch(/^usageLimits\.create input: metric: /);
		expect(error.message).not.toContain('my-secret');
		expect(sent).toHaveLength(0);
	});

	it('names the field that is wrong for the chosen kind of integration', async () => {
		answer(() => Response.json({}));
		const error = await failure(
			endpoint('integrations.create')(context(), {
				...where,
				integration: { logStreamType: 'webhook', format: 'json' },
			}),
		);
		expect(error.message).toMatch(/integration\.url: /);
	});

	it('says which deployment is missing, with a 400', async () => {
		answer(() => Response.json({}));
		const error = await failure(
			endpoint('functions.query')(context(), { path: 'notes:list' }),
		);
		expect(error.status).toBe(400);
		expect(error.message).toContain('deployments.list gives the names');
		expect(sent).toHaveLength(0);
	});

	it.each([
		['functions.mutation', { path: 'notes:add' }, 0],
		['functions.query', { path: 'notes:list' }, 2],
		['backups.list', {}, 2],
		['backups.request', {}, 0],
	])(
		'after a server error, %s is tried again only if it reads',
		async (id, input, maxRetries) => {
			answer(() =>
				Response.json({ code: 'Overloaded', message: 'busy' }, { status: 503 }),
			);
			const error = await failure(
				endpoint(id)(context(), { ...where, ...input }),
			);
			expect(errorHandlers.SERVER_ERROR.match(error)).toBe(true);
			await expect(errorHandlers.SERVER_ERROR.handler(error)).resolves.toEqual({
				maxRetries,
			});
		},
	);

	it('passes a lost connection on as it is, since the call may have run', async () => {
		const lost = new TypeError('fetch failed');
		jest.spyOn(globalThis, 'fetch').mockRejectedValue(lost);
		await expect(
			endpoint('functions.mutation')(context(), { ...where, path: 'a:b' }),
		).rejects.toBe(lost);
	});
});

describe('files', () => {
	const file = {
		base64: Buffer.from('text\nhello\n').toString('base64'),
		filename: 'notes.csv',
		contentType: 'text/csv',
	};

	it('sends a small import in one form, with the options before the file', async () => {
		answer(() => Response.json({ importId: 'imp1' }));
		await expect(
			endpoint('imports.create')(context(), {
				...where,
				format: 'csv',
				mode: 'append',
				tableName: 'notes',
				file,
			}),
		).resolves.toEqual({ importId: 'imp1' });
		const form = sent[0]!.body as FormData;
		expect([...form.keys()]).toEqual(['format', 'mode', 'tableName', 'file']);
		const uploaded = form.get('file') as File;
		expect(uploaded.name).toBe('notes.csv');
		await expect(uploaded.text()).resolves.toBe('text\nhello\n');
		expect(sent[0]!.headers.get('Content-Type')).toBeNull();
	});

	it('starts an import in parts, then sends each part as raw bytes', async () => {
		answer(
			() => Response.json({ importId: 'imp2' }),
			() => new Response(null, { status: 200 }),
		);
		const { importId } = (await endpoint('imports.create')(context(), {
			...where,
			format: 'jsonLines',
		})) as { importId: string };
		await endpoint('imports.uploadPart')(context(), {
			...where,
			id: importId,
			number: 1,
			file,
		});
		expect(sent[0]!.body).toEqual({ format: 'jsonLines' });
		expect(sent[1]!.method).toBe('PUT');
		expect(sent[1]!.url).toBe(`${BASE.deployment}/imports/imp2/parts/1`);
		expect(sent[1]!.headers.get('Content-Type')).toBe(
			'application/octet-stream',
		);
		await expect((sent[1]!.body as Blob).text()).resolves.toBe('text\nhello\n');
	});

	const size = (sizeBytes: number) => () =>
		Response.json({ state: 'complete', id: 'b1', sizeBytes });

	it('refuses a backup too big for memory before it downloads it', async () => {
		answer(size(300 * 1024 * 1024));
		await expect(
			endpoint('backups.download')(context(), { ...where, id: 'b1' }),
		).rejects.toMatchObject({
			status: 400,
			message: expect.stringContaining('This backup is 300 MB'),
		});
		expect(sent.map((s) => s.url)).toEqual([`${BASE.deployment}/backups/b1`]);
	});

	it('refuses a backup that is not finished, which has no size yet', async () => {
		answer(() => Response.json({ state: 'inProgress', id: 'b1' }));
		await expect(
			endpoint('backups.download')(context(), { ...where, id: 'b1' }),
		).rejects.toThrow('its state is inProgress, not complete');
		expect(sent).toHaveLength(1);
	});

	it('leaves room for the form around an import file', async () => {
		answer(() => Response.json({ importId: 'imp1' }));
		const whole = Buffer.alloc(64 * 1024 * 1024).toString('base64');
		await expect(
			endpoint('imports.create')(context(), {
				...where,
				format: 'zip',
				file: { base64: whole },
			}),
		).rejects.toThrow(/imports\.uploadPart/);
		expect(sent).toHaveLength(0);
	});

	it('returns a backup of more than the usual limit whole', async () => {
		const bytes = Buffer.alloc(900_000, 'x');
		answer(size(bytes.length), () => new Response(bytes));
		const file = (await endpoint('backups.download')(context(), {
			...where,
			id: 'b1',
		})) as { contentBase64: string };
		expect(Buffer.from(file.contentBase64, 'base64').equals(bytes)).toBe(true);
	});

	it('returns a backup as a zip file, and refuses an empty one', async () => {
		answer(size(2), () => new Response(Buffer.from('PK')));
		await expect(
			endpoint('backups.download')(context(), { ...where, id: 'b1' }),
		).resolves.toMatchObject({
			contentType: 'application/zip',
			filename: 'convex-backup-b1.zip',
			byteLength: 2,
		});
		answer(size(0), () => new Response(Buffer.alloc(0)));
		await expect(
			endpoint('backups.download')(context(), { ...where, id: 'b1' }),
		).rejects.toThrow('empty backup file');
	});
});

describe('platform.getTokenDetails', () => {
	const refusal = () =>
		Response.json(
			{
				code: 'NotOAuthTeamToken',
				message: 'only works with OAuth team tokens',
			},
			{ status: 403 },
		);
	const details = () => endpoint('platform.getTokenDetails')(context(), {});

	it('knows a personal access token, which Convex refuses there', async () => {
		answer(refusal, () => Response.json({ items: [] }));
		await expect(details()).resolves.toEqual({ type: 'personalToken' });
		expect(sent[1]!.url).toBe(
			`${BASE.management}/list_personal_access_tokens?limit=1`,
		);
	});

	it('says that Convex is busy, not that the token is wrong', async () => {
		answer(refusal, () => Response.json({ message: 'busy' }, { status: 503 }));
		await expect(details()).rejects.toMatchObject({ status: 503 });
	});

	it('refuses a deploy key pasted without its prefix, and a wrong token', async () => {
		answer(refusal, () =>
			Response.json({ code: 'NotAllowed' }, { status: 403 }),
		);
		await expect(details()).rejects.toMatchObject({
			code: 'NotOAuthTeamToken',
		});
		answer(() =>
			Response.json({ code: 'AuthenticationFailed' }, { status: 401 }),
		);
		await expect(details()).rejects.toMatchObject({ status: 401 });
		expect(sent).toHaveLength(1);
	});
});

describe('local copies', () => {
	const table = (rows: object[] = []) => ({
		upsertByEntityId: jest.fn(async () => undefined),
		deleteByEntityId: jest.fn(async () => true),
		list: jest.fn(async () => rows),
	});

	it('follow an updated project, a moved deployment and a deleted key', async () => {
		const db = {
			projects: table(),
			deployments: table(),
			deployKeys: table([
				{
					entity_id: 'k1',
					data: { deploymentName: 'happy-otter-123', name: 'ci' },
				},
				{ entity_id: 'k2', data: { deploymentName: 'other-1', name: 'ci' } },
			]),
		};
		answer(() => Response.json({ id: 101, name: 'New' }));
		await endpoint('projects.update')(context(db), {
			project_id: '101',
			name: 'New',
		});
		expect(db.projects.upsertByEntityId).toHaveBeenCalledWith('101', {
			id: 101,
			name: 'New',
		});
		answer(() => new Response(null));
		await endpoint('deployments.transfer')(context(db), {
			deployment_name: 'happy-otter-123',
			destinationProjectId: 7,
		});
		expect(db.deployments.deleteByEntityId).toHaveBeenCalledWith(
			'happy-otter-123',
		);
		await endpoint('deployKeys.delete')(context(db), {
			deployment_name: 'happy-otter-123',
			id: 'ci',
		});
		expect(db.deployKeys.deleteByEntityId.mock.calls).toEqual([['k1']]);
	});

	it("drop a deployment's keys when one is deleted by its value", async () => {
		const deployKeys = table([
			{
				entity_id: 'k1',
				data: { deploymentName: 'happy-otter-123', name: 'ci' },
			},
			{ entity_id: 'k2', data: { deploymentName: 'other-1', name: 'ci' } },
		]);
		answer(() => new Response(null));
		await endpoint('deployKeys.delete')(context({ deployKeys }), {
			deployment_name: 'happy-otter-123',
			id: 'prod:happy-otter-123|value',
		});
		expect(deployKeys.deleteByEntityId.mock.calls).toEqual([['k1']]);
	});

	it('never turn a call that worked into a failure', async () => {
		answer(() => Response.json({ id: 101, name: 'New' }));
		const projects = table();
		projects.upsertByEntityId.mockRejectedValue(
			new Error('disk full') as never,
		);
		await expect(
			endpoint('projects.update')(context({ projects }), { project_id: '101' }),
		).resolves.toMatchObject({ id: 101 });
	});
});
