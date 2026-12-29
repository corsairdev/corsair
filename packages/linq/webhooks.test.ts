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
			data: {
				chat: {
					id: 'id-123',
					is_group: false,
					owner_handle: {
						id: 'id-123',
						is_me: true,
						joined_at: '2026-11-18T12:00:00Z',
						left_at: null,
						line_type: 'iMessage',
						service: 'iMessage',
						status: 'active',
					},
				},
				id: 'id-123',
				direction: 'outbound',
				sender_handle: {
					id: 'id-123',
					is_me: true,
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
					service: 'iMessage',
					status: 'active',
				},
				parts: [{ type: 'text' }],
				sent_at: '2026-11-18T12:00:00Z',
				delivered_at: null,
				read_at: null,
				service: 'iMessage',
				preferred_service: null,
			},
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
			data: {
				chat: {
					id: 'id-123',
					is_group: false,
					owner_handle: {
						id: 'id-123',
						is_me: true,
						joined_at: '2026-11-18T12:00:00Z',
						left_at: null,
						line_type: 'iMessage',
						service: 'iMessage',
						status: 'active',
					},
				},
				id: 'id-123',
				direction: 'inbound',
				sender_handle: {
					id: 'id-123',
					is_me: false,
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
					service: 'iMessage',
					status: 'active',
				},
				parts: [{ type: 'text' }],
				sent_at: '2026-11-18T12:00:00Z',
				delivered_at: null,
				read_at: null,
				service: 'iMessage',
			},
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
			data: {
				chat: {
					id: 'id-123',
					is_group: false,
					owner_handle: {
						id: 'id-123',
						is_me: true,
						joined_at: '2026-11-18T12:00:00Z',
						left_at: null,
						line_type: 'iMessage',
						service: 'iMessage',
						status: 'active',
					},
				},
				id: 'id-123',
				direction: 'outbound',
				sender_handle: {
					id: 'id-123',
					is_me: true,
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
					service: 'iMessage',
					status: 'active',
				},
				parts: [{ type: 'text' }],
				sent_at: '2026-11-18T12:00:00Z',
				delivered_at: '2026-11-18T12:00:00Z',
				read_at: '2026-11-18T12:00:00Z',
				service: 'iMessage',
				preferred_service: null,
			},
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
			data: {
				chat: {
					id: 'id-123',
					is_group: false,
					owner_handle: {
						id: 'id-123',
						is_me: true,
						joined_at: '2026-11-18T12:00:00Z',
						left_at: null,
						line_type: 'iMessage',
						service: 'iMessage',
						status: 'active',
					},
				},
				id: 'id-123',
				direction: 'outbound',
				sender_handle: {
					id: 'id-123',
					is_me: true,
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
					service: 'iMessage',
					status: 'active',
				},
				parts: [{ type: 'text' }],
				sent_at: '2026-11-18T12:00:00Z',
				delivered_at: '2026-11-18T12:00:00Z',
				read_at: null,
				service: 'iMessage',
				preferred_service: null,
			},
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
			data: {
				chat_id: 'chat_id-123',
				message_id: 'message_id-123',
				code: 4002,
				detail_code: 100003,
				service: null,
				preferred_service: 'RCS',
				failed_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				chat_id: 'chat_id-123',
				message_id: 'message_id-123',
				part_index: 0,
				reaction_id: 'reaction_id-123',
				reaction_type: 'love',
				is_from_me: false,
				from_handle: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				service: 'iMessage',
				reacted_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				chat_id: 'chat_id-123',
				message_id: 'message_id-123',
				part_index: 0,
				reaction_id: 'reaction_id-123',
				reaction_type: 'love',
				is_from_me: false,
				from_handle: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				service: 'iMessage',
				reacted_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				message_id: 'message_id-123',
				direction: 'inbound',
				chat: {
					id: 'id-123',
					is_group: false,
					owner_handle: {
						id: 'id-123',
						is_me: true,
						line_type: 'iMessage',
						service: 'iMessage',
						status: 'active',
						joined_at: '2026-11-18T12:00:00Z',
						left_at: null,
					},
				},
				sender_handle: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				created_at: '2026-11-18T12:00:00Z',
				updated_at: '2026-11-18T12:00:00Z',
				poll: {
					options: [
						{
							option_id: 'option_id-123',
							can_be_edited: true,
							creator_handle: {
								id: 'id-123',
								is_me: false,
								service: 'iMessage',
								status: 'active',
								joined_at: '2026-11-18T12:00:00Z',
								left_at: null,
							},
						},
					],
					total_voters: 0,
				},
				service: 'iMessage',
				received_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				message_id: 'message_id-123',
				direction: 'outbound',
				chat: {
					id: 'id-123',
					is_group: false,
					owner_handle: {
						id: 'id-123',
						is_me: true,
						line_type: 'iMessage',
						service: 'iMessage',
						status: 'active',
						joined_at: '2026-11-18T12:00:00Z',
						left_at: null,
					},
				},
				sender_handle: {
					id: 'id-123',
					is_me: true,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				created_at: '2026-11-18T12:00:00Z',
				updated_at: '2026-11-18T12:00:00Z',
				poll: {
					options: [
						{
							option_id: 'option_id-123',
							can_be_edited: true,
							creator_handle: {
								id: 'id-123',
								is_me: true,
								service: 'iMessage',
								status: 'active',
								joined_at: '2026-11-18T12:00:00Z',
								left_at: null,
							},
						},
					],
					total_voters: 0,
				},
				service: 'iMessage',
				sent_at: '2026-11-18T12:00:00Z',
				delivered_at: null,
				read_at: null,
			},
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
			data: {
				message_id: 'message_id-123',
				direction: 'outbound',
				chat: { id: 'id-123', is_group: false, owner_handle: null },
				sender_handle: {
					id: 'id-123',
					is_me: true,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				created_at: '2026-11-18T12:00:00Z',
				updated_at: '2026-11-18T12:00:00Z',
				poll: {
					options: [
						{
							option_id: 'option_id-123',
							can_be_edited: true,
							creator_handle: null,
						},
					],
					total_voters: 0,
				},
				service: 'iMessage',
				sent_at: '2026-11-18T12:00:00Z',
				delivered_at: '2026-11-18T12:00:00Z',
				read_at: null,
			},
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
			data: {
				message_id: 'message_id-123',
				direction: 'outbound',
				chat: { id: 'id-123', is_group: false, owner_handle: null },
				sender_handle: {
					id: 'id-123',
					is_me: true,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				created_at: '2026-11-18T12:00:00Z',
				updated_at: '2026-11-18T12:00:00Z',
				poll: {
					options: [
						{
							option_id: 'option_id-123',
							can_be_edited: true,
							creator_handle: null,
						},
					],
					total_voters: 0,
				},
				service: 'iMessage',
				sent_at: '2026-11-18T12:00:00Z',
				delivered_at: '2026-11-18T12:00:00Z',
				read_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				message_id: 'message_id-123',
				direction: 'inbound',
				chat: { id: 'id-123', is_group: false, owner_handle: null },
				sender_handle: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				added_options: [
					{
						option_id: 'option_id-123',
						can_be_edited: true,
						creator_handle: {
							id: 'id-123',
							is_me: false,
							service: 'iMessage',
							status: 'active',
							joined_at: '2026-11-18T12:00:00Z',
							left_at: null,
						},
					},
				],
				service: 'iMessage',
			},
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
			data: {
				message_id: 'message_id-123',
				direction: 'outbound',
				chat: { id: 'id-123', is_group: false, owner_handle: null },
				sender_handle: null,
				poll: {
					options: [
						{
							option_id: 'option_id-123',
							can_be_edited: true,
							creator_handle: null,
						},
					],
					total_voters: 0,
				},
				service: 'iMessage',
				error: { code: 4001 },
				failed_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				message_id: 'message_id-123',
				direction: 'inbound',
				chat: { id: 'id-123', is_group: false, owner_handle: null },
				sender_handle: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				option_id: 'option_id-123',
				service: 'iMessage',
			},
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
			data: {
				message_id: 'message_id-123',
				direction: 'inbound',
				chat: { id: 'id-123', is_group: false, owner_handle: null },
				sender_handle: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				option_id: 'option_id-123',
				service: 'iMessage',
			},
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
			data: {
				chat_id: 'chat_id-123',
				message_id: 'message_id-123',
				part_index: 0,
				reaction_id: 'reaction_id-123',
				reaction_type: 'love',
				is_from_me: false,
				from_handle: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				service: 'iMessage',
				reacted_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				chat_id: 'chat_id-123',
				participant: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				added_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				chat_id: 'chat_id-123',
				participant: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'removed',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: '2026-11-18T12:00:00Z',
				},
				removed_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				chat_id: 'chat_id-123',
				changed_by_handle: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				updated_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				chat_id: 'chat_id-123',
				changed_by_handle: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
				updated_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				chat_id: 'chat_id-123',
				error_code: 3007,
				failed_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				chat_id: 'chat_id-123',
				error_code: 3007,
				failed_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				id: 'id-123',
				service: 'iMessage',
				handles: [
					{
						id: 'id-123',
						is_me: true,
						service: 'iMessage',
						status: 'active',
						joined_at: '2026-11-18T12:00:00Z',
						left_at: null,
					},
				],
				is_group: false,
				created_at: '2026-11-18T12:00:00Z',
				updated_at: '2026-11-18T12:00:00Z',
			},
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
			data: { chat_id: 'chat_id-123' },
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
			data: { chat_id: 'chat_id-123' },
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
			data: {
				chat: {
					id: 'id-123',
					is_group: false,
					owner_handle: {
						id: 'id-123',
						is_me: true,
						line_type: 'iMessage',
						service: 'iMessage',
						status: 'active',
						joined_at: '2026-11-18T12:00:00Z',
						left_at: null,
					},
				},
				background: { type: 'dynamic', style: 'water', variant: 'dark' },
				actor_handle: {
					id: 'id-123',
					is_me: false,
					service: 'iMessage',
					status: 'active',
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
				},
			},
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
			data: {
				chat_id: 'chat_id-123',
				error_code: 4001,
				failed_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				chat: {
					id: 'id-123',
					is_group: false,
					owner_handle: {
						id: 'id-123',
						is_me: true,
						joined_at: '2026-11-18T12:00:00Z',
						left_at: null,
						line_type: 'iMessage',
						service: 'iMessage',
						status: 'active',
					},
				},
				id: 'id-123',
				direction: 'outbound',
				sender_handle: {
					id: 'id-123',
					is_me: true,
					joined_at: '2026-11-18T12:00:00Z',
					left_at: null,
					service: 'iMessage',
					status: 'active',
				},
				part: { index: 0 },
				edited_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				previous_status: 'ACTIVE',
				new_status: 'FLAGGED',
				previous_reputation: 'AT_RISK',
				new_reputation: 'CRITICAL',
				previous_state: 'NEEDS_ATTENTION',
				new_state: 'DELIVERY_LIMITED',
				reason_codes: ['flagged'],
				changed_at: '2026-11-18T12:00:00Z',
			},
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
			data: { changed_at: '2026-11-18T12:00:00Z' },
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
			data: { changed_at: '2026-11-18T12:00:00Z' },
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
			data: {
				previous_line_type: 'iMessage',
				new_line_type: 'RCS',
				changed_at: '2026-11-18T12:00:00Z',
			},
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
			data: { hasMedia: true },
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
			data: {
				began_at: '2026-11-18T12:00:00Z',
				ends_at: '2026-11-18T12:00:00Z',
				chat_id: 'chat_id-123',
			},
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
			data: {
				began_at: '2026-11-18T12:00:00Z',
				ended_at: '2026-11-18T12:00:00Z',
				chat_id: 'chat_id-123',
			},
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
			data: {
				id: 'id-123',
				direction: 'inbound',
				status: null,
				started_at: null,
				ended_at: null,
			},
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
			data: {
				id: 'id-123',
				direction: 'inbound',
				status: null,
				started_at: null,
				ended_at: null,
			},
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
			data: {
				id: 'id-123',
				direction: 'inbound',
				status: null,
				started_at: '2026-11-18T12:00:00Z',
				ended_at: null,
			},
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
			data: {
				id: 'id-123',
				direction: 'inbound',
				status: 'completed',
				started_at: '2026-11-18T12:00:00Z',
				ended_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				id: 'id-123',
				direction: 'inbound',
				status: 'failed',
				started_at: null,
				ended_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				id: 'id-123',
				direction: 'inbound',
				status: 'busy',
				started_at: null,
				ended_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				id: 'id-123',
				direction: 'inbound',
				status: 'no_answer',
				started_at: null,
				ended_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				change: { from: false, to: true },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				change: { from: { type: 'environment' }, to: { type: 'environment' } },
				actor: { type: 'api' },
				origin: 'api',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				contact_card: { id: 'id-123' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				contact_card: {
					id: 'id-123',
				},
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				contact_card: {
					id: 'id-123',
				},
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				api_token: { id: 'id-123', expires_at: '2026-11-18T12:00:00Z' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				api_token: { id: 'id-123', expires_at: null },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				api_token: { id: 'id-123', expires_at: '2026-11-18T12:00:00Z' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				api_token: { id: 'id-123', expires_at: '2026-11-18T12:00:00Z' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				api_token: { id: 'id-123', expires_at: null },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				api_token: { id: 'id-123', expires_at: '2026-11-18T12:00:00Z' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				environment: { type: 'environment' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				environment: { type: 'environment' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				environment: { type: 'environment' },
				lines_moved_to_production: 3,
				tokens_revoked: 2,
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				webhook_subscription: { id: 'id-123', events: ['message.received'] },
				actor: { type: 'api' },
				origin: 'api',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				webhook_subscription: { id: 'id-123' },
				actor: { type: 'api' },
				origin: 'api',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				webhook_subscription: { id: 'id-123' },
				actor: { type: 'api' },
				origin: 'api',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				webhook_subscription: { id: 'id-123' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				webhook_subscription: { id: 'id-123' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				webhook_subscription: { id: 'id-123' },
				change: { from: ['message.received'], to: ['message.received'] },
				actor: { type: 'api' },
				origin: 'api',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				webhook_subscription: { id: 'id-123' },
				actor: { type: 'api' },
				origin: 'api',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				webhook_subscription: { id: 'id-123' },
				actor: { type: 'api' },
				origin: 'api',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				webhook_subscription: { id: 'id-123' },
				actor: { type: 'api' },
				origin: 'api',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				team_member: { id: 'id-123', role: 'member' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				team_member: { id: 'id-123' },
				method: 'sso',
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				occurred_at: '2026-11-18T12:00:00Z',
				team_member: { id: 'id-123' },
				actor: { type: 'team_member', id: 'id-123' },
				origin: 'dashboard',
			},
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
			data: {
				id: 'id-123',
				object: 'payment_request',
				status: 'succeeded',
				mode: 'payment',
				amount: 497,
				currency: 'usd',
				metadata: { chat_id: 'chat_id-123' },
				stripe: { payment_intent_id: 'payment_intent_id-123' },
				created_at: '2026-11-18T12:00:00Z',
				updated_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				id: 'id-123',
				object: 'payment_request',
				status: 'canceled',
				amount: 497,
				currency: 'usd',
				created_at: '2026-11-18T12:00:00Z',
				updated_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				id: 'id-123',
				object: 'payment_request',
				status: 'expired',
				amount: 497,
				currency: 'usd',
				created_at: '2026-11-18T12:00:00Z',
				updated_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				id: 'id-123',
				object: 'payment_request',
				status: 'declined',
				amount: 497,
				currency: 'usd',
				created_at: '2026-11-18T12:00:00Z',
				updated_at: '2026-11-18T12:00:00Z',
			},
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
			data: {
				id: 'id-123',
				object: 'payment_request',
				status: 'authorized',
				amount: 497,
				currency: 'usd',
				created_at: '2026-11-18T12:00:00Z',
				updated_at: '2026-11-18T12:00:00Z',
			},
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
			data: { object: 'connection', status: 'connected' },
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
			data: { object: 'connection', status: 'revoked' },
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
		).toEqual(payload);
		const app = createCorsair({ plugins: [linq()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'linq',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'linq',
			action,
			response: { success: true },
		});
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
									expect(args.payload.data.parts[0]?.type).toBe('text');
									expect(args.payload.data.chat.id).toBe('id-123');
									calls.push('before');
									return {
										ctx: { ...context, key: 'hook-key' },
										args,
										passToAfter: 'verified',
									};
								},
								after(_context, response, marker) {
									expect(response.success).toBe(true);
									expect(response.data).toEqual(payload);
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

it('strips content and credentials but keeps typed delivery and token metadata', () => {
	const data = {
		...payload.data,
		parts: [{ type: 'text', value: 'private' }],
		sender_handle: { id: 'person', handle: 'private' },
	};
	const sent = linqWebhookSchemas['message.sent'].payload.parse({
		...payload,
		data,
	});
	expect(sent.data.parts).toEqual([{ type: 'text' }]);
	expect(sent.data.sender_handle).toEqual({ id: 'person' });
	const audit = linqWebhookSchemas['apiToken.created'].payload.parse({
		...payload,
		event_type: 'api_token.created',
		data: {
			occurred_at: payload.created_at,
			origin: 'dashboard',
			actor: { type: 'system' },
			api_token: { id: 'token-id', token_prefix: 'private' },
		},
	});
	expect(audit.data.api_token).toEqual({ id: 'token-id' });
});
it('summarizes contact media without exposing the address', () => {
	const schema = linqWebhookSchemas['contactCard.received'].payload;
	const received = schema.parse({
		...payload,
		event_type: 'contact_card.received',
		data: { media_url: 'https://example.test/photo', first_name: 'private' },
	});
	expect(received.data).toEqual({ hasMedia: true });
	expect(schema.parse(received)).toEqual(received);
});
it('rejects invalid error codes and incomplete polls', () => {
	expect(
		linqWebhookSchemas['message.failed'].payload.safeParse({
			...payload,
			event_type: 'message.failed',
			data: { code: 'invalid', failed_at: payload.created_at },
		}).success,
	).toBe(false);
	expect(
		linqWebhookSchemas['poll.voteAdded'].payload.safeParse({
			...payload,
			event_type: 'poll.vote.added',
		}).success,
	).toBe(false);
});
it.each(routes.filter(([type]) => type.startsWith('location.sharing.')))(
	'accepts %s when the originating chat is unknown',
	async (_name, action, base) => {
		const data = { ...base.data, chat_id: null };
		const event = { ...base, data };
		const req = signed(JSON.stringify(event));
		expect(webhookContract.verify(req, secret)).toBe(true);
		const app = createCorsair({ plugins: [linq()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'linq',
				hubVerified: true,
			}),
		).toMatchObject({ action, response: { success: true } });
		expect(linqWebhookSchemas[action].payload.parse(event)).toEqual(event);
		const noStart = { ...event, data: { ...data, began_at: null } };
		expect(linqWebhookSchemas[action].payload.parse(noStart)).toEqual(noStart);
		expect(
			linqWebhookSchemas[action].payload.safeParse({
				...event,
				data: { ...data, began_at: undefined },
			}).success,
		).toBe(false);
	},
);
