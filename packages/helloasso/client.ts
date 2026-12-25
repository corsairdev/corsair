import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Credentials } from './signin';
import { forget, server, tokenFor } from './signin';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
type Account = { token: string } | Credentials;

/** HelloAsso gives the key of an association no right for these: https://dev.helloasso.com/docs/privil%C3%A8ges-et-r%C3%B4les */
const APP_ONLY = new Set<string>([
	'directory.searchForms',
	'directory.searchOrganizations',
	'forms.createEvent',
	'forms.listActivityTypes',
	'forms.setState',
	'orders.cancelFuturePayments',
	'payments.refund',
	'tags.get',
]);

// The body of a refusal can be anything. Its message can hold customer data, so only the code goes on.
function problem(status: number, body: unknown, id: string): Problem {
	const { errors } = Object(body);
	const { code } = Object(Array.isArray(errors) ? errors[0] : undefined);
	if (/MFA/.test(String(code)))
		return {
			code,
			text: 'HelloAsso wants a confirmation code of the administrator, so make this refund in HelloAsso',
		};
	if (status !== 403) return { code };
	return {
		code,
		text: id.startsWith('partner.')
			? 'only the key of a HelloAsso partner may do this'
			: APP_ONLY.has(id)
				? 'HelloAsso gives the key of an association no right for this, only a partner app it approved'
				: 'this key lacks the right for this, or does not manage this association',
	};
}

/** Whoever has one of these can open the document, or enter with the ticket. */
const LINKS = [
	'ticketUrl',
	'membershipCardUrl',
	'paymentReceiptUrl',
	'fiscalReceiptUrl',
	'qrCode',
];

/** Leaves out keys, and links that work without a sign-in. */
// Replies have passed no schema yet, so anything can come in.
function masked(id: Id, reply: unknown) {
	const links = id !== 'orders.getLinks';
	// The signing key is shown once, by the call that sets the address.
	const key = id.startsWith('partner.set');
	// Replies have passed no schema yet, so anything can come in.
	const clean = (value: unknown): unknown => {
		if (Array.isArray(value)) return value.map(clean);
		if (typeof value !== 'object' || value === null) return value;
		return Object.fromEntries(
			Object.entries(value)
				.filter(
					([name]) => name !== 'secret' && (key || name !== 'signatureKey'),
				)
				.map(([name, item]) => {
					// What the caller put in a checkout comes back as it was.
					if (name === 'metadata') return [name, item];
					if (links && LINKS.includes(name) && item) return [name, '[set]'];
					if (name === 'urlNotificationList' && Array.isArray(item))
						return [
							name,
							item.map((row) => ({
								...Object(clean(row)),
								url: hidden(Object(row).url),
							})),
						];
					return [name, clean(item)];
				}),
		);
	};
	return clean(reply);
}

/** Sends one operation with the key of an association or partner, or with the token of an OAuth sign-in. */
export async function request(resolved: string, id: Id, args: Loose) {
	const account: Account = JSON.parse(resolved);
	if (id.startsWith('partner.set')) refuseHidden(args.url);
	const route: Route = routes[id];
	const once = async (token: string, environment?: string) => {
		const { api, documents } = server(environment);
		const target: Target = {
			base: route.documents ? documents : `${api}/v5`,
			headers: { Authorization: `Bearer ${token}` },
			secrets: [token],
		};
		const reply = await run(id, route, target, args, problem);
		return route.reply === 'file' ? reply : masked(id, reply);
	};
	if ('token' in account) return once(account.token);
	const token = await tokenFor(id, account);
	try {
		return await once(token, account.environment);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// A refused token ran nothing, so the call goes out once more with a new one.
		forget(account, token);
		return once(await tokenFor(id, account), account.environment);
	}
}

export const send = request;
