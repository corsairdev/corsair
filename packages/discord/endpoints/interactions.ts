import { logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import { prepareMessageBody } from './message-body';
import type { DiscordEndpointOutputs } from './types';

// An interaction's token answers it for 15 minutes without a bot token, so it
// is a credential: it never goes into an event, and an error Discord or Hub
// returns carries the URL with "{token}" where the token was.

function hideToken(text: string, token: string): string {
	return text.split(token).join('{token}');
}

async function withTokenHidden<T>(
	token: string,
	call: () => Promise<T>,
): Promise<T> {
	try {
		return await call();
	} catch (error) {
		if (error instanceof ApiError) {
			throw new ApiError(
				{ ...error.request, url: hideToken(error.request.url, token) },
				{
					url: hideToken(error.url, token),
					ok: false,
					status: error.status,
					statusText: error.statusText,
					body: error.body,
				},
				hideToken(error.message, token),
				{
					retryAfter: error.retryAfter,
					rateLimitReset: error.rateLimitReset,
					rateLimitRemaining: error.rateLimitRemaining,
					rateLimitLimit: error.rateLimitLimit,
				},
			);
		}
		if (error instanceof Error && error.message.includes(token)) {
			error.message = hideToken(error.message, token);
		}
		throw error;
	}
}

export const editOriginal: DiscordEndpoints['interactionsEditOriginal'] =
	async (ctx, input) => {
		const { application_id, token, ...body } = input;
		const result = await withTokenHidden(token, () =>
			makeDiscordRequest<DiscordEndpointOutputs['interactionsEditOriginal']>(
				discordPath`webhooks/${application_id}/${token}/messages/@original`,
				ctx.key,
				{
					method: 'PATCH',
					// Discord re-parses mentions on every edit unless told otherwise.
					body: prepareMessageBody(body),
					auth: false,
				},
			),
		);
		await logEventFromContext(
			ctx,
			'discord.interactions.editOriginal',
			{ application_id, message_id: result.id },
			'completed',
		);
		return result;
	};

export const followUp: DiscordEndpoints['interactionsFollowUp'] = async (
	ctx,
	input,
) => {
	const { application_id, token, ...body } = input;
	const result = await withTokenHidden(token, () =>
		makeDiscordRequest<DiscordEndpointOutputs['interactionsFollowUp']>(
			discordPath`webhooks/${application_id}/${token}`,
			ctx.key,
			{ method: 'POST', body: prepareMessageBody(body), auth: false },
		),
	);
	await logEventFromContext(
		ctx,
		'discord.interactions.followUp',
		{ application_id, message_id: result.id },
		'completed',
	);
	return result;
};
