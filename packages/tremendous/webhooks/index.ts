import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { TremendousContext } from '../index';
import { protectTremendousWebhookOutput } from '../privacy';

const envelope = z.looseObject({
	event: z.string(),
	uuid: z.uuid(),
	created_utc: z.iso.datetime({ offset: true }),
	payload: z.looseObject({
		resource: z.looseObject({ id: z.string(), type: z.string() }),
		meta: z.looseObject({}).nullish(),
	}),
});

type Event = z.infer<typeof envelope>;

function register(event: string) {
	const payload = envelope.extend({ event: z.literal(event) });
	const handler: CorsairWebhook<TremendousContext, Event, Event> = {
		match: ({ body }) =>
			typeof body === 'object' &&
			body !== null &&
			'event' in body &&
			body.event === event,
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Tremendous webhook',
				};
			if (!request.hubVerified) {
				const signature = Object.entries(request.headers).find(
					([name]) => name.toLowerCase() === 'tremendous-webhook-signature',
				)?.[1];
				if (
					!ctx.key ||
					!request.rawBody ||
					typeof signature !== 'string' ||
					!/^sha256=[a-f\d]{64}$/i.test(signature)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Tremendous signature',
					};
				}
				const expected = createHmac('sha256', ctx.key)
					.update(request.rawBody)
					.digest();
				if (
					!timingSafeEqual(expected, Buffer.from(signature.slice(7), 'hex'))
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Tremendous signature',
					};
				}
			}
			return {
				success: true,
				data: payload.parse(protectTremendousWebhookOutput(parsed.data)),
			};
		},
	};
	return {
		handler,
		schema: {
			description: `Tremendous sends the ${event} event to the organisation's webhook endpoint.`,
			payload,
			response: payload,
		},
	};
}
const campaignsCreated = register('CAMPAIGNS.CREATED');
const campaignsDeleted = register('CAMPAIGNS.DELETED');
const connectedOrganizationsDeleted = register(
	'CONNECTED_ORGANIZATIONS.DELETED',
);
const connectedOrganizationsRegistered = register(
	'CONNECTED_ORGANIZATIONS.REGISTERED',
);
const connectedOrganizationsStatusApproved = register(
	'CONNECTED_ORGANIZATIONS.STATUS.APPROVED',
);
const connectedOrganizationsStatusRejected = register(
	'CONNECTED_ORGANIZATIONS.STATUS.REJECTED',
);
const connectedOrganizationsOauthGranted = register(
	'CONNECTED_ORGANIZATIONS.OAUTH.GRANTED',
);
const connectedOrganizationMembersDeleted = register(
	'CONNECTED_ORGANIZATION_MEMBERS.DELETED',
);
const fundingSourcesCreated = register('FUNDING_SOURCES.CREATED');
const fundingSourcesDeleted = register('FUNDING_SOURCES.DELETED');
const fundingSourcesFunded = register('FUNDING_SOURCES.FUNDED');
const invoicesCreated = register('INVOICES.CREATED');
const invoicesDeleted = register('INVOICES.DELETED');
const invoicesPaid = register('INVOICES.PAID');
const membersCreated = register('MEMBERS.CREATED');
const membersDeleted = register('MEMBERS.DELETED');
const ordersApproved = register('ORDERS.APPROVED');
const ordersCanceled = register('ORDERS.CANCELED');
const ordersCreated = register('ORDERS.CREATED');
const ordersFailed = register('ORDERS.FAILED');
const productsAdded = register('PRODUCTS.ADDED');
const productsRemoved = register('PRODUCTS.REMOVED');
const productsUpdated = register('PRODUCTS.UPDATED');
const rewardsCanceled = register('REWARDS.CANCELED');
const rewardsFlagged = register('REWARDS.FLAGGED');
const rewardsDeliveryFailed = register('REWARDS.DELIVERY.FAILED');
const rewardsDeliverySucceeded = register('REWARDS.DELIVERY.SUCCEEDED');
const fraudReviewsReleased = register('FRAUD_REVIEWS.RELEASED');
const fraudReviewsBlocked = register('FRAUD_REVIEWS.BLOCKED');
const reportsGenerationSucceeded = register('REPORTS.GENERATION.SUCCEEDED');
const reportsGenerationFailed = register('REPORTS.GENERATION.FAILED');
const topupsCreated = register('TOPUPS.CREATED');
const topupsFullyCredited = register('TOPUPS.FULLY_CREDITED');
const topupsPartiallyCredited = register('TOPUPS.PARTIALLY_CREDITED');
const topupsReversed = register('TOPUPS.REVERSED');
const topupsRejected = register('TOPUPS.REJECTED');

const eventTypes = new Set([
	'CAMPAIGNS.CREATED',
	'CAMPAIGNS.DELETED',
	'CONNECTED_ORGANIZATIONS.DELETED',
	'CONNECTED_ORGANIZATIONS.REGISTERED',
	'CONNECTED_ORGANIZATIONS.STATUS.APPROVED',
	'CONNECTED_ORGANIZATIONS.STATUS.REJECTED',
	'CONNECTED_ORGANIZATIONS.OAUTH.GRANTED',
	'CONNECTED_ORGANIZATION_MEMBERS.DELETED',
	'FUNDING_SOURCES.CREATED',
	'FUNDING_SOURCES.DELETED',
	'FUNDING_SOURCES.FUNDED',
	'INVOICES.CREATED',
	'INVOICES.DELETED',
	'INVOICES.PAID',
	'MEMBERS.CREATED',
	'MEMBERS.DELETED',
	'ORDERS.APPROVED',
	'ORDERS.CANCELED',
	'ORDERS.CREATED',
	'ORDERS.FAILED',
	'PRODUCTS.ADDED',
	'PRODUCTS.REMOVED',
	'PRODUCTS.UPDATED',
	'REWARDS.CANCELED',
	'REWARDS.FLAGGED',
	'REWARDS.DELIVERY.FAILED',
	'REWARDS.DELIVERY.SUCCEEDED',
	'FRAUD_REVIEWS.RELEASED',
	'FRAUD_REVIEWS.BLOCKED',
	'REPORTS.GENERATION.SUCCEEDED',
	'REPORTS.GENERATION.FAILED',
	'TOPUPS.CREATED',
	'TOPUPS.FULLY_CREDITED',
	'TOPUPS.PARTIALLY_CREDITED',
	'TOPUPS.REVERSED',
	'TOPUPS.REJECTED',
]);
export function tremendousWebhookMatcher(request: RawWebhookRequest): boolean {
	const parsed = envelope.safeParse(request.body).data;
	return parsed !== undefined && eventTypes.has(parsed.event);
}

export const tremendousWebhooks = {
	campaigns: {
		created: campaignsCreated.handler,
		deleted: campaignsDeleted.handler,
	},
	connectedOrganizations: {
		deleted: connectedOrganizationsDeleted.handler,
		registered: connectedOrganizationsRegistered.handler,
		statusApproved: connectedOrganizationsStatusApproved.handler,
		statusRejected: connectedOrganizationsStatusRejected.handler,
		oauthGranted: connectedOrganizationsOauthGranted.handler,
	},
	connectedOrganizationMembers: {
		deleted: connectedOrganizationMembersDeleted.handler,
	},
	fundingSources: {
		created: fundingSourcesCreated.handler,
		deleted: fundingSourcesDeleted.handler,
		funded: fundingSourcesFunded.handler,
	},
	invoices: {
		created: invoicesCreated.handler,
		deleted: invoicesDeleted.handler,
		paid: invoicesPaid.handler,
	},
	members: {
		created: membersCreated.handler,
		deleted: membersDeleted.handler,
	},
	orders: {
		approved: ordersApproved.handler,
		canceled: ordersCanceled.handler,
		created: ordersCreated.handler,
		failed: ordersFailed.handler,
	},
	products: {
		added: productsAdded.handler,
		removed: productsRemoved.handler,
		updated: productsUpdated.handler,
	},
	rewards: {
		canceled: rewardsCanceled.handler,
		flagged: rewardsFlagged.handler,
		deliveryFailed: rewardsDeliveryFailed.handler,
		deliverySucceeded: rewardsDeliverySucceeded.handler,
	},
	fraudReviews: {
		released: fraudReviewsReleased.handler,
		blocked: fraudReviewsBlocked.handler,
	},
	reports: {
		generationSucceeded: reportsGenerationSucceeded.handler,
		generationFailed: reportsGenerationFailed.handler,
	},
	topups: {
		created: topupsCreated.handler,
		fullyCredited: topupsFullyCredited.handler,
		partiallyCredited: topupsPartiallyCredited.handler,
		reversed: topupsReversed.handler,
		rejected: topupsRejected.handler,
	},
};
export const tremendousWebhookSchemas = {
	'campaigns.created': campaignsCreated.schema,
	'campaigns.deleted': campaignsDeleted.schema,
	'connectedOrganizations.deleted': connectedOrganizationsDeleted.schema,
	'connectedOrganizations.registered': connectedOrganizationsRegistered.schema,
	'connectedOrganizations.statusApproved':
		connectedOrganizationsStatusApproved.schema,
	'connectedOrganizations.statusRejected':
		connectedOrganizationsStatusRejected.schema,
	'connectedOrganizations.oauthGranted':
		connectedOrganizationsOauthGranted.schema,
	'connectedOrganizationMembers.deleted':
		connectedOrganizationMembersDeleted.schema,
	'fundingSources.created': fundingSourcesCreated.schema,
	'fundingSources.deleted': fundingSourcesDeleted.schema,
	'fundingSources.funded': fundingSourcesFunded.schema,
	'invoices.created': invoicesCreated.schema,
	'invoices.deleted': invoicesDeleted.schema,
	'invoices.paid': invoicesPaid.schema,
	'members.created': membersCreated.schema,
	'members.deleted': membersDeleted.schema,
	'orders.approved': ordersApproved.schema,
	'orders.canceled': ordersCanceled.schema,
	'orders.created': ordersCreated.schema,
	'orders.failed': ordersFailed.schema,
	'products.added': productsAdded.schema,
	'products.removed': productsRemoved.schema,
	'products.updated': productsUpdated.schema,
	'rewards.canceled': rewardsCanceled.schema,
	'rewards.flagged': rewardsFlagged.schema,
	'rewards.deliveryFailed': rewardsDeliveryFailed.schema,
	'rewards.deliverySucceeded': rewardsDeliverySucceeded.schema,
	'fraudReviews.released': fraudReviewsReleased.schema,
	'fraudReviews.blocked': fraudReviewsBlocked.schema,
	'reports.generationSucceeded': reportsGenerationSucceeded.schema,
	'reports.generationFailed': reportsGenerationFailed.schema,
	'topups.created': topupsCreated.schema,
	'topups.fullyCredited': topupsFullyCredited.schema,
	'topups.partiallyCredited': topupsPartiallyCredited.schema,
	'topups.reversed': topupsReversed.schema,
	'topups.rejected': topupsRejected.schema,
};
