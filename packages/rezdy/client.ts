import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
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

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { key } = JSON.parse(resolved);
	let sent = args;
	if (id === 'bookings.update') {
		// Rezdy does not change the card, and the one that was read is not complete.
		const { creditCard, ...body } = Object(args.body);
		sent = { ...args, body };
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
