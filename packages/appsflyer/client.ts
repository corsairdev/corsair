import { createHmac } from 'node:crypto';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

// Texts AppsFlyer documents. Any other text could quote a customer and is left out.
const KNOWN: readonly (readonly [RegExp, string])[] = [
	[/monthly quota exceeded/i, 'the monthly OneLink quota is used up'],
	[/already exists under your account/i, 'an audience with this name exists'],
	[/not a split audience/i, 'this audience is not split'],
	[/no partners connected/i, 'the audience has no ad partner to go to'],
	[/exceeds the maximum limit/i, 'the audience has too many connections'],
	[/app already in the account/i, 'the app is in the account already'],
];
// The body of a refusal can be anything.
function problem(status: number, body: unknown, id: string): Problem {
	const said = JSON.stringify(body) ?? '';
	const text = KNOWN.find(([words]) => words.test(said))?.[1];
	if (text) return { text };
	if (status === 401 && /^(links|events)\./.test(id))
		return {
			text: `the credentials were not accepted, so check the ${KEYS[host(id)]?.label}`,
		};
	return {
		code: Object(Object(body).error).af_error_code,
		text:
			status === 429
				? 'too many requests, or the quota of the day is used up'
				: undefined,
	};
}

const host = (id: string) =>
	new URL(routes[id as Id].path.replace(/[{}]/g, '')).hostname.split('.')[0]!;

/** What each server besides the main one signs in with. */
const KEYS: Record<string, { name: string; label: string }> = {
	onelink: { name: 'onelinkKey', label: 'OneLink API key' },
	api3: { name: 's2sKey', label: 'S2S key' },
	events: { name: 'devKey', label: 'dev key' },
	gcdsdk: { name: 'devKey', label: 'dev key' },
};

const SECRET = /key|secret|token|password|credential/i;
/** Settings of a partner can hold its keys, and nothing marks which. */
// The settings differ per partner and have passed no schema yet.
function closed(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(closed);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) => [
			name,
			SECRET.test(name) && typeof inner === 'string' && inner
				? '[set]'
				: closed(inner),
		]),
	);
}

// Arguments are looked up by name; their schema has checked the list.
const list = (value: unknown) =>
	Array.isArray(value) ? value.join(',') : value;

function prepare(id: Id, args: Loose): Loose {
	const { app_ids, emails, ...rest } = args;
	switch (id) {
		case 'reports.master':
		case 'adRevenue.listIntegrations':
		case 'adRevenue.deleteIntegrations':
		case 'adRevenue.deleteAllIntegrations':
		case 'netRevenue.listCommissionRates':
		case 'netRevenue.deleteCommissionRates':
			return { ...rest, app_ids: list(app_ids) };
		case 'users.delete':
			return { emails: list(emails) };
		case 'netRevenue.setCommissionRates':
			return { body: args.rates };
		case 'costs.upload':
			return { app_id: args.app_id, body: args.costs };
		case 'users.create':
			return {
				// The input schema holds a list of people here.
				body: (args.users as Loose[]).map(({ app_ids: apps, ...user }) =>
					// AppsFlyer gives access to every app when none is named.
					apps === 'all' ? user : { ...user, app_ids: apps },
				),
			};
		case 'links.create':
		case 'links.update': {
			const data = JSON.stringify(args.data);
			if (data.length > 3000)
				throw new Error(
					`AppsFlyer ${id}: data is longer than the 3000 characters AppsFlyer takes. Nothing was changed.`,
				);
			return { ...args, data };
		}
		case 'events.sendInApp':
			return {
				...args,
				// AppsFlyer asks for an empty text when an event has no value.
				eventValue: Object.keys(Object(args.eventValue)).length
					? args.eventValue
					: '',
				...(args.custom_data === undefined
					? {}
					: { custom_data: JSON.stringify(args.custom_data) }),
			};
		case 'audiences.setUserAttributes':
			return {
				...args,
				// AppsFlyer wants both IDs, the one that is not known as an empty text.
				// The input schema holds a list of users here.
				attributes_values: (args.attributes_values as Loose[]).map(
					({ device_id = '', customer_id = '', ...one }) => ({
						device_id,
						customer_id,
						...one,
					}),
				),
			};
		case 'events.sendDeviceEvent':
			return args.event_custom_parameters === undefined
				? args
				: {
						...args,
						event_custom_parameters: JSON.stringify(
							args.event_custom_parameters,
						),
					};
		case 'audiences.removeAllPartners':
			return { ...args, connections: [] };
		case 'audiences.addIdentifiers':
			return { ...args, action: 'add' };
		case 'audiences.removeIdentifiers':
			return { ...args, action: 'remove' };
		case 'privacy.requestData':
		case 'privacy.requestErasure':
			return {
				...args,
				// The input schema holds a list of IDs here.
				subject_identities: (args.subject_identities as Loose[]).map((one) => ({
					...one,
					identity_format: 'raw',
				})),
				...(id === 'privacy.requestErasure'
					? { subject_request_type: 'erasure' }
					: {}),
			};
		case 'pushApi.update':
			// The input schema holds a list of addresses here.
			refuseHidden((args.endpoints as Loose[]).map((one) => one.url));
			return args;
		case 'integrations.copy':
			refuseHidden(args.general_params, args.in_app_postbacks_params);
			return args;
		default:
			return args;
	}
}

// The reply is checked by the operation's output schema after this returns.
function answer(id: Id, reply: unknown) {
	if (id === 'pushApi.get') {
		const { endpoints, ...rest } = Object(reply);
		return Array.isArray(endpoints)
			? {
					...rest,
					endpoints: endpoints.map((one) => ({
						...Object(one),
						url: hidden(Object(one).url),
					})),
				}
			: reply;
	}
	if (id === 'integrations.getSettings' || id === 'integrations.copy')
		return closed(reply);
	if (id === 'costs.getUpload' && reply && typeof reply === 'object')
		// A signed address: whoever has it can read the uploaded file.
		return Object.fromEntries(
			Object.entries(reply).filter(
				([name]) => !/uploaded_request_url/i.test(name),
			),
		);
	return reply;
}

export async function send(resolved: string, id: Id, given: Loose) {
	const keys = JSON.parse(resolved);
	const route: Route = routes[id];
	const server = host(id);
	const other = KEYS[server];
	const key = other ? keys[other.name] : keys.key;
	if (!key)
		throw new Error(
			`AppsFlyer ${id} needs the ${other?.label}. Add it to the AppsFlyer connection.`,
		);
	const args = prepare(id, given);
	const headers: Record<string, string> = {};
	const query: Record<string, string> = {};
	if (server === 'onelink') headers.Authorization = key;
	else if (server === 'api3') headers.Authentication = key;
	else if (server === 'gcdsdk') query.devkey = key;
	else if (server === 'events') {
		const { app_id, platform, ...body } = args;
		// The signature is made over the exact text the transport sends.
		headers.Authorization = createHmac('sha256', key)
			.update(JSON.stringify(body))
			.digest('hex');
	} else headers.Authorization = `Bearer ${key}`;
	if (id === 'reports.master') query.format = 'json';
	const reply = await run(
		id,
		route,
		{ base: '', headers, query, secrets: Object.values(keys) },
		args,
		problem,
	);
	return answer(id, reply);
}
