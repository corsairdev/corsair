import { logEventFromContext } from 'corsair/core';
import type { SiteSpeakAIWebhooks } from '../index';
import {
	CreditsExhaustedEventSchema,
	createSiteSpeakAIMatch,
	EscalationCreatedEventSchema,
	LeadCapturedEventSchema,
	PingEventSchema,
	verifyAndParseEvent,
} from './types';

// Log only ids: visitor contact details stay out of event logs.
export const leadCaptured: SiteSpeakAIWebhooks['leadCaptured'] = {
	match: createSiteSpeakAIMatch('lead.captured'),
	handler: async (ctx, request) => {
		const guard = verifyAndParseEvent(
			request,
			ctx.key,
			LeadCapturedEventSchema,
			'lead.captured',
		);
		if (!guard.ok) {
			return {
				success: false,
				statusCode: guard.statusCode,
				error: guard.error,
			};
		}
		const event = guard.event;
		await logEventFromContext(
			ctx,
			'sitespeakai.webhook.leadCaptured',
			{
				delivery_id: event.id,
				team_id: event.team_id,
				chatbot_id: event.chatbot_id,
			},
			'completed',
		);
		return { success: true, data: event };
	},
};

export const escalationCreated: SiteSpeakAIWebhooks['escalationCreated'] = {
	match: createSiteSpeakAIMatch('escalation.created'),
	handler: async (ctx, request) => {
		const guard = verifyAndParseEvent(
			request,
			ctx.key,
			EscalationCreatedEventSchema,
			'escalation.created',
		);
		if (!guard.ok) {
			return {
				success: false,
				statusCode: guard.statusCode,
				error: guard.error,
			};
		}
		const event = guard.event;
		await logEventFromContext(
			ctx,
			'sitespeakai.webhook.escalationCreated',
			{
				delivery_id: event.id,
				team_id: event.team_id,
				chatbot_id: event.chatbot_id,
			},
			'completed',
		);
		return { success: true, data: event };
	},
};

export const creditsExhausted: SiteSpeakAIWebhooks['creditsExhausted'] = {
	match: createSiteSpeakAIMatch('client.credits_exhausted'),
	handler: async (ctx, request) => {
		const guard = verifyAndParseEvent(
			request,
			ctx.key,
			CreditsExhaustedEventSchema,
			'client.credits_exhausted',
		);
		if (!guard.ok) {
			return {
				success: false,
				statusCode: guard.statusCode,
				error: guard.error,
			};
		}
		const event = guard.event;
		await logEventFromContext(
			ctx,
			'sitespeakai.webhook.creditsExhausted',
			{
				delivery_id: event.id,
				team_id: event.team_id,
				external_reference: event.external_reference,
			},
			'completed',
		);
		return { success: true, data: event };
	},
};

export const ping: SiteSpeakAIWebhooks['ping'] = {
	match: createSiteSpeakAIMatch('ping'),
	handler: async (ctx, request) => {
		const guard = verifyAndParseEvent(
			request,
			ctx.key,
			PingEventSchema,
			'ping',
		);
		if (!guard.ok) {
			return {
				success: false,
				statusCode: guard.statusCode,
				error: guard.error,
			};
		}
		const event = guard.event;
		await logEventFromContext(
			ctx,
			'sitespeakai.webhook.ping',
			{ delivery_id: event.id, team_id: event.team_id },
			'completed',
		);
		return { success: true, data: event };
	},
};
