import { routes } from './endpoints/routes';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

const API = 'https://dev.slicktext.com/v1';
// The documentation shows no error text, and one could quote a phone number, so
// only what the status means is told.
const problem = (status: number): Problem => ({
	text:
		status === 403 ? 'this account does not have access to that' : undefined,
});

const refusal = (id: string, why: string) =>
	new Error(`SlickText ${id}: ${why} Nothing was changed.`);

/** Text a campaign gets as its status, by operation. */
const STATUS: Record<string, string> = {
	'campaigns.createDraft': 'draft',
	'campaigns.createAndSchedule': 'scheduled',
	'campaigns.createAndSend': 'send',
	'campaigns.schedule': 'scheduled',
	'campaigns.send': 'send',
	'campaigns.moveToDraft': 'draft',
};
/** How a new contact stands, by operation. */
const CONSENT: Record<string, Loose> = {
	'contacts.create': { opt_in_status: 'not subscribed' },
	'contacts.createSubscribed': { opt_in_status: 'subscribed' },
	'contacts.createWithOptInText': { force_double_opt_in: true },
};

// SlickText takes own fields beside its own ones, so a built-in name among them
// would do what another operation is there for.
const BUILT_IN =
	/^(_.*|id|brand_id|contact_id|mobile_number.*|first_name|last_name|email|birthdate|address|city|state|zip|country|timezone|language|source|sub_source|custom_fields|opt_in_status|last_opt_in_status_change|force_double_opt_in|created|last_updated|deleted|limit|offset|page|pagesize|sort|order)$/i;
// Names are the person's own, and a value can be anything the field holds.
function own(id: string, value: unknown): Loose {
	// The input schema holds an object of own fields here.
	const fields = Object(value) as Loose;
	for (const name of Object.keys(fields))
		if (!/^[a-z0-9][a-z0-9_-]*$/i.test(name) || BUILT_IN.test(name))
			throw refusal(
				id,
				'custom_fields only takes your own fields, by the internal_name that customFields.list shows.',
			);
	return fields;
}

// SlickText writes its ids as numbers, also inside a body.
function number(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(number);
	return typeof value === 'string' && /^\d{1,15}$/.test(value)
		? Number(value)
		: value;
}

function prepare(id: string, args: Loose): Loose {
	const [group] = id.split('.');
	if (id === 'lists.addContacts' || id === 'lists.removeContacts') {
		const { contacts, ...rest } = args;
		return {
			...rest,
			// The input schema holds a list of contacts here.
			body: (contacts as Loose[]).map(({ contact_id, lists }) => ({
				contact_id: number(contact_id),
				lists: number(lists),
			})),
		};
	}
	if (id === 'conversations.update')
		return {
			...args,
			_assigned_to_user_id: number(args._assigned_to_user_id),
			_inbox_tag_ids: number(args._inbox_tag_ids),
		};
	if (group === 'contacts') {
		const { custom_fields, ...rest } = args;
		return { ...own(id, custom_fields), ...rest, ...CONSENT[id] };
	}
	if (group === 'campaigns') {
		const { contact_list_ids, segment_ids, ...rest } = args;
		const status = STATUS[id];
		return {
			...rest,
			...(contact_list_ids || segment_ids
				? {
						audience: {
							contact_lists: number(contact_list_ids),
							segments: number(segment_ids),
						},
					}
				: {}),
			...(status ? { status } : {}),
		};
	}
	return args;
}

/** An entry of an audience names a list, a segment or all contacts. */
function reaches(entry: unknown) {
	const { _contact_list_id, _segment_id, all_contacts } = Object(entry);
	return Boolean(_contact_list_id || _segment_id || Number(all_contacts) === 1);
}

/** One record comes bare or as a list of one, depending on the operation. */
function single(id: string, reply: unknown) {
	const { data, count } = Object(reply);
	// The guide shows a bare number, and the API description an object.
	if (id.endsWith('.countContacts')) return count ?? reply;
	if (!/\.(get|update)$/.test(id) || !Array.isArray(data)) return reply;
	if (data.length === 1) return data[0];
	if (routes[id as keyof typeof routes].riskLevel === 'read')
		throw new Error(`SlickText ${id}: there is no such record.`);
	return reply;
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	given: Loose,
) {
	const { key } = JSON.parse(resolved);
	const target: Target = {
		base: API,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const route: Route = routes[id];
	let args = prepare(id, given);
	const filter =
		id === 'contacts.list' ? Object.entries(own(id, given.custom_fields)) : [];
	if (route.path.includes('{brand_id}') && args.brand_id === undefined) {
		// A key belongs to one brand.
		const brand = await run(
			'brand.get',
			routes['brand.get'],
			target,
			{},
			problem,
		);
		const { brand_id } = Object(brand);
		if (!brand_id) throw new Error(`SlickText ${id}: this key has no brand.`);
		args = { ...args, brand_id };
	}
	if (id === 'campaigns.send' || id === 'campaigns.schedule') {
		const read = await run(
			'campaigns.get',
			routes['campaigns.get'],
			target,
			args,
			problem,
		);
		const { audience } = Object(single('campaigns.get', read));
		if (!Array.isArray(audience) || !audience.some(reaches))
			throw refusal(
				id,
				'this campaign has no list or segment, so give it one with campaigns.update.',
			);
	}
	// Only the contacts are filtered, not the requests before.
	if (filter.length)
		target.query = Object.fromEntries(
			filter.map(([name, value]) => [name, String(value)]),
		);
	return single(id, await run(id, route, target, args, problem));
}
