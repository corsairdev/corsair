import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { CloudtalkContext } from '../index';
import { cleanVendorOutput } from '../privacy';

const company = z.string().regex(/^\d{1,30}$/);
const config = z.object({
	companyId: company,
	signingSecret: z.string().min(1),
});
const envelope = z.looseObject({
	event_id: z.uuid(),
	version: z.string().min(1),
	occurred_at: z.iso.datetime({ offset: true }),
	company_id: company,
	data: z.record(z.string(), z.json()),
});

function json(body: string | undefined): unknown {
	if (!body) return;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

function header(req: Pick<RawWebhookRequest, 'headers'>, name: string) {
	const value = Object.entries(req.headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

export function matchCloudtalk(req: RawWebhookRequest) {
	const type = readBodyRecord(req)?.type;
	return (
		Boolean(header(req, 'svix-signature')) &&
		company.safeParse(readBodyRecord(req)?.company_id).success &&
		typeof type === 'string' &&
		Object.hasOwn(eventTypes, type)
	);
}

export function matchCloudtalkTenant(req: RawWebhookRequest) {
	const id = company.safeParse(readBodyRecord(req)?.company_id);
	return id.success
		? { linkType: 'webhook_company_id', externalId: id.data }
		: null;
}

function verify(
	req: Pick<RawWebhookRequest, 'headers'> & { rawBody?: string },
	secret: string,
) {
	const id = header(req, 'svix-id');
	const stamp = header(req, 'svix-timestamp');
	const signatures = header(req, 'svix-signature');
	const material = /^whsec_([a-z0-9+/]+={0,2})$/i.exec(secret)?.[1];
	if (
		!id ||
		!stamp ||
		!/^\d{1,12}$/.test(stamp) ||
		!signatures ||
		!material ||
		req.rawBody === undefined ||
		Math.abs(Date.now() / 1000 - Number(stamp)) > 300
	)
		return false;
	const key = Buffer.from(material, 'base64');
	if (!key.length) return false;
	const expected = createHmac('sha256', key)
		.update(`${id}.${stamp}.${req.rawBody}`)
		.digest();
	return signatures.split(/\s+/).some((signature) => {
		const mac = /^v1,([a-z0-9+/]{43}=)$/i.exec(signature)?.[1];
		return (
			mac !== undefined && timingSafeEqual(Buffer.from(mac, 'base64'), expected)
		);
	});
}

function event<T extends string>(type: T) {
	const data =
		type === 'contact.deleted' || type === 'user.deleted'
			? z.looseObject({ id: z.string().min(1) })
			: envelope.shape.data;
	const schema = envelope.extend({ type: z.literal(type), data });
	const handler: CorsairWebhook<
		CloudtalkContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (req) => readBodyRecord(req)?.type === type,
		handler: async (ctx, req) => {
			const stored = config.safeParse(json(ctx.key));
			const incoming = req.hubVerified ? req.payload : json(req.rawBody);
			if (!req.hubVerified) {
				const route = matchCloudtalkTenant({ ...req, body: incoming });
				if (
					!stored.success ||
					route?.externalId !== stored.data.companyId ||
					!verify(req, stored.data.signingSecret)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid CloudTalk webhook signature or account.',
					};
			}
			const data = schema.safeParse(
				cleanVendorOutput(
					incoming,
					stored.success ? [stored.data.signingSecret] : [],
				),
			);
			if (!data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid CloudTalk event.',
				};
			return { success: true, data: data.data };
		},
	};
	return { schema, handler };
}

const eventTypes = {
	'call.started': event('call.started'),
	'call.ringing': event('call.ringing'),
	'call.answered': event('call.answered'),
	'call.held': event('call.held'),
	'call.resumed': event('call.resumed'),
	'call.ended': event('call.ended'),
	'call.recording_ready': event('call.recording_ready'),
	'call.completed': event('call.completed'),
	'call.tags_modified': event('call.tags_modified'),
	'call.assignment_changed': event('call.assignment_changed'),
	'call.monitoring_completed': event('call.monitoring_completed'),
	'call.note_modified': event('call.note_modified'),
	'call.contact_assigned': event('call.contact_assigned'),
	'call.record_assignment_changed': event('call.record_assignment_changed'),
	'call.raised_hand': event('call.raised_hand'),
	'contact.created': event('contact.created'),
	'contact.updated': event('contact.updated'),
	'contact.deleted': event('contact.deleted'),
	'user.created': event('user.created'),
	'user.updated': event('user.updated'),
	'user.deleted': event('user.deleted'),
	'user.status_changed': event('user.status_changed'),
	'message.sent': event('message.sent'),
	'message.received': event('message.received'),
	'message.delivery_updated': event('message.delivery_updated'),
	'transcript.ready': event('transcript.ready'),
	'cidata.ready': event('cidata.ready'),
	'stt.transcript_ready': event('stt.transcript_ready'),
	'voice_agent.call_started': event('voice_agent.call_started'),
	'voice_agent.escalated': event('voice_agent.escalated'),
	'voice_agent.call_ended': event('voice_agent.call_ended'),
	'voice_agent.extracted_data_ready': event('voice_agent.extracted_data_ready'),
	'dialer.disposition_created': event('dialer.disposition_created'),
	'dialer.survey_filled': event('dialer.survey_filled'),
} as const;

export const webhooks = {
	call: {
		started: eventTypes['call.started'].handler,
		ringing: eventTypes['call.ringing'].handler,
		answered: eventTypes['call.answered'].handler,
		held: eventTypes['call.held'].handler,
		resumed: eventTypes['call.resumed'].handler,
		ended: eventTypes['call.ended'].handler,
		recordingReady: eventTypes['call.recording_ready'].handler,
		completed: eventTypes['call.completed'].handler,
		tagsModified: eventTypes['call.tags_modified'].handler,
		assignmentChanged: eventTypes['call.assignment_changed'].handler,
		monitoringCompleted: eventTypes['call.monitoring_completed'].handler,
		noteModified: eventTypes['call.note_modified'].handler,
		contactAssigned: eventTypes['call.contact_assigned'].handler,
		recordAssignmentChanged:
			eventTypes['call.record_assignment_changed'].handler,
		raisedHand: eventTypes['call.raised_hand'].handler,
	},
	contact: {
		created: eventTypes['contact.created'].handler,
		updated: eventTypes['contact.updated'].handler,
		deleted: eventTypes['contact.deleted'].handler,
	},
	user: {
		created: eventTypes['user.created'].handler,
		updated: eventTypes['user.updated'].handler,
		deleted: eventTypes['user.deleted'].handler,
		statusChanged: eventTypes['user.status_changed'].handler,
	},
	message: {
		sent: eventTypes['message.sent'].handler,
		received: eventTypes['message.received'].handler,
		deliveryUpdated: eventTypes['message.delivery_updated'].handler,
	},
	transcript: {
		ready: eventTypes['transcript.ready'].handler,
	},
	cidata: {
		ready: eventTypes['cidata.ready'].handler,
	},
	stt: {
		transcriptReady: eventTypes['stt.transcript_ready'].handler,
	},
	voiceAgent: {
		callStarted: eventTypes['voice_agent.call_started'].handler,
		escalated: eventTypes['voice_agent.escalated'].handler,
		callEnded: eventTypes['voice_agent.call_ended'].handler,
		extractedDataReady: eventTypes['voice_agent.extracted_data_ready'].handler,
	},
	dialer: {
		dispositionCreated: eventTypes['dialer.disposition_created'].handler,
		surveyFilled: eventTypes['dialer.survey_filled'].handler,
	},
};

export const webhookSchemas = {
	'call.started': { response: eventTypes['call.started'].schema },
	'call.ringing': { response: eventTypes['call.ringing'].schema },
	'call.answered': { response: eventTypes['call.answered'].schema },
	'call.held': { response: eventTypes['call.held'].schema },
	'call.resumed': { response: eventTypes['call.resumed'].schema },
	'call.ended': { response: eventTypes['call.ended'].schema },
	'call.recordingReady': {
		response: eventTypes['call.recording_ready'].schema,
	},
	'call.completed': { response: eventTypes['call.completed'].schema },
	'call.tagsModified': { response: eventTypes['call.tags_modified'].schema },
	'call.assignmentChanged': {
		response: eventTypes['call.assignment_changed'].schema,
	},
	'call.monitoringCompleted': {
		response: eventTypes['call.monitoring_completed'].schema,
	},
	'call.noteModified': { response: eventTypes['call.note_modified'].schema },
	'call.contactAssigned': {
		response: eventTypes['call.contact_assigned'].schema,
	},
	'call.recordAssignmentChanged': {
		response: eventTypes['call.record_assignment_changed'].schema,
	},
	'call.raisedHand': { response: eventTypes['call.raised_hand'].schema },
	'contact.created': { response: eventTypes['contact.created'].schema },
	'contact.updated': { response: eventTypes['contact.updated'].schema },
	'contact.deleted': { response: eventTypes['contact.deleted'].schema },
	'user.created': { response: eventTypes['user.created'].schema },
	'user.updated': { response: eventTypes['user.updated'].schema },
	'user.deleted': { response: eventTypes['user.deleted'].schema },
	'user.statusChanged': { response: eventTypes['user.status_changed'].schema },
	'message.sent': { response: eventTypes['message.sent'].schema },
	'message.received': { response: eventTypes['message.received'].schema },
	'message.deliveryUpdated': {
		response: eventTypes['message.delivery_updated'].schema,
	},
	'transcript.ready': { response: eventTypes['transcript.ready'].schema },
	'cidata.ready': { response: eventTypes['cidata.ready'].schema },
	'stt.transcriptReady': {
		response: eventTypes['stt.transcript_ready'].schema,
	},
	'voiceAgent.callStarted': {
		response: eventTypes['voice_agent.call_started'].schema,
	},
	'voiceAgent.escalated': {
		response: eventTypes['voice_agent.escalated'].schema,
	},
	'voiceAgent.callEnded': {
		response: eventTypes['voice_agent.call_ended'].schema,
	},
	'voiceAgent.extractedDataReady': {
		response: eventTypes['voice_agent.extracted_data_ready'].schema,
	},
	'dialer.dispositionCreated': {
		response: eventTypes['dialer.disposition_created'].schema,
	},
	'dialer.surveyFilled': {
		response: eventTypes['dialer.survey_filled'].schema,
	},
};
