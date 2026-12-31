import { createHash } from 'node:crypto';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

const BASE = 'https://api.beds24.com/v2';

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const said = String(Object(body).error);
	return {
		text: /^Usage limit exceeded/i.test(said)
			? 'the credits of these 5 minutes are used up'
			: undefined,
	};
}

type Entry = { until: number; token: Promise<string>; minted: boolean };
/** Tokens by what was saved. A token costs credits and lasts a day, so it is kept. */
const tokens = new Map<string, Entry>();
const TOKEN: Route = {
	method: 'GET',
	path: '/authentication/token',
	riskLevel: 'read',
	description: '',
};

// Whatever a failed call threw.
const refused = (error: unknown) =>
	error instanceof ApiError && error.status === 401;

/** Trades the refresh token for a token. A long life token cannot be traded and is used as it is. */
function enter(saved: string, id: string) {
	const have = tokens.get(id);
	if (have && have.until > Date.now()) return have;
	const entry: Entry = {
		// Until the reply says how long it lasts.
		until: Date.now() + 60_000,
		minted: true,
		token: run(
			'sign-in',
			TOKEN,
			{ base: BASE, headers: { refreshToken: saved }, secrets: [saved] },
			{},
			problem,
		).then(
			(reply) => {
				const { token, expiresIn } = Object(reply);
				if (typeof token !== 'string' || !/^[!-~]+$/.test(token))
					throw new Error('Beds24 sign-in gave no token.');
				const seconds = Number(expiresIn);
				if (seconds > 0) entry.until = Date.now() + (seconds - 60) * 1000;
				return token;
			},
			(error) => {
				// The reference gives 400 for a refused trade, the server answers 401.
				if (!(error instanceof ApiError && [400, 401].includes(error.status)))
					throw error;
				entry.minted = false;
				// A long life token stays the same, so the exchange is not tried again for an hour.
				entry.until = Date.now() + 3_600_000;
				return saved;
			},
		),
	};
	if (tokens.size >= 500) tokens.delete(tokens.keys().next().value ?? '');
	tokens.set(id, entry);
	entry.token.catch(() => {
		if (tokens.get(id) === entry) tokens.delete(id);
	});
	return entry;
}

/** What Beds24 calls the change that an operation makes. */
const FIXED: Partial<Record<Id, Loose>> = {
	'messages.addNote': { source: 'internalNote' },
	'airbnb.connectRoom': { action: 'connectToExistingRoom' },
	'airbnb.disconnectRoom': { action: 'disconnectRoom' },
	'payments.createCheckout': { action: 'createStripeSession' },
	'payments.charge': { action: 'chargePaymentMethod' },
	'payments.refund': { action: 'refundCharge' },
	'payments.release': { action: 'releaseCharge' },
	'payments.capture': { action: 'captureCharge' },
	'payments.detachCard': { action: 'detachPaymentMethod' },
};
const LISTS = [
	'bookings',
	'rooms',
	'fixedPrices',
	'accounts',
	'properties',
	'settings',
];

/** Calendar links in the settings of a channel: whoever has one can read the calendar. */
const LINK = /ical\w*uri\d?$/i;
// The settings of each channel have their own shape.
function links(value: unknown): unknown[] {
	if (typeof value !== 'object' || !value) return [];
	return Object.entries(value).flatMap(([name, item]) =>
		LINK.test(name) ? [item] : links(item),
	);
}

/** Beds24 takes a list of records in every change. */
async function prepare(id: Id, args: Loose): Promise<Loose> {
	if (id === 'calendar.list') {
		// Without any of these, Beds24 returns empty days.
		const chosen = Object.keys(args).some((name) => name.startsWith('include'));
		return chosen
			? args
			: {
					...args,
					includePrices: true,
					includeNumAvail: true,
					includeMinStay: true,
					includeOverride: true,
				};
	}
	const route: Route = routes[id];
	if (!route.whole) return args;
	const list = LISTS.find((name) => Array.isArray(args[name]));
	if (id === 'bookings.create')
		// Beds24 would book a full room as well, so it has to be asked not to.
		return {
			body: [args.bookings].flat().map((booking) => {
				const { actions, ...rest } = Object(booking);
				const checkAvailability = Object(actions).checkAvailability ?? true;
				return { ...rest, actions: { ...actions, checkAvailability } };
			}),
		};
	if (id === 'channels.updateSettings') refuseHidden(...links(args.settings));
	if (list) return { body: args[list] };
	if (id === 'bookings.deleteInfoItem')
		return {
			body: [{ id: args.bookingId, infoItems: [{ id: args.infoItemId }] }],
		};
	if (id === 'airbnb.importListing')
		return {
			body: [
				{
					action:
						args.propertyId === undefined
							? 'importAsNewProperty'
							: 'importToExistingProperty',
					...args,
				},
			],
		};
	const { attachment, ...rest } = args;
	if (!attachment) return { body: [{ ...FIXED[id], ...rest }] };
	// The input schema for an attachment is FileInputSchema.
	const file = await resolveFileInput(attachment as FileInput, {
		// Beds24 takes requests of about 1 MB, and base64 adds a third.
		maxBytes: 700 * 1024,
		httpsOnly: true,
	});
	return {
		body: [
			{
				...rest,
				attachment: Buffer.from(file.bytes).toString('base64'),
				attachmentName: file.filename,
				attachmentMimeType: file.contentType,
			},
		],
	};
}

// The reply has passed no schema yet.
const filled = (value: unknown) =>
	typeof value === 'object'
		? Object.keys(value ?? {}).length > 0
		: Boolean(value);

/** Refuses a reply in which nothing worked. When a part did, the reply says which. */
// The reply has passed no schema yet.
function settled(id: Id, reply: unknown) {
	const { riskLevel, empty }: Route = routes[id];
	if (riskLevel === 'read' || empty) return;
	if (!Array.isArray(reply)) return;
	if (!reply.length)
		// Beds24 promises one entry for each record.
		throw new Error(
			`Beds24 ${id}: the answer does not say what happened. Check the outcome before retrying.`,
		);
	const entries = reply.map(Object);
	// The reference: success false "does not necessarily mean that nothing has changed".
	const done = entries.some(
		(entry) =>
			entry.success !== false || filled(entry.new) || filled(entry.modified),
	);
	if (done) return;
	// Which value of which record. The messages can hold data of guests.
	const places = entries.slice(0, 12).map(({ errors }, place) => {
		const fields = (Array.isArray(errors) ? errors.map(Object) : [])
			.map(({ field }) => String(field))
			.filter((field) => /^[a-z][\w.[\]]{0,63}$/i.test(field));
		return `record ${place + 1}${fields.length ? ` (${[...new Set(fields)].join(', ')})` : ''}`;
	});
	throw new Error(
		`Beds24 ${id}: the answer reports an error for ${places.join(', ')}, and nothing that was created or modified. A part can still have changed. Check the outcome before retrying.`,
	);
}

/** An address, only as far as its host: the path of a webhook or a calendar link can be its secret. */
// The reply has passed no schema yet.
function origin(raw: unknown) {
	const address = hidden(raw);
	return typeof address === 'string'
		? address.replace(/^([a-z]+:\/\/[^/?]*)[/?].+$/i, '$1/[set]')
		: address;
}

/** Leaves out the card tokens of a booking and the secret header of a webhook, and shortens private links. */
// The reply has passed no schema yet.
function safe(id: Id, reply: unknown) {
	if (id === 'channels.getSettings')
		return JSON.parse(JSON.stringify(reply), (name, value) =>
			// Beds24 makes the links of an export from its seed.
			name === 'seed' ? undefined : LINK.test(name) ? origin(value) : value,
		);
	if (id.startsWith('bookings.') && Array.isArray(reply))
		// What a change created or modified can repeat a card token.
		return JSON.parse(JSON.stringify(reply), (name, value) =>
			['stripeToken', 'pcibookingToken'].includes(name) ? undefined : value,
		);
	const { data } = Object(reply);
	if (
		!['bookings.list', 'properties.list'].includes(id) ||
		!Array.isArray(data)
	)
		return reply;
	return {
		...Object(reply),
		data: data.map((record) => {
			const { stripeToken: _, pcibookingToken: __, ...rest } = Object(record);
			if (id === 'bookings.list' || !rest.webhooks) return rest;
			const { customHeader: ___, ...webhooks } = Object(rest.webhooks);
			return {
				...rest,
				webhooks: {
					...webhooks,
					...('url' in webhooks && { url: origin(webhooks.url) }),
				},
			};
		}),
	};
}

/** Sends one operation with a token for the saved refresh token. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key: saved }: { key: string } = JSON.parse(resolved);
	const place = createHash('sha256').update(saved).digest('hex');
	const input = await prepare(id, args);
	const call = async (token: string) => {
		const reply = await run(
			id,
			routes[id],
			{ base: BASE, headers: { token }, secrets: [token, saved] },
			input,
			problem,
		);
		if (id === 'account.get' && Object(reply).validToken !== true)
			// Beds24 answers 200 here for a token it does not know. As 401 it is renewed like any other.
			throw new ApiError(
				{ method: 'GET', url: id },
				{
					url: id,
					ok: false,
					status: 401,
					statusText: 'Request failed',
					body: undefined,
				},
				`Beds24 ${id} failed (401): the credentials were not accepted.`,
			);
		return reply;
	};
	const first = enter(saved, place);
	const reply = await call(await first.token).catch(async (error) => {
		// Without a valid token nothing was done, so a change is safe to send again.
		if (!refused(error)) throw error;
		// Another call may have renewed it by now.
		if (tokens.get(place) === first) tokens.delete(place);
		// The saved token itself was refused. The next call tries the exchange again.
		if (!first.minted) throw error;
		return call(await enter(saved, place).token);
	});
	settled(id, reply);
	return safe(id, reply);
}
