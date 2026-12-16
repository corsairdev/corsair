import { z } from 'zod';

const Id = z.string();
const Page = z.number().optional();
const Field = z.object({ key: z.string(), value: z.string() });

export const EmptyInput = z.object({});
export const PageInput = z.object({ page: Page });
export const StorefrontInput = z.object({ storefront_id: Id });
export const CustomerListInput = z.object({
	page: Page,
	email: z.string().optional(),
});
export const SubscriberListInput = StorefrontInput.extend({ page: Page });
export const VerifySubscriberInput = StorefrontInput.extend({
	subscriber_id: Id.optional(),
	username: z.string().optional(),
});
export const VerifyNotificationInput = z.object({
	fields: z.array(Field),
});

const Storefront = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
	type: z.string().optional(),
	currency: z.string().optional(),
});
const Status = z.object({ status: z.string().optional() });
const NotificationStatus = z.object({
	status: z.enum(['VERIFIED', 'INVALID']).optional(),
});
const SubscriberStatus = z.object({
	status: z
		.enum(['NEW', 'TRIAL', 'ACTIVE', 'CANCELED', 'CLOSED', 'PAST_DUE'])
		.optional(),
});

export const EndpointInputSchemas = {
	'account.ping': EmptyInput,
	'notifications.verify': VerifyNotificationInput,
	'storefronts.list': PageInput,
	'storefronts.get': StorefrontInput,
	'customers.list': CustomerListInput,
	'purchases.list': PageInput,
	'subscribers.list': SubscriberListInput,
	'subscribers.verify': VerifySubscriberInput,
} as const;

export const EndpointOutputSchemas = {
	'account.ping': Status,
	'notifications.verify': NotificationStatus,
	'storefronts.list': z.object({ storefronts: z.array(Storefront) }),
	'storefronts.get': z.object({ storefronts: z.array(Storefront) }),
	'customers.list': z.object({
		customers: z.array(z.object({ id: z.string().optional() })),
	}),
	'purchases.list': z.object({
		purchases: z.array(
			z.object({ id: z.string().optional(), status: z.string().optional() }),
		),
	}),
	'subscribers.list': z.object({
		subscribers: z.array(
			z.object({ id: z.string().optional(), status: z.string().optional() }),
		),
	}),
	'subscribers.verify': SubscriberStatus,
} as const;
