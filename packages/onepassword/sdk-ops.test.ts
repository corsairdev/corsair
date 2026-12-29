// Unit tests for the operations added on top of the 0.1.2 set, in service
// account mode, against a mocked 1Password SDK. Connect mode is in
// connect-ops.test.ts.
import { logEventFromContext } from 'corsair/core';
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
import {
	ItemsCreateAllInputSchema,
	PasswordsGenerateInputSchema,
} from './endpoints/types';
import { onepassword } from './index';
import {
	resetServiceAccountClients,
	VAULT_PERMISSION_BITS,
} from './sdk-client';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

const sdkClient = {
	secrets: {
		resolve: jest.fn(),
		resolveAll: jest.fn(),
	},
	vaults: {
		list: jest.fn(),
		getOverview: jest.fn(),
		get: jest.fn(),
		create: jest.fn(),
		update: jest.fn(),
		delete: jest.fn(),
		grantGroupPermissions: jest.fn(),
		updateGroupPermissions: jest.fn(),
		revokeGroupPermissions: jest.fn(),
	},
	items: {
		list: jest.fn(),
		get: jest.fn(),
		getAll: jest.fn(),
		create: jest.fn(),
		createAll: jest.fn(),
		put: jest.fn(),
		delete: jest.fn(),
		deleteAll: jest.fn(),
		archive: jest.fn(),
		shares: {
			getAccountPolicy: jest.fn(),
			validateRecipients: jest.fn(),
			create: jest.fn(),
		},
		files: {
			attach: jest.fn(),
			read: jest.fn(),
			delete: jest.fn(),
			replaceDocument: jest.fn(),
		},
	},
	groups: { get: jest.fn() },
	environments: { getVariables: jest.fn() },
};
const createClient = jest.fn();
const validateSecretReference = jest.fn();
const generatePassword = jest.fn();

jest.mock('@1password/sdk', () => ({
	createClient: (...args: unknown[]) => createClient(...args),
	Secrets: {
		validateSecretReference: (...args: unknown[]) =>
			validateSecretReference(...args),
		generatePassword: (...args: unknown[]) => generatePassword(...args),
	},
}));

type AnyEndpoint = (ctx: unknown, input?: unknown) => Promise<unknown>;
const call = (fn: unknown, input: unknown) =>
	(fn as AnyEndpoint)(
		{ key: 'ops_test-token', options: { authType: 'api_key' }, db: {} },
		input,
	);
const mockLog = jest.mocked(logEventFromContext);

/** A file input holding this text, as base64. */
const base64File = (text: string, filename?: string) => ({
	base64: Buffer.from(text, 'utf8').toString('base64'),
	...(filename ? { filename } : {}),
});
// The event payloads only (the third argument), not the context.
const loggedPayloads = () =>
	JSON.stringify(mockLog.mock.calls.map((args) => args[2]));

const sdkItem = (over: Record<string, unknown> = {}) => ({
	id: 'item-1',
	title: 'Deploy key',
	category: 'ApiCredentials',
	vaultId: 'vault-1',
	fields: [
		{
			id: 'credential',
			title: 'credential',
			fieldType: 'Concealed',
			value: 's3cret',
		},
	],
	sections: [],
	notes: '',
	tags: [],
	websites: [],
	version: 1,
	files: [],
	createdAt: new Date(0),
	updatedAt: new Date(0),
	...over,
});

const policy = {
	maxExpiry: 'ThirtyDays',
	defaultExpiry: 'SevenDays',
	maxViews: 10,
	allowedTypes: ['Authenticated', 'Public'],
	allowedRecipientTypes: ['Email', 'Domain'],
	files: { allowed: true, maxSize: 1024 },
};

beforeEach(() => {
	jest.clearAllMocks();
	resetServiceAccountClients();
	createClient.mockResolvedValue(sdkClient);
});

describe('secrets', () => {
	it('secrets.resolve returns the value and logs neither value nor reference', async () => {
		sdkClient.secrets.resolve.mockResolvedValue('hunter2-value');
		const out = await call(Secrets.resolve, {
			reference: 'op://Dev/Stripe/credential',
		});
		expect(out).toEqual({ value: 'hunter2-value' });
		expect(sdkClient.secrets.resolve).toHaveBeenCalledWith(
			'op://Dev/Stripe/credential',
		);
		// A reference names a vault, item and field: the event keeps a count.
		expect(loggedPayloads()).not.toContain('Stripe');
		expect(loggedPayloads()).not.toContain('hunter2-value');
		expect(mockLog.mock.calls[0]?.[2]).toEqual({ count: 1 });
	});

	it('secrets.resolveAll answers each reference in order, errors included', async () => {
		sdkClient.secrets.resolveAll.mockResolvedValue({
			individualResponses: {
				'op://Dev/A/password': {
					content: { secret: 'a-value', itemId: 'i-a', vaultId: 'v-1' },
				},
				'op://Dev/B/password': { error: { type: 'itemNotFound' } },
				'bad-ref': { error: { type: 'parsing', message: 'no op:// prefix' } },
			},
		});
		const out = await call(Secrets.resolveAll, {
			references: ['bad-ref', 'op://Dev/A/password', 'op://Dev/B/password'],
		});
		expect(out).toEqual([
			{
				reference: 'bad-ref',
				error: { type: 'parsing', message: 'no op:// prefix' },
			},
			{
				reference: 'op://Dev/A/password',
				value: 'a-value',
				itemId: 'i-a',
				vaultId: 'v-1',
			},
			{ reference: 'op://Dev/B/password', error: { type: 'itemNotFound' } },
		]);
		expect(loggedPayloads()).not.toContain('a-value');
		expect(loggedPayloads()).not.toContain('op://');
		expect(mockLog.mock.calls[0]?.[2]).toEqual({ count: 3, resolved: 1 });
	});

	it('secrets.validateReference reports a bad reference without throwing', async () => {
		validateSecretReference.mockImplementationOnce(() => undefined);
		await expect(
			call(Secrets.validateReference, { reference: 'op://a/b/c' }),
		).resolves.toEqual({ valid: true });

		// The SDK's local helpers throw a JSON string, not an Error.
		validateSecretReference.mockImplementationOnce(() => {
			throw JSON.stringify({
				name: 'ParsingSecretReference',
				message: 'secret reference is not prefixed with "op://"',
			});
		});
		await expect(
			call(Secrets.validateReference, { reference: 'nope' }),
		).resolves.toEqual({
			valid: false,
			error: 'secret reference is not prefixed with "op://"',
		});
		expect(createClient).not.toHaveBeenCalled();
		expect(loggedPayloads()).not.toContain('nope');
	});
});

describe('passwords.generate', () => {
	it('defaults to a 20-character random password with digits and symbols', async () => {
		generatePassword.mockReturnValue({ password: 'x'.repeat(20) });
		const out = await call(
			Passwords.generate,
			PasswordsGenerateInputSchema.parse({}),
		);
		expect(out).toEqual({ password: 'x'.repeat(20) });
		expect(generatePassword).toHaveBeenCalledWith({
			type: 'Random',
			parameters: { includeDigits: true, includeSymbols: true, length: 20 },
		});
		expect(loggedPayloads()).not.toContain('x'.repeat(20));
		expect(createClient).not.toHaveBeenCalled();
	});

	it('builds PIN and memorable recipes', async () => {
		generatePassword.mockReturnValue({ password: 'p' });
		await call(Passwords.generate, { type: 'pin', length: 8 });
		await call(Passwords.generate, {
			type: 'memorable',
			wordCount: 5,
			separator: 'periods',
			capitalize: false,
			wordList: 'syllables',
		});
		expect(generatePassword.mock.calls).toEqual([
			[{ type: 'Pin', parameters: { length: 8 } }],
			[
				{
					type: 'Memorable',
					parameters: {
						separatorType: 'periods',
						capitalize: false,
						wordListType: 'syllables',
						wordCount: 5,
					},
				},
			],
		]);
	});

	it("turns the SDK's JSON error string into an Error", async () => {
		generatePassword.mockImplementation(() => {
			throw JSON.stringify({
				name: 'InvalidConfiguration',
				message: 'PIN length must be between 4 and 12',
			});
		});
		await expect(
			call(Passwords.generate, { type: 'pin', length: 2 }),
		).rejects.toThrow('PIN length must be between 4 and 12');
	});
});

describe('items: archive, state filter and batches', () => {
	it('items.archive archives the item', async () => {
		sdkClient.items.archive.mockResolvedValue(undefined);
		await expect(
			call(Items.archive, { vaultId: 'vault-1', id: 'item-1' }),
		).resolves.toEqual({ success: true });
		expect(sdkClient.items.archive).toHaveBeenCalledWith('vault-1', 'item-1');
	});

	it('items.list passes a state filter only when asked, and marks archived items', async () => {
		sdkClient.items.list.mockResolvedValue([
			{
				id: 'old',
				title: 'Old key',
				category: 'Password',
				vaultId: 'vault-1',
				websites: [],
				tags: [],
				createdAt: new Date(0),
				updatedAt: new Date(0),
				state: 'archived',
			},
		]);
		await call(Items.list, { vaultId: 'vault-1' });
		expect(sdkClient.items.list).toHaveBeenLastCalledWith('vault-1');

		const archived = await call(Items.list, {
			vaultId: 'vault-1',
			state: 'archived',
		});
		expect(sdkClient.items.list).toHaveBeenLastCalledWith('vault-1', {
			type: 'ByState',
			content: { active: false, archived: true },
		});
		expect(archived).toEqual([
			expect.objectContaining({ id: 'old', state: 'ARCHIVED' }),
		]);

		await call(Items.list, { vaultId: 'vault-1', state: 'all' });
		expect(sdkClient.items.list).toHaveBeenLastCalledWith('vault-1', {
			type: 'ByState',
			content: { active: true, archived: true },
		});
	});

	it('items.getAll returns each item or its error, in order', async () => {
		sdkClient.items.getAll.mockResolvedValue({
			individualResponses: [
				{ content: sdkItem() },
				{ error: { type: 'itemNotFound' } },
			],
		});
		const out = await call(Items.getAll, {
			vaultId: 'vault-1',
			ids: ['item-1', 'gone'],
		});
		expect(sdkClient.items.getAll).toHaveBeenCalledWith('vault-1', [
			'item-1',
			'gone',
		]);
		expect(out).toEqual([
			{
				id: 'item-1',
				item: expect.objectContaining({
					id: 'item-1',
					category: 'API_CREDENTIAL',
					fields: [expect.objectContaining({ value: 's3cret' })],
				}),
			},
			{ id: 'gone', error: { type: 'itemNotFound' } },
		]);
	});

	it('items.createAll sends SDK params and reports each result', async () => {
		sdkClient.items.createAll.mockResolvedValue({
			individualResponses: [
				{ content: sdkItem({ id: 'new-1', title: 'One' }) },
				{ error: { type: 'itemValidationError', message: 'bad field' } },
			],
		});
		const input = ItemsCreateAllInputSchema.parse({
			vaultId: 'vault-1',
			items: [
				{
					title: 'One',
					category: 'API_CREDENTIAL',
					fields: [{ label: 'credential', type: 'CONCEALED', value: 'v1' }],
				},
				{ title: 'Two', category: 'SECURE_NOTE' },
			],
		});
		const out = await call(Items.createAll, input);
		const [vaultId, params] = sdkClient.items.createAll.mock.calls[0] as [
			string,
			Array<Record<string, unknown>>,
		];
		expect(vaultId).toBe('vault-1');
		expect(params).toEqual([
			expect.objectContaining({
				vaultId: 'vault-1',
				title: 'One',
				category: 'ApiCredentials',
				fields: [
					expect.objectContaining({
						id: 'credential',
						fieldType: 'Concealed',
						value: 'v1',
					}),
				],
			}),
			expect.objectContaining({ title: 'Two', category: 'SecureNote' }),
		]);
		expect(out).toEqual([
			{ item: expect.objectContaining({ id: 'new-1', title: 'One' }) },
			{ error: { type: 'itemValidationError', message: 'bad field' } },
		]);
		expect(loggedPayloads()).not.toContain('v1"');
	});

	it('items.createAll checks every item before creating any', async () => {
		await expect(
			call(Items.createAll, {
				vaultId: 'vault-1',
				items: [
					{ title: 'Ok', category: 'LOGIN' },
					{
						title: 'Note with url',
						category: 'SECURE_NOTE',
						urls: [{ href: 'https://example.com' }],
					},
				],
			}),
		).rejects.toThrow(/LOGIN and PASSWORD/);
		expect(sdkClient.items.createAll).not.toHaveBeenCalled();
	});

	it('items.deleteAll reports each id', async () => {
		sdkClient.items.deleteAll.mockResolvedValue({
			individualResponses: {
				'item-1': {},
				'item-2': { error: { type: 'itemStatusPermissionError' } },
			},
		});
		const out = await call(Items.deleteAll, {
			vaultId: 'vault-1',
			ids: ['item-1', 'item-2'],
		});
		expect(out).toEqual([
			{ id: 'item-1', success: true },
			{
				id: 'item-2',
				success: false,
				error: { type: 'itemStatusPermissionError' },
			},
		]);
	});
});

describe('items.deleteAll with archived items', () => {
	it('falls back to one delete per item when the batch refuses an archived item', async () => {
		sdkClient.items.deleteAll.mockRejectedValue(
			new Error('item is not in an active state'),
		);
		sdkClient.items.delete
			.mockResolvedValueOnce(undefined)
			.mockResolvedValueOnce(undefined)
			.mockRejectedValueOnce(new Error('item not found'));
		const out = await call(Items.deleteAll, {
			vaultId: 'vault-1',
			ids: ['active-1', 'archived-1', 'gone-1'],
		});
		expect(sdkClient.items.delete.mock.calls).toEqual([
			['vault-1', 'active-1'],
			['vault-1', 'archived-1'],
			['vault-1', 'gone-1'],
		]);
		expect(out).toEqual([
			{ id: 'active-1', success: true },
			{ id: 'archived-1', success: true },
			{
				id: 'gone-1',
				success: false,
				error: { type: 'internal', message: 'item not found' },
			},
		]);
	});

	it('items.getAll reads item by item when the batch refuses a deleted item', async () => {
		sdkClient.items.getAll.mockRejectedValueOnce(
			new Error('item is not in an active state'),
		);
		sdkClient.items.get
			.mockResolvedValueOnce(sdkItem())
			.mockRejectedValueOnce(new Error('item is not in an active state'));
		const out = await call(Items.getAll, {
			vaultId: 'vault-1',
			ids: ['item-1', 'deleted-1'],
		});
		expect(sdkClient.items.get.mock.calls).toEqual([
			['vault-1', 'item-1'],
			['vault-1', 'deleted-1'],
		]);
		expect(out).toEqual([
			{ id: 'item-1', item: expect.objectContaining({ id: 'item-1' }) },
			{
				id: 'deleted-1',
				error: {
					type: 'itemNotActive',
					message: 'item is not in an active state',
				},
			},
		]);
	});

	it('a rate limit during the fallback stops it', async () => {
		class RateLimitExceededError extends Error {}
		sdkClient.items.deleteAll.mockRejectedValue(
			new Error('item is not in an active state'),
		);
		sdkClient.items.delete.mockRejectedValueOnce(
			new RateLimitExceededError('too many requests'),
		);
		await expect(
			call(Items.deleteAll, { vaultId: 'vault-1', ids: ['a', 'b'] }),
		).rejects.toThrow('too many requests');
		expect(sdkClient.items.delete).toHaveBeenCalledTimes(1);
	});

	it('a rate limit after a delete in the fallback keeps that delete', async () => {
		class RateLimitExceededError extends Error {}
		sdkClient.items.deleteAll.mockRejectedValue(
			new Error('item is not in an active state'),
		);
		sdkClient.items.delete
			.mockResolvedValueOnce(undefined)
			.mockRejectedValueOnce(new RateLimitExceededError('too many requests'));
		const out = await call(Items.deleteAll, {
			vaultId: 'vault-1',
			ids: ['a', 'b', 'c'],
		});
		expect(out).toEqual([
			{ id: 'a', success: true },
			{
				id: 'b',
				success: false,
				error: { type: 'stopped', message: 'too many requests' },
			},
			{
				id: 'c',
				success: false,
				error: expect.objectContaining({ type: 'notAttempted' }),
			},
		]);
		expect(sdkClient.items.delete).toHaveBeenCalledTimes(2);
	});

	it('other batch errors are not retried item by item', async () => {
		sdkClient.items.deleteAll.mockRejectedValue(new Error('bad request'));
		await expect(
			call(Items.deleteAll, { vaultId: 'vault-1', ids: ['a'] }),
		).rejects.toThrow('bad request');
		expect(sdkClient.items.delete).not.toHaveBeenCalled();
	});
});

describe('shares', () => {
	it('shares.getAccountPolicy returns the policy', async () => {
		sdkClient.items.shares.getAccountPolicy.mockResolvedValue(policy);
		await expect(
			call(Shares.getAccountPolicy, { vaultId: 'vault-1', itemId: 'item-1' }),
		).resolves.toEqual(policy);
		expect(sdkClient.items.shares.getAccountPolicy).toHaveBeenCalledWith(
			'vault-1',
			'item-1',
		);
	});

	it('shares.validateRecipients checks against the account policy', async () => {
		sdkClient.items.shares.getAccountPolicy.mockResolvedValue(policy);
		const valid = [
			{ type: 'Email', parameters: { email: 'a@example.com' } },
			{ type: 'Domain', parameters: { domain: 'example.com' } },
		];
		sdkClient.items.shares.validateRecipients.mockResolvedValue(valid);
		await expect(
			call(Shares.validateRecipients, {
				vaultId: 'vault-1',
				itemId: 'item-1',
				recipients: ['a@example.com', 'example.com'],
			}),
		).resolves.toEqual(valid);
		expect(sdkClient.items.shares.validateRecipients).toHaveBeenCalledWith(
			policy,
			['a@example.com', 'example.com'],
		);
		expect(loggedPayloads()).not.toContain('a@example.com');
	});

	it('shares.create validates recipients, uses the policy default expiry and keeps the link out of logs', async () => {
		const item = sdkItem();
		const recipients = [
			{ type: 'Email', parameters: { email: 'a@example.com' } },
		];
		sdkClient.items.get.mockResolvedValue(item);
		sdkClient.items.shares.getAccountPolicy.mockResolvedValue(policy);
		sdkClient.items.shares.validateRecipients.mockResolvedValue(recipients);
		sdkClient.items.shares.create.mockResolvedValue(
			'https://share.1password.com/s#secret-link',
		);
		const out = await call(Shares.create, {
			vaultId: 'vault-1',
			itemId: 'item-1',
			recipients: ['a@example.com'],
		});
		expect(sdkClient.items.shares.create).toHaveBeenCalledWith(item, policy, {
			recipients,
			expireAfter: 'SevenDays',
			oneTimeOnly: false,
		});
		expect(out).toEqual({
			url: 'https://share.1password.com/s#secret-link',
			expireAfter: 'SevenDays',
			oneTimeOnly: false,
			recipients,
		});
		expect(loggedPayloads()).not.toContain('secret-link');
		expect(loggedPayloads()).not.toContain('a@example.com');
	});

	it('shares.create without recipients makes a link with the given expiry', async () => {
		sdkClient.items.get.mockResolvedValue(sdkItem());
		sdkClient.items.shares.getAccountPolicy.mockResolvedValue(policy);
		sdkClient.items.shares.create.mockResolvedValue('https://share/x');
		await call(Shares.create, {
			vaultId: 'vault-1',
			itemId: 'item-1',
			expireAfter: 'OneHour',
			oneTimeOnly: true,
		});
		expect(sdkClient.items.shares.validateRecipients).not.toHaveBeenCalled();
		expect(sdkClient.items.shares.create.mock.calls[0]?.[2]).toEqual({
			expireAfter: 'OneHour',
			oneTimeOnly: true,
		});
	});
});

describe('files', () => {
	const withFiles = sdkItem({
		sections: [{ id: 'attachments', title: 'Attachments' }],
		files: [
			{
				attributes: { id: 'file-1', name: 'config.json', size: 7 },
				sectionId: 'attachments',
				fieldId: 'config_json',
			},
		],
	});
	const documentItem = sdkItem({
		id: 'doc-1',
		category: 'Document',
		fields: [],
		document: { id: 'docfile-1', name: 'key.pem', size: 5 },
	});

	it('files.list lists attached files and a document', async () => {
		sdkClient.items.get.mockResolvedValueOnce(withFiles);
		await expect(
			call(Files.list, { vaultId: 'vault-1', itemId: 'item-1' }),
		).resolves.toEqual([
			{
				id: 'file-1',
				name: 'config.json',
				size: 7,
				section: { id: 'attachments' },
				fieldId: 'config_json',
				document: false,
			},
		]);
		sdkClient.items.get.mockResolvedValueOnce(documentItem);
		await expect(
			call(Files.list, { vaultId: 'vault-1', itemId: 'doc-1' }),
		).resolves.toEqual([
			{ id: 'docfile-1', name: 'key.pem', size: 5, document: true },
		]);
	});

	it('files.read returns a text file as text and other bytes as base64', async () => {
		sdkClient.items.get.mockResolvedValue(withFiles);
		sdkClient.items.files.read.mockResolvedValueOnce(
			new Uint8Array(Buffer.from('{"a":1}', 'utf8')),
		);
		const text = await call(Files.read, {
			vaultId: 'vault-1',
			itemId: 'item-1',
			fileId: 'file-1',
		});
		expect(sdkClient.items.files.read).toHaveBeenCalledWith(
			'vault-1',
			'item-1',
			{ id: 'file-1', name: 'config.json', size: 7 },
		);
		expect(text).toEqual(
			expect.objectContaining({
				id: 'file-1',
				name: 'config.json',
				text: '{"a":1}',
				byteLength: 7,
				filename: 'config.json',
			}),
		);
		expect(text).not.toHaveProperty('contentBase64');
		expect(loggedPayloads()).not.toContain('{\\"a\\":1}');

		// Not valid UTF-8, so base64 even though the name says JSON.
		sdkClient.items.files.read.mockResolvedValueOnce(
			new Uint8Array([0xff, 0xfe, 0x00, 0x01]),
		);
		const binary = (await call(Files.read, {
			vaultId: 'vault-1',
			itemId: 'item-1',
			fileId: 'file-1',
		})) as { contentBase64?: string; text?: string };
		expect(binary.text).toBeUndefined();
		expect(binary.contentBase64).toBe(
			Buffer.from([0xff, 0xfe, 0x00, 0x01]).toString('base64'),
		);
	});

	it('files.read refuses a file the item does not have', async () => {
		sdkClient.items.get.mockResolvedValue(withFiles);
		await expect(
			call(Files.read, {
				vaultId: 'vault-1',
				itemId: 'item-1',
				fileId: 'nope',
			}),
		).rejects.toThrow(/has no file nope/);
		expect(sdkClient.items.files.read).not.toHaveBeenCalled();
	});

	it('files.attach saves a missing section with put first, then attaches to the item put returns', async () => {
		const item = sdkItem({
			fields: [{ id: 'notes_txt', title: 'x', fieldType: 'Text', value: '' }],
		});
		sdkClient.items.get.mockResolvedValue(item);
		sdkClient.items.put.mockImplementation(async (passed) => ({
			...passed,
			version: 2,
		}));
		sdkClient.items.files.attach.mockImplementation(async (passed, params) => ({
			...passed,
			files: [
				{
					attributes: { id: 'file-9', name: params.name, size: 5 },
					sectionId: params.sectionId,
					fieldId: params.fieldId,
				},
			],
		}));
		const out = (await call(Files.attach, {
			vaultId: 'vault-1',
			itemId: 'item-1',
			name: 'notes.txt',
			file: { base64: 'aGVsbG8=' },
		})) as { file: unknown; item: { id: string } };
		const [passed, params] = sdkClient.items.files.attach.mock.calls[0] as [
			{ sections: unknown[] },
			{ content: Uint8Array; sectionId: string; fieldId: string },
		];
		// 1Password refuses attach() on an item that differs from the stored
		// one, so the section went through put() and attach() got put's result.
		expect(sdkClient.items.put).toHaveBeenCalledWith(
			expect.objectContaining({
				id: 'item-1',
				sections: [{ id: 'attachments', title: 'Attachments' }],
			}),
		);
		expect(passed).toEqual(expect.objectContaining({ version: 2 }));
		expect(passed.sections).toEqual([
			{ id: 'attachments', title: 'Attachments' },
		]);
		expect(params.sectionId).toBe('attachments');
		expect(params.fieldId).toBe('notes_txt_2');
		expect(Buffer.from(params.content).toString('utf8')).toBe('hello');
		expect(out.file).toEqual({
			id: 'file-9',
			name: 'notes.txt',
			size: 5,
			section: { id: 'attachments' },
			fieldId: 'notes_txt_2',
			document: false,
		});
		expect(out.item.id).toBe('item-1');
	});

	it('files.attach passes the stored item unchanged when the section exists', async () => {
		const item = sdkItem({ sections: [{ id: 'docs', title: 'Docs' }] });
		sdkClient.items.get.mockResolvedValue(item);
		sdkClient.items.files.attach.mockImplementation(async (passed) => passed);
		await call(Files.attach, {
			vaultId: 'vault-1',
			itemId: 'item-1',
			file: base64File('hi', 'a.txt'),
			sectionId: 'docs',
			fieldId: 'a',
		});
		expect(sdkClient.items.put).not.toHaveBeenCalled();
		expect(sdkClient.items.files.attach.mock.calls[0]?.[0]).toBe(item);
	});

	it("files.attach names the file after the input's own name by default", async () => {
		const item = sdkItem({ sections: [{ id: 'docs', title: 'Docs' }] });
		sdkClient.items.get.mockResolvedValue(item);
		sdkClient.items.files.attach.mockImplementation(async (passed) => passed);
		await call(Files.attach, {
			vaultId: 'vault-1',
			itemId: 'item-1',
			file: base64File('hi', 'report.csv'),
			sectionId: 'docs',
		});
		const params = sdkClient.items.files.attach.mock.calls[0]?.[1] as {
			name: string;
			fieldId: string;
		};
		expect(params.name).toBe('report.csv');
		expect(params.fieldId).toBe('report_csv');
	});

	it('files.attach removes the section it added when the attach fails', async () => {
		sdkClient.items.get.mockResolvedValue(sdkItem());
		sdkClient.items.put.mockImplementation(async (passed) => ({
			...passed,
			version: 2,
		}));
		sdkClient.items.files.attach.mockRejectedValue(new Error('too large'));
		await expect(
			call(Files.attach, {
				vaultId: 'vault-1',
				itemId: 'item-1',
				file: base64File('hi', 'a.txt'),
			}),
		).rejects.toThrow(/too large/);
		expect(sdkClient.items.put).toHaveBeenCalledTimes(2);
		expect(sdkClient.items.put.mock.calls[1]?.[0]).toEqual(
			expect.objectContaining({ sections: [] }),
		);
	});

	it("files.delete removes a file by id, and refuses a document's own file", async () => {
		sdkClient.items.get.mockResolvedValueOnce(withFiles);
		sdkClient.items.files.delete.mockResolvedValue(sdkItem());
		await expect(
			call(Files.delete, {
				vaultId: 'vault-1',
				itemId: 'item-1',
				fileId: 'file-1',
			}),
		).resolves.toEqual({ success: true });
		expect(sdkClient.items.files.delete).toHaveBeenCalledWith(
			withFiles,
			'attachments',
			'config_json',
		);

		sdkClient.items.get.mockResolvedValueOnce(documentItem);
		await expect(
			call(Files.delete, {
				vaultId: 'vault-1',
				itemId: 'doc-1',
				fileId: 'docfile-1',
			}),
		).rejects.toThrow(/replaceDocument/);
		expect(sdkClient.items.files.delete).toHaveBeenCalledTimes(1);
	});

	it('files.createDocument creates a DOCUMENT item', async () => {
		sdkClient.items.create.mockResolvedValue(documentItem);
		const out = (await call(Files.createDocument, {
			vaultId: 'vault-1',
			title: 'Deploy key file',
			name: 'key.pem',
			file: base64File('hello'),
		})) as { item: { category: string }; file: unknown };
		const params = sdkClient.items.create.mock.calls[0]?.[0] as {
			category: string;
			document: { name: string; content: Uint8Array };
		};
		expect(params.category).toBe('Document');
		expect(params.document.name).toBe('key.pem');
		expect(Buffer.from(params.document.content).toString('utf8')).toBe('hello');
		expect(out.item.category).toBe('DOCUMENT');
		// Titles and file names are the caller's text: kept out of the event.
		expect(loggedPayloads()).not.toMatch(/Deploy key file|key\.pem/);
		expect(mockLog.mock.calls[0]?.[2]).toEqual({
			vaultId: 'vault-1',
			itemId: 'doc-1',
			size: 5,
		});
		expect(out.file).toEqual({
			id: 'docfile-1',
			name: 'key.pem',
			size: 5,
			document: true,
		});
	});

	it('files.replaceDocument replaces a document and refuses other items', async () => {
		sdkClient.items.get.mockResolvedValueOnce(documentItem);
		sdkClient.items.files.replaceDocument.mockResolvedValue(documentItem);
		await call(Files.replaceDocument, {
			vaultId: 'vault-1',
			itemId: 'doc-1',
			name: 'key2.pem',
			file: base64File('bye'),
		});
		const [item, params] = sdkClient.items.files.replaceDocument.mock
			.calls[0] as [unknown, { name: string; content: Uint8Array }];
		expect(item).toBe(documentItem);
		expect(params.name).toBe('key2.pem');
		expect(Buffer.from(params.content).toString('utf8')).toBe('bye');

		sdkClient.items.get.mockResolvedValueOnce(sdkItem());
		await expect(
			call(Files.replaceDocument, {
				vaultId: 'vault-1',
				itemId: 'item-1',
				name: 'x',
				file: base64File('y'),
			}),
		).rejects.toThrow(/DOCUMENT items only/);
	});
});

describe('vault management', () => {
	const sdkVault = {
		id: 'vault-9',
		title: 'Scratch',
		description: 'tmp',
		vaultType: 'userCreated',
		activeItemCount: 0,
		contentVersion: 1,
		attributeVersion: 1,
	};

	it('vaults.create and vaults.update map name to title', async () => {
		sdkClient.vaults.create.mockResolvedValue(sdkVault);
		await expect(
			call(Vaults.create, {
				name: 'Scratch',
				description: 'tmp',
				allowAdminsAccess: false,
			}),
		).resolves.toEqual({
			id: 'vault-9',
			name: 'Scratch',
			description: 'tmp',
			attributeVersion: 1,
			contentVersion: 1,
			type: 'USER_CREATED',
		});
		expect(sdkClient.vaults.create).toHaveBeenCalledWith({
			title: 'Scratch',
			description: 'tmp',
			allowAdminsAccess: false,
		});

		sdkClient.vaults.update.mockResolvedValue({
			...sdkVault,
			title: 'Renamed',
		});
		const updated = await call(Vaults.update, {
			id: 'vault-9',
			name: 'Renamed',
		});
		expect(sdkClient.vaults.update).toHaveBeenCalledWith('vault-9', {
			title: 'Renamed',
		});
		expect(updated).toEqual(expect.objectContaining({ name: 'Renamed' }));
		expect(mockLog.mock.calls[1]?.[2]).toEqual({
			id: 'vault-9',
			changed: ['name'],
		});
		expect(loggedPayloads()).not.toMatch(/Scratch|Renamed|tmp/);
	});

	it('vaults.update needs something to change', async () => {
		await expect(call(Vaults.update, { id: 'vault-9' })).rejects.toThrow(
			/name or description/,
		);
		expect(sdkClient.vaults.update).not.toHaveBeenCalled();
	});

	it('vaults.delete deletes the vault', async () => {
		sdkClient.vaults.delete.mockResolvedValue(undefined);
		await expect(call(Vaults.delete, { id: 'vault-9' })).resolves.toEqual({
			success: true,
		});
		expect(sdkClient.vaults.delete).toHaveBeenCalledWith('vault-9');
	});

	it('vaults.getAccess lists accessors with permission names', async () => {
		sdkClient.vaults.get.mockResolvedValue({
			...sdkVault,
			access: [
				{
					vaultUuid: 'vault-9',
					accessorType: 'group',
					accessorUuid: 'group-1',
					permissions: 32 | 16,
				},
			],
		});
		const out = await call(Vaults.getAccess, { id: 'vault-9' });
		expect(sdkClient.vaults.get).toHaveBeenCalledWith('vault-9', {
			accessors: true,
		});
		expect(out).toEqual(
			expect.objectContaining({
				id: 'vault-9',
				activeItemCount: 0,
				access: [
					{
						accessorType: 'group',
						accessorId: 'group-1',
						permissions: 48,
						permissionNames: ['REVEAL_ITEM_PASSWORD', 'READ_ITEMS'],
					},
				],
			}),
		);
	});

	it('grant, update and revoke group access send permission bits', async () => {
		await call(Vaults.grantGroupAccess, {
			vaultId: 'vault-9',
			groups: [
				{
					groupId: 'group-1',
					permissions: ['READ_ITEMS', 'REVEAL_ITEM_PASSWORD'],
				},
			],
		});
		expect(sdkClient.vaults.grantGroupPermissions).toHaveBeenCalledWith(
			'vault-9',
			[{ groupId: 'group-1', permissions: 48 }],
		);

		await call(Vaults.updateGroupAccess, {
			access: [
				{
					vaultId: 'vault-9',
					groupId: 'group-1',
					permissions: ['READ_ITEMS', 'REVEAL_ITEM_PASSWORD', 'UPDATE_ITEMS'],
				},
			],
		});
		expect(sdkClient.vaults.updateGroupPermissions).toHaveBeenCalledWith([
			{ vaultId: 'vault-9', groupId: 'group-1', permissions: 112 },
		]);

		await expect(
			call(Vaults.revokeGroupAccess, {
				vaultId: 'vault-9',
				groupId: 'group-1',
			}),
		).resolves.toEqual({ success: true });
		expect(sdkClient.vaults.revokeGroupPermissions).toHaveBeenCalledWith(
			'vault-9',
			'group-1',
		);
	});
});

describe('group access errors', () => {
	it("refuses RECOVER_VAULT, the recovery group's own access", async () => {
		await expect(
			call(Vaults.updateGroupAccess, {
				access: [
					{
						vaultId: 'vault-9',
						groupId: 'recovery',
						permissions: ['RECOVER_VAULT'],
					},
				],
			}),
		).rejects.toThrow(/RECOVER_VAULT can't be granted or changed/);
		expect(sdkClient.vaults.updateGroupPermissions).not.toHaveBeenCalled();
	});

	it('explains a bare "bad request" from 1Password', async () => {
		sdkClient.vaults.grantGroupPermissions.mockRejectedValue(
			new Error('error granting group vault permissions: bad request'),
		);
		await expect(
			call(Vaults.grantGroupAccess, {
				vaultId: 'vault-9',
				groups: [{ groupId: 'g', permissions: ['UPDATE_ITEMS'] }],
			}),
		).rejects.toThrow(/needs its dependencies/);
	});

	it("explains the owners group's 434 on revoke", async () => {
		sdkClient.vaults.revokeGroupPermissions.mockRejectedValueOnce(
			new Error(
				'error revoking group vault permissions: unexpected status code in response: 434 <unknown status code>',
			),
		);
		await expect(
			call(Vaults.revokeGroupAccess, { vaultId: 'vault-9', groupId: 'owners' }),
		).rejects.toThrow(/owners and recovery groups' access can't be removed/);
	});

	it('getAccess output round-trips into updateGroupAccess for a non-recovery group', async () => {
		sdkClient.vaults.get.mockResolvedValue({
			id: 'vault-9',
			title: 'Scratch',
			description: '',
			vaultType: 'userCreated',
			activeItemCount: 0,
			contentVersion: 1,
			attributeVersion: 1,
			access: [
				{
					vaultUuid: 'vault-9',
					accessorType: 'group',
					accessorUuid: 'recovery',
					permissions: 1,
				},
				{
					vaultUuid: 'vault-9',
					accessorType: 'group',
					accessorUuid: 'admins',
					permissions: 2,
				},
			],
		});
		const access = (
			(await call(Vaults.getAccess, { id: 'vault-9' })) as {
				access: Array<{ accessorId: string; permissionNames: string[] }>;
			}
		).access;
		const admins = access.find(
			(a) => !a.permissionNames.includes('RECOVER_VAULT'),
		);
		await call(Vaults.updateGroupAccess, {
			access: [
				{
					vaultId: 'vault-9',
					groupId: admins?.accessorId,
					permissions: admins?.permissionNames,
				},
			],
		});
		expect(sdkClient.vaults.updateGroupPermissions).toHaveBeenCalledWith([
			{ vaultId: 'vault-9', groupId: 'admins', permissions: 2 },
		]);
	});
});

describe('groups and environments', () => {
	it('groups.get maps the group and its vault access', async () => {
		sdkClient.groups.get.mockResolvedValue({
			id: 'group-1',
			title: 'Administrators',
			description: '',
			groupType: 'administrators',
			state: 'active',
			vaultAccess: [
				{
					vaultUuid: 'vault-9',
					accessorType: 'group',
					accessorUuid: 'group-1',
					permissions: 2,
				},
			],
		});
		const out = await call(Groups.get, {
			id: 'group-1',
			includeVaultAccess: true,
		});
		expect(sdkClient.groups.get).toHaveBeenCalledWith('group-1', {
			vaultPermissions: true,
		});
		expect(out).toEqual({
			id: 'group-1',
			name: 'Administrators',
			description: undefined,
			type: 'administrators',
			state: 'active',
			vaultAccess: [
				{
					vaultId: 'vault-9',
					permissions: 2,
					permissionNames: ['MANAGE_VAULT'],
				},
			],
		});
	});

	it('environments.getVariables returns variables and logs no values', async () => {
		sdkClient.environments.getVariables.mockResolvedValue({
			variables: [{ name: 'DB_URL', value: 'postgres://secret', masked: true }],
		});
		await expect(
			call(Environments.getVariables, { environmentId: 'env-1' }),
		).resolves.toEqual({
			variables: [{ name: 'DB_URL', value: 'postgres://secret', masked: true }],
		});
		expect(loggedPayloads()).not.toContain('postgres://secret');
	});
});

describe('plugin metadata', () => {
	it('marks deletes, sharing and access changes destructive', () => {
		const meta = onepassword().endpointMeta as Record<
			string,
			{ riskLevel: string }
		>;
		const destructive = Object.entries(meta)
			.filter(([, m]) => m.riskLevel === 'destructive')
			.map(([op]) => op)
			.sort();
		expect(destructive).toEqual([
			'files.delete',
			'items.delete',
			'items.deleteAll',
			'shares.create',
			'vaults.delete',
			'vaults.grantGroupAccess',
			'vaults.revokeGroupAccess',
			'vaults.updateGroupAccess',
		]);
		expect(meta['secrets.resolve']?.riskLevel).toBe('read');
		expect(meta['items.archive']?.riskLevel).toBe('write');
		expect(Object.keys(meta)).toHaveLength(33);
	});
});

describe('against the real SDK module', () => {
	const real =
		jest.requireActual<typeof import('@1password/sdk')>('@1password/sdk');

	it("the permission bits match the SDK's constants", () => {
		for (const [name, bit] of Object.entries(VAULT_PERMISSION_BITS)) {
			expect(real[name as keyof typeof real]).toBe(bit);
		}
	});

	it('the recipes passwords.generate builds are accepted by the SDK', () => {
		const { toPasswordRecipe } = jest.requireActual<
			typeof import('./endpoints/passwords')
		>('./endpoints/passwords');
		const random = real.Secrets.generatePassword(toPasswordRecipe({}));
		expect(random.password).toHaveLength(20);
		const pin = real.Secrets.generatePassword(
			toPasswordRecipe({ type: 'pin' }),
		);
		expect(pin.password).toMatch(/^\d{6}$/);
		const memorable = real.Secrets.generatePassword(
			toPasswordRecipe({ type: 'memorable', wordCount: 3 }),
		);
		expect(memorable.password.split('-')).toHaveLength(3);
	});
});
