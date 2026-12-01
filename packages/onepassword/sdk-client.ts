// Service-account mode. 1Password has no REST API for service accounts: the
// only way in is its SDK, whose core is a WebAssembly module (~14 MB). It is
// imported on first use so an instance that never calls 1Password never loads it.
import type {
	Client,
	FileAttributes,
	Item,
	ItemCategory,
	ItemCreateParams,
	ItemField,
	ItemFieldType,
	ItemOverview,
	ItemSection,
	VaultOverview,
	Website,
} from '@1password/sdk';
import { OnePasswordAPIError } from './client';
import type {
	FileInfo,
	ItemsCreateInput,
	ItemsUpdateInput,
	Vault,
	VaultItem,
	VaultPermission,
} from './endpoints/types';

export class OnePasswordAuthError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'OnePasswordAuthError';
	}
}

const INTEGRATION_NAME = 'Corsair';
const INTEGRATION_VERSION = 'v1';

// createClient authenticates against 1Password, which counts against the
// account's hourly limit, so a client is kept per token. Small: one Lambda
// serves a handful of tenants at a time.
const MAX_CLIENTS = 16;
const clients = new Map<string, Promise<Client>>();

type SdkModule = typeof import('@1password/sdk');

export async function loadSdk(): Promise<SdkModule> {
	const mod = (await import('@1password/sdk')) as SdkModule & {
		default?: SdkModule;
	};
	// The SDK is CommonJS; some loaders put its exports on `default`.
	return typeof mod.createClient === 'function' ? mod : (mod.default ?? mod);
}

export async function getServiceAccountClient(token: string): Promise<Client> {
	if (!token) {
		throw new OnePasswordAuthError(
			'No 1Password service account token. Connect 1Password with a service account token (it starts with ops_).',
		);
	}
	if (!token.startsWith('ops_')) {
		throw new OnePasswordAuthError(
			'This is not a 1Password service account token (those start with ops_). A 1Password Connect token also needs the Connect server URL: set connectUrl in the plugin options.',
		);
	}
	const cached = clients.get(token);
	if (cached) return cached;

	const created = loadSdk().then((sdk) =>
		sdk.createClient({
			auth: token,
			integrationName: INTEGRATION_NAME,
			integrationVersion: INTEGRATION_VERSION,
		}),
	);
	if (clients.size >= MAX_CLIENTS) {
		const oldest = clients.keys().next().value;
		if (oldest !== undefined) clients.delete(oldest);
	}
	clients.set(token, created);
	// A failed sign-in must not stay cached: the next call should try again.
	created.catch(() => {
		// Only if it is still ours: an evicted entry may have been replaced since.
		if (clients.get(token) === created) clients.delete(token);
	});
	return created;
}

/** Test hook: forget cached clients. */
export function resetServiceAccountClients(): void {
	clients.clear();
}

// ── Shapes ───────────────────────────────────────────────────────────────────
// The plugin's inputs and outputs keep the 1Password Connect shapes, so the
// same calls work in both modes. These convert between the two.

const SDK_TO_CONNECT_CATEGORY: Record<string, string> = {
	Login: 'LOGIN',
	SecureNote: 'SECURE_NOTE',
	CreditCard: 'CREDIT_CARD',
	CryptoWallet: 'CRYPTO_WALLET',
	Identity: 'IDENTITY',
	Password: 'PASSWORD',
	Document: 'DOCUMENT',
	ApiCredentials: 'API_CREDENTIAL',
	BankAccount: 'BANK_ACCOUNT',
	Database: 'DATABASE',
	DriverLicense: 'DRIVER_LICENSE',
	Email: 'EMAIL_ACCOUNT',
	MedicalRecord: 'MEDICAL_RECORD',
	Membership: 'MEMBERSHIP',
	OutdoorLicense: 'OUTDOOR_LICENSE',
	Passport: 'PASSPORT',
	Rewards: 'REWARD_PROGRAM',
	Router: 'WIRELESS_ROUTER',
	Server: 'SERVER',
	SshKey: 'SSH_KEY',
	SocialSecurityNumber: 'SOCIAL_SECURITY_NUMBER',
	SoftwareLicense: 'SOFTWARE_LICENSE',
	Person: 'PERSON',
	Unsupported: 'CUSTOM',
};

const CONNECT_TO_SDK_CATEGORY: Record<string, string> = Object.fromEntries(
	Object.entries(SDK_TO_CONNECT_CATEGORY).map(([sdk, connect]) => [
		connect,
		sdk,
	]),
);

const SDK_TO_CONNECT_FIELD_TYPE: Record<string, string> = {
	Text: 'STRING',
	Concealed: 'CONCEALED',
	CreditCardType: 'CREDIT_CARD_TYPE',
	CreditCardNumber: 'CREDIT_CARD_NUMBER',
	Phone: 'PHONE',
	Url: 'URL',
	Totp: 'OTP',
	Email: 'EMAIL',
	Reference: 'REFERENCE',
	SshKey: 'SSHKEY',
	Menu: 'MENU',
	MonthYear: 'MONTH_YEAR',
	Address: 'ADDRESS',
	Date: 'DATE',
	Unsupported: 'UNKNOWN',
};

const CONNECT_TO_SDK_FIELD_TYPE: Record<string, string> = {
	...Object.fromEntries(
		Object.entries(SDK_TO_CONNECT_FIELD_TYPE).map(([sdk, connect]) => [
			connect,
			sdk,
		]),
	),
	TOTP: 'Totp',
	PASSWORD: 'Concealed',
	TEXT: 'Text',
};

// Connect keeps an item's notes as a field with this id.
const NOTES_FIELD_ID = 'notesPlain';

export function toConnectVault(
	vault: Pick<
		VaultOverview,
		| 'id'
		| 'title'
		| 'description'
		| 'attributeVersion'
		| 'contentVersion'
		| 'vaultType'
	>,
): Vault {
	return {
		id: vault.id,
		name: vault.title,
		description: vault.description || undefined,
		attributeVersion: vault.attributeVersion,
		contentVersion: vault.contentVersion,
		type: String(vault.vaultType)
			.replace(/([a-z])([A-Z])/g, '$1_$2')
			.toUpperCase(),
	};
}

function toConnectUrls(websites: Website[] | undefined) {
	if (!websites?.length) return undefined;
	return websites.map((site, index) => ({
		primary: index === 0,
		href: site.url,
	}));
}

export function toConnectItemOverview(item: ItemOverview): VaultItem {
	return {
		id: item.id,
		title: item.title,
		vault: { id: item.vaultId },
		category: SDK_TO_CONNECT_CATEGORY[item.category] ?? String(item.category),
		urls: toConnectUrls(item.websites),
		// Connect sets state only on items that aren't active.
		...(String(item.state) === 'archived' ? { state: 'ARCHIVED' } : {}),
	};
}

// MONTH_YEAR: Connect takes YYYYMM or YYYY/MM, the SDK stores MM/YYYY. Reads
// return YYYYMM, the first form Connect documents.
function toSdkMonthYear(value: string): string {
	const yearFirst = /^(\d{4})\/?(\d{2})$/.exec(value);
	if (yearFirst) return `${yearFirst[2]}/${yearFirst[1]}`;
	if (/^\d{2}\/\d{4}$/.test(value)) return value;
	throw new Error('A MONTH_YEAR field takes YYYYMM, YYYY/MM or MM/YYYY.');
}

function toConnectMonthYear(value: string): string {
	const monthFirst = /^(\d{2})\/(\d{4})$/.exec(value);
	return monthFirst ? `${monthFirst[2]}${monthFirst[1]}` : value;
}

export function toConnectItem(item: Item): VaultItem {
	const fields: NonNullable<VaultItem['fields']> = item.fields.map((field) => ({
		id: field.id,
		label: field.title,
		type: SDK_TO_CONNECT_FIELD_TYPE[field.fieldType] ?? String(field.fieldType),
		value:
			field.fieldType === 'MonthYear'
				? toConnectMonthYear(field.value)
				: field.value,
		...(field.sectionId ? { section: { id: field.sectionId } } : {}),
	}));
	if (item.notes) {
		fields.push({
			id: NOTES_FIELD_ID,
			label: NOTES_FIELD_ID,
			type: 'STRING',
			value: item.notes,
		});
	}
	return {
		id: item.id,
		title: item.title,
		vault: { id: item.vaultId },
		category: SDK_TO_CONNECT_CATEGORY[item.category] ?? String(item.category),
		urls: toConnectUrls(item.websites),
		fields,
	};
}

export function toSdkCategory(category: string): ItemCategory {
	const sdk = CONNECT_TO_SDK_CATEGORY[category];
	if (!sdk) {
		throw new Error(`1Password has no item category ${category}.`);
	}
	return sdk as ItemCategory;
}

function fieldId(
	field: { id?: string; label?: string },
	index: number,
	used: Set<string>,
): string {
	const base =
		field.id ||
		(field.label ?? '')
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '_')
			.replace(/^_+|_+$/g, '') ||
		`field_${index + 1}`;
	let id = base;
	let n = 2;
	while (used.has(id)) id = `${base}_${n++}`;
	used.add(id);
	return id;
}

type ConnectFields = ItemsCreateInput['fields'];

/**
 * Connect fields to SDK fields, sections and notes. `stored` is the item's
 * current fields on an update: a field sent back unchanged keeps its stored
 * form, including details Connect can't express (address parts, OTP data).
 */
export function toSdkFields(
	fields: ConnectFields,
	stored: ItemField[] = [],
): {
	fields: ItemField[];
	sections: ItemSection[];
	notes: string | undefined;
} {
	const out: ItemField[] = [];
	const sections = new Map<string, ItemSection>();
	const used = new Set<string>();
	let notes: string | undefined;
	// Ids a caller gave are reserved first, so a generated id can't take one.
	for (const field of fields ?? []) {
		if (field.id && field.id !== NOTES_FIELD_ID) used.add(field.id);
	}
	(fields ?? []).forEach((field, index) => {
		if (field.id === NOTES_FIELD_ID) {
			notes = field.value ?? '';
			return;
		}
		const id = field.id || fieldId(field, index, used);
		const sectionId = field.section?.id;
		if (sectionId && !sections.has(sectionId)) {
			sections.set(sectionId, { id: sectionId, title: '' });
		}
		const fieldType = (CONNECT_TO_SDK_FIELD_TYPE[field.type.toUpperCase()] ??
			'Text') as ItemFieldType;
		const raw = field.value ?? '';
		const value =
			fieldType === 'MonthYear' && raw !== '' ? toSdkMonthYear(raw) : raw;
		const same = stored.find(
			(old) =>
				old.id === id && old.fieldType === fieldType && old.value === value,
		);
		if (same) {
			// The request decides the section, as for any other field.
			const { sectionId: _storedSection, ...kept } = same;
			out.push({
				...kept,
				title: field.label ?? same.title,
				...(sectionId ? { sectionId } : {}),
			});
			return;
		}
		if (fieldType === 'Address') {
			throw new Error(
				'This plugin can keep an existing ADDRESS field but not write a new one: 1Password needs the street, city, state, zip and country separately.',
			);
		}
		out.push({
			id,
			title: field.label ?? id,
			fieldType,
			value,
			...(sectionId ? { sectionId } : {}),
		});
	});
	return { fields: out, sections: [...sections.values()], notes };
}

// 1Password keeps websites only on these categories (live, SDK 0.5.0).
const WEBSITE_CATEGORIES = new Set(['Login', 'Password']);

function toSdkWebsites(
	urls: ItemsCreateInput['urls'],
	category: string,
): Website[] | undefined {
	if (!urls) return undefined;
	if (urls.length > 0 && !WEBSITE_CATEGORIES.has(category)) {
		throw new Error(
			'1Password keeps urls only on LOGIN and PASSWORD items. For other categories, put the address in a field of type URL.',
		);
	}
	// Primary first: Connect marks it, the SDK takes the order.
	const sorted = [...urls].sort(
		(a, b) => Number(b.primary ?? false) - Number(a.primary ?? false),
	);
	return sorted.map((url) => ({
		url: url.href,
		label: 'website',
		autofillBehavior: 'AnywhereOnWebsite' as Website['autofillBehavior'],
	}));
}

export function toSdkCreateParams(
	input: Omit<ItemsCreateInput, 'vaultId'> & { vaultId: string },
): ItemCreateParams {
	const { fields, sections, notes } = toSdkFields(input.fields);
	const category = toSdkCategory(input.category);
	return {
		vaultId: input.vaultId,
		title: input.title,
		category,
		fields,
		sections,
		...(notes !== undefined ? { notes } : {}),
		...(input.urls ? { websites: toSdkWebsites(input.urls, category) } : {}),
	};
}

/**
 * Connect's PUT replaces the item. The SDK's put takes the whole stored item
 * (with its version), so the input is laid over what 1Password has now.
 */
export function mergeUpdate(existing: Item, input: ItemsUpdateInput): Item {
	const category = toSdkCategory(input.category);
	if (category !== existing.category) {
		throw new Error(
			`1Password can't change an item's category (this item is ${SDK_TO_CONNECT_CATEGORY[existing.category] ?? existing.category}).`,
		);
	}
	const next: Item = { ...existing, title: input.title };
	if (input.fields) {
		const { fields, sections, notes } = toSdkFields(
			input.fields,
			existing.fields,
		);
		const known = new Set(sections.map((s) => s.id));
		next.fields = fields;
		next.sections = [
			...existing.sections.filter((s) => !known.has(s.id)),
			...sections.map(
				(s) => existing.sections.find((old) => old.id === s.id) ?? s,
			),
		];
		if (notes !== undefined) next.notes = notes;
	}
	if (input.urls) {
		// A URL that stays keeps its stored label and autofill setting; only new
		// URLs take the defaults, and URLs left out are dropped.
		const kept = new Map(existing.websites.map((site) => [site.url, site]));
		next.websites = (toSdkWebsites(input.urls, category) ?? []).map(
			(site) => kept.get(site.url) ?? site,
		);
	}
	return next;
}

// ── Service-account-only operations ──────────────────────────────────────────

/**
 * For operations the 1Password Connect REST API has no endpoint for. Under
 * Connect they fail before any request with this error.
 */
export function requireServiceAccount(
	connectUrl: string | undefined,
	operation: string,
): void {
	if (connectUrl) {
		throw new OnePasswordAPIError(
			`${operation} needs a 1Password service account token: the 1Password Connect API has no endpoint for it. Remove connectUrl from the plugin options and connect with a service account token (ops_…).`,
			'UNSUPPORTED_WITH_CONNECT',
		);
	}
}

/**
 * The SDK's local helpers (Secrets.generatePassword and
 * validateSecretReference) throw a JSON string, not an Error.
 */
export function toSdkError(error: unknown): Error {
	if (error instanceof Error) return error;
	if (typeof error === 'string') {
		try {
			const parsed = JSON.parse(error) as { name?: string; message?: string };
			if (parsed && typeof parsed.message === 'string') {
				return new OnePasswordAPIError(parsed.message, parsed.name);
			}
		} catch {
			// not JSON: use the string as it is
		}
		return new OnePasswordAPIError(error);
	}
	return new OnePasswordAPIError('Unknown 1Password SDK error');
}

// ── Vault permissions ────────────────────────────────────────────────────────
// The SDK's permission constants (types.js in @1password/sdk 0.5.0). Kept here
// because the SDK is only loaded on first use; a test checks them against it.
export const VAULT_PERMISSION_BITS: Record<VaultPermission, number> = {
	RECOVER_VAULT: 1,
	MANAGE_VAULT: 2,
	REVEAL_ITEM_PASSWORD: 16,
	READ_ITEMS: 32,
	UPDATE_ITEMS: 64,
	CREATE_ITEMS: 128,
	ARCHIVE_ITEMS: 256,
	DELETE_ITEMS: 512,
	UPDATE_ITEM_HISTORY: 1024,
	SEND_ITEMS: 1048576,
	IMPORT_ITEMS: 2097152,
	EXPORT_ITEMS: 4194304,
	PRINT_ITEMS: 8388608,
};

export function toPermissionBits(names: VaultPermission[]): number {
	return names.reduce((bits, name) => bits | VAULT_PERMISSION_BITS[name], 0);
}

export function toPermissionNames(bits: number): VaultPermission[] {
	return (Object.entries(VAULT_PERMISSION_BITS) as [VaultPermission, number][])
		.filter(([, bit]) => (bits & bit) === bit)
		.map(([name]) => name);
}

// ── Files ────────────────────────────────────────────────────────────────────

/**
 * Strict base64: Buffer.from(…, 'base64') skips bad characters and drops a
 * dangling group ('K' decodes to nothing), so the shape is checked first.
 * Takes the standard and URL-safe alphabets (not mixed), with or without
 * padding, and ignores whitespace. An empty string is an empty file.
 */
export function isBase64(content: string): boolean {
	const compact = content.replace(/\s+/g, '');
	if (compact === '') return true;
	const standard = /^[A-Za-z0-9+/]*={0,2}$/.test(compact);
	const urlSafe = /^[A-Za-z0-9_-]*={0,2}$/.test(compact);
	if (!standard && !urlSafe) return false;
	const data = compact.replace(/=+$/, '');
	// A last group of one character can't encode a byte.
	if (data.length % 4 === 1) return false;
	// Padding, when present, completes the last group.
	if (compact.length !== data.length && compact.length % 4 !== 0) return false;
	return true;
}

export function decodeContent(
	content: string,
	encoding: 'base64' | 'utf8' | undefined,
): Uint8Array {
	if ((encoding ?? 'utf8') === 'utf8') {
		return new Uint8Array(Buffer.from(content, 'utf8'));
	}
	if (!isBase64(content)) {
		throw new OnePasswordAPIError(
			'content is not valid base64. Send base64, or set encoding to utf8 for text.',
		);
	}
	return new Uint8Array(Buffer.from(content.replace(/\s+/g, ''), 'base64'));
}

export function encodeContent(
	bytes: Uint8Array,
	encoding: 'base64' | 'utf8' | undefined,
): string {
	return Buffer.from(bytes).toString(
		(encoding ?? 'base64') === 'utf8' ? 'utf8' : 'base64',
	);
}

/** An item's attached files and, for a DOCUMENT item, its document. */
export function itemFiles(item: Item): FileInfo[] {
	const files: FileInfo[] = (item.files ?? []).map((file) => ({
		id: file.attributes.id,
		name: file.attributes.name,
		size: file.attributes.size,
		section: { id: file.sectionId },
		fieldId: file.fieldId,
		document: false,
	}));
	if (item.document) {
		files.push({
			id: item.document.id,
			name: item.document.name,
			size: item.document.size,
			document: true,
		});
	}
	return files;
}

export function findFileAttributes(item: Item, fileId: string): FileAttributes {
	const attached = item.files?.find((file) => file.attributes.id === fileId);
	if (attached) return attached.attributes;
	if (item.document?.id === fileId) return item.document;
	throw new OnePasswordAPIError(
		`Item ${item.id} has no file ${fileId}. files.list shows the item's files.`,
		'FILE_NOT_FOUND',
	);
}
