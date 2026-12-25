import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

const API = 'https://api.sakari.io';

// The reference shows these two; other descriptions could quote a customer, so
// only their code is told.
const CODES: Record<string, string> = {
	'CONT-001': 'the mobile number is not valid',
	'CONT-010': 'this contact asked not to be texted any more',
};
// The body of a refusal can be anything.
function problem(_status: number, body: unknown): Problem {
	const { code } = Object(Object(body).error);
	return { code, text: CODES[code] };
}

function failed(status: number, text: string) {
	return new ApiError(
		{ method: 'POST', url: 'sign-in' },
		{
			url: 'sign-in',
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`Sakari sign-in failed (${status}): ${text}.`,
	);
}

type Grant = { token: string; until: number };
const grants = new Map<string, Promise<Grant>>();

/** A JWT says itself when it ends. */
function ends(token: string) {
	try {
		const { exp } = Object(
			JSON.parse(
				Buffer.from(token.split('.')[1] ?? '', 'base64url').toString(),
			),
		);
		return typeof exp === 'number' ? exp * 1000 : undefined;
	} catch {
		return undefined;
	}
}

async function exchange(
	clientId: string,
	clientSecret: string,
): Promise<Grant> {
	const response = await fetch(`${API}/oauth2/token`, {
		method: 'POST',
		headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
		body: JSON.stringify({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		// The cause can hold the request, so it is not passed on.
		throw new Error('Sakari sign-in: no answer from the server.');
	});
	if (!response.ok)
		throw [400, 401, 403].includes(response.status)
			? failed(
					401,
					'the credentials were not accepted, so check the Client ID and Client Secret',
				)
			: failed(
					response.status,
					response.status === 429
						? 'too many requests, so wait before you try again'
						: 'the server had a fault',
				);
	const { access_token } = Object(await response.json().catch(() => undefined));
	if (typeof access_token !== 'string' || !/^[!-~]+$/.test(access_token))
		throw new Error('Sakari sign-in: the answer held no token.');
	// Sakari does not say how long a token lasts, so none is kept for longer than
	// ten minutes.
	const soon = Date.now() + 600_000;
	return {
		token: access_token,
		until: Math.min(soon, (ends(access_token) ?? soon) - 30_000),
	};
}

/** One token per sign-in, shared by calls that arrive together. */
async function grant(clientId: string, clientSecret: string, refused?: string) {
	const id = createHash('sha256')
		.update(`${clientId}\n${clientSecret}`)
		.digest('hex');
	const held = grants.get(id);
	const known = await held?.catch(() => undefined);
	if (known && known.token !== refused && known.until > Date.now())
		return { token: known.token, held: true };
	const newer = grants.get(id);
	const pending =
		newer && newer !== held ? newer : exchange(clientId, clientSecret);
	if (grants.size >= 500 && !grants.has(id))
		grants.delete(grants.keys().next().value!);
	grants.set(id, pending);
	try {
		return { token: (await pending).token, held: false };
	} catch (error) {
		if (grants.get(id) === pending) grants.delete(id);
		throw error;
	}
}

/** An account record holds its API credentials and the settings of connected apps. */
function closed(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(closed);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !['apiCredentials', 'integrations'].includes(name))
			.map(([name, inner]) => [name, closed(inner)]),
	);
}

/** The address of a webhook can carry a password or a token. */
function masked(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(masked);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) => [
			name,
			['destination', 'url'].includes(name) ? hidden(inner) : masked(inner),
		]),
	);
}

type Whole = { read: Id; fields: string[]; same?: string[] };
/**
 * Sakari takes these records whole, or does not say that it keeps what is left
 * out. So they are read first and sent along. What must not change by the way
 * (same) is read again afterwards.
 */
const WHOLE: Partial<Record<Id, Whole>> = {
	'contacts.update': {
		read: 'contacts.get',
		fields: ['firstName', 'lastName', 'email', 'attributes', 'mobile'],
		same: ['mobile', 'lists', 'optIn', 'blocked'],
	},
	'contacts.setMobileNumber': {
		read: 'contacts.get',
		fields: ['firstName', 'lastName', 'email', 'attributes'],
		same: ['lists', 'optIn', 'blocked'],
	},
	'campaigns.update': {
		read: 'campaigns.get',
		fields: [
			'description',
			'fieldMappings',
			'filters',
			'media',
			'phoneNumberFilter',
			'schedule',
			'reporting',
		],
		same: ['trigger', 'filters', 'schedule', 'phoneNumberFilter', 'paused'],
	},
	'meetings.update': {
		read: 'meetings.get',
		fields: [
			'id',
			'name',
			'start',
			'end',
			'calendar',
			'cancelled',
			'hosts',
			'attendees',
			'notes',
			'conferencing',
		],
	},
	'meetingEvents.update': {
		read: 'meetingEvents.get',
		fields: [
			'name',
			'description',
			'durations',
			'calendar',
			'allowAdditionalAttendees',
			'availability',
			'bufferTime',
			'minimumNotice',
			'enabled',
			'notifications',
			'styling',
			'hosts',
		],
	},
};

/** A place that was read as empty has nothing to send back. */
const filled = (values: unknown): Loose =>
	Object.fromEntries(
		Object.entries(Object(values)).filter(
			([, value]) => value != null && !(Array.isArray(value) && !value.length),
		),
	);
const defined = (values: Loose): Loose =>
	Object.fromEntries(
		Object.entries(values).filter(([, value]) => value !== undefined),
	);
const pick = (record: Loose, fields: string[]): Loose =>
	Object.fromEntries(
		fields
			.filter((name) => record[name] != null)
			.map((name) => [name, record[name]]),
	);
// A part of a record that has no schema of its own here.
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

/** A campaign is read in one form and written in another. */
function campaign(record: Loose, kept: Loose): Loose {
	if (Object(record.trigger).code !== 'M')
		throw new Error(
			'Sakari campaigns.update: only campaigns of the manual type are changed here, so nothing was changed. Change this one in Sakari.',
		);
	const { contacts, tags, list: from, q, attributes } = Object(record.filters);
	if (from || q || list(attributes).length)
		throw new Error(
			'Sakari campaigns.update: this campaign picks people by a list or conditions, which cannot be sent back, so nothing was changed. Change it in Sakari.',
		);
	return {
		...kept,
		trigger: { code: 'M' },
		filters: defined({
			contacts,
			tags: tags && list(tags).map((one) => Object(one).tag ?? one),
		}),
	};
}

/** The parts of a drip campaign and of a workflow that can only be read. */
function writable(id: Id, args: Loose): Loose {
	// The input schemas have checked these parts. They are read by name only.
	const named = (value: unknown) =>
		value && pick(Object(value), ['id', 'name']);
	// The same for the lines between the steps.
	const edges = (value: unknown) => list(value).map(filled);
	// And for the values a workflow starts with.
	const properties = (value: unknown) =>
		value
			? list(value).map((one) => pick(Object(one), ['name', 'dataType']))
			: undefined;
	if (id === 'dripCampaigns.update') {
		const trigger = Object(args.trigger);
		return {
			...defined({ ...args, description: args.description ?? undefined }),
			trigger: filled({
				...trigger,
				list: named(trigger.list),
				group: named(trigger.group),
				groups: list(trigger.groups).map(named),
			}),
			messages: list(args.messages).map((one) => {
				const { stats, media, ...rest } = Object(one);
				// An empty list says that the message has no picture, so it goes along.
				return {
					...filled(rest),
					...(Array.isArray(media) && { media: media.map(filled) }),
				};
			}),
		};
	}
	if (id === 'workflows.updateVersion')
		return defined({
			...args,
			edges: edges(args.edges),
			properties: properties(args.properties),
		});
	if (id === 'workflows.create' && args.definition) {
		const definition = Object(args.definition);
		return {
			...args,
			definition: defined({
				...definition,
				edges: edges(definition.edges),
				properties: properties(definition.properties),
			}),
		};
	}
	return args;
}

export async function send(resolved: string, id: Id, given: Loose) {
	const { key: clientSecret, clientId, accountId } = JSON.parse(resolved);
	const call = async (name: Id, route: Route, args: Loose) => {
		const ask = (token: string) =>
			run(
				name,
				route,
				{
					base: API,
					headers: { Authorization: `Bearer ${token}` },
					secrets: [clientSecret, clientId, token],
				},
				args,
				problem,
			);
		const first = await grant(clientId, clientSecret);
		return ask(first.token).catch(async (error) => {
			// A held token may have ended early. Status 401 means that nothing ran.
			if (!first.held || !(error instanceof ApiError) || error.status !== 401)
				throw error;
			return ask((await grant(clientId, clientSecret, first.token)).token);
		});
	};

	let route: Route = routes[id];
	let args = writable(id, defined(given));
	if (route.path.includes('{accountId}') && args.accountId === undefined)
		args = { ...args, accountId: accountId ?? (await only(id, call)) };

	if (id === 'webhooks.subscribe') {
		refuseHidden(args.url);
		const { username, password } = new URL(String(args.url));
		if (username || password)
			throw new Error(
				'Sakari webhooks.subscribe: give an address without a user name and password in it.',
			);
	}
	if (id === 'webhooks.unsubscribe') {
		if (args.webhookId !== undefined) {
			const destination = await addressOf(args, call);
			if (typeof destination !== 'string' || !destination)
				throw new Error(
					'Sakari webhooks.unsubscribe: there is no webhook with this id, so nothing was changed. webhooks.list has the ids.',
				);
			args = { ...pick(args, ['accountId']), url: destination };
		}
		refuseHidden(args.url);
		// The one place where a path part is an address, slashes included.
		const address = encodeURIComponent(String(args.url));
		route = { ...route, path: route.path.replace('{url}', () => address) };
	}
	if (id === 'contacts.import') {
		const file =
			typeof args.body === 'string' ? { url: args.body } : Object(args.body);
		args = { ...args, body: { ...file, contentType: 'text/csv' } };
	}
	if (/^contacts\.(create|createInLists|import)$/.test(id))
		args = { mergeStrategy: 'append', ...args };
	if (id === 'campaigns.createManual')
		args = { ...args, trigger: { code: 'M' } };
	// Starting either of these is an operation of its own.
	if (id === 'dripCampaigns.create') args = { ...args, activate: false };
	if (id === 'meetingEvents.create') args = { ...args, enabled: false };
	const whole = WHOLE[id];
	let before: Loose = {};
	if (whole) {
		before = Object(await call(whole.read, routes[whole.read], args)).data;
		if (!before || typeof before !== 'object')
			throw new Error(
				`Sakari ${id}: the record could not be read, so nothing was changed.`,
			);
		const kept = pick(before, whole.fields);
		if (args.attributes)
			args.attributes = {
				...Object(kept.attributes),
				...Object(args.attributes),
			};
		args = {
			...(id === 'campaigns.update' ? campaign(before, kept) : kept),
			...args,
		};
	}

	const reply = await call(id, route, args);
	if (whole?.same) {
		const after = Object(
			await call(whole.read, routes[whole.read], args).catch(() => undefined),
		).data;
		if (!after || typeof after !== 'object')
			throw new Error(
				`Sakari ${id}: the change was accepted, but the record could not be read again. Check it with ${whole.read} before you go on.`,
			);
		const other = whole.same.filter(
			(name) => !isDeepStrictEqual(before[name] ?? null, after[name] ?? null),
		);
		if (other.length)
			throw new Error(
				`Sakari ${id}: the change was saved, but Sakari also changed ${other.join(', ')} of this record. Compare it with ${whole.read} and put it right in Sakari before anyone is texted.`,
			);
	}
	if (id.startsWith('accounts.')) {
		const { amount, below } = Object(Object(reply).data);
		if (
			id === 'accounts.setAutoTopup' &&
			(Number.parseFloat(amount) !== args.amount ||
				Number.parseFloat(below) !== args.below)
		)
			throw new Error(
				'Sakari accounts.setAutoTopup: Sakari did not confirm these values, and automatic top-ups may be on with others. Check the outcome before retrying. accounts.disableAutoTopup turns them off.',
			);
		return closed(reply);
	}
	return id.startsWith('webhooks.') ? masked(reply) : reply;
}

/** The whole address of a webhook, which the list shows only in part. */
async function addressOf(
	{ accountId, webhookId }: Loose,
	// Replies of the list, read by name below.
	call: (name: Id, route: Route, args: Loose) => Promise<unknown>,
) {
	for (let offset = 0; offset < 10_000; ) {
		const { data, pagination } = Object(
			await call('webhooks.list', routes['webhooks.list'], {
				accountId,
				...(offset && { offset }),
			}),
		);
		const rows = list(data).map(Object);
		const found = rows.find(({ id }) => String(id) === String(webhookId));
		if (found) return found.destination;
		if (!Object(pagination).hasNext || !rows.length) return;
		offset += rows.length;
	}
}

/** The account of a sign-in that reaches one account only. */
async function only(
	id: Id,
	call: (name: Id, route: Route, args: Loose) => Promise<unknown>,
) {
	const { data, pagination } = Object(
		await call('accounts.list', routes['accounts.list'], {}),
	);
	const account = Array.isArray(data) ? data[0]?.id : undefined;
	if (!account || data.length > 1 || Object(pagination).hasNext)
		throw new Error(
			`Sakari ${id}: ${account ? 'these credentials reach several accounts' : 'no account was found'}, so give accountId, from ${account ? 'accounts.list' : 'Account Details in Sakari'}.`,
		);
	return account;
}
