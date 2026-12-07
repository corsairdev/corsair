import {
	creditsExhausted,
	escalationCreated,
	leadCaptured,
	ping,
} from './events';

export const LeadWebhooks = { captured: leadCaptured };
export const EscalationWebhooks = { created: escalationCreated };
export const ClientWebhooks = { creditsExhausted };
export const PingWebhooks = { received: ping };

export * from './types';
