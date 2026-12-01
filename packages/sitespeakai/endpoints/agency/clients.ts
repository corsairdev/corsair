import { agencyEndpoint, clientPath, omit } from '../helpers';

export const AgencyClientEndpoints = {
	list: agencyEndpoint(
		'listClients',
		'GET',
		() => 'agency/clients',
		undefined,
		(input) => input,
	),
	get: agencyEndpoint('getClient', 'GET', (input) =>
		clientPath(input.client_id),
	),
	create: agencyEndpoint(
		'createClient',
		'POST',
		() => 'agency/clients',
		(input) => omit(input, 'idempotency_key'),
		undefined,
		(input) => ({ 'Idempotency-Key': input.idempotency_key }),
	),
	update: agencyEndpoint(
		'updateClient',
		'PATCH',
		(input) => clientPath(input.client_id),
		(input) => omit(input, 'client_id', 'idempotency_key'),
		undefined,
		(input) =>
			input.idempotency_key
				? { 'Idempotency-Key': input.idempotency_key }
				: undefined,
	),
	addTopupCredits: agencyEndpoint(
		'addTopupCredits',
		'POST',
		(input) => `${clientPath(input.client_id)}/topups`,
		(input) => ({ amount: input.amount }),
		undefined,
		(input) => ({ 'Idempotency-Key': input.idempotency_key }),
	),
	listChatbots: agencyEndpoint(
		'listClientChatbots',
		'GET',
		(input) => `${clientPath(input.client_id)}/chatbots`,
	),
	createChatbot: agencyEndpoint(
		'createClientChatbot',
		'POST',
		(input) => `${clientPath(input.client_id)}/chatbots`,
		(input) => omit(input, 'client_id', 'idempotency_key'),
		undefined,
		(input) => ({ 'Idempotency-Key': input.idempotency_key }),
	),
	pause: agencyEndpoint(
		'pauseClient',
		'POST',
		(input) => `${clientPath(input.client_id)}/pause`,
		(input) => ({ mode: input.mode }),
		undefined,
		(input) => ({ 'Idempotency-Key': input.idempotency_key }),
	),
	resume: agencyEndpoint(
		'resumeClient',
		'POST',
		(input) => `${clientPath(input.client_id)}/resume`,
		undefined,
		undefined,
		(input) => ({ 'Idempotency-Key': input.idempotency_key }),
	),
	suspend: agencyEndpoint(
		'suspendClient',
		'POST',
		(input) => `${clientPath(input.client_id)}/suspend`,
		undefined,
		undefined,
		(input) => ({ 'Idempotency-Key': input.idempotency_key }),
	),
} as const;
