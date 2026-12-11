import { verify, X509Certificate } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { VincereContext } from '../index';
import { maskVincereOutput } from '../privacy';

const topicArn = z
	.string()
	.regex(/^arn:aws:sns:[a-z0-9-]+:\d{12}:[a-zA-Z0-9_.-]+$/);
const snsEnvelope = z.looseObject({
	Type: z.enum([
		'Notification',
		'SubscriptionConfirmation',
		'UnsubscribeConfirmation',
	]),
	MessageId: z.uuid(),
	TopicArn: topicArn,
	Message: z.string(),
	Subject: z.string().optional(),
	Timestamp: z.iso.datetime({ offset: true }),
	SignatureVersion: z.enum(['1', '2']).optional(),
	Signature: z.string().optional(),
	SigningCertURL: z.string().optional(),
	SubscribeURL: z.string().optional(),
	Token: z.string().optional(),
});

const eventPayload = z.looseObject({
	entity_type: z.string().min(1),
	action_type: z.string().min(1),
	tenant: z.string().min(1),
	timestamp: z.union([z.string().min(1), z.number()]),
	entity_id: z.union([z.string(), z.number()]),
	user_id: z.union([z.string(), z.number()]).nullish(),
	data: z.looseObject({}).nullish(),
});
const lifecycle = z.object({
	type: z.enum(['SubscriptionConfirmation', 'UnsubscribeConfirmation']),
	topic: topicArn,
});
type Envelope = z.infer<typeof snsEnvelope>;
type Event = z.infer<typeof eventPayload>;
type Lifecycle = z.infer<typeof lifecycle>;

export function matchVincereWebhook(request: RawWebhookRequest) {
	return snsEnvelope.safeParse(request.body).success;
}

export function matchVincereTenant(request: RawWebhookRequest) {
	const envelope = snsEnvelope.safeParse(request.body);
	return envelope.success
		? { linkType: 'sns_topic_arn', externalId: envelope.data.TopicArn }
		: null;
}

function trustedUrl(raw: string | undefined, topic: string) {
	if (!raw) return undefined;
	try {
		const url = new URL(raw);
		const region = topic.split(':')[3];
		if (
			url.protocol !== 'https:' ||
			url.hostname !== `sns.${region}.amazonaws.com` ||
			url.username ||
			url.password ||
			url.port ||
			url.hash
		)
			return undefined;
		return url;
	} catch {
		return undefined;
	}
}

// AWS signs field names and values in sorted order, each followed by a newline.
function canonical(envelope: Envelope): string | undefined {
	const fields =
		envelope.Type === 'Notification'
			? envelope.Subject === undefined
				? ['Message', 'MessageId', 'Timestamp', 'TopicArn', 'Type']
				: ['Message', 'MessageId', 'Subject', 'Timestamp', 'TopicArn', 'Type']
			: [
					'Message',
					'MessageId',
					'SubscribeURL',
					'Timestamp',
					'Token',
					'TopicArn',
					'Type',
				];
	const values = fields.map((key) => [key, envelope[key]]);
	if (values.some(([, value]) => typeof value !== 'string')) return undefined;
	return values.map(([key, value]) => `${key}\n${value}\n`).join('');
}

async function verifyDelivery(
	envelope: Envelope,
): Promise<'valid' | 'invalid' | 'unavailable'> {
	const cert = trustedUrl(envelope.SigningCertURL, envelope.TopicArn);
	const message = canonical(envelope);
	if (
		!cert ||
		cert.search ||
		!/^\/SimpleNotificationService-[a-fA-F0-9]{32}\.pem$/.test(cert.pathname) ||
		!message ||
		!envelope.SignatureVersion ||
		!envelope.Signature
	)
		return 'invalid';
	try {
		const response = await fetch(cert.href, {
			redirect: 'error',
			signal: AbortSignal.timeout(10_000),
		});
		if (!response.ok) return 'unavailable';
		const certificate = new X509Certificate(await response.text());
		const now = Date.now();
		if (
			Date.parse(certificate.validFrom) > now ||
			Date.parse(certificate.validTo) < now
		)
			return 'invalid';
		const valid = verify(
			envelope.SignatureVersion === '2' ? 'RSA-SHA256' : 'RSA-SHA1',
			Buffer.from(message),
			certificate.publicKey,
			Buffer.from(envelope.Signature, 'base64'),
		);
		return valid ? 'valid' : 'invalid';
	} catch {
		return 'unavailable';
	}
}

function parseNotification(message: string) {
	try {
		return eventPayload.safeParse(maskVincereOutput(JSON.parse(message)));
	} catch {
		return eventPayload.safeParse(undefined);
	}
}

const eventWebhook: CorsairWebhook<VincereContext, Envelope, Event> = {
	match: (request) => {
		const parsed = snsEnvelope.safeParse(request.body);
		return parsed.success && parsed.data.Type === 'Notification';
	},
	handler: async (ctx, request) => {
		const parsed = snsEnvelope.safeParse(request.payload);
		if (!parsed.success || parsed.data.Type !== 'Notification') {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Vincere SNS notification',
			};
		}
		const envelope = parsed.data;
		if (!request.hubVerified) {
			if (ctx.key !== envelope.TopicArn)
				return {
					success: false,
					statusCode: 401,
					error: 'Unrecognized Vincere SNS topic',
				};
			const verified = await verifyDelivery(envelope);
			if (verified !== 'valid')
				return {
					success: false,
					statusCode: verified === 'unavailable' ? 503 : 401,
					error: 'Vincere SNS signature verification failed',
				};
		}
		const payload = parseNotification(envelope.Message);
		if (!payload.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Vincere event body',
			};
		return { success: true, statusCode: 200, data: payload.data };
	},
};

const lifecycleWebhook: CorsairWebhook<VincereContext, Envelope, Lifecycle> = {
	match: (request) => {
		const parsed = snsEnvelope.safeParse(request.body);
		return parsed.success && parsed.data.Type !== 'Notification';
	},
	handler: async (ctx, request) => {
		const parsed = snsEnvelope.safeParse(request.payload);
		if (!parsed.success || parsed.data.Type === 'Notification') {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Vincere SNS confirmation',
			};
		}
		const envelope = parsed.data;
		if (!request.hubVerified) {
			if (ctx.key !== envelope.TopicArn)
				return {
					success: false,
					statusCode: 401,
					error: 'Unrecognized Vincere SNS topic',
				};
			const verified = await verifyDelivery(envelope);
			if (verified !== 'valid')
				return {
					success: false,
					statusCode: verified === 'unavailable' ? 503 : 401,
					error: 'Vincere SNS signature verification failed',
				};
		}
		if (envelope.Type === 'SubscriptionConfirmation') {
			const url = trustedUrl(envelope.SubscribeURL, envelope.TopicArn);
			if (
				!url ||
				url.pathname !== '/' ||
				url.searchParams.get('Action') !== 'ConfirmSubscription' ||
				url.searchParams.get('TopicArn') !== envelope.TopicArn ||
				url.searchParams.get('Token') !== envelope.Token
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid SNS subscription confirmation URL',
				};
			}
			try {
				const response = await fetch(url.href, {
					redirect: 'error',
					signal: AbortSignal.timeout(10_000),
				});
				if (!response.ok)
					return {
						success: false,
						statusCode: 503,
						error: 'SNS subscription confirmation did not succeed',
					};
			} catch {
				return {
					success: false,
					statusCode: 503,
					error: 'SNS subscription confirmation was unavailable',
				};
			}
		}
		return {
			success: true,
			statusCode: 200,
			data: lifecycle.parse({ type: envelope.Type, topic: envelope.TopicArn }),
		};
	},
};

export const vincereWebhooks = {
	events: { notification: eventWebhook, subscription: lifecycleWebhook },
};
export const vincereWebhookSchemas = {
	'events.notification': { response: eventPayload },
	'events.subscription': { response: lifecycle },
};
