import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { matomoEndpointInputSchemas as inputs } from './endpoints/types';
import { replies } from './replies';
import type { Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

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
			.replace(/\/(index|matomo|piwik)\.php$/, '')
			.replace(/\/+$/, '')
	);
}

const UNKNOWN = 'Matomo gave a reason that is not a known one';
const GONE = 'there is no such record, or the user of this token cannot see it';
// Matomo gives its reason as a sentence, often with status 200. This is what each one means here.
// https://github.com/matomo-org/matomo/blob/5.x-dev/lang/en.json
const SAYS: readonly [says: RegExp, status: number, meaning: string][] = [
	[/^Unable to authenticate/, 401, 'the access token was not accepted'],
	[
		/too many failed log/i,
		403,
		'Matomo blocks this address for a while after too many failed sign-ins',
	],
	[
		/^(The method .+ does not exist|The plugin .+|Plugin .+ (is not|not) )/i,
		404,
		'this Matomo does not have this. The plugin for it may be switched off, or the server may be too old',
	],
	[
		/only registered website/i,
		409,
		'the only website of a Matomo cannot be deleted',
	],
	[
		/(cannot|can't|not) be deleted as it is|in use, update|used in a tag|as it is used/i,
		409,
		'something else still uses this one',
	],
	[
		/already (exists|in use|used|been verified|debugging)|is already|duplicate/i,
		409,
		'there is one like this already, or it was done already',
	],
	[
		/requested recently/,
		429,
		'a code was sent to this number a short while ago, so wait before asking for another',
	],
	[
		/more than \d+ unverified/,
		409,
		'too many numbers of this user still wait for their code',
	],
	[
		/^Date format must be|not a correct date range|is a date before first website/,
		422,
		'the date is not one that Matomo has reports for',
	],
	[/^The period '|^Invalid period/i, 422, 'the period was not accepted'],
	[
		/not (currently )?pre-?processed|created in the Segment Editor|segment.+real.?time/i,
		422,
		'this Matomo only takes segments that are saved and prepared ahead of time',
	],
	[
		/requested report (does not exist|couldn't be found|is not enabled)|^Requested report|Invalid API Module|report renderer|Invalid report given/i,
		404,
		'this website has no such report. reports.listAvailable has them',
	],
	[/^There was no data|NoDataForAction/, 404, 'Matomo has no data for this'],
	[
		/^There is no \w+ with id|(does ?n[o']t exist|not found|not been added|couldn't be found)[.!]?$|^\w+ not found|does not exist/i,
		404,
		GONE,
	],
	[
		/^Row evolutions/,
		422,
		'the date has to cover several periods, such as last30',
	],
	[/segment/i, 422, 'the segment was not accepted'],
	[/email could not be sent/i, 502, 'the server could not send the email'],
	[
		/(timezone|currency|IP to exclude|\burl\b|email|username).+(not|n't)/i,
		422,
		'a value has a form that Matomo does not accept',
	],
	[
		/too (long|many characters)|too many characters/i,
		422,
		'a text is too long',
	],
	[
		/deactivated|disabled|not enabled|not configured|No SMS provider/i,
		409,
		'this is switched off or not set up in this Matomo',
	],
	[
		/MySQL|database|Unable to (write|read)|server has gone away/i,
		503,
		'the database of this Matomo did not answer',
	],
];

/** What a refusal means. `message` comes from the reply, so it is not repeated. */
function explain(
	message: string,
	status: number,
): { status: number; text: string; fields: string[] } {
	// Such as: You can't access this resource as it requires 'view' access for the website id = 9.
	const needs =
		/requires (?:an? )?['"]?([\w ]{2,40}?)['"]? (access|capability)/i.exec(
			message,
		);
	if (needs)
		return {
			status: 403,
			text: `the user of this token needs ${needs[1]} ${needs[2]} for this${/website id/.test(message) ? ', or there is no website with that id' : ''}`,
			fields: [],
		};
	// Every other 401 is about access too: a wrong token always gets the sentence above.
	if (
		(status === 401 && !/^Unable to authenticate/.test(message)) ||
		/super ?user|not allowed|permission|capability/i.test(message)
	)
		return {
			status: 403,
			text: 'the access of the user of this token does not allow this',
			fields: [],
		};
	// Such as: Please specify a value for 'idSite'.
	const field = /(?:value for|parameter) '(\w+)'/.exec(message)?.[1];
	const fields = field ? [field] : [];
	if (status === 400)
		return { status, text: 'a value is missing or was not accepted', fields };
	const known = SAYS.find(([says]) => says.test(message));
	return {
		status: known?.[1] ?? (status === 200 ? 422 : status),
		text:
			known?.[2] ??
			(status >= 500
				? 'the server had a fault'
				: status === 200
					? UNKNOWN
					: 'a value was not accepted'),
		fields,
	};
}

function failed(id: Id, status: number, text: string, fields: string[] = []) {
	return new ApiError(
		{ method: 'POST', url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`Matomo ${id} failed (${status}): ${text}.` +
			(fields.length ? ` Check ${fields.join(', ')}.` : '') +
			((status >= 500 || text === UNKNOWN) && routes[id].riskLevel !== 'read'
				? ' Check the outcome before retrying.'
				: ''),
	);
}

// Arguments are typed per operation; here only their form counts.
// PHP reads lists of objects only when each part has its index, and booleans as 1 or 0.
function* flat(name: string, value: unknown): Generator<[string, unknown]> {
	if (value === undefined || value === null) return;
	if (typeof value === 'boolean') yield [name, value ? 1 : 0];
	else if (typeof value === 'object')
		for (const [key, inner] of Object.entries(value))
			yield* flat(`${name}[${key}]`, inner);
	else yield [name, value];
}

/** One call. Matomo reads its token from the form or a header, never from the address. */
async function call(
	target: { base: string; key: string },
	id: Id,
	args: Loose,
) {
	const route: Route = routes[id];
	// Matomo cuts every list at 100 when nothing is said, also where the operation has no input for it.
	const whole =
		route.riskLevel === 'read' && !('filter_limit' in inputs[id].shape);
	const form = Object.entries(
		whole ? { ...args, filter_limit: -1 } : args,
	).flatMap(([name, value]) => [...flat(name, value)]);
	let status: number | undefined;
	// Not checked yet: `refused`, `finish` and the schema of the operation do that.
	let reply: unknown;
	try {
		reply = await run(
			id,
			route,
			{ base: target.base, headers: {}, secrets: [target.key] },
			{ ...Object.fromEntries(form), token_auth: target.key },
			(code, body) => {
				const { message } = Object(body);
				if (typeof message !== 'string') return {};
				const found = explain(message, code);
				status = found.status;
				return found;
			},
		);
	} catch (error) {
		if (!(error instanceof ApiError) || !status || status === error.status)
			throw error;
		// Matomo answers 401 when a user may not do something. The token itself works.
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
	refused(id, reply, Object.keys(args));
	return reply;
}

/** A refusal often comes with status 200. A file can be one too. */
// The reply has passed no schema yet.
function refused(id: Id, reply: unknown, names: readonly string[]) {
	const {
		result,
		message,
		contentType,
		text: json,
		contentBase64,
	} = Object(reply);
	let said = { result, message };
	if (contentType === 'application/json')
		try {
			said = Object(
				JSON.parse(json ?? Buffer.from(contentBase64, 'base64').toString()),
			);
		} catch {
			// Not a refusal but a file, so it goes to the caller.
			return;
		}
	if (said.result !== 'error') return;
	const { status, text, fields } = explain(String(said.message ?? ''), 200);
	throw failed(
		id,
		status,
		text,
		// Names come from the reply, so only one that was sent is repeated.
		fields.filter((name) => names.includes(name)),
	);
}

/** Matomo says this where there is nothing to say: a change that worked, or no such record. */
// The reply has passed no schema yet.
const isBare = (reply: unknown) => {
	const { result, message, ...rest } = Object(reply);
	return result === 'success' && message === 'ok' && !Object.keys(rest).length;
};

// The address of a Teams channel lets anyone post there.
const SECRET =
	/^(ms_?teams_?webhook_?url|token_auth|password|invite_(link_)?token)$/i;
// Any part of a reply, before its schema has read it.
function clean(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(clean);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			SECRET.test(name) && item ? '[set]' : clean(item),
		]),
	);
}

/** Matomo wraps a bare number, text or yes and no in `value`. */
// The reply has passed no schema yet.
function alone(reply: unknown) {
	const { value, ...rest } = Object(reply);
	return Array.isArray(reply) || Object.keys(rest).length ? undefined : value;
}

// What each of these is comes from the source of Matomo. Everything else that changes something says "ok".
type Test = (value: unknown, reply: Loose) => boolean;
const isId: Test = (value) =>
	(typeof value === 'number' && value > 0) ||
	(typeof value === 'string' && /^(?!0+$)\w+$/.test(value));
const isCount: Test = (value) => typeof value === 'number' && value >= 0;
const isTrue: Test = (value) => value === true;
const has =
	(name: string): Test =>
	(_, reply) =>
		reply[name] !== undefined && reply[name] !== null;
const WORKED: Partial<Record<Id, Test>> = {
	'annotations.create': has('idNote'),
	'annotations.update': has('idNote'),
	'trackerTests.start': has('url'),
	'segments.star': has('starred'),
	'segments.unstar': has('starred'),
	'languages.setForUser': isTrue,
	'languages.set12HourClock': isTrue,
	'sms.verifyPhoneNumber': isTrue,
	'tags.pause': isTrue,
	'tags.resume': isTrue,
	'siteDefaults.setExcludedIps': isTrue,
	'siteDefaults.setSearchParameters': isTrue,
	'siteDefaults.setCurrency': isTrue,
	'siteDefaults.setTimezone': isTrue,
	'sites.addUrls': isCount,
	'sites.replaceUrls': isCount,
	'alerts.update': isId,
	'containerVersions.publish': isId,
	'aiProviders.setDataSettings': (_, reply) => Array.isArray(reply),
	'aiProviders.disconnect': has('providers'),
	'privacy.deleteVisits': (_, reply) =>
		Object.keys(reply).length > 0 &&
		Object.values(reply).every((count) => isCount(count, {})),
};
// These answer no, and only after they changed nothing.
const DECLINES: readonly Id[] = [
	'languages.setForUser',
	'languages.set12HourClock',
	'sms.verifyPhoneNumber',
	'tags.pause',
	'tags.resume',
];

/** A change counts as made only when Matomo gives the answer it has for that. */
function changed(id: Id, reply: unknown) {
	const value = alone(reply);
	if (value === false && DECLINES.includes(id))
		throw failed(
			id,
			422,
			'Matomo did not accept this, and nothing was changed',
		);
	const kind = replies[id];
	const test = WORKED[id] ?? (kind === 'value' ? isId : undefined);
	if (
		!reply ||
		typeof reply !== 'object' ||
		!(test ? test(value, Object(reply)) : isBare(reply))
	)
		throw failed(
			id,
			502,
			'Matomo took this, but its answer is not the one for a change that worked',
		);
	return kind === 'done'
		? { done: true }
		: kind === 'value'
			? { value }
			: reply;
}

/** Puts every reply in one shape for its kind. The schema of the operation checks it after this. */
function finish(id: Id, reply: unknown) {
	const kind = replies[id];
	if (kind === 'file') return reply;
	if (routes[id].riskLevel !== 'read') return changed(id, reply);
	const bare = isBare(reply);
	const value = alone(reply);
	const single = value !== undefined;
	if (kind === 'value')
		return bare ? { value: null } : single ? { value } : { value: reply };
	const shown = /^(users|alerts|scheduledReports)\./.test(id)
		? clean(reply)
		: reply;
	if (kind === 'record') {
		const record =
			Array.isArray(shown) && shown.length === 1 ? shown[0] : shown;
		if (bare || single || Array.isArray(record)) throw failed(id, 404, GONE);
		return record;
	}
	if (id === 'database.getOverview' && Array.isArray(reply)) {
		const [websites, users, sizeInBytes] = reply;
		return { websites, users, sizeInBytes };
	}
	if (kind === 'items') {
		if (bare || (single && !value)) return { items: [] };
		return {
			items: Array.isArray(shown) ? shown : Object.values(Object(shown)),
		};
	}
	// A report is a list of rows, one set of numbers, or either of them for each date or website.
	if (bare) return kind === 'report' ? { items: [] } : {};
	if (Array.isArray(shown))
		return shown.length || kind === 'report' ? { items: shown } : {};
	return shown;
}

// Matomo clears these when an update leaves them out, whatever its reference says.
const KEPT = {
	searchKeywordParameters: 'sitesearch_keyword_parameters',
	searchCategoryParameters: 'sitesearch_category_parameters',
	excludedIps: 'excluded_ips',
	excludedQueryParameters: 'excluded_parameters',
	excludedUserAgents: 'excluded_user_agents',
	excludedReferrers: 'excluded_referrers',
};
// Changing one of these that does not exist comes back as if it had worked.
const FIRST: Partial<Record<Id, Id>> = {
	'sites.update': 'sites.get',
	'goals.delete': 'goals.get',
	'tags.update': 'tags.get',
	'tags.pause': 'tags.get',
	'tags.resume': 'tags.get',
	'tags.delete': 'tags.get',
	'triggers.update': 'triggers.get',
	'triggers.delete': 'triggers.get',
	'variables.update': 'variables.get',
	'variables.delete': 'variables.get',
};
// Matomo writes the published file again every hour, so a change to a live version reaches visitors by itself.
const PARTS = /^(tags|triggers|variables)\.|^containerVersions\.import$/;
const pick = (args: Loose, names: readonly string[]) =>
	Object.fromEntries(
		Object.entries(args).filter(([name]) => names.includes(name)),
	);

/** What Matomo needs beside or in place of what was given. */
async function prepare(
	id: Id,
	args: Loose,
	ask: (id: Id, args: Loose) => Promise<unknown>,
): Promise<Loose> {
	const first = FIRST[id];
	if (first) {
		const idName = {
			tags: 'idTag',
			triggers: 'idTrigger',
			variables: 'idVariable',
			goals: 'idGoal',
		}[id.split('.')[0]!];
		const now = Object(
			await ask(
				first,
				pick(args, [
					'idSite',
					'idContainer',
					'idContainerVersion',
					idName ?? '',
				]),
			),
		);
		if (id === 'sites.update')
			return {
				...Object.fromEntries(
					Object.entries(KEPT).map(([name, saved]) => {
						if (typeof now[saved] !== 'string')
							throw new Error(
								`Matomo ${id}: the settings that would be lost could not be read. Nothing was changed.`,
							);
						return [name, now[saved]];
					}),
				),
				// A value given as undefined counts as left out, so what was read stays.
				...Object.fromEntries(
					Object.entries(args).filter(([, value]) => value !== undefined),
				),
			};
	}
	if (PARTS.test(id) && routes[id].riskLevel !== 'read') {
		const { releases, draft } = Object(
			await ask('containers.get', pick(args, ['idSite', 'idContainer'])),
		);
		const version = args.idContainerVersion ?? Object(draft).idcontainerversion;
		if (!Array.isArray(releases) || !version)
			throw new Error(
				`Matomo ${id}: whether this version is live could not be read. Nothing was changed.`,
			);
		if (
			releases.some((release) => {
				const { environment, idcontainerversion } = Object(release);
				return (
					environment === 'live' &&
					String(idcontainerversion) === String(version)
				);
			})
		)
			throw failed(
				id,
				409,
				'this version is live, so visitors would get the change without a new release. Publish a copy made with containerVersions.create first, or change the draft',
			);
	}
	const phones = id.startsWith('scheduledReports.')
		? Object(args.parameters).phoneNumbers
		: args.phoneNumbers;
	if (Array.isArray(phones) && phones.length) {
		// Matomo leaves out the others in silence, and then nobody gets the message.
		const known = Object(await ask('sms.listPhoneNumbers', {}));
		if (!phones.every((phone) => Object(known[phone]).verified === true))
			throw failed(
				id,
				422,
				'a phone number is not a verified one of the user of this token. sms.listPhoneNumbers has them',
			);
	}
	switch (id) {
		// Matomo would create a dashboard under an id that does not exist.
		case 'dashboards.reset': {
			const { items } = Object(
				await ask('dashboards.list', {
					...pick(args, ['login']),
					returnDefaultIfEmpty: false,
				}),
			);
			if (
				!Array.isArray(items) ||
				!items.some(
					(item) => String(Object(item).id) === String(args.idDashboard),
				)
			)
				throw failed(id, 404, GONE);
			return args;
		}
		// Matomo wants both even where the website reports the goal itself, and sends these.
		case 'goals.create':
		case 'goals.update':
			return args.matchAttribute === 'manually'
				? { ...args, pattern: '.*', patternType: 'regex' }
				: args;
		// A form cannot hold an empty list. This is what the page of Matomo sends for one.
		case 'alerts.create':
		case 'alerts.update':
			return {
				...args,
				additionalEmails: list(args.additionalEmails),
				phoneNumbers: list(args.phoneNumbers),
			};
		case 'containerVersions.import':
			return {
				...args,
				exportedContainerVersion: JSON.stringify(args.exportedContainerVersion),
			};
		// An empty text counts as a missing one here, and a comma alone as an empty list.
		case 'siteDefaults.setExcludedIps':
		case 'siteDefaults.setExcludedUserAgents':
		case 'siteDefaults.setExcludedReferrers':
			return Object.fromEntries(
				Object.entries(args).map(([name, value]) => [name, value || ',']),
			);
	}
	return args;
}
// A part of a reply, before its schema has read it.
const list = (value: unknown) =>
	Array.isArray(value) && value.length ? value : [''];

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target = { base: server(baseUrl), key };
	const ask = async (what: Id, given: Loose) =>
		finish(what, await call(target, what, given));
	return ask(id, await prepare(id, args, ask));
}
