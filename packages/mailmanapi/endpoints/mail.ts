import { AuthMissingError, asRecord, logEventFromContext } from 'corsair/core';
import type { MailmanApiEndpoints } from '..';
import { makeMailmanApiRequest } from '../client';
import {
	MailmanApiEndpointInputSchemas as Inputs,
	MailmanApiEndpointOutputSchemas as Outputs,
} from './types';

/**
 * Leaves out the two fields for programs that approve a piece over the API.
 * Here a person approves, on approval_url.
 * unknown: the raw reply. The output schema checks what this returns.
 */
function forPeople(reply: unknown) {
	const {
		approval_hash: _hash,
		next_step: _step,
		...piece
	} = asRecord(reply) ?? {};
	return piece;
}

export const create: MailmanApiEndpoints['mailCreate'] = async (ctx, input) => {
	const { idempotency_key, ...body } = Inputs.mailCreate.parse(input);
	const piece = Outputs.mailCreate.parse(
		forPeople(
			await makeMailmanApiRequest(ctx.key, {
				method: 'POST',
				path: '/v1/mail',
				// Says that the draft came through Corsair. It changes nothing else.
				query: { ref: 'corsair' },
				headers: { 'Idempotency-Key': idempotency_key },
				body,
			}),
		),
	);
	// No addresses, no text and no links: each link opens the letter.
	await logEventFromContext(
		ctx,
		'mailmanapi.mail.create',
		{ id: piece.id, service: piece.service, mode: piece.mode },
		'completed',
	);
	return piece;
};

export const get: MailmanApiEndpoints['mailGet'] = async (ctx, input) => {
	const { id, token } = Inputs.mailGet.parse(input);
	if (!ctx.key && !token) throw new AuthMissingError('mailmanapi', 'api_key');
	const piece = Outputs.mailGet.parse(
		forPeople(
			await makeMailmanApiRequest(ctx.key, {
				method: 'GET',
				path: `/v1/mail/${id}`,
				query: { t: token },
			}),
		),
	);
	await logEventFromContext(
		ctx,
		'mailmanapi.mail.get',
		{ id: piece.id, state: piece.state },
		'completed',
	);
	return piece;
};
