import { ApiError } from 'corsair/http';
import { makeTrelloRequest } from '../client';
import type { TrelloEndpoints } from '../index';
import {
	TrelloEndpointInputSchemas,
	TrelloEndpointOutputSchemas,
} from './types';

export class TrelloWebhookRegistrationError extends Error {
	constructor() {
		super(
			'Trello may have registered the webhook. Check for a matching subscription or verified delivery before retrying.',
		);
		this.name = 'TrelloWebhookRegistrationError';
	}
}

export const create: TrelloEndpoints['webhooksCreate'] = async (ctx, input) => {
	const body = TrelloEndpointInputSchemas.webhooksCreate.parse(input);
	try {
		const result = await makeTrelloRequest('webhooks', ctx.key, {
			method: 'POST',
			body,
		});
		return TrelloEndpointOutputSchemas.webhooksCreate.parse(result);
	} catch (error) {
		// Preserve HTTP status and retry metadata for Core. A lost or unreadable
		// response can follow a successful POST, and may contain the token URL.
		if (error instanceof ApiError) throw error;
		throw new TrelloWebhookRegistrationError();
	}
};
