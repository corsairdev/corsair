import { ApiError } from 'corsair/http';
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
			.replace(
				/\/(api(\/schema(\/view)?)?|dashboard|accounts\/login|(documents|view|usersgroups|settings|trash)(\/.*)?)$/,
				'',
			)
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

// What the server says in words, and what it means here.
// https://github.com/paperless-ngx/paperless-ngx/tree/main/src/documents
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[/^Invalid token\.$/, 'the API token was not accepted'],
	[
		/^(Insufficient permissions|You do not have permission)/,
		'the user of this token does not have the permission, or does not own the record',
	],
	[
		/^Invalid version in "Accept" header/,
		'this server is older than Paperless-ngx 3.0',
	],
	[/^Invalid page\.$/, 'there is no such page'],
	[
		/don't exist or were specified twice/,
		'an id does not exist, or is given twice',
	],
	[/unique constraint|already exists/i, 'there is one like this already'],
	[/^Unable to connect to server/, 'the mail server did not take the login'],
	[
		/^Error emailing documents/,
		'the server could not send the email. Its log has the reason',
	],
	[
		/^AI is required for this feature$/,
		'the AI features of this server are turned off',
	],
];

const NAMES = /^[a-z][a-z0-9_]{0,60}$/;
// The body of a failed reply can be anything.
function problem(status: number, body: unknown, id: string): Problem {
	if (id === 'mailAccounts.test' && status >= 500)
		return { text: 'the mail server could not be reached' };
	const data = Object(body);
	const texts = [
		body,
		data.detail,
		data.error,
		data.non_field_errors,
		...Object.values(data),
	]
		.flat()
		.filter((value) => typeof value === 'string');
	return {
		text: SAYS.find(([says]) => texts.some((value) => says.test(value)))?.[1],
		fields:
			Array.isArray(body) || typeof body === 'string'
				? []
				: Object.keys(data).filter(
						(name) =>
							NAMES.test(name) &&
							!['detail', 'error', 'non_field_errors'].includes(name),
					),
	};
}

type Id = keyof typeof routes;
/** Reads something before a change. */
// Each reply has its own shape. What reads one here checks it first.
type Look = (id: Id, args: Loose) => Promise<unknown>;

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	const ask = (name: Id, given: Loose) => {
		const route: Route = routes[name];
		return run(
			name,
			route,
			{
				base: `${server(baseUrl)}/api`,
				headers: {
					Authorization: `Token ${key}`,
					// Without a version the server answers as an older one would.
					...(route.reply ? {} : { Accept: 'application/json; version=10' }),
				},
				secrets: [key],
			},
			given,
			problem,
		);
	};
	const ready = prepare(id, args);
	await check(id, ready, async (name, given) =>
		ask(name, given).catch((error: Error) => {
			const words = `${id} was not sent: it first has to read from the server, and that did not work. ${error.message}`;
			if (!(error instanceof ApiError)) throw new Error(words);
			// The status and the wait stay, so a 429 can be tried again.
			const { request, url, status, statusText, retryAfter } = error;
			throw new ApiError(
				request,
				{ url, ok: false, status, statusText, body: undefined },
				words,
				{ retryAfter },
			);
		}),
	);
	return finish(id, await ask(id, ready));
}

/** All pages of a list. */
async function all(look: Look, id: Id) {
	const found: Loose[] = [];
	for (let page = 1; page <= 100; page++) {
		const { results, next } = Object(await look(id, { page, page_size: 100 }));
		if (!Array.isArray(results)) break;
		found.push(...results);
		if (!next) return found;
	}
	throw new Error(
		`Nothing was changed: the answer to ${id} could not be read to the end.`,
	);
}

// What a trigger loses when one of these records is deleted. The server then takes
// it for a trigger without that filter, which fits every document.
// https://github.com/paperless-ngx/paperless-ngx/blob/v3.6.3/src/documents/matching.py
const FILTERS: Partial<Record<Id, readonly string[]>> = {
	'tags.delete': [
		'filter_has_tags',
		'filter_has_all_tags',
		'filter_has_not_tags',
	],
	'correspondents.delete': [
		'filter_has_correspondent',
		'filter_has_any_correspondents',
		'filter_has_not_correspondents',
	],
	'documentTypes.delete': [
		'filter_has_document_type',
		'filter_has_any_document_types',
		'filter_has_not_document_types',
	],
	'storagePaths.delete': [
		'filter_has_storage_path',
		'filter_has_any_storage_paths',
		'filter_has_not_storage_paths',
	],
	'mailRules.delete': ['filter_mailrule'],
	'mailAccounts.delete': ['filter_mailrule'],
};

/** A tag and all tags under it, which are deleted with it. */
// A tag from a reply that has passed no schema yet, with others of any depth inside.
function family(tag: unknown): string[] {
	const { id, children } = Object(tag);
	return [
		String(id),
		...(Array.isArray(children) ? children : []).flatMap(family),
	];
}

/** Which ids go with this delete. */
async function leaving(id: Id, args: Loose, look: Look) {
	if (id === 'tags.delete') {
		const ids = new Set(family(await look('tags.get', { id: args.id })));
		return (used: string) => ids.has(used);
	}
	if (id === 'mailAccounts.delete') {
		// A rule this user cannot see may belong to this mailbox too.
		const others = new Set(
			(await all(look, 'mailRules.list'))
				.filter(({ account }) => String(account) !== String(args.id))
				.map((rule) => String(rule.id)),
		);
		return (used: string) => !others.has(used);
	}
	return (used: string) => used === String(args.id);
}

// Read from replies and arguments by name, so the type is only known after this check.
const list = (value: unknown) => (Array.isArray(value) ? value : []);
// Read from replies and arguments by name, so the type is only known after this check.
const text = (value: unknown) => typeof value === 'string' && value !== '';

/** Whether a trigger takes every document: it is not started by hand and has no filter the server looks at for its type. */
function open(trigger: Loose) {
	const type = Number(trigger.type);
	if (type === 5) return false;
	const names = (name: string) =>
		text(trigger[name]) && !/^\*+$/.test(String(trigger[name]));
	if (names('filter_filename')) return false;
	if (type === 1) return !names('filter_path') && !trigger.filter_mailrule;
	return !(
		(Number(trigger.matching_algorithm ?? 0) > 0 && text(trigger.match)) ||
		text(trigger.filter_custom_field_query) ||
		Object.entries(trigger).some(
			([name, value]) =>
				name.startsWith('filter_has_') &&
				(Array.isArray(value) ? value.length > 0 : Boolean(value)),
		)
	);
}

/** Refuses a change that would turn a workflow loose on every document. */
async function check(id: Id, args: Loose, look: Look) {
	const filters = FILTERS[id];
	if (filters) {
		const goes = await leaving(id, args, look);
		const flows = await all(look, 'workflows.list');
		const hit = flows.filter((flow) => {
			const triggers = list(flow.triggers);
			// A workflow always has a trigger, and a trigger always names its filters.
			if (
				!triggers.length ||
				triggers.some((one) => !filters.some((name) => name in Object(one)))
			)
				throw new Error(
					`${id} was not sent: a workflow has a form this plugin does not know, so it cannot tell whether it depends on this.`,
				);
			return triggers.some((one) =>
				filters.some((name) =>
					[one[name]].flat().some((used) => used != null && goes(String(used))),
				),
			);
		});
		if (hit.length)
			throw new Error(
				`${id} was not sent: ${hit.length === 1 ? 'workflow' : 'workflows'} ${hit.map((flow) => Number(flow.id)).join(', ')} filters on this. Without that filter it would run on every document. Change or delete it first, with workflows.update or workflows.delete.`,
			);
		return;
	}
	if (id !== 'workflows.create' && id !== 'workflows.update') return;
	let { triggers, actions } = args;
	// Switched on, a workflow runs with the parts it has.
	if (!triggers && !actions && args.enabled !== true) return;
	const now =
		triggers && actions
			? {}
			: Object(await look('workflows.get', { id: args.id }));
	triggers ??= parts(now.triggers);
	actions ??= parts(now.actions);
	const wide = list(triggers).some(open);
	if (wide && list(actions).some(({ type }) => [3, 6].includes(Number(type))))
		throw new Error(
			`${id} was not sent: this workflow would send an email about every document, or move every document to the trash. Give each trigger a filter, such as filter_has_tags or filter_filename.`,
		);
}

/** The parts a workflow has now. What cannot be read is not the same as none. */
// Read from a reply, which has passed no schema yet.
function parts(value: unknown): Loose[] {
	if (
		Array.isArray(value) &&
		value.every((one) => Number(Object(one).type) > 0)
	)
		return value;
	throw new Error(
		'workflows.update was not sent: the triggers or actions this workflow has now could not be read. Nothing was changed.',
	);
}

/** Lists of ids have to be numbers. An id that is no number never becomes "none". */
// Ids are text or numbers here, by the input schema.
function number(value: unknown): number | null | undefined {
	if (value === undefined || value === null) return value;
	if (!/^[1-9]\d{0,14}$/.test(String(value))) throw new Error('Invalid id');
	return Number(value);
}
// Read from a reply, which has passed no schema yet.
const numbers = (value: unknown) =>
	Array.isArray(value) ? value.map(number) : undefined;

/** Values by the id of their field. */
// Arguments are looked up by name here. The input schema has checked this one.
function byField(fields: unknown) {
	// The input schema holds a list of fields with a value here.
	const list = fields as { field: unknown; value: unknown }[];
	const values = Object.fromEntries(
		list.map(({ field, value }) => [String(number(field)), value]),
	);
	if (Object.keys(values).length < list.length)
		throw new Error('A custom field is given twice');
	return values;
}

/** Only the lists that are given are sent, because an empty one takes everyone off. */
function grants(args: Loose) {
	const given = (kind: string) =>
		Object.fromEntries(
			['users', 'groups']
				.filter((who) => args[`${kind}_${who}`] !== undefined)
				.map((who) => [who, numbers(args[`${kind}_${who}`])]),
		);
	return Object.fromEntries(
		['view', 'change']
			.map((kind) => [kind, given(kind)] as const)
			.filter(([, who]) => Object.keys(who).length),
	);
}

// The ids are sent on as the input schema has checked them.
const bulk = (method: string, documents: unknown, parameters: Loose) => ({
	documents: numbers(documents),
	method,
	parameters,
});

/** A document without its id is of no use, so that field is always asked for. */
const withId = (args: Loose): Loose =>
	Array.isArray(args.fields)
		? { ...args, fields: [...new Set(['id', ...args.fields])] }
		: args;

function prepare(id: Id, args: Loose): Loose {
	const { documents, ...rest } = args;
	switch (id) {
		case 'documents.search':
			return withId({ truncate_content: true, ...args });
		case 'documents.get':
			return withId(args);
		case 'documents.setCorrespondent':
			return bulk('set_correspondent', documents, {
				correspondent: number(args.correspondent),
			});
		case 'documents.setDocumentType':
			return bulk('set_document_type', documents, {
				document_type: number(args.document_type),
			});
		case 'documents.setStoragePath':
			return bulk('set_storage_path', documents, {
				storage_path: number(args.storage_path),
			});
		case 'documents.modifyTags':
			return bulk('modify_tags', documents, {
				add_tags: numbers(args.add_tags) ?? [],
				remove_tags: numbers(args.remove_tags) ?? [],
			});
		case 'documents.setCustomFields':
			return bulk('modify_custom_fields', documents, {
				add_custom_fields: byField(args.fields),
				remove_custom_fields: [],
			});
		case 'documents.removeCustomFields':
			return bulk('modify_custom_fields', documents, {
				add_custom_fields: [],
				remove_custom_fields: numbers(args.fields),
			});
		case 'documents.setPermissions':
			return bulk('set_permissions', documents, {
				set_permissions: grants(args),
				owner: number(args.owner),
				merge: args.merge,
			});
		case 'documents.runWorkflow':
			return bulk('run_workflow', documents, {
				workflow: number(args.workflow),
				filter_documents: args.filter_documents,
			});
		case 'permissions.setForObjects':
			return {
				object_type: args.object_type,
				objects: numbers(args.objects),
				operation: 'set_permissions',
				owner: number(args.owner),
				permissions: grants(args),
				merge: args.merge,
			};
		case 'documents.merge':
			return { ...args, delete_originals: false };
		case 'documents.editPdf':
		case 'documents.removePassword':
			return { ...args, delete_original: false };
		case 'documents.email':
			// The input schema holds a list of addresses here.
			return { ...args, addresses: (args.addresses as string[]).join(',') };
		case 'documents.upload': {
			const { fields, ...upload } = args;
			return {
				...upload,
				custom_fields:
					fields === undefined ? undefined : JSON.stringify(byField(fields)),
			};
		}
		case 'trash.restore':
			return { documents, action: 'restore' };
		case 'trash.delete':
			return { documents, action: 'empty' };
		case 'trash.empty':
			return { action: 'empty' };
		case 'mailRules.deleteProcessedMail':
			return { mail_ids: numbers(args.mail_ids) };
		case 'customFields.create':
		case 'customFields.update':
			return customField(rest);
		case 'workflows.create':
		case 'workflows.update':
			return workflow(args);
	}
	// The server shows a password as stars and would take them as a new one.
	if (id.startsWith('mailAccounts.') && /^\*+$/.test(String(args.password)))
		throw new Error('Give the whole password, or leave it out.');
	return args;
}

function customField({ select_options, default_currency, ...args }: Loose) {
	const extra = {
		...(Array.isArray(select_options) && {
			select_options: select_options.map((option) =>
				typeof option === 'string' ? { label: option } : option,
			),
		}),
		...(default_currency !== undefined && { default_currency }),
	};
	return Object.keys(extra).length ? { ...args, extra_data: extra } : args;
}

/** The parts go without their ids: an id of another workflow would change that one. */
function workflow({ triggers, actions, ...args }: Loose) {
	// A search is nested to any depth: texts, numbers, lists and groups.
	const part = (value: unknown): unknown => {
		if (!value || typeof value !== 'object') return value;
		const { id: _, ...fields } = value as Loose;
		return fields;
	};
	return {
		...args,
		triggers: Array.isArray(triggers) ? triggers.map(part) : undefined,
		actions: Array.isArray(actions)
			? actions.map((action) => {
					const { webhook, passwords } = action;
					refuseHidden(
						webhook?.url,
						webhook?.headers,
						webhook?.params,
						webhook?.body,
						passwords,
					);
					return {
						...Object(part(action)),
						email: part(action.email),
						webhook: part(webhook),
					};
				})
			: undefined,
	};
}

const LOGINS = /^(profile|users|mailAccounts|search)\./;
const FLOWS = /^(workflows|search)\./;
// Read from a reply, which has passed no schema yet.
const marks = (value: unknown) =>
	value && typeof value === 'object' && !Array.isArray(value)
		? Object.fromEntries(Object.keys(value).map((name) => [name, '[set]']))
		: value && '[set]';

/** Leaves out logins, and the keys a workflow sends to other services. */
// A reply is checked by the schema of its operation, after this.
function finish(id: string, value: unknown): unknown {
	if (!LOGINS.test(id) && !FLOWS.test(id)) return value;
	if (Array.isArray(value)) return value.map((item) => finish(id, item));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!LOGINS.test(id) || !['password', 'auth_token'].includes(name),
			)
			.map(([name, item]) => {
				if (FLOWS.test(id) && name === 'webhook' && item)
					return [
						name,
						{
							...item,
							url: hidden(item.url),
							headers: marks(item.headers),
							params: marks(item.params),
							...(item.body && { body: '[set]' }),
						},
					];
				if (FLOWS.test(id) && name === 'passwords' && item)
					return [
						name,
						Array.isArray(item) ? item.map(() => '[set]') : '[set]',
					];
				return [name, finish(id, item)];
			}),
	);
}
