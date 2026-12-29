import { timingSafeEqual } from 'node:crypto';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import { asRecord, getHeader } from 'corsair/core';
import { z } from 'zod';

export const SHIPDAY_ORDER_STATUS_EVENTS = [
	'ORDER_ASSIGNED',
	'ORDER_ACCEPTED_AND_STARTED',
	'ORDER_ONTHEWAY',
	'ORDER_COMPLETED',
	'ORDER_FAILED',
	'ORDER_INCOMPLETE',
	'ORDER_DELETE',
	'ORDER_INSERTED',
	'ORDER_PIKEDUP',
	'ORDER_UNASSIGNED',
	'ORDER_PIKEDUP_REMOVED',
	'ORDER_ONTHEWAY_REMOVED',
	'ORDER_POD_UPLOAD',
] as const;

export const ShipdayOrderStatusEventSchema = z.enum(
	SHIPDAY_ORDER_STATUS_EVENTS,
);

export type ShipdayOrderStatusEvent = z.infer<
	typeof ShipdayOrderStatusEventSchema
>;

export const ShipdayWebhookOrderStatusSchema = z.enum([
	'NOT_ASSIGNED',
	'NOT_ACCEPTED',
	'NOT_STARTED_YET',
	'STARTED',
	'PICKED_UP',
	'READY_TO_DELIVER',
	'ALREADY_DELIVERED',
	'INCOMPLETE',
	'FAILED_DELIVERY',
]);

export type ShipdayWebhookOrderStatus = z.infer<
	typeof ShipdayWebhookOrderStatusSchema
>;

export const ShipdayWebhookAutoAssignmentStatusSchema = z.enum([
	'NOT_ASSIGNED',
	'ASSIGNED',
	'NO_AVAILABLE_CARRIER',
	'NO_VALID_CARRIER',
]);

export const ShipdayWebhookPaymentMethodSchema = z.enum([
	'CASH',
	'CARD',
	'ONLINE',
	'CREDIT_CARD',
	'CARD_PHONE',
]);

export const ShipdayWebhookRoutingCostSchema = z.enum([
	'TRAVEL_TIME',
	'DISTANCE',
]);

export const ShipdayWebhookCarrierStatusSchema = z.enum(['ONLINE', 'OFFLINE']);

export const ShipdayWebhookThirdPartyStatusSchema = z.enum([
	'REQUESTED',
	'STARTED',
	'PICKEDUP',
	'DELIVERED',
	'CANCELLED',
	'FAILED',
]);

export const ShipdayWebhookOrderSchema = z.looseObject({
	id: z.number().int(),
	order_number: z.string(),
	provider: z.string().nullable().optional(),
	order_item: z.union([z.string(), z.array(z.unknown())]).optional(),
	delivery_note: z.string().nullable().optional(),
	order_source: z.string().nullable().optional(),
	auto_assignment_status:
		ShipdayWebhookAutoAssignmentStatusSchema.nullable().optional(),
	parent_id: z.number().int().nullable().optional(),
	order_sequence_number: z.number().int().nullable().optional(),
	payment_method: ShipdayWebhookPaymentMethodSchema.nullable().optional(),
	total_cost: z.number().nullable().optional(),
	delivery_fee: z.number().nullable().optional(),
	predefined_tip: z.number().nullable().optional(),
	cash_tip: z.number().nullable().optional(),
	discount_amount: z.number().nullable().optional(),
	tax: z.number().nullable().optional(),
	driving_duration: z.number().int().nullable().optional(),
	eta: z.union([z.string(), z.number()]).nullable().optional(),
	driving_distance: z.number().int().nullable().optional(),
	placement_time: z.number().int().nullable().optional(),
	expected_pickup_time: z.number().int().nullable().optional(),
	expected_delivery_time: z.number().int().nullable().optional(),
	assigned_time: z.number().int().nullable().optional(),
	start_time: z.number().int().nullable().optional(),
	pickedup_time: z.number().int().nullable().optional(),
	arrived_time: z.number().int().nullable().optional(),
	delivery_time: z.number().int().nullable().optional(),
	podUrls: z.array(z.string()).nullable().optional(),
});

export const ShipdayWebhookCompanySchema = z.looseObject({
	id: z.number().int(),
	name: z.string(),
	description: z.string().nullable().optional(),
	address: z.string().nullable().optional(),
	principal_area_id: z.number().int().nullable().optional(),
	order_acceptance_timeout: z.number().int().nullable().optional(),
	average_speed_mps: z.number().nullable().optional(),
	fixed_driver_fee: z.number().nullable().optional(),
	order_activation_time_mins: z.number().int().nullable().optional(),
	currency_code: z.number().int().nullable().optional(),
	schedule_order_lead_time_sec: z.number().int().nullable().optional(),
	max_assigned_order: z.number().int().nullable().optional(),
	routing: z.number().int().nullable().optional(),
	country: z.number().int().nullable().optional(),
	admin_area: z.string().nullable().optional(),
	routing_cost: ShipdayWebhookRoutingCostSchema.nullable().optional(),
});

export const ShipdayWebhookLocationSchema = z.looseObject({
	lat: z.number(),
	lng: z.number(),
});

export const ShipdayWebhookAddressDetailsSchema = z.looseObject({
	id: z.number().int().optional(),
	name: z.string(),
	phone: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	address: z.string(),
	formatted_address: z.string().nullable().optional(),
	location: ShipdayWebhookLocationSchema.nullable().optional(),
});

export const ShipdayWebhookCarrierSchema = z.looseObject({
	id: z.number().int(),
	name: z.string(),
	phone: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	status: ShipdayWebhookCarrierStatusSchema.nullable().optional(),
	current_order: z.number().int().nullable().optional(),
	plate_number: z.string().nullable().optional(),
	vehicle_description: z.string().nullable().optional(),
});

export const ShipdayWebhookThirdPartyOrderSchema = z.looseObject({
	orderId: z.number().int(),
	thirdPartyName: z.string().nullable().optional(),
	referenceId: z.string().nullable().optional(),
	status: ShipdayWebhookThirdPartyStatusSchema.nullable().optional(),
	insertedAt: z.number().int().nullable().optional(),
	thirdPartyFee: z.number().nullable().optional(),
	driverName: z.string().nullable().optional(),
	driverPhone: z.string().nullable().optional(),
});

export const OrderStatusUpdateWebhookSchema = z.looseObject({
	timestamp: z.number().int(),
	event: ShipdayOrderStatusEventSchema,
	order_status: ShipdayWebhookOrderStatusSchema,
	order: ShipdayWebhookOrderSchema,
	company: ShipdayWebhookCompanySchema.optional(),
	delivery_details: ShipdayWebhookAddressDetailsSchema.optional(),
	pickup_details: ShipdayWebhookAddressDetailsSchema.optional(),
	carrier: ShipdayWebhookCarrierSchema.nullable().optional(),
	thirdPartyDeliveryOrder:
		ShipdayWebhookThirdPartyOrderSchema.nullable().optional(),
});

export type OrderStatusUpdateWebhook = z.infer<
	typeof OrderStatusUpdateWebhookSchema
>;

export const DriverLocationUpdateWebhookSchema = z.looseObject({
	event: z.literal('LOCATION_UPDATE'),
	orderId: z.number().int(),
	companyId: z.number().int(),
	latitude: z.number(),
	longitude: z.number(),
	currentTimeStamp: z.number().int(),
});

export type DriverLocationUpdateWebhook = z.infer<
	typeof DriverLocationUpdateWebhookSchema
>;

export type ShipdayWebhookOutputs = {
	ordersStatusUpdated: OrderStatusUpdateWebhook;
	carriersLocationUpdated: DriverLocationUpdateWebhook;
};

const ORDER_STATUS_EVENT_SET: ReadonlySet<string> = new Set(
	SHIPDAY_ORDER_STATUS_EVENTS,
);

function parseRawBodyRecord(body: unknown): Record<string, unknown> | null {
	if (typeof body === 'string') {
		try {
			return asRecord(JSON.parse(body));
		} catch {
			return null;
		}
	}
	return asRecord(body);
}

export function isOrderStatusWebhook(request: RawWebhookRequest): boolean {
	const body = parseRawBodyRecord(request.body);
	if (!body) return false;
	return (
		typeof body.event === 'string' &&
		ORDER_STATUS_EVENT_SET.has(body.event) &&
		asRecord(body.order) !== null
	);
}

export function isDriverLocationWebhook(request: RawWebhookRequest): boolean {
	const body = parseRawBodyRecord(request.body);
	if (!body) return false;
	return (
		body.event === 'LOCATION_UPDATE' &&
		typeof body.orderId === 'number' &&
		typeof body.companyId === 'number' &&
		typeof body.latitude === 'number' &&
		typeof body.longitude === 'number'
	);
}

export function isShipdayWebhook(request: RawWebhookRequest): boolean {
	return isOrderStatusWebhook(request) || isDriverLocationWebhook(request);
}

function safeEqualStrings(left: string, right: string): boolean {
	const bufLeft = Buffer.from(left, 'utf8');
	const bufRight = Buffer.from(right, 'utf8');
	if (bufLeft.length !== bufRight.length) return false;
	return timingSafeEqual(bufLeft, bufRight);
}

/**
 * Verifies the optional `token` header sent by Shipday webhooks using a
 * timing-safe byte comparison. When no validation token is configured on the
 * plugin or account, deliveries are accepted with `verified: false`.
 */
export function verifyShipdayWebhookToken(
	request: WebhookRequest<unknown>,
	expectedToken?: string,
): { valid: boolean; verified: boolean; error?: string } {
	if (request.hubVerified) {
		return { valid: true, verified: true };
	}

	const normalizedExpected = expectedToken?.trim();
	if (!normalizedExpected) {
		return { valid: true, verified: false };
	}

	const provided = getHeader(request.headers, 'token')?.trim();
	if (!provided) {
		return {
			valid: false,
			verified: false,
			error: 'Missing Shipday webhook validation token header',
		};
	}

	if (!safeEqualStrings(provided, normalizedExpected)) {
		return {
			valid: false,
			verified: false,
			error: 'Invalid Shipday webhook validation token',
		};
	}

	return { valid: true, verified: true };
}
