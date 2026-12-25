import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

const REASONS: Record<number, string> = {
	403: 'the API key does not allow this, or the plan does not include it',
	409: 'Crelate found a duplicate of this record',
};

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { Errors, retry_after_seconds: seconds } = Object(body);
	const first = Object(Array.isArray(Errors) ? Errors[0] : undefined);
	const wait = Number(seconds ?? undefined);
	return {
		code: first.Type,
		text: REASONS[status >= 400 ? status : Number(first.Code)],
		...(Number.isFinite(wait) && { wait: Math.max(0, wait) * 1000 }),
	};
}

/** Numbers that nothing here needs. Custom fields belong to the customer and stay as they are. */
const SECRET = /^(social_?security|pay_?card\w*|deposit_?account\w*)_?number$/i;
// Replies have passed no schema yet, so anything can come in.
function strip(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(strip);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !SECRET.test(name))
			.map(([name, part]) => [
				name,
				name === 'CustomFields' ? part : strip(part),
			]),
	);
}

/** The custom fields in a request, also those of each record in a bulk change. */
function customFields({ CustomFields, entities }: Loose) {
	const rows = Array.isArray(entities) ? entities : [];
	return [CustomFields, ...rows.map((row) => Object(row).CustomFields)];
}

/** Crelate shows a masked field as ***** or ***1234. Saving that would lose the real value. */
// Arguments differ per operation.
function refuseMasked(value: unknown) {
	if (typeof value === 'string' && /^(\*{5,}|\*{3,}[^*\s]{4})$/.test(value))
		throw new Error(
			`${value.replace(/[^*]/g, '')} is a value that Crelate masks. Give the whole value, or leave the field out.`,
		);
	if (value && typeof value === 'object')
		for (const part of Object.values(value)) refuseMasked(part);
}

/** Sends one operation with the API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	const hooks = id.startsWith('webhooks.');
	if (hooks) refuseHidden(args.url);
	if (routes[id].riskLevel !== 'read') refuseMasked(customFields(args));
	const { applicationId } = args;
	const decision = /^applications\.(approve|reject|block)$/.test(id);
	const reply = await run(
		id,
		routes[id],
		{
			base: 'https://app.crelate.com/api3',
			headers: { 'X-Api-Key': key },
			// Without this Crelate skips a field or filter it does not know and answers as if it had used it.
			query: { validation: 'strict' },
			secrets: [key],
		},
		decision
			? // Crelate wants the id in the body as well.
				{ IgnorePossibleMatches: false, ...args, ApplicationId: applicationId }
			: args,
		problem,
	);
	// A file is handed on as it came.
	if (!hooks) return id === 'artifacts.download' ? reply : strip(reply);
	const { Data, ...rest } = Object(reply);
	// A reply without its data stays that way, so the schema refuses it.
	if (Data === undefined) return reply;
	return {
		...rest,
		Data: JSON.parse(JSON.stringify(Data), (name, value) =>
			name === 'Url' ? hidden(value) : value,
		),
	};
}
