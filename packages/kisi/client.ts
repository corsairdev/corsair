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

/**
 * Fields that open a door or sign somebody in: the codes on a card, PINs, the
 * secret of an access link, and tokens. A name counts by how it ends, so one that
 * Kisi adds later or puts inside another record is left out as well.
 */
const CODE =
	/(^|_)(pin|pin_code|passcode|password|otp|secret|token|key|uid|link|(link|access|share)_url|facility_code|card_number|card_id|(access|door|qr|quick_response)_code|data_block_value|code_image|backup_codes|(on|off)line_certificate|credentials)$/;
/** Records with such a name. What is in them is looked through. */
const RECORDS = ['access_key', 'group_link'];

/** Whether a field holds a code. */
// Replies have passed no schema yet, so anything can come in.
function isCode(record: object, name: string, value: unknown) {
	// An empty field or a switch gives nothing away.
	if (value === null || typeof value === 'boolean') return false;
	const field = name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
	// A card has no name, so an event about a card can have its code there.
	if (field === 'object_name' || field === 'message')
		return Object(record).object_type === 'Card';
	// Some cards have their code in card_id. In a card assignment it is the id of the card.
	if (field === 'card_id') return !('assignee_id' in record);
	return (
		CODE.test(field) && !(RECORDS.includes(field) && typeof value === 'object')
	);
}

/** A reply without codes, at any depth. Of an address of an integration only the host stays. */
// Replies have passed no schema yet, so anything can come in.
function clean(value: unknown, integration: boolean): unknown {
	if (Array.isArray(value))
		return value.map((item) => clean(item, integration));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name, item]) => !isCode(value, name, item))
			.map(([name, item]) => [
				name,
				integration && name === 'url' ? hidden(item) : clean(item, integration),
			]),
	);
}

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
	return clean(await request(resolved, id, args), integration);
}
