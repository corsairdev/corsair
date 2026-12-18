import { createHmac } from 'node:crypto';
import type {
	PluginWebhookContract,
	WebhookContractRequest,
} from '../packages/corsair/core/index.ts';

// What check-webhook-contract.ts holds a plugin's `webhookContract` to. Hub runs that contract on every delivery to a
// cloud app (apps/cloud-runtime/src/webhook-verify.mjs there); without one, the events of a plugin reach nobody in Cloud.

/** What the plugin was before this change: `null` for a new one. */
export type Before = { hadWebhooks: boolean; hadContract: boolean } | null;

/**
 * Whether this change owes a contract: a plugin that gets webhooks with it does, and one that has a contract keeps it.
 * The plugins from before the contract existed (12-2026) owe none until someone adds it.
 */
export function owesContract(before: Before): boolean {
	return before === null || before.hadContract || !before.hadWebhooks;
}

/** An assertion that something is true, as jest, node:assert and chai write it. */
const EXPECTS_TRUE =
	/\b(?:toBe|toEqual|toStrictEqual|equal|strictEqual)\((?:[^;]*?,)?\s*true\s*[,)]|\btoBeTruthy\(|\bassert(?:\.ok)?\(/;

/**
 * Whether a test file shows a contract accepting a delivery: it names one (the factory's `webhookContract`, or its own
 * export like `polarWebhookContract`), calls `verify`, and expects something to be true. Read, not run: CI's test jobs
 * run it.
 */
export function expectsAcceptance(test: string): boolean {
	return (
		/webhookContract/i.test(test) &&
		/\bverify\b/.test(test) &&
		EXPECTS_TRUE.test(test)
	);
}

/** An `eventName` call expected to be something other than null: `expect(…).toBe('x')`, or inside `assert.equal(…, 'x')`. */
const EXPECTS_A_NAME =
	/\beventName\b[^;]{0,400}?\.(?:toBe|toEqual|toStrictEqual)\((?!\s*null\s*\))|\b(?:equal|strictEqual|deepEqual)\([^;]{0,400}?\beventName\b[^;]{0,400}?,\s*(?!null\b)[^\s)]/;

/**
 * Whether a test file shows a contract naming an event. The scaffold's answers null until someone fills it in, and Hub
 * drops a delivery it has no name for without a word to anyone.
 */
export function expectsEventName(test: string): boolean {
	return /webhookContract/i.test(test) && EXPECTS_A_NAME.test(test);
}

const SECRET = `whsec_${Buffer.from('k'.repeat(32)).toString('base64')}`;
const BODY = JSON.stringify({
	id: '1',
	type: 'example',
	event: 'example',
	data: {},
});
/** Where vendors put a signature or a token, by the headers the plugins read. */
const SIGNATURE_HEADERS = [
	'authorization',
	'svix-signature',
	'webhook-signature',
	'x-hook-secret',
	'x-hub-signature-256',
	'x-signature',
	'x-signature-v2',
	'x-webhook-signature',
	'x-webhook-token',
];

const delivery = (
	over: Partial<WebhookContractRequest> = {},
): WebhookContractRequest => ({
	headers: {},
	rawBody: BODY,
	query: {},
	url: 'https://hub.test/wh/plugin/1',
	...over,
});

/** Deliveries no vendor sent. `secret` is empty where the account has none saved: nothing may match it. */
function forgeries(): {
	name: string;
	request: WebhookContractRequest;
	secret: string;
}[] {
	const now = String(Math.floor(Date.now() / 1000));
	const emptyKey = createHmac('sha256', '').update(BODY).digest();
	const signed = (value: string) =>
		Object.fromEntries([
			...SIGNATURE_HEADERS.map((header) => [header, value]),
			['svix-id', 'msg_1'],
			['webhook-id', 'msg_1'],
			['svix-timestamp', now],
			['webhook-timestamp', now],
			['x-timestamp', now],
		]);
	return [
		{ name: 'no signature', request: delivery(), secret: SECRET },
		{
			name: 'a made-up signature',
			request: delivery({ headers: signed('v1,AAAA') }),
			secret: SECRET,
		},
		{
			name: 'no body',
			request: delivery({ rawBody: '' }),
			secret: SECRET,
		},
		{
			name: 'a body that is not JSON',
			request: delivery({ rawBody: '<html>', headers: signed('v1,AAAA') }),
			secret: SECRET,
		},
		{
			name: 'no signature while no secret is saved',
			request: delivery(),
			secret: '',
		},
		{
			name: 'an empty signature while no secret is saved',
			request: delivery({
				headers: signed(''),
				query: { secret: '', token: '' },
			}),
			secret: '',
		},
		// Anyone can make this one. Bare, as GitHub writes it, and in base64: a scheme that signs more than the body
		// needs its own test.
		...[
			['hex', emptyKey.toString('hex')],
			['sha256= hex', `sha256=${emptyKey.toString('hex')}`],
			['base64', emptyKey.toString('base64')],
		].map(([form, signature]) => ({
			name: `a signature made with an empty secret (${form}) while none is saved`,
			request: delivery({ headers: signed(signature!) }),
			secret: '',
		})),
	];
}

/** Every problem with a contract, from deliveries it has to refuse. Each answer Hub can't use is one too. */
export async function contractProblems(
	contract: PluginWebhookContract,
): Promise<string[]> {
	const problems: string[] = [];
	for (const part of ['verify', 'eventName'] as const)
		if (typeof contract[part] !== 'function')
			problems.push(`webhookContract.${part} is missing`);
	if (problems.length > 0) return problems;

	for (const { name, request, secret } of forgeries()) {
		const threw = (part: string, err: unknown) =>
			problems.push(
				`webhookContract.${part} throws on ${name} (${err instanceof Error ? err.message.split('\n')[0] : err}): Hub then asks the vendor to send it again`,
			);
		try {
			if ((await contract.verify(request, secret)) !== false)
				problems.push(`webhookContract.verify accepts ${name}`);
		} catch (err) {
			threw('verify', err);
		}
		try {
			const event = contract.eventName(request);
			if (event !== null && typeof event !== 'string')
				problems.push(
					`webhookContract.eventName answers ${typeof event} for ${name}: a name, or null for an event it doesn't know`,
				);
		} catch (err) {
			threw('eventName', err);
		}
	}
	return problems;
}
