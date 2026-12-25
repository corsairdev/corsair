import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { manus } from './index';

const { api } = createCorsair({
	plugins: [manus({ key: 'fixture', permissions: { mode: 'open' } })],
}).manus;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

const file = { id: 'file_1', filename: 'note.txt', status: 'pending' };
const upload_url = 'https://bucket.s3.amazonaws.com/file_1?X-Amz-Signature=abc';
const input = {
	file: {
		base64: 'SGVsbG8=',
		filename: 'note.txt',
		contentType: 'text/plain',
	},
};

it('makes the file, sends its bytes without the key, and says how it stands', async () => {
	mock
		.mockResolvedValueOnce(Response.json({ ok: true, file, upload_url }))
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(
			Response.json({ ok: true, file: { ...file, status: 'uploaded' } }),
		);
	expect(await api.files.upload(input)).toEqual({
		file: { ...file, status: 'uploaded' },
	});
	const [made, sent, seen] = mock.mock.calls;
	expect(String(made![0])).toBe('https://api.manus.ai/v2/file.upload');
	expect(JSON.parse(String(made![1]?.body))).toEqual({ filename: 'note.txt' });
	expect(String(sent![0])).toBe(upload_url);
	expect(sent![1]).toMatchObject({ method: 'PUT', redirect: 'error' });
	expect(sent![1]?.headers).toBeUndefined();
	expect(Buffer.from(sent![1]?.body as Uint8Array).toString()).toBe('Hello');
	expect(String(seen![0])).toBe(
		'https://api.manus.ai/v2/file.detail?file_id=file_1',
	);
});

it('still gives the file id when only the last look fails', async () => {
	mock
		.mockResolvedValueOnce(Response.json({ ok: true, file, upload_url }))
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.files.upload({ ...input, filename: 'b.txt' })).toEqual({
		file,
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		filename: 'b.txt',
	});
});

it('keeps the file id when the last look leaves it out', async () => {
	mock
		.mockResolvedValueOnce(Response.json({ ok: true, file, upload_url }))
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(
			Response.json({ ok: true, file: { status: 'uploaded' } }),
		);
	expect(await api.files.upload(input)).toEqual({
		file: { ...file, status: 'uploaded' },
	});
});

it('refuses an address that is not https, and a file that did not arrive', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ ok: true, file, upload_url: 'http://example.org/a' }),
	);
	await expect(api.files.upload(input)).rejects.toThrow('no address');
	expect(mock).toHaveBeenCalledTimes(1);
	mock
		.mockResolvedValueOnce(Response.json({ ok: true, file, upload_url }))
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(api.files.upload(input)).rejects.toThrow(
		'refused the file (403), so file file_1 is empty',
	);
	for (const unclear of [
		() => Promise.reject(new Error('socket closed at private address')),
		() => Promise.resolve(new Response(null, { status: 503 })),
	]) {
		mock
			.mockResolvedValueOnce(Response.json({ ok: true, file, upload_url }))
			.mockImplementationOnce(unclear);
		await expect(api.files.upload(input)).rejects.toThrow(
			'did not confirm file file_1. Look at it with files.get',
		);
	}
});

it('gives an empty list for a project without files', async () => {
	mock.mockResolvedValueOnce(Response.json({ ok: true, has_more: false }));
	expect(await api.projects.listFiles({ project_id: 'proj_1' })).toMatchObject({
		data: [],
		has_more: false,
	});
});

it('refuses any other list that is missing', async () => {
	for (const list of [api.tasks.list, api.agents.list, api.webhooks.list]) {
		mock.mockResolvedValueOnce(Response.json({ ok: true }));
		await expect(list({})).rejects.toThrow('shape');
	}
});

it('takes false as a change', async () => {
	mock.mockResolvedValueOnce(Response.json({ ok: true, task_id: 't' }));
	await api.tasks.update({ task_id: 't', is_archived: false });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		task_id: 't',
		is_archived: false,
	});
	await expect(api.tasks.update({ task_id: 't' })).rejects.toThrow(
		'at least one value',
	);
});

it('explains a refusal in words, with the code of Manus', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ ok: false, error: { code: 'permission_denied', message: 'private' } },
			{ status: 403 },
		),
	);
	const error = await api.agents.list({}).catch((e: Error) => e);
	expect((error as Error).message).toContain('403 permission_denied');
	expect((error as Error).message).toContain('Open App');
	expect((error as Error).message).not.toContain('private');
});

it('names real operations and arguments for following a task', () => {
	const { job } = endpointMeta['tasks.create'] as {
		job?: {
			status: {
				op: keyof typeof routes;
				idArg: string;
				done: string[];
			};
			cancel?: { op: keyof typeof routes; idArg: string };
		};
	};
	expect(routes[job!.status.op]).toMatchObject({ query: [job!.status.idArg] });
	expect(routes).toHaveProperty([job!.cancel!.op]);
	expect(job!.status.done).toEqual(['stopped']);
});
