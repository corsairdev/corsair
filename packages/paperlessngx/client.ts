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

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { baseUrl, key } = JSON.parse(resolved);
	const route: Route = routes[id];
	return finish(
		id,
		await run(
			id,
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
			prepare(id, args),
			problem,
		),
	);
}

/** Lists of ids have to be numbers. An id that is no number never becomes "none". */
// Ids are text or numbers here, by the input schema.
function number(value: unknown): number | null | undefined {
	if (value === undefined || value === null) return value;
	if (!/^[1-9]\d{0,14}$/.test(String(value))) throw new Error('Invalid id');
	return Number(value);
}
const numbers = (value: unknown) =>
	Array.isArray(value) ? value.map(number) : undefined;

/** Values by the id of their field. */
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

function prepare(id: string, args: Loose): Loose {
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
