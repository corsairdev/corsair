import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { QuireContext, QuireOperationId } from './index';
import { createQuireOperation, getQuireOutputSchema, quire } from './index';
import routes from './reference-routes.json';

const oid = 'YxjapXXRCOYxoaiCT4tT3OQm';
const token = 'mock-quire-access';
const ctx = { key: token } as QuireContext;
const task = { oid, id: 101, name: 'Brand new start' };

function json(value: unknown, status = 200) {
	return new Response(JSON.stringify(value), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

function queue(...responses: Response[]) {
	const mock = jest.spyOn(globalThis, 'fetch');
	for (const response of responses) mock.mockResolvedValueOnce(response);
	return mock;
}

function sent(mock: jest.SpiedFunction<typeof fetch>, index = 0) {
	const [input, init] = mock.mock.calls[index] ?? [];
	expect(input).toBeDefined();
	return {
		url: new URL(String(input)),
		init,
		headers: new Headers(init?.headers),
	};
}

const cases = routes as [
	QuireOperationId,
	string,
	string,
	Record<string, unknown>,
][];
it.each(cases)(
	'%s follows its published request route',
	async (id, method, path, args) => {
		const mock = queue(new Response(null, { status: 204 }));
		await createQuireOperation(id)(ctx, args as never);
		const { url, init, headers } = sent(mock);
		expect(url.origin).toBe('https://quire.io');
		expect(url.pathname).toBe(
			'/api' +
				path.replace(/\{(\w+)\}/g, (_, name: string) =>
					encodeURIComponent(String(args[name])),
				),
		);
		expect(init?.method).toBe(method);
		expect(headers.get('authorization')).toBe(`Bearer ${token}`);
		expect(init?.redirect).toBe('manual');
	},
);

it('continues a task list with its last item cursor and the same filters', async () => {
	const mock = queue(
		json([{ ...task, cursor: 'next-page' }]),
		json([{ ...task, id: 102 }]),
	);
	const list = createQuireOperation('tasks.listByParent');
	const first = await list(ctx, { oid, status: 'active', limit: '1' });
	expect(first).toEqual([{ ...task, cursor: 'next-page' }]);
	await list(ctx, { oid, status: 'active', limit: '1', cursor: 'next-page' });
	expect(sent(mock).url.href).toBe(
		`https://quire.io/api/task/list/${oid}?status=active&limit=1`,
	);
	expect(sent(mock, 1).url.href).toBe(
		`https://quire.io/api/task/list/${oid}?status=active&limit=1&cursor=next-page`,
	);
});

it('keeps deeply nested full-subtree tasks while masking their credentials', async () => {
	let received: Record<string, unknown> = {
		...task,
		description: 'https://quire.io/att/file?token=mock',
		apiKey: token,
	};
	let expected: Record<string, unknown> = {
		...task,
		description: '[REDACTED]',
	};
	for (let i = 0; i < 40; i++) {
		received = { ...task, name: `Parent ${i}`, tasks: [received] };
		expected = { ...task, name: `Parent ${i}`, tasks: [expected] };
	}
	queue(json([received]));
	await expect(
		createQuireOperation('tasks.listByParent')(ctx, { oid, depth: 'full' }),
	).resolves.toEqual([expected]);
});

it.each([
	['tasks.updateMany', { projectOid: oid }],
	['tasks.updateManyById', { projectId: 'project-one' }],
] as const)('preserves a missing item slot in %s', async (id, project) => {
	queue(json([task, null]));
	await expect(
		createQuireOperation(id)(ctx, {
			...project,
			items: [
				{ id: 101, name: 'Updated' },
				{ id: 102, name: 'Missing' },
			],
		}),
	).resolves.toEqual([task, null]);
});

it.each([
	['tasks.updateTimelog', { oid }],
	['tasks.updateTimelogById', { projectId: 'project-one', taskId: 101 }],
] as const)(
	'passes null, empty, and omitted time-log fields distinctly in %s',
	async (id, taskArgs) => {
		const mock = queue(json([]));
		await createQuireOperation(id)(ctx, {
			...taskArgs,
			start: '2026-12-11T10:00:00Z',
			end: '2026-12-11T11:00:00Z',
			newEnd: '2026-12-11T12:00:00Z',
			newUser: null,
			note: '',
		});
		expect(JSON.parse(String(sent(mock).init?.body))).toEqual({
			end: '2026-12-11T12:00:00Z',
			user: null,
			note: '',
		});
	},
);

it('adds a task and its nested task and redirects no credentials', async () => {
	const mock = queue(json(task));
	await expect(
		createQuireOperation('tasks.create')(ctx, {
			oid,
			name: 'Brand new start',
			return: 'full',
			customFields: { Priority: 3, limit: 5, return: 'internal' },
			tasks: [{ name: 'Plan the rollout', customFields: { Approved: false } }],
		}),
	).resolves.toEqual(task);
	const { url, init, headers } = sent(mock);
	expect(url.href).toBe(`https://quire.io/api/task/${oid}?return=full`);
	expect(init?.method).toBe('POST');
	expect(headers.get('content-type')).toBe('application/json');
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Brand new start',
		Priority: 3,
		limit: 5,
		return: 'internal',
		tasks: [{ name: 'Plan the rollout', Approved: false }],
	});
});

it('rejects a custom field that would overwrite a built-in task body field', async () => {
	const mock = queue();
	await expect(
		createQuireOperation('tasks.create')(ctx, {
			oid,
			name: 'Keep this name',
			customFields: { name: 'Overwrite this name' },
		}),
	).rejects.toThrow('Quire custom field names cannot replace task properties');
	expect(mock).not.toHaveBeenCalled();
});

it('keeps documented null fields when clearing task and field settings', async () => {
	const mock = queue(json(task), json({ name: 'Estimate' }));
	await createQuireOperation('tasks.update')(ctx, {
		oid,
		recurrence: null,
		due: null,
	});
	await createQuireOperation('insights.updateField')(ctx, {
		oid,
		name: 'Estimate',
		viewMembers: null,
		editMembers: null,
	});
	expect(JSON.parse(String(sent(mock).init?.body))).toMatchObject({
		recurrence: null,
		due: null,
	});
	expect(JSON.parse(String(sent(mock, 1).init?.body))).toMatchObject({
		viewMembers: null,
		editMembers: null,
	});
});

it('accepts task and chat comment IDs and user time zones', () => {
	for (const id of [14, 'channel-01']) {
		expect(
			getQuireOutputSchema('comments.get').parse({ owner: { id } }),
		).toEqual({
			owner: { id },
		});
	}
	const timeZone = { name: 'America/New_York', offset: -300 };
	expect(getQuireOutputSchema('users.get').parse({ timeZone })).toEqual({
		timeZone,
	});
});

it('preserves authorized business fields while masking credentials', async () => {
	queue(json({ email: 'person@example.org', apiKey: token }));
	await expect(
		createQuireOperation('storage.get')(ctx, { name: 'example' }),
	).resolves.toEqual({ email: 'person@example.org' });
});

it('flags an accepted write with an unrecognized response', async () => {
	queue(new Response('<html>Proxy response</html>', { status: 200 }));
	await expect(
		createQuireOperation('tasks.create')(ctx, { oid, name: 'Test task' }),
	).resolves.toMatchObject({
		success: true,
		status: 200,
		responseUnrecognized: true,
	});
});

it('rejects an unrecognized field in a nested task', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createQuireOperation('tasks.create')(ctx, {
			oid,
			name: 'Brand new start',
			tasks: [{ name: 'Plan the rollout', typo: true }],
		} as never),
	).rejects.toThrow(/tasks.*unknown field/);
	expect(fetch).not.toHaveBeenCalled();
});

it('deletes by OID and returns its successful 204', async () => {
	const mock = queue(new Response(null, { status: 204 }));
	await expect(
		createQuireOperation('tasks.delete')(ctx, { oid }),
	).resolves.toEqual({ success: true, status: 204 });
	expect(sent(mock).init?.method).toBe('DELETE');
	expect(sent(mock).url.href).toBe(`https://quire.io/api/task/${oid}`);
});

it('sends raw attachment bytes with the documented content type and filename', async () => {
	const mock = queue(json(task));
	await createQuireOperation('tasks.uploadAttachment')(ctx, {
		taskOid: oid,
		filename: 'My Report.pdf',
		field: 'Signed Contracts',
		file: {
			base64: 'JVBERi0xLjQK',
			filename: 'My Report.pdf',
			contentType: 'application/pdf',
		},
	});
	const { url, headers, init } = sent(mock);
	expect(url.href).toBe(
		`https://quire.io/api/task/attach/${oid}/My%20Report.pdf?field=Signed+Contracts`,
	);
	expect(init?.method).toBe('POST');
	expect(headers.get('content-type')).toBe('application/pdf');
	expect(await (init?.body as Blob).text()).toBe('%PDF-1.4\n');
});

it('downloads a byte range and preserves the ETag and content-range headers', async () => {
	const mock = queue(
		new Response('file', {
			status: 206,
			headers: {
				'content-type': 'application/pdf',
				'content-range': 'bytes 0-3/12',
				etag: '"v1"',
			},
		}),
		new Response(null, { status: 304 }),
	);
	const download = createQuireOperation('attachments.download');
	const args = {
		type: 'Ta',
		ownerOid: 'sdcQOGgeUtyaFFzb9p0IwAgi',
		key: 'qfqVmUtC',
		name: 'My%20Report.pdf',
	};
	await expect(
		download(ctx, { ...args, range: 'bytes=0-3' }),
	).resolves.toMatchObject({
		status: 206,
		etag: '"v1"',
		contentRange: 'bytes 0-3/12',
		file: { filename: 'My Report.pdf' },
	});
	expect(sent(mock).url.href).toBe(
		'https://quire.io/api/att/Ta/sdcQOGgeUtyaFFzb9p0IwAgi/qfqVmUtC/My%20Report.pdf',
	);
	expect(sent(mock).headers.get('range')).toBe('bytes=0-3');
	await expect(
		download(ctx, { ...args, ifNoneMatch: '"v1"' }),
	).resolves.toEqual({ success: true, status: 304 });
	expect(sent(mock, 1).headers.get('if-none-match')).toBe('"v1"');
});

it('reads the documented 1 MiB attachment range even when inline output is capped', async () => {
	const size = 1024 * 1024;
	queue(
		new Response(new Uint8Array(size), {
			status: 206,
			headers: {
				'Content-Type': 'application/pdf',
				'Content-Range': 'bytes 0-1048575/2097152',
			},
		}),
	);
	await expect(
		createQuireOperation('attachments.download')(ctx, {
			type: 'Ta',
			ownerOid: 'sdcQOGgeUtyaFFzb9p0IwAgi',
			key: 'qfqVmUtC',
			name: 'report.pdf',
			range: 'bytes=0-1048575',
		}),
	).resolves.toMatchObject({
		status: 206,
		file: { byteLength: size, contentOmitted: 'over_limit' },
	});
});

it('preserves the documented file error code and reason', async () => {
	queue(json({ code: 404, message: 'Not found.' }, 404));
	await expect(
		createQuireOperation('attachments.download')(ctx, {
			type: 'Ta',
			ownerOid: 'sdcQOGgeUtyaFFzb9p0IwAgi',
			key: 'qfqVmUtC',
			name: 'report.pdf',
		}),
	).rejects.toMatchObject({
		status: 404,
		message: 'Quire 404: Not found. (404)',
	});
});

it.each(['', ' '])(
	'preserves a provider validation response with %j content',
	async (name) => {
		queue(json({ code: 400, message: 'Task name is required.' }, 400));
		await expect(
			createQuireOperation('tasks.create')(ctx, { oid, name }),
		).rejects.toMatchObject({
			status: 400,
			message: 'Quire 400: Task name is required. (400)',
		});
	},
);

it('keeps OAuth refresh form encoding and replays a read after a documented 401', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'quire', 'workspace');
		const corsair = createCorsair({
			plugins: [quire()],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 31).toString('base64'),
		});
		const app = corsair.keys.quire;
		const bound = corsair.withTenant('workspace').quire;
		await app.issue_new_dek();
		await app.set_client_id('mock-quire-client');
		await app.set_client_secret('mock-quire-secret');
		await bound.keys.issue_new_dek();
		await bound.keys.set_access_token('mock-quire-expired');
		await bound.keys.set_refresh_token('mock-quire-refresh');
		await bound.keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + 3600),
		);
		const mock = queue(
			json({ code: 401, message: 'Invalid or expired token.' }, 401),
			json({
				access_token: 'mock-quire-new',
				expires_in: 3600,
				token_type: 'bearer',
				refresh_token: 'mock-quire-refresh',
			}),
			json([]),
		);
		await expect(bound.api.organizations.list({})).resolves.toEqual([]);
		expect(mock).toHaveBeenCalledTimes(3);
		expect(sent(mock).headers.get('authorization')).toBe(
			'Bearer mock-quire-expired',
		);
		const exchange = sent(mock, 1);
		expect(exchange.url.href).toBe('https://quire.io/oauth/token');
		expect(exchange.init?.method).toBe('POST');
		expect(exchange.headers.get('content-type')).toContain(
			'application/x-www-form-urlencoded',
		);
		expect(
			Object.fromEntries(new URLSearchParams(String(exchange.init?.body))),
		).toEqual({
			grant_type: 'refresh_token',
			refresh_token: 'mock-quire-refresh',
			client_id: 'mock-quire-client',
			client_secret: 'mock-quire-secret',
		});
		expect(sent(mock, 2).headers.get('authorization')).toBe(
			'Bearer mock-quire-new',
		);
	} finally {
		db.cleanup();
	}
});

it('parses the documented compact task and storage responses', () => {
	expect(
		getQuireOutputSchema('tasks.create').parse({ oid, id: 101 }),
	).toMatchObject({ oid, id: 101 });
	expect(
		getQuireOutputSchema('storage.get').parse({ project: 'my_project' }),
	).toEqual({ project: 'my_project' });
});

it('exports the documented CSV format on both project identifier routes', async () => {
	const csv =
		'"ID",Name,Status,Started,Completed,Priority,Start,Due,Assignee,Tag,Created,Created by,Description\n#6,Task A,In Progress,"Mar 8, 2022",,Medium,,"Mar 8, 2022",,,"Mar 7, 2022",John,\n';
	const mock = queue(
		new Response(csv, { headers: { 'content-type': 'text/csv' } }),
		new Response(csv, { headers: { 'content-type': 'text/csv' } }),
	);
	await expect(
		createQuireOperation('projects.exportCsv')(ctx, { oid }),
	).resolves.toMatchObject({
		filename: 'quire-project.csv',
		contentType: 'text/csv',
	});
	await expect(
		createQuireOperation('projects.exportCsvById')(ctx, { id: 'MyProjects' }),
	).resolves.toMatchObject({
		filename: 'quire-project.csv',
		contentType: 'text/csv',
	});
	expect(sent(mock).url.href).toBe(
		`https://quire.io/api/project/export-csv/${oid}`,
	);
	expect(sent(mock, 1).url.href).toBe(
		'https://quire.io/api/project/export-csv/id/MyProjects',
	);
});

it('honors the documented Retry-After seconds without retrying an hourly wait', async () => {
	const mock = queue(
		new Response(
			JSON.stringify({ code: 429, message: 'Too many invocations' }),
			{
				status: 429,
				headers: { 'content-type': 'application/json', 'Retry-After': '1800' },
			},
		),
	);
	await expect(
		createQuireOperation('organizations.list')(ctx, {}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 1_800_000,
	});
	expect(mock).toHaveBeenCalledTimes(1);
});
