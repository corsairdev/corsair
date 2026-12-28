import { routes } from './endpoints/routes';
import { inTurn, siteTarget } from './site';
import type { Problem, Raw, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;

const SAYS: Record<string, string> = {
	wpforms_writes_disabled:
		'changes are switched off on this site. Turn on "Enable MCP Write Access" in WordPress under WPForms > Tools > AI MCP',
	rest_no_route:
		'the site does not have the Abilities API. It needs WordPress 6.9 or later',
	wpforms_form_not_found: 'there is no form with this id',
	wpforms_field_not_found: 'the form has no field with this id',
	wpforms_field_type_unavailable:
		'the site does not have this type of field. fields.listTypes shows the ones it has',
	wpforms_invalid_title: 'the title is empty once the HTML is taken out',
};

/** An ability is missing when WPForms is too old, or when only Pro has it. */
const missing = (id: string) =>
	id.startsWith('entries.')
		? 'the site needs WPForms Pro for this'
		: `the site needs WPForms ${id === 'forms.list' || id === 'forms.get' || id === 'forms.getStats' ? '1.9.9' : '1.10.2'} or later for this, and it has to be switched on`;

// The body of a failed reply can be anything.
function problem(status: number, body: Raw, id: string): Problem {
	const { code, data } = Object(body);
	const { params } = Object(data);
	const own = Object.hasOwn(SAYS, String(code)) ? SAYS[code] : undefined;
	const text =
		status >= 300 && status < 400
			? 'the site sends calls on to another address. Use the exact address it opens at, with or without www. Its permalinks must not be set to Plain'
			: code === 'rest_ability_not_found'
				? missing(id)
				: status === 401
					? 'WordPress did not accept the credentials. They are a username and an application password of that user'
					: status === 403
						? 'the WordPress user may not do this in WPForms'
						: status === 404 && code === undefined
							? 'there is no such record, or no WordPress at this address. The permalinks of the site must not be set to Plain'
							: undefined;
	return { code, text: own ?? text, fields: Object.keys(Object(params)) };
}

/** Reads take everything under the name input in the address, changes in the body. */
// Arguments are typed per operation; here they are looked up by name.
function wrapped(route: Route, args: Record<string, Raw>) {
	if (route.body) return { route, args: { input: args } };
	const given = Object.entries(args).filter(([, value]) => value !== undefined);
	// WordPress refuses a read without any input.
	const sent = given.length
		? given.map(([name, value]) => [`input[${name}]`, value] as const)
		: [['input[]', ''] as const];
	return {
		route: { ...route, query: sent.map(([name]) => name) },
		args: Object.fromEntries(
			sent.map(([name, value]) => [name.replace('[]', ''), value]),
		),
	};
}

export async function send(
	resolved: string,
	id: Id,
	// Arguments are typed per operation; here they are looked up by name.
	args: Record<string, Raw>,
): Promise<Raw> {
	const { siteUrl, username, key } = JSON.parse(resolved);
	const target = siteTarget(siteUrl, username, key);
	const call = wrapped(routes[id], args);
	const work = async () => {
		const reply = await run(id, call.route, target, call.args, problem);
		const { updated } = Object(reply);
		if (id === 'fields.update' && Array.isArray(updated) && !updated.length) {
			const { form_id: _, field_id: _field, ...asked } = args;
			throw new Error(
				`WPForms ${id}: nothing was changed, because this type of field does not have ${Object.keys(asked).join(', ')}.`,
			);
		}
		return reply;
	};
	// WPForms reads the form, changes it and saves it whole, so two changes at once would undo each other.
	return args.form_id === undefined || routes[id].riskLevel === 'read'
		? work()
		: inTurn(JSON.stringify([target.base, Number(args.form_id)]), work);
}
