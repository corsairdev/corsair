import { z } from 'zod';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// The body of a failed reply can be anything. Its message can hold customer data, so only field names are used.
function problem(status: number, body: unknown): Problem {
	const { errors, statusCode } = Object(body);
	// Version 1 answers 200 and names the real status in the body.
	const real = status < 300 ? statusCode : status;
	return {
		text:
			real === 403
				? 'the API token has no permission for this. Give it one in Settings > Store > API Access'
				: undefined,
		fields:
			errors && typeof errors === 'object' ? Object.keys(errors) : undefined,
	};
}

/**
 * Names of what stays out of replies, compared without case and underscores: codes that unlock a customer's device
 * or an employee's account, licence and ID numbers, signatures, and keys and tokens of other services.
 */
const SECRET =
	/(security|unlock|pass)code$|password|(access|provider|device|unlock)pin$|unlockpattern$|signature$|portalkey$|secret|apikey$|token$|(private|signature)key$|licen[cs]e(number|image)?$|idnumber$/;
/** All that is shown of a payment method. The rest can be the setup of the payment provider. */
const METHOD = new Set([
	'id',
	'name',
	'type',
	'category',
	'payment_type',
	'Currency',
	'environment',
	'is_show_on_checkout',
	'TerminalName',
]);
/** Fields of the store itself, by names people chose. */
const CUSTOM = /^(customer_)?custom_?fields$/i;

// Replies have passed no schema yet, so anything can come in.
function strip(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(strip);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) => !SECRET.test(name.replace(/[^a-z0-9]/gi, '').toLowerCase()),
			)
			.map(([name, part]) => [name, CUSTOM.test(name) ? part : strip(part)]),
	);
}
// The same: a reply that is no list of methods goes on to the schema, which refuses it.
function methods(reply: unknown): unknown {
	const { data } = Object(reply);
	if (!Array.isArray(data)) return strip(reply);
	return {
		...Object(reply),
		data: data.map((method) =>
			Object.fromEntries(
				Object.entries(Object(method)).filter(([name]) => METHOD.has(name)),
			),
		),
	};
}

/** Sends one operation with the API token and returns the reply as it came. */
function request(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	return run(
		id,
		routes[id],
		{
			base: 'https://api.repairdesk.co/api/web',
			headers: { Authorization: `Bearer ${key}` },
			secrets: [key],
		},
		args,
		problem,
	);
}

const some = z.union([z.string(), z.number()]);
const saved = z.object({
	data: z.object({
		devices: z.array(
			z.object({
				id: some,
				parts: z.array(z.object({ crossId: some })).nullish(),
			}),
		),
	}),
});
type Change = {
	summary: { id: string | number };
	devices: {
		id: string | number;
		Parts?: { id: string | number | null }[];
	}[];
};
/** RepairDesk adds a line or part whose id it does not know, so sending one with a wrong id would put it on the ticket and its bill twice. */
async function withKnownIds(resolved: string, args: Loose) {
	// The input schema has checked these.
	const { summary, devices } = args as Change;
	const ticket = saved.safeParse(
		await request(resolved, 'tickets.getDetails', { ticket_id: summary.id }),
	);
	const refuse = (words: string) => {
		throw new Error(
			`RepairDesk tickets.update: ${words}. Nothing was changed.`,
		);
	};
	if (!ticket.success)
		return refuse('the ticket could not be read first in a shape this knows');
	const lines = new Map(
		ticket.data.data.devices.map(({ id, parts }) => [
			String(id),
			new Set(parts?.map(({ crossId }) => String(crossId))),
		]),
	);
	return {
		...args,
		devices: devices.map(({ Parts, ...line }, at) => {
			const known = lines.get(String(line.id));
			if (!known && String(line.id) !== '0')
				refuse(
					`devices.${at}.id is no line of this ticket. Use 0 for a new line`,
				);
			if (!Parts) return line;
			return {
				...line,
				Parts: Parts.map(({ id, ...part }, n) => {
					if (id === null) return part;
					if (!known?.has(String(id)))
						refuse(
							`devices.${at}.Parts.${n}.id is no part of this line. Use the crossId from tickets.getDetails, or null for a new part`,
						);
					return { id, ...part };
				}),
			};
		}),
	};
}

export async function send(resolved: string, id: Id, args: Loose) {
	const reply = await request(
		resolved,
		id,
		id === 'tickets.update' ? await withKnownIds(resolved, args) : args,
	);
	if (id === 'goodsReceived.export') return reply;
	return id === 'invoices.listPaymentMethods' ? methods(reply) : strip(reply);
}
