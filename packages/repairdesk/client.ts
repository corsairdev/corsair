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

/** Codes that unlock a customer's device or an employee's account, and signatures. */
const PRIVATE = new Set([
	'security_code',
	'securityCode',
	'accesspin',
	'payment_provider_pin',
	'signature',
	'post_signature',
	'portal_key',
]);

/** Keys and tokens of the payment provider, which come with a payment method. */
const PAYMENT_KEYS = new Set([
	'token',
	'ApiKey',
	'BerearToken',
	'SignatureKey',
]);

/** Sends one operation with the API token. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	const reply = await run(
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
	return id === 'goodsReceived.export'
		? reply
		: JSON.parse(JSON.stringify(reply), (name, value) =>
				PRIVATE.has(name) ||
				(id === 'invoices.listPaymentMethods' && PAYMENT_KEYS.has(name))
					? undefined
					: value,
			);
}
