import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Credentials } from './signin';
import { forget, tokenFor } from './signin';
import type { Problem, Route } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
type Account = Credentials & { companyId?: string };

// Evoliz's own reasons are not repeated, so the common ones are said here.
const HINTS: readonly [field: RegExp, text: string][] = [
	[
		/(^|\.)vat_rate$/,
		'vat_rate has to be one of settings.listVatRates, and is left out for a line without VAT',
	],
	[/^amount$/, 'amount may be more than what is left to pay'],
	[
		/^business_process$/,
		'business_process is needed when the company uses electronic invoicing',
	],
];

// `message` is a text or the refused fields with their reasons. Those can hold customer data, so only the names go on.
function problem(status: number, body: unknown, id: string): Problem {
	const { error, message } = Object(body);
	const names =
		typeof message === 'object' && message !== null ? Object.keys(message) : [];
	const hint = HINTS.find(([field]) => names.some((name) => field.test(name)));
	return {
		// Codes look like already_emitted; any other text is a title or a sentence.
		code: /^[a-z]+(_[a-z]+)+$/.test(String(error)) ? error : undefined,
		fields: names,
		text:
			status === 403
				? 'the user this key belongs to lacks the right for this, or the state of the document does not allow it'
				: status === 503 && /transmit|Electronic|Platform/.test(id)
					? 'the approved platform cannot be reached'
					: hint?.[1],
	};
}

const base = 'https://www.evoliz.io/api/v1';
const company = (id: string) => {
	const number = id.trim();
	if (!/^\d{1,12}$/.test(number))
		throw new Error(
			'The Evoliz customer number holds digits only. It stands below your name in Evoliz, before the hyphen.',
		);
	return `${base}/companies/${number}`;
};

/** With a webdoc link the client views and pays a document, so a reply only says that there is one. */
// Replies differ per operation.
function hideLinks(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(hideLinks);
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			name === 'webdoc' && item ? '[set]' : hideLinks(item),
		]),
	);
}

/** Sends one operation, and once more with a new token when the token was refused. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { publicKey, secretKey, companyId }: Account = JSON.parse(resolved);
	const credentials = { publicKey, secretKey };
	// The list of companies stands above any one of them.
	const place =
		companyId && !id.startsWith('companies.') ? company(companyId) : base;
	const route: Route = routes[id];
	const once = async (token: string) => {
		const reply = await run(
			id,
			route,
			{
				base: place,
				headers: { Authorization: `Bearer ${token}` },
				secrets: [token, secretKey],
			},
			args,
			problem,
		);
		return route.reply === 'file' ? reply : hideLinks(reply);
	};
	const token = await tokenFor(id, credentials);
	try {
		return await once(token);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// A refused token ran nothing.
		forget(credentials, token);
		return once(await tokenFor(id, credentials));
	}
}
