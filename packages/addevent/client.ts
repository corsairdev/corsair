import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments differ per operation and are checked by its schema.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// AddEvent names each refused field beside a reason. A reason can repeat a value, so only the names go on.
function problem(status: number, body: unknown): Problem {
	const {
		property_validation_errors: fields,
		invalid_param_responses: params,
	} = Object(body);
	return {
		text:
			status === 403
				? 'the plan does not include the API, or the account reached a limit of its plan'
				: undefined,
		fields: [fields, params].flat().map((row) => Object(row).name),
	};
}

/** Replies give the id of a calendar as a number, and a request wants these ids as text. */
const IDS = [
	'calendar_id',
	'rsvp_form_id',
	'landing_page_template_id',
	'embeddable_calendar_template_id',
];

/** Sends one operation with an API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	const target: Target = {
		base: 'https://api.addevent.com/calevent/v2',
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const sent = Object.fromEntries(
		Object.entries(args).map(([name, value]) => [
			name,
			IDS.includes(name) && typeof value === 'number' ? String(value) : value,
		]),
	);
	return run(id, routes[id], target, sent, problem);
}
