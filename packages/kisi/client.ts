import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

/** The codes a person can do something about, from the error list of the API reference. */
const CODES: Record<string, string> = {
	afc516: 'the API key was not accepted',
	afc496: 'the API key does not allow this',
	fcd8ef: 'the API key does not allow this',
	fcd8ff: 'access is switched off for this account',
	cabbeb: 'a card with the same code exists already',
	bbb99f:
		'the door wants proof that you are near it, which an API key cannot give',
	bbb93f: 'the door has no valid location',
	a3995f:
		'the door wants proof that you are near it, which an API key cannot give',
	bb4faa:
		'the door wants proof that you are near it, which an API key cannot give',
	fad001: 'the door is locked down',
	fad002: 'the place is locked down',
	ff420a: 'the door has no controller',
	bbc93f: 'the organization does not allow unlocking over the API or the app',
	'34ffaa': 'access is not allowed at this moment',
	f35ade: 'the access is no longer valid',
	f398de: 'the access is not valid',
	f358de: 'the access is not valid yet',
};

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { code, errors } = Object(body);
	return {
		code,
		text: CODES[String(code)],
		fields:
			errors && typeof errors === 'object' ? Object.keys(errors) : undefined,
	};
}

/** Fields that open doors or sign in. A card code can be copied to a blank card, and a PIN is the second factor. */
const SECRETS: [RegExp, readonly string[]][] = [
	[
		/^cards\./,
		['two_factor_pin', 'uid', 'data_block_value', 'token', 'facility_code'],
	],
	[/^cardAssignments\./, ['two_factor_pin']],
	[
		/^wiegandConnections\./,
		[
			'master_pin_code',
			'virtual_card_uid',
			'facility_code',
			'virtual_card_facility_code',
		],
	],
	[/^integrations\./, ['api_key', 'signature_key']],
];

/** Sends one operation with the API key and returns the reply as it came. */
export async function request(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	return run(
		id,
		routes[id],
		{
			base: 'https://api.kisi.io',
			headers: { Authorization: `KISI-LOGIN ${key}` },
			secrets: [key],
		},
		args,
		problem,
	);
}

export async function send(resolved: string, id: Id, args: Loose) {
	const integration = id.startsWith('integrations.');
	if (integration) refuseHidden(args.url);
	const reply = await request(resolved, id, args);
	const secret = SECRETS.find(([operations]) => operations.test(id))?.[1];
	if (!secret || reply === null) return reply;
	return JSON.parse(JSON.stringify(reply), (name, value) =>
		secret.includes(name)
			? undefined
			: integration && name === 'url'
				? hidden(value)
				: value,
	);
}
