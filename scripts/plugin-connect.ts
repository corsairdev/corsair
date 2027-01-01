import ts from 'typescript';
import { parse as parseYaml } from 'yaml';

// The `connect:` block of a plugin's plugin-docs.yaml: what its connect form asks for and how a pasted key is tried
// before it is saved. The catalog carries it, so every form built on the catalog (Hub's, for one) reads it from the
// plugin instead of keeping a list of its own that new plugins are missing from.
//
//   connect:
//     key_help:  # where a person gets the key: a form shows it above the boxes
//       url: https://acme.com/settings/api-keys
//       label: Create a key in Acme
//       steps: Choose Create key and paste it here. A publishable key won't work.
//     sign_in_note: Acme only connects accounts on its Pro plan.  # read before a sign-in: what the app's own page stops people for
//     fields:
//       api_key: { label: Client secret, placeholder: p8e-… }
//       client_id: { required: true, label: Client ID, example: 1a2b3c }
//       subdomain: { required: true, host_of: [.acme.com] }  # a pasted https://you.acme.com/ is saved as "you"
//       webhook_id: { optional: true }  # only matches webhooks: kept out of the way
//       deletion_key: { needed_for: deletion requests }  # part of the API needs it, the rest runs without
//     instead_of_key: [client_id, client_secret]  # people have a key or this pair
//     without_key: ready   # public data: the app is added as it is, and a key can come later
//     without_key: choice  # runs without a key, but people mostly want their own things: the form offers both
//     needs_key: [account.me, editing.*]  # beside without_key: the operations a key is for, by name or by group
//     sign_in_runs: [summaries.*]  # a sign-in and a key reach different APIs: these run after a sign-in, the rest with a key
//     check:
//       op: models.list              # a free read that needs the key
//       refused: { status: 403, says: api key not found }  # only when a bad key isn't answered with 401
//       paid: true                   # no read is free: this one uses the person's credits or quota with the app

export type ConnectField = {
	/** Calls fail without it, so a form can't be sent until it is filled in. */
	required?: true;
	/** No call reads it. */
	optional?: true;
	/** What part of the API needs it ("deletion requests"). The form says so and can be sent without it. */
	needed_for?: string;
	/** The value is the first part of these hosts, and the plugin takes that part alone: a form cuts a pasted address down to it. */
	host_of?: string[];
	/** Holds a whole file (a PEM, a JSON key), so the form gives it a box and a file picker. */
	multiline?: true;
	label?: string;
	/** Shown in the empty box. Falls back to `example`. */
	placeholder?: string;
	/** A value of the right shape, also what check-plugin-connect.ts runs the plugin with. */
	example?: string;
};

export type ConnectCheck = {
	op: string;
	/** `unknown`: each operation has its own input, checked by its own schema (check-plugin-connect.ts). */
	args?: Record<string, unknown>;
	/** How the app answers a bad key, when that isn't a plain 401. No `status`: it answers 200 and says so in the body. */
	refused?: { status?: number; says: string };
	/**
	 * The read uses the person's credits or quota with the app. A form says so and makes it once, when the key is saved;
	 * nothing repeats it. Only for an app with no free read, with the cheapest one it has.
	 */
	paid?: true;
};

/** A page, and the words that link to it. */
type HelpLink = { url: string; label: string };

/** Where a person gets the key. Without it a form is only an empty box. */
export type KeyHelp = HelpLink & {
	/** What to do on that page, and which key won't work when the app has several kinds. */
	steps: string;
	/** The app's own instructions, when `url` is the page that makes the key. */
	guide?: HelpLink;
};

export type PluginConnect = {
	key_help?: KeyHelp;
	/**
	 * What a person must know before the app's own sign-in, such as a plan it asks for. Some apps stop people on a page
	 * that never comes back, so nothing after the sign-in can say it.
	 */
	sign_in_note?: string;
	/**
	 * By field name. The names are each plugin's own (`authConfig.<type>.account`) and come from YAML, which nothing
	 * compiles, so connectProblems checks them. The typed alternative is `ConnectFields<AuthConfig>`, keyed by that
	 * config's account fields, for when a block is written in the plugin's TypeScript instead.
	 */
	fields?: Record<string, ConnectField>;
	/** Fields that sign in by themselves, such as an app's ID and secret: a person gives the key or all of these. */
	instead_of_key?: string[];
	/**
	 * Reads run with nothing stored, no other field included. `ready`: they are what people come for (Wikipedia), so a
	 * form isn't shown first. `choice`: people come for their own things too (Zotero), so the form is shown and can be
	 * passed. A `required` field is then only needed beside a key.
	 */
	without_key?: 'ready' | 'choice';
	/** Beside `without_key`: every operation that needs the key, by name or by group (`editing.*`). All others run without. */
	needs_key?: string[];
	/**
	 * For an app whose sign-in and key reach different APIs (Garmin): every operation an account that signed in runs, by
	 * name or by group (`summaries.*`). It runs no other, and an account with a key runs only the others, so an agent is
	 * offered the ones that work for the account it has.
	 */
	sign_in_runs?: string[];
	/** `none` says why a key can't be tried. */
	check?: ConnectCheck | { none: string };
};

type Auth = { authType: string; accountFields: string[] };
type Operation = {
	shortPath: string;
	riskLevel?: string;
	/** The catalog's input shape: an object's `fields`, or a kind with none. */
	input?: object | null;
};

const KEY_TYPES = ['api_key', 'bot_token'];
const SIGN_IN_TYPES = ['oauth_2', 'managed'];
/** A whole domain at least: ".com" would take any address there is. */
const HOST_SUFFIX = /^(?:\.[a-z0-9-]+){2,}$/;
const TEXT = ['label', 'placeholder', 'example', 'needed_for'] as const;

const isMap = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

// Read syntax nodes so examples in strings, templates and comments cannot
// supply credentials or hide a real declaration. No type checker is needed.
export function offeredAuthTypes(source: string): string[][] {
	if (!source.includes('PickAuth')) return [];
	const file = ts.createSourceFile('index.ts', source, ts.ScriptTarget.Latest);
	// Resolve import names before walking uses, including type-only imports.
	const names = new Set(['PickAuth']);
	for (const statement of file.statements) {
		if (!ts.isImportDeclaration(statement)) continue;
		const bindings = statement.importClause?.namedBindings;
		if (!bindings || !ts.isNamedImports(bindings)) continue;
		for (const item of bindings.elements) {
			if (item.propertyName?.text === 'PickAuth') names.add(item.name.text);
		}
	}
	const offered: string[][] = [];
	function visit(node: ts.Node): void {
		// Standalone option snippets can parse as expressions with type arguments.
		if (
			ts.isTypeReferenceNode(node) ||
			ts.isExpressionWithTypeArguments(node)
		) {
			const name = ts.isTypeReferenceNode(node)
				? node.typeName
				: node.expression;
			const argument = node.typeArguments?.[0];
			const isPickAuth = ts.isIdentifier(name)
				? names.has(name.text)
				: (ts.isQualifiedName(name) && name.right.text === 'PickAuth') ||
					(ts.isPropertyAccessExpression(name) &&
						name.name.text === 'PickAuth');
			if (isPickAuth && argument) {
				const types = ts.isUnionTypeNode(argument)
					? argument.types
					: [argument];
				offered.push(
					types.flatMap((t) =>
						ts.isLiteralTypeNode(t) && ts.isStringLiteral(t.literal)
							? [t.literal.text]
							: [],
					),
				);
			}
		}
		ts.forEachChild(node, visit);
	}
	visit(file);
	return offered;
}

/**
 * Whether people can sign in to the app, with Corsair's OAuth app or their own. Read from the source, because the
 * catalog and the docs each list fewer types: `managed` is in neither. `fallback` is for a source with no `PickAuth`.
 */
export function offersSignIn(
	source: string,
	fallback: readonly string[],
): boolean {
	const offered = offeredAuthTypes(source).flat();
	return (offered.length > 0 ? offered : fallback).some((type) =>
		SIGN_IN_TYPES.includes(type),
	);
}

/** The sign-ins the catalog can recommend. `managed_pricing` is Corsair's to offer, so a plugin doesn't recommend it. */
const RECOMMENDABLE = ['oauth_2', 'api_key', 'bot_token', 'managed'] as const;
export type RecommendedAuth = (typeof RECOMMENDABLE)[number];

/**
 * The `recommendedAuth` of a plugin-docs.yaml, or why it can't be followed. `fallback` is the plugin's own auth types,
 * for one whose source has no `PickAuth` to read them from (Clerk).
 */
export function readRecommendedAuth(
	recommended: string | undefined,
	source: string,
	fallback: readonly string[],
): { auth?: RecommendedAuth; problem?: string } {
	const type = recommended?.trim();
	if (!type) return {};
	const named = offeredAuthTypes(source).flat();
	const offered = RECOMMENDABLE.filter((t) =>
		(named.length > 0 ? named : fallback).includes(t),
	);
	const auth = offered.find((t) => t === type);
	return auth
		? { auth }
		: {
				problem: `recommendedAuth "${type}" is not one it can recommend (${offered.join(', ')})`,
			};
}

/**
 * Whether an edit to a plugin-docs.yaml changes how the app is connected. CI then runs the plugin, where a change to its
 * docs alone skips that.
 */
export function changesConnect(before: string, after: string): boolean {
	const said = (yaml: string) => {
		const doc: unknown = parseYaml(yaml);
		// An object, so an empty `connect:` (null, which the catalog refuses) differs from none at all.
		return JSON.stringify(
			isMap(doc)
				? { connect: doc.connect, recommendedAuth: doc.recommendedAuth }
				: null,
		);
	};
	try {
		return said(before) !== said(after);
	} catch {
		return true;
	}
}

/** The `connect:` block of a plugin-docs.yaml. `unknown`: a person wrote it, and connectProblems says if it is one. */
export function readConnect(yaml: string): unknown {
	const doc: unknown = parseYaml(yaml);
	return isMap(doc) ? doc.connect : undefined;
}

/**
 * Every problem with a connect block, against what the plugin itself takes and does. `connect` is `unknown` because it
 * comes from a YAML file anyone can edit: this is where its shape is checked.
 */
export function connectProblems(
	connect: unknown,
	/** `signIn`: what offersSignIn says, as `auth` leaves out the sign-ins that store nothing a form asks for. */
	plugin: { auth: Auth[]; api: Operation[]; signIn: boolean },
): string[] {
	if (connect === undefined) return [];
	if (!isMap(connect)) return ['connect must be a mapping'];
	const problems: string[] = [];
	for (const key of Object.keys(connect))
		if (
			![
				'key_help',
				'sign_in_note',
				'fields',
				'instead_of_key',
				'without_key',
				'needs_key',
				'sign_in_runs',
				'check',
			].includes(key)
		)
			problems.push(`connect.${key} is not a known setting`);

	const asked = new Set(
		plugin.auth
			.filter((a) => KEY_TYPES.includes(a.authType))
			.flatMap((a) => a.accountFields),
	);
	problems.push(...keyHelpProblems(connect.key_help));
	if (connect.key_help !== undefined && asked.size === 0)
		problems.push('connect.key_help is for a key sign-in, and there is none');
	if (connect.sign_in_note !== undefined) {
		if (!isLine(connect.sign_in_note, 300))
			problems.push(
				'connect.sign_in_note must be one line of 300 characters or fewer',
			);
		if (!plugin.signIn)
			problems.push('connect.sign_in_note is for a sign-in, and there is none');
	}
	if (connect.fields !== undefined && !isMap(connect.fields))
		problems.push('connect.fields must be a mapping');
	for (const [name, field] of Object.entries(
		isMap(connect.fields) ? connect.fields : {},
	)) {
		if (!asked.has(name))
			problems.push(
				`connect.fields.${name} is not a field this plugin's key sign-in stores`,
			);
		if (!isMap(field)) {
			problems.push(`connect.fields.${name} must be a mapping`);
			continue;
		}
		const said = ['required', 'optional', 'needed_for'].filter(
			(key) => field[key] !== undefined,
		);
		if (said.length > 1)
			problems.push(`connect.fields.${name} can't be ${said.join(' and ')}`);
		for (const key of Object.keys(field)) {
			if (key === 'host_of') {
				const hosts = field.host_of;
				if (
					!Array.isArray(hosts) ||
					hosts.length === 0 ||
					!hosts.every((host) => HOST_SUFFIX.test(String(host)))
				)
					problems.push(
						`connect.fields.${name}.host_of must list hosts like .acme.com`,
					);
				continue;
			}
			const known =
				key === 'required' || key === 'optional' || key === 'multiline'
					? field[key] === true
					: TEXT.some((t) => t === key) &&
						typeof field[key] === 'string' &&
						field[key].trim() !== '';
			if (!known)
				problems.push(`connect.fields.${name}.${key} is not a valid setting`);
		}
	}
	const instead = connect.instead_of_key;
	if (
		instead !== undefined &&
		!(
			Array.isArray(instead) &&
			instead.length > 0 &&
			instead.every(
				(name) => asked.has(String(name)) && !KEY_TYPES.includes(String(name)),
			)
		)
	)
		problems.push(
			"connect.instead_of_key must list fields this plugin's key sign-in stores",
		);
	const { without_key } = connect;
	if (without_key !== undefined) {
		if (without_key !== 'ready' && without_key !== 'choice')
			problems.push('connect.without_key is ready or choice');
		// A form says what the key is for beside the way to go on without one.
		const key = isMap(connect.fields) ? connect.fields.api_key : undefined;
		if (!isMap(key) || !(key.needed_for || key.optional))
			problems.push(
				'connect.without_key needs connect.fields.api_key to say what the key is needed_for, or that it is optional when no call reads it',
			);
	}
	const { needs_key, sign_in_runs } = connect;
	if (needs_key !== undefined) {
		if (without_key === undefined)
			problems.push(
				'connect.needs_key goes beside without_key: without it, every operation needs the key',
			);
		problems.push(...listProblems('needs_key', needs_key, plugin.api));
	}
	if (sign_in_runs !== undefined) {
		if (!plugin.signIn || asked.size === 0)
			problems.push(
				'connect.sign_in_runs is for a plugin with both a sign-in and a key',
			);
		problems.push(...listProblems('sign_in_runs', sign_in_runs, plugin.api));
		const runs = (op: unknown) =>
			Array.isArray(sign_in_runs) &&
			sign_in_runs.some((entry) => matchesOperation(entry, String(op)));
		// needs_key says a key runs it, sign_in_runs that a key can't.
		const both = plugin.api.filter(
			(o) =>
				runs(o.shortPath) &&
				Array.isArray(needs_key) &&
				needs_key.some((entry) => matchesOperation(entry, o.shortPath)),
		);
		if (both.length > 0)
			problems.push(
				`connect.needs_key and connect.sign_in_runs both list ${both.map((o) => o.shortPath).join(', ')}`,
			);
		if (plugin.api.every((o) => runs(o.shortPath)))
			problems.push('connect.sign_in_runs leaves nothing for a key to run');
		if (isMap(connect.check) && runs(connect.check.op))
			problems.push(
				`connect.check.op "${String(connect.check.op)}" only runs after a sign-in, so it can't try a key`,
			);
	}
	return problems.concat(checkProblems(connect.check, plugin.api));
}

/** Every entry of a list of operations has to be one the plugin has, or a group of them. */
// `unknown`: the list is YAML a person wrote.
function listProblems(name: string, list: unknown, api: Operation[]): string[] {
	if (!Array.isArray(list) || list.length === 0)
		return [`connect.${name} must list operations`];
	return list
		.filter((entry) => !api.some((o) => matchesOperation(entry, o.shortPath)))
		.map((entry) => `connect.${name}: no operation is called ${String(entry)}`);
}

/** A form opens the link in a new tab, so it is a full https address with no sign-in in it. */
// `unknown` here and in the three checks below: the block is YAML a person wrote, and this is where its shape is found out.
function isPage(value: unknown): boolean {
	if (typeof value !== 'string' || /\s/.test(value)) return false;
	try {
		const url = new URL(value);
		return url.protocol === 'https:' && !url.username && !url.password;
	} catch {
		return false;
	}
}

const isLine = (value: unknown, max: number) =>
	typeof value === 'string' &&
	value.trim() !== '' &&
	value.length <= max &&
	!/[\n\r\u2028\u2029]|\bTODO\b/.test(value);

function linkProblems(
	at: string,
	link: Record<string, unknown>,
	more: string[] = [],
): string[] {
	return [
		...Object.keys(link)
			.filter((key) => !['url', 'label', ...more].includes(key))
			.map((key) => `${at}.${key} is not a known setting`),
		...(isPage(link.url) ? [] : [`${at}.url must be an https address`]),
		...(isLine(link.label, 60)
			? []
			: [`${at}.label must be one line of 60 characters or fewer`]),
	];
}

function keyHelpProblems(help: unknown): string[] {
	if (help === undefined) return [];
	const at = 'connect.key_help';
	if (!isMap(help)) return [`${at} must be a mapping`];
	const problems = linkProblems(at, help, ['steps', 'guide']);
	// Room for an app that needs two values from two pages (WhatsApp).
	if (!isLine(help.steps, 480))
		problems.push(`${at}.steps must be one line of 480 characters or fewer`);
	if (help.guide !== undefined)
		problems.push(
			...(isMap(help.guide)
				? linkProblems(`${at}.guide`, help.guide)
				: [`${at}.guide must be a mapping`]),
		);
	return problems;
}

export const matchesOperation = (entry: unknown, op: string) =>
	typeof entry === 'string' &&
	(entry.endsWith('.*') ? op.startsWith(entry.slice(0, -1)) : op === entry);

/** Whether an operation needs a key stored. True for all of a plugin's, unless it says it runs without one. */
export function needsKey(
	connect: Pick<PluginConnect, 'without_key' | 'needs_key'> | undefined,
	op: string,
): boolean {
	if (!connect?.without_key) return true;
	return (connect.needs_key ?? []).some((entry) => matchesOperation(entry, op));
}

function fieldsOf(input: object | null | undefined) {
	const fields = isMap(input) ? input.fields : undefined;
	return Array.isArray(fields) ? fields.filter(isMap) : [];
}

function checkProblems(check: unknown, api: Operation[]): string[] {
	if (check === undefined) return [];
	if (!isMap(check)) return ['connect.check must be a mapping'];
	if ('none' in check && 'op' in check)
		return ['connect.check has both none and op: keep one'];
	if ('none' in check && 'paid' in check)
		return [
			'connect.check.paid describes an op, and none has no call to pay for',
		];
	if ('none' in check)
		return typeof check.none === 'string' &&
			check.none.trim() !== '' &&
			!/\bTODO\b/.test(check.none)
			? []
			: ["connect.check.none must say why the key can't be tried"];
	const op = api.find((o) => o.shortPath === check.op);
	if (!op) return [`connect.check.op "${String(check.op)}" doesn't exist`];
	const problems: string[] = [];
	if (op.riskLevel !== 'read')
		problems.push(`connect.check.op "${op.shortPath}" is not a read`);
	if (check.args !== undefined && !isMap(check.args))
		problems.push('connect.check.args must be a mapping');
	const given = isMap(check.args) ? Object.keys(check.args) : [];
	const missing = fieldsOf(op.input)
		.filter((f) => f.optional !== true && !given.includes(String(f.key)))
		.map((f) => f.key);
	if (missing.length > 0)
		problems.push(
			`connect.check.op "${op.shortPath}" also needs ${missing.join(', ')}`,
		);
	if (check.paid !== undefined && check.paid !== true)
		problems.push('connect.check.paid is true or left out');
	const { refused } = check;
	if (
		refused !== undefined &&
		!(
			isMap(refused) &&
			(refused.status === undefined ||
				(Number.isInteger(refused.status) &&
					Number(refused.status) >= 400 &&
					Number(refused.status) < 500)) &&
			typeof refused.says === 'string' &&
			refused.says.trim().length >= 6
		)
	)
		problems.push(
			'connect.check.refused needs the words the app uses (6 characters or more), and a 4xx status if it sends one',
		);
	return problems;
}
