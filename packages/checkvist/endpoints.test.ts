import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { CheckvistContext, CheckvistOperationId } from './index';
import { checkvist, createCheckvistOperation } from './index';
import routes from './reference-routes.json';

const username = 'planner@example.com';
const key = 'mock-checkvist-remote-key';
const auth = (name: string, secret: string) =>
	'Basic ' + Buffer.from(`${name}:${secret}`).toString('base64');
const context = { key: auth(username, key) } as CheckvistContext;
const task = {
	id: 3,
	checklist_id: 182531,
	content: 'Root task',
	status: 0,
	parent_id: 0,
	position: 3,
};
function json(body: unknown, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}
function queue(...replies: Response[]) {
	const mock = jest.spyOn(globalThis, 'fetch');
	for (const reply of replies) mock.mockResolvedValueOnce(reply);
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

it.each(
	routes as [CheckvistOperationId, string, string, Record<string, unknown>][],
)(
	'%s uses the published route and Basic authentication',
	async (id, method, path, args) => {
		const mock = queue(new Response(null, { status: 204 }));
		await createCheckvistOperation(id)(context, args as never);
		const { url, init, headers } = sent(mock);
		expect(url.origin).toBe('https://checkvist.com');
		expect(url.pathname).toBe(
			path.replace(/\{(\w+)\}/g, (_, name: string) =>
				encodeURIComponent(String(args[name])),
			),
		);
		expect(init?.method).toBe(method);
		expect(headers.get('authorization')).toBe(auth(username, key));
	},
);

it('lists archived checklists with vendor sort and stats filters', async () => {
	const mock = queue(
		json([
			{
				id: 182531,
				name: 'EAP checklist',
				archived: true,
				inbound_email: 'post+mockremote+182531@checkvist.com',
			},
		]),
	);
	await expect(
		createCheckvistOperation('checklists.list')(context, {
			archived: true,
			order: 'updated_at:asc',
			skip_stats: true,
		}),
	).resolves.toEqual([{ id: 182531, name: 'EAP checklist', archived: true }]);
	const request = sent(mock);
	expect(request.url.pathname).toBe('/checklists.json');
	expect(Object.fromEntries(request.url.searchParams)).toEqual({
		archived: 'true',
		order: 'updated_at:asc',
		skip_stats: 'true',
	});
});
it('repeats the bracketed assignee array instead of overwriting the first ID', async () => {
	const mock = queue(json(task));
	await expect(
		createCheckvistOperation('tasks.update')(context, {
			checklist_id: 182531,
			task_id: 3,
			content: 'Root task',
			assignee_ids: [1, 2],
			with_notes: true,
		}),
	).resolves.toMatchObject(task);
	const { url, init, headers } = sent(mock);
	expect(url.href).toBe(
		'https://checkvist.com/checklists/182531/tasks/3.json?with_notes=true',
	);
	expect(init?.method).toBe('PUT');
	expect(headers.get('content-type')).toBe('application/x-www-form-urlencoded');
	const body = new URLSearchParams(String(init?.body));
	expect(body.get('task[content]')).toBe('Root task');
	expect(body.getAll('task[assignee_ids][]')).toEqual(['1', '2']);
});
it('imports two attachment file parts with Checkvist’s numbered multipart keys', async () => {
	const file = {
		base64: 'c29tZSBub3RlMQo=',
		filename: 'notes.txt',
		contentType: 'text/plain',
	};
	const mock = queue(json([task]));
	await createCheckvistOperation('tasks.importWithFiles')(context, {
		checklist_id: 182531,
		import_content: 'Root task',
		files: [file, file],
	});
	const { url, init } = sent(mock);
	expect(url.href).toBe('https://checkvist.com/checklists/182531/import.json');
	expect(init?.method).toBe('POST');
	const form = init?.body as FormData;
	expect(form.get('import_content')).toBe('Root task');
	expect(form.get('add_files[1]')).toMatchObject({
		name: 'notes.txt',
		type: 'text/plain',
	});
	expect(form.get('add_files[2]')).toMatchObject({
		name: 'notes.txt',
		type: 'text/plain',
	});
});
it('redacts the name of a File sent as an attachment when Checkvist echoes it', async () => {
	const filename = 'private-attachment.txt';
	queue(json({ message: `Cannot import ${filename}` }, 422));
	await expect(
		createCheckvistOperation('tasks.importWithFiles')(context, {
			checklist_id: 182531,
			import_content: 'Root task',
			files: [new File(['task'], filename)],
		}),
	).rejects.toMatchObject({
		status: 422,
		message: 'Checkvist 422: Cannot import [REDACTED]',
	});
});
it('caps attachment bytes across an entire multipart import', async () => {
	const mock = queue();
	const file = new Blob([new Uint8Array(13 * 1024 * 1024)]);
	await expect(
		createCheckvistOperation('tasks.importWithFiles')(context, {
			checklist_id: 182531,
			import_content: 'Root task',
			files: [file, file],
		}),
	).rejects.toThrow('attachment 2');
	expect(mock).not.toHaveBeenCalled();
});
it('omits the URL from file preparation errors', async () => {
	const mock = queue();
	await expect(
		createCheckvistOperation('tasks.importWithFiles')(context, {
			checklist_id: 182531,
			import_content: 'Root task',
			files: ['http://127.0.0.1/private-outline.txt'],
		}),
	).rejects.toThrow(
		/^Could not prepare Checkvist import attachment 1\. Supply a readable, nonempty file within the 25 MiB total limit\.$/,
	);
	expect(mock).not.toHaveBeenCalled();
});
it('preserves status and Retry-After when an HTTP failure has an unreadable body', async () => {
	const response = new Response(null, {
		status: 429,
		headers: { 'Retry-After': '120' },
	});
	jest.spyOn(response, 'text').mockRejectedValue(new Error('connection lost'));
	const mock = queue(response);
	await expect(
		createCheckvistOperation('checklists.list')(context, {}),
	).rejects.toMatchObject({ status: 429, retryAfter: 120_000 });
	expect(mock).toHaveBeenCalledTimes(1);
});
it('ignores unexpected objects in validation error locations', async () => {
	queue(
		json(
			{
				detail: [
					{ msg: 'Required', loc: ['body', { toString: null }, 'name'] },
				],
			},
			422,
		),
	);
	await expect(
		createCheckvistOperation('checklists.create')(context, {
			name: 'EAP checklist',
		}),
	).rejects.toMatchObject({
		status: 422,
		message: 'Checkvist 422: name: Required',
	});
});
it('returns an empty text export with the provider content type', async () => {
	queue(new Response('', { headers: { 'content-type': 'text/plain' } }));
	await expect(
		createCheckvistOperation('checklists.exportText')(context, {
			checklist_id: 182531,
		}),
	).resolves.toEqual({ text: '', contentType: 'text/plain' });
});
it('exports OPML with its outline IDs', async () => {
	const body =
		'<?xml version="1.0"?><opml version="2.0"><head><title>EAP checklist</title></head><body><outline text="Root task" id="3"/></body></opml>';
	const mock = queue(
		new Response(body, { headers: { 'content-type': 'text/x-opml' } }),
	);
	await expect(
		createCheckvistOperation('checklists.exportOpml')(context, {
			checklist_id: 182531,
			export_id: true,
		}),
	).resolves.toEqual({ text: body, contentType: 'text/x-opml' });
	expect(sent(mock).url.href).toBe(
		'https://checkvist.com/checklists/182531.opml?export_id=true',
	);
});
it('deletes a task and returns the provider representation', async () => {
	const mock = queue(json({ ...task, deleted: true }));
	await expect(
		createCheckvistOperation('tasks.delete')(context, {
			checklist_id: 182531,
			task_id: 3,
		}),
	).resolves.toMatchObject({ id: 3, deleted: true });
	expect(sent(mock).url.href).toBe(
		'https://checkvist.com/checklists/182531/tasks/3.json',
	);
	expect(sent(mock).init?.method).toBe('DELETE');
});

it.each(['', ' '])(
	'keeps the provider reason when a task tag is %j',
	async (tags) => {
		queue(json({ error: 'Checkvist rejected the supplied tags.' }, 422));
		await expect(
			createCheckvistOperation('tasks.update')(context, {
				checklist_id: 182531,
				task_id: 3,
				tags,
			}),
		).rejects.toMatchObject({
			status: 422,
			message: 'Checkvist 422: Checkvist rejected the supplied tags.',
		});
	},
);

it('uses each saved Basic credential first and falls back to its default option independently', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'checkvist', 'default');
		const corsair = createCorsair({
			plugins: [checkvist({ username, key })],
			database: db.db,
			kek: Buffer.alloc(32, 31).toString('base64'),
		});
		const mock = queue(json([]), json([]), json([]));
		await corsair.checkvist.api.checklists.list({});
		expect(sent(mock).headers.get('authorization')).toBe(auth(username, key));
		await corsair.checkvist.keys.issue_new_dek();
		await corsair.checkvist.keys.set_api_key('mock-stored-remote-key');
		await corsair.checkvist.api.checklists.list({});
		expect(sent(mock, 1).headers.get('authorization')).toBe(
			auth(username, 'mock-stored-remote-key'),
		);
		await corsair.checkvist.keys.set_username('different@example.com');
		await corsair.checkvist.api.checklists.list({});
		expect(sent(mock, 2).headers.get('authorization')).toBe(
			auth('different@example.com', 'mock-stored-remote-key'),
		);
	} finally {
		db.cleanup();
	}
});
