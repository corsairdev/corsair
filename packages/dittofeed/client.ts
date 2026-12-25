import { randomUUID } from 'node:crypto';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it. */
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
		url.origin + url.pathname.replace(/\/(dashboard(\/.*)?|api\/?)?$/, '')
	).replace(/\/+$/, '');
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
type Query = Record<string, string>;

// Lists come from replies that have passed no schema.
const list = (value: unknown) =>
	(Array.isArray(value) ? value : []).map((one) => Object(one) as Loose);

/** Said only in the text of the reply: https://github.com/dittofeed/dittofeed */
const SAID: [RegExp, string][] = [
	[/API key not valid/i, 'the API key was not accepted'],
	[/protected/, 'this user property belongs to Dittofeed itself'],
	[/valid v4 UUID/, 'the id is not one Dittofeed makes'],
	[/must have a manual entry node/, 'the segment is not a Manual one'],
	[/csv must have/, 'the CSV file lacks the column for the users'],
	[/csv rows contained errors/, 'some rows of the CSV file have no id'],
	[/Invalid action value/, 'action has to be subscribe or unsubscribe'],
	[/Email provider not found/, 'this provider is not set up in Dittofeed'],
	[
		/same channel type/,
		'the template, group and config are for other channels',
	],
	[/does not exist/, 'something this names does not exist'],
	[/must be unique|already exists/, 'the name is in use'],
	[/has not been started/, 'it was not started yet'],
	[
		/Workflow execution failed/,
		'the server could not finish this. Manual segments need a server that runs with USE_GLOBAL_COMPUTED_PROPERTIES=true',
	],
	[/Cannot change status of a manual/, 'a Manual segment has no status'],
];

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { type, message } = Object(body);
	return {
		code: type,
		text:
			SAID.find(([words]) => words.test(String(message)))?.[1] ??
			(status === 401
				? 'the API key was not accepted, or it belongs to another workspace'
				: undefined),
	};
}

/** Where records of a kind are listed, and under which name. */
const LISTS = {
	userProperties: ['/user-properties/', 'userProperties'],
	segments: ['/segments/', 'segments'],
	journeys: ['/journeys/', 'journeys'],
	templates: ['/content/templates', 'templates'],
	subscriptionGroups: ['/subscription-groups/', undefined],
	broadcasts: ['/broadcasts/', undefined],
	writeKeys: ['/settings/write-keys', undefined],
} as const;
type Kind = keyof typeof LISTS;

const ADMIN = '/api/admin';
const HIDDEN = '[set]';

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, workspaceId, key } = JSON.parse(resolved);
	const base = server(baseUrl);
	const secrets = [key];
	const admin: Target = {
		base: base + ADMIN,
		headers: { Authorization: `Bearer ${key}` },
		secrets,
	};
	const route = routes[id];
	const bare = route.method === 'GET' || route.path.endsWith('/v2');
	const call = (values: Loose = args, query: Query = {}) =>
		route.method === 'GET' ||
		(route.method === 'DELETE' && bare && 'query' in route)
			? run(
					id,
					route,
					{ ...admin, query: { workspaceId, ...query } },
					values,
					problem,
				)
			: run(id, route, admin, { ...values, workspaceId }, problem);
	const refuse = (text: string): never => {
		throw new Error(`Dittofeed ${id}: ${text} Nothing was changed.`);
	};
	/** Reads the records of a kind. Only a list is an answer. */
	const all = async (kind: Kind) => {
		const [path, name] = LISTS[kind];
		const reply = await run(
			id,
			{ method: 'GET', path, riskLevel: 'read', own: true, description: '' },
			{ ...admin, query: { workspaceId } },
			{},
			problem,
		);
		const rows = name ? Object(reply)[name] : reply;
		if (!Array.isArray(rows)) refuse(`the ${kind} could not be read.`);
		return list(rows);
	};
	/** Saving without a known id would add a record, or change one of another workspace. */
	const find = async (kind: Kind, wanted: unknown) =>
		(await all(kind)).find((one) => one.id === wanted) ??
		refuse(`there is no such record in ${kind}.list.`);
	/** Saving a name that exists would change the record that has it. */
	const fresh = async (kind: Kind, name: unknown) => {
		if ((await all(kind)).some((one) => one.name === name))
			refuse(`the name is in use, see ${kind}.list.`);
	};
	const segment = async (wanted: unknown) => {
		const one = await find('segments', wanted);
		if (one.subscriptionGroupId)
			refuse('this segment belongs to a subscription group.');
		return one;
	};
	/** Dittofeed takes users for any segment and answers as if it had worked. */
	const manual = async () => {
		const { definition } = await segment(args.segmentId);
		if (Object(Object(definition).entryNode).type !== 'Manual')
			refuse('the segment is not a Manual one.');
	};
	const groups = async (wanted: unknown[]) => {
		const known = new Set(
			(await all('subscriptionGroups')).map((one) => one.id),
		);
		if (!wanted.every((one) => known.has(one)))
			refuse('there is no such group in subscriptionGroups.list.');
	};
	/** Dittofeed would mark a broadcast as running or paused whatever it is. */
	const broadcast = async (...statuses: string[]) => {
		const one = await find('broadcasts', args.broadcastId ?? args.id);
		if (one.version !== 'V2') refuse('this is a broadcast of the old kind.');
		if (!statuses.includes(String(one.status)))
			refuse(`the broadcast has to be ${statuses.join(' or ')}.`);
		return one;
	};
	/** Events go to the public routes, which want a write key in place of the API key. */
	const event = async (body: Loose) => {
		const [found] = await all('writeKeys');
		const { secretId, writeKeyValue } = Object(found);
		if (!secretId || !writeKeyValue)
			refuse('the workspace has no write key. Add one with writeKeys.create.');
		const pair = Buffer.from(`${secretId}:${writeKeyValue}`).toString('base64');
		return run(
			id,
			route,
			{
				base,
				headers: { Authorization: `Basic ${pair}` },
				secrets: [...secrets, writeKeyValue, pair],
			},
			body,
			problem,
		);
	};
	const upload = (headers: Query) =>
		run(
			id,
			route,
			{
				...admin,
				headers: {
					...admin.headers,
					'df-workspace-id': workspaceId,
					...headers,
				},
			},
			{ file: args.file },
			problem,
		);

	switch (id) {
		case 'events.identify':
		case 'events.track':
		case 'events.group':
			return event({ messageId: randomUUID(), ...given(texts(args)) });
		case 'events.batch':
			return event({
				batch: list(args.batch).map((one) => ({
					messageId: randomUUID(),
					...given(texts(one)),
				})),
			});
		case 'userProperties.create':
			await fresh('userProperties', args.name);
			return call();
		case 'userProperties.update': {
			// The server wants the name and the definition each time.
			const { name, definition, exampleValue } = await find(
				'userProperties',
				args.id,
			);
			return call({
				...given({ name, definition, exampleValue }),
				...given(args),
			});
		}
		case 'segments.create':
			await fresh('segments', args.name);
			return call({ ...args, createOnly: true });
		case 'segments.update': {
			const { name } = await segment(args.id);
			return call({ name, ...given(args) });
		}
		case 'segments.setStatus':
		case 'segments.delete':
			await segment(args.id);
			return call();
		case 'segments.addUsers':
		case 'segments.replaceUsers':
			await manual();
			return call({ ...args, append: id === 'segments.addUsers' });
		case 'segments.clear':
			await manual();
			return call();
		case 'segments.importUsers':
			await manual();
			return upload({
				'df-segment-id': String(args.segmentId),
				'df-manual-segment-append': String(args.keep === true),
			});
		case 'journeys.create':
			await fresh('journeys', args.name);
			return call({ ...args, status: 'NotStarted' });
		case 'journeys.update':
		case 'journeys.setStatus':
			await find('journeys', args.id);
			return call();
		case 'templates.create':
			await fresh('templates', args.name);
			return call();
		case 'templates.update': {
			const { name } = await find('templates', args.id);
			return call({ name, ...given(args) });
		}
		case 'templates.sendTest':
			return hide(await call());
		case 'templates.send': {
			const { ignoreSubscriptions: _, ...rest } = args;
			// With a group it does not know, Dittofeed writes to everyone.
			if (rest.subscriptionGroupId) await groups([rest.subscriptionGroupId]);
			return call(rest);
		}
		case 'subscriptionGroups.create':
			await fresh('subscriptionGroups', args.name);
			return call();
		case 'subscriptionGroups.update': {
			const { name, type, channel } = await find('subscriptionGroups', args.id);
			return call({ name, type, channel, ...given(args) });
		}
		case 'subscriptionGroups.setSubscriptions':
			await groups(
				list(args.userUpdates).flatMap(({ changes }) =>
					Object.keys(Object(changes)),
				),
			);
			return call();
		case 'subscriptionGroups.importUsers':
			await groups([args.subscriptionGroupId]);
			return upload({
				'df-subscription-group-id': String(args.subscriptionGroupId),
			});
		case 'subscriptionGroups.delete':
			// The server deletes by id alone, in any workspace.
			await find('subscriptionGroups', args.id);
			return call();
		case 'broadcasts.create':
			await fresh('broadcasts', args.name);
			return call();
		case 'broadcasts.update':
			await broadcast('Draft');
			return call();
		case 'broadcasts.start': {
			const { segmentId, messageTemplateId, subscriptionGroupId, ...one } =
				await broadcast('Draft');
			if (!messageTemplateId || !subscriptionGroupId)
				refuse('give the broadcast a template and a subscription group first.');
			if (Boolean(segmentId) === (args.everyone === true))
				refuse(
					segmentId
						? 'the broadcast has a segment, so leave out everyone.'
						: 'without a segment it goes to everyone in the subscription group. Set everyone to true if that is meant.',
				);
			if (one.scheduledAt && !Object(one.config).defaultTimezone)
				refuse(
					'scheduledAt needs a defaultTimezone in config, or nothing is sent.',
				);
			return call({ broadcastId: args.broadcastId });
		}
		case 'broadcasts.pause':
			await broadcast('Running');
			return call();
		case 'broadcasts.resume':
			await broadcast('Paused');
			return call();
		case 'broadcasts.cancel':
			await broadcast('Scheduled', 'Running', 'Paused');
			return call();
		case 'broadcasts.recomputeSegment':
			await find('broadcasts', args.broadcastId);
			return call();
		case 'broadcasts.execute':
			await Promise.all([
				fresh('broadcasts', args.broadcastName),
				groups([args.subscriptionGroupId]),
			]);
			return call();
		case 'deliveries.list':
		case 'deliveries.count':
		case 'deliveries.export': {
			const { triggeringProperties, contextValues, ...rest } = args;
			// The file would show the address and headers of webhooks.
			if (id === 'deliveries.export')
				rest.channels ??= ['Email', 'MobilePush', 'Sms'];
			return hide(
				await call(rest, nested({ triggeringProperties, contextValues })),
			);
		}
		case 'events.list': {
			const reply = Object(await call());
			if (!Array.isArray(reply.events))
				throw new Error(`Dittofeed ${id}: the answer has no list of events.`);
			return { ...reply, events: list(reply.events).map(sent) };
		}
		case 'analysis.getChart':
		case 'analysis.getSummary': {
			const { filters, ...rest } = args;
			return call(rest, nested({ filters }));
		}
		case 'writeKeys.list':
			return (await all('writeKeys')).map(
				({ writeKeyValue: _, ...one }) => one,
			);
		case 'writeKeys.delete':
			// The same route would delete the settings of an email provider by its name.
			if (
				!(await all('writeKeys')).some(
					(one) => one.writeKeyName === args.writeKeyName,
				)
			)
				refuse('there is no write key with this name.');
			return call();
		default:
			return call();
	}
}

/** Dittofeed takes ids as text. */
const texts = (values: Loose) =>
	Object.fromEntries(
		Object.entries(values).map(([name, value]) => [
			name,
			/^(user|anonymous|message|group)Id$/.test(name) &&
			typeof value === 'number'
				? String(value)
				: value,
		]),
	);

/** Without the values that were left out, so they do not replace others. */
const given = (values: Loose) =>
	Object.fromEntries(
		Object.entries(values).filter(([, value]) => value !== undefined),
	);

/** Lists of values in a query, as the server reads them: `filters[channels][0]=Email`. */
function nested(values: Loose) {
	const query: Query = {};
	// Any part of an argument.
	const add = (name: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (typeof value === 'object')
			for (const [part, inner] of Object.entries(value))
				add(`${name}[${part}]`, inner);
		else query[name] = String(value);
	};
	for (const [name, value] of Object.entries(values)) add(name, value);
	return query;
}

/** The address and headers of a webhook can carry the keys of other services. */
// Any part of a reply; only webhook messages in it are changed.
function hide(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(hide);
	if (!value || typeof value !== 'object') return value;
	const one = value as Loose;
	if (one.type === 'Webhook' && one.request) {
		const { url, headers } = Object(one.request);
		return {
			...one,
			request: {
				...one.request,
				...(url === undefined ? {} : { url: address(url) }),
				...(headers === undefined ? {} : { headers: names(headers) }),
			},
		};
	}
	return Object.fromEntries(
		Object.entries(one).map(([name, inner]) => [
			name,
			['items', 'variant', 'value'].includes(name) ? hide(inner) : inner,
		]),
	);
}

/** Dittofeed keeps the whole request of a webhook with the event of sending it. */
function sent(one: Loose) {
	if (!/^DF/.test(String(one.event)) || !/"request"/.test(String(one.traits)))
		return one;
	try {
		return {
			...one,
			traits: JSON.stringify(hide(JSON.parse(String(one.traits)))),
		};
	} catch {
		return { ...one, traits: null };
	}
}

const names = (headers: unknown) =>
	Object.fromEntries(
		Object.keys(Object(headers)).map((name) => [name, HIDDEN]),
	);

// An address as it was called.
function address(url: unknown) {
	const host = /^https?:\/\/[^/?#@]+(?=$|[/?#])/i.exec(String(url))?.[0];
	return url === host ? url : `${host ?? ''}/${HIDDEN}`;
}
