import {
	chmodSync,
	existsSync,
	lstatSync,
	mkdtempSync,
	readdirSync,
	readFileSync,
	rmSync,
	statSync,
	symlinkSync,
	writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { logEventFromContext } from 'corsair/core';
import { agent37EndpointsNested } from './endpoints';
import { MAX_FILE_BYTES } from './endpoints/files';
import { operationKey, operations } from './endpoints/operations';
import type { Agent37Context } from './index';
import type { Sent } from './tests/fake-agent37';
import {
	fakeAgent37,
	INSTANCE,
	ok,
	refused,
	runLocally,
	TEMPLATE,
} from './tests/fake-agent37';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(async () => null),
}));

const API = 'https://api.agent37.com/v1';
const ID = INSTANCE.id;
const ONE = `${API}/instances/${ID}`;
const EXEC = `POST https://sandbox.agent37.app/v1/instances/${ID}/exec`;
const ctx = { key: 'sk_live_test_0123456789' } as unknown as Agent37Context;
const { sandboxes, files, templates, ports } = agent37EndpointsNested;

// The waits are real code; only their pauses are skipped.
beforeEach(() => {
	jest.spyOn(globalThis, 'setTimeout').mockImplementation(((
		run: () => void,
	) => {
		setImmediate(run);
		return 0;
	}) as unknown as typeof setTimeout);
});
afterEach(() => {
	jest.restoreAllMocks();
	jest.mocked(logEventFromContext).mockClear();
});

it('has every operation in the endpoint tree, and no other', () => {
	const tree = Object.entries(agent37EndpointsNested).flatMap(([group, all]) =>
		Object.keys(all).map((name) => `${group}.${name}`),
	);
	expect(tree.sort()).toEqual(operations.map(operationKey).sort());
});

it('marks what costs, loses memory or deletes as destructive', () => {
	const risk = Object.fromEntries(
		operations.map((o) => [operationKey(o), o.riskLevel]),
	);
	expect(risk).toEqual({
		'sandboxes.list': 'read',
		'sandboxes.get': 'read',
		'sandboxes.create': 'destructive',
		'sandboxes.start': 'destructive',
		'sandboxes.stop': 'destructive',
		'sandboxes.sleep': 'write',
		'sandboxes.restart': 'destructive',
		'sandboxes.fork': 'destructive',
		'sandboxes.delete': 'destructive',
		'sandboxes.exec': 'destructive',
		'files.write': 'write',
		'files.read': 'read',
		'templates.create': 'destructive',
		'ports.publish': 'write',
	});
});

describe('sandboxes', () => {
	it('lists them and says when there are more', async () => {
		fakeAgent37({
			[`GET ${API}/instances`]: ok({
				data: [INSTANCE, { ...INSTANCE, id: 'second' }],
			}),
		});
		const all = await sandboxes.list(ctx, {});
		expect(all.sandboxes.map((s) => s.id)).toEqual([ID, 'second']);
		expect(all.truncated).toBe(false);
		const one = await sandboxes.list(ctx, { limit: 1 });
		expect(one.sandboxes).toHaveLength(1);
		expect(one.truncated).toBe(true);
	});

	it('gets one, and a missing one is a 404', async () => {
		fakeAgent37({
			[`GET ${ONE}`]: [ok(INSTANCE), refused(404, 'not_found')],
		});
		expect(await sandboxes.get(ctx, { id: ID })).toMatchObject({
			id: ID,
			resources: { cpu: 2, memory: 4, disk: 4 },
		});
		await expect(sandboxes.get(ctx, { id: ID })).rejects.toMatchObject({
			status: 404,
			body: { code: 'not_found' },
		});
	});

	it('creates one and waits until it runs', async () => {
		const provisioning = { ...INSTANCE, status: 'provisioning' };
		const calls = fakeAgent37({
			[`POST ${API}/instances`]: ok(provisioning, 201),
			[`GET ${ONE}`]: [
				ok(provisioning),
				refused(503, 'unavailable'),
				ok(INSTANCE),
			],
		});
		const made = await sandboxes.create(ctx, {
			resources: { cpu: 2, memory: 4, disk: 2 },
			metadata: { purpose: 'test' },
			env: { TOKEN: 'hunter2' },
		});
		expect(made.status).toBe('running');
		expect(calls[0]?.body).toEqual({
			resources: { cpu: 2, memory: 4, disk: 2 },
			metadata: { purpose: 'test' },
			env: { TOKEN: 'hunter2' },
		});
		expect(calls.map((c) => c.method)).toEqual(['POST', 'GET', 'GET', 'GET']);
		expect(
			JSON.stringify(jest.mocked(logEventFromContext).mock.calls[0]?.slice(1)),
		).toBe(
			'["agent37.sandboxes.create",{"operation":"sandboxes.create"},"completed"]',
		);
	});

	it('returns at once with wait_seconds 0', async () => {
		const calls = fakeAgent37({
			[`POST ${API}/instances`]: ok(
				{ ...INSTANCE, status: 'provisioning' },
				201,
			),
		});
		const made = await sandboxes.create(ctx, { wait_seconds: 0 });
		expect(made.status).toBe('provisioning');
		expect(calls).toHaveLength(1);
	});

	it.each([
		[
			'it fails',
			ok({ ...INSTANCE, status: 'failed', status_reason: { code: 'boom' } }),
			{ status: 502, body: { code: 'not_ready', id: ID } },
		],
		[
			'its status cannot be read',
			refused(401, 'invalid_api_key'),
			{ status: 401, body: { code: 'invalid_api_key', id: ID } },
		],
		[
			'the answer has another shape',
			ok({ hello: 1 }),
			{ status: 502, body: { code: 'unexpected_answer', id: ID } },
		],
	])('names the new sandbox when %s', async (_, answer, expected) => {
		const calls = fakeAgent37({
			[`POST ${API}/instances`]: ok(
				{ ...INSTANCE, status: 'provisioning' },
				201,
			),
			[`GET ${ONE}`]: answer,
		});
		const error = await sandboxes.create(ctx, {}).catch((e) => e);
		expect(error).toMatchObject(expected);
		expect(error.message).toContain(`sandbox ${ID} exists but`);
		expect(calls.filter((c) => c.method === 'POST')).toHaveLength(1);
	});

	it('names the new sandbox when the wait runs out', async () => {
		const provisioning = { ...INSTANCE, status: 'provisioning' };
		let now = 1_000_000;
		jest.spyOn(Date, 'now').mockImplementation(() => {
			now += 1_000;
			return now;
		});
		fakeAgent37({
			[`POST ${API}/instances`]: ok(provisioning, 201),
			[`GET ${ONE}`]: ok(provisioning),
		});
		const error = await sandboxes
			.create(ctx, { wait_seconds: 10 })
			.catch((e) => e);
		expect(error).toMatchObject({
			status: 504,
			body: { code: 'wait_timeout', id: ID },
		});
	});

	it('waits as long as a rate limit asks', async () => {
		const provisioning = { ...INSTANCE, status: 'provisioning' };
		const limited = {
			status: 429,
			body: { error: { code: 'rate_limited' } },
			headers: { 'Retry-After': '60' },
		};
		const calls = fakeAgent37({
			[`POST ${API}/instances`]: ok(provisioning, 201),
			[`GET ${ONE}`]: [limited, ok(INSTANCE)],
		});
		const made = await sandboxes.create(ctx, { wait_seconds: 90 });
		expect(made.status).toBe('running');
		const pauses = jest.mocked(setTimeout).mock.calls.map(([, ms]) => ms);
		expect(pauses).toContain(60_000);

		calls.length = 0;
		fakeAgent37({
			[`POST ${API}/instances`]: ok(provisioning, 201),
			[`GET ${ONE}`]: limited,
		});
		await expect(
			sandboxes.create(ctx, { wait_seconds: 30 }),
		).rejects.toMatchObject({
			status: 504,
			body: { code: 'wait_timeout', id: ID },
		});
	});

	it('reads the status within the wait, also a short one', async () => {
		const provisioning = { ...INSTANCE, status: 'provisioning' };
		let now = 1_000_000;
		jest.spyOn(Date, 'now').mockImplementation(() => now);
		jest.mocked(setTimeout).mockImplementation(((
			run: () => void,
			ms: number,
		) => {
			now += ms;
			setImmediate(run);
			return 0;
		}) as unknown as typeof setTimeout);
		const reads: number[] = [];
		fakeAgent37({
			[`POST ${API}/instances`]: ok(provisioning, 201),
			[`GET ${ONE}`]: () => {
				reads.push(now - 1_000_000);
				now += 300;
				return ok(provisioning);
			},
		});
		await expect(
			sandboxes.create(ctx, { wait_seconds: 1 }),
		).rejects.toMatchObject({ body: { code: 'wait_timeout', id: ID } });
		expect(reads.length).toBeGreaterThan(0);
		expect(Math.max(...reads)).toBeLessThan(1_000);
	});

	it('names the new sandbox when the first answer lacks its status', async () => {
		fakeAgent37({ [`POST ${API}/instances`]: ok({ id: ID }, 201) });
		await expect(sandboxes.create(ctx, {})).rejects.toMatchObject({
			body: { code: 'unexpected_answer', id: ID },
		});
	});

	it('forks one and waits for the copy, not the source', async () => {
		const copy = { ...INSTANCE, id: 'copy' };
		const calls = fakeAgent37({
			[`POST ${ONE}/fork`]: ok({ ...copy, status: 'provisioning' }, 202),
			[`GET ${API}/instances/copy`]: ok(copy),
		});
		const made = await sandboxes.fork(ctx, { id: ID, name: 'b' });
		expect(made).toMatchObject({ id: 'copy', status: 'running' });
		expect(calls[0]?.body).toEqual({ name: 'b' });
	});

	it('starts one and waits', async () => {
		fakeAgent37({
			[`POST ${ONE}/start`]: ok({ id: ID, status: 'starting' }, 202),
			[`GET ${ONE}`]: ok(INSTANCE),
		});
		expect(await sandboxes.start(ctx, { id: ID })).toEqual({
			id: ID,
			status: 'running',
			status_reason: null,
		});
	});

	it('does not wait on for a sandbox that the memory limit put back to sleep', async () => {
		fakeAgent37({
			[`POST ${ONE}/start`]: ok({ id: ID, status: 'waking' }, 202),
			[`GET ${ONE}`]: ok({
				...INSTANCE,
				status: 'sleeping',
				status_reason: { code: 'instance_limit_reached' },
			}),
		});
		await expect(sandboxes.start(ctx, { id: ID })).rejects.toMatchObject({
			body: { code: 'not_ready', id: ID },
		});
	});

	it.each([
		['stop', 'stopped'],
		['sleep', 'sleeping'],
		['restart', 'running'],
	] as const)('%s sends one POST', async (name, status) => {
		const calls = fakeAgent37({
			[`POST ${ONE}/${name}`]: ok({ id: ID, status }),
		});
		expect(await sandboxes[name](ctx, { id: ID })).toEqual({ id: ID, status });
		expect(calls).toHaveLength(1);
	});

	it('deletes one', async () => {
		fakeAgent37({ [`DELETE ${ONE}`]: ok({ id: ID, deleted: true }) });
		expect(await sandboxes.delete(ctx, { id: ID })).toEqual({
			id: ID,
			deleted: true,
		});
	});

	it('refuses an id that would change the address', async () => {
		const calls = fakeAgent37({});
		await expect(sandboxes.delete(ctx, { id: '../x' })).rejects.toThrow();
		expect(calls).toHaveLength(0);
	});
});

describe('exec', () => {
	it('returns a failed command as a result', async () => {
		const calls = fakeAgent37({
			[EXEC]: ok({ exit_code: 3, stdout: 'a', stderr: 'b', truncated: true }),
		});
		expect(
			await sandboxes.exec(ctx, { id: ID, command: 'x', user: 'root' }),
		).toEqual({
			exit_code: 3,
			stdout: 'a',
			stderr: 'b',
			truncated: true,
			pid: null,
		});
		expect(calls[0]?.body).toEqual({ command: 'x', user: 'root' });
	});

	it('returns the process id in background', async () => {
		const calls = fakeAgent37({ [EXEC]: ok({ pid: 4821 }) });
		const result = await sandboxes.exec(ctx, {
			id: ID,
			command: 'x',
			background: true,
		});
		expect(result).toMatchObject({ pid: 4821, exit_code: null });
		expect(calls[0]?.body).toEqual({ command: 'x', background: true });
	});
});

describe('files, with the commands run in a local sh', () => {
	let dir: string;
	beforeEach(() => {
		dir = mkdtempSync(join(tmpdir(), 'agent37-'));
	});
	afterEach(() => {
		rmSync(dir, { recursive: true, force: true });
	});

	it('writes and reads text, with quotes in the path', async () => {
		fakeAgent37({ [EXEC]: runLocally });
		const path = join(dir, `new dir/it's $(id) "a".txt`);
		const content = "é ' $HOME `x`\nEOF\n";
		const bytes = Buffer.byteLength(content);
		expect(await files.write(ctx, { id: ID, path, content })).toEqual({
			path,
			bytes,
		});
		expect(readFileSync(path, 'utf8')).toBe(content);
		expect(await files.read(ctx, { id: ID, path })).toEqual({
			path,
			content,
			bytes,
		});
	});

	it('writes and reads the largest file, in parts, and leaves no other file', async () => {
		const calls = fakeAgent37({ [EXEC]: runLocally });
		const path = join(dir, 'big.bin');
		const data = Buffer.alloc(MAX_FILE_BYTES, Buffer.from([0, 255, 10, 39, 7]));
		await files.write(ctx, {
			id: ID,
			path,
			content: data.toString('base64'),
			encoding: 'base64',
		});
		expect(calls).toHaveLength(5);
		expect(readFileSync(path).equals(data)).toBe(true);
		expect(readdirSync(dir)).toEqual(['big.bin']);
		const back = await files.read(ctx, { id: ID, path, encoding: 'base64' });
		expect(Buffer.from(back.content, 'base64').equals(data)).toBe(true);
	});

	it('writes an empty file', async () => {
		fakeAgent37({ [EXEC]: runLocally });
		const path = join(dir, 'empty');
		await files.write(ctx, { id: ID, path, content: '' });
		expect(await files.read(ctx, { id: ID, path })).toMatchObject({
			content: '',
			bytes: 0,
		});
	});

	it('keeps the old file when a later part fails', async () => {
		fakeAgent37({
			[EXEC]: [
				runLocally,
				ok({ exit_code: 1, stdout: '', stderr: '', truncated: false }),
			],
		});
		const path = join(dir, 'old');
		writeFileSync(path, 'old');
		await expect(
			files.write(ctx, { id: ID, path, content: 'x'.repeat(100_000) }),
		).rejects.toMatchObject({ body: { code: 'write_failed' } });
		expect(readFileSync(path, 'utf8')).toBe('old');
	});

	// Runs the command with one of its tools replaced by one that fails.
	const without = (tool: string) => (sent: Sent) =>
		runLocally({
			...sent,
			body: {
				...sent.body,
				command: `${tool}() { return 1; }\n${sent.body?.command}`,
			},
		});

	it('keeps the old file when the last step fails, and leaves no other', async () => {
		fakeAgent37({ [EXEC]: without('mv') });
		const path = join(dir, 'old');
		writeFileSync(path, 'old');
		await expect(
			files.write(ctx, { id: ID, path, content: 'new' }),
		).rejects.toMatchObject({ body: { code: 'write_failed' } });
		expect(readFileSync(path, 'utf8')).toBe('old');
		expect(readdirSync(dir)).toEqual(['old']);
	});

	it('removes the parts when a later part gets no result', async () => {
		const calls = fakeAgent37({
			[EXEC]: [runLocally, refused(503, 'unavailable'), runLocally],
		});
		const path = join(dir, 'old');
		writeFileSync(path, 'old');
		await expect(
			files.write(ctx, { id: ID, path, content: 'x'.repeat(100_000) }),
		).rejects.toMatchObject({ status: 503 });
		expect(calls).toHaveLength(3);
		expect(readdirSync(dir)).toEqual(['old']);
	});

	it('replaces a file and keeps its mode and a link to it', async () => {
		fakeAgent37({ [EXEC]: runLocally });
		const path = join(dir, 'run.sh');
		const link = join(dir, 'link');
		writeFileSync(path, 'old');
		chmodSync(path, 0o750);
		symlinkSync(path, link);
		await files.write(ctx, { id: ID, path: link, content: 'new' });
		expect(readFileSync(path, 'utf8')).toBe('new');
		expect(statSync(path).mode & 0o777).toBe(0o750);
		expect(lstatSync(link).isSymbolicLink()).toBe(true);
		expect(readdirSync(dir).sort()).toEqual(['link', 'run.sh']);
	});

	it('writes a file with a long name, and refuses a folder', async () => {
		fakeAgent37({ [EXEC]: runLocally });
		const path = join(dir, 'n'.repeat(250));
		await files.write(ctx, { id: ID, path, content: 'x' });
		expect(readFileSync(path, 'utf8')).toBe('x');
		await expect(
			files.write(ctx, { id: ID, path: dir, content: 'x' }),
		).rejects.toMatchObject({ body: { code: 'write_failed' } });
		await expect(
			files.write(ctx, { id: ID, path: `${dir}/new/`, content: 'x' }),
		).rejects.toMatchObject({ body: { code: 'write_failed' } });
	});

	it('does not take a failed read for an empty file', async () => {
		fakeAgent37({ [EXEC]: without('base64') });
		const path = join(dir, 'gone');
		writeFileSync(path, 'text');
		await expect(files.read(ctx, { id: ID, path })).rejects.toMatchObject({
			body: { code: 'read_failed' },
		});
	});

	it('refuses a file over the limit, before a write and on a read', async () => {
		const calls = fakeAgent37({ [EXEC]: runLocally });
		const path = join(dir, 'large');
		const content = 'x'.repeat(MAX_FILE_BYTES + 1);
		await expect(
			files.write(ctx, { id: ID, path, content }),
		).rejects.toMatchObject({ status: 413, body: { code: 'file_too_large' } });
		expect(calls).toHaveLength(0);
		expect(existsSync(path)).toBe(false);
		writeFileSync(path, content);
		await expect(files.read(ctx, { id: ID, path })).rejects.toMatchObject({
			status: 413,
			body: { code: 'file_too_large' },
		});
	});

	it('tells a missing file, a binary file and bad base64 apart', async () => {
		fakeAgent37({ [EXEC]: runLocally });
		const path = join(dir, 'bin');
		await expect(files.read(ctx, { id: ID, path })).rejects.toMatchObject({
			status: 404,
			body: { code: 'file_not_found' },
		});
		writeFileSync(path, Buffer.from([0xff, 0xfe, 0x00]));
		await expect(files.read(ctx, { id: ID, path })).rejects.toMatchObject({
			body: { code: 'not_utf8' },
		});
		await expect(
			files.write(ctx, { id: ID, path, content: '***', encoding: 'base64' }),
		).rejects.toMatchObject({ body: { code: 'invalid_base64' } });
	});
});

describe('templates and ports', () => {
	it('saves a template and waits until it is ready', async () => {
		const calls = fakeAgent37({
			[`POST ${ONE}/snapshot`]: ok(TEMPLATE, 201),
			[`GET ${API}/templates/my-setup@1`]: [
				ok(TEMPLATE),
				ok({ ...TEMPLATE, status: 'ready' }),
			],
		});
		const saved = await templates.create(ctx, { id: ID, name: 'my-setup' });
		expect(saved.status).toBe('ready');
		expect(calls[0]?.body).toEqual({ name: 'my-setup' });
	});

	it('names the template when it fails', async () => {
		fakeAgent37({
			[`POST ${ONE}/snapshot`]: ok(TEMPLATE, 201),
			[`GET ${API}/templates/my-setup@1`]: ok({
				...TEMPLATE,
				status: 'failed',
			}),
		});
		await expect(
			templates.create(ctx, { id: ID, name: 'my-setup' }),
		).rejects.toMatchObject({
			body: { code: 'not_ready', template: 'my-setup' },
		});
	});

	it('publishes a port, and passes a conflict on', async () => {
		const url = 'https://crm-ab12cd34ef.agent37.app';
		const calls = fakeAgent37({
			[`POST ${ONE}/public-ports`]: [
				ok({ port: 3000, url, prefix: 'crm', label: null, created: 1 }, 201),
				refused(409, 'public_port_exists', 'port 3000 has a URL'),
			],
		});
		const input = { id: ID, port: 3000, prefix: 'crm' };
		expect(await ports.publish(ctx, input)).toEqual({
			port: 3000,
			url,
			prefix: 'crm',
		});
		expect(calls[0]?.body).toEqual({ port: 3000, prefix: 'crm' });
		await expect(ports.publish(ctx, input)).rejects.toMatchObject({
			status: 409,
			body: { code: 'public_port_exists' },
		});
		await expect(
			ports.publish(ctx, { id: ID, port: 22_022 }),
		).rejects.toThrow();
	});
});

it.each([undefined, '', '  '])('stops without a key (%p)', async (key) => {
	const calls = fakeAgent37({});
	await expect(
		sandboxes.list({ key } as unknown as Agent37Context, {}),
	).rejects.toThrow(/auth-missing|api_key/);
	expect(calls).toHaveLength(0);
});
