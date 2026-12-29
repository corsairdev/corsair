import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { KnowBe4Context } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		KnowBe4Context,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid KnowBe4 input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected KnowBe4 response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const id = z.number().int().positive();
const text = z.string().min(1);
const page = z.strictObject({
	per_page: id.max(500).optional(),
	cursor: z.union([z.number().int().nonnegative(), text]).optional(),
});
const status = z.enum(['active', 'archived']).optional();
const callback = z.literal('callback').optional();
// Keep contact details, recipient identities and policy links out of reports.
const account = z.object({
	name: text,
	type: z.string().nullish(),
	number_of_seats: z.number().nullish(),
	current_risk_score: z.number().nullish(),
	subscription_level: z.string().nullish(),
});
const risk = z.looseObject({ risk_score: z.number().nullish(), date: text });
const group = z.looseObject({
	id,
	name: text,
	group_type: z.string().nullish(),
	current_risk_score: z.number().nullish(),
	member_count: z.number().nullish(),
	status: z.string().nullish(),
});
const user = z.object({
	id,
	groups: z
		.array(z.union([id, group.partial().required({ id: true })]))
		.nullish(),
	current_risk_score: z.number().nullish(),
	phish_prone_percentage: z.number().nullish(),
	status: z.string().nullish(),
});
const phishing = z.looseObject({
	campaign_id: id,
	name: text,
	status: z.string().nullish(),
	last_phish_prone_percentage: z.number().nullish(),
	psts_count: z.number().nullish(),
});
const securityTest = z.looseObject({
	pst_id: id,
	campaign_id: id.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	phish_prone_percentage: z.number().nullish(),
	clicked_count: z.number().nullish(),
	delivered_count: z.number().nullish(),
	reported_count: z.number().nullish(),
	started_at: z.string().nullish(),
});
const recipient = z.object({
	recipient_id: id,
	pst_id: id.nullish(),
	user: z.object({ id }).nullish(),
	clicked_at: z.string().nullish(),
	delivered_at: z.string().nullish(),
	reported_at: z.string().nullish(),
	opened_at: z.string().nullish(),
});
const purchase = z.object({
	name: text,
	store_purchase_id: id.nullish(),
	store_purchased_id: id.nullish(),
	content_type: z.string().nullish(),
	duration: z.number().nullish(),
	retired: z.boolean().nullish(),
});
const policy = z.object({
	policy_id: id,
	name: text,
	minimum_time: z.number().nullish(),
	status: z.union([z.number(), z.string()]).nullish(),
});
const campaignItem = z
	.looseObject({
		store_purchase_id: id.nullish(),
		policy_id: id.nullish(),
		name: z.string().nullish(),
		content_type: z.string().nullish(),
	})
	.transform(({ policy_url: _policyUrl, ...item }) => item);
const campaign = z.looseObject({
	// The reporting examples also group content items in nested arrays.
	content: z.array(z.union([campaignItem, z.array(campaignItem)])).nullish(),
	campaign_id: id,
	name: text,
	status: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	completion_percentage: z.number().nullish(),
});
const enrollment = z.object({
	enrollment_id: id,
	store_purchase_id: id.nullish(),
	campaign_id: id.nullish(),
	user: z.object({ id }).nullish(),
	module_name: z.string().nullish(),
	campaign_name: z.string().nullish(),
	status: z.string().nullish(),
	completion_date: z.string().nullish(),
	time_spent: z.number().nullish(),
	policy_acknowledged: z.boolean().nullish(),
});

// Reporting reuses single-record schemas for lists and array schemas for individual phishing reports.
// Normalize both wire formats without silently discarding additional records.
function list<T extends z.ZodType>(item: T) {
	return z.union([z.array(item), item.transform((value) => [value])]);
}
function single<T extends z.ZodType>(item: T) {
	return z.union([item, z.tuple([item]).transform(([value]) => value)]);
}

const operations = {
	'account.get': operation(
		'Get Account and Subscription Data',
		'read',
		z.strictObject({}),
		account,
		(a) => ({ path: `/v1/account` }),
	),
	'account.riskHistory': operation(
		'Get Account Risk Score History',
		'read',
		page.extend({ full: z.boolean().optional() }),
		list(risk),
		(a) => ({ path: `/v1/account/risk_score_history`, query: a }),
	),
	'users.list': operation(
		'Get a List of All Users',
		'read',
		page.extend({
			status: status,
			group_id: id.optional(),
			expand: z.literal('group').optional(),
		}),
		list(user),
		(a) => ({ path: `/v1/users`, query: a }),
	),
	'users.get': operation(
		'Get a Specific User',
		'read',
		z.strictObject({ user_id: id }),
		user,
		(a) => ({ path: `/v1/users/${a.user_id}` }),
	),
	'groups.members': operation(
		'Get a List of Users in a Specific Group',
		'read',
		page.extend({ group_id: id }),
		list(user),
		(a) => ({
			path: `/v1/groups/${a.group_id}/members`,
			query: { per_page: a.per_page, cursor: a.cursor },
		}),
	),
	'users.riskHistory': operation(
		"Get a Specific User's Risk Score History",
		'read',
		z.strictObject({ user_id: id, full: z.boolean().optional() }),
		list(risk),
		(a) => ({
			path: `/v1/users/${a.user_id}/risk_score_history`,
			query: { full: a.full },
		}),
	),
	'groups.list': operation(
		'Get a List of All Groups',
		'read',
		page.extend({ status: status }),
		list(group),
		(a) => ({ path: `/v1/groups`, query: a }),
	),
	'groups.get': operation(
		'Get a Specific Group',
		'read',
		z.strictObject({ group_id: id }),
		group,
		(a) => ({ path: `/v1/groups/${a.group_id}` }),
	),
	'groups.riskHistory': operation(
		"Get a Specific Group's Risk Score History",
		'read',
		page.extend({ group_id: id, full: z.boolean().optional() }),
		list(risk),
		(a) => ({
			path: `/v1/groups/${a.group_id}/risk_score_history`,
			query: { full: a.full, per_page: a.per_page, cursor: a.cursor },
		}),
	),
	'phishing.campaigns': operation(
		'Get All Phishing Campaigns',
		'read',
		page.extend({}),
		z.array(phishing),
		(a) => ({ path: `/v1/phishing/campaigns`, query: a }),
	),
	'phishing.campaign': operation(
		'Get a Specific Phishing Campaign',
		'read',
		z.strictObject({ campaign_id: id, campaign_type: callback }),
		single(phishing),
		(a) => ({
			path: `/v1/phishing/campaigns/${a.campaign_id}`,
			query: { campaign_type: a.campaign_type },
		}),
	),
	'phishing.tests': operation(
		'Get All Phishing Security Tests (PSTs)',
		'read',
		page.extend({ campaign_type: callback }),
		z.array(securityTest),
		(a) => ({ path: `/v1/phishing/security_tests`, query: a }),
	),
	'phishing.campaignTests': operation(
		'Get All PSTs From a Specific Campaign',
		'read',
		page.extend({ campaign_id: id, campaign_type: callback }),
		z.array(securityTest),
		(a) => ({
			path: `/v1/phishing/campaigns/${a.campaign_id}/security_tests`,
			query: {
				campaign_type: a.campaign_type,
				per_page: a.per_page,
				cursor: a.cursor,
			},
		}),
	),
	'phishing.test': operation(
		'Get a Specific PST',
		'read',
		z.strictObject({ pst_id: id, campaign_type: callback }),
		single(securityTest),
		(a) => ({
			path: `/v1/phishing/security_tests/${a.pst_id}`,
			query: { campaign_type: a.campaign_type },
		}),
	),
	'phishing.recipients': operation(
		'Get All Recipient Results',
		'read',
		page.extend({ pst_id: id, campaign_type: callback }),
		z.array(recipient),
		(a) => ({
			path: `/v1/phishing/security_tests/${a.pst_id}/recipients`,
			query: {
				campaign_type: a.campaign_type,
				per_page: a.per_page,
				cursor: a.cursor,
			},
		}),
	),
	'phishing.recipient': operation(
		"Get a Specific Recipient's Results",
		'read',
		z.strictObject({ pst_id: id, recipient_id: id, campaign_type: callback }),
		single(recipient),
		(a) => ({
			path: `/v1/phishing/security_tests/${a.pst_id}/recipients/${a.recipient_id}`,
			query: { campaign_type: a.campaign_type },
		}),
	),
	'training.purchases': operation(
		'Get all Store Purchases',
		'read',
		page.extend({}),
		list(purchase),
		(a) => ({ path: `/v1/training/store_purchases`, query: a }),
	),
	'training.purchase': operation(
		'Get a Specific Store Purchase',
		'read',
		z.strictObject({ store_purchase_id: id }),
		purchase,
		(a) => ({ path: `/v1/training/store_purchases/${a.store_purchase_id}` }),
	),
	'training.policies': operation(
		'Get all Policies',
		'read',
		page.extend({}),
		list(policy),
		(a) => ({ path: `/v1/training/policies`, query: a }),
	),
	'training.policy': operation(
		'Get a Specific Policy',
		'read',
		z.strictObject({ policy_id: id }),
		policy,
		(a) => ({ path: `/v1/training/policies/${a.policy_id}` }),
	),
	'training.campaigns': operation(
		'Get all Training Campaigns',
		'read',
		page.extend({ exclude_percentages: z.boolean().optional() }),
		list(campaign),
		(a) => ({ path: `/v1/training/campaigns`, query: a }),
	),
	'training.campaign': operation(
		'Get a Specific Training Campaign',
		'read',
		z.strictObject({ campaign_id: id }),
		campaign,
		(a) => ({ path: `/v1/training/campaigns/${a.campaign_id}` }),
	),
	'training.enrollments': operation(
		'Get all Training Enrollments',
		'read',
		page.extend({
			store_purchase_id: id.optional(),
			campaign_id: id.optional(),
			user_id: id.optional(),
			exclude_archived_users: z.boolean().optional(),
			include_campaign_id: z.boolean().optional(),
			include_store_purchase_id: z.boolean().optional(),
			include_employee_number: z.boolean().optional(),
		}),
		list(enrollment),
		(a) => ({ path: `/v1/training/enrollments`, query: a }),
	),
	'training.enrollment': operation(
		'Get a Specific Training Enrollment',
		'read',
		z.strictObject({
			enrollment_id: id,
			include_campaign_id: z.boolean().optional(),
		}),
		enrollment,
		(a) => ({
			path: `/v1/training/enrollments/${a.enrollment_id}`,
			query: { include_campaign_id: a.include_campaign_id },
		}),
	),
};
export const knowbe4Endpoints = {
	account: {
		get: operations['account.get'].endpoint,
		riskHistory: operations['account.riskHistory'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		get: operations['users.get'].endpoint,
		riskHistory: operations['users.riskHistory'].endpoint,
	},
	groups: {
		members: operations['groups.members'].endpoint,
		list: operations['groups.list'].endpoint,
		get: operations['groups.get'].endpoint,
		riskHistory: operations['groups.riskHistory'].endpoint,
	},
	phishing: {
		campaigns: operations['phishing.campaigns'].endpoint,
		campaign: operations['phishing.campaign'].endpoint,
		tests: operations['phishing.tests'].endpoint,
		campaignTests: operations['phishing.campaignTests'].endpoint,
		test: operations['phishing.test'].endpoint,
		recipients: operations['phishing.recipients'].endpoint,
		recipient: operations['phishing.recipient'].endpoint,
	},
	training: {
		purchases: operations['training.purchases'].endpoint,
		purchase: operations['training.purchase'].endpoint,
		policies: operations['training.policies'].endpoint,
		policy: operations['training.policy'].endpoint,
		campaigns: operations['training.campaigns'].endpoint,
		campaign: operations['training.campaign'].endpoint,
		enrollments: operations['training.enrollments'].endpoint,
		enrollment: operations['training.enrollment'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const knowbe4EndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const knowbe4EndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const knowbe4EndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const knowbe4EndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
