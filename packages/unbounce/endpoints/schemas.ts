import { z } from 'zod';

export const id = z.string().regex(/^[a-zA-Z0-9_-]+$/);
export const pageId = z.strictObject({ pageId: id });
export const sort = { sort_order: z.enum(['asc', 'desc']).optional() };
const timestamp = z.iso.datetime({ offset: true });
export const windowParams = {
	...sort,
	from: timestamp.optional(),
	to: timestamp.optional(),
	offset: z.int().nonnegative().optional(),
	limit: z.int().min(1).max(1000).optional(),
};
export const paging = { ...windowParams, count: z.boolean().optional() };
export const pagesInput = z.strictObject({
	...paging,
	with_stats: z.boolean().optional(),
	role: z.enum(['viewer', 'author']).optional(),
});
export const fieldInput = pageId.extend({
	...sort,
	count: z.boolean().optional(),
	include_sub_pages: z.boolean().optional(),
});
export const createLead = pageId.extend({
	conversion: z.boolean().optional(),
	visitor_id: z.string().min(1).optional(),
	form_submission: z.strictObject({
		variant_id: z.string().min(1),
		submitter_ip: z.union([z.ipv4(), z.ipv6()]),
		form_data: z.record(z.string(), z.json()),
	}),
});
// Do not interpret an omitted or malformed ID list as a request to erase the page.
export const deletionInput = z.union([
	pageId.extend({ lead_ids: z.array(id).min(1) }),
	pageId
		.extend({
			all_leads: z.literal(true),
			from: timestamp.optional(),
			to: timestamp.optional(),
		})
		.refine(
			(v) =>
				(v.from === undefined && v.to === undefined) ||
				(v.from !== undefined &&
					v.to !== undefined &&
					Date.parse(v.from) < Date.parse(v.to)),
		),
]);

const scalar = z.union([z.number(), z.string()]);
const metadata = z.looseObject({
	location: z.string().nullish(),
	documentation: z.string().nullish(),
	// Each resource defines different relationship keys and nested values.
	related: z.record(z.string(), z.unknown()).nullish(),
});
const totals = metadata.extend({ count: scalar });
const resource = z.looseObject({
	id: scalar,
	created_at: z.string().nullish(),
	metadata: metadata.nullish(),
});
const named = resource.extend({ name: z.string(), uuid: z.string().nullish() });
export const account = named.extend({ state: z.string().nullish() });
export const accounts = z.looseObject({
	accounts: z.array(account),
	metadata: totals,
});
export const subAccount = named.extend({
	account_id: scalar,
	domains_count: scalar.nullish(),
});
export const subAccounts = z.looseObject({
	metadata: totals,
	sub_accounts: z.array(subAccount).optional(),
});
export const domain = named;
export const domains = z.looseObject({
	metadata: totals,
	domains: z.array(domain).optional(),
});
export const groups = z.looseObject({
	metadata: totals,
	page_groups: z.array(named).optional(),
});
export const user = resource.extend({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
});

const stats = z.looseObject({
	id: scalar.nullish(),
	champion: z.string().nullish(),
	winner: z.string().nullish(),
	losers: z.string().nullish(),
	has_results: z.boolean().nullish(),
	clicks: scalar.nullish(),
	conversion_rate: scalar.nullish(),
	conversion_rate_delta: scalar.nullish(),
	conversions: scalar.nullish(),
	form_submits: scalar.nullish(),
	visitors: scalar.nullish(),
	visits: scalar.nullish(),
});
export const page = named.extend({
	sub_account_id: scalar.nullish(),
	domain: z.string().nullish(),
	url: z.string().nullish(),
	state: z.string().nullish(),
	last_published_at: z.string().nullish(),
	variants_count: scalar.nullish(),
	integrations_count: scalar.nullish(),
	integrations_errors_count: scalar.nullish(),
	integrations: z
		.array(
			z.object({ type: z.string().nullish(), errors_count: scalar.nullish() }),
		)
		.nullish(),
	tests: z.looseObject({ current: stats.nullish() }).nullish(),
});
export const pages = z.looseObject({
	metadata: totals,
	pages: z.array(page).optional(),
});
const field = z.looseObject({
	id: scalar,
	name: z.string(),
	type: z.string(),
	options: z.array(z.string()).nullish(),
	validations: z
		.looseObject({
			required: z.boolean().optional(),
			email: z.boolean().optional(),
			phone: z.boolean().optional(),
		})
		.nullish(),
});
export const fields = z.looseObject({
	metadata: totals,
	form_fields: z.array(field).optional(),
});

export const lead = resource.extend({
	page_id: scalar,
	variant_id: scalar.nullish(),
	submitter_ip: z.string().nullish(),
	form_data: z.record(z.string(), z.json()),
	extra_data: z
		.looseObject({
			request_id: z.string().nullish(),
			created_by: z.string().nullish(),
		})
		.nullish(),
});
export const leads = z.looseObject({ metadata: totals, leads: z.array(lead) });
export const deletion = resource.extend({
	id,
	page_id: id.nullish(),
	created_by: scalar.nullish(),
	completed_at: z.string().nullish(),
	total_leads_deleted: scalar.nullish(),
	status: z.string(),
	query: z
		.looseObject({
			lead_ids: z.array(scalar).optional(),
			all_leads: z.boolean().optional(),
			from: z.string().nullish(),
			to: z.string().nullish(),
		})
		.nullish(),
});
// v0.4 publishes no response schema for these two individual writes.
export const leadCreated = z.union([z.null(), lead, resource]);
export const leadDeleted = z.union([
	z.null(),
	resource,
	z.looseObject({ deleted: z.literal(true) }),
]);
