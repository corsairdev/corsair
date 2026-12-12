// Generated with endpoints/operation-types.ts from Trestleiq's OpenAPI spec:
// one entry per operation in trestleiq-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { trestleiqSchemaEntry } from './openapi-schema';
import { createTrestleiqOperation as op } from './operations';

export const trestleiqEndpointsNested = {
	addresses: {
		findResidents: op('addresses.findResidents'),
		validate: op('addresses.validate'),
	},
	contacts: {
		verify: op('contacts.verify'),
	},
	identity: {
		getSignals: op('identity.getSignals'),
	},
	phones: {
		findOwners: op('phones.findOwners'),
		getCallerName: op('phones.getCallerName'),
		identifyCaller: op('phones.identifyCaller'),
		submitFeedback: op('phones.submitFeedback'),
		validate: op('phones.validate'),
	},
	usage: {
		getKeyDetails: op('usage.getKeyDetails'),
	},
} as const;

export const trestleiqEndpointSchemas = {
	'addresses.findResidents': trestleiqSchemaEntry('addresses.findResidents'),
	'addresses.validate': trestleiqSchemaEntry('addresses.validate'),
	'contacts.verify': trestleiqSchemaEntry('contacts.verify'),
	'identity.getSignals': trestleiqSchemaEntry('identity.getSignals'),
	'phones.findOwners': trestleiqSchemaEntry('phones.findOwners'),
	'phones.getCallerName': trestleiqSchemaEntry('phones.getCallerName'),
	'phones.identifyCaller': trestleiqSchemaEntry('phones.identifyCaller'),
	'phones.submitFeedback': trestleiqSchemaEntry('phones.submitFeedback'),
	'phones.validate': trestleiqSchemaEntry('phones.validate'),
	'usage.getKeyDetails': trestleiqSchemaEntry('usage.getKeyDetails'),
} satisfies RequiredPluginEndpointSchemas<typeof trestleiqEndpointsNested>;

export const trestleiqEndpointMeta = {
	'addresses.findResidents': {
		riskLevel: 'read',
		description:
			'Validates the input address and returns all current residents linked to it. Send `street_line_1` plus `postal_code` or `state_code`; without them the response carries the `Missing Input` warning and no data. Problems with the input are reported in `warnings` on a 200 response, not as a 400. Each response carries a `Response-ID` header.',
	},
	'addresses.validate': {
		riskLevel: 'read',
		description:
			'Validates the input address and returns it normalized to USPS CASS standards, with ZIP+4 and coordinates. US addresses only; a non-US address returns a warning and no address data. Problems with the input (missing street line, invalid or undeliverable address) are reported in `warnings` on a 200 response, not as a 400. Each response carries a `Response-ID` header.',
	},
	'contacts.verify': {
		riskLevel: 'read',
		description:
			'Verifies the contactability and consistency of a lead across name, phone, email, address, and IP address. Returns contact grades (A-F), activity scores, name-match indicators, and IP trust signals. Problems with the input are reported in `warnings` on a 200 response, not as a 400. Each response carries a `Response-ID` header.',
	},
	'identity.getSignals': {
		riskLevel: 'read',
		description:
			'Validates and cross-checks the submitted name, phone, address, email, and IP inputs. The response contains a check block for each input provided; a block is `null` when its input was not submitted. Warnings and errors from every check are aggregated into the root `warnings` and `errors` lists, each entry prefixed by its component (for example, `Primary Email: Disposable Email`). Either `primary.name` or `primary.business_name` is required.',
	},
	'phones.findOwners': {
		riskLevel: 'read',
		description:
			'Validates the phone number and returns its metadata and the owners linked to it, top-ranked first. `phone.name_hint` and `phone.postal_code_hint` rank matching owners and addresses higher. Problems with the input are reported in `warnings` on a 200 response, not as a 400.',
	},
	'phones.getCallerName': {
		riskLevel: 'read',
		description:
			'Validates the phone number and returns the top-ranked owner name (person or business). Lighter-weight than Caller ID — use when name-only resolution is sufficient. When several names are linked to the phone, `phone.name_hint` and `phone.postal_code_hint` rank the matching name higher. Check `warnings` and `error`; a 200 can carry partial results.',
	},
	'phones.identifyCaller': {
		riskLevel: 'read',
		description:
			'Validates the phone number, provides real-time metadata (line type, carrier), and returns only the highest-ranked owner with their current address. When several owners are linked to the phone, `phone.name_hint` and `phone.postal_code_hint` rank the matching owner and address higher. Problems with the input are reported in `warnings` on a 200 response, not as a 400.',
	},
	'phones.submitFeedback': {
		riskLevel: 'destructive',
		description:
			'Submits feedback about a dialed phone number: whether it was connected or disconnected, and whether the call confirmed the right party was reached. Pair it with the `response_id` from a prior Trestle API call. The endpoint requires `status: success` to confirm delivery. A rejection raises an error even when Trestle returns HTTP 200.',
	},
	'phones.validate': {
		riskLevel: 'read',
		description:
			'Validates the phone number and returns carrier, line type, prepaid status, country info, and a 0-100 activity score indicating whether the number is active. Problems with the input are reported in `warnings` on a 200 response, not as a 400. Each response carries a `Response-ID` header.',
	},
	'usage.getKeyDetails': {
		riskLevel: 'read',
		description:
			'Returns details of the API key sent in `x-api-key`. When a valid `date_from` and `date_to` are sent, also returns the query count per product for that UTC date range (both days included). Date problems never fail the request: the response is still 200 with the key details, an empty `usage` array, and a message in `warnings`.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof trestleiqEndpointsNested
>;
