import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import type { Raw } from './hide';
import {
	HIDDEN,
	hide,
	hideAddress,
	hideText,
	refuseMarks,
	secretName,
} from './hide';
import type { Problem, Route } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without the page they were on. */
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
	// Some servers live under a path; what follows it is a page.
	return (
		url.origin +
		(/^((?:\/(?!(?:web|api)(?:\/|$))[\w.-]+)*)(?:\/(?:web|api)(?:\/|$)|\/?$)/.exec(
			url.pathname,
		)?.[1] ?? '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;
type Id = keyof typeof routes;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/^Organization not found/i,
		'there is no such organization, or this version of OpenObserve does not have this',
	],
	[
		/stream name is empty|only select/i,
		'the SQL has to be a SELECT from a stream',
	],
	[
		/stream not found|^Stream \S+ not found/i,
		'there is no such stream, see streams.list',
	],
	[
		/must include _timestamp/,
		'the SQL of a scheduled pipeline has to give _timestamp, such as MAX(_timestamp) AS _timestamp',
	],
	[
		/SELECT \*/,
		'the SQL of an alert has to name its columns, SELECT * is refused',
	],
	[/^Error# SQL error|ParserError|sql parse/i, 'the SQL is not right'],
	[
		/parenthesis|promql|unexpected (token|character)|invalid (label|expression)/i,
		'the PromQL query is not right',
	],
	[
		/destination \S+ not found/i,
		'there is no such destination, see alertDestinations.list',
	],
	[
		/template \S+ (not found|does not exist)/i,
		'there is no such template, see alertTemplates.list',
	],
	[
		/prebuilt template/i,
		'a template that comes with OpenObserve cannot be changed, make one of your own',
	],
	[
		/not a valid content template/i,
		'only a template of kind content can be tested, such as prebuilt_default',
	],
	[
		/folder that cannot be found|folder not found/i,
		'there is no such folder, see folders.list',
	],
	[/folder contains/i, 'there is still something in this folder'],
	[/is used by|is in use|referenced by|dependenc/i, 'something still uses it'],
	[/already exists?/i, 'there is one with this name already'],
	[/no changes to update/i, 'it is like this already'],
	[/not_firing|not firing/i, 'this alert does not fire at the moment'],
	[
		/^password must be/i,
		'the password needs 8 to 128 characters, with a small letter, a capital, a digit and a special character',
	],
	[
		/custom roles not allowed/i,
		'this edition of OpenObserve has the role admin only',
	],
	[
		/changed since|conflict/i,
		'someone else changed it at the same moment, read it again',
	],
	[
		/zero (minute|hour)|full hour|whole day/i,
		'the times have to be on a full hour, or on 00:00 UTC for streams that keep whole days',
	],
	[
		/cron/i,
		'the schedule is not right, write six fields that start with seconds',
	],
	[/smtp/i, 'the server has no mail set up'],
	[
		/chrome|report server/i,
		'the server has nothing set up to make reports with',
	],
	[
		/not found|does not exist/i,
		'there is no such record, or this user cannot see it',
	],
];

// The body has passed no schema. Only names of fields are repeated from it.
function problem(_status: number, body: Raw): Problem {
	const { message, error, hint, code } = Object(body) as Loose;
	const says = String(message || error || code || '').slice(0, 2000);
	const unknown = /^unknown (field|function) '([\w.]{1,64})'/.exec(says);
	if (unknown) {
		const known = /^valid fields: ([\w.]{1,64}(?:, [\w.]{1,64})*)/.exec(
			String(hint ?? ''),
		)?.[1];
		return {
			text:
				`the query names an unknown ${unknown[1]}` +
				(known
					? `, the fields are ${known.split(', ').slice(0, 40).join(', ')}`
					: ''),
			fields: [unknown[2]],
		};
	}
	const vrl = /error\[E\d+\][\s\S]{0,200}?:(\d{1,6}):(\d{1,6})\n/.exec(says);
	if (vrl)
		return {
			text: `the VRL code is not right at line ${vrl[1]}, column ${vrl[2]}`,
		};
	return {
		text: SAYS.find(([words]) => words.test(says))?.[1],
		...(Number(code) > 1000 && { code }),
	};
}

/** The labels of a metric. OpenObserve saves the names in small letters, and of two that are then the same it keeps one. */
function labelsOf(labels: Raw): Loose {
	const seen = new Set<string>();
	for (const name of Object.keys(Object(labels))) {
		const saved = name.toLowerCase();
		if (/^(?:value|exemplars|_timestamp|__(?:name|type|hash)__)$/.test(saved))
			throw new Error(
				`OpenObserve uses ${saved} for something else, so a label cannot be called ${name}. Nothing was sent.`,
			);
		if (seen.has(saved))
			throw new Error(
				`Two labels would be saved as ${saved}, and one of them lost. Nothing was sent.`,
			);
		seen.add(saved);
	}
	return Object(labels);
}

/** Code can be saved as base64. When there is a secret in it, all of it is hidden. */
function codeText(value: string) {
	const text = Buffer.from(value, 'base64').toString('utf8');
	const plain = Buffer.from(text).toString('base64') === value ? text : value;
	return hideText(plain, undefined, true) === plain ? value : HIDDEN;
}

/** Hides the value of a condition on a secret column, and secrets in code that is saved as base64. */
function conditionsOf(value: Raw): Raw {
	if (Array.isArray(value)) return value.map(conditionsOf);
	if (!value || typeof value !== 'object') return value;
	const secret =
		'value' in value && secretName(String(Object(value).column ?? ''));
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			secret && name === 'value'
				? HIDDEN
				: name === 'vrl_function' && typeof item === 'string'
					? codeText(item)
					: conditionsOf(item),
		]),
	);
}

/** What holds data of the customer. A field called function is text there, no code. */
const DATA = /^(?:keyValues|metrics|traces|search|logs|functions\.test)\b/;

/** Only the named fields of a record. */
// Replies have passed no schema yet, so anything can come in.
function pick(value: Raw, fields: readonly string[]): Loose {
	return Object.fromEntries(
		Object.entries(Object(value)).filter(
			([name, item]) => fields.includes(name) && item !== null,
		),
	);
}

const list = (value: Raw, what: string): Loose[] => {
	if (!Array.isArray(value)) throw new Error(`The ${what} could not be read.`);
	return value.map((item) => Object(item));
};

/** A dashboard comes in a field that is named after its version. */
function content(reply: Raw): Loose {
	const { version } = Object(reply);
	const inner = Object(reply)[`v${version}`];
	if (!inner || typeof inner !== 'object')
		throw new Error('The dashboard could not be read.');
	return inner;
}

const PLACE = ['folder_id', 'folder_name'];

function dashboard(reply: Raw, short = false): Loose {
	const { dashboardId, tabs, ...rest } = content(reply);
	return {
		dashboard_id: dashboardId,
		...pick(reply, PLACE),
		...(short
			? pick(rest, ['title', 'description', 'owner', 'created'])
			: rest),
		tabs: short
			? list(tabs ?? [], 'tabs').map((tab) => ({
					...pick(tab, ['tabId', 'name']),
					panels: list(tab.panels ?? [], 'panels').map((panel) =>
						pick(panel, ['id', 'title', 'type']),
					),
				}))
			: tabs,
	};
}

/** What a destination sends along can all be secret, and its address, too. */
const covered = (value: Raw, plain?: string) =>
	Object.fromEntries(
		Object.entries(Object(value)).map(([name, item]) => [
			name,
			name === plain ? item : HIDDEN,
		]),
	);
const destination = (value: Raw): Loose => {
	const { url, headers, metadata, previous_webhook, ...rest } = Object(value);
	return {
		...Object(hide(rest)),
		...(url && { url: hideAddress(String(url), true) }),
		...(headers && { headers: covered(headers) }),
		...(metadata && { metadata: covered(metadata, 'render_format') }),
		...(previous_webhook && {
			previous_webhook: destination(previous_webhook),
		}),
	};
};

const alert = (value: Raw): Loose => {
	const { id, ...rest } = Object(value);
	return { alert_id: id, ...rest };
};

// What the settings of the server hold beyond these is for its own pages, tokens among them.
const CONFIG = [
	'version',
	'commit_hash',
	'build_date',
	'build_type',
	'timestamp_column',
	'sql_mode_manual_trigger',
	'data_retention_days',
	'extended_data_retention_days',
	'default_functions',
	'max_query_range',
	'min_auto_refresh_interval',
	'default_fts_keys',
	'default_secondary_index_fields',
	'rbac_enabled',
	'sso_enabled',
	'ingestion_url',
	'quota_page_enabled',
	'telemetry_enabled',
	'report_server_enabled',
	'smtp_enabled',
];

const SETTINGS = [
	'scrape_interval',
	'trace_id_field_name',
	'span_id_field_name',
	'enable_streaming_search',
	'min_auto_refresh_interval',
	'max_series_per_query',
	'usage_stream_enabled',
	'data_retention',
];

/** The reply, with its secrets hidden. */
// The reply has passed no schema yet.
function show(id: Id, args: Loose, reply: Raw): Raw {
	switch (id) {
		case 'keyValues.get':
			// A number under a name such as tokens can be a count elsewhere, not here.
			return {
				value: hide(
					reply,
					/tokens$/i.test(String(args.key)) ? 'token' : String(args.key),
					true,
				),
			};
		// Names, which are no pairs of a name and its value.
		case 'keyValues.list':
			return hide(reply, 'names', true);
		case 'metrics.listLabels':
			return {
				...Object(reply),
				data: hide(Object(reply).data, 'names', true),
			};
		// The values of one label.
		case 'metrics.listLabelValues':
			return {
				...Object(reply),
				data: hide(Object(reply).data, String(args.label_name), true),
			};
		// The functions of the server itself, each with a signature.
		case 'search.listFunctions':
		// These are named after metrics, and a name such as tokens_total is no secret.
		case 'metrics.list':
		case 'metrics.getUsage':
		case 'streams.getDeletion':
		// The caller gave the values in this query.
		case 'alerts.previewSql':
			return reply;
		case 'search.listValues':
			return {
				...found(reply),
				hits: list(Object(reply).hits, 'values').map(({ field, values }) => ({
					field,
					values: list(values, 'values').map((item) => ({
						...item,
						zo_sql_key: hide(item.zo_sql_key, String(field), true),
					})),
				})),
			};
		case 'search.run':
		case 'search.around':
		case 'traces.list':
		case 'traces.get':
			return { ...found(reply), hits: hide(Object(reply).hits, '', true) };
		case 'alertDestinations.list':
			return list(reply, 'destinations').map(destination);
		case 'alertDestinations.get':
			return destination(reply);
		case 'enrichmentTables.listImports':
			return Object.fromEntries(
				Object.entries(Object(reply)).map(([table_name, jobs]) => [
					table_name,
					list(jobs, 'imports').map((job) => ({
						...Object(hide(job)),
						url: hideAddress(String(job.url ?? ''), true),
						// The reason repeats the address.
						...(typeof job.error_message === 'string' && {
							error_message: hideText(
								job.error_message.replace(
									/\b[a-z][a-z0-9+.-]{0,30}:\/\/[^\s"'<>()]+/gi,
									(address) => hideAddress(address, true),
								),
							),
						}),
					})),
				]),
			);
	}
	return hide(conditionsOf(shape(id, reply)), '', DATA.test(id));
}

const found = (reply: Raw) =>
	pick(reply, [
		'total',
		'from',
		'size',
		'is_partial',
		'function_error',
		'took',
		'scan_records',
		'new_start_time',
		'new_end_time',
		'has_more',
		'next_after',
	]);

// The reply has passed no schema yet.
function shape(id: Id, reply: Raw): Raw {
	switch (id) {
		case 'keyValues.set':
			return { message: 'Saved' };
		case 'keyValues.delete':
		case 'dashboards.deleteAnnotations':
			return { message: 'Deleted' };
		case 'alerts.get':
		case 'alerts.copy':
			return alert(reply);
		case 'dashboards.list':
			return {
				dashboards: list(Object(reply).dashboards, 'dashboards').map((item) =>
					dashboard(item, true),
				),
			};
		case 'dashboards.get':
		case 'dashboards.create':
		case 'dashboards.update':
			return dashboard(reply);
		case 'organizations.getSettings':
			return {
				data: pick(Object(reply).data, SETTINGS),
				...pick(reply, ['resolved_data_retention']),
			};
		case 'serviceAccounts.list':
			return {
				// The first letters of the token are of no use to anyone.
				data: list(Object(reply).data, 'service accounts').map(
					({ token: _, ...rest }) => rest,
				),
			};
		case 'organizations.getServerConfig':
			return pick(reply, CONFIG);
		case 'logs.add':
		case 'metrics.add': {
			const all = list(Object(reply).status, 'outcome');
			const count = (name: string) =>
				all.reduce((sum, item) => sum + (Number(item[name]) || 0), 0);
			if (!count('successful') || count('failed'))
				throw new Error(
					`OpenObserve took ${count('successful')} and refused ${count('failed')}. Those it took are saved: check them with search.run before you send the others again.`,
				);
			return { successful: count('successful') };
		}
	}
	return reply;
}

// What the server says when a change is done. It sends some refusals with a good status.
const SAID: Partial<Record<Id, string>> = {
	'alerts.create': 'Alert saved',
	'alerts.move': 'Alert moved',
	'alerts.update': 'Alert Updated',
	'alerts.delete': 'Alert deleted',
	'alerts.sendNow': 'Alert triggered',
	'folders.update': 'Folder updated',
	'folders.delete': 'Folder deleted',
	'reports.create': 'Report saved',
	'reports.move': 'Report moved',
	'reports.update': 'Report updated',
	'reports.delete': 'Report deleted',
	'reports.sendNow': 'Report triggered',
	'alertDestinations.create': 'Destination saved',
	'alertDestinations.update': 'Destination updated',
	'alertDestinations.delete': 'Alert destination deleted',
	'alertTemplates.create': 'Template saved',
	'alertTemplates.update': 'Template updated',
	'alertTemplates.delete': 'Template deleted',
	'dashboards.move': 'Dashboard moved',
	'dashboards.delete': 'Dashboard deleted',
	'enrichmentTables.importFromUrl': 'Enrichment table job created successfully',
	'functions.create': 'Function saved successfully',
	'functions.update': 'Function saved successfully',
	'functions.delete': 'Function deleted',
	'pipelines.create': 'Pipeline created successfully',
	'pipelines.update': 'Pipeline updated successfully',
	'pipelines.delete': 'Pipeline deleted successfully',
	'serviceAccounts.delete': 'User removed from organization',
	'streams.create': 'stream created',
	'streams.delete': 'stream deleted',
	'streams.deleteFields': 'fields deleted',
	'streams.updateSettings': '',
	'users.create': 'User saved successfully',
	'users.addExisting': 'User added to organization successfully',
	'users.update': 'User updated successfully',
	'users.remove': 'User removed from organization',
};

// The reply has passed no schema yet.
function done(id: Id, args: Loose, reply: Raw): boolean {
	const said = SAID[id];
	const answer = Object(reply) as Loose;
	if (said !== undefined) return answer.message === said;
	switch (id) {
		case 'alerts.setEnabled':
		case 'reports.setEnabled':
			return answer.enabled === args.enabled;
		case 'pipelines.setEnabled':
			return (
				answer.message ===
				`Pipeline successfully ${args.enabled ? 'enabled' : 'disabled'}`
			);
		case 'keyValues.set':
		case 'keyValues.delete':
		case 'dashboards.deleteAnnotations':
			return (
				reply === null || reply === undefined || reply === '' || reply === 'OK'
			);
		case 'dashboards.addAnnotations':
			return (
				Array.isArray(reply) &&
				reply.length === (args.annotations as Raw[]).length
			);
		case 'dashboards.addPanel':
			return typeof Object(answer.panel).id === 'string';
		case 'dashboards.updatePanel':
			return Object(answer.panel).id === args.panel_id;
		case 'dashboards.deletePanel':
			return answer.panelId === args.panel_id;
		case 'alertDestinations.sendTest':
			return answer.success === true;
		// Without a change it was already so.
		case 'alerts.acknowledge':
		case 'alerts.unacknowledge':
			return typeof answer.changed === 'boolean';
		case 'alerts.copy':
		case 'streams.deleteData':
			return Boolean(answer.id) && typeof answer.id === 'string';
		case 'folders.create':
			return typeof answer.folderId === 'string' && answer.name === args.name;
		case 'organizations.rename':
			return answer.name === args.new_name;
		case 'dashboards.create':
			return typeof content(reply).dashboardId === 'string';
		case 'dashboards.update':
			return content(reply).dashboardId === args.dashboard_id;
		case 'logs.add':
		case 'metrics.add':
			// show() counts what was taken.
			return Array.isArray(answer.status);
		case 'organizations.updateSettings':
			return answer.successful === 'true' || answer.successful === true;
	}
	return false;
}

/** Microseconds, with all six digits when the time has them. */
const micro = (time: Raw) => {
	const digits = /\.(\d+)/.exec(String(time))?.[1] ?? '';
	if (/[1-9]/.test(digits.slice(6)))
		throw new Error('OpenObserve keeps six digits of a second, and no more.');
	return (
		Date.parse(String(time)) * 1000 + Number(digits.slice(3, 6).padEnd(3, '0'))
	);
};
const TIMES = ['start_time', 'end_time', 'start', 'end', 'ran_from', 'ran_to'];
const MORE: Partial<Record<Id, Loose>> = {
	'search.listValues': { size: 10 },
	'search.around': { size: 10 },
	'search.listHistory': { limit: 50 },
	'metrics.list': { limit: 100 },
	'traces.list': { size: 20 },
	'traces.get': { size: 200 },
	'streams.list': { limit: 100 },
	'streams.get': { limit: 1000 },
	'alerts.list': { page_size: 100 },
	'alerts.listHistory': { size: 100 },
	'dashboards.list': { pageSize: 100 },
	'reports.listHistory': { size: 100 },
	'pipelines.listHistory': { size: 100 },
	// Without this the server also takes the function out of the pipelines that use it.
	'functions.delete': { force: false },
};
// Names on the server that differ from the ones here.
const RENAMED: Partial<Record<Id, Loose>> = {
	'alerts.setEnabled': { enabled: 'value' },
	'reports.setEnabled': { enabled: 'value' },
	'pipelines.setEnabled': { enabled: 'value' },
	'metrics.listSeries': { match: 'match[]' },
	'metrics.listLabels': { match: 'match[]' },
	'metrics.listLabelValues': { match: 'match[]' },
};

/** Simple conditions in the form the server keeps them in. */
const group = (conditions: Raw) => ({
	version: 2,
	conditions: {
		filterType: 'group',
		logicalOperator: 'AND',
		conditions: (conditions as Loose[]).map((item) => ({
			filterType: 'condition',
			...item,
			logicalOperator: 'AND',
		})),
	},
});

/** What an alert looks for. Parts of another kind of query do not stay behind. */
function lookFor(given: Raw, now: Raw = {}) {
	const { conditions, promql_condition, ...rest } = Object(given) as Loose;
	return {
		...Object(now),
		...rest,
		...(rest.type !== undefined &&
			rest.type !== Object(now).type && {
				sql: null,
				promql: null,
				promql_condition: null,
				conditions: null,
				aggregation: null,
				vrl_function: null,
				multi_time_range: null,
				...rest,
			}),
		...(conditions !== undefined && { conditions: group(conditions) }),
		...(promql_condition !== undefined && {
			promql_condition: {
				column: 'value',
				ignore_case: false,
				...Object(promql_condition),
			},
		}),
	};
}

const PARTS: Record<string, readonly string[]> = {
	sql: ['sql'],
	promql: ['promql', 'promql_condition'],
	custom: ['conditions'],
};
/** The server takes parts of another kind of query, and does nothing with them. */
function fitting(given: Raw, saved?: Raw) {
	const { type = saved, ...parts } = Object(given) as Loose;
	const odd = Object.keys(filled(parts)).find(
		(name) => !PARTS[String(type)]?.includes(name),
	);
	if (odd)
		throw new Error(
			`${odd} does nothing in an alert of type ${type}, so nothing was changed. Give type as well to make it another kind.`,
		);
}

function schedule(given: Raw, now: Raw = {}) {
	const when = Object(given) as Loose;
	return {
		...Object(now),
		...when,
		...(when.cron !== undefined && { frequency_type: 'cron' }),
		...(when.frequency !== undefined && {
			frequency_type: 'minutes',
			cron: '',
		}),
	};
}

const column = (name: string) => ({
	label: name,
	alias: name,
	column: name,
	color: null,
});

function queries(given: Raw) {
	return (given as Loose[]).map((item) => ({
		query: item.query,
		vrlFunctionQuery: '',
		customQuery: true,
		fields: {
			stream: item.stream,
			stream_type: item.stream_type ?? 'logs',
			x: ((item.x ?? []) as string[]).map(column),
			y: ((item.y ?? []) as string[]).map(column),
			z: [],
			breakdown: [],
			filter: { filterType: 'group', logicalOperator: 'AND', conditions: [] },
		},
		config: { promql_legend: item.legend ?? '' },
	}));
}

/** The fields of a panel, as the server names them. */
const panel = ({
	title,
	type,
	description,
	query_type,
	queries: asked,
	markdown,
}: Loose) =>
	filled({
		title,
		type,
		description,
		queryType: query_type,
		queries: asked === undefined ? undefined : queries(asked),
		markdownContent: markdown,
	});

const every = ({ type, interval, cron }: Loose) => ({
	type,
	interval: interval ?? 1,
	cron: cron ?? '',
	align_time: true,
});

/** The fields of a report, as the server names them. */
const report = ({ dashboards, emails, frequency, start, ...rest }: Loose) =>
	filled({
		...rest,
		dashboards: (dashboards as Loose[] | undefined)?.map(
			({ period, ...item }) => ({
				...item,
				variables: [],
				timerange: { type: 'relative', period, from: 0, to: 0 },
			}),
		),
		destinations: (emails as string[] | undefined)?.map((email) => ({ email })),
		frequency: frequency === undefined ? undefined : every(Object(frequency)),
		start: start === undefined ? undefined : micro(start),
	});

const filled = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, organization, email, key } = JSON.parse(resolved);
	refuseMarks(args);
	if (!/^[\w-]+$/.test(organization) || organization === 'v2')
		throw new Error(
			'The organization is its identifier: letters, digits, _ and -.',
		);
	const login = Buffer.from(`${email}:${key}`).toString('base64');
	const target = {
		base: `${server(baseUrl)}/api`,
		headers: { Authorization: `Basic ${login}` },
		secrets: [key, login, args.password].filter(
			(value) => typeof value === 'string',
		),
	};
	const call = async (
		name: Id,
		sent: Loose,
		headers: Record<string, string> = {},
	) => {
		const route: Route = table[name];
		const renamed = Object(RENAMED[name]) as Record<string, string>;
		const all: Loose = { ...MORE[name], ...sent };
		for (const field of route.query ?? [])
			if (
				TIMES.includes(field) &&
				all[field] !== undefined &&
				!name.startsWith('metrics.')
			)
				all[field] = micro(all[field]);
		for (const [mine, its] of Object.entries(renamed))
			all[its.replace('[]', '')] = all[mine];
		const reply = await run(
			id,
			{
				...route,
				path: route.path.replace('{org_id}', organization),
				query: [
					...(route.query ?? []).map((field) => renamed[field] ?? field),
					...Object.keys({
						...MORE[name],
						...pick(sent, ['hash', 'tabId', 'folder', 'type']),
					}).filter((field) => !route.query?.includes(field)),
				],
				// The server wants a body here, though nothing has to be in it.
				// It answers with nothing at all.
				...(name === 'dashboards.deleteAnnotations' && { empty: true }),
				...(name === 'alerts.unacknowledge' && {
					body: 'json' as const,
					whole: true,
				}),
			},
			{ ...target, headers: { ...target.headers, ...headers } },
			all,
			problem,
		);
		if (name === id && table[id].riskLevel !== 'read' && !done(id, args, reply))
			throw new Error(
				`OpenObserve ${id}: the server did not say that it is done. Check the outcome before retrying.`,
			);
		return reply;
	};
	const finish = async (sent: Loose, headers?: Record<string, string>) =>
		show(id, args, await call(id, sent, headers));
	/** Reads what is about to change, and makes sure that it is the right one. */
	const current = async (name: Id, sent: Loose, field: string, value: Raw) => {
		const record = Object(await call(name, sent)) as Loose;
		if (record[field] !== value)
			throw new Error('It could not be read, so nothing was changed.');
		return record;
	};
	const board = async () => {
		const now = await call('dashboards.get', {
			dashboard_id: args.dashboard_id,
		});
		const { hash } = Object(now);
		const inner = content(now);
		if (inner.dashboardId !== args.dashboard_id || typeof hash !== 'string')
			throw new Error(
				'The dashboard could not be read, so nothing was changed.',
			);
		return { hash, inner, version: Object(now).version };
	};
	/** A change needs the folder, and only the list names it. */
	const place = async (inner: Loose) => {
		const found = list(
			Object(
				await call('dashboards.list', { title: inner.title, pageSize: 1000 }),
			).dashboards,
			'dashboards',
		).find((item) => content(item).dashboardId === args.dashboard_id);
		if (typeof found?.folder_id !== 'string')
			throw new Error(
				'The folder of the dashboard was not found, so nothing was changed.',
			);
		return found.folder_id;
	};
	const stream = () =>
		current(
			'streams.get',
			{ stream_name: args.stream_name, type: args.type, limit: 10000 },
			'name',
			args.stream_name,
		);
	const own = (nodes: Raw) =>
		(nodes as Loose[]).map((node) => ({
			...node,
			// Data and queries stay within the organization of this connection.
			...(['stream', 'query'].includes(Object(node.data).node_type) && {
				data: { ...Object(node.data), org_id: organization },
			}),
		}));
	const source = (given: Raw) => ({ ...Object(given), org_id: organization });
	/** Reads again what a change was for. When that fails, the change itself can still be there. */
	const after = async <T>(read: () => Promise<T>) => {
		try {
			return await read();
		} catch (error) {
			throw new Error(
				`OpenObserve ${id}: the server said that it is done, but it could not be read again. Check the outcome before retrying. ${error instanceof Error ? error.message : ''}`.trim(),
			);
		}
	};
	/** The open source edition says yes to any role, and makes an admin. */
	const member = async () => {
		if (args.role !== undefined) {
			const roles = list(await call('users.listRoles', {}), 'roles').map(
				({ value }) => String(value),
			);
			if (!roles.includes(String(args.role)))
				throw new Error(
					`This server has the role ${roles.join(', ')} only, so nothing was changed.`,
				);
		}
		const reply = await finish(args);
		const now = await after(async () =>
			list(Object(await call('users.list', {})).data, 'members').find(
				(one) =>
					String(one.email).toLowerCase() === String(args.email).toLowerCase(),
			),
		);
		if (!now || (args.role !== undefined && now.role !== args.role))
			throw new Error(
				`OpenObserve ${id}: the server said yes, but ${now ? `the role is ${now.role}` : 'this person is no member'}. Check the outcome before retrying.`,
			);
		return reply;
	};
	switch (id) {
		case 'search.run':
		case 'search.describe': {
			const { type, start_time, end_time, ...query } = args;
			return finish({
				type: type ?? 'logs',
				body: {
					query: {
						...(id === 'search.run' && { from: 0, size: 100 }),
						...query,
						start_time: micro(start_time),
						end_time: micro(end_time),
					},
				},
			});
		}
		case 'logs.add':
			return finish({ stream_name: args.stream_name, body: args.records });
		case 'metrics.add':
			return finish({
				body: (args.points as Loose[]).map(
					({ name, type, value, time, labels }) => ({
						...labelsOf(labels),
						__name__: name,
						__type__: type,
						value,
						...(time !== undefined && { _timestamp: micro(time) }),
					}),
				),
			});
		case 'streams.create': {
			const { stream_name, type, fields, data_retention } = args;
			return finish({
				stream_name,
				type,
				body: { fields, settings: filled({ data_retention }) },
			});
		}
		case 'streams.deleteFields': {
			// The server says yes, too, for a stream or field that is not there.
			const known = list((await stream()).schema ?? [], 'fields').map(
				({ name }) => name,
			);
			const missing = (args.fields as string[]).find(
				(name) => !known.includes(name),
			);
			if (missing !== undefined)
				throw new Error(
					`The stream has no field ${missing}, so nothing was changed.`,
				);
			break;
		}
		case 'streams.deleteData': {
			const [start, end] = [micro(args.start), micro(args.end)];
			if (start >= end) throw new Error('start has to be before end.');
			const stats = Object((await stream()).stats) as Loose;
			// New data is not counted yet: then the stream itself says since when there is any.
			const first =
				Number(stats.doc_time_min) ||
				Number(stats.created_at) ||
				micro('2000-01-01T00:00:00Z');
			const last = Number(stats.doc_time_max) || Date.now() * 1000;
			if (start <= first && end >= last)
				throw new Error(
					'This range covers all data of the stream, so nothing was deleted. Use streams.delete to delete the stream, or give a shorter range.',
				);
			break;
		}
		case 'alerts.create': {
			const { folder, query_condition, trigger_condition, ...rest } = args;
			fitting(query_condition);
			const {
				id: alert_id,
				name,
				message,
			} = Object(
				await call(id, {
					folder,
					body: {
						...rest,
						query_condition: lookFor(query_condition),
						trigger_condition: schedule(trigger_condition),
					},
				}),
			) as Loose;
			return { alert_id, name, message };
		}
		case 'alerts.update': {
			const { alert_id, query_condition, trigger_condition, ...rest } = args;
			const now = await current('alerts.get', { alert_id }, 'id', alert_id);
			if (
				now.is_real_time === true &&
				Object(query_condition).type !== undefined &&
				Object(query_condition).type !== 'custom'
			)
				throw new Error(
					'An alert that checks each record needs type custom, so nothing was changed.',
				);
			fitting(query_condition, Object(now.query_condition).type);
			const { version } = now;
			return finish(
				{
					alert_id,
					body: {
						...now,
						...filled(rest),
						query_condition: lookFor(query_condition, now.query_condition),
						trigger_condition: schedule(
							trigger_condition,
							now.trigger_condition,
						),
					},
				},
				// When someone else saved it in between, the server refuses this one.
				version === undefined || version === null
					? {}
					: { 'If-Match': `"${version}"` },
			);
		}
		case 'alerts.previewSql': {
			const { conditions, ...rest } = args;
			return finish({
				body: {
					...rest,
					query_condition: { type: 'custom', conditions: group(conditions) },
				},
			});
		}
		case 'alerts.copy': {
			const copy = Object(await call(id, args)) as Loose;
			return pick(alert(copy), [
				'alert_id',
				'name',
				'enabled',
				'stream_name',
				'destinations',
			]);
		}
		case 'alertDestinations.create':
			return finish({
				body: { method: 'post', ...args, skip_tls_verify: false },
			});
		case 'alertDestinations.update': {
			const { destination_name, ...rest } = args;
			const now = await current(
				'alertDestinations.get',
				{ destination_name },
				'name',
				destination_name,
			);
			if (now.type !== 'http' && now.type !== 'email')
				throw new Error(
					'Only destinations of type http and email can be changed here, so nothing was changed.',
				);
			const mail = now.type === 'email';
			if (mail ? args.url || args.headers || args.method : args.emails)
				throw new Error(
					`This destination is of type ${now.type}, so nothing was changed. Make a new one for the other type.`,
				);
			if (
				args.url !== undefined &&
				new URL(String(args.url)).origin !== new URL(String(now.url)).origin
			) {
				if (
					args.headers === undefined &&
					Object.keys(Object(now.headers)).length
				)
					throw new Error(
						'The address is on another server, which would get the headers of the old one, so nothing was changed. Give headers as well, {} for none.',
					);
				if (
					Object.keys(Object(now.metadata)).some(
						(name) => name !== 'render_format',
					) ||
					now.skip_tls_verify === true
				)
					throw new Error(
						'The address is on another server, which would get the metadata of the old one, such as a routing key, or go without a check of its certificate. Nothing was changed. Make a new destination.',
					);
			}
			return finish({ destination_name, body: { ...now, ...filled(rest) } });
		}
		case 'alertTemplates.create':
			return finish({ body: { title: '', ...args } });
		case 'alertTemplates.update': {
			const { template_name, ...rest } = args;
			const now = await current(
				'alertTemplates.get',
				{ template_name },
				'name',
				template_name,
			);
			if (args.title !== undefined && now.type !== 'email')
				throw new Error(
					'Only a template of type email has a title, so nothing was changed.',
				);
			return finish({ template_name, body: { ...now, ...filled(rest) } });
		}
		case 'dashboards.create': {
			const { folder, title, description, tabs } = args;
			return finish({
				folder: folder ?? 'default',
				body: {
					version: 8,
					title,
					description: description ?? '',
					tabs: ((tabs ?? ['Default']) as string[]).map((name, n) => ({
						tabId: n ? `tab_${n + 1}` : 'default',
						name,
						panels: [],
					})),
				},
			});
		}
		case 'dashboards.update': {
			const { dashboard_id, title, description, refresh_seconds } = args;
			const { hash, inner, version } = await board();
			return finish({
				dashboard_id,
				hash,
				folder: await place(inner),
				body: {
					...inner,
					version,
					...filled({
						title,
						description,
						defaultRefreshInterval: refresh_seconds,
					}),
				},
			});
		}
		case 'dashboards.addPanel': {
			const { dashboard_id, tab_id, ...rest } = args;
			const { hash, inner } = await board();
			const reply = Object(
				await call(id, {
					dashboard_id,
					hash,
					folder: await place(inner),
					body: filled({
						tabId: tab_id,
						panel: {
							id: '',
							description: '',
							queryType: 'sql',
							queries: [],
							config: { show_legends: true },
							...panel(rest),
						},
					}),
				}),
			) as Loose;
			return {
				...pick(Object(reply.panel), ['id', 'title', 'type']),
				tabId: reply.tabId,
			};
		}
		case 'dashboards.updatePanel':
		case 'dashboards.deletePanel': {
			const { dashboard_id, panel_id, ...rest } = args;
			const { hash, inner } = await board();
			const tab = list(inner.tabs, 'tabs').find((item) =>
				list(item.panels ?? [], 'panels').some((one) => one.id === panel_id),
			);
			if (!tab)
				throw new Error(
					'The dashboard has no such panel. Nothing was changed.',
				);
			const now = list(tab.panels, 'panels').find((one) => one.id === panel_id);
			const at = { dashboard_id, panel_id, hash, folder: await place(inner) };
			if (id === 'dashboards.deletePanel') {
				await call(id, { ...at, tabId: tab.tabId });
				return { message: 'Deleted' };
			}
			await call(id, {
				...at,
				body: { tabId: tab.tabId, panel: { ...now, ...panel(rest) } },
			});
			return { message: 'Saved' };
		}
		case 'dashboards.delete': {
			const { dashboard_id } = args;
			// The server takes along what mails only this dashboard.
			const mailed = list(
				await call('reports.list', { dashboard_id }),
				'reports',
			);
			const reply = await finish(args);
			if (!mailed.length) return reply;
			const left = await after(async () =>
				list(await call('reports.list', {}), 'reports').map(
					({ report_id }) => report_id,
				),
			);
			return {
				...Object(reply),
				deleted_reports: mailed
					.filter(({ report_id }) => !left.includes(report_id))
					.map((one) => pick(one, ['report_id', 'name'])),
			};
		}
		case 'dashboards.addAnnotations':
			return finish({
				dashboard_id: args.dashboard_id,
				body: {
					timed_annotations: (args.annotations as Loose[]).map(
						({ start_time, end_time, ...rest }) => ({
							tags: [],
							...rest,
							start_time: micro(start_time),
							...(end_time !== undefined && { end_time: micro(end_time) }),
						}),
					),
				},
			});
		case 'dashboards.deleteAnnotations': {
			// The server says yes, too, for a note that is not there.
			const known = list(
				await call('dashboards.listAnnotations', {
					dashboard_id: args.dashboard_id,
					start_time: '1970-01-01T00:00:01Z',
					end_time: '2200-01-01T00:00:00Z',
				}),
				'annotations',
			).map(({ annotation_id }) => annotation_id);
			if (
				!(args.annotation_ids as string[]).every((one) => known.includes(one))
			)
				throw new Error(
					'The dashboard does not have all of these annotations. Nothing was deleted.',
				);
			break;
		}
		// These would cut the connection off.
		case 'users.update':
		case 'users.remove':
		case 'serviceAccounts.delete':
			if (
				String(args.email).toLowerCase() ===
					String(email).trim().toLowerCase() &&
				(id !== 'users.update' || args.role !== undefined)
			)
				throw new Error(
					'This is the user of this connection, so nothing was changed. Another admin can do it in OpenObserve.',
				);
			if (id === 'users.update') return member();
			break;
		case 'users.create':
		case 'users.addExisting':
			return member();
		case 'folders.delete':
			if (args.folder_id === 'default')
				throw new Error(
					'Everything without a folder of its own goes into the folder default, so it was not deleted.',
				);
			break;
		case 'folders.create':
			return finish({ description: '', ...args });
		case 'folders.update': {
			const { folder_type, folder_id } = args;
			const now = await current(
				'folders.get',
				{ folder_type, folder_id },
				'folderId',
				folder_id,
			);
			return finish({ ...pick(now, ['name', 'description']), ...filled(args) });
		}
		case 'reports.create': {
			const { folder, ...rest } = args;
			return finish({
				folder,
				body: {
					message: '',
					description: '',
					...report(rest),
					orgId: organization,
					timezoneOffset: 0,
				},
			});
		}
		case 'reports.update': {
			const { report_id, ...rest } = args;
			const now = Object(await call('reports.get', { report_id })) as Loose;
			if (typeof now.name !== 'string' || !Array.isArray(now.dashboards))
				throw new Error(
					'The report could not be read, so nothing was changed.',
				);
			const next = report(rest);
			return finish({
				report_id,
				body: {
					...now,
					...next,
					// How the dashboard is attached to the mail, and its variables, stay.
					...(Array.isArray(next.dashboards) && {
						dashboards: next.dashboards.map((item, n) => ({
							...Object(Object(now.dashboards)[n]),
							...item,
							...(Object(Object(now.dashboards)[n]).dashboard ===
								item.dashboard &&
								pick(Object(now.dashboards)[n], ['variables'])),
						})),
					}),
				},
			});
		}
		case 'pipelines.create': {
			const { nodes, source: from, ...rest } = args;
			return finish({
				body: {
					description: '',
					...rest,
					source: source(from),
					nodes: own(nodes),
				},
			});
		}
		case 'pipelines.update': {
			const { pipeline_id, nodes, source: from, ...rest } = args;
			const now = await current(
				'pipelines.get',
				{ pipeline_id },
				'pipeline_id',
				pipeline_id,
			);
			return finish({
				body: {
					...now,
					...filled(rest),
					...(from !== undefined && { source: source(from) }),
					...(nodes !== undefined && { nodes: own(nodes) }),
				},
			});
		}
		case 'functions.create':
			return finish({ body: { ...args, params: 'row', transType: 0 } });
		case 'functions.update':
		case 'functions.listPipelines': {
			const all = list(
				Object(await call('functions.list', {})).list,
				'functions',
			);
			const now = all.find((item) => item.name === args.name);
			if (!now)
				throw new Error('There is no such function, see functions.list.');
			if (id === 'functions.listPipelines') break;
			// The server then answers with the function, and not with what it did.
			if (now.function === args.function)
				return { message: 'It is like this already' };
			return finish({
				name: args.name,
				body: { ...now, function: args.function },
			});
		}
		case 'functions.test':
			return finish({ ...args, trans_type: 0 });
		case 'keyValues.set':
			return finish({ key: args.key, body: args.value });
		case 'keyValues.delete':
			// The server says yes, too, for a key that is not there.
			await call('keyValues.get', { key: args.key });
			break;
	}
	return finish(args);
}
