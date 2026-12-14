import { DiscordAPIError } from '../client';
import type { AllowedMentions } from './types';
import { DISCORD_MESSAGE_MAX_LENGTH } from './types';

/**
 * Sent when the caller passes no `allowed_mentions`: the message pings nobody,
 * even if its text holds <@id>, <@&role>, @everyone or @here. Discord's own
 * default parses every mention, so without this an agent repeating text could
 * ping a whole server.
 */
export const DEFAULT_ALLOWED_MENTIONS: AllowedMentions = { parse: [] };

/** Replies still notify the author being replied to, as Discord does by default. */
export const DEFAULT_REPLY_ALLOWED_MENTIONS: AllowedMentions = {
	parse: [],
	replied_user: true,
};

/**
 * Refuses text Discord would refuse (over 2000 characters) with a message
 * that says what to do, before anything is sent.
 */
export function assertMessageLength(content: string | null | undefined): void {
	if (typeof content !== 'string') return;
	if (content.length > DISCORD_MESSAGE_MAX_LENGTH) {
		throw new DiscordAPIError(
			`Discord messages are limited to ${DISCORD_MESSAGE_MAX_LENGTH} characters and this one has ${content.length}. Send it as several messages, or put long text in an embed description (up to 4096 characters).`,
			'content_too_long',
		);
	}
}

/**
 * Checks the text and fills in `allowed_mentions` when the caller left it out.
 */
export function prepareMessageBody<
	T extends {
		content?: string | null;
		allowed_mentions?: AllowedMentions;
	},
>(
	body: T,
	defaults: AllowedMentions = DEFAULT_ALLOWED_MENTIONS,
): T & { allowed_mentions: AllowedMentions } {
	assertMessageLength(body.content);
	return {
		...body,
		allowed_mentions: body.allowed_mentions ?? defaults,
	};
}
