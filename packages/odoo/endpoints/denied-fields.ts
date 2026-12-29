/**
 * Fields the typed operations never touch: credentials, government ids and
 * portal share-link tokens (seen live in `fields_get`: `res.users` and
 * `hr.employee` hold PINs, badge ids, TOTP secrets and social security
 * numbers; orders, invoices, projects, tasks and events hold `access_token`,
 * which opens the record to anyone who has it).
 *
 * Each group's `fields` pattern in the manifest refuses the same names
 * (schema.test.ts keeps the two equal). This list also guards `domain` and
 * `order`: a count or search on a field reads it one character at a time
 * (`=like 'a%'`, then `'ab%'`), so those names are refused there as well.
 * `records.*` can read them, with approval.
 */
export const ODOO_DENIED_FIELDS: Readonly<Record<string, readonly string[]>> = {
	contacts: ['ocn_token'],
	saleOrders: ['access_token'],
	purchaseOrders: ['access_token'],
	invoices: ['access_token'],
	projects: ['access_token'],
	tasks: ['access_token'],
	calendarEvents: ['access_token'],
	employees: [
		'pin',
		'barcode',
		'employee_token',
		'hash_token',
		'ocn_token',
		'identification_id',
		'passport_id',
		'ssnid',
		'l10n_[a-z]+_ssn',
	],
	users: [
		'pin',
		'barcode',
		'employee_token',
		'hash_token',
		'ocn_token',
		'password',
		'new_password',
		'totp_secret',
		'identification_id',
		'passport_id',
		'ssnid',
		'l10n_[a-z]+_ssn',
		'sign_signature\\w*',
		'sign_initials\\w*',
	],
};

function exactly(names: readonly string[]): RegExp {
	return new RegExp(`^(?:${names.join('|')})$`);
}

const OWN = new Map(
	Object.entries(ODOO_DENIED_FIELDS).map(([group, names]) => [
		group,
		exactly(names),
	]),
);

/**
 * Every group's names together. A dotted path (`create_uid.totp_secret`) or an
 * `any` sub-domain reaches a linked model the plugin can't name, and every
 * model links to users through `create_uid`, so those segments are checked
 * against all of them.
 */
const ANY_MODEL = exactly([
	...new Set(Object.values(ODOO_DENIED_FIELDS).flat()),
]);

function deniedIn(
	path: string,
	linked: boolean,
	own?: RegExp,
): string | undefined {
	const segments = path.split('.');
	for (const [index, segment] of segments.entries()) {
		const names = index === 0 && !linked ? own : ANY_MODEL;
		if (names?.test(segment)) return segment;
	}
	return undefined;
}

// `unknown` because a domain is validated only as a list of terms; values are any JSON.
function deniedInDomain(
	domain: unknown,
	linked: boolean,
	own?: RegExp,
): string | undefined {
	if (!Array.isArray(domain)) return undefined;
	for (const term of domain) {
		if (!Array.isArray(term) || typeof term[0] !== 'string') continue;
		const hit = deniedIn(term[0], linked, own);
		if (hit) return hit;
		// `any` and `not any` take a domain on the linked model as their value.
		const inner = deniedInDomain(term[2], true, own);
		if (inner) return inner;
	}
	return undefined;
}

/**
 * The first credential, government-id or share-link field that a typed
 * operation's `domain` or `order` names, or undefined. `group` is the
 * operation's first id segment (`employees` for `employees.count`).
 */
// `unknown` because each operation validated its own input shape.
export function deniedFieldIn(
	group: string,
	input: Record<string, unknown>,
): string | undefined {
	const own = OWN.get(group);
	const inDomain = deniedInDomain(input.domain, false, own);
	if (inDomain) return inDomain;
	if (typeof input.order !== 'string') return undefined;
	for (const part of input.order.split(',')) {
		const field = part.trim().split(/\s+/)[0];
		const hit = field ? deniedIn(field, false, own) : undefined;
		if (hit) return hit;
	}
	return undefined;
}
