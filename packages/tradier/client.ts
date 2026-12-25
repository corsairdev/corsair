import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { REASONS } from './reasons';
import type { Problem } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

/** The documented reason in a refusal, found by its code or its sentence. */
const reason = (said: string) =>
	Object.entries(REASONS).find(
		([code, sentence]) =>
			new RegExp(`\\b${code}\\b`).test(said) ||
			said.toLowerCase().includes(sentence.slice(0, 60).toLowerCase()),
	);

/** The body of a refusal can be anything, and is often plain text. */
function problem(status: number, body: unknown, id: string): Problem {
	const said = typeof body === 'string' ? body : JSON.stringify(body ?? '');
	// Tradier answers 400 and not 429 when there were too many calls.
	const quota = /quota violation(?:: expires (\d+))?/i.exec(said);
	if (status === 400 && quota)
		throw new ApiError(
			{ method: routes[id as Id].method, url: id },
			{
				url: id,
				ok: false,
				status: 429,
				statusText: 'Request failed',
				body: undefined,
			},
			`Tradier ${id} failed (429): too many calls in this minute. Wait a minute.`,
			{
				retryAfter: quota[1]
					? Math.max(0, Number(quota[1]) - Date.now())
					: undefined,
			},
		);
	const [code, text] = reason(said) ?? [];
	return { code, text };
}

const CLASS = /^orders\.(place|preview)(\w+)$/;

/** An order goes out as a form: every leg has its number in the field names. */
function prepare(id: Id, args: Loose): Loose {
	const [, verb, kind] = CLASS.exec(id) ?? [];
	const sent: Loose = Object.fromEntries(
		Object.entries(args).map(([name, value]) => [
			name,
			// Tradier takes every list as one text with commas.
			Array.isArray(value) && value.every((one) => typeof one !== 'object')
				? value.join(',')
				: value,
		]),
	);
	if (!verb || !kind) return sent;
	const { equity, options, legs, ...order } = sent;
	const all = legs ?? (equity ? [equity, ...(options as object[])] : []);
	for (const [i, leg] of (all as object[]).entries())
		for (const [name, value] of Object.entries(leg))
			order[`${name}[${i}]`] = value;
	order.class = kind.toLowerCase();
	if (verb === 'preview') order.preview = 'true';
	return order;
}

/**
 * Tradier makes its JSON from XML. A list with one entry comes as that entry alone,
 * and an empty list as the text null. These are the lists, as parent and name.
 */
const LISTS = new Set([
	'profile.account',
	'orders.order',
	'order.leg',
	'history.event',
	'history.day',
	'gainloss.closed_position',
	'positions.position',
	'.position-groups',
	'position-groups.symbols',
	'position-group.symbols',
	'quotes.quote',
	'options.option',
	'strikes.strike',
	'expirations.expiration',
	'expirations.date',
	'securities.security',
	'days.day',
	'series.data',
	'balances.balance',
	'watchlists.watchlist',
	'items.item',
]);
const PARENTS = new Set([...LISTS].map((one) => one.split('.')[0]));

// Any reply: only the lists above change.
function lists(value: unknown, parent = ''): unknown {
	if (Array.isArray(value)) return value.map((one) => lists(one, parent));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) => {
			const list = LISTS.has(`${parent}.${name}`);
			if (inner === 'null' && (list || PARENTS.has(name))) return [name, null];
			const found = lists(inner, name);
			return [
				name,
				list && found !== null && !Array.isArray(found) ? [found] : found,
			];
		}),
	);
}

export async function send(key: string, id: Id, args: Loose) {
	const reply = lists(
		await run(
			id,
			routes[id],
			{
				base: 'https://api.tradier.com',
				headers: { Authorization: `Bearer ${key}` },
				secrets: [key],
			},
			prepare(id, args),
			problem,
		),
	);
	// Tradier says 200 also when a later system refused the order. Then there is no ID.
	const placed = reply as { order?: { id?: unknown } | null } | null;
	if (id.startsWith('orders.place') && !placed?.order?.id)
		throw new Error(
			`Tradier ${id}: the answer has no order ID, so it is unclear if the order was received. Look in orders.list before you try again.`,
		);
	return reply;
}
