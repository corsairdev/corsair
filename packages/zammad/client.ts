import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(/\/+$/, '')
			.replace(/\/(api(\/v1)?|desktop(\/.*)?|mobile(\/.*)?)$/, '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

// What the server says in words, and what it means here.
// https://github.com/zammad/zammad/tree/stable/app/controllers/application_controller
const SAYS: readonly [says: RegExp, meaning: string, status?: number][] = [
	// It answers 403 to a request without a sign-in, and 401 to a wrong token.
	[/^Authentication required$/, 'the access token was not accepted', 401],
	[
		/^API token access disabled!$/,
		'access with tokens is turned off in this Zammad, under System > API',
	],
	[
		/^Maintenance mode enabled!$/,
		'this Zammad is in maintenance mode, and only administrators can use it',
	],
	[
		/^Not authorized$/,
		'the user or the permissions of this access token do not allow this, or cannot see this record',
	],
	[
		/^No lookup value found for '\w+'/,
		'there is no record with that name. Names have to match exactly',
	],
	[/^No value found for '\w+' with id/, 'there is no record with that id'],
	[
		/^Can't delete, object has references\.$/,
		'other records still use this one',
	],
	[
		/already (exists|used)|has already been taken/i,
		'there is one like this already',
	],
	[
		/^Sending an email without a valid recipient is not possible\.$/,
		'an email needs a valid address to go to',
	],
	[
		/^This group has no email address configured for outgoing communication\.$/,
		'this group has no email address to send from',
	],
	[/^This scheduler is already running\.$/, 'this job is running already'],
	[
		/^At least one user needs to have admin permissions\.$/,
		'this would leave Zammad without an administrator',
	],
	[/^Agent limit exceeded/, 'the plan of this Zammad allows no more agents'],
	[
		/^Macro group restrictions do not cover all tickets$/,
		'this macro is not for the group of every ticket, so none was changed',
	],
];

// The body of a failed reply can be anything.
function problem(
	status: number,
	body: unknown,
	id: string,
): Problem & { status?: number } {
	const { error, ticket_id } = Object(body);
	const says = typeof error === 'string' ? error : '';
	if (id === 'tickets.summarize' && status === 200)
		return { text: 'the AI provider of this Zammad could not make a summary' };
	// A change of several tickets names the one that stopped it.
	if (error === true && ['string', 'number'].includes(typeof ticket_id))
		return {
			text: `ticket ${/^\d+$/.test(String(ticket_id)) ? ticket_id : ''} could not be changed, so none was`,
		};
	const known = SAYS.find(([text]) => text.test(says));
	// Such as: Missing required value for field 'title'!
	const field =
		/(?:field|param|parameter|attribute|found for) '([a-z0-9_]+)'/i.exec(
			says,
		)?.[1];
	return {
		status: known?.[2],
		text: known?.[1],
		fields: field ? [field] : [],
	};
}

const refusal = (id: string, why: string) =>
	new Error(`Zammad ${id}: ${why} Nothing was changed.`);

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { baseUrl, key, oauth } = JSON.parse(resolved);
	const target = {
		base: `${server(baseUrl)}/api/v1`,
		headers: { Authorization: oauth ? `Bearer ${key}` : `Token token=${key}` },
		secrets: [key],
	};
	const route: Route = routes[id];
	const values = await prepare(id, args);
	let status: number | undefined;
	try {
		const reply = await run(id, route, target, values, (code, body) => {
			const found = problem(code, body, id);
			status = found.status;
			return found;
		});
		return finish(id, reply);
	} catch (error) {
		if (!(error instanceof ApiError) || !status || status === error.status)
			throw error;
		throw new ApiError(
			{ method: route.method, url: id },
			{
				url: id,
				ok: false,
				status,
				statusText: 'Request failed',
				body: undefined,
			},
			error.message.replace(`(${error.status})`, `(${status})`),
		);
	}
}

const MB = 1024 * 1024;
/** Zammad takes files as base64 inside the JSON. */
async function attached(id: string, files: unknown) {
	if (files === undefined) return {};
	const attachments = [];
	let size = 0;
	// The input schema holds a list of files here.
	for (const file of files as FileInput[]) {
		const {
			bytes,
			contentType,
			file: named,
		} = await resolveFileInput(file, {
			maxBytes: 20 * MB,
			httpsOnly: true,
		});
		size += bytes.byteLength;
		if (size > 20 * MB)
			throw refusal(id, 'the files are larger than 20 MB together.');
		attachments.push({
			filename: named.name,
			data: Buffer.from(bytes).toString('base64'),
			'mime-type': contentType,
		});
	}
	return { attachments };
}
const listed = (value: unknown, separator: string) =>
	Array.isArray(value) ? value.join(separator) : undefined;

// Names Zammad has a meaning for. An own field cannot have one of these, and
// passing one on would do what another operation is there for.
const OWN =
	/^(id|number|title|name|(updated|created)_(at|by)|article\w*|articles|customer|owner|group|groups|organization|organizations|roles|state|priority|type|note|tags|links|mentions|macro|shared_draft\w*|checklist\w*|subscribe|screen|preferences|pending_time|time_unit|\w+_(escalation_at|in_min)|escalation_at|last_\w+_at|last_login|first_response_at|close_at|create_article_\w+|ticket_time_accounting|ai_\w+|login|login_failed|password|email|active|verified|vip|firstname|lastname|image|image_source|source|web|phone|fax|mobile|department|street|zip|city|country|address|out_of_office\w*|invite|signup|permissions|tokens|authorizations|members|secondary_members|shared|sharing_mode|domain|domain_assignment|tickets|expand|all|full|page|per_page|limit|form_id)$/;
function own(id: string, value: unknown): Loose {
	// The input schema holds an object of own fields here.
	const fields = Object(value) as Loose;
	for (const name of Object.keys(fields))
		if (
			!/^[a-z][a-z0-9_]*$/.test(name) ||
			/_ids?$/.test(name) ||
			OWN.test(name)
		)
			throw refusal(
				id,
				'custom_fields only takes your own fields, by the internal name that objects.list shows.',
			);
	return fields;
}

const MASK = '**********';
const SECRETS = ['signature_token', 'bearer_token', 'basic_auth_password'];

async function prepare(id: string, given: Loose): Promise<Loose> {
	const { custom_fields, attachments, translations, ...args } = given;
	const files = await attached(id, attachments);
	const [group, verb = ''] = id.split('.');
	switch (id) {
		case 'tickets.create': {
			const { customer_email, tags, article, ...ticket } = args;
			// The input schema holds the first entry here.
			const { attachments: first, ...entry } = article as Loose;
			return {
				...own(id, custom_fields),
				...ticket,
				// Zammad finds the user with this address, or adds one.
				...(customer_email ? { customer_id: `guess:${customer_email}` } : {}),
				tags: listed(tags, ','),
				article: {
					type: 'note',
					sender: 'Agent',
					internal: false,
					...entry,
					...(await attached(id, first)),
				},
			};
		}
		case 'tickets.createWithEmail': {
			const { customer_email, cc, body, content_type, tags, ...ticket } = args;
			return {
				...ticket,
				customer_id: `guess:${customer_email}`,
				tags: listed(tags, ','),
				article: {
					type: 'email',
					sender: 'Agent',
					internal: false,
					to: customer_email,
					cc: listed(cc, ', '),
					subject: ticket.title,
					body,
					content_type,
					...files,
				},
			};
		}
		case 'articles.addNote':
		case 'articles.addPublic':
			return {
				type: 'note',
				sender: 'Agent',
				...args,
				...files,
				internal: id === 'articles.addNote',
			};
		case 'articles.sendEmail':
			return {
				...args,
				...files,
				type: 'email',
				sender: 'Agent',
				internal: false,
				to: listed(args.to, ', '),
				cc: listed(args.cc, ', '),
			};
		case 'articles.sendMessage':
			return { ...args, sender: 'Agent', internal: false };
		case 'users.invite':
			return { ...args, invite: true };
		// Older servers let the members of a new organization see each other's tickets.
		case 'organizations.create':
			return { ...own(id, custom_fields), ...args, shared: false };
		case 'knowledgeBase.setPermissions':
		case 'kbCategories.setPermissions': {
			const { permissions, ...rest } = args;
			return { ...rest, permissions_dialog: { permissions } };
		}
	}
	if (group === 'webhooks' && route(id) !== 'read') {
		refuseHidden(args.endpoint);
		if (SECRETS.some((name) => args[name] === MASK))
			throw refusal(
				id,
				`${MASK} stands for a secret this plugin does not show.`,
			);
	}
	if (group === 'calendars') refuseHidden(args.ical_url);
	if (group === 'kbCategories' && verb.startsWith('reorder'))
		return { ...args, sorting_mode: 'manual' };
	if (Array.isArray(translations))
		return {
			...args,
			translations_attributes: translations.map(({ body, ...rest }) =>
				body === undefined ? rest : { ...rest, content_attributes: { body } },
			),
		};
	return { ...own(id, custom_fields), ...args };
}
const route = (id: string) => routes[id as keyof typeof routes].riskLevel;

// Some replies hold whole database rows of people or channels.
const HIDDEN = [
	'password',
	'token',
	'access_token',
	'refresh_token',
	'client_secret',
];
/** Leaves out logins and keys. Text people wrote stays as it is. */
function clean(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(clean);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !HIDDEN.includes(name))
			.map(([name, item]) => [
				name,
				SECRETS.includes(name) && item ? MASK : clean(item),
			]),
	);
}
/** Saved addresses can carry a key of their own. */
function closed(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(closed);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			['endpoint', 'ical_url'].includes(name) ? hidden(item) : closed(item),
		]),
	);
}

/** A reply is checked by the schema of its operation, after this. */
function finish(id: string, reply: unknown): unknown {
	if (/\.(getAttachment|getRawEmail)$/.test(id)) return reply;
	// A merge that did not happen comes with a good status.
	if (id === 'tickets.merge' && Object(reply).result !== 'success')
		throw refusal(
			id,
			Object(reply).result === 'failed'
				? 'there is no such ticket. The one that goes away is given by id, and the one that stays by number.'
				: 'the answer does not say that the tickets were merged.',
		);
	const shown = clean(reply);
	return /^(webhooks|calendars|auditLogs)\./.test(id) ? closed(shown) : shown;
}
