import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { rezdyEndpointOutputSchemas as outputs } from './endpoints/types';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

/** The error codes of Rezdy: https://developers.rezdy.com/rezdyapi/index-supplier.html */
const REASONS: Record<string, string> = {
	2: 'Rezdy has no answer for this request',
	3: 'a rule of Rezdy or the supplier does not allow it',
	4: 'the API key is wrong or missing',
	5: 'the API key has expired',
	6: 'this API key may not do that',
	10: 'a required value is missing',
	11: 'the price is too low to cover the payment fees',
	12: 'the price is too low for the commission of the agent',
	13: 'this type of card is not accepted',
	14: 'this type of card is not accepted',
	15: 'the payment was not accepted',
	16: 'this supplier takes one item for each booking',
	17: 'the bank of the customer wants an extra confirmation',
	18: 'the quantity is below the minimum',
	19: 'the quantity is above the maximum',
	20: 'a system behind Rezdy had a fault',
	21: 'not enough seats are free in this session',
	22: 'there is no such session',
};

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { errorCode, seatsAvailable } = Object(
		Object(Object(body).requestStatus).error,
	);
	const reason = REASONS[errorCode];
	return {
		code: errorCode,
		text:
			reason && Number.isInteger(seatsAvailable)
				? `${reason}, ${seatsAvailable} left`
				: reason,
	};
}

/** The card a booking was paid with, without its number, security code and token. */
// Replies have passed no schema yet, so anything can come in.
function safe(booking: unknown) {
	const { creditCard } = Object(booking);
	if (!creditCard) return booking;
	const { cardNumber, cardSecurityNumber, cardToken, ...card } =
		Object(creditCard);
	return { ...Object(booking), creditCard: card };
}

/** A value that Rezdy would delete. */
// The stored booking has passed no schema yet, so anything can come in.
const kept = (value: unknown) =>
	value !== undefined &&
	value !== null &&
	value !== '' &&
	!(Array.isArray(value) && !value.length);
// The same goes for its lists.
const list = (value: unknown): Loose[] =>
	Array.isArray(value) ? value.map(Object) : [];

/** What an update would delete without a word. null and an empty list say that it is meant. */
function forgotten(was: Loose, now: Loose) {
	const found: string[] = [];
	const check = (
		place: string,
		before: Loose,
		after: Loose,
		names: string[],
	) => {
		for (const name of names)
			if (kept(before[name]) && after[name] === undefined)
				found.push(place + name);
	};
	/** Answers are lists of a label with a value, so one can be missing from the list. */
	const answers = (place: string, before: Loose, after: Loose) => {
		check(place, before, after, ['fields']);
		const sent = list(after.fields);
		if (!sent.length) return;
		// A label can be there twice, so each answer of the booking uses up one of the update.
		const lost = list(before.fields).some(({ label, value }) => {
			const at = sent.findIndex((answer) => answer.label === label);
			const [answer] = at < 0 ? [] : sent.splice(at, 1);
			return kept(value) && answer?.value === undefined;
		});
		if (lost) found.push(`${place}fields`);
	};
	const customer: Loose = Object(was.customer);
	// Rezdy makes `name` from the first and last name.
	const details = Object.keys(customer).filter((name) => name !== 'name');
	check('customer.', customer, Object(now.customer), details);
	answers('', was, now);
	check('', was, now, ['resellerComments', 'resellerReference']);
	const sent = list(now.items);
	for (const [place, item] of list(was.items).entries()) {
		const next = sent[place];
		if (!next) {
			found.push('items');
			break;
		}
		check(`items.${place}.`, item, next, ['pickupLocation']);
		const people = list(next.participants);
		// null and an empty list remove everyone on purpose.
		if (!people.length) continue;
		for (const [n, person] of list(item.participants).entries()) {
			const name = `items.${place}.participants.${n}`;
			if (people[n]) answers(`${name}.`, person, people[n]);
			else found.push(name);
		}
	}
	return found;
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
	// Replies differ per operation and pass its output schema later.
): Promise<unknown> {
	const { key } = JSON.parse(resolved);
	let sent = args;
	if (id === 'bookings.update') {
		const stored = outputs['bookings.get'].safeParse(
			await send(resolved, 'bookings.get', { orderNumber: args.orderNumber }),
		);
		if (!stored.success || !stored.data.booking)
			throw new Error(
				'Rezdy bookings.update was not sent, because the booking could not be read first.',
			);
		const lost = forgotten(stored.data.booking, Object(args.body));
		if (lost.length)
			throw new Error(
				`Rezdy bookings.update was not sent. Rezdy would delete ${lost.join(', ')}. Send them as bookings.get shows them, or null to clear one.`,
			);
		// Rezdy does not change the card, and the one that was read is not complete.
		const { creditCard, ...body } = Object(args.body);
		sent = { ...args, body };
	}
	if (id === 'products.update') {
		// Rezdy documents neither the id of a price option nor the value of a field here.
		const without = (records: unknown, name: string) =>
			Array.isArray(records)
				? list(records).map(({ [name]: _, ...rest }) => rest)
				: records;
		sent = {
			...args,
			...('priceOptions' in args && {
				priceOptions: without(args.priceOptions, 'id'),
			}),
			...('bookingFields' in args && {
				bookingFields: without(args.bookingFields, 'value'),
			}),
		};
	}
	let reply: unknown;
	try {
		reply = await run(
			id,
			routes[id],
			{
				base: 'https://api.rezdy.com',
				headers: { apiKey: key },
				secrets: [key],
			},
			sent,
			problem,
		);
	} catch (error) {
		// Rezdy answers 406 when the 100 calls of a minute are used up.
		if (error instanceof ApiError && error.status === 406)
			throw new ApiError(
				error.request,
				{
					url: id,
					ok: false,
					status: 429,
					statusText: 'Request failed',
					body: undefined,
				},
				`Rezdy ${id} failed (429): too many requests this minute, so wait before the next one.`,
				{ retryAfter: error.retryAfter },
			);
		throw error;
	}
	if (!id.startsWith('bookings.')) return reply;
	const { booking, bookings } = Object(reply);
	if (Array.isArray(bookings))
		return { ...Object(reply), bookings: bookings.map(safe) };
	return booking ? { ...Object(reply), booking: safe(booking) } : reply;
}
