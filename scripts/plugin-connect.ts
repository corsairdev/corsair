import { parse as parseYaml } from 'yaml';

// The `connect:` block of a plugin's plugin-docs.yaml: what its connect form asks for and how a pasted key is tried
// before it is saved. The catalog carries it, so every form built on the catalog (Hub's, for one) reads it from the
// plugin instead of keeping a list of its own that new plugins are missing from.
//
//   connect:
//     start_with: oauth_2            # the sign-in a person is offered first, when a key alone can't do the job
//     fields:
//       api_key: { label: Client secret, placeholder: p8e-… }
//       client_id: { required: true, label: Client ID, example: 1a2b3c }
//       subdomain: { required: true, host_of: [.acme.com] }  # a pasted https://you.acme.com/ is saved as "you"
//       webhook_id: { optional: true }  # only matches webhooks: kept out of the way
//       deletion_key: { needed_for: deletion requests }  # part of the API needs it, the rest runs without
//     check:
//       op: models.list              # a free read that needs the key
//       refused: { status: 403, says: api key not found }  # only when a bad key isn't answered with 401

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
};

export type PluginConnect = {
	start_with?: 'oauth_2' | 'api_key' | 'bot_token';
	/** By field name. The names are the plugin's own (`authConfig.<type>.account`), so connectProblems checks them. */
	fields?: Record<string, ConnectField>;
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
/** A whole domain at least: ".com" would take any address there is. */
const HOST_SUFFIX = /^(?:\.[a-z0-9-]+){2,}$/;
const TEXT = ['label', 'placeholder', 'example', 'needed_for'] as const;

const isMap = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * The auth types a plugin's options offer, from each `PickAuth<…>` in its source. Not from comments: the generator's
 * example there made Telegram, which takes a bot token, read as a key or an OAuth app.
 */
export function offeredAuthTypes(source: string): string[][] {
	const code = source
		.replace(/\/\*[\s\S]*?\*\//g, '')
		.replace(/^\s*\/\/.*$/gm, '');
	return [...code.matchAll(/PickAuth<\s*([^>]+?)\s*>/g)].map((match) =>
		match[1]!.split('|').map((type) => type.trim().replace(/['"]/g, '')),
	);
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
	plugin: { auth: Auth[]; api: Operation[] },
): string[] {
	if (connect === undefined) return [];
	if (!isMap(connect)) return ['connect must be a mapping'];
	const problems: string[] = [];
	for (const key of Object.keys(connect))
		if (!['start_with', 'fields', 'check'].includes(key))
			problems.push(`connect.${key} is not a known setting`);

	const types = plugin.auth.map((a) => a.authType);
	if (
		connect.start_with !== undefined &&
		!types.includes(String(connect.start_with))
	)
		problems.push(
			`connect.start_with "${String(connect.start_with)}" is not one of this plugin's auth types (${types.join(', ')})`,
		);

	const asked = new Set(
		plugin.auth
			.filter((a) => KEY_TYPES.includes(a.authType))
			.flatMap((a) => a.accountFields),
	);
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
	return problems.concat(checkProblems(connect.check, plugin.api));
}

function fieldsOf(input: object | null | undefined) {
	const fields = isMap(input) ? input.fields : undefined;
	return Array.isArray(fields) ? fields.filter(isMap) : [];
}

function checkProblems(check: unknown, api: Operation[]): string[] {
	if (check === undefined) return [];
	if (!isMap(check)) return ['connect.check must be a mapping'];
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
