import { routes } from './endpoints/routes';
import { inTurn, siteTarget } from './site';
import type { Problem, Raw, Target } from './transport';
import { before, notSent, run } from './transport';

type Id = keyof typeof routes;
// Arguments are typed per operation; here they are looked up by name.
type Args = Record<string, Raw>;

const NO_FORM = 'there is no form with this id';
const NO_CALCULATION = 'the form has no calculation with this name';
const SAYS: Record<string, string> = {
	rest_no_route:
		'the site does not have the Abilities API. It needs WordPress 6.9 or later',
	rest_ability_not_found:
		'the site needs Ninja Forms 3.14 or later for this, and it has to be switched on',
	form_not_found: NO_FORM,
	not_found: NO_FORM,
	duplication_failed: 'the form could not be copied',
	field_order_unverified:
		'the field was not added, because the form changed at the same time. Close the form builder and try again',
	unsupported_setting: 'this type of action does not have one of these values',
	dangerous_formula: 'the formula has a word Ninja Forms does not take',
};
/** Ninja Forms also refuses with status 200 and a sentence. These are the ones that can come up here. */
const SENTENCES: readonly [RegExp, string][] = [
	[/^Form with ID \d+ not found/, NO_FORM],
	[/^Submission with ID \d+ not found/, 'there is no submission with this id'],
	[
		/^Calculation with name .* already exists/,
		'the form already has a calculation with this name',
	],
	[/^(Calculation ".*" not found|No calculations found)/, NO_CALCULATION],
	[
		/^(No page titled|Post with ID \d+ not found)/,
		'there is no such page or post',
	],
	[/^You do not have permission/, 'the WordPress user may not edit this page'],
	[/^Failed to import/, 'the text is not an exported form'],
];

// The body of a failed reply can be anything.
function problem(status: number, body: Raw): Problem {
	const { code, message, data } = Object(body);
	const own = Object.hasOwn(SAYS, String(code)) ? SAYS[code] : undefined;
	const said = SENTENCES.find(([words]) => words.test(String(message)));
	const text =
		status >= 300 && status < 400
			? 'the site sends calls on to another address. Use the exact address it opens at, with or without www. Its permalinks must not be set to Plain'
			: status === 401
				? 'WordPress did not accept the credentials. They are a username and an application password of that user'
				: status === 403
					? 'the WordPress user may not do this in Ninja Forms. Most of it needs an administrator'
					: status === 404 && code === undefined
						? 'there is no WordPress at this address. The permalinks of the site must not be set to Plain'
						: undefined;
	return { code, text: own ?? said?.[1] ?? text, fields: [Object(data).field] };
}

/** For a form that does not exist, Ninja Forms builds an answer without a title, which WordPress then rejects. */
const formProblem = (status: number, body: Raw): Problem =>
	Object(body).code === 'ability_invalid_output'
		? { ...problem(status, body), text: NO_FORM }
		: problem(status, body);

/** Removing a field with answers is refused until their number is given. */
function removeProblem(status: number, body: Raw): Problem {
	const { code, message } = Object(body);
	const count = /DATA FROM (\d+) SUBMISSIONS/.exec(String(message))?.[1];
	if (code !== 'invalid_confirmation' || !count) return problem(status, body);
	return {
		code,
		text: `nothing was removed. ${count} submissions hold an answer to this field and would lose it for good. Save them with submissions.export, then give answers_to_delete ${count}`,
	};
}

// A reply that has passed no schema yet; rows that are missing become an empty list.
const rows = (value: Raw) => (Array.isArray(value) ? value : []);

type Site = {
	/** Runs one ability and gives back its answer. */
	// The reply has passed no schema yet.
	ask: (id: Id, input: Args) => Promise<Record<string, Raw>>;
	/** Stops when the site keeps AI assistants away from this ability. */
	may: (id: Id) => Promise<void>;
	fail: (text: string) => Error;
};

/** The row with this id, or a refusal. The id has passed the schema for whole numbers. */
function pick(site: Site, list: Raw, id: Raw, kind: string) {
	const found = rows(list).find((row) => String(Object(row).id) === String(id));
	if (!found) throw site.fail(`the form has no ${kind} with the id ${id}`);
	return Object(found);
}

/**
 * Ninja Forms takes changes for a form that does not exist and for a field or an action of another form,
 * which moves them there. It answers with success each time. So the form is read first.
 */
async function lookUp(site: Site, form_id: Raw, parts: Args = {}) {
	const { form } = await site.ask('forms.get', {
		form_id,
		include_fields: false,
		include_actions: false,
		include_calculations: false,
		...parts,
	});
	// Without this, a change would go out for a form that nobody has seen.
	if (Object(form).id == null)
		throw site.fail('the form could not be read. Nothing was changed');
	return Object(form);
}

/** An unknown type would become a text field without a word. */
async function knowTypes(site: Site, fields: Raw) {
	const { field_types } = await site.ask('fields.listTypes', {});
	const known = new Set(rows(field_types).map((row) => Object(row).name));
	const strange = rows(fields).findIndex(({ type }) => !known.has(type));
	// Its choices are pictures, and no ability can set those.
	if (rows(fields).some(({ type }) => type === 'listimage'))
		throw site.fail(
			'a field of the type listimage needs pictures. Add it in the form builder of Ninja Forms',
		);
	if (strange >= 0)
		throw site.fail(
			`this site does not have this type of field${rows(fields).length > 1 ? ` (field ${strange + 1})` : ''}. fields.listTypes shows the ones it has`,
		);
}

/** Ninja Forms stores a new list of choices as it comes, and gives back no more of the old one than this. */
function keepNumbers(site: Site, stored: Raw, given: Raw) {
	const counted = new Set(
		rows(stored)
			.filter(({ calc }) => calc !== undefined && calc !== '')
			.map(({ value }) => value),
	);
	const lost = rows(given).findIndex(
		({ value, calc }) => calc === undefined && counted.has(value),
	);
	if (lost >= 0)
		throw site.fail(
			`choice ${lost + 1} counts in calculations, and its number would be lost. Give calc with it, as forms.get shows it, or an empty calc to take it away`,
		);
}

/** WordPress takes one level of backslashes out of a page or an answer it saves. */
const slashed = (value: Raw): Raw =>
	Array.isArray(value)
		? value.map(slashed)
		: typeof value === 'string'
			? value.replaceAll('\\', '\\\\')
			: value;

/** Under the name default_value a 0 and the HTML of an html field get lost. */
const field = ({ default_value, ...rest }: Args): Args => ({
	...rest,
	default: default_value,
});

/** Without a format, and with plain text, Ninja Forms sends these emails empty. */
const format = (email: Raw) => (email ? 'html' : undefined);
const flag = (value: Raw) => (value === undefined ? undefined : Number(value));

function step({ type, label, active, subject, message, ...rest }: Args): Args {
	const settings = {
		...rest,
		email_subject: subject,
		email_message: message,
		email_format: format(type === 'email'),
	};
	return { type, label, active, settings };
}

/** An exported form as Ninja Forms imports it in its own admin area, so without a public link. */
function readForm(site: Site, content: Raw): Args {
	let form: Args;
	try {
		form = Object(JSON.parse(String(content).replace(/^\uFEFF/, '')));
	} catch {
		form = {};
	}
	const { settings, fields, actions } = form;
	if (
		!Object(settings).title ||
		!Array.isArray(fields) ||
		!Array.isArray(actions)
	)
		throw site.fail(
			'the content is not an exported form. It is the whole text of a .nff file, with settings, fields and actions',
		);
	const {
		public_link: _,
		public_link_key: _key,
		allow_public_link: _allow,
		...kept
	} = Object(settings);
	// JSON.stringify writes every character as itself, so this sees them all.
	const file_content = JSON.stringify({ ...form, settings: kept });
	return { file_content, decode_utf8: isEncodedTwice(file_content) };
}

/** Ninja Forms writes each byte of a letter such as é as a letter of its own. Text from elsewhere is not like that. */
function isEncodedTwice(text: string) {
	if (/[^\u0000-\u00ff]/.test(text)) return false;
	try {
		new TextDecoder('utf-8', { fatal: true }).decode(
			Buffer.from(text, 'latin1'),
		);
		return true;
	} catch {
		return false;
	}
}

const answers = (site: Site, fields: Raw, given: Raw) => {
	for (const id of Object.keys(Object(given))) pick(site, fields, id, 'field');
};

/** What each ability gets, after what has to be true for it was checked. Abilities that check everything themselves are not here. */
const PREPARE: Partial<
	Record<Id, (args: Args, site: Site) => Args | Promise<Args>>
> = {
	'forms.create': async ({ fields, actions, ...rest }, site) => {
		if (fields) await knowTypes(site, fields);
		return {
			...rest,
			fields: fields && rows(fields).map(field),
			actions: actions && rows(actions).map(step),
		};
	},
	'forms.import': ({ content }, site) => readForm(site, content),
	'fields.add': async (args, site) => {
		await knowTypes(site, [args]);
		await lookUp(site, args.form_id);
		return field(args);
	},
	'fields.update': async (args, site) => {
		const form = await lookUp(site, args.form_id, { include_fields: true });
		const { type, settings } = pick(site, form.fields, args.field_id, 'field');
		if (!args.options) return args;
		if (!String(type).startsWith('list'))
			throw site.fail('only a list field has options');
		if (type === 'listimage' || type === 'listcountry')
			throw site.fail(
				type === 'listimage'
					? 'the choices of this field are pictures. Change them in the form builder of Ninja Forms'
					: 'this field always shows the countries that Ninja Forms knows',
			);
		keepNumbers(site, Object(settings).options, args.options);
		return args;
	},
	'fields.reorder': async ({ form_id, field_ids }, site) => {
		const { fields } = await lookUp(site, form_id, { include_fields: true });
		const order = rows(field_ids).map(String);
		for (const id of order) pick(site, fields, id, 'field');
		const left = rows(fields).filter((row) => !order.includes(String(row.id)));
		if (left.length)
			throw site.fail(
				`give all fields of the form. Missing: ${left.map((row) => Number(row.id)).join(', ')}`,
			);
		return {
			form_id,
			field_order: Object.fromEntries(
				order.map((id, index) => [id, index + 1]),
			),
		};
	},
	'fields.remove': async ({ form_id, field_id, answers_to_delete }, site) => {
		const form = await lookUp(site, form_id, { include_fields: true });
		const { label } = pick(site, form.fields, field_id, 'field');
		return {
			form_id,
			field_id,
			// Otherwise Ninja Forms first leaves a file with the answers in the uploads folder of the site.
			// Saving them is up to the caller, and the description says so.
			export_completed: true,
			user_confirmation_phrase:
				answers_to_delete &&
				`DELETE ${label ?? ''} DATA FROM ${answers_to_delete} SUBMISSIONS`,
		};
	},
	'actions.add': async (args, site) => {
		const form = await lookUp(site, args.form_id, { include_actions: true });
		if (
			args.type === 'save' &&
			rows(form.actions).some((row) => row.type === 'save')
		)
			throw site.fail(
				'the form already has an action that stores submissions. A second one would store each of them twice',
			);
		return {
			...args,
			active: flag(args.active),
			email_format: format(args.type === 'email'),
		};
	},
	'actions.update': async (args, site) => {
		const form = await lookUp(site, args.form_id, { include_actions: true });
		pick(site, form.actions, args.action_id, 'action');
		return {
			...args,
			active: flag(args.active),
			email_format: format(args.message),
		};
	},
	'actions.delete': async (args, site) => {
		const form = await lookUp(site, args.form_id, { include_actions: true });
		pick(site, form.actions, args.action_id, 'action');
		return args;
	},
	'submissions.list': async (args, site) => {
		const form = await lookUp(site, args.form_id, {
			include_fields: Boolean(args.where),
		});
		answers(site, form.fields, args.where);
		return args;
	},
	'submissions.getAnswers': (args) => ({ ...args, include_labels: true }),
	'submissions.update': async (args, site) => {
		const { submission_id, field_values } = args;
		// Only the number of its form is needed, but the answers come with it.
		await site.may('submissions.get');
		const { submission } = await site.ask('submissions.get', { submission_id });
		const form = await lookUp(site, Object(submission).form_id, {
			include_fields: true,
		});
		answers(site, form.fields, field_values);
		return {
			submission_id,
			field_values: Object.fromEntries(
				Object.entries(Object(field_values)).map(([id, value]) => [
					id,
					slashed(value),
				]),
			),
		};
	},
	'submissions.trash': (args) => ({ ...args, permanent: false }),
	'submissions.delete': (args) => ({ ...args, permanent: true }),
	'pages.embedForm': async (args, site) => {
		const { block_index, embed_method = 'block', ...rest } = args;
		// This one is stored beside the page. The others save the whole page again.
		if (embed_method === 'metabox') return { ...rest, embed_method };
		const { form_id, post_id } = args;
		const page = await site.ask('pages.find', { form_id, post_id });
		if (typeof page.post_content !== 'string')
			throw site.fail('the page could not be read. Nothing was changed');
		if (page.post_content.includes('\\'))
			throw site.fail(
				'the page holds a backslash, which Ninja Forms would take out, and that breaks some blocks. Use embed_method metabox, or add the form in WordPress',
			);
		if (block_index === undefined) return { ...rest, embed_method };
		// Ninja Forms puts the form at the end when it does not find the block.
		if (!rows(page.content_blocks).some((row) => row.index === block_index))
			throw site.fail(
				`the page has no block with the index ${block_index}. pages.find shows the ones it has`,
			);
		// Next to a block, every block is written anew, with backslashes for these signs.
		const settings = [...page.post_content.matchAll(/<!--\s+wp:([^]*?)-->/g)];
		if (settings.some(([, text]) => /[&<>]|--/.test(String(text))))
			throw site.fail(
				'the settings of a block on this page hold a sign such as & or <, which Ninja Forms would damage when it puts a form next to a block. Use the placement at_beginning or at_end, or embed_method metabox',
			);
		return {
			...rest,
			embed_method,
			placement_reference: `block_${block_index}`,
		};
	},
	'pages.create': async (args, site) => {
		const { form_id, post_title, post_type, embed_method = 'block' } = args;
		// With a title that is taken, Ninja Forms would change that page.
		const taken = await site
			.ask('pages.find', { form_id, post_title, post_type })
			.catch((error: Error) => {
				if (error.message.includes('there is no such page')) return undefined;
				throw error;
			});
		if (taken)
			throw site.fail(
				`there already is a page or post with this title, with the id ${Number(taken.post_id)}. Use pages.embedForm for it, or another title`,
			);
		return { ...args, embed_method, confirm_create: true };
	},
	'settings.update': (args) => ({ settings: args }),
};
/** These answer for a form that does not exist as if it were empty, or change something for it. */
const NEEDS_FORM = new Set<Id>([
	'forms.update',
	'forms.duplicate',
	'forms.delete',
	'actions.list',
	'calculations.list',
	'calculations.update',
	'calculations.delete',
	'submissions.export',
]);

const OPEN_SETTINGS = new Set([
	'version',
	'date_format',
	'currency',
	'currency_symbol',
	'opinionated_styles',
	'recaptcha_site_key',
	'recaptcha_site_key_3',
	'recaptcha_theme',
	'recaptcha_lang',
	'hcaptcha_site_key',
	'hcaptcha_theme',
	'hcaptcha_size',
	'turnstile_site_key',
	'turnstile_theme',
	'turnstile_size',
]);

// The reply has passed no schema yet.
function tidy(id: Id, reply: Record<string, Raw>): Raw {
	if (id === 'settings.get') {
		// The whole list holds secret keys, and add-ons keep theirs in it too.
		const { settings, settings_by_group: _, ...rest } = reply;
		const open = Object.entries(Object(settings)).filter(([name]) =>
			OPEN_SETTINGS.has(name),
		);
		return { ...rest, settings: Object.fromEntries(open) };
	}
	if (id === 'fields.remove') {
		// It says that a backup was made. That is only what we told it, see export_completed.
		const { message: _, ...rest } = reply;
		return rest;
	}
	// forms.get shows the settings of a form; here they would come with every style of every form.
	if (id === 'forms.list' && Array.isArray(reply.forms))
		return {
			...reply,
			forms: reply.forms.map((row) => {
				const { settings: _, ...rest } = Object(row);
				return rest;
			}),
		};
	return reply;
}

/**
 * An administrator can switch an ability off for AI assistants, and Ninja Forms does so itself for deleting
 * a form and for changing or deleting a submission. WordPress still runs it when it is called, so ask first.
 */
async function allowed(
	id: Id,
	target: Target,
	name: string,
	fail: Site['fail'],
) {
	const path = routes[id].path.replace(/\/run$/, '');
	const reply = await run(
		id,
		{
			method: 'GET',
			path,
			query: ['_fields'],
			riskLevel: 'read',
			description: '',
		},
		target,
		{ _fields: 'meta' },
		problem,
	);
	if (Object(Object(Object(reply).meta).mcp).public !== true)
		throw fail(
			`${name}is switched off for AI assistants on the site. An administrator can allow it, see https://ninjaforms.com/docs/abilities-api/`,
		);
}

export async function send(resolved: string, id: Id, args: Args): Promise<Raw> {
	const { siteUrl, username, key } = JSON.parse(resolved);
	const target = siteTarget(siteUrl, username, key);
	const { riskLevel } = routes[id];
	const site: Site = {
		ask: async (ability, input) =>
			Object(
				await run(
					id,
					routes[ability],
					target,
					{ input },
					ability === 'forms.get'
						? formProblem
						: ability === 'fields.remove'
							? removeProblem
							: problem,
				),
			),
		may: (ability) =>
			allowed(ability, target, `this needs ${ability}, which `, site.fail),
		fail: (text) => notSent(`Ninja Forms ${id}: ${text}.`),
	};
	const ready = async () => {
		if (riskLevel !== 'read' || id.startsWith('submissions.'))
			await allowed(id, target, 'this ', site.fail);
		if (NEEDS_FORM.has(id)) await lookUp(site, args.form_id);
		return (await PREPARE[id]?.(args, site)) ?? args;
	};
	const work = async () => {
		const input = await (riskLevel === 'read' ? ready() : before(ready));
		return tidy(id, await site.ask(id, input));
	};
	if (riskLevel === 'read') return work();
	// Two changes of one form at once undo each other, and so do two of one page.
	const [group] = id.split('.');
	const turn = (name: Raw, next: () => Promise<Raw>) =>
		inTurn(JSON.stringify([target.base, name]), next);
	const changed = args.form_id === undefined ? group : Number(args.form_id);
	return group === 'pages'
		? turn(group, () => turn(changed, work))
		: turn(changed, work);
}
