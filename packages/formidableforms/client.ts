import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { inTurn, siteTarget } from './site';
import type { Problem, Raw, Route, Target } from './transport';
import { before, notSent, run } from './transport';

type Id = keyof typeof routes;
// Arguments are typed per operation; here they are looked up by name.
type Args = Record<string, Raw>;

const NOT_THERE = 'there is no';
const SAYS: Record<string, string> = {
	rest_no_route:
		'the site does not have the Abilities API. It needs WordPress 6.9 or later',
	ability_invalid_input:
		'the site does not take one of the values. A type of field can need Formidable Forms Pro or an add-on',
	frm_form_not_found: `${NOT_THERE} form with this id or key`,
	frm_field_invalid_id: `${NOT_THERE} field with this id or key`,
	frm_field_wrong_form: 'the field belongs to another form',
	frm_field_missing_form_select:
		'this type of field needs a form of its own, which Formidable Forms Pro makes',
	frm_entry_invalid_id: `${NOT_THERE} entry with this id or key`,
	frm_entry_not_markable:
		'only a submitted entry can go to spam, not a draft or a part of another entry',
	frm_style_invalid_id: `${NOT_THERE} style with this id`,
	frm_form_action_invalid_id: `${NOT_THERE} action with this id`,
	frm_form_actions_invalid_type: 'the site does not know this type of action',
	frm_payment_not_found: `${NOT_THERE} payment with this id`,
	frm_subscription_not_found: `${NOT_THERE} subscription with this id`,
	frm_payment_refund_failed:
		'the payment service did not confirm the refund. Look at the payment there',
	frm_subscription_cancel_failed:
		'the payment service did not confirm it. Look at the subscription there',
};
const SWITCH =
	'"Enable AI access" in WordPress under Formidable > Global Settings > MCP';

/** Formidable makes a form first and then its fields, one by one. */
const halfMade = (id: string, code: Raw) =>
	id === 'forms.create' && /^frm_.*field/.test(String(code));

// The body of a failed reply can be anything.
function problem(status: number, body: Raw, id: string): Problem {
	const { code } = Object(body);
	if (halfMade(id, code))
		return {
			code,
			text: 'a field was refused. The form is there already, with the fields before it. Find it with forms.list, then add the others or delete it',
		};
	const own = Object.hasOwn(SAYS, String(code)) ? SAYS[code] : undefined;
	const text =
		status >= 300 && status < 400
			? 'the site sends calls on to another address. Use the exact address it opens at, with or without www'
			: status === 401
				? 'WordPress did not accept the credentials. They are a username and an application password of that user'
				: status === 403
					? 'the WordPress user may not do this in Formidable. An administrator sets the rights under Formidable > Global Settings > Permissions. An application password made inside Formidable does not work here, only one from Users > Profile'
					: status === 404 && code === undefined
						? 'there is no WordPress at this address. The permalinks of the site must not be set to Plain'
						: undefined;
	return { code, text: own ?? text };
}

/** Reads take everything under the name input in the address, changes in the body. */
function wrapped(route: Route, args: Args) {
	if (route.body) return { route, args: { input: args } };
	const given = Object.entries(args).filter(([, value]) => value !== undefined);
	// WordPress refuses a read without any input.
	const sent = given.length
		? given.map(([name, value]) => [`input[${name}]`, value] as const)
		: [['input[]', ''] as const];
	return {
		route: { ...route, query: sent.map(([name]) => name) },
		args: Object.fromEntries(
			sent.map(([name, value]) => [name.replace('[]', ''), value]),
		),
	};
}

/** Looks something up at the site. Undefined when the site does not have it. */
async function find(id: Id, target: Target, path: string, fields?: string) {
	const route: Route = {
		method: 'GET',
		path: `/wp-json/wp-abilities/v1/${path}`,
		query: ['_fields'],
		mixed: true,
		riskLevel: 'read',
		description: '',
	};
	try {
		return Object(await run(id, route, target, { _fields: fields }, problem));
	} catch (error) {
		if (error instanceof ApiError && error.status === 404) return undefined;
		throw error;
	}
}

/** What an ability needs when the site has Formidable and lets AI assistants in, but does not have it. */
const NEEDS: readonly [RegExp, string][] = [
	[
		/^(stats|applications)\./,
		'Formidable Forms Pro, with a license that has not run out',
	],
	[
		/^views\./,
		'the Formidable Views add-on, 5.13 or later, and Formidable Forms Pro with a license that has not run out',
	],
	[/^(entries\.markSpam|site\.)/, 'Formidable Forms 7.1 or later'],
	[/^/, 'a newer version of Formidable Forms'],
];

/** WordPress says the same for a missing plugin, an old one, one with AI access off and a missing add-on. */
async function whyMissing(id: Id, target: Target) {
	const needs = `the site needs ${NEEDS.find(([ids]) => ids.test(id))?.[1]} for this`;
	// Since 7.1 this one is always there. It also finds out whether the password is right.
	const state = await find(
		id,
		target,
		'abilities/formidable-forms/get-ai-status/run',
	);
	if (state)
		return state.enabled === false
			? `AI access is switched off on the site. Turn on ${SWITCH}`
			: needs;
	return (await find(id, target, 'categories/formidable-forms'))
		? needs
		: `the site needs Formidable Forms 7.0 or later. When it has that, turn on ${SWITCH}`;
}

const HIDDEN = '(hidden)';

/** Formidable stores switches as 1 and 0. */
const digits = (values: Raw) =>
	values &&
	Object.fromEntries(
		Object.entries(Object(values)).map(([name, value]) => [
			name,
			typeof value === 'boolean' ? Number(value) : value,
		]),
	);

function field({ placeholder, field_options, ...rest }: Args): Args {
	if (placeholder === undefined) return { ...rest, field_options };
	return { ...rest, field_options: { ...Object(field_options), placeholder } };
}

function action(args: Args, site: Site): Args {
	const { id, form_id, type, post_title, post_status, ...content } = args;
	const { other_settings, ...own } = content;
	// formActions.get hides the path of an address. Saved back, the action would send there no more.
	if (JSON.stringify(other_settings ?? '').includes(HIDDEN))
		throw site.fail(
			`a setting holds "${HIDDEN}", which stands for what is not shown. Leave that setting out to keep it`,
		);
	const post_content = { ...Object(other_settings), ...Object(digits(own)) };
	return {
		id,
		form_id,
		type,
		post_title,
		post_status,
		post_content: Object.values(post_content).some(
			(value) => value !== undefined,
		)
			? post_content
			: undefined,
	};
}

const STATUS: Record<string, number> = { submitted: 0, draft: 1, spam: 4 };

type Site = {
	ask: (id: Id, input: Args) => Promise<Raw>;
	/** Whether the site offers this input. Formidable takes one it does not have without a word. */
	offers: (ability: string, input: string) => Promise<boolean>;
	fail: (text: string) => Error;
};

/** What each ability gets, where that is not what was given. */
const PREPARE: Partial<
	Record<Id, (args: Args, site: Site) => Args | Promise<Args>>
> = {
	'forms.getHtml': (args) => ({ ...args, return: 'html' }),
	'forms.create': ({ options, fields, ...rest }) => ({
		...rest,
		options: digits(options),
		fields: Array.isArray(fields) ? fields.map(field) : undefined,
	}),
	'forms.update': ({ options, ...rest }) => ({
		...Object(digits(rest)),
		options: digits(options),
	}),
	'forms.trash': (args) => ({ ...args, status: 'trash' }),
	'fields.create': field,
	'fields.update': field,
	'entries.list': async ({ status, ...rest }, site) => {
		if (
			rest.search !== undefined &&
			!(await site.offers('list-entries', 'search'))
		)
			throw site.fail(
				'the site needs Formidable Forms Pro to search in entries',
			);
		return { ...rest, is_draft: STATUS[String(status)] };
	},
	'formActions.create': action,
	'formActions.update': action,
	'styles.update': async (args, site) => {
		// Formidable stores a setting it does not have, and nothing changes.
		const { post_content } = Object(
			await site.ask('styles.get', { id: args.id }),
		);
		const strange = Object.keys(Object(args.post_content)).find(
			(name) => !Object.hasOwn(Object(post_content), name),
		);
		if (strange !== undefined)
			throw site.fail(
				'the style does not have one of these settings. styles.get shows the ones it has',
			);
		return args;
	},
	'stats.get': ({ field_ids, ...rest }) => ({
		...rest,
		field_id: Array.isArray(field_ids) ? field_ids.join(',') : undefined,
	}),
	'views.create': (args) => ({ ...args, status: 'private' }),
};

/** An action of an add-on can hold a login, and an address that works like a password. */
function withoutSecrets(row: Args): Args {
	const { post_content } = row;
	if (!post_content || typeof post_content !== 'object') return row;
	const own = row.type === 'email' || row.type === 'on_submit';
	const open = Object.entries(post_content)
		.filter(([name]) => !SECRET.test(name))
		.map(([name, value]) => [
			name,
			own || OPEN.has(name) ? value : plain(name, value),
		]);
	return { ...row, post_content: Object.fromEntries(open) };
}
const SECRET =
	/(^|_)(key|auth|authorization|bearer|pass|password|secret|token|credentials?|headers?)$/i;
/** Every type of action has these: when it runs. */
const OPEN = new Set(['event', 'conditions']);
/** A setting of an add-on. What is inside a group of them is unknown, a login for example, so it is not shown. */
function plain(name: string, value: Raw) {
	if (value && typeof value === 'object') return HIDDEN;
	return /(^|_)url$/i.test(name) ? host(value) : value;
}
/** The path is always hidden, so it does not matter how a parser would read it. */
function host(value: Raw) {
	if (typeof value !== 'string' || !value) return value;
	return URL.canParse(value) ? `${new URL(value).origin}/${HIDDEN}` : HIDDEN;
}

function tidyRow(id: Id, reply: Raw): Raw {
	// Anything else is refused by the schema of the reply.
	if (!reply || typeof reply !== 'object' || Array.isArray(reply)) return reply;
	const row: Args = { ...reply };
	if (id.startsWith('formActions.')) return withoutSecrets(row);
	// WordPress writes this address for a web page.
	if (typeof row.link === 'string')
		row.link = row.link.replace(/&(?:#038|amp);/g, '&');
	return row;
}

/** The name each list goes by, and what Formidable sorts it by unless told otherwise. */
const LISTS: Partial<Record<Id, readonly [string, string?, string?]>> = {
	'forms.list': ['forms', 'created_at', 'desc'],
	'fields.list': ['fields', 'field_order'],
	'entries.list': ['entries', 'created_at', 'desc'],
	'formActions.list': ['form_actions', 'id'],
	'styles.list': ['styles', 'name'],
	'payments.list': ['payments', 'created_at', 'desc'],
	'subscriptions.list': ['subscriptions', 'created_at', 'desc'],
	'applications.list': ['applications'],
	'views.list': ['views'],
};
const compare = (a: Raw, b: Raw) =>
	typeof a === 'number' && typeof b === 'number'
		? a - b
		: String(a ?? '').localeCompare(String(b ?? ''));

/** Formidable gives lists as objects with ids for names. JavaScript sorts those by number, so the order is made again. */
function tidy(id: Id, reply: Raw, args: Args): Raw {
	const [name, by, direction] = LISTS[id] ?? [];
	if (!name) return tidyRow(id, reply);
	if (!reply || typeof reply !== 'object') return reply;
	const rows = Object.values(reply).map((row) => tidyRow(id, row));
	if (by && !Array.isArray(reply)) {
		const key = String(args.order_by ?? by);
		const sign = (args.order ?? direction) === 'desc' ? -1 : 1;
		rows.sort((a, b) => {
			const [x, y] = [Object(a), Object(b)];
			return sign * (compare(x[key], y[key]) || compare(x.id, y.id));
		});
	}
	return { [name]: rows };
}

export async function send(resolved: string, id: Id, args: Args): Promise<Raw> {
	const { siteUrl, username, key } = JSON.parse(resolved);
	const target = siteTarget(siteUrl, username, key);
	const fail = (text: string) => notSent(`Formidable Forms ${id}: ${text}.`);
	const ask = async (ability: Id, input: Args) => {
		const call = wrapped(routes[ability], input);
		let code: Raw;
		try {
			return await run(id, call.route, target, call.args, (status, body) => {
				code = Object(body).code;
				return problem(status, body, id);
			});
		} catch (error) {
			// The form is there already. A status would say that nothing ran.
			if (halfMade(id, code)) throw new Error(Object(error).message);
			if (code !== 'rest_ability_not_found') throw error;
			const why = await whyMissing(id, target).catch((reason) => {
				// A wrong password shows only here. When it stays unknown, the first refusal has to do.
				throw reason instanceof ApiError && reason.status < 500
					? reason
					: error;
			});
			throw fail(why);
		}
	};
	const offers = async (ability: string, input: string) => {
		const found = await find(
			id,
			target,
			`abilities/formidable-forms/${ability}`,
			'input_schema',
		);
		// Without the ability the call itself finds out why.
		return (
			!found ||
			Object.hasOwn(Object(Object(found.input_schema).properties), input)
		);
	};
	const ready = async () =>
		(await PREPARE[id]?.(args, { ask, offers, fail })) ?? args;
	const reads = routes[id].riskLevel === 'read';
	const work = async () => {
		const input = await (reads ? ready() : before(ready));
		return tidy(id, await ask(id, input), args);
	};
	if (reads) return work();
	// Formidable reads a form, a field, an action or a style, changes it and saves it whole. Two at once undo each other.
	return inTurn(JSON.stringify([target.base, id.split('.')[0]]), work);
}
