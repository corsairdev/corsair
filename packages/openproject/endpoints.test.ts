import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { openproject, openprojectEndpointSchemas } from './index';

const wire: {
	id: string;
	args: object;
	method: string;
	path: string;
	query: string[][];
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	body: unknown;
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	response: unknown;
	status: number;
	risk: string;
	accept: string;
	contentType: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const examples: unknown = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
// Fixtures are snapshots from the API reference, independent of runtime routing.
const options = {
	key: 'fixture',
	...{
		baseUrl:
			'https://projects.example.org/openproject/projects/sample/work_packages?query_id=1#main',
	},
};
const plugin = openproject({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const api = app.openproject.api as unknown as Record<
	string,
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The fixture harness exercises heterogeneous operation types and malformed payloads.
function call(id: string, args: unknown) {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
}
const mock = jest.spyOn(globalThis, 'fetch');
afterEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
it.each(wire)('$id $method $path', async (c) => {
	mock.mockResolvedValueOnce(
		new Response(
			c.accept === 'application/pdf'
				? '%PDF-1.7\n%%EOF'
				: c.response === null
					? null
					: c.accept === 'text/csv'
						? 'column\nvalue'
						: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(reply).toBeDefined();
	expect(mock).toHaveBeenCalledTimes(1);
	const [u, init] = mock.mock.calls[0]!;
	const url = new URL(String(u));
	expect(url.origin + url.pathname).toBe(
		'https://projects.example.org/openproject' + c.path,
	);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe(c.id === 'projects.copy' ? 'manual' : 'error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries({
		Authorization: 'Basic ' + Buffer.from('apikey:fixture').toString('base64'),
	}))
		expect(h.get(k)).toBe(v);
	expect(h.get('Accept')).toBe(c.accept);
	if (c.contentType === 'multipart/form-data') {
		expect(init?.body).toBeInstanceOf(FormData);
		expect((init?.body as FormData).has('file')).toBe(true);
		expect(typeof (init?.body as FormData).get('metadata')).toBe('string');
		return;
	}
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof openprojectEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
it('parses vendor examples', () => {
	for (const v of examples as {
		id: keyof typeof openprojectEndpointSchemas;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		input?: unknown;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		output?: unknown;
	}[]) {
		const io = 'input' in v ? 'input' : 'output';
		const parsed = openprojectEndpointSchemas[v.id][io].safeParse(v[io]);
		if (!parsed.success)
			throw new Error(
				v.id + ' ' + io + ' ' + parsed.error.issues[0]?.path.join('.'),
			);
		expect(parsed.success).toBe(true);
	}
});
const build = async (ctx: object) =>
	plugin.keyBuilder!(
		{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
		'endpoint',
	);
it('resolves stored fields independently and isolates accounts', async () => {
	const saved = await build({
		hasExplicitAccount: false,
		keys: { get_api_key: async () => 'stored' },
	});
	expect(JSON.parse(saved)).toMatchObject({ ...options, key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
	])
		await expect(build(scope)).rejects.toThrow();
	await expect(
		build({
			hasExplicitAccount: false,
			keys: { get_api_key: async () => 'bad\nkey' },
		}),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('keeps HTTP status without provider text', async () => {
	const c = wire.find((v) => v.id === 'users.get')!;
	mock.mockResolvedValueOnce(new Response('private message', { status: 403 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});
it('preserves customer keys when editing a work package and refuses insecure servers', async () => {
	const customField1 = {
		token: 'original',
		secret: null,
		authorization: 'unchanged',
		webhook_url: 'https://example.org',
	};
	mock.mockResolvedValueOnce(
		Response.json({ id: 2, subject: 'Original', lockVersion: 5, customField1 }),
	);
	const task = await app.openproject.api.workPackages.get({ id: 2 });
	mock.mockResolvedValueOnce(Response.json({ id: 2, lockVersion: 6 }));
	await call('workPackages.update', {
		id: 2,
		body: {
			subject: 'Updated',
			lockVersion: task.lockVersion,
			customField1: task.customField1,
		},
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		subject: 'Updated',
		lockVersion: 5,
		customField1,
	});
	for (const baseUrl of [
		'http://insecure.example.org',
		'https://user@example.org',
	])
		await expect(
			createCorsair({
				plugins: [openproject({ key: 'fixture', baseUrl })],
			}).openproject.api.users.get({ id: 'me' }),
		).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(2);
});

// https://github.com/opf/openproject/blob/dev/spec/requests/api/v3/projects/copy/copy_resource_spec.rb
it('takes the job ID from a successful copy redirect and never follows its origin', async () => {
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: {
				Location: 'https://elsewhere.example.org/api/v3/job_statuses/abc-3',
			},
		}),
	);
	const receipt = await app.openproject.api.projects.copy({
		id: 12,
		body: { name: 'My copied project', identifier: 'support-copy' },
	});
	expect(receipt).toEqual({ accepted: true, jobId: 'abc-3' });
	expect(mock).toHaveBeenCalledTimes(1);
	mock.mockResolvedValueOnce(Response.json({ status: 'in_queue' }));
	await app.openproject.api.projects.getCopyStatus({ jobId: receipt.jobId! });
	expect(String(mock.mock.calls[1]![0])).toBe(
		'https://projects.example.org/openproject/api/v3/job_statuses/abc-3',
	);
});

it('retains the vendor code without the response message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ errorIdentifier: 'urn:openproject-org:api:v3:errors:UpdateConflict' },
			{ status: 422 },
		),
	);
	await expect(call('users.get', { id: 'me' })).rejects.toThrow(
		'UpdateConflict',
	);
});

it('requires locks, validates each capability segment and normalizes UI paths', async () => {
	expect(
		openprojectEndpointSchemas['workPackages.update'].input.safeParse({
			id: 12,
			body: { subject: 'test' },
		}).success,
	).toBe(false);
	expect(
		openprojectEndpointSchemas[
			'actionsCapabilities.getCapabilities'
		].input.safeParse({ id: 'work_packages/../12' }).success,
	).toBe(false);
	const { server } = await import('./server');
	for (const tail of ['wp/12', 'my/access_tokens'])
		expect(server('projects.example.org/office/' + tail)).toBe(
			'https://projects.example.org/office',
		);
	expect(server('projects.example.org/projects')).toBe(
		'https://projects.example.org/projects',
	);
});

it('keeps installation roots and removes only recognizable browser page suffixes', async () => {
	const { server } = await import('./server');
	const root = 'https://example.org/home';
	for (const address of [
		root,
		root + '/',
		root + '/?x=1#tab',
		root + '/projects/support/work_packages?x=1#tab',
	])
		expect(server(address)).toBe(root);
	expect(server(root + '/projects/support/work_packages/')).toBe(
		root + '/projects/support/work_packages',
	);
});

it.each([
	['', 'application/pdf'],
	['<html>login</html>', 'text/html'],
	['<html>login</html>', 'application/pdf'],
])('rejects invalid work package PDFs', async (content, type) => {
	mock.mockResolvedValueOnce(
		new Response(content, { headers: { 'Content-Type': type } }),
	);
	await expect(call('workPackages.getPdf', { id: 12 })).rejects.toThrow();
});
