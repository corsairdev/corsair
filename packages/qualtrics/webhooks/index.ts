import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { QualtricsContext } from '../index';

const form = z.object({
	Topic: z.string(),
	MSG: z.string(),
	HMAC: z.string().optional(),
});
const payload = z.object({
	BrandID: z.string().min(1),
	SurveyID: z.string().min(1),
	ResponseID: z.string().optional(),
	Status: z.enum([
		'Active',
		'Inactive',
		'Started',
		'Partial',
		'Complete',
		'Completed',
	]),
});

function parseForm(body: unknown) {
	const result = form.safeParse(body);
	if (!result.success) return;
	try {
		const message = payload.safeParse(JSON.parse(result.data.MSG));
		if (message.success) return { ...result.data, message: message.data };
	} catch {
		return;
	}
}

export function matchQualtrics(request: RawWebhookRequest) {
	const event = parseForm(request.body);
	return event !== undefined && /^[a-f\d]{128}$/i.test(event.HMAC ?? '');
}

export function matchBrand(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const data = parseForm(request.body);
	return data
		? { linkType: 'qualtrics_brand_id', externalId: data.message.BrandID }
		: null;
}

const unauthorized = {
	success: false,
	statusCode: 401,
	error: 'Invalid Qualtrics event signature.',
} as const;

// Qualtrics event subscriptions send URL-encoded Topic, MSG and HMAC fields.
// https://developer-docs.qualtrics.com/docs/public-api/eventSubscriptions/create-subscription/
// On the wire HMAC is hex SHA-512 over the decoded MSG value. https://community.qualtrics.com/topic/show?fid=13&tid=12167
function handler(
	suffix: (data: z.infer<typeof payload>) => string,
	statuses: readonly string[],
) {
	const webhook: CorsairWebhook<
		QualtricsContext,
		unknown,
		z.infer<typeof payload>
	> = {
		match: (request) => {
			const event = parseForm(request.body);
			return (
				event !== undefined &&
				statuses.includes(event.message.Status) &&
				event.Topic === `${event.message.BrandID}.${suffix(event.message)}`
			);
		},
		handler: async (ctx, request) => {
			const event = parseForm(request.payload);
			if (!event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Qualtrics event body.',
				};
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
			let brand: string | undefined;
			let secret: string | undefined;
			if (ctx.key) {
				const stored = z
					.strictObject({ brand: z.string(), secret: z.string().optional() })
					.safeParse(JSON.parse(ctx.key));
				if (stored.success) ({ brand, secret } = stored.data);
			}
			const wantedBrand = brand ?? local?.brandId;
			if (wantedBrand && wantedBrand !== event.message.BrandID)
				return {
					success: false,
					statusCode: 200,
					error: 'Qualtrics brand is not linked to this tenant.',
				};
			if (!request.hubVerified) {
				if (!wantedBrand)
					return {
						success: false,
						statusCode: 200,
						error: 'Qualtrics brand is not linked to this tenant.',
					};
				if (!secret || !event.HMAC || !/^[\da-f]{128}$/i.test(event.HMAC))
					return unauthorized;
				const expected = createHmac('sha512', secret)
					.update(event.MSG)
					.digest();
				if (!timingSafeEqual(expected, Buffer.from(event.HMAC, 'hex')))
					return unauthorized;
			}
			// Only the signed message fields are delivered. Do not surface the form HMAC or recipient contact data.
			const { BrandID, SurveyID, ResponseID, Status } = event.message;
			return { success: true, data: { BrandID, SurveyID, ResponseID, Status } };
		},
	};
	return webhook;
}

export const webhooks = {
	surveys: {
		activated: handler(() => 'controlpanel.activateSurvey', ['Active']),
		deactivated: handler(() => 'controlpanel.deactivateSurvey', ['Inactive']),
	},
	responses: {
		partial: handler(
			({ SurveyID }) => `surveyengine.partialResponse.${SurveyID}`,
			['Partial'],
		),
		completed: handler(
			({ SurveyID }) => `surveyengine.completedResponse.${SurveyID}`,
			['Complete', 'Completed'],
		),
		started: handler(
			({ SurveyID }) => `surveyengine.startedRecipientSession.${SurveyID}`,
			['Started'],
		),
	},
};
export const webhookSchemas = {
	'surveys.activated': { payload },
	'surveys.deactivated': { payload },
	'responses.partial': { payload },
	'responses.started': { payload },
	'responses.completed': { payload },
};
