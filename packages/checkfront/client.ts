import { routes } from './endpoints/routes';
import { host } from './host';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { error, request } = Object(body);
	// A code such as invalid_token. Anything else could be a sentence with customer data.
	const code = [error, Object(Object(request).error).id].find((value) =>
		/^[a-z]+(_[a-z]+)+$/.test(String(value)),
	);
	return {
		code,
		text:
			status === 401 || code === 'invalid_token'
				? 'the sign-in was not accepted, so sign in to Checkfront again'
				: undefined,
	};
}

/** Writes values the way Checkfront documents them. */
function prepare(id: keyof typeof routes, args: Loose): Loose {
	if (id === 'bookings.markPaid')
		return { ...args, status_id: 'PAID', set_paid: 1 };
	return Object.fromEntries(
		Object.entries(args).map(([name, value]) => {
			if (typeof value === 'boolean' && !id.startsWith('items.'))
				return [name, value ? 1 : 0];
			const day =
				id.startsWith('items.') &&
				['start_date', 'end_date', 'date'].includes(name);
			return [name, day ? String(value).replaceAll('-', '') : value];
		}),
	);
}

/**
 * Leaves out the tokens of others: `token` opens the pages of a customer, and `feed_token` the calendar of a staff member.
 * The reply has passed no schema yet, so anything can come in.
 */
function safe(id: keyof typeof routes, reply: unknown) {
	const without = (record: unknown, name: string) => {
		if (typeof record !== 'object' || !record || Array.isArray(record))
			return record;
		const { [name]: _, ...rest } = record as Loose;
		return rest;
	};
	// The list is as unchecked as the record in it.
	const all = (list: unknown, name: string) =>
		Array.isArray(list)
			? list.map((item) => without(item, name))
			: typeof list === 'object' && list
				? Object.fromEntries(
						Object.entries(list).map(([key, item]) => [
							key,
							without(item, name),
						]),
					)
				: list;
	if (id === 'bookings.getInvoice') {
		// Checkfront does not say whether the invoice comes as HTML or inside JSON.
		try {
			return JSON.parse(String(reply));
		} catch {
			return reply;
		}
	}
	const { account, booking, 'booking/index': index } = Object(reply);
	if (id === 'company.listStaff')
		return { ...Object(reply), account: all(account, 'feed_token') };
	if (id === 'bookings.list')
		return { ...Object(reply), 'booking/index': all(index, 'token') };
	if (id === 'bookings.get')
		return { ...Object(reply), booking: without(booking, 'token') };
	return reply;
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { host: address, token } = JSON.parse(resolved);
	return safe(
		id,
		await run(
			id,
			routes[id],
			{
				base: `https://${host(address)}`,
				headers: { Authorization: `Bearer ${token}` },
				secrets: [token],
			},
			prepare(id, args),
			problem,
		),
	);
}
