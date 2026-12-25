import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Credentials } from './signin';
import { forget, tokenFor } from './signin';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
type Account = Credentials & { companyId?: string };

// `message` is a text or the refused fields with their reasons. Those can hold customer data, so only the names go on.
function problem(status: number, body: unknown, id: string): Problem {
	const { error, message } = Object(body);
	return {
		// Codes look like already_emitted; any other text is a title or a sentence.
		code: /^[a-z]+(_[a-z]+)+$/.test(String(error)) ? error : undefined,
		fields:
			typeof message === 'object' && message !== null
				? Object.keys(message)
				: [],
		text:
			status === 403
				? 'the user this key belongs to lacks the right for this, or the state of the document does not allow it'
				: status === 503 && /transmit|Electronic|Platform/.test(id)
					? 'the approved platform cannot be reached'
					: undefined,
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

/** Sends one operation, and once more with a new token when the token was refused. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { publicKey, secretKey, companyId }: Account = JSON.parse(resolved);
	const credentials = { publicKey, secretKey };
	// The list of companies stands above any one of them.
	const place =
		companyId && !id.startsWith('companies.') ? company(companyId) : base;
	const once = (token: string) =>
		run(
			id,
			routes[id],
			{
				base: place,
				headers: { Authorization: `Bearer ${token}` },
				secrets: [token, secretKey],
			},
			args,
			problem,
		);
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
