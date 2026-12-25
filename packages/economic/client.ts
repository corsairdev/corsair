import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

const TOKENS =
	'e-conomic did not accept the two tokens. The agreement grant token and the app secret token must belong together, and the company may have removed the app';

/**
 * The older API names the wrong fields as keys, `{ errors: { name: { errors } } }`,
 * the newer one in a list, `{ errors: [{ property }] }`.
 */
// The body of a refusal can be anything.
function problem(status: number, body: unknown): Problem {
	const { errorCode, errors } = Object(body);
	return {
		text: status === 401 ? TOKENS : undefined,
		code: errorCode,
		fields: Array.isArray(errors)
			? errors.map((one) => Object(one).property)
			: Object.keys(Object(errors)),
	};
}

/** How the older API writes these characters in a path. */
const SPECIAL = '<>*%:&/\\_ ?.#+';
const escaped = (value: unknown) =>
	String(value).replace(
		/[<>*%:&/\\_ ?.#+]/g,
		(one) => `_${SPECIAL.indexOf(one)}_`,
	);

function prepare(id: Id, args: Loose): Loose {
	const next = { ...args };
	for (const name of ['accountingYear', 'year'])
		if (routes[id].path.includes(`{${name}}`)) next[name] = escaped(args[name]);
	if (id === 'customers.getLineTemplate')
		next.productNumber = escaped(args.productNumber);
	if (id === 'suppliers.update') {
		const body = { ...Object(args.body) };
		// A read calls the number of a contact `number`, a change `supplierContactNumber`.
		for (const name of ['attention', 'supplierContact'])
			if (body[name])
				body[name] = {
					supplierContactNumber: body[name].number,
					...body[name],
				};
		next.body = body;
	}
	return next;
}

const HIDDEN = '[set]';
/** The server an address points to, without a sign-in, path or query. */
function hostOnly(address: string) {
	if (!URL.canParse(address)) return HIDDEN;
	const { protocol, host, href } = new URL(address);
	const open = `${protocol}//${host}/`;
	return href === open ? open : open + HIDDEN;
}
/** The address of a webhook and its headers can hold a key: who reads them could send as e-conomic. */
// One row of a reply that has not passed its schema yet, which refuses what is no record.
function closed(one: unknown): unknown {
	if (!one || typeof one !== 'object' || Array.isArray(one)) return one;
	const { url, customHeaders, ...rest } = Object(one);
	return {
		...rest,
		...(url && { url: hostOnly(String(url)) }),
		...(Array.isArray(customHeaders) && {
			customHeaders: customHeaders.map((header) => ({
				...Object(header),
				value: HIDDEN,
			})),
		}),
	};
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { key, appSecretToken } = JSON.parse(resolved);
	const route: Route = routes[id];
	const reply = await run(
		id,
		route,
		{
			// The newer APIs have their name and version in the path.
			base: /^\/\w+api\/v\d/.test(route.path)
				? 'https://apis.e-conomic.com'
				: 'https://restapi.e-conomic.com',
			headers: {
				'X-AgreementGrantToken': key,
				'X-AppSecretToken': appSecretToken,
			},
			secrets: [key, appSecretToken],
		},
		prepare(id, args),
		problem,
	);
	if (id === 'webhooks.get') return closed(reply);
	if (id === 'webhooks.list') {
		const { items } = Object(reply);
		return Array.isArray(items)
			? { ...Object(reply), items: items.map(closed) }
			: reply;
	}
	return reply;
}
