import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { AircallContext } from '../index';

export const aircallEvents = {
	userCreated: 'user.created.v2',
	userDeleted: 'user.deleted.v2',
	userConnected: 'user.connected.v2',
	userDisconnected: 'user.disconnected.v2',
	userOpened: 'user.opened.v2',
	userClosed: 'user.closed.v2',
	userWutStart: 'user.wut_start.v2',
	userWutEnd: 'user.wut_end.v2',
	callCreated: 'call.created',
	callRingingOnAgent: 'call.ringing_on_agent',
	callAgentDeclined: 'call.agent_declined',
	callAnswered: 'call.answered',
	callTransferred: 'call.transferred',
	callExternalTransferred: 'call.external_transferred',
	callUnsuccessfulTransfer: 'call.unsuccessful_transfer',
	callHungup: 'call.hungup',
	callEnded: 'call.ended',
	callVoicemailLeft: 'call.voicemail_left',
	callCommented: 'call.commented',
	callTagged: 'call.tagged',
	callUntagged: 'call.untagged',
	callAssigned: 'call.assigned',
	callArchived: 'call.archived',
	callHold: 'call.hold',
	callUnhold: 'call.unhold',
	callIvrOptionSelected: 'call.ivr_option_selected',
	callCommAssetsGenerated: 'call.comm_assets_generated',
	conversationClosed: 'conversation.closed',
	conversationCreated: 'conversation.created',
	conversationReopened: 'conversation.reopened',
	conversationAssigned: 'conversation.assigned',
	conversationMarkedAsRead: 'conversation.marked_as_read',
	conversationMarkedAsUnread: 'conversation.marked_as_unread',
	numberCreated: 'number.created',
	numberDeleted: 'number.deleted',
	numberOpened: 'number.opened',
	numberClosed: 'number.closed',
	messageSent: 'message.sent',
	messageReceived: 'message.received',
	messageStatusUpdated: 'message.status_updated',
	whatsappUsernameMessageSent: 'whatsapp_username_message.sent',
	whatsappUsernameMessageReceived: 'whatsapp_username_message.received',
	whatsappUsernameMessageStatusUpdated:
		'whatsapp_username_message.status_updated',
	groupMessageSent: 'group_message.sent',
	groupMessageReceived: 'group_message.received',
	groupMessageStatusUpdated: 'group_message.status_updated',
	contactCreated: 'contact.created',
	contactUpdated: 'contact.updated',
	contactDeleted: 'contact.deleted',
	integrationDeleted: 'integration.deleted',
	sentimentCreated: 'sentiment.created',
	summaryCreated: 'summary.created',
	topicsCreated: 'topics.created',
	transcriptionCreated: 'transcription.created',
	actionItemCreated: 'action_item.created',
	playbookResultCreated: 'playbook_result.created',
	playbookResultUpdated: 'playbook_result.updated',
	realtimeTranscriptionUtterancesReceived:
		'realtime_transcription.utterances_received',
	customSummaryResultCreated: 'custom_summary.result_created',
	customSummaryResultUpdated: 'custom_summary.result_updated',
	callEvaluationCreated: 'call_evaluation.created',
	callEvaluationUpdated: 'call_evaluation.updated',
	aiVoiceAgentStarted: 'ai_voice_agent.started',
	aiVoiceAgentEnded: 'ai_voice_agent.ended',
	aiVoiceAgentEscalated: 'ai_voice_agent.escalated',
	aiVoiceAgentSummary: 'ai_voice_agent.summary',
	analyticsReportCreated: 'analytics.report_created',
	analyticsReportFailed: 'analytics.report_failed',
	outboundCampaignOutcomeRecorded: 'outbound_campaign.outcome_recorded',
	outboundCampaignStatusChanged: 'outbound_campaign.status_changed',
	aiMessagingAgentEscalated: 'ai_messaging_agent.escalated',
	aiMessagingAgentDeEscalated: 'ai_messaging_agent.de_escalated',
} as const;

type Events = typeof aircallEvents;
type EventName = Events[keyof Events];

function decode(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

const envelope = z.object({ event: z.string(), token: z.string().min(1) });

function schemaFor<T extends EventName>(event: T) {
	return z.looseObject({
		event: z.literal(event),
		resource: z.string().nullish(),
		timestamp: z.number().nullish(),
		data: z.unknown().optional(),
	});
}

type Event<T extends EventName> = z.output<ReturnType<typeof schemaFor<T>>>;

export function matchAircallWebhook(request: RawWebhookRequest) {
	const result = envelope.safeParse(decode(request.body));
	return (
		result.success &&
		Object.values(aircallEvents).some((event) => event === result.data.event)
	);
}

function tokenMatches(actual: string, expected: string) {
	if (!expected) return false;
	return timingSafeEqual(
		createHash('sha256').update(actual).digest(),
		createHash('sha256').update(expected).digest(),
	);
}

function handlerFor<T extends EventName>(
	event: T,
): CorsairWebhook<AircallContext, unknown, Event<T>> {
	let schema: ReturnType<typeof schemaFor<T>> | undefined;
	return {
		match: (request) =>
			envelope.safeParse(decode(request.body)).data?.event === event,
		handler: async (ctx, request) => {
			const raw = decode(request.rawBody ?? request.payload);
			const auth = envelope.safeParse(raw);
			if (!auth.success || auth.data.event !== event) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Aircall event',
				};
			}
			if (
				request.hubVerified !== true &&
				!tokenMatches(auth.data.token, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Aircall webhook token',
				};
			}
			const result = (schema ??= schemaFor(event)).safeParse(raw);
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Aircall event',
				};
			const { token: _verificationToken, ...data } = result.data;
			return { success: true, data };
		},
	};
}

export const aircallWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(aircallEvents).map(([name, event]) => [
			name,
			handlerFor(event),
		]),
	) as {
		[K in keyof Events]: CorsairWebhook<
			AircallContext,
			unknown,
			Event<Events[K]>
		>;
	},
};

export const aircallWebhookSchemas = Object.fromEntries(
	Object.entries(aircallEvents).map(([name, event]) => [
		'events.' + name,
		{
			description: 'Aircall event ' + event + '.',
			get payload() {
				return schemaFor(event);
			},
		},
	]),
) as unknown as {
	[K in keyof Events as `events.${K}`]: {
		description: string;
		payload: z.ZodType<Event<Events[K]>>;
	};
};
