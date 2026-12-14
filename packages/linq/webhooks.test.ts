import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { linq } from './index';
import { linqWebhookSchemas, matchWebhook, webhookContract } from './webhooks';

const secret = 'whsec_' + Buffer.alloc(32, 3).toString('base64');
const wrongSecret = 'whsec_' + Buffer.alloc(32, 8).toString('base64');
function signed(
	rawBody: string,
	timestamp = String(Math.floor(Date.now() / 1000)),
) {
	const eventId = 'evt_123';
	const hash = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
		.update(eventId + '.' + timestamp + '.' + rawBody)
		.digest('base64');
	const headers = {
		'webhook-id': eventId,
		'webhook-timestamp': timestamp,
		'webhook-signature': 'v1,' + hash,
	};
	return { headers, rawBody, query: {}, url: 'https://example.test' };
}
const routes = [
	[
		'message.sent',
		'message.sent',
		{
			event_type: 'message.sent',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'message.received',
		'message.received',
		{
			event_type: 'message.received',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'message.read',
		'message.read',
		{
			event_type: 'message.read',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'message.delivered',
		'message.delivered',
		{
			event_type: 'message.delivered',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'message.failed',
		'message.failed',
		{
			event_type: 'message.failed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'reaction.added',
		'reaction.added',
		{
			event_type: 'reaction.added',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'reaction.removed',
		'reaction.removed',
		{
			event_type: 'reaction.removed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'poll.received',
		'poll.received',
		{
			event_type: 'poll.received',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'poll.sent',
		'poll.sent',
		{
			event_type: 'poll.sent',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'poll.delivered',
		'poll.delivered',
		{
			event_type: 'poll.delivered',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'poll.read',
		'poll.read',
		{
			event_type: 'poll.read',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'poll.updated',
		'poll.updated',
		{
			event_type: 'poll.updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'poll.failed',
		'poll.failed',
		{
			event_type: 'poll.failed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'poll.vote.added',
		'poll.voteAdded',
		{
			event_type: 'poll.vote.added',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'poll.vote.removed',
		'poll.voteRemoved',
		{
			event_type: 'poll.vote.removed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'poll.reaction.added',
		'poll.reactionAdded',
		{
			event_type: 'poll.reaction.added',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'participant.added',
		'participant.added',
		{
			event_type: 'participant.added',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'participant.removed',
		'participant.removed',
		{
			event_type: 'participant.removed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'chat.group_name_updated',
		'chat.groupNameUpdated',
		{
			event_type: 'chat.group_name_updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'chat.group_icon_updated',
		'chat.groupIconUpdated',
		{
			event_type: 'chat.group_icon_updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'chat.group_name_update_failed',
		'chat.groupNameUpdateFailed',
		{
			event_type: 'chat.group_name_update_failed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'chat.group_icon_update_failed',
		'chat.groupIconUpdateFailed',
		{
			event_type: 'chat.group_icon_update_failed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'chat.created',
		'chat.created',
		{
			event_type: 'chat.created',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'chat.typing_indicator.started',
		'chat.typingIndicatorStarted',
		{
			event_type: 'chat.typing_indicator.started',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'chat.typing_indicator.stopped',
		'chat.typingIndicatorStopped',
		{
			event_type: 'chat.typing_indicator.stopped',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'chat.background_updated',
		'chat.backgroundUpdated',
		{
			event_type: 'chat.background_updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'chat.background_update_failed',
		'chat.backgroundUpdateFailed',
		{
			event_type: 'chat.background_update_failed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'message.edited',
		'message.edited',
		{
			event_type: 'message.edited',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'phone_number.status_updated',
		'phoneNumber.statusUpdated',
		{
			event_type: 'phone_number.status_updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'phone_number.assigned',
		'phoneNumber.assigned',
		{
			event_type: 'phone_number.assigned',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'phone_number.released',
		'phoneNumber.released',
		{
			event_type: 'phone_number.released',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'phone_number.line_type_updated',
		'phoneNumber.lineTypeUpdated',
		{
			event_type: 'phone_number.line_type_updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'contact_card.received',
		'contactCard.received',
		{
			event_type: 'contact_card.received',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'location.sharing.started',
		'location.sharingStarted',
		{
			event_type: 'location.sharing.started',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'location.sharing.stopped',
		'location.sharingStopped',
		{
			event_type: 'location.sharing.stopped',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'call_voice.initiated',
		'callVoice.initiated',
		{
			event_type: 'call_voice.initiated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'call_voice.ringing',
		'callVoice.ringing',
		{
			event_type: 'call_voice.ringing',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'call_voice.answered',
		'callVoice.answered',
		{
			event_type: 'call_voice.answered',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'call_voice.ended',
		'callVoice.ended',
		{
			event_type: 'call_voice.ended',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'call_voice.failed',
		'callVoice.failed',
		{
			event_type: 'call_voice.failed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'call_voice.declined',
		'callVoice.declined',
		{
			event_type: 'call_voice.declined',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'call_voice.no_answer',
		'callVoice.noAnswer',
		{
			event_type: 'call_voice.no_answer',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'zero_day_retention.updated',
		'zeroDayRetention.updated',
		{
			event_type: 'zero_day_retention.updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'phone_number.forwarding_updated',
		'phoneNumber.forwardingUpdated',
		{
			event_type: 'phone_number.forwarding_updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'environment.line_moved',
		'environment.lineMoved',
		{
			event_type: 'environment.line_moved',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'contact_card.created',
		'contactCard.created',
		{
			event_type: 'contact_card.created',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'contact_card.updated',
		'contactCard.updated',
		{
			event_type: 'contact_card.updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'contact_card.deleted',
		'contactCard.deleted',
		{
			event_type: 'contact_card.deleted',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'api_token.created',
		'apiToken.created',
		{
			event_type: 'api_token.created',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'api_token.renamed',
		'apiToken.renamed',
		{
			event_type: 'api_token.renamed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'api_token.expiry_scheduled',
		'apiToken.expiryScheduled',
		{
			event_type: 'api_token.expiry_scheduled',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'api_token.expired',
		'apiToken.expired',
		{
			event_type: 'api_token.expired',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'api_token.activated',
		'apiToken.activated',
		{
			event_type: 'api_token.activated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'api_token.deleted',
		'apiToken.deleted',
		{
			event_type: 'api_token.deleted',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'environment.created',
		'environment.created',
		{
			event_type: 'environment.created',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'environment.renamed',
		'environment.renamed',
		{
			event_type: 'environment.renamed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'environment.deleted',
		'environment.deleted',
		{
			event_type: 'environment.deleted',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'webhook_subscription.created',
		'webhookSubscription.created',
		{
			event_type: 'webhook_subscription.created',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'webhook_subscription.deleted',
		'webhookSubscription.deleted',
		{
			event_type: 'webhook_subscription.deleted',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'webhook_subscription.target_url_changed',
		'webhookSubscription.targetUrlChanged',
		{
			event_type: 'webhook_subscription.target_url_changed',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'webhook_subscription.enabled',
		'webhookSubscription.enabled',
		{
			event_type: 'webhook_subscription.enabled',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'webhook_subscription.disabled',
		'webhookSubscription.disabled',
		{
			event_type: 'webhook_subscription.disabled',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'webhook_subscription.events.updated',
		'webhookSubscription.eventsUpdated',
		{
			event_type: 'webhook_subscription.events.updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'webhook_subscription.phone_numbers.updated',
		'webhookSubscription.phoneNumbersUpdated',
		{
			event_type: 'webhook_subscription.phone_numbers.updated',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'webhook_subscription.routing_headers_set',
		'webhookSubscription.routingHeadersSet',
		{
			event_type: 'webhook_subscription.routing_headers_set',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'webhook_subscription.routing_headers_cleared',
		'webhookSubscription.routingHeadersCleared',
		{
			event_type: 'webhook_subscription.routing_headers_cleared',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'team_member.added',
		'teamMember.added',
		{
			event_type: 'team_member.added',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'team_member.signed_in',
		'teamMember.signedIn',
		{
			event_type: 'team_member.signed_in',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'team_member.signed_out',
		'teamMember.signedOut',
		{
			event_type: 'team_member.signed_out',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'payment.succeeded',
		'payment.succeeded',
		{
			event_type: 'payment.succeeded',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'payment.canceled',
		'payment.canceled',
		{
			event_type: 'payment.canceled',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'payment.expired',
		'payment.expired',
		{
			event_type: 'payment.expired',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'payment.declined',
		'payment.declined',
		{
			event_type: 'payment.declined',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'payment.authorized',
		'payment.authorized',
		{
			event_type: 'payment.authorized',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'connection.created',
		'connection.created',
		{
			event_type: 'connection.created',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
	[
		'connection.revoked',
		'connection.revoked',
		{
			event_type: 'connection.revoked',
			api_version: 'v3',
			webhook_version: '2026-02-03',
			event_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			created_at: '2026-11-18T12:00:00Z',
			trace_id: 'trace',
			partner_id: 'partner',
			data: { id: 'resource-123' },
		},
	],
] as const;
it.each(routes)(
	'verifies %s and routes %s through Hub',
	async (_type, action, payload) => {
		const req = signed(
			JSON.stringify({ ...payload, privateField: 'redacted' }, null, 2),
		);
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(
			linqWebhookSchemas[action].payload.parse(JSON.parse(req.rawBody)),
		).not.toHaveProperty('privateField');
		const app = createCorsair({ plugins: [linq()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'linq',
				hubVerified: true,
			}),
		).toMatchObject({ plugin: 'linq', action, response: { success: true } });
	},
);
const payload = routes[0][2];
it('rejects modified bytes, missing or duplicate signatures and wrong secrets', () => {
	const req = signed(JSON.stringify(payload));
	expect(
		webhookContract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(webhookContract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(webhookContract.verify(req, wrongSecret)).toBe(false);
	expect(webhookContract.verify(req, '')).toBe(false);
	expect(
		webhookContract.verify(
			{
				...req,
				headers: {
					...req.headers,
					'WEBHOOK-SIGNATURE': req.headers['webhook-signature'],
				},
			},
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(signed(req.rawBody, '1500000000'), secret),
	).toBe(false);
});
it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'linq');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				linq({
					webhookHooks: {
						message: {
							sent: {
								before(context, args) {
									calls.push('before');
									return { ctx: context, args, passToAfter: 'verified' };
								},
								after(_context, response, marker) {
									expect(response.success).toBe(true);
									calls.push('after-' + marker);
								},
							},
						},
					},
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.linq.keys.issue_new_dek();
		await app.linq.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'linq' } as const;
		expect(
			(await processWebhook(app, forged, req.rawBody, undefined, hint))
				.response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(await processWebhook(app, {}, req.rawBody, undefined, hint)).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(calls).toEqual([]);
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual(['before', 'after-verified']);
		calls.length = 0;
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					...hint,
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual(['before', 'after-verified']);
	} finally {
		cleanup();
	}
});
