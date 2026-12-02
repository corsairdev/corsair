// The added operations under a 1Password Connect server (connectUrl set).
// Connect's REST API covers file listing and reading, and batches run as one
// request per item. Everything else needs a service account and must fail
// before any request is made.
import { logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeOnePasswordRequest } from './client';
import {
	Environments,
	Files,
	Groups,
	Items,
	Passwords,
	Secrets,
	Shares,
	Vaults,
} from './endpoints';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('./client', () => ({
	...jest.requireActual('./client'),
	makeOnePasswordRequest: jest.fn(),
}));

const createClient = jest.fn();
jest.mock('@1password/sdk', () => ({
	...jest.requireActual('@1password/sdk'),
	createClient: (...args: unknown[]) => createClient(...args),
}));

const mockRequest = jest.mocked(makeOnePasswordRequest);

type AnyEndpoint = (ctx: unknown, input?: unknown) => Promise<unknown>;
const CONNECT_URL = 'http://connect.test:8080';
const call = (fn: unknown, input: unknown) =>
	(fn as AnyEndpoint)(
		{
			key: 'connect-token',
			options: { authType: 'api_key', connectUrl: CONNECT_URL },
			db: {},
		},
		input,
	);

function apiError(status: number) {
	return new ApiError(
		{ method: 'GET', url: '/x' },
		{ url: '/x', ok: false, status, statusText: 'err', body: {} },
		`status ${status}`,
	);
}

beforeEach(() => {
	jest.clearAllMocks();
});

describe('service-account-only operations under Connect', () => {
	const cases: Array<[string, unknown, Record<string, unknown>]> = [
		['secrets.resolve', Secrets.resolve, { reference: 'op://a/b/c' }],
		['secrets.resolveAll', Secrets.resolveAll, { references: ['op://a/b/c'] }],
		['items.archive', Items.archive, { vaultId: 'v', id: 'i' }],
		[
			'shares.getAccountPolicy',
			Shares.getAccountPolicy,
			{ vaultId: 'v', itemId: 'i' },
		],
		[
			'shares.validateRecipients',
			Shares.validateRecipients,
			{ vaultId: 'v', itemId: 'i', recipients: ['a@example.com'] },
		],
		['shares.create', Shares.create, { vaultId: 'v', itemId: 'i' }],
		[
			'files.attach',
			Files.attach,
			{ vaultId: 'v', itemId: 'i', name: 'a.txt', file: { base64: 'eA==' } },
		],
		['files.delete', Files.delete, { vaultId: 'v', itemId: 'i', fileId: 'f' }],
		[
			'files.createDocument',
			Files.createDocument,
			{
				vaultId: 'v',
				title: 't',
				name: 'a.txt',
				file: { base64: 'eA==' },
			},
		],
		[
			'files.replaceDocument',
			Files.replaceDocument,
			{ vaultId: 'v', itemId: 'i', name: 'a.txt', file: { base64: 'eA==' } },
		],
		['vaults.create', Vaults.create, { name: 'n' }],
		['vaults.update', Vaults.update, { id: 'v', name: 'n' }],
		['vaults.delete', Vaults.delete, { id: 'v' }],
		['vaults.getAccess', Vaults.getAccess, { id: 'v' }],
		[
			'vaults.grantGroupAccess',
			Vaults.grantGroupAccess,
			{ vaultId: 'v', groups: [{ groupId: 'g', permissions: ['READ_ITEMS'] }] },
		],
		[
			'vaults.updateGroupAccess',
			Vaults.updateGroupAccess,
			{ access: [{ vaultId: 'v', groupId: 'g', permissions: ['READ_ITEMS'] }] },
		],
		[
			'vaults.revokeGroupAccess',
			Vaults.revokeGroupAccess,
			{ vaultId: 'v', groupId: 'g' },
		],
		['groups.get', Groups.get, { id: 'g' }],
		[
			'environments.getVariables',
			Environments.getVariables,
			{ environmentId: 'e' },
		],
	];

	it.each(cases)(
		'%s fails with a clear error and sends nothing',
		async (op, fn, input) => {
			await expect(call(fn, input)).rejects.toThrow(
				`${op} needs a 1Password service account token`,
			);
			expect(mockRequest).not.toHaveBeenCalled();
			expect(createClient).not.toHaveBeenCalled();
		},
	);

	it('items.list refuses archived items under Connect', async () => {
		await expect(
			call(Items.list, { vaultId: 'v', state: 'archived' }),
		).rejects.toThrow(/active items only/);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});

describe('operations that work under Connect', () => {
	it('files.list reads the item files endpoint', async () => {
		mockRequest.mockResolvedValue([
			{
				id: 'f1',
				name: 'a.txt',
				size: 3,
				content_path: '/v1/vaults/v/items/i/files/f1/content',
				section: { id: 's1' },
			},
		]);
		await expect(
			call(Files.list, { vaultId: 'v', itemId: 'i' }),
		).resolves.toEqual([
			{ id: 'f1', name: 'a.txt', size: 3, section: { id: 's1' } },
		]);
		expect(mockRequest).toHaveBeenCalledWith(
			CONNECT_URL,
			'v1/vaults/v/items/i/files',
			'connect-token',
			{ method: 'GET' },
		);
	});

	it('files.read asks for inline content and returns a text file as text', async () => {
		mockRequest.mockResolvedValue({
			id: 'f1',
			name: 'a.txt',
			size: 5,
			content: Buffer.from('hello').toString('base64'),
		});
		const out = await call(Files.read, {
			vaultId: 'v',
			itemId: 'i',
			fileId: 'f1',
		});
		expect(mockRequest).toHaveBeenCalledWith(
			CONNECT_URL,
			'v1/vaults/v/items/i/files/f1',
			'connect-token',
			{ method: 'GET', query: { inline_files: true } },
		);
		expect(out).toEqual({
			id: 'f1',
			name: 'a.txt',
			size: 5,
			filename: 'a.txt',
			contentType: 'application/octet-stream',
			byteLength: 5,
			text: 'hello',
		});
	});

	const requestTargets = () =>
		mockRequest.mock.calls.map(([, path, , options]) => [
			(options as { method?: string } | undefined)?.method,
			path,
		]);

	it('items.getAll gets each item and records a missing one', async () => {
		mockRequest
			.mockResolvedValueOnce({
				id: 'i1',
				title: 'One',
				vault: { id: 'v' },
				category: 'LOGIN',
			})
			.mockRejectedValueOnce(apiError(404));
		const out = await call(Items.getAll, { vaultId: 'v', ids: ['i1', 'i2'] });
		expect(out).toEqual([
			{
				id: 'i1',
				item: { id: 'i1', title: 'One', vault: { id: 'v' }, category: 'LOGIN' },
			},
			{ id: 'i2', error: { type: 'itemNotFound' } },
		]);
		expect(requestTargets()).toEqual([
			['GET', 'v1/vaults/v/items/i1'],
			['GET', 'v1/vaults/v/items/i2'],
		]);
	});

	it('an error before anything succeeded is thrown unchanged', async () => {
		const forbidden = apiError(403);
		mockRequest.mockRejectedValueOnce(forbidden);
		await expect(
			call(Items.getAll, { vaultId: 'v', ids: ['i1', 'i2'] }),
		).rejects.toBe(forbidden);
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it('a rate limit after a success stops the batch and keeps the results so far', async () => {
		mockRequest
			.mockResolvedValueOnce({
				id: 'n1',
				title: 'One',
				vault: { id: 'v' },
				category: 'PASSWORD',
			})
			.mockRejectedValueOnce(apiError(429));
		const out = await call(Items.createAll, {
			vaultId: 'v',
			items: [
				{ title: 'One', category: 'PASSWORD' },
				{ title: 'Two', category: 'PASSWORD' },
				{ title: 'Three', category: 'PASSWORD' },
			],
		});
		expect(out).toEqual([
			{ item: expect.objectContaining({ id: 'n1' }) },
			{ error: { type: 'stopped', message: 'status 429', status: 429 } },
			{
				error: {
					type: 'notAttempted',
					message: 'Not sent: the batch stopped at an earlier error.',
				},
			},
		]);
		// Three was never sent.
		expect(mockRequest).toHaveBeenCalledTimes(2);
	});

	it('a 503 after a delete keeps that delete in the results', async () => {
		mockRequest
			.mockResolvedValueOnce(undefined)
			.mockRejectedValueOnce(apiError(503));
		const out = await call(Items.deleteAll, {
			vaultId: 'v',
			ids: ['i1', 'i2', 'i3'],
		});
		expect(out).toEqual([
			{ id: 'i1', success: true },
			{
				id: 'i2',
				success: false,
				error: { type: 'stopped', message: 'status 503', status: 503 },
			},
			{
				id: 'i3',
				success: false,
				error: expect.objectContaining({ type: 'notAttempted' }),
			},
		]);
		expect(requestTargets()).toEqual([
			['DELETE', 'v1/vaults/v/items/i1'],
			['DELETE', 'v1/vaults/v/items/i2'],
		]);
	});

	it('items.createAll posts each item in order', async () => {
		mockRequest
			.mockResolvedValueOnce({
				id: 'n1',
				title: 'One',
				vault: { id: 'v' },
				category: 'PASSWORD',
			})
			.mockResolvedValueOnce({
				id: 'n2',
				title: 'Two',
				vault: { id: 'v' },
				category: 'PASSWORD',
			});
		const out = await call(Items.createAll, {
			vaultId: 'v',
			items: [
				{ title: 'One', category: 'PASSWORD' },
				{ title: 'Two', category: 'PASSWORD' },
			],
		});
		expect(out).toEqual([
			{ item: expect.objectContaining({ id: 'n1' }) },
			{ item: expect.objectContaining({ id: 'n2' }) },
		]);
		const bodies = mockRequest.mock.calls.map(([, path, , options]) => [
			path,
			(options as { body?: unknown }).body,
		]);
		expect(bodies).toEqual([
			[
				'v1/vaults/v/items',
				expect.objectContaining({
					title: 'One',
					category: 'PASSWORD',
					vault: { id: 'v' },
				}),
			],
			[
				'v1/vaults/v/items',
				expect.objectContaining({
					title: 'Two',
					category: 'PASSWORD',
					vault: { id: 'v' },
				}),
			],
		]);
		// The event keeps the vault and a count, not the titles.
		expect(
			JSON.stringify(jest.mocked(logEventFromContext).mock.calls),
		).not.toMatch(/One|Two/);
	});

	it('items.deleteAll deletes each item in order', async () => {
		mockRequest
			.mockResolvedValueOnce(undefined)
			.mockRejectedValueOnce(apiError(404));
		const out = await call(Items.deleteAll, {
			vaultId: 'v',
			ids: ['i1', 'i2'],
		});
		expect(out).toEqual([
			{ id: 'i1', success: true },
			{ id: 'i2', success: false, error: { type: 'itemNotFound' } },
		]);
		expect(requestTargets()).toEqual([
			['DELETE', 'v1/vaults/v/items/i1'],
			['DELETE', 'v1/vaults/v/items/i2'],
		]);
	});

	it('files.read downloads a file Connect does not inline', async () => {
		mockRequest
			.mockResolvedValueOnce({ id: 'f1', name: 'big.bin', size: 3 })
			.mockResolvedValueOnce({
				bytes: new Uint8Array([1, 2, 3]),
				contentType: 'application/octet-stream',
			});
		const out = await call(Files.read, {
			vaultId: 'v',
			itemId: 'i',
			fileId: 'f1',
		});
		expect(mockRequest).toHaveBeenNthCalledWith(
			2,
			CONNECT_URL,
			'v1/vaults/v/items/i/files/f1/content',
			'connect-token',
			{ method: 'GET', responseType: 'binary' },
		);
		expect(out).toEqual({
			id: 'f1',
			name: 'big.bin',
			size: 3,
			filename: 'big.bin',
			contentType: 'application/octet-stream',
			byteLength: 3,
			contentBase64: Buffer.from([1, 2, 3]).toString('base64'),
		});
	});

	it('files.read falls back to /content when Connect answers 413', async () => {
		mockRequest
			.mockRejectedValueOnce(apiError(413))
			.mockResolvedValueOnce({ id: 'f1', name: 'big.txt', size: 2 })
			.mockResolvedValueOnce({
				bytes: new Uint8Array(Buffer.from('hi')),
				contentType: 'text/plain',
			});
		const out = await call(Files.read, {
			vaultId: 'v',
			itemId: 'i',
			fileId: 'f1',
		});
		expect(requestTargets()).toEqual([
			['GET', 'v1/vaults/v/items/i/files/f1'],
			['GET', 'v1/vaults/v/items/i/files/f1'],
			['GET', 'v1/vaults/v/items/i/files/f1/content'],
		]);
		expect(out).toEqual(
			expect.objectContaining({ text: 'hi', contentType: 'text/plain' }),
		);
	});

	it('passwords.generate and secrets.validateReference run locally with the real SDK', async () => {
		const out = (await call(Passwords.generate, {
			type: 'random',
			length: 32,
			includeSymbols: false,
		})) as { password: string };
		expect(out.password).toMatch(/^[A-Za-z0-9]{32}$/);
		await expect(
			call(Secrets.validateReference, { reference: 'op://Dev/Stripe/key' }),
		).resolves.toEqual({ valid: true });
		const bad = (await call(Secrets.validateReference, {
			reference: 'Dev/Stripe/key',
		})) as { valid: boolean; error: string };
		expect(bad.valid).toBe(false);
		expect(bad.error).toMatch(/op:\/\//);
		expect(mockRequest).not.toHaveBeenCalled();
		expect(createClient).not.toHaveBeenCalled();
	});
});
