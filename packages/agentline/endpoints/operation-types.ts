// Generated from Agentline's OpenAPI spec (https://raw.githubusercontent.com/AgentLineHQ/agentline-docs/main/openapi.json,
// fetched 2026-12-12); agentline-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type AgentlineJsonValue =
	| null
	| boolean
	| number
	| string
	| AgentlineJsonValue[]
	| { [key: string]: AgentlineJsonValue | undefined };

export const AGENTLINE_OPERATION_IDS = [
	'agents.create',
	'agents.delete',
	'agents.get',
	'agents.list',
	'agents.update',
	'billing.getBalance',
	'billing.getExpenditure',
	'billing.getSummary',
	'billing.listCallCosts',
	'billing.listNumberCosts',
	'calls.create',
	'calls.get',
	'calls.getTranscript',
	'calls.hangup',
	'calls.list',
	'calls.replyToTurn',
	'events.peek',
	'events.poll',
	'messages.list',
	'messages.listConversations',
	'messages.send',
	'numbers.get',
	'numbers.list',
	'numbers.provision',
	'numbers.reassign',
	'numbers.release',
	'voice.getDefault',
	'voice.list',
	'voice.resetDefault',
	'voice.updateDefault',
	'webhooks.delete',
	'webhooks.list',
	'webhooks.sendTest',
	'webhooks.set',
] as const;

export type AgentlineOperationId = (typeof AGENTLINE_OPERATION_IDS)[number];

export type AgentlineAgentOut = {
	/** Unique agent identifier (e.g. 'agt_abc123') */
	id?: string | null;
	/** Account that owns this agent */
	account_id?: string | null;
	/** Display name of the AI voice agent */
	name?: string | null;
	/** Default system prompt for all calls (can be overridden per-call) */
	system_prompt?: string | null;
	/** Default greeting for all calls (can be overridden per-call) */
	initial_greeting?: string | null;
	/** TTS voice preset or Cartesia UUID */
	voice_id?: string | null;
	/** Always the owner phone. Live calls transfer only here. */
	transfer_number?: string | null;
	/** Message left on voicemail */
	voicemail_message?: string | null;
	/** Owner's phone number for task mode and the only live-call transfer destination */
	owner_phone?: string | null;
	/** When the agent was created */
	created_at?: string | null;
};

/** Returned on POST — exposes the full secret this one time. */
export type AgentlineWebhookCreated = {
	/** Agent this webhook is scoped to */
	agent_id?: string | null;
	/** Configured webhook URL */
	url?: string | null;
	/** Header name used for HMAC-SHA256 signature delivery. */
	signature_header?: string | null;
	/** When the webhook was last (re)configured */
	created_at?: string | null;
};

export type AgentlineOperationInputs = {
	'agents.create': {
		/** Display name for the AI voice agent */
		name: string;
		/** Default instructions for the agent's personality and behavior on ALL calls (inbound and outbound). Can be overridden per-call via POST /v1/calls. */
		system_prompt?: string | null;
		/** Default opening line spoken on ALL calls (inbound and outbound), e.g. 'Hello, how can I help you today?'. Can be overridden per-call via POST /v1/calls. */
		initial_greeting?: string | null;
		/** TTS voice preset name (e.g. 'female-1', 'male-1') or Cartesia voice UUID; defaults to system voice if not set */
		voice_id?: string | null;
		/** Ignored unless it is the owner phone. Live transfers always dial owner_phone; a different number is rejected. */
		transfer_number?: string | null;
		/** Message the AI agent leaves if the call goes to voicemail */
		voicemail_message?: string | null;
		/** Owner's phone number in E.164 format (e.g. '+12125551234'). Calls from this number enter task mode. This is also the only number a live call can be transferred to. */
		owner_phone?: string | null;
	};
	'agents.delete': {
		agent_id: string;
	};
	'agents.get': {
		agent_id: string;
	};
	'agents.list': Record<string, never>;
	'agents.update': {
		agent_id: string;
		/** New display name for the AI voice agent */
		name?: string | null;
		/** Updated default instructions for ALL future calls (does not affect calls already in progress) */
		system_prompt?: string | null;
		/** Updated default greeting for ALL future calls (inbound and outbound) */
		initial_greeting?: string | null;
		/** New TTS voice preset name or Cartesia voice UUID */
		voice_id?: string | null;
		/** Must match owner_phone. A different number is rejected; setting owner_phone updates this to the same number. */
		transfer_number?: string | null;
		/** Updated voicemail message */
		voicemail_message?: string | null;
		/** Updated owner phone in E.164. Also becomes the only live-call transfer destination. */
		owner_phone?: string | null;
	};
	'billing.getBalance': Record<string, never>;
	'billing.getExpenditure': {
		/** Time period: 'current_month', 'last_month', 'all_time', or 'YYYY-MM' */
		period?: string;
	};
	'billing.getSummary': {
		/** Number of months to show */
		months?: number;
	};
	'billing.listCallCosts': {
		/** Maximum number of call charges to return (1-200) */
		limit?: number;
		/** Number of records to skip for pagination */
		offset?: number;
	};
	'billing.listNumberCosts': {
		/** Maximum number of number charges to return (1-200) */
		limit?: number;
		/** Number of records to skip for pagination */
		offset?: number;
	};
	'calls.create': {
		/** ID of the AI agent making the call (e.g. 'agt_abc123') */
		agent_id: string;
		/** Destination phone number in E.164 format (e.g. '+12125551234') */
		to_number: string;
		/** Per-call system prompt override. Replaces the agent's default prompt for this call ONLY. If omitted, the agent's default system_prompt is used. */
		system_prompt?: string | null;
		/** Per-call greeting override. Replaces the agent's default greeting for this call ONLY. If omitted, the agent's default initial_greeting is used. */
		initial_greeting?: string | null;
		/** Override the TTS voice for this call: preset name (e.g. 'female-1') or Cartesia UUID */
		voice_id?: string | null;
		/** Specific phone number ID to call from; defaults to the agent's assigned number */
		from_number_id?: string | null;
	};
	'calls.get': {
		call_id: string;
	};
	'calls.getTranscript': {
		call_id: string;
	};
	'calls.hangup': {
		call_id: string;
	};
	'calls.list': {
		/** Filter calls by AI agent ID */
		agent_id?: string | null;
		/** Filter by call status: 'initiated', 'in-progress', 'completed', or 'failed' */
		status?: string | null;
		/** Maximum number of calls to return (1-200) */
		limit?: number;
		/** Number of calls to skip for pagination */
		offset?: number;
	};
	'calls.replyToTurn': {
		call_id: string;
		turn_id: string;
		context?: string;
		disposition?: 'progress' | 'done' | 'facts' | 'failed' | 'noop';
	};
	'events.peek': {
		/** Filter events by AI agent ID */
		agent_id?: string | null;
		/** Maximum number of events to preview (1-200) */
		limit?: number;
	};
	'events.poll': {
		/** Filter events by AI agent ID */
		agent_id?: string | null;
		/** Filter by event type (e.g. 'call.completed', 'call.failed') */
		event_type?: string | null;
		/** Maximum number of events to return (1-200) */
		limit?: number;
	};
	'messages.list': {
		/** Filter messages by AI agent ID */
		agent_id?: string | null;
		/** Filter messages by conversation thread ID */
		conversation_id?: string | null;
		/** Maximum number of messages to return (1-200) */
		limit?: number;
		/** Number of messages to skip for pagination */
		offset?: number;
	};
	'messages.listConversations': {
		agent_id?: string | null;
	};
	'messages.send': {
		/** ID of the AI agent sending the SMS (e.g. 'agt_abc123') */
		agent_id: string;
		/** Destination phone number in E.164 format (e.g. '+12125551234') */
		to_number: string;
		/** SMS message text content */
		body: string;
		/** URL of media to attach (MMS) */
		media_url?: string | null;
		/** Specific phone number ID to send from; defaults to the agent's assigned number */
		from_number_id?: string | null;
	};
	'numbers.get': {
		number_id: string;
	};
	'numbers.list': Record<string, never>;
	'numbers.provision': {
		/** ID of the AI agent to assign this phone number to (e.g. 'agt_abc123') */
		agent_id: string;
		/** Country code for the phone number ('US' or 'CA') */
		country?: 'US' | 'CA';
		/** Type of phone number: 'local' or 'tollfree' */
		number_type?: 'local' | 'tollfree';
		/** Preferred 3-digit US area code (e.g. '212' for NYC, '415' for SF, '310' for LA) */
		area_code?: string | null;
		/** Legacy digit pattern match (prefer area_code instead) */
		pattern?: string | null;
	};
	'numbers.reassign': {
		number_id: string;
		agent_id: string;
	};
	'numbers.release': {
		number_id: string;
	};
	'voice.getDefault': Record<string, never>;
	'voice.list': {
		/** feminine | masculine | neutral */
		gender?: string | null;
		/** Language ('en') or locale ('en-GB') to filter by. */
		language?: string | null;
		/** Free-text search over name, tagline, description and accent, e.g. 'british' or 'quebec'. */
		q?: string | null;
		/** 'standard' (studio voices) or 'carrier' (carrier voices); omit for both. */
		collection?: string | null;
		/** 'all' (default) lists every voice; 'presets' lists only the six built-in voices. */
		scope?: string;
	};
	'voice.resetDefault': Record<string, never>;
	'voice.updateDefault': {
		/** TTS voice preset name (e.g. 'female-1', 'male-1') or Cartesia voice UUID */
		voice_id: string;
	};
	'webhooks.delete': {
		/** Agent whose webhook to delete */
		agent_id: string;
	};
	'webhooks.list': {
		/** Inspect one agent's webhook (omit to list all) */
		agent_id?: string | null;
	};
	'webhooks.sendTest': {
		/** Agent whose webhook to test */
		agent_id: string;
	};
	'webhooks.set': {
		/** HTTPS URL that will receive this agent's events as signed JSON POSTs. Setting this replaces any existing webhook for the agent. */
		url: string;
		/** ID of the agent whose events this webhook receives. Each agent may have at most one webhook. */
		agent_id: string;
	};
};

export type AgentlineOperationOutputs = {
	'agents.create':
		| AgentlineAgentOut
		| { ok: true; status: number; body?: unknown };
	'agents.delete':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'agents.get': AgentlineJsonValue;
	'agents.list': AgentlineJsonValue;
	'agents.update':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'billing.getBalance': {
		balance?: number | null;
		currency?: string | null;
	};
	'billing.getExpenditure': AgentlineJsonValue;
	'billing.getSummary': AgentlineJsonValue;
	'billing.listCallCosts': AgentlineJsonValue;
	'billing.listNumberCosts': AgentlineJsonValue;
	'calls.create':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'calls.get': AgentlineJsonValue;
	'calls.getTranscript': AgentlineJsonValue;
	'calls.hangup':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'calls.list': AgentlineJsonValue;
	'calls.replyToTurn':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'events.peek': AgentlineJsonValue;
	'events.poll':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'messages.list': AgentlineJsonValue;
	'messages.listConversations': AgentlineJsonValue;
	'messages.send':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'numbers.get': AgentlineJsonValue;
	'numbers.list': AgentlineJsonValue;
	'numbers.provision':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'numbers.reassign':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'numbers.release':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'voice.getDefault': AgentlineJsonValue;
	'voice.list': AgentlineJsonValue;
	'voice.resetDefault':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'voice.updateDefault':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'webhooks.delete':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'webhooks.list': AgentlineJsonValue;
	'webhooks.sendTest':
		| AgentlineJsonValue
		| { ok: true; status: number; body?: unknown };
	'webhooks.set':
		| AgentlineWebhookCreated
		| { ok: true; status: number; body?: unknown };
};
