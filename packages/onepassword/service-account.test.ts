import { logEventFromContext } from 'corsair/core';
import { Items, Vaults } from './endpoints';
import {
	ItemsCreateInputSchema,
	ItemsUpdateInputSchema,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { resetServiceAccountClients } from './sdk-client';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

const sdkClient = {
	vaults: {
		list: jest.fn(),
		getOverview: jest.fn(),
	},
	items: {
		list: jest.fn(),
		get: jest.fn(),
		create: jest.fn(),
		put: jest.fn(),
		delete: jest.fn(),
	},
};
const createClient = jest.fn();

jest.mock('@1password/sdk', () => ({
	createClient: (...args: unknown[]) => createClient(...args),
}));

// Endpoint closures are heterogeneous; unknown avoids a mega shared Ctx/Input union.
type AnyEndpoint = (ctx: unknown, input?: unknown) => Promise<unknown>;

const TOKEN = 'ops_test-token';

function ctx(key = TOKEN) {
	return { key, options: { authType: 'api_key' as const }, db: {} };
}

// Creates and updates go through the endpoint's own input schema first, as
// they do when the plugin runs.
function create(input: unknown) {
	return (Items.create as AnyEndpoint)(
		ctx(),
		ItemsCreateInputSchema.parse(input),
	);
}
function update(input: unknown) {
	return (Items.update as AnyEndpoint)(
		ctx(),
		ItemsUpdateInputSchema.parse(input),
	);
}

const storedItem = {
	id: 'item-1',
	title: 'Stripe',
	category: 'ApiCredentials',
	vaultId: 'vault-1',
	fields: [
		{
			id: 'credential',
			title: 'credential',
			fieldType: 'Concealed',
			value: 'sk_test_1',
		},
		{
			id: 'env',
			title: 'env',
			fieldType: 'Text',
			value: 'test',
			sectionId: 'meta',
		},
	],
	sections: [{ id: 'meta', title: 'Meta' }],
	notes: 'rotate monthly',
	tags: [],
	websites: [
		{
			url: 'https://stripe.com',
			label: 'website',
			autofillBehavior: 'AnywhereOnWebsite',
		},
	],
	version: 3,
	files: [],
	createdAt: new Date(0),
	updatedAt: new Date(0),
};

beforeEach(() => {
	jest.clearAllMocks();
	resetServiceAccountClients();
	createClient.mockResolvedValue(sdkClient);
});

describe('1Password service account mode (no connectUrl)', () => {
	it('lists vaults in the Connect shape', async () => {
		sdkClient.vaults.list.mockResolvedValue([
			{
				id: 'vault-1',
				title: 'Agents',
				description: '',
				vaultType: 'userCreated',
				activeItemCount: 4,
				contentVersion: 7,
				attributeVersion: 1,
				createdAt: new Date(0),
				updatedAt: new Date(0),
			},
		]);
		const out = await (Vaults.list as AnyEndpoint)(ctx(), {});
		expect(out).toEqual([
			{
				id: 'vault-1',
				name: 'Agents',
				description: undefined,
				attributeVersion: 1,
				contentVersion: 7,
				type: 'USER_CREATED',
			},
		]);
		expect(createClient).toHaveBeenCalledWith(
			expect.objectContaining({ auth: TOKEN, integrationName: 'Corsair' }),
		);
		expect(logEventFromContext).toHaveBeenCalled();
	});

	it('signs in once per token', async () => {
		sdkClient.vaults.list.mockResolvedValue([]);
		await (Vaults.list as AnyEndpoint)(ctx(), {});
		await (Vaults.list as AnyEndpoint)(ctx(), {});
		expect(createClient).toHaveBeenCalledTimes(1);
	});

	it('does not keep a failed sign-in', async () => {
		createClient.mockRejectedValueOnce(new Error('invalid token'));
		await expect((Vaults.list as AnyEndpoint)(ctx(), {})).rejects.toThrow(
			'invalid token',
		);
		sdkClient.vaults.list.mockResolvedValue([]);
		await expect((Vaults.list as AnyEndpoint)(ctx(), {})).resolves.toEqual([]);
		expect(createClient).toHaveBeenCalledTimes(2);
	});

	it('refuses a token that is not a service account token', async () => {
		await expect(
			(Vaults.list as AnyEndpoint)(ctx('eyJhbGciOi.connect.token'), {}),
		).rejects.toThrow(/connectUrl/);
		expect(createClient).not.toHaveBeenCalled();
	});

	it('pages items.list itself', async () => {
		sdkClient.items.list.mockResolvedValue(
			['a', 'b', 'c', 'd'].map((id) => ({
				id,
				title: id,
				category: 'Login',
				vaultId: 'vault-1',
				websites: [],
				tags: [],
				createdAt: new Date(0),
				updatedAt: new Date(0),
				state: 'active',
			})),
		);
		const out = (await (Items.list as AnyEndpoint)(ctx(), {
			vaultId: 'vault-1',
			limit: 2,
			offset: 1,
		})) as Array<{ id: string; category: string }>;
		expect(out.map((i) => i.id)).toEqual(['b', 'c']);
		expect(out[0]?.category).toBe('LOGIN');
	});

	it('returns an item with fields, sections and notes in the Connect shape', async () => {
		sdkClient.items.get.mockResolvedValue(storedItem);
		const out = await (Items.get as AnyEndpoint)(ctx(), {
			vaultId: 'vault-1',
			id: 'item-1',
		});
		expect(out).toEqual({
			id: 'item-1',
			title: 'Stripe',
			vault: { id: 'vault-1' },
			category: 'API_CREDENTIAL',
			urls: [{ primary: true, href: 'https://stripe.com' }],
			fields: [
				{
					id: 'credential',
					label: 'credential',
					type: 'CONCEALED',
					value: 'sk_test_1',
				},
				{
					id: 'env',
					label: 'env',
					type: 'STRING',
					value: 'test',
					section: { id: 'meta' },
				},
				{
					id: 'notesPlain',
					label: 'notesPlain',
					type: 'STRING',
					value: 'rotate monthly',
				},
			],
		});
	});

	it('creates an item from Connect-shaped input', async () => {
		sdkClient.items.create.mockResolvedValue(storedItem);
		await create({
			vaultId: 'vault-1',
			title: 'Stripe',
			category: 'LOGIN',
			urls: [
				{ href: 'https://b.example' },
				{ href: 'https://stripe.com', primary: true },
			],
			fields: [
				{ label: 'API Key', type: 'CONCEALED', value: 'sk' },
				{ label: 'API Key', type: 'STRING', value: 'dup' },
				{ label: 'env', type: 'STRING', value: 'test', section: { id: 's1' } },
				{ id: 'notesPlain', type: 'STRING', value: 'n' },
			],
		});
		expect(sdkClient.items.create).toHaveBeenCalledWith({
			vaultId: 'vault-1',
			title: 'Stripe',
			category: 'Login',
			fields: [
				{
					id: 'api_key',
					title: 'API Key',
					fieldType: 'Concealed',
					value: 'sk',
				},
				{ id: 'api_key_2', title: 'API Key', fieldType: 'Text', value: 'dup' },
				{
					id: 'env',
					title: 'env',
					fieldType: 'Text',
					value: 'test',
					sectionId: 's1',
				},
			],
			sections: [{ id: 's1', title: '' }],
			notes: 'n',
			websites: [
				{
					url: 'https://stripe.com',
					label: 'website',
					autofillBehavior: 'AnywhereOnWebsite',
				},
				{
					url: 'https://b.example',
					label: 'website',
					autofillBehavior: 'AnywhereOnWebsite',
				},
			],
		});
	});

	it('updates by laying the input over the stored item', async () => {
		sdkClient.items.get.mockResolvedValue(storedItem);
		sdkClient.items.put.mockImplementation(async (item: unknown) => item);
		await update({
			vaultId: 'vault-1',
			id: 'item-1',
			title: 'Stripe (live)',
			category: 'API_CREDENTIAL',
		});
		const put = sdkClient.items.put.mock.calls[0]?.[0];
		expect(put).toEqual({ ...storedItem, title: 'Stripe (live)' });
	});

	it('refuses urls on categories 1Password keeps no websites for', async () => {
		await expect(
			create({
				vaultId: 'vault-1',
				title: 'Key',
				category: 'API_CREDENTIAL',
				urls: [{ href: 'https://example.com' }],
			}),
		).rejects.toThrow(/LOGIN and PASSWORD/);
		expect(sdkClient.items.create).not.toHaveBeenCalled();
	});

	it('refuses to change an item category', async () => {
		sdkClient.items.get.mockResolvedValue(storedItem);
		await expect(
			update({
				vaultId: 'vault-1',
				id: 'item-1',
				title: 'Stripe',
				category: 'LOGIN',
			}),
		).rejects.toThrow(/category/);
		expect(sdkClient.items.put).not.toHaveBeenCalled();
	});

	it('deletes an item', async () => {
		sdkClient.items.delete.mockResolvedValue(undefined);
		await expect(
			(Items.delete as AnyEndpoint)(ctx(), {
				vaultId: 'vault-1',
				id: 'item-1',
			}),
		).resolves.toEqual({ success: true });
		expect(sdkClient.items.delete).toHaveBeenCalledWith('vault-1', 'item-1');
	});
});

describe('review fixes', () => {
	it('converts MONTH_YEAR between Connect and the SDK', async () => {
		sdkClient.items.create.mockImplementation(async (params: unknown) => ({
			...storedItem,
			...(params as object),
		}));
		const out = (await create({
			vaultId: 'vault-1',
			title: 'Card',
			category: 'CREDIT_CARD',
			fields: [
				{ label: 'expiry', type: 'MONTH_YEAR', value: '203012' },
				{ label: 'valid from', type: 'MONTH_YEAR', value: '2025/01' },
			],
		})) as { fields: Array<{ label: string; value: string }> };
		const sent = sdkClient.items.create.mock.calls[0]?.[0] as {
			fields: Array<{ value: string }>;
		};
		expect(sent.fields.map((f) => f.value)).toEqual(['12/2030', '01/2025']);
		expect(out.fields.slice(0, 2).map((f) => f.value)).toEqual([
			'203012',
			'202501',
		]);
		await expect(
			create({
				vaultId: 'vault-1',
				title: 'Card',
				category: 'CREDIT_CARD',
				fields: [{ label: 'expiry', type: 'MONTH_YEAR', value: 'Dec 2030' }],
			}),
		).rejects.toThrow(/YYYYMM/);
	});

	const withAddress = {
		...storedItem,
		category: 'Identity',
		websites: [],
		fields: [
			{
				id: 'address',
				title: 'address',
				fieldType: 'Address',
				value: '1 Main St, Springfield',
				details: {
					type: 'Address',
					content: {
						street: '1 Main St',
						city: 'Springfield',
						state: 'IL',
						zip: '62701',
						country: 'us',
					},
				},
			},
		],
	};

	it('keeps a stored field, with its details, when an update sends it back unchanged', async () => {
		sdkClient.items.get.mockResolvedValue(withAddress);
		sdkClient.items.put.mockImplementation(async (item: unknown) => item);
		await update({
			vaultId: 'vault-1',
			id: 'item-1',
			title: 'Me',
			category: 'IDENTITY',
			fields: [
				{
					id: 'address',
					label: 'address',
					type: 'ADDRESS',
					value: '1 Main St, Springfield',
				},
			],
		});
		const put = sdkClient.items.put.mock.calls[0]?.[0] as typeof withAddress;
		expect(put.fields[0]).toEqual(withAddress.fields[0]);
	});

	it('refuses to write a new ADDRESS field without its parts', async () => {
		sdkClient.items.get.mockResolvedValue(withAddress);
		await expect(
			update({
				vaultId: 'vault-1',
				id: 'item-1',
				title: 'Me',
				category: 'IDENTITY',
				fields: [
					{ id: 'address', type: 'ADDRESS', value: '2 Other Rd, Shelbyville' },
				],
			}),
		).rejects.toThrow(/ADDRESS/);
		expect(sdkClient.items.put).not.toHaveBeenCalled();
	});

	it('keeps autofill settings for URLs an update keeps', async () => {
		sdkClient.items.get.mockResolvedValue({
			...storedItem,
			category: 'Login',
			websites: [
				{
					url: 'https://a.example',
					label: 'sign in',
					autofillBehavior: 'ExactDomain',
				},
				{
					url: 'https://old.example',
					label: 'website',
					autofillBehavior: 'Never',
				},
			],
		});
		sdkClient.items.put.mockImplementation(async (item: unknown) => item);
		await update({
			vaultId: 'vault-1',
			id: 'item-1',
			title: 'Stripe',
			category: 'LOGIN',
			urls: [
				{ href: 'https://a.example', primary: true },
				{ href: 'https://new.example' },
			],
		});
		const put = sdkClient.items.put.mock.calls[0]?.[0] as typeof storedItem;
		expect(put.websites).toEqual([
			{
				url: 'https://a.example',
				label: 'sign in',
				autofillBehavior: 'ExactDomain',
			},
			{
				url: 'https://new.example',
				label: 'website',
				autofillBehavior: 'AnywhereOnWebsite',
			},
		]);
	});

	it('a generated field id never takes an id the caller gave', async () => {
		sdkClient.items.get.mockResolvedValue(withAddress);
		sdkClient.items.put.mockImplementation(async (item: unknown) => item);
		await update({
			vaultId: 'vault-1',
			id: 'item-1',
			title: 'Me',
			category: 'IDENTITY',
			fields: [
				// Labelled "Address", so its generated id would be "address".
				{ label: 'Address', type: 'STRING', value: 'note' },
				{
					id: 'address',
					label: 'address',
					type: 'ADDRESS',
					value: '1 Main St, Springfield',
				},
			],
		});
		const put = sdkClient.items.put.mock.calls[0]?.[0] as typeof withAddress;
		expect(put.fields.map((f) => f.id)).toEqual(['address_2', 'address']);
		expect(put.fields[1]).toEqual(withAddress.fields[0]);
	});

	it('an unchanged field takes the section the request gives, or none', async () => {
		sdkClient.items.get.mockResolvedValue(storedItem);
		sdkClient.items.put.mockImplementation(async (item: unknown) => item);
		await update({
			vaultId: 'vault-1',
			id: 'item-1',
			title: 'Stripe',
			category: 'API_CREDENTIAL',
			// "env" is stored in section "meta"; this request leaves it out.
			fields: [{ id: 'env', label: 'env', type: 'STRING', value: 'test' }],
		});
		const put = sdkClient.items.put.mock.calls[0]?.[0] as typeof storedItem;
		expect(put.fields[0]).toEqual({
			id: 'env',
			title: 'env',
			fieldType: 'Text',
			value: 'test',
		});
	});

	it('a failed sign-in does not drop a newer client for the same token', async () => {
		let rejectFirst: (error: Error) => void = () => undefined;
		createClient.mockImplementationOnce(
			() =>
				new Promise((_, reject) => {
					rejectFirst = reject;
				}),
		);
		const first = (Vaults.list as AnyEndpoint)(ctx(), {});
		// Sign 16 other tokens in, so the pending one is evicted from the cache.
		sdkClient.vaults.list.mockResolvedValue([]);
		for (let i = 0; i < 16; i++) {
			await (Vaults.list as AnyEndpoint)(ctx(`ops_other-${i}`), {});
		}
		await (Vaults.list as AnyEndpoint)(ctx(), {});
		const callsBefore = createClient.mock.calls.length;
		rejectFirst(new Error('network'));
		await expect(first).rejects.toThrow('network');
		await (Vaults.list as AnyEndpoint)(ctx(), {});
		expect(createClient.mock.calls.length).toBe(callsBefore);
	});
});

describe('error handlers', () => {
	class RateLimitExceededError extends Error {}
	class AuthExpiredError extends Error {}

	it('does not retry a service account rate limit', async () => {
		const error = new RateLimitExceededError('too many requests');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('treats an expired service account token as an auth error', () => {
		expect(
			errorHandlers.AUTH_ERROR.match(new AuthExpiredError('expired')),
		).toBe(true);
	});
});
