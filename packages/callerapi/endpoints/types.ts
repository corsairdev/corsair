import { z } from 'zod';

export const EmptyInput = z.object({});
export const PhoneInput = z.object({ phone: z.string() });
export const UrlInput = z.object({ url: z.string() });

export const LookupOutput = z.object({
	entity_type: z.string().optional(),
	is_spam: z.boolean().optional(),
	reputation: z.string().optional(),
	spam_score: z.number().optional(),
	business_name: z.string().optional(),
});
export const AccountOutput = z.object({
	email: z.string().optional(),
	status: z.string().optional(),
});
export const SubscriptionsOutput = z.object({
	subscriptions: z.array(
		z.object({
			id: z.string(),
			active: z.boolean().optional(),
		}),
	),
});
export const OkOutput = z.object({ ok: z.literal(true) });

export const EndpointInputSchemas = {
	'phones.lookup': PhoneInput,
	'account.get': EmptyInput,
	'reports.list': EmptyInput,
	'reports.subscribe': UrlInput,
	'reports.unsubscribe': UrlInput,
	'reports.dispatch': EmptyInput,
	'reports.test': UrlInput,
};

export const EndpointOutputSchemas = {
	'phones.lookup': LookupOutput,
	'account.get': AccountOutput,
	'reports.list': SubscriptionsOutput,
	'reports.subscribe': OkOutput,
	'reports.unsubscribe': OkOutput,
	'reports.dispatch': OkOutput,
	'reports.test': OkOutput,
};
