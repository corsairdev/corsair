import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Route } from '../client';
import { send } from '../client';
import type { MetronomeContext } from '../index';
import { responseObject } from './response';

function operation<I extends z.ZodType, O extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	route: Route,
) {
	const endpoint: CorsairEndpoint<
		MetronomeContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Metronome ' + id + ' input');
		const result = output.safeParse(
			await send(ctx.key, id, route, parsed.data as Record<string, unknown>),
		);
		if (!result.success)
			throw new Error(
				'Invalid or empty Metronome ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

// Generated from https://api.metronome.com/v1/docs/openapi
const inputSubmitApprovalRequestsV1Body1 = z.strictObject({
	name: z.string().min(1).max(128),
	description: z.string().min(1).max(512),
	method: z.literal(['POST', 'PUT', 'PATCH', 'DELETE']),
	path: z.string(),
	body: z.record(z.string(), z.json()),
});
const responseStatus2 = z.literal([
	'pending_approval',
	'approved',
	'denied',
	'execution_succeeded',
	'execution_error',
	'expired',
]);
const responseApprovalRequestPayload3 = responseObject({
	name: z.string(),
	description: z.string(),
	method: z.string(),
	path: z.string(),
	body: z.record(z.string(), z.json()),
});
const responseData4 = responseObject({
	id: z.string().min(1),
	status: responseStatus2,
	token_name: z.string(),
	created_at: z.string(),
	expires_at: z.string().nullable(),
	approval_url: z.string(),
	reviewed_by: z.string().nullable(),
	reviewed_at: z.string().nullable(),
	completed_at: z.string().nullable(),
	approval_request_payload: responseApprovalRequestPayload3,
	response: responseObject({ response_status: z.number().nullable() }),
});
const args0 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSubmitApprovalRequestsV1Body1,
});
const result0 = responseObject({ data: responseData4 });
const responseListApprovalRequestsV1Result5 = responseObject({
	data: z.array(responseData4),
	next_page: z.string().nullable(),
});
const args1 = z.strictObject({
	status: responseStatus2.optional(),
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	created_before: z.iso.datetime({ offset: true }).optional(),
	created_after: z.iso.datetime({ offset: true }).optional(),
});
const args2 = z.strictObject({
	id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args3 = z.strictObject({
	id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputArchiveAlertV1Body6 = z.strictObject({
	id: z.uuid(),
	release_uniqueness_key: z.boolean().optional(),
});
const args5 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputArchiveAlertV1Body6.optional(),
});
const result5 = responseObject({
	data: responseObject({ id: z.string().min(1) }),
});
const inputAlertType7 = z.literal([
	'spend_threshold_reached',
	'monthly_invoice_total_spend_threshold_reached',
	'usage_threshold_reached',
	'low_remaining_days_for_commit_segment_reached',
	'low_remaining_commit_balance_reached',
	'low_remaining_commit_percentage_reached',
	'low_remaining_days_for_contract_credit_segment_reached',
	'low_remaining_contract_credit_balance_reached',
	'low_remaining_contract_credit_percentage_reached',
	'low_remaining_contract_credit_and_commit_balance_reached',
	'low_remaining_contract_credit_and_commit_percentage_reached',
	'invoice_total_reached',
	'low_remaining_seat_balance_reached',
]);
const inputEntity8 = z.literal([
	'Contract',
	'Commit',
	'ContractCredit',
	'ContractCreditOrCommit',
]);
const inputCustomFieldFiltersItem9 = z.strictObject({
	entity: inputEntity8,
	key: z.string(),
	value: z.string(),
});
const inputGroupValues10 = z.array(
	z.strictObject({ key: z.string(), value: z.string().optional() }),
);
const inputSeatFilter11 = z.strictObject({
	seat_group_key: z.string(),
	seat_group_value: z.string().optional(),
});
const inputCustomFieldFiltersItem12 = z.strictObject({
	entity: inputEntity8,
	key: z.string(),
	value: z.string().optional(),
});
const inputExcludeItem13 = z.strictObject({
	custom_field_filters: z.array(inputCustomFieldFiltersItem9).optional(),
});
const inputAlertSpecifiersItem14 = z.strictObject({
	custom_field_filters: z.array(inputCustomFieldFiltersItem12).optional(),
	exclude: z.array(inputExcludeItem13).optional(),
});
const inputCreateAlertV1Body15 = z.strictObject({
	alert_type: inputAlertType7,
	name: z.string(),
	uniqueness_key: z.string().min(1).max(128).optional(),
	threshold: z.number(),
	credit_type_id: z.uuid().optional(),
	customer_id: z.uuid().optional(),
	billable_metric_id: z.uuid().optional(),
	credit_grant_type_filters: z.array(z.string()).optional(),
	evaluate_on_create: z.boolean().optional(),
	custom_field_filters: z.array(inputCustomFieldFiltersItem9).optional(),
	invoice_types_filter: z.array(z.string()).optional(),
	group_values: inputGroupValues10.optional(),
	seat_filter: inputSeatFilter11.optional(),
	access_type: z.literal(['SPEND', 'spend', 'QUANTITY', 'quantity']).optional(),
	alert_specifiers: z.array(inputAlertSpecifiersItem14).optional(),
});
const args6 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateAlertV1Body15.optional(),
});
const inputEventTypeFilter16 = z.strictObject({
	in_values: z.array(z.string()).optional(),
	not_in_values: z.array(z.string()).optional(),
});
const inputPropertyFiltersItem17 = z.strictObject({
	name: z.string(),
	exists: z.boolean().optional(),
	in_values: z.array(z.string()).optional(),
	not_in_values: z.array(z.string()).optional(),
});
const inputAggregationType18 = z.literal([
	'count',
	'Count',
	'COUNT',
	'latest',
	'Latest',
	'LATEST',
	'max',
	'Max',
	'MAX',
	'sum',
	'Sum',
	'SUM',
	'unique',
	'Unique',
	'UNIQUE',
]);
const inputCreateBillableMetricV1V1Body19 = z.strictObject({
	name: z.string(),
	sql: z.string().optional(),
	event_type_filter: inputEventTypeFilter16.optional(),
	property_filters: z.array(inputPropertyFiltersItem17).optional(),
	aggregation_type: inputAggregationType18.optional(),
	aggregation_key: z.string().optional(),
	group_keys: z.array(z.array(z.string())).optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const args7 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateBillableMetricV1V1Body19.optional(),
});
const args8 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ id: z.uuid() }).optional(),
});
const inputSeatFilter20 = z.strictObject({
	seat_group_key: z.string(),
	seat_group_value: z.string(),
});
const inputAlertSpecifiersItem21 = z.strictObject({
	custom_field_filters: z.array(inputCustomFieldFiltersItem9),
	exclude: z.array(inputExcludeItem13).optional(),
});
const inputGetCustomerAlertV1Body22 = z.strictObject({
	customer_id: z.uuid(),
	alert_id: z.uuid(),
	plans_or_contracts: z.literal(['PLANS', 'CONTRACTS']).optional(),
	group_values: z
		.array(z.strictObject({ key: z.string(), value: z.string() }))
		.optional(),
	seat_filter: inputSeatFilter20.optional(),
	alert_specifiers: z.array(inputAlertSpecifiersItem21).optional(),
	custom_field_filters: z.array(inputCustomFieldFiltersItem9).optional(),
	webhook_notification_id: z.string().optional(),
});
const responseType23 = z.literal([
	'spend_threshold_reached',
	'monthly_invoice_total_spend_threshold_reached',
	'low_remaining_days_for_commit_segment_reached',
	'low_remaining_commit_balance_reached',
	'low_remaining_commit_percentage_reached',
	'low_remaining_days_for_contract_credit_segment_reached',
	'low_remaining_contract_credit_balance_reached',
	'low_remaining_contract_credit_percentage_reached',
	'low_remaining_contract_credit_and_commit_balance_reached',
	'low_remaining_contract_credit_and_commit_percentage_reached',
	'low_remaining_seat_balance_reached',
	'invoice_total_reached',
]);
const responseCustomFieldFiltersItem24 = responseObject({
	entity: inputEntity8,
	key: z.string(),
	value: z.string(),
});
const responseGroupValues25 = z.array(
	responseObject({ key: z.string(), value: z.string().nullish() }),
);
const responseSeatFilter26 = responseObject({
	seat_group_key: z.string(),
	seat_group_value: z.string().nullish(),
});
const responseCustomFieldFiltersItem27 = responseObject({
	entity: inputEntity8,
	key: z.string(),
	value: z.string().nullish(),
});
const responseExcludeItem28 = responseObject({
	custom_field_filters: z.array(responseCustomFieldFiltersItem24).nullish(),
});
const responseAlertSpecifiersItem29 = responseObject({
	custom_field_filters: z.array(responseCustomFieldFiltersItem27).nullish(),
	exclude: z.array(responseExcludeItem28).nullish(),
});
const responseAlert30 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	uniqueness_key: z.string().nullish(),
	type: z.string(),
	status: z.literal(['enabled', 'archived', 'disabled']),
	credit_type: responseObject({ name: z.string(), id: z.string().min(1) })
		.nullable()
		.nullish(),
	threshold: z.number(),
	updated_at: z.string(),
	credit_grant_type_filters: z.array(z.string()).nullish(),
	custom_field_filters: z.array(responseCustomFieldFiltersItem24).nullish(),
	group_key_filter: responseObject({
		key: z.string(),
		value: z.string(),
	}).nullish(),
	invoice_types_filter: z.array(z.string()).nullish(),
	group_values: responseGroupValues25.nullish(),
	seat_filter: responseSeatFilter26.nullish(),
	access_type: z.literal(['SPEND', 'QUANTITY']).nullish(),
	alert_specifiers: z.array(responseAlertSpecifiersItem29).nullish(),
});
const responseData31 = responseObject({
	customer_status: z.literal(['ok', 'in_alarm', 'evaluating']).nullable(),
	triggered_by: z.string().nullable().nullish(),
	alert: responseAlert30,
});
const args9 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetCustomerAlertV1Body22.optional(),
});
const result9 = responseObject({ data: responseData31 });
const inputAlertStatusesItem32 = z.literal([
	'enabled',
	'disabled',
	'archived',
	'ENABLED',
	'DISABLED',
	'ARCHIVED',
	'Enabled',
	'Disabled',
	'Archived',
]);
const inputListCustomerAlertsV1Body33 = z.strictObject({
	customer_id: z.uuid(),
	alert_statuses: z.array(inputAlertStatusesItem32).min(1).optional(),
});
const responseListCustomerAlertsV1Result34 = responseObject({
	data: z.array(responseData31),
	next_page: z.string().nullable(),
});
const args10 = z.strictObject({
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListCustomerAlertsV1Body33.optional(),
});
const args11 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z
		.strictObject({ customer_id: z.uuid(), alert_id: z.uuid() })
		.optional(),
});
const result11 = responseObject({ status: z.literal(200) });
const responseDataItem35 = responseObject({
	name: z.string().nullish(),
	id: z.string().min(1),
	is_currency: z.boolean().nullish(),
});
const responseListCreditTypesV1Result36 = responseObject({
	data: z.array(responseDataItem35),
	next_page: z.string().nullable(),
});
const args12 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
});
const args13 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ name: z.string() }).optional(),
});
const inputIngestV1BodyItem37 = z.strictObject({
	transaction_id: z.string().min(1).max(128),
	customer_id: z.string().min(1).max(1024),
	event_type: z.string().min(1).max(1024),
	timestamp: z.string(),
	properties: z.record(z.string(), z.json()).optional(),
});
const args15 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.array(inputIngestV1BodyItem37).min(1).max(100).optional(),
});
const inputWindowSize38 = z.literal([
	'hour',
	'day',
	'none',
	'HOUR',
	'DAY',
	'NONE',
	'Hour',
	'Day',
	'None',
]);
const inputGroupBy39 = z.strictObject({
	key: z.string(),
	values: z.array(z.string().min(1)).min(1).optional(),
});
const inputGetPagedUsageV1Body40 = z.strictObject({
	customer_id: z.uuid(),
	billable_metric_id: z.uuid(),
	window_size: inputWindowSize38,
	starting_on: z.iso.datetime({ offset: true }).optional(),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	group_by: inputGroupBy39.optional(),
	group_key: z.array(z.string().min(1)).min(1).optional(),
	group_filters: z.record(z.string(), z.array(z.string().min(1))).optional(),
});
const responseDataItem41 = responseObject({
	starting_on: z.string(),
	ending_before: z.string(),
	group_key: z.string().nullable(),
	group_value: z.string().nullable(),
	group: z.record(z.string(), z.string()).nullish(),
	value: z.number().nullable(),
});
const responseGetPagedUsageV1Result42 = responseObject({
	data: z.array(responseDataItem41),
	next_page: z.string().nullable(),
});
const args16 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetPagedUsageV1Body40.optional(),
});
const inputGroupBy43 = z.strictObject({
	key: z.string(),
	values: z.array(z.string().min(1)).min(1).max(200).optional(),
});
const inputBillableMetricsItem44 = z.strictObject({
	id: z.uuid(),
	group_by: inputGroupBy43.optional(),
});
const inputGetUsageBatchV1Body45 = z.strictObject({
	customer_ids: z.array(z.uuid()).optional(),
	billable_metrics: z.array(inputBillableMetricsItem44).optional(),
	window_size: inputWindowSize38,
	starting_on: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }),
});
const responseDataItem46 = responseObject({
	customer_id: z.string(),
	billable_metric_id: z.string(),
	billable_metric_name: z.string(),
	start_timestamp: z.string(),
	end_timestamp: z.string(),
	value: z.number().nullable(),
	groups: z.record(z.string(), z.number().nullable()).nullish(),
});
const responseGetUsageBatchV1Result47 = responseObject({
	data: z.array(responseDataItem46),
	next_page: z.string().nullable(),
});
const args17 = z.strictObject({
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetUsageBatchV1Body45.optional(),
});
const responseEventTypeFilter48 = responseObject({
	in_values: z.array(z.string()).nullish(),
	not_in_values: z.array(z.string()).nullish(),
});
const responsePropertyFiltersItem49 = responseObject({
	name: z.string(),
	exists: z.boolean().nullish(),
	in_values: z.array(z.string()).nullish(),
	not_in_values: z.array(z.string()).nullish(),
});
const responseAggregationType50 = z.literal([
	'count',
	'Count',
	'COUNT',
	'latest',
	'Latest',
	'LATEST',
	'max',
	'Max',
	'MAX',
	'sum',
	'Sum',
	'SUM',
	'unique',
	'Unique',
	'UNIQUE',
	'custom_sql',
]);
const responseMatchedBillableMetricsItem51 = responseObject({
	group_by: z.array(z.string()).nullish(),
	group_keys: z.array(z.array(z.string())).nullish(),
	name: z.string(),
	id: z.string().min(1),
	aggregate: z.string().nullish(),
	aggregate_keys: z.array(z.string()).nullish(),
	filter: z.record(z.string(), z.json()).nullish(),
	aggregation_key: z.string().nullish(),
	event_type_filter: responseEventTypeFilter48.nullish(),
	property_filters: z.array(responsePropertyFiltersItem49).nullish(),
	sql: z.string().nullish(),
	archived_at: z.string().nullish(),
	aggregation_type: responseAggregationType50.nullish(),
});
const responseSearchEventsV1ResultItem52 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	event_type: z.string(),
	properties: z.record(z.string(), z.json()).nullish(),
	timestamp: z.string(),
	transaction_id: z.string(),
	is_duplicate: z.boolean().nullish(),
	processed_at: z.string().nullish(),
	matched_customer: responseObject({
		id: z.string().min(1),
		name: z.string().nullish(),
	}).nullish(),
	matched_billable_metrics: z
		.array(responseMatchedBillableMetricsItem51)
		.nullish(),
});
const args18 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ transactionIds: z.array(z.string()) }).optional(),
});
const result18 = z.array(responseSearchEventsV1ResultItem52);
const responseData53 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	event_type_filter: responseEventTypeFilter48.nullish(),
	property_filters: z.array(responsePropertyFiltersItem49).nullish(),
	aggregation_type: inputAggregationType18.nullish(),
	aggregation_key: z.string().nullish(),
	group_keys: z.array(z.array(z.string())).nullish(),
	sql: z.string().nullish(),
	archived_at: z.string().nullish(),
});
const args19 = z.strictObject({
	billable_metric_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const result19 = responseObject({ data: responseData53 });
const args20 = z.strictObject({
	billable_metric_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ name: z.string() }).optional(),
});
const responseListAllBillableMetricsV1Result54 = responseObject({
	data: z.array(responseData53),
	next_page: z.string().nullable(),
});
const args21 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	include_archived: z.boolean().optional(),
});
const inputSetCustomerBillableStatusV1Body55 = z.strictObject({
	customer_id: z.uuid(),
	billable_status: z.literal(['billable', 'unbillable']),
	effective_at: z.iso.datetime({ offset: true }),
});
const responseData56 = responseObject({
	id: z.string().min(1),
	current_billable_status: z.literal(['billable', 'unbillable']),
});
const args22 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSetCustomerBillableStatusV1Body55.optional(),
});
const result22 = responseObject({ data: responseData56 });
const responseCurrentBillableStatus57 = responseObject({
	value: z.literal(['billable', 'unbillable']),
	effective_at: z.string().nullable().nullish(),
});
const responseData58 = responseObject({
	id: z.string().min(1),
	external_id: z.string(),
	ingest_aliases: z.array(z.string()),
	name: z.string(),
	customer_config: responseObject({
		salesforce_account_id: z.string().nullable(),
	}),
	created_at: z.string(),
	archived_at: z.string().nullable().nullish(),
	updated_at: z.string(),
	current_billable_status: responseCurrentBillableStatus57.nullish(),
});
const args24 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const result24 = responseObject({ data: responseData58 });
const responseDataItem59 = responseObject({
	group_by: z.array(z.string()).nullish(),
	group_keys: z.array(z.array(z.string())).nullish(),
	name: z.string(),
	id: z.string().min(1),
	aggregate: z.string().nullish(),
	aggregate_keys: z.array(z.string()).nullish(),
	filter: z.record(z.string(), z.json()).nullish(),
	aggregation_key: z.string().nullish(),
	event_type_filter: responseEventTypeFilter48.nullish(),
	property_filters: z.array(responsePropertyFiltersItem49).nullish(),
	sql: z.string().nullish(),
	archived_at: z.string().nullish(),
	aggregation_type: inputAggregationType18.nullish(),
});
const responseListBillableMetricsV1Result60 = responseObject({
	data: z.array(responseDataItem59),
	next_page: z.string().nullable(),
});
const args25 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	on_current_plan: z.boolean().optional(),
	include_archived: z.boolean().optional(),
});
const responseListCustomersV1Result61 = responseObject({
	data: z.array(responseData58),
	next_page: z.string().nullable(),
});
const args26 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	ingest_alias: z.string().optional(),
	customer_ids: z.array(z.string()).optional(),
	only_archived: z.boolean().optional(),
	salesforce_account_ids: z.array(z.string()).max(100).optional(),
	stripe_customer_id: z.string().optional(),
});
const inputBillingProvider62 = z.literal([
	'aws_marketplace',
	'azure_marketplace',
	'gcp_marketplace',
	'stripe',
	'netsuite',
]);
const inputUnbillableInvoicesConfigurationItem63 = z.strictObject({
	invoice_type: z.literal(['USAGE', 'SCHEDULED', 'usage', 'scheduled']),
	fiat_credit_type_id: z.uuid().optional(),
	max_amount: z.number().optional(),
});
const inputCustomerBillingProviderConfigurationsItem64 = z.strictObject({
	billing_provider: inputBillingProvider62,
	tax_provider: z.literal(['anrok', 'avalara', 'stripe']).optional(),
	configuration: z.record(z.string(), z.json()).optional(),
	delivery_method_id: z.uuid().optional(),
	delivery_method: z
		.literal(['direct_to_billing_provider', 'aws_sqs', 'aws_sns'])
		.optional(),
	unbillable_invoices_configuration: z
		.array(inputUnbillableInvoicesConfigurationItem63)
		.optional(),
});
const inputCustomerRevenueSystemConfigurationsItem65 = z.strictObject({
	provider: z.literal(['netsuite']),
	configuration: z.record(z.string(), z.json()).optional(),
	delivery_method_id: z.uuid().optional(),
	delivery_method: z.literal(['direct_to_billing_provider']).optional(),
});
const inputCreateCustomerV1Body66 = z.strictObject({
	ingest_aliases: z.array(z.string().min(1).max(128)).max(2000).optional(),
	external_id: z.string().min(1).max(128).optional(),
	name: z.string(),
	customer_billing_provider_configurations: z
		.array(inputCustomerBillingProviderConfigurationsItem64)
		.optional(),
	customer_revenue_system_configurations: z
		.array(inputCustomerRevenueSystemConfigurationsItem65)
		.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const responseData67 = responseObject({
	id: z.string().min(1),
	external_id: z.string(),
	ingest_aliases: z.array(z.string()),
	name: z.string(),
});
const args27 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCustomerV1Body66.optional(),
});
const result27 = responseObject({ data: responseData67 });
const inputSetIngestAliasesV1Body68 = z.strictObject({
	ingest_aliases: z.array(z.string().min(1).max(128)).max(2000),
});
const args28 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSetIngestAliasesV1Body68.optional(),
});
const args29 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ name: z.string() }).optional(),
});
const inputUpdateCustomerConfigV1Body69 = z.strictObject({
	salesforce_account_id: z.string().nullable().optional(),
});
const args30 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateCustomerConfigV1Body69.optional(),
});
const inputSeatChargesItem70 = z.strictObject({
	charge_id: z.uuid(),
	seat_count: z.int().min(1),
	current_seat_count: z.int().optional(),
});
const responseRateType71 = z.literal([
	'FLAT',
	'flat',
	'PERCENTAGE',
	'percentage',
	'SUBSCRIPTION',
	'subscription',
	'CUSTOM',
	'custom',
	'TIERED',
	'tiered',
	'TIERED_PERCENTAGE',
	'tiered_percentage',
]);
const responseTiers72 = z.array(
	responseObject({ size: z.number().nullish(), price: z.number() }),
);
const responseListPrice73 = responseObject({
	rate_type: responseRateType71,
	price: z.number().nullish(),
	custom_rate: z.record(z.string(), z.json()).nullish(),
	quantity: z.number().nullish(),
	is_prorated: z.boolean().nullish(),
	tiers: responseTiers72.nullish(),
	minimum_config: responseObject({ minimum: z.number() }).nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}).nullish(),
});
const responseAppliedCommitOrCredit74 = responseObject({
	access_type: z.literal(['SPEND', 'QUANTITY']).nullish(),
	id: z.string().min(1),
	type: z.literal(['PREPAID', 'POSTPAID', 'CREDIT']),
});
const responseTier75 = responseObject({
	size: z.string().nullable().nullish(),
	level: z.number(),
	starting_at: z.string(),
});
const responseOrigin76 = responseObject({
	line_item_id: z.string(),
	invoice_id: z.string(),
	customer_id: z.string(),
	contract_id: z.string(),
});
const responseLineItemsItem77 = responseObject({
	name: z.string(),
	quantity: z.number().nullish(),
	total: z.number(),
	unit_price: z.number().nullish(),
	list_price: responseListPrice73.nullish(),
	product_id: z.string().nullish(),
	product_custom_fields: z.record(z.string(), z.string()).nullish(),
	product_tags: z.array(z.string()).nullish(),
	product_type: z.string().nullish(),
	type: z.string(),
	netsuite_item_id: z.string().nullish(),
	is_prorated: z.boolean().nullish(),
	credit_type: responseObject({ name: z.string(), id: z.string().min(1) }),
	starting_at: z.string().nullish(),
	ending_before: z.string().nullish(),
	commit_id: z.string().nullish(),
	applied_commit_or_credit: responseAppliedCommitOrCredit74.nullish(),
	commit_custom_fields: z.record(z.string(), z.string()).nullish(),
	commit_segment_id: z.string().nullish(),
	commit_type: z.string().nullish(),
	commit_netsuite_sales_order_id: z.string().nullish(),
	commit_netsuite_item_id: z.string().nullish(),
	postpaid_commit: responseObject({ id: z.string().min(1) }).nullish(),
	reseller_type: z
		.literal(['AWS', 'AWS_PRO_SERVICE', 'GCP', 'GCP_PRO_SERVICE'])
		.nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	presentation_group_values: z
		.record(z.string(), z.string().nullable())
		.nullish(),
	metadata: z.string().nullish(),
	netsuite_invoice_billing_start: z.string().nullish(),
	netsuite_invoice_billing_end: z.string().nullish(),
	professional_service_id: z.string().nullish(),
	professional_service_custom_fields: z
		.record(z.string(), z.string())
		.nullish(),
	scheduled_charge_id: z.string().nullish(),
	scheduled_charge_custom_fields: z.record(z.string(), z.string()).nullish(),
	subscription_custom_fields: z.record(z.string(), z.string()).nullish(),
	subscription_id: z.string().nullish(),
	tier: responseTier75.nullish(),
	discount_id: z.string().nullish(),
	discount_custom_fields: z.record(z.string(), z.string()).nullish(),
	origin: responseOrigin76.nullish(),
	quantity_consumed: z.number().nullish(),
});
const responseBillingProviderType78 = z.literal([
	'aws_marketplace',
	'stripe',
	'netsuite',
	'custom',
	'azure_marketplace',
	'quickbooks_online',
	'workday',
	'gcp_marketplace',
	'metronome',
]);
const responseExternalStatus79 = z.literal([
	'DRAFT',
	'FINALIZED',
	'PAID',
	'PARTIALLY_PAID',
	'UNCOLLECTIBLE',
	'VOID',
	'DELETED',
	'PAYMENT_FAILED',
	'INVALID_REQUEST_ERROR',
	'SKIPPED',
	'SENT',
	'QUEUED',
]);
const responseTax80 = responseObject({
	total_tax_amount: z.number().nullish(),
	total_taxable_amount: z.number().nullish(),
	transaction_id: z.string().nullish(),
});
const responseExternalInvoice81 = responseObject({
	billing_provider_type: responseBillingProviderType78,
	invoice_id: z.string().nullish(),
	issued_at_timestamp: z.string().nullish(),
	external_status: responseExternalStatus79.nullish(),
	pdf_url: z.string().nullish(),
	tax: responseTax80.nullish(),
	invoiced_total: z.number().nullish(),
	invoiced_sub_total: z.number().nullish(),
	billing_provider_error: z.string().nullish(),
	external_payment_id: z.string().nullish(),
}).nullable();
const responseRevenueSystemInvoicesItem82 = responseObject({
	revenue_system_provider: z.string(),
	revenue_system_external_entity_id: z.string().nullish(),
	sync_status: z.string(),
	revenue_system_external_entity_type: z.string(),
	error_message: z.string().nullish(),
});
const responseCorrectedExternalInvoice83 = responseObject({
	billing_provider_type: responseBillingProviderType78,
	invoice_id: z.string().nullish(),
	issued_at_timestamp: z.string().nullish(),
	external_status: responseExternalStatus79.nullish(),
	pdf_url: z.string().nullish(),
	tax: responseTax80.nullish(),
	invoiced_total: z.number().nullish(),
	invoiced_sub_total: z.number().nullish(),
	billing_provider_error: z.string().nullish(),
	external_payment_id: z.string().nullish(),
});
const responseCorrectionRecord84 = responseObject({
	reason: z.string(),
	memo: z.string(),
	corrected_invoice_id: z.string(),
	corrected_external_invoice: responseCorrectedExternalInvoice83.nullish(),
});
const responseAwsOptions85 = responseObject({
	aws_account_number: z.string().nullish(),
	aws_payer_reference_id: z.string().nullish(),
	aws_offer_id: z.string().nullish(),
});
const responseGcpOptions86 = responseObject({
	gcp_account_id: z.string().nullish(),
	gcp_offer_id: z.string().nullish(),
});
const responseResellerRoyalty87 = responseObject({
	reseller_type: z.literal([
		'AWS',
		'AWS_PRO_SERVICE',
		'GCP',
		'GCP_PRO_SERVICE',
	]),
	netsuite_reseller_id: z.string(),
	fraction: z.string(),
	aws_options: responseAwsOptions85.nullish(),
	gcp_options: responseGcpOptions86.nullish(),
});
const responseConstituentInvoicesItem88 = responseObject({
	contract_id: z.string(),
	invoice_id: z.string(),
	customer_id: z.string(),
});
const responseChargeSeatsV1Result89 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	customer_custom_fields: z.record(z.string(), z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	net_payment_terms_days: z.number().nullish(),
	credit_type: responseObject({ name: z.string(), id: z.string().min(1) }),
	line_items: z.array(responseLineItemsItem77),
	start_timestamp: z.string().nullish(),
	end_timestamp: z.string().nullish(),
	issued_at: z.string().nullish(),
	created_at: z.string().nullish(),
	status: z.string(),
	total: z.number(),
	type: z.string(),
	external_invoice: responseExternalInvoice81.nullish(),
	revenue_system_invoices: z
		.array(responseRevenueSystemInvoicesItem82)
		.nullable()
		.nullish(),
	contract_id: z.string().nullish(),
	contract_custom_fields: z.record(z.string(), z.string()).nullish(),
	amendment_id: z.string().nullish(),
	correction_record: responseCorrectionRecord84.nullish(),
	reseller_royalty: responseResellerRoyalty87.nullish(),
	billable_status: z.literal(['billable', 'unbillable']).nullish(),
	constituent_invoices: z.array(responseConstituentInvoicesItem88).nullish(),
	payer: responseObject({
		contract_id: z.string(),
		customer_id: z.string(),
	}).nullish(),
	regenerated_from_invoice_id: z.string().nullish(),
});
const args31 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z
		.strictObject({ seat_charges: z.array(inputSeatChargesItem70) })
		.optional(),
});
const responseListInvoicesV1Result90 = responseObject({
	data: z.array(responseChargeSeatsV1Result89),
	next_page: z.string().nullable(),
});
const args32 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	status: z.string().optional(),
	type: z.literal(['USAGE', 'USAGE_CONSOLIDATED', 'SCHEDULED']).optional(),
	skip_zero_qty_line_items: z.boolean().optional(),
	sort: z.literal(['date_asc', 'date_desc']).optional(),
	credit_type_id: z.string().optional(),
	contract_id: z.uuid().optional(),
	starting_on: z.iso.datetime({ offset: true }).optional(),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	webhook_notification_id: z.string().optional(),
	include_historical_commit_invoices: z.boolean().optional(),
});
const responseDataItem91 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	customer_custom_fields: z.record(z.string(), z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	net_payment_terms_days: z.number().nullish(),
	credit_type: responseObject({ name: z.string(), id: z.string().min(1) }),
	line_items: z.array(responseLineItemsItem77),
	start_timestamp: z.string().nullish(),
	end_timestamp: z.string().nullish(),
	issued_at: z.string().nullish(),
	created_at: z.string().nullish(),
	status: z.string(),
	total: z.number(),
	type: z.string(),
	external_invoice: responseExternalInvoice81.nullish(),
	revenue_system_invoices: z
		.array(responseRevenueSystemInvoicesItem82)
		.nullable()
		.nullish(),
	contract_id: z.string().nullish(),
	contract_custom_fields: z.record(z.string(), z.string()).nullish(),
	amendment_id: z.string().nullish(),
	correction_record: responseCorrectionRecord84.nullish(),
	reseller_royalty: responseResellerRoyalty87.nullish(),
	billable_status: z.literal(['billable', 'unbillable']).nullish(),
	constituent_invoices: z.array(responseConstituentInvoicesItem88).nullish(),
	payer: responseObject({
		contract_id: z.string(),
		customer_id: z.string(),
	}).nullish(),
	regenerated_from_invoice_id: z.string().nullish(),
	breakdown_start_timestamp: z.string(),
	breakdown_end_timestamp: z.string(),
});
const responseListBreakdownInvoicesV1Result92 = responseObject({
	data: z.array(responseDataItem91),
	next_page: z.string().nullable(),
});
const args33 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	next_page: z.string().optional(),
	status: z.string().optional(),
	skip_zero_qty_line_items: z.boolean().optional(),
	limit: z.int().min(1).max(100).optional(),
	window_size: z
		.literal(['hour', 'day', 'HOUR', 'DAY', 'Hour', 'Day'])
		.optional(),
	sort: z.literal(['date_asc', 'date_desc']).optional(),
	credit_type_id: z.string().optional(),
	starting_on: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }),
});
const args34 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	invoice_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	skip_zero_qty_line_items: z.boolean().optional(),
});
const result34 = responseObject({ data: responseChargeSeatsV1Result89 });
const inputListSpendBreakdownInvoicesV1Body93 = z.strictObject({
	starting_on: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }),
	skip_zero_qty_line_items: z.boolean().optional(),
	credit_type_id: z.uuid().optional(),
	sort: z.literal(['date_asc', 'date_desc']).optional(),
	window_size: z
		.literal(['day', 'none', 'DAY', 'NONE', 'Day', 'None'])
		.optional(),
	group_keys: z.array(z.string()).optional(),
	group_filters: z.record(z.string(), z.array(z.string())).optional(),
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
});
const responseLineItemsItem94 = responseObject({
	name: z.string(),
	quantity: z.number().nullish(),
	total: z.number(),
	unit_price: z.number().nullish(),
	list_price: responseListPrice73.nullish(),
	product_id: z.string().nullish(),
	product_custom_fields: z.record(z.string(), z.string()).nullish(),
	product_tags: z.array(z.string()).nullish(),
	product_type: z.string().nullish(),
	type: z.string(),
	netsuite_item_id: z.string().nullish(),
	is_prorated: z.boolean().nullish(),
	credit_type: responseObject({ name: z.string(), id: z.string().min(1) }),
	starting_at: z.string().nullish(),
	ending_before: z.string().nullish(),
	commit_id: z.string().nullish(),
	applied_commit_or_credit: responseAppliedCommitOrCredit74.nullish(),
	commit_custom_fields: z.record(z.string(), z.string()).nullish(),
	commit_segment_id: z.string().nullish(),
	commit_type: z.string().nullish(),
	commit_netsuite_sales_order_id: z.string().nullish(),
	commit_netsuite_item_id: z.string().nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	presentation_group_values: z
		.record(z.string(), z.string().nullable())
		.nullish(),
	subscription_custom_fields: z.record(z.string(), z.string()).nullish(),
	subscription_id: z.string().nullish(),
	tier: responseTier75.nullish(),
	origin: responseOrigin76.nullish(),
});
const responseDataItem95 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	credit_type: responseObject({ name: z.string(), id: z.string().min(1) }),
	line_items: z.array(responseLineItemsItem94),
	start_timestamp: z.string().nullish(),
	end_timestamp: z.string().nullish(),
	issued_at: z.string().nullish(),
	status: z.string(),
	type: z.string(),
	contract_id: z.string().nullish(),
	breakdown_start_timestamp: z.string(),
	breakdown_end_timestamp: z.string(),
});
const responseListSpendBreakdownInvoicesV1Result96 = responseObject({
	data: z.array(responseDataItem95),
	next_page: z.string().nullable(),
});
const args35 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	include_list_prices: z.boolean().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListSpendBreakdownInvoicesV1Body93.optional(),
});
const responseVoidInvoiceV1Result97 = responseObject({
	data: responseObject({ id: z.string().min(1) }).nullish(),
});
const inputEventsItem98 = z.strictObject({
	event_type: z.string().min(1),
	timestamp: z.string().optional(),
	properties: z.record(z.string(), z.json()).optional(),
	transaction_id: z.string().min(1).max(128).optional(),
});
const inputPreviewCustomerEventsV1Body99 = z.strictObject({
	events: z.array(inputEventsItem98).min(1).max(500),
	mode: z.literal(['replace', 'merge']).optional(),
	skip_zero_qty_line_items: z.boolean().optional(),
});
const args38 = z.strictObject({
	customer_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPreviewCustomerEventsV1Body99.optional(),
});
const result38 = responseObject({
	data: z.array(responseChargeSeatsV1Result89),
});
const responseDataItem100 = responseObject({
	billing_provider: responseBillingProviderType78,
	delivery_method_id: z.string(),
	delivery_method: z.literal([
		'direct_to_billing_provider',
		'aws_sqs',
		'aws_sns',
	]),
	delivery_method_configuration: z.record(z.string(), z.json()),
});
const responseListConfiguredBillingProvidersV1Result101 = responseObject({
	data: z.array(responseDataItem100),
	next_page: z.string().nullable().nullish(),
});
const args39 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z
		.strictObject({ next_page: z.uuid().nullable().optional() })
		.optional(),
});
const inputGetCustomerBillingProviderConfigurationsV1Body102 = z.strictObject({
	customer_id: z.uuid(),
	include_archived: z.boolean().optional(),
});
const responseUnbillableInvoicesConfigurationItem103 = responseObject({
	invoice_type: z.literal(['USAGE', 'SCHEDULED', 'usage', 'scheduled']),
	fiat_credit_type_id: z.string().nullish(),
	max_amount: z.number().nullish(),
});
const responseDataItem104 = responseObject({
	id: z.string().min(1),
	billing_provider: responseBillingProviderType78,
	customer_id: z.string(),
	configuration: z.record(z.string(), z.json()),
	delivery_method_id: z.string(),
	delivery_method: z.literal([
		'direct_to_billing_provider',
		'aws_sqs',
		'aws_sns',
	]),
	delivery_method_configuration: z.record(z.string(), z.json()),
	archived_at: z.string().nullable(),
	unbillable_invoices_configuration: z
		.array(responseUnbillableInvoicesConfigurationItem103)
		.nullish(),
});
const args40 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetCustomerBillingProviderConfigurationsV1Body102.optional(),
});
const result40 = responseObject({ data: z.array(responseDataItem104) });
const inputGetCustomerRevenueSystemConfigurationsV1Body105 = z.strictObject({
	customer_id: z.uuid(),
	provider: z.literal(['netsuite']).optional(),
	include_archived: z.boolean().optional(),
});
const responseDataItem106 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	delivery_method_id: z.string(),
	provider: z.literal(['netsuite']),
	configuration: z.record(z.string(), z.json()),
	delivery_method: z
		.literal(['direct_to_billing_provider', 'aws_sqs', 'aws_sns'])
		.nullish(),
	delivery_method_configuration: z.record(z.string(), z.json()).nullish(),
	archived_at: z.string().nullable().nullish(),
});
const args41 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetCustomerRevenueSystemConfigurationsV1Body105.optional(),
});
const result41 = responseObject({ data: z.array(responseDataItem106) });
const inputDataItem107 = z.strictObject({
	billing_provider: responseBillingProviderType78,
	customer_id: z.uuid(),
	tax_provider: z.literal(['anrok', 'avalara', 'stripe']).optional(),
	configuration: z.record(z.string(), z.json()).optional(),
	delivery_method_id: z.uuid().optional(),
	delivery_method: z
		.literal(['direct_to_billing_provider', 'aws_sqs', 'aws_sns'])
		.optional(),
	unbillable_invoices_configuration: z
		.array(inputUnbillableInvoicesConfigurationItem63)
		.optional(),
});
const responseDataItem108 = responseObject({
	id: z.string().min(1),
	billing_provider: responseBillingProviderType78.nullish(),
	customer_id: z.string().nullish(),
	configuration: z.record(z.string(), z.json()).nullish(),
	delivery_method_id: z.string().nullish(),
	tax_provider: z.literal(['anrok', 'avalara', 'stripe']).nullish(),
});
const args42 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ data: z.array(inputDataItem107) }).optional(),
});
const result42 = responseObject({ data: z.array(responseDataItem108) });
const inputArchiveCustomerBillingProviderConfigurationsV1Body109 =
	z.strictObject({
		customer_billing_provider_configuration_ids: z.array(z.uuid()),
		customer_id: z.uuid(),
	});
const responseData110 = responseObject({
	customer_billing_provider_configuration_ids: z.array(z.string()),
	customer_id: z.string(),
});
const args43 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputArchiveCustomerBillingProviderConfigurationsV1Body109.optional(),
});
const result43 = responseObject({ data: responseData110 });
const inputDataItem111 = z.strictObject({
	provider: z.literal(['netsuite']),
	customer_id: z.uuid(),
	configuration: z.record(z.string(), z.json()),
	delivery_method_id: z.uuid().optional(),
});
const args44 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ data: z.array(inputDataItem111) }).optional(),
});
const inputArchiveCustomerRevenueSystemConfigurationsV1Body112 = z.strictObject(
	{
		customer_revenue_system_configuration_ids: z.array(z.uuid()),
		customer_id: z.uuid(),
	},
);
const responseData113 = responseObject({
	customer_revenue_system_configuration_ids: z.array(z.string()),
	customer_id: z.string(),
});
const args45 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputArchiveCustomerRevenueSystemConfigurationsV1Body112.optional(),
});
const result45 = responseObject({ data: responseData113 });
const responseRequest114 = responseObject({
	id: z.string().min(1),
	ip: z.string().nullish(),
	user_agent: z.string().nullish(),
});
const responseDataItem115 = responseObject({
	id: z.string().min(1),
	timestamp: z.string(),
	actor: responseObject({ id: z.string().min(1), name: z.string() }).nullish(),
	request: responseRequest114,
	resource_type: z.string().nullish(),
	resource_id: z.string().nullish(),
	action: z.string().nullish(),
	status: z.literal(['success', 'failure', 'pending']).nullish(),
	description: z.string().nullish(),
});
const responseGetAuditLogsV1Result116 = responseObject({
	data: z.array(responseDataItem115),
	next_page: z.string().nullable(),
});
const args46 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	starting_on: z.iso.datetime({ offset: true }).optional(),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	sort: z.literal(['date_asc', 'date_desc']).optional(),
	resource_id: z.string().optional(),
	resource_type: z.string().optional(),
});
const responseServicesItem117 = responseObject({
	name: z.string(),
	usage: z.literal(['makes_connections_from', 'accepts_connections_at']),
	ips: z.array(z.string()),
});
const args47 = z.strictObject({});
const result47 = responseObject({ services: z.array(responseServicesItem117) });
const inputEntity118 = z.literal([
	'alert',
	'billable_metric',
	'charge',
	'commit',
	'contract_credit',
	'contract_product',
	'contract',
	'customer',
	'discount',
	'invoice',
	'professional_service',
	'product',
	'rate_card',
	'scheduled_charge',
	'subscription',
	'package_commit',
	'package_credit',
	'package_subscription',
	'package_scheduled_charge',
	'recurring_commit',
	'recurring_credit',
	'package_recurring_commit',
	'package_recurring_credit',
]);
const inputAddCustomFieldKeyV1Body119 = z.strictObject({
	entity: inputEntity118,
	key: z.string(),
	enforce_uniqueness: z.boolean(),
});
const args48 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputAddCustomFieldKeyV1Body119.optional(),
});
const args49 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ entity: inputEntity118, key: z.string() }).optional(),
});
const inputSetCustomFieldsV1Body120 = z.strictObject({
	entity: inputEntity118,
	entity_id: z.uuid(),
	custom_fields: z.record(z.string(), z.string()),
});
const args50 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSetCustomFieldsV1Body120.optional(),
});
const inputDeleteCustomFieldsV1Body121 = z.strictObject({
	entity: inputEntity118,
	entity_id: z.uuid(),
	keys: z.array(z.string()),
});
const args51 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputDeleteCustomFieldsV1Body121.optional(),
});
const responseDataItem122 = responseObject({
	entity: inputEntity118,
	key: z.string(),
	enforce_uniqueness: z.boolean(),
});
const responseListCustomFieldKeysV1Result123 = responseObject({
	data: z.array(responseDataItem122),
	next_page: z.string().nullable(),
});
const args52 = z.strictObject({
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z
		.strictObject({ entities: z.array(inputEntity118).optional() })
		.optional(),
});
const responseType124 = z.literal([
	'USAGE',
	'SUBSCRIPTION',
	'COMPOSITE',
	'FIXED',
	'PRO_SERVICE',
]);
const responseQuantityConversion125 = responseObject({
	name: z.string().nullish(),
	conversion_factor: z.number(),
	operation: z.literal(['multiply', 'divide', 'MULTIPLY', 'DIVIDE']),
}).nullable();
const responseRoundingMethod126 = z.literal([
	'round_up',
	'round_down',
	'round_half_up',
	'ROUND_UP',
	'ROUND_DOWN',
	'ROUND_HALF_UP',
]);
const responseQuantityRounding127 = responseObject({
	rounding_method: responseRoundingMethod126,
	decimal_places: z.number(),
}).nullable();
const responseInitial128 = responseObject({
	name: z.string(),
	starting_at: z.string().nullish(),
	netsuite_internal_item_id: z.string().nullish(),
	created_at: z.string(),
	created_by: z.string(),
	netsuite_overage_item_id: z.string().nullish(),
	billable_metric_id: z.string().nullish(),
	composite_product_ids: z.array(z.string()).nullish(),
	quantity_conversion: responseQuantityConversion125.nullish(),
	quantity_rounding: responseQuantityRounding127.nullish(),
	composite_tags: z.array(z.string()).nullish(),
	is_refundable: z.boolean().nullish(),
	tags: z.array(z.string()).nullish(),
	composite_scope: z.literal(['CUSTOMER', 'CONTRACT']).nullish(),
	exclude_free_usage: z.boolean().nullish(),
	include_composite_spend: z.boolean().nullish(),
	pricing_group_key: z.array(z.string()).nullish(),
	presentation_group_key: z.array(z.string()).nullish(),
});
const responseUpdatesItem129 = responseObject({
	name: z.string().nullish(),
	starting_at: z.string().nullish(),
	is_refundable: z.boolean().nullish(),
	created_at: z.string(),
	created_by: z.string(),
	billable_metric_id: z.string().nullish(),
	quantity_conversion: responseQuantityConversion125.nullish(),
	quantity_rounding: responseQuantityRounding127.nullish(),
	netsuite_internal_item_id: z.string().nullish(),
	netsuite_overage_item_id: z.string().nullish(),
	composite_product_ids: z.array(z.string()).nullish(),
	composite_tags: z.array(z.string()).nullish(),
	tags: z.array(z.string()).nullish(),
	exclude_free_usage: z.boolean().nullish(),
	include_composite_spend: z.boolean().nullish(),
	pricing_group_key: z.array(z.string()).nullish(),
	presentation_group_key: z.array(z.string()).nullish(),
});
const responseData130 = responseObject({
	id: z.string().min(1),
	type: responseType124,
	archived_at: z.string().nullable().nullish(),
	initial: responseInitial128,
	current: responseInitial128,
	updates: z.array(responseUpdatesItem129),
});
const result53 = responseObject({ data: responseData130 });
const inputListProductsV1Body131 = z.strictObject({
	archive_filter: z.literal(['ARCHIVED', 'NOT_ARCHIVED', 'ALL']).optional(),
});
const responseListProductsV1Result132 = responseObject({
	data: z.array(responseData130),
	next_page: z.string().nullable(),
});
const args54 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListProductsV1Body131.optional(),
});
const inputType133 = z.literal([
	'FIXED',
	'fixed',
	'USAGE',
	'usage',
	'COMPOSITE',
	'composite',
	'SUBSCRIPTION',
	'subscription',
	'PROFESSIONAL_SERVICE',
	'professional_service',
	'PRO_SERVICE',
	'pro_service',
]);
const inputQuantityConversion134 = z
	.strictObject({
		name: z.string().optional(),
		conversion_factor: z.number(),
		operation: z.literal(['multiply', 'divide', 'MULTIPLY', 'DIVIDE']),
	})
	.nullable();
const inputQuantityRounding135 = z
	.strictObject({
		rounding_method: responseRoundingMethod126,
		decimal_places: z.number().min(0),
	})
	.nullable();
const inputCreateProductV1Body136 = z.strictObject({
	name: z.string(),
	type: inputType133,
	netsuite_internal_item_id: z.string().optional(),
	netsuite_overage_item_id: z.string().optional(),
	billable_metric_id: z.uuid().optional(),
	sql_breakdown_granularity: z
		.literal(['HOUR', 'hour', 'SERVICE_PERIOD', 'service_period'])
		.optional(),
	composite_product_ids: z.array(z.uuid()).optional(),
	composite_tags: z.array(z.string()).optional(),
	is_refundable: z.boolean().optional(),
	composite_scope: z
		.literal(['customer', 'CUSTOMER', 'contract', 'CONTRACT'])
		.optional(),
	exclude_free_usage: z.boolean().optional(),
	include_composite_spend: z.boolean().optional(),
	tags: z.array(z.string()).optional(),
	pricing_group_key: z.array(z.string()).optional(),
	presentation_group_key: z.array(z.string()).optional(),
	quantity_conversion: inputQuantityConversion134.optional(),
	quantity_rounding: inputQuantityRounding135.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const args55 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateProductV1Body136.optional(),
});
const inputUpdateProductV1Body137 = z.strictObject({
	product_id: z.uuid(),
	name: z.string().optional(),
	starting_at: z.iso.datetime({ offset: true }),
	is_refundable: z.boolean().optional(),
	exclude_free_usage: z.boolean().optional(),
	include_composite_spend: z.boolean().optional(),
	billable_metric_id: z.uuid().optional(),
	sql_breakdown_granularity: z
		.literal(['HOUR', 'hour', 'SERVICE_PERIOD', 'service_period'])
		.optional(),
	netsuite_internal_item_id: z.string().optional(),
	netsuite_overage_item_id: z.string().optional(),
	composite_product_ids: z.array(z.uuid()).optional(),
	quantity_conversion: inputQuantityConversion134.optional(),
	quantity_rounding: inputQuantityRounding135.optional(),
	tags: z.array(z.string()).optional(),
	composite_tags: z.array(z.string()).optional(),
	pricing_group_key: z.array(z.string()).optional(),
	presentation_group_key: z.array(z.string()).optional(),
});
const args56 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateProductV1Body137.optional(),
});
const args57 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ product_id: z.uuid() }).optional(),
});
const inputBillingFrequency138 = z.literal([
	'MONTHLY',
	'Monthly',
	'monthly',
	'QUARTERLY',
	'Quarterly',
	'quarterly',
	'SEMI_ANNUAL',
	'semi_annual',
	'ANNUAL',
	'Annual',
	'annual',
	'WEEKLY',
	'Weekly',
	'weekly',
]);
const inputSelectorsItem139 = z.strictObject({
	billing_frequency: inputBillingFrequency138.optional(),
	product_id: z.uuid().optional(),
	pricing_group_values: z.record(z.string(), z.string()).optional(),
	partial_pricing_group_values: z.record(z.string(), z.string()).optional(),
});
const inputGetRateScheduleV1Body140 = z.strictObject({
	rate_card_id: z.uuid(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	selectors: z.array(inputSelectorsItem139).optional(),
});
const responseRateType141 = z.literal([
	'FLAT',
	'flat',
	'PERCENTAGE',
	'percentage',
	'SUBSCRIPTION',
	'subscription',
	'TIERED',
	'tiered',
	'TIERED_PERCENTAGE',
	'tiered_percentage',
	'CUSTOM',
	'custom',
]);
const responseCommitRate142 = responseObject({
	rate_type: responseRateType141,
	price: z.number().nullish(),
	tiers: responseTiers72.nullish(),
	minimum_config: responseObject({ minimum: z.number() }).nullish(),
});
const responseBillingFrequency143 = z.literal([
	'MONTHLY',
	'QUARTERLY',
	'SEMI_ANNUAL',
	'ANNUAL',
	'WEEKLY',
]);
const responseDataItem144 = responseObject({
	product_id: z.string(),
	product_name: z.string(),
	product_tags: z.array(z.string()),
	product_custom_fields: z.record(z.string(), z.string()),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	entitled: z.boolean(),
	rate: responseListPrice73,
	commit_rate: responseCommitRate142.nullish(),
	billing_frequency: responseBillingFrequency143.nullish(),
});
const responseGetRateScheduleV1Result145 = responseObject({
	next_page: z.string().nullable().nullish(),
	data: z.array(responseDataItem144),
});
const args58 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetRateScheduleV1Body140.optional(),
});
const inputSelectorsItem146 = z.strictObject({
	billing_frequency: inputBillingFrequency138.optional(),
	product_id: z.uuid().optional(),
	product_tags: z.array(z.string()).optional(),
	pricing_group_values: z.record(z.string(), z.string()).optional(),
	partial_pricing_group_values: z.record(z.string(), z.string()).optional(),
});
const inputGetRatesV1Body147 = z.strictObject({
	rate_card_id: z.uuid(),
	at: z.iso.datetime({ offset: true }),
	selectors: z.array(inputSelectorsItem146).optional(),
});
const args59 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetRatesV1Body147.optional(),
});
const responseCreditTypeConversionsItem148 = responseObject({
	fiat_per_custom_credit: z.string(),
	custom_credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}),
});
const responseAliasesItem149 = responseObject({
	name: z.string(),
	starting_at: z.string().nullish(),
	ending_before: z.string().nullish(),
});
const responseData150 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	created_at: z.string(),
	created_by: z.string(),
	description: z.string().nullish(),
	fiat_credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}).nullish(),
	credit_type_conversions: z
		.array(responseCreditTypeConversionsItem148)
		.nullish(),
	aliases: z.array(responseAliasesItem149).nullish(),
});
const result60 = responseObject({ data: responseData150 });
const responseListRateCardsV1Result151 = responseObject({
	data: z.array(responseData150),
	next_page: z.string().nullable(),
});
const args61 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.record(z.string(), z.json()).optional(),
});
const inputCreditTypeConversionsItem152 = z.strictObject({
	custom_credit_type_id: z.uuid(),
	fiat_per_custom_credit: z.number(),
});
const inputAliasesItem153 = z.strictObject({
	name: z.string(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	ending_before: z.iso.datetime({ offset: true }).optional(),
});
const inputCreateRateCardV1Body154 = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	fiat_credit_type_id: z.uuid().optional(),
	credit_type_conversions: z
		.array(inputCreditTypeConversionsItem152)
		.optional(),
	aliases: z.array(inputAliasesItem153).optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const args62 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateRateCardV1Body154.optional(),
});
const inputUpdateRateCardV1Body155 = z.strictObject({
	rate_card_id: z.uuid(),
	name: z.string().optional(),
	description: z.string().optional(),
	aliases: z.array(inputAliasesItem153).optional(),
	add_credit_type_conversions: z
		.array(inputCreditTypeConversionsItem152)
		.optional(),
});
const args63 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateRateCardV1Body155.optional(),
});
const inputBillingFrequency156 = z.literal([
	'MONTHLY',
	'QUARTERLY',
	'SEMI_ANNUAL',
	'ANNUAL',
	'WEEKLY',
	'monthly',
	'quarterly',
	'semi_annual',
	'annual',
	'weekly',
]);
const inputTiersItem157 = z.strictObject({
	size: z.number().optional(),
	price: z.number(),
});
const inputCommitRate158 = z.strictObject({
	rate_type: responseRateType141,
	price: z.number().optional(),
	tiers: z.array(inputTiersItem157).optional(),
	minimum_config: z.strictObject({ minimum: z.number() }).optional(),
});
const inputAddRateV1Body159 = z.strictObject({
	rate_card_id: z.uuid(),
	product_id: z.uuid(),
	pricing_group_values: z.record(z.string(), z.string()).optional(),
	billing_frequency: inputBillingFrequency156.optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	entitled: z.boolean(),
	rate_type: responseRateType141,
	price: z.number().optional(),
	credit_type_id: z.uuid().optional(),
	quantity: z.number().optional(),
	is_prorated: z.boolean().optional(),
	tiers: z.array(inputTiersItem157).optional(),
	minimum_config: z.strictObject({ minimum: z.number() }).optional(),
	custom_rate: z.record(z.string(), z.json()).optional(),
	commit_rate: inputCommitRate158.optional(),
});
const responseData160 = responseObject({
	rate_type: responseRateType71,
	price: z.number().nullish(),
	custom_rate: z.record(z.string(), z.json()).nullish(),
	quantity: z.number().nullish(),
	is_prorated: z.boolean().nullish(),
	tiers: responseTiers72.nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}).nullish(),
	commit_rate: responseCommitRate142.nullish(),
});
const args65 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputAddRateV1Body159.optional(),
});
const result65 = responseObject({ data: responseData160 });
const inputRatesItem161 = z.strictObject({
	product_id: z.uuid(),
	pricing_group_values: z.record(z.string(), z.string()).optional(),
	billing_frequency: inputBillingFrequency156.optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	entitled: z.boolean(),
	rate_type: responseRateType141,
	price: z.number().optional(),
	credit_type_id: z.uuid().optional(),
	quantity: z.number().optional(),
	is_prorated: z.boolean().optional(),
	tiers: z.array(inputTiersItem157).optional(),
	minimum_config: z.strictObject({ minimum: z.number() }).optional(),
	custom_rate: z.record(z.string(), z.json()).optional(),
	commit_rate: inputCommitRate158.optional(),
});
const inputAddRatesV1Body162 = z.strictObject({
	rate_card_id: z.uuid(),
	rates: z.array(inputRatesItem161),
});
const args66 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputAddRatesV1Body162.optional(),
});
const inputSetRateCardProductsOrderV1Body163 = z.strictObject({
	rate_card_id: z.uuid(),
	product_order: z.array(z.uuid()),
});
const args67 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSetRateCardProductsOrderV1Body163.optional(),
});
const inputProductMovesItem164 = z.strictObject({
	product_id: z.uuid(),
	position: z.number().min(0),
});
const inputMoveRateCardProductsV1Body165 = z.strictObject({
	rate_card_id: z.uuid(),
	product_moves: z.array(inputProductMovesItem164),
});
const args68 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputMoveRateCardProductsV1Body165.optional(),
});
const inputGetContractV1Body166 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	include_ledgers: z.boolean().optional(),
	include_balance: z.boolean().optional(),
});
const responseScheduleItemsItem167 = responseObject({
	id: z.string().min(1),
	amount: z.number(),
	starting_at: z.string(),
	ending_before: z.string(),
});
const responseAccessSchedule168 = responseObject({
	access_type: z.literal(['SPEND', 'QUANTITY']).nullish(),
	credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}).nullish(),
	schedule_items: z.array(responseScheduleItemsItem167),
});
const responseScheduleItemsItem169 = responseObject({
	id: z.string().min(1),
	invoice_id: z.string().nullable().nullish(),
	amount: z.number(),
	unit_price: z.number(),
	quantity: z.number(),
	timestamp: z.string(),
});
const responseInvoiceSchedule170 = responseObject({
	quantity_to_fiat_conversion_rate: z.number().nullish(),
	credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}).nullish(),
	schedule_items: z.array(responseScheduleItemsItem169).nullish(),
	do_not_invoice: z.boolean().nullish(),
});
const responseAccessPolicy171 = z.literal([
	'BILLING_PERIOD_PAID',
	'INITIAL_BILLING_PERIOD_PAID_ONLY',
]);
const responseSubscriptionConfig172 = responseObject({
	subscription_id: z.string().nullish(),
	allocation: z.literal(['INDIVIDUAL', 'POOLED']).nullish(),
	apply_seat_increase_config: responseObject({
		is_prorated: z.boolean(),
	}).nullish(),
	access_policy: responseAccessPolicy171.nullish(),
});
const responseExcludeItem173 = responseObject({
	product_tags: z.array(z.string()).nullish(),
});
const responseSpecifiersItem174 = responseObject({
	product_id: z.string().nullish(),
	product_tags: z.array(z.string()).nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	presentation_group_values: z.record(z.string(), z.string()).nullish(),
	exclude: z.array(responseExcludeItem173).nullish(),
});
const responseLedgerItem175 = responseObject({
	type: z.literal(['PREPAID_COMMIT_SEGMENT_START']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
});
const responseLedgerItem176 = responseObject({
	type: z.literal(['PREPAID_COMMIT_AUTOMATED_INVOICE_DEDUCTION']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
	invoice_id: z.string(),
	contract_id: z.string().nullish(),
});
const responseLedgerItem177 = responseObject({
	type: z.literal(['PREPAID_COMMIT_ROLLOVER']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
	new_contract_id: z.string(),
});
const responseLedgerItem178 = responseObject({
	type: z.literal(['PREPAID_COMMIT_EXPIRATION']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
});
const responseLedgerItem179 = responseObject({
	type: z.literal(['PREPAID_COMMIT_CANCELED']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
	invoice_id: z.string(),
	contract_id: z.string().nullish(),
});
const responseLedgerItem180 = responseObject({
	type: z.literal(['PREPAID_COMMIT_CREDITED']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
	invoice_id: z.string(),
	contract_id: z.string().nullish(),
});
const responseLedgerItem181 = responseObject({
	type: z.literal(['PREPAID_COMMIT_SEAT_BASED_ADJUSTMENT']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
});
const responseLedgerItem182 = responseObject({
	type: z.literal(['POSTPAID_COMMIT_INITIAL_BALANCE']),
	timestamp: z.string(),
	amount: z.number(),
});
const responseLedgerItem183 = responseObject({
	type: z.literal(['POSTPAID_COMMIT_AUTOMATED_INVOICE_DEDUCTION']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
	invoice_id: z.string(),
	contract_id: z.string().nullish(),
});
const responseLedgerItem184 = responseObject({
	type: z.literal(['POSTPAID_COMMIT_ROLLOVER']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
	new_contract_id: z.string(),
});
const responseLedgerItem185 = responseObject({
	type: z.literal(['POSTPAID_COMMIT_TRUEUP']),
	timestamp: z.string(),
	amount: z.number(),
	invoice_id: z.string(),
	contract_id: z.string().nullish(),
});
const responseLedgerItem186 = responseObject({
	type: z.literal(['PREPAID_COMMIT_MANUAL']),
	timestamp: z.string(),
	amount: z.number(),
	reason: z.string(),
});
const responseLedgerItem187 = responseObject({
	type: z.literal(['POSTPAID_COMMIT_MANUAL']),
	timestamp: z.string(),
	amount: z.number(),
	reason: z.string(),
});
const responseLedgerItem188 = responseObject({
	type: z.literal(['POSTPAID_COMMIT_EXPIRATION']),
	timestamp: z.string(),
	amount: z.number(),
});
const responseLedgerItem189 = z.union([
	responseLedgerItem175,
	responseLedgerItem176,
	responseLedgerItem177,
	responseLedgerItem178,
	responseLedgerItem179,
	responseLedgerItem180,
	responseLedgerItem181,
	responseLedgerItem182,
	responseLedgerItem183,
	responseLedgerItem184,
	responseLedgerItem185,
	responseLedgerItem186,
	responseLedgerItem187,
	responseLedgerItem188,
]);
const responseChildAccess190 = responseObject({
	type: z.literal(['CONTRACT_IDS', 'contract_ids']),
	contract_ids: z.array(z.string()),
});
const responseChildAccess191 = z.union([
	responseObject({ type: z.literal(['ALL', 'all']) }),
	responseObject({ type: z.literal(['NONE', 'none']) }),
	responseChildAccess190,
]);
const responseCommitsItem192 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	type: z.literal(['PREPAID', 'POSTPAID']),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	cost_basis: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	invoice_schedule: responseInvoiceSchedule170.nullish(),
	invoice_contract: responseObject({ id: z.string().min(1) }).nullish(),
	recurring_commit_id: z.string().nullish(),
	subscription_config: responseSubscriptionConfig172.nullish(),
	rolled_over_from: responseObject({
		commit_id: z.string(),
		contract_id: z.string(),
	}).nullish(),
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	applicable_contract_ids: z.array(z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	amount: z.number().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	ledger: z.array(responseLedgerItem189).nullish(),
	balance: z.number().nullish(),
	uniqueness_key: z.string().nullish(),
	archived_at: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	spend_tracker_attributes: responseObject({
		counts_as_discounted: z.boolean(),
	}).nullish(),
	created_at: z.string(),
	created_by: z.string().nullish(),
});
const responseLedgerItem193 = responseObject({
	type: z.literal(['CREDIT_SEGMENT_START']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
});
const responseLedgerItem194 = responseObject({
	type: z.literal(['CREDIT_AUTOMATED_INVOICE_DEDUCTION']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
	invoice_id: z.string(),
	contract_id: z.string().nullish(),
});
const responseLedgerItem195 = responseObject({
	type: z.literal(['CREDIT_EXPIRATION']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
});
const responseLedgerItem196 = responseObject({
	type: z.literal(['CREDIT_CANCELED']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
	invoice_id: z.string(),
	contract_id: z.string().nullish(),
});
const responseLedgerItem197 = responseObject({
	type: z.literal(['CREDIT_CREDITED']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
	invoice_id: z.string(),
	contract_id: z.string().nullish(),
});
const responseLedgerItem198 = responseObject({
	type: z.literal(['CREDIT_MANUAL']),
	timestamp: z.string(),
	amount: z.number(),
	reason: z.string(),
});
const responseLedgerItem199 = responseObject({
	type: z.literal(['CREDIT_SEAT_BASED_ADJUSTMENT']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
});
const responseLedgerItem200 = responseObject({
	type: z.literal(['CREDIT_ROLLOVER']),
	timestamp: z.string(),
	amount: z.number(),
	segment_id: z.string(),
	new_contract_id: z.string(),
});
const responseLedgerItem201 = z.union([
	responseLedgerItem193,
	responseLedgerItem194,
	responseLedgerItem195,
	responseLedgerItem196,
	responseLedgerItem197,
	responseLedgerItem198,
	responseLedgerItem199,
	responseLedgerItem200,
]);
const responseCreditsItem202 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	type: z.literal(['CREDIT']),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	description: z.string().nullish(),
	recurring_credit_id: z.string().nullish(),
	subscription_config: responseSubscriptionConfig172.nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	applicable_contract_ids: z.array(z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	ledger: z.array(responseLedgerItem201).nullish(),
	balance: z.number().nullish(),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	uniqueness_key: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	rolled_over_from: responseObject({
		credit_id: z.string(),
		contract_id: z.string(),
	}).nullish(),
	created_at: z.string().nullish(),
	created_by: z.string().nullish(),
});
const responseAccessAmount203 = responseObject({
	access_type: z.literal(['SPEND', 'QUANTITY']).nullish(),
	unit_price: z.number(),
	quantity: z.number().nullish(),
	credit_type_id: z.string(),
});
const responseCommitDuration204 = responseObject({
	value: z.number(),
	unit: z.literal(['periods', 'PERIODS']).nullish(),
});
const responseRecurrenceFrequency205 = z.literal([
	'MONTHLY',
	'monthly',
	'QUARTERLY',
	'quarterly',
	'SEMI_ANNUAL',
	'semi_annual',
	'ANNUAL',
	'annual',
	'WEEKLY',
	'weekly',
	'DAILY',
	'daily',
]);
const responseProration206 = z.literal([
	'NONE',
	'none',
	'FIRST',
	'first',
	'LAST',
	'last',
	'FIRST_AND_LAST',
	'first_and_last',
]);
const responseSubscriptionConfig207 = responseObject({
	allocation: z.literal(['INDIVIDUAL', 'POOLED']),
	apply_seat_increase_config: responseObject({ is_prorated: z.boolean() }),
	subscription_id: z.string(),
	access_policy: responseAccessPolicy171.nullish(),
});
const responseInvoiceAmount208 = responseObject({
	unit_price: z.number(),
	quantity: z.number(),
	credit_type_id: z.string(),
});
const responseRoundingMethod209 = z.literal([
	'HALF_UP',
	'FLOOR',
	'CEILING',
	'half_up',
	'floor',
	'ceiling',
]);
const responseAccess210 = responseObject({
	rounding_method: responseRoundingMethod209,
	decimal_places: z.number(),
});
const responseProrationRounding211 = responseObject({
	access: responseAccess210.nullish(),
	invoice: responseAccess210.nullish(),
}).nullable();
const responseRecurringCommitsItem212 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	name: z.string().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_amount: responseAccessAmount203,
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	priority: z.number(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	rate_type: z.literal([
		'COMMIT_RATE',
		'commit_rate',
		'LIST_RATE',
		'list_rate',
	]),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	commit_duration: responseCommitDuration204,
	recurrence_frequency: responseRecurrenceFrequency205.nullish(),
	anchor_date: z.string(),
	proration: responseProration206.nullish(),
	subscription_config: responseSubscriptionConfig207.nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	invoice_amount: responseInvoiceAmount208.nullish(),
	proration_rounding: responseProrationRounding211.nullish(),
});
const responseProrationRounding213 = responseObject({
	access: responseAccess210.nullish(),
}).nullable();
const responseRecurringCreditsItem214 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	name: z.string().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_amount: responseAccessAmount203,
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	priority: z.number(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	rate_type: z.literal([
		'COMMIT_RATE',
		'commit_rate',
		'LIST_RATE',
		'list_rate',
	]),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	commit_duration: responseCommitDuration204,
	recurrence_frequency: responseRecurrenceFrequency205.nullish(),
	anchor_date: z.string(),
	proration: responseProration206.nullish(),
	subscription_config: responseSubscriptionConfig207.nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	proration_rounding: responseProrationRounding213.nullish(),
});
const responseOverrideSpecifiersItem215 = responseObject({
	product_id: z.string().nullish(),
	product_tags: z.array(z.string()).nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	presentation_group_values: z
		.record(z.string(), z.string().nullable())
		.nullish(),
	commit_ids: z.array(z.string()).nullish(),
	recurring_commit_ids: z.array(z.string()).nullish(),
	any_commit_or_credit_ids: z.array(z.string()).nullish(),
	billing_frequency: inputBillingFrequency156.nullish(),
	exclude: z.array(responseExcludeItem173).nullish(),
});
const responseOverwriteRate216 = responseObject({
	rate_type: responseRateType141,
	price: z.number().nullish(),
	quantity: z.number().nullish(),
	is_prorated: z.boolean().nullish(),
	tiers: responseTiers72.nullish(),
	minimum_config: responseObject({ minimum: z.number() }).nullish(),
	custom_rate: z.record(z.string(), z.json()).nullish(),
	credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}).nullish(),
});
const responseOverrideTiers217 = z.array(
	responseObject({ size: z.number().nullish(), multiplier: z.number() }),
);
const responseOverridesItem218 = responseObject({
	id: z.string().min(1),
	created_at: z.string(),
	product: responseObject({
		id: z.string().min(1),
		name: z.string(),
	}).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	override_specifiers: z.array(responseOverrideSpecifiersItem215).nullish(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	entitled: z.boolean().nullish(),
	type: z.literal(['OVERWRITE', 'MULTIPLIER', 'TIERED']).nullish(),
	priority: z.number().nullish(),
	multiplier: z.number().nullish(),
	overwrite_rate: responseOverwriteRate216.nullish(),
	override_tiers: responseOverrideTiers217.nullish(),
	is_commit_specific: z.boolean().nullish(),
	target: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	rate_type: responseRateType141.nullish(),
	price: z.number().nullish(),
	quantity: z.number().nullish(),
	is_prorated: z.boolean().nullish(),
	tiers: responseTiers72.nullish(),
	value: z.record(z.string(), z.json()).nullish(),
	credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}).nullish(),
});
const responseDiscountsItem219 = responseObject({
	id: z.string().min(1),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	schedule: responseInvoiceSchedule170,
	name: z.string().nullish(),
	netsuite_sales_order_id: z.string().nullish(),
});
const responseProfessionalServicesItem220 = responseObject({
	id: z.string().min(1),
	description: z.string().nullish(),
	product_id: z.string(),
	netsuite_sales_order_id: z.string().nullish(),
	unit_price: z.number(),
	quantity: z.number(),
	max_amount: z.number(),
});
const responseScheduledChargesItem221 = responseObject({
	id: z.string().min(1),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	schedule: responseInvoiceSchedule170,
	name: z.string().nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	archived_at: z.string().nullish(),
});
const responseTransitionsItem222 = responseObject({
	type: z.literal(['RENEWAL']),
	from_contract_id: z.string(),
	to_contract_id: z.string(),
});
const responseResellerRoyaltiesItem223 = responseObject({
	reseller_type: z.literal([
		'AWS',
		'AWS_PRO_SERVICE',
		'GCP',
		'GCP_PRO_SERVICE',
	]),
	fraction: z.number(),
	applicable_product_tags: z.array(z.string()).nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	netsuite_reseller_id: z.string(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	reseller_contract_value: z.number().nullish(),
	aws_account_number: z.string().nullish(),
	aws_payer_reference_id: z.string().nullish(),
	aws_offer_id: z.string().nullish(),
	gcp_account_id: z.string().nullish(),
	gcp_offer_id: z.string().nullish(),
});
const responseInitial224 = responseObject({
	group_key: z.string(),
	group_values: z.array(z.string()),
	starting_at: z.string().nullish(),
});
const responseCurrent225 = responseObject({
	group_key: z.string(),
	group_values: z.array(z.string()),
	starting_at: z.string().nullish(),
}).nullable();
const responseUpdatesItem226 = responseObject({
	group_key: z.string(),
	group_values: z.array(z.string()),
	starting_at: z.string(),
});
const responseUsageFilter227 = responseObject({
	initial: responseInitial224,
	current: responseCurrent225,
	updates: z.array(responseUpdatesItem226),
});
const responseFrequency228 = z.literal([
	'MONTHLY',
	'monthly',
	'QUARTERLY',
	'quarterly',
	'SEMI_ANNUAL',
	'semi_annual',
	'ANNUAL',
	'annual',
	'WEEKLY',
	'weekly',
]);
const responseUsageStatementSchedule229 = responseObject({
	frequency: responseFrequency228,
	billing_anchor_date: z.string(),
});
const responseCommit230 = responseObject({
	product_id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	priority: z.number().nullish(),
});
const responseStripeConfig231 = responseObject({
	payment_type: z.literal(['INVOICE', 'PAYMENT_INTENT']),
	invoice_metadata: z.record(z.string(), z.string()).nullish(),
});
const responsePrecalculatedTaxConfig232 = responseObject({
	tax_amount: z.number(),
	tax_name: z.string().nullish(),
});
const responsePaymentGateConfig233 = responseObject({
	payment_gate_type: z.literal(['NONE', 'STRIPE', 'EXTERNAL']),
	tax_type: z.literal(['NONE', 'STRIPE', 'ANROK', 'PRECALCULATED']).nullish(),
	stripe_config: responseStripeConfig231.nullish(),
	precalculated_tax_config: responsePrecalculatedTaxConfig232.nullish(),
});
const responseDiscountConfiguration234 = responseObject({
	payment_fraction: z.number(),
	cap: responseObject({
		spend_tracker_alias: z.string(),
		amount: z.number(),
	}).nullish(),
});
const responseSpendThresholdConfiguration235 = responseObject({
	is_enabled: z.boolean(),
	threshold_amount: z.number(),
	commit: responseCommit230,
	payment_gate_config: responsePaymentGateConfig233,
	discount_configuration: responseDiscountConfiguration234.nullish(),
});
const responseDuration236 = responseObject({
	value: z.int(),
	unit: z.literal(['DAYS', 'WEEKS', 'MONTHS', 'YEARS']),
});
const responseCommit237 = responseObject({
	product_id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	priority: z.number().nullish(),
	duration: responseDuration236.nullish(),
	rollover_fraction: z.number().nullish(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
});
const responseCustomFieldFiltersItem238 = responseObject({
	entity: z.literal(['Commit', 'ContractCredit', 'ContractCreditOrCommit']),
	key: z.string(),
	value: z.string(),
});
const responseExcludeItem239 = responseObject({
	custom_field_filters: z.array(responseCustomFieldFiltersItem238),
});
const responsePrepaidBalanceThresholdConfiguration240 = responseObject({
	is_enabled: z.boolean(),
	threshold_amount: z.number(),
	recharge_to_amount: z.number(),
	custom_credit_type_id: z.string().nullish(),
	commit: responseCommit237,
	payment_gate_config: responsePaymentGateConfig233,
	discount_configuration: responseDiscountConfiguration234.nullish(),
	threshold_balance_specifiers: z
		.array(responseObject({ exclude: z.array(responseExcludeItem239) }))
		.nullish(),
});
const responseApplicableSpendSpecifiersItem241 = responseObject({
	spend_type: z.literal(['COMMIT_PURCHASE']),
	sources: z.array(z.literal(['THRESHOLD_RECHARGE', 'MANUAL'])),
	discounted: z
		.literal(['ANY', 'DISCOUNTED_ONLY', 'UNDISCOUNTED_ONLY'])
		.nullish(),
});
const responseAccumulatedSpend242 = responseObject({
	amount: z.number(),
	period_starting_at: z.string(),
	period_ending_before: z.string(),
});
const responseSpendTrackersItem243 = responseObject({
	alias: z.string(),
	credit_type_id: z.string(),
	reset_frequency: z.literal(['BILLING_PERIOD']),
	applicable_spend_specifiers: z.array(
		responseApplicableSpendSpecifiersItem241,
	),
	accumulated_spend: responseAccumulatedSpend242.nullish(),
});
const responseChildren244 = z.array(
	responseObject({ contract_id: z.string(), customer_id: z.string() }),
);
const responseParentBehavior245 = responseObject({
	invoice_consolidation_type: z.literal(['CONCATENATE', 'NONE']).nullish(),
});
const responseHierarchyConfiguration246 = responseObject({
	children: responseChildren244,
	parent_behavior: responseParentBehavior245.nullish(),
});
const responseHierarchyConfiguration247 = responseObject({
	parent: responseObject({ contract_id: z.string(), customer_id: z.string() }),
	payer: z.literal(['SELF', 'PARENT']).nullish(),
	usage_statement_behavior: z.literal(['CONSOLIDATE', 'SEPARATE']).nullish(),
});
const responseHierarchyConfiguration248 = z.union([
	responseHierarchyConfiguration246,
	responseHierarchyConfiguration247,
]);
const responseInitial249 = responseObject({
	name: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	rate_card_id: z.string().nullish(),
	starting_at: z.string(),
	commits: z.array(responseCommitsItem192),
	credits: z.array(responseCreditsItem202).nullish(),
	recurring_commits: z.array(responseRecurringCommitsItem212).nullish(),
	recurring_credits: z.array(responseRecurringCreditsItem214).nullish(),
	overrides: z.array(responseOverridesItem218),
	discounts: z.array(responseDiscountsItem219).nullish(),
	professional_services: z.array(responseProfessionalServicesItem220).nullish(),
	scheduled_charges: z.array(responseScheduledChargesItem221),
	scheduled_charges_on_usage_invoices: z.literal(['ALL']).nullish(),
	transitions: z.array(responseTransitionsItem222),
	reseller_royalties: z.array(responseResellerRoyaltiesItem223).nullish(),
	created_at: z.string(),
	created_by: z.string(),
	netsuite_sales_order_id: z.string().nullish(),
	net_payment_terms_days: z.number().nullish(),
	ending_before: z.string().nullish(),
	total_contract_value: z.number().nullish(),
	usage_filter: responseUsageFilter227.nullish(),
	usage_statement_schedule: responseUsageStatementSchedule229,
	spend_threshold_configuration:
		responseSpendThresholdConfiguration235.nullish(),
	prepaid_balance_threshold_configuration:
		responsePrepaidBalanceThresholdConfiguration240.nullish(),
	spend_trackers: z.array(responseSpendTrackersItem243).nullish(),
	hierarchy_configuration: responseHierarchyConfiguration248.nullish(),
});
const responseExcludeItem250 = responseObject({
	product_tags: z.array(z.json()).nullish(),
});
const responseSpecifiersItem251 = responseObject({
	product_id: z.string().nullish(),
	product_tags: z.array(z.string()).nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	presentation_group_values: z.record(z.string(), z.string()).nullish(),
	exclude: z.array(responseExcludeItem250).nullish(),
});
const responseCommitsItem252 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	type: z.literal(['PREPAID', 'POSTPAID']),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	cost_basis: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	invoice_schedule: responseInvoiceSchedule170.nullish(),
	invoice_contract: responseObject({ id: z.string().min(1) }).nullish(),
	recurring_commit_id: z.string().nullish(),
	subscription_config: responseSubscriptionConfig172.nullish(),
	rolled_over_from: responseObject({
		commit_id: z.string(),
		contract_id: z.string(),
	}).nullish(),
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem251).nullish(),
	applicable_contract_ids: z.array(z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	amount: z.number().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	ledger: z.array(responseLedgerItem189).nullish(),
	balance: z.number().nullish(),
	uniqueness_key: z.string().nullish(),
	archived_at: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	spend_tracker_attributes: responseObject({
		counts_as_discounted: z.boolean(),
	}).nullish(),
	created_at: z.string(),
	created_by: z.string().nullish(),
});
const responseCreditsItem253 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	type: z.literal(['CREDIT']),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	description: z.string().nullish(),
	recurring_credit_id: z.string().nullish(),
	subscription_config: responseSubscriptionConfig172.nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem251).nullish(),
	applicable_contract_ids: z.array(z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	ledger: z.array(responseLedgerItem201).nullish(),
	balance: z.number().nullish(),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	uniqueness_key: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	rolled_over_from: responseObject({
		credit_id: z.string(),
		contract_id: z.string(),
	}).nullish(),
	created_at: z.string().nullish(),
	created_by: z.string().nullish(),
});
const responseOverrideSpecifiersItem254 = responseObject({
	product_id: z.string().nullish(),
	product_tags: z.array(z.string()).nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	presentation_group_values: z
		.record(z.string(), z.string().nullable())
		.nullish(),
	commit_ids: z.array(z.string()).nullish(),
	recurring_commit_ids: z.array(z.string()).nullish(),
	any_commit_or_credit_ids: z.array(z.string()).nullish(),
	billing_frequency: inputBillingFrequency156.nullish(),
	exclude: z.array(responseExcludeItem250).nullish(),
});
const responseOverridesItem255 = responseObject({
	id: z.string().min(1),
	created_at: z.string(),
	product: responseObject({
		id: z.string().min(1),
		name: z.string(),
	}).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	override_specifiers: z.array(responseOverrideSpecifiersItem254).nullish(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	entitled: z.boolean().nullish(),
	type: z.literal(['OVERWRITE', 'MULTIPLIER', 'TIERED']).nullish(),
	priority: z.number().nullish(),
	multiplier: z.number().nullish(),
	overwrite_rate: responseOverwriteRate216.nullish(),
	override_tiers: responseOverrideTiers217.nullish(),
	is_commit_specific: z.boolean().nullish(),
	target: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	rate_type: responseRateType141.nullish(),
	price: z.number().nullish(),
	quantity: z.number().nullish(),
	is_prorated: z.boolean().nullish(),
	tiers: responseTiers72.nullish(),
	value: z.record(z.string(), z.json()).nullish(),
	credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}).nullish(),
});
const responseResellerRoyaltiesItem256 = responseObject({
	reseller_type: z.literal([
		'AWS',
		'AWS_PRO_SERVICE',
		'GCP',
		'GCP_PRO_SERVICE',
	]),
	fraction: z.number().nullish(),
	netsuite_reseller_id: z.string().nullish(),
	starting_at: z.string().nullish(),
	ending_before: z.string().nullable().nullish(),
	reseller_contract_value: z.number().nullish(),
	aws_account_number: z.string().nullish(),
	aws_payer_reference_id: z.string().nullish(),
	aws_offer_id: z.string().nullish(),
	gcp_account_id: z.string().nullish(),
	gcp_offer_id: z.string().nullish(),
});
const responseAmendmentsItem257 = responseObject({
	id: z.string().min(1),
	salesforce_opportunity_id: z.string().nullish(),
	starting_at: z.string(),
	commits: z.array(responseCommitsItem252),
	credits: z.array(responseCreditsItem253).nullish(),
	overrides: z.array(responseOverridesItem255),
	discounts: z.array(responseDiscountsItem219).nullish(),
	professional_services: z.array(responseProfessionalServicesItem220).nullish(),
	scheduled_charges: z.array(responseScheduledChargesItem221),
	reseller_royalties: z.array(responseResellerRoyaltiesItem256).nullish(),
	created_at: z.string(),
	created_by: z.string(),
	netsuite_sales_order_id: z.string().nullish(),
});
const responseSubscriptionRate258 = responseObject({
	billing_frequency: inputBillingFrequency156,
	product: responseObject({ id: z.string().min(1), name: z.string() }),
});
const responseInvoiceBehavior259 = z.literal([
	'BILL_IMMEDIATELY',
	'BILL_ON_NEXT_COLLECTION_DATE',
	'bill_immediately',
	'bill_on_next_collection_date',
]);
const responseProration260 = responseObject({
	is_prorated: z.boolean(),
	invoice_behavior: responseInvoiceBehavior259,
	rounding: responseAccess210.nullish(),
});
const responseQuantityScheduleItem261 = responseObject({
	quantity: z.number(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
});
const responseBillingPeriods262 = responseObject({
	previous: responseObject({
		starting_at: z.string(),
		ending_before: z.string(),
	}).nullish(),
	current: responseObject({
		starting_at: z.string(),
		ending_before: z.string(),
	}).nullish(),
	next: responseObject({
		starting_at: z.string(),
		ending_before: z.string(),
	}).nullish(),
});
const responseQuantityManagementMode263 = z.literal([
	'SEAT_BASED',
	'seat_based',
	'QUANTITY_ONLY',
	'quantity_only',
]);
const responseAddSeatPolicy264 = z.literal([
	'REUSE_PAYMENT',
	'ALWAYS_INVOICE',
	'reuse_payment',
	'always_invoice',
]);
const responseSeatConfig265 = responseObject({
	seat_group_key: z.string(),
	add_seat_policy: responseAddSeatPolicy264.nullish(),
});
const responseBillingCycleConfig266 = responseObject({
	anchor_date: z.string(),
	invoice_placement: z.literal(['ON_SCHEDULED_INVOICE', 'ON_USAGE_INVOICE']),
});
const responseStatus267 = z.literal([
	'NOT_STARTED',
	'INCOMPLETE',
	'ACTIVE',
	'UNPAID',
	'ENDED',
]);
const responsePaymentGateConfig268 = responseObject({
	payment_gate_type: z.literal(['STRIPE']),
	tax_type: z.literal(['NONE', 'STRIPE']).nullish(),
});
const responseSubscriptionsItem269 = responseObject({
	id: z.string().min(1).nullish(),
	subscription_rate: responseSubscriptionRate258,
	name: z.string().nullish(),
	description: z.string().nullish(),
	collection_schedule: z.literal(['ADVANCE', 'ARREARS', 'advance', 'arrears']),
	proration: responseProration260,
	quantity_schedule: z.array(responseQuantityScheduleItem261),
	billing_periods: responseBillingPeriods262,
	quantity_management_mode: responseQuantityManagementMode263,
	seat_config: responseSeatConfig265.nullish(),
	created_at: z.string(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	fiat_credit_type_id: z.string().nullish(),
	custom_credit_type_id: z.string().nullish(),
	billing_cycle_config: responseBillingCycleConfig266.nullish(),
	product_custom_fields: z.record(z.string(), z.string()).nullish(),
	status: responseStatus267.nullish(),
	paid_quantity: z.number().nullish(),
	payment_gate_config: responsePaymentGateConfig268.nullish(),
});
const responseData270 = responseObject({
	id: z.string().min(1),
	archived_at: z.string().nullish(),
	customer_id: z.string(),
	package_id: z.string().nullish(),
	uniqueness_key: z.string().nullish(),
	initial: responseInitial249,
	current: responseInitial249,
	amendments: z.array(responseAmendmentsItem257),
	customer_billing_provider_configuration: responseDataItem104.nullish(),
	scheduled_charges_on_usage_invoices: z.literal(['ALL']).nullish(),
	subscriptions: z.array(responseSubscriptionsItem269).nullish(),
	spend_threshold_configuration:
		responseSpendThresholdConfiguration235.nullish(),
	prepaid_balance_threshold_configuration:
		responsePrepaidBalanceThresholdConfiguration240.nullish(),
	spend_trackers: z.array(responseSpendTrackersItem243).nullish(),
});
const args69 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetContractV1Body166.optional(),
});
const result69 = responseObject({ data: responseData270 });
const inputListContractsV1Body271 = z.strictObject({
	customer_id: z.uuid(),
	include_ledgers: z.boolean().optional(),
	include_balance: z.boolean().optional(),
	include_archived: z.boolean().optional(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
	limit: z.int().min(1).optional(),
	cursor: z.string().optional(),
});
const responseRecurringCommitsItem272 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	name: z.string().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_amount: responseAccessAmount203,
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	priority: z.number(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem251).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	rate_type: z.literal([
		'COMMIT_RATE',
		'commit_rate',
		'LIST_RATE',
		'list_rate',
	]),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	commit_duration: responseCommitDuration204,
	recurrence_frequency: responseRecurrenceFrequency205.nullish(),
	anchor_date: z.string(),
	proration: responseProration206.nullish(),
	subscription_config: responseSubscriptionConfig207.nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	invoice_amount: responseInvoiceAmount208.nullish(),
	proration_rounding: responseProrationRounding211.nullish(),
});
const responseRecurringCreditsItem273 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	name: z.string().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_amount: responseAccessAmount203,
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	priority: z.number(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem251).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	rate_type: z.literal([
		'COMMIT_RATE',
		'commit_rate',
		'LIST_RATE',
		'list_rate',
	]),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	commit_duration: responseCommitDuration204,
	recurrence_frequency: responseRecurrenceFrequency205.nullish(),
	anchor_date: z.string(),
	proration: responseProration206.nullish(),
	subscription_config: responseSubscriptionConfig207.nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	proration_rounding: responseProrationRounding213.nullish(),
});
const responseCommit274 = responseObject({
	product_id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	priority: z.number().nullish(),
	duration: responseDuration236.nullish(),
	rollover_fraction: z.number().nullish(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem251).nullish(),
});
const responseCustomFieldFilters275 = z.array(
	responseObject({ entity: z.json(), key: z.json(), value: z.json() }),
);
const responseExclude276 = z.array(
	responseObject({ custom_field_filters: responseCustomFieldFilters275 }),
);
const responsePrepaidBalanceThresholdConfiguration277 = responseObject({
	is_enabled: z.boolean(),
	threshold_amount: z.number(),
	recharge_to_amount: z.number(),
	custom_credit_type_id: z.string().nullish(),
	commit: responseCommit274,
	payment_gate_config: responsePaymentGateConfig233,
	discount_configuration: responseDiscountConfiguration234.nullish(),
	threshold_balance_specifiers: z
		.array(responseObject({ exclude: responseExclude276 }))
		.nullish(),
});
const responseInitial278 = responseObject({
	name: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	rate_card_id: z.string().nullish(),
	starting_at: z.string(),
	commits: z.array(responseCommitsItem252),
	credits: z.array(responseCreditsItem253).nullish(),
	recurring_commits: z.array(responseRecurringCommitsItem272).nullish(),
	recurring_credits: z.array(responseRecurringCreditsItem273).nullish(),
	overrides: z.array(responseOverridesItem255),
	discounts: z.array(responseDiscountsItem219).nullish(),
	professional_services: z.array(responseProfessionalServicesItem220).nullish(),
	scheduled_charges: z.array(responseScheduledChargesItem221),
	scheduled_charges_on_usage_invoices: z.literal(['ALL']).nullish(),
	transitions: z.array(responseTransitionsItem222),
	reseller_royalties: z.array(responseResellerRoyaltiesItem223).nullish(),
	created_at: z.string(),
	created_by: z.string(),
	netsuite_sales_order_id: z.string().nullish(),
	net_payment_terms_days: z.number().nullish(),
	ending_before: z.string().nullish(),
	total_contract_value: z.number().nullish(),
	usage_filter: responseUsageFilter227.nullish(),
	usage_statement_schedule: responseUsageStatementSchedule229,
	spend_threshold_configuration:
		responseSpendThresholdConfiguration235.nullish(),
	prepaid_balance_threshold_configuration:
		responsePrepaidBalanceThresholdConfiguration277.nullish(),
	spend_trackers: z.array(responseSpendTrackersItem243).nullish(),
	hierarchy_configuration: responseHierarchyConfiguration248.nullish(),
});
const responseExcludeItem279 = responseObject({
	product_tags: z.json().nullish(),
});
const responseSpecifiersItem280 = responseObject({
	product_id: z.string().nullish(),
	product_tags: z.array(z.string()).nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	presentation_group_values: z.record(z.string(), z.string()).nullish(),
	exclude: z.array(responseExcludeItem279).nullish(),
});
const responseChildAccess281 = responseObject({
	type: z.literal(['CONTRACT_IDS', 'contract_ids']),
	contract_ids: z.array(z.json()),
});
const responseChildAccess282 = z.union([
	responseObject({ type: z.literal(['ALL', 'all']) }),
	responseObject({ type: z.literal(['NONE', 'none']) }),
	responseChildAccess281,
]);
const responseCommitsItem283 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	type: z.literal(['PREPAID', 'POSTPAID']),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	cost_basis: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	invoice_schedule: responseInvoiceSchedule170.nullish(),
	invoice_contract: responseObject({ id: z.string().min(1) }).nullish(),
	recurring_commit_id: z.string().nullish(),
	subscription_config: responseSubscriptionConfig172.nullish(),
	rolled_over_from: responseObject({
		commit_id: z.string(),
		contract_id: z.string(),
	}).nullish(),
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem280).nullish(),
	applicable_contract_ids: z.array(z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	amount: z.number().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	ledger: z.array(responseLedgerItem189).nullish(),
	balance: z.number().nullish(),
	uniqueness_key: z.string().nullish(),
	archived_at: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess282,
	}).nullish(),
	spend_tracker_attributes: responseObject({
		counts_as_discounted: z.boolean(),
	}).nullish(),
	created_at: z.string(),
	created_by: z.string().nullish(),
});
const responseCreditsItem284 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	type: z.literal(['CREDIT']),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	description: z.string().nullish(),
	recurring_credit_id: z.string().nullish(),
	subscription_config: responseSubscriptionConfig172.nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem280).nullish(),
	applicable_contract_ids: z.array(z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	ledger: z.array(responseLedgerItem201).nullish(),
	balance: z.number().nullish(),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	uniqueness_key: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess282,
	}).nullish(),
	rolled_over_from: responseObject({
		credit_id: z.string(),
		contract_id: z.string(),
	}).nullish(),
	created_at: z.string().nullish(),
	created_by: z.string().nullish(),
});
const responseOverrideSpecifiersItem285 = responseObject({
	product_id: z.string().nullish(),
	product_tags: z.array(z.string()).nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	presentation_group_values: z
		.record(z.string(), z.string().nullable())
		.nullish(),
	commit_ids: z.array(z.string()).nullish(),
	recurring_commit_ids: z.array(z.string()).nullish(),
	any_commit_or_credit_ids: z.array(z.string()).nullish(),
	billing_frequency: inputBillingFrequency156.nullish(),
	exclude: z.array(responseExcludeItem279).nullish(),
});
const responseOverridesItem286 = responseObject({
	id: z.string().min(1),
	created_at: z.string(),
	product: responseObject({
		id: z.string().min(1),
		name: z.string(),
	}).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	override_specifiers: z.array(responseOverrideSpecifiersItem285).nullish(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	entitled: z.boolean().nullish(),
	type: z.literal(['OVERWRITE', 'MULTIPLIER', 'TIERED']).nullish(),
	priority: z.number().nullish(),
	multiplier: z.number().nullish(),
	overwrite_rate: responseOverwriteRate216.nullish(),
	override_tiers: responseOverrideTiers217.nullish(),
	is_commit_specific: z.boolean().nullish(),
	target: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	rate_type: responseRateType141.nullish(),
	price: z.number().nullish(),
	quantity: z.number().nullish(),
	is_prorated: z.boolean().nullish(),
	tiers: responseTiers72.nullish(),
	value: z.record(z.string(), z.json()).nullish(),
	credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}).nullish(),
});
const responseAmendmentsItem287 = responseObject({
	id: z.string().min(1),
	salesforce_opportunity_id: z.string().nullish(),
	starting_at: z.string(),
	commits: z.array(responseCommitsItem283),
	credits: z.array(responseCreditsItem284).nullish(),
	overrides: z.array(responseOverridesItem286),
	discounts: z.array(responseDiscountsItem219).nullish(),
	professional_services: z.array(responseProfessionalServicesItem220).nullish(),
	scheduled_charges: z.array(responseScheduledChargesItem221),
	reseller_royalties: z.array(responseResellerRoyaltiesItem256).nullish(),
	created_at: z.string(),
	created_by: z.string(),
	netsuite_sales_order_id: z.string().nullish(),
});
const responseDataItem288 = responseObject({
	id: z.string().min(1),
	archived_at: z.string().nullish(),
	customer_id: z.string(),
	package_id: z.string().nullish(),
	uniqueness_key: z.string().nullish(),
	initial: responseInitial278,
	current: responseInitial278,
	amendments: z.array(responseAmendmentsItem287),
	customer_billing_provider_configuration: responseDataItem104.nullish(),
	scheduled_charges_on_usage_invoices: z.literal(['ALL']).nullish(),
	subscriptions: z.array(responseSubscriptionsItem269).nullish(),
	spend_threshold_configuration:
		responseSpendThresholdConfiguration235.nullish(),
	prepaid_balance_threshold_configuration:
		responsePrepaidBalanceThresholdConfiguration240.nullish(),
	spend_trackers: z.array(responseSpendTrackersItem243).nullish(),
});
const responseListContractsV1Result289 = responseObject({
	data: z.array(responseDataItem288),
	cursor: z.string().nullable(),
});
const args70 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListContractsV1Body271.optional(),
});
const inputModifySubscriptionsItem290 = z.strictObject({
	template_subscription_id: z.uuid().optional(),
	template_subscription_alias: z.string().optional(),
	initial_quantity: z.number().optional(),
	initial_seat_ids: z.array(z.string()).optional(),
	initial_unassigned_seats: z.number().optional(),
	subscription_anchor_date: z.iso.datetime({ offset: true }).optional(),
});
const inputType291 = z.literal([
	'OVERWRITE',
	'overwrite',
	'MULTIPLIER',
	'multiplier',
	'TIERED',
	'tiered',
]);
const inputOverwriteRate292 = z.strictObject({
	rate_type: responseRateType141,
	price: z.number().optional(),
	quantity: z.number().optional(),
	is_prorated: z.boolean().optional(),
	tiers: z.array(inputTiersItem157).optional(),
	minimum_config: z.strictObject({ minimum: z.number() }).optional(),
	custom_rate: z.record(z.string(), z.json()).optional(),
	credit_type_id: z.uuid().optional(),
});
const inputTiersItem293 = z.strictObject({
	size: z.number().optional(),
	multiplier: z.number(),
});
const inputBillingFrequency294 = z.literal([
	'MONTHLY',
	'QUARTERLY',
	'SEMI_ANNUAL',
	'ANNUAL',
	'monthly',
	'quarterly',
	'semi_annual',
	'annual',
	'WEEKLY',
	'weekly',
]);
const inputExclude295 = z.array(
	z.strictObject({ product_tags: z.array(z.string()).optional() }),
);
const inputOverrideSpecifiersItem296 = z.strictObject({
	commit_ids: z.array(z.string()).optional(),
	recurring_commit_ids: z.array(z.string()).optional(),
	any_commit_or_credit_ids: z.array(z.string()).optional(),
	product_id: z.uuid().optional(),
	product_tags: z.array(z.string()).optional(),
	pricing_group_values: z.record(z.string(), z.string()).optional(),
	presentation_group_values: z.record(z.string(), z.string()).optional(),
	billing_frequency: inputBillingFrequency294.optional(),
	exclude: inputExclude295.optional(),
	template_commit_ids: z.array(z.uuid()).optional(),
	template_recurring_commit_ids: z.array(z.uuid()).optional(),
	template_any_commit_or_credit_ids: z.array(z.uuid()).optional(),
});
const inputAddOverridesItem297 = z.strictObject({
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	entitled: z.boolean().optional(),
	type: inputType291.optional(),
	multiplier: z.number().optional(),
	priority: z.number().optional(),
	overwrite_rate: inputOverwriteRate292.optional(),
	product_id: z.uuid().optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	tiers: z.array(inputTiersItem293).optional(),
	is_commit_specific: z.boolean().optional(),
	target: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	override_specifiers: z.array(inputOverrideSpecifiersItem296).optional(),
});
const inputScheduleItemsItem298 = z.strictObject({
	amount: z.number(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }),
});
const inputAccessSchedule299 = z.strictObject({
	access_type: z.literal(['SPEND', 'spend', 'QUANTITY', 'quantity']).optional(),
	credit_type_id: z.uuid().optional(),
	schedule_items: z.array(inputScheduleItemsItem298),
});
const inputScheduleItemsItem300 = z.strictObject({
	unit_price: z.number().optional(),
	quantity: z.number().optional(),
	amount: z.number().optional(),
	timestamp: z.iso.datetime({ offset: true }),
});
const inputFrequency301 = z.literal([
	'MONTHLY',
	'monthly',
	'QUARTERLY',
	'quarterly',
	'SEMI_ANNUAL',
	'semi_annual',
	'ANNUAL',
	'annual',
]);
const inputAmountDistribution302 = z.literal([
	'DIVIDED',
	'divided',
	'DIVIDED_ROUNDED',
	'divided_rounded',
	'EACH',
	'each',
]);
const inputRecurringSchedule303 = z.strictObject({
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }),
	frequency: inputFrequency301,
	unit_price: z.number().optional(),
	quantity: z.number().optional(),
	amount: z.number().optional(),
	amount_distribution: inputAmountDistribution302,
});
const inputInvoiceSchedule304 = z.strictObject({
	quantity_to_fiat_conversion_rate: z.number().optional(),
	credit_type_id: z.uuid().optional(),
	schedule_items: z.array(inputScheduleItemsItem300).optional(),
	recurring_schedule: inputRecurringSchedule303.optional(),
	do_not_invoice: z.boolean().optional(),
});
const inputSpecifiersItem305 = z.strictObject({
	product_id: z.uuid().optional(),
	product_tags: z.array(z.string()).optional(),
	pricing_group_values: z.record(z.string(), z.string()).optional(),
	presentation_group_values: z.record(z.string(), z.string()).optional(),
	exclude: inputExclude295.optional(),
});
const inputChildAccess306 = z.strictObject({
	type: z.literal(['CONTRACT_IDS', 'contract_ids']),
	contract_ids: z.array(z.uuid()).min(1),
});
const inputChildAccess307 = z.union([
	z.strictObject({ type: z.literal(['ALL', 'all']) }),
	z.strictObject({ type: z.literal(['NONE', 'none']) }),
	inputChildAccess306,
]);
const inputAddCommitsItem308 = z.strictObject({
	type: z.literal(['PREPAID', 'prepaid', 'POSTPAID', 'postpaid']),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_schedule: inputAccessSchedule299.optional(),
	invoice_schedule: inputInvoiceSchedule304.optional(),
	amount: z.number().optional(),
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number().optional(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	netsuite_sales_order_id: z.string().optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
	temporary_id: z.string().optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
	spend_tracker_attributes: z
		.strictObject({ counts_as_discounted: z.boolean() })
		.optional(),
});
const inputAddCreditsItem309 = z.strictObject({
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_schedule: inputAccessSchedule299,
	description: z.string().optional(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	netsuite_sales_order_id: z.string().optional(),
	priority: z.number().optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
	rollover_fraction: z.number().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
});
const inputAccessAmount310 = z.strictObject({
	access_type: z.literal(['SPEND', 'QUANTITY', 'spend', 'quantity']).optional(),
	unit_price: z.number(),
	quantity: z.number().optional(),
	credit_type_id: z.uuid().optional(),
});
const inputCommitDuration311 = z.strictObject({
	value: z.number(),
	unit: z.literal(['periods', 'PERIODS']).optional(),
});
const inputSubscriptionConfig312 = z.strictObject({
	allocation: z.literal(['INDIVIDUAL', 'POOLED']).optional(),
	apply_seat_increase_config: z.strictObject({ is_prorated: z.boolean() }),
	access_policy: responseAccessPolicy171.optional(),
	subscription_id: z.string().optional(),
	template_subscription_id: z.uuid().optional(),
	template_subscription_alias: z.string().optional(),
});
const inputInvoiceAmount313 = z.strictObject({
	unit_price: z.number(),
	quantity: z.number(),
	credit_type_id: z.uuid(),
});
const inputAccess314 = z.strictObject({
	rounding_method: responseRoundingMethod209,
	decimal_places: z.number().min(-5).max(5),
});
const inputProrationRounding315 = z.strictObject({
	access: inputAccess314.optional(),
	invoice: inputAccess314.optional(),
});
const inputAddRecurringCommitsItem316 = z.strictObject({
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_amount: inputAccessAmount310,
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	netsuite_sales_order_id: z.string().optional(),
	temporary_id: z.string().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	anchor_date: z.iso.datetime({ offset: true }).optional(),
	commit_duration: inputCommitDuration311,
	recurrence_frequency: responseRecurrenceFrequency205.optional(),
	proration: responseProration206.optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
	subscription_config: inputSubscriptionConfig312.optional(),
	invoice_amount: inputInvoiceAmount313.optional(),
	proration_rounding: inputProrationRounding315.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputAddRecurringCreditsItem317 = z.strictObject({
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_amount: inputAccessAmount310,
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	netsuite_sales_order_id: z.string().optional(),
	temporary_id: z.string().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	anchor_date: z.iso.datetime({ offset: true }).optional(),
	commit_duration: inputCommitDuration311,
	recurrence_frequency: responseRecurrenceFrequency205.optional(),
	proration: responseProration206.optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
	subscription_config: inputSubscriptionConfig312.optional(),
	proration_rounding: z
		.strictObject({ access: inputAccess314.optional() })
		.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputAddScheduledChargesItem318 = z.strictObject({
	product_id: z.uuid(),
	name: z.string().min(1).optional(),
	schedule: inputInvoiceSchedule304,
	netsuite_sales_order_id: z.string().optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputApplicableSpendSpecifiersItem319 = z.strictObject({
	spend_type: z.literal(['COMMIT_PURCHASE']),
	sources: z.array(z.literal(['THRESHOLD_RECHARGE', 'MANUAL'])),
	discounted: z
		.literal(['ANY', 'DISCOUNTED_ONLY', 'UNDISCOUNTED_ONLY'])
		.optional(),
});
const inputAddSpendTrackersItem320 = z.strictObject({
	alias: z.string(),
	credit_type_id: z.uuid(),
	reset_frequency: z.literal(['BILLING_PERIOD']),
	applicable_spend_specifiers: z.array(inputApplicableSpendSpecifiersItem319),
});
const inputAddCreditTypeConversionOverridesItem321 = z.strictObject({
	custom_credit_type_id: z.uuid(),
	fiat_per_custom_credit: z.number().min(0).nullable(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
});
const inputSubscriptionRate322 = z.strictObject({
	billing_frequency: inputBillingFrequency156,
	product_id: z.uuid(),
});
const inputProration323 = z.strictObject({
	is_prorated: z.boolean().optional(),
	invoice_behavior: responseInvoiceBehavior259.optional(),
	rounding: inputAccess314.optional(),
});
const inputSeatConfig324 = z.strictObject({
	seat_group_key: z.string(),
	initial_seat_ids: z.array(z.string()),
	initial_unassigned_seats: z.number().optional(),
	add_seat_policy: responseAddSeatPolicy264.optional(),
});
const inputInvoicePlacement325 = z.literal([
	'ON_SCHEDULED_INVOICE',
	'ON_USAGE_INVOICE',
	'on_scheduled_invoice',
	'on_usage_invoice',
]);
const inputBillingCycleConfig326 = z.strictObject({
	anchor_date: z.iso.datetime({ offset: true }).optional(),
	invoice_placement: inputInvoicePlacement325.optional(),
});
const inputPaymentGateConfig327 = z.strictObject({
	payment_gate_type: z.literal(['STRIPE', 'stripe']),
	tax_type: z.literal(['NONE', 'STRIPE', 'none', 'stripe']).optional(),
});
const inputAddSubscriptionsItem328 = z.strictObject({
	subscription_rate: inputSubscriptionRate322,
	name: z.string().optional(),
	description: z.string().optional(),
	collection_schedule: z.literal(['ADVANCE', 'ARREARS', 'advance', 'arrears']),
	proration: inputProration323,
	initial_quantity: z.number().optional(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
	temporary_id: z.string().optional(),
	quantity_management_mode: responseQuantityManagementMode263.optional(),
	seat_config: inputSeatConfig324.optional(),
	billing_cycle_config: inputBillingCycleConfig326.optional(),
	payment_gate_config: inputPaymentGateConfig327.optional(),
});
const inputCommit329 = z.strictObject({
	product_id: z.string(),
	name: z.string().optional(),
	description: z.string().optional(),
	priority: z.number().optional(),
});
const inputStripeConfig330 = z.strictObject({
	payment_type: z.literal(['INVOICE', 'PAYMENT_INTENT']),
	invoice_metadata: z.record(z.string(), z.string()).optional(),
});
const inputPrecalculatedTaxConfig331 = z.strictObject({
	tax_amount: z.number(),
	tax_name: z.string().optional(),
});
const inputPaymentGateConfig332 = z.strictObject({
	payment_gate_type: z.literal(['NONE', 'STRIPE', 'EXTERNAL']),
	tax_type: z.literal(['NONE', 'STRIPE', 'ANROK', 'PRECALCULATED']).optional(),
	stripe_config: inputStripeConfig330.optional(),
	precalculated_tax_config: inputPrecalculatedTaxConfig331.optional(),
});
const inputCap333 = z.strictObject({
	spend_tracker_alias: z.string(),
	amount: z.number(),
});
const inputDiscountConfiguration334 = z.strictObject({
	payment_fraction: z.number(),
	cap: inputCap333.optional(),
});
const inputSetSpendThresholdConfiguration335 = z.strictObject({
	is_enabled: z.boolean(),
	threshold_amount: z.number(),
	commit: inputCommit329,
	payment_gate_config: inputPaymentGateConfig332,
	discount_configuration: inputDiscountConfiguration334.optional(),
});
const inputDuration336 = z.strictObject({
	value: z.int(),
	unit: z.literal(['DAYS', 'WEEKS', 'MONTHS', 'YEARS']),
});
const inputCommit337 = z.strictObject({
	product_id: z.string(),
	name: z.string().optional(),
	description: z.string().optional(),
	priority: z.number().optional(),
	duration: inputDuration336.optional(),
	rollover_fraction: z.number().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
});
const inputCustomFieldFiltersItem338 = z.strictObject({
	entity: z.literal(['Commit', 'ContractCredit', 'ContractCreditOrCommit']),
	key: z.string(),
	value: z.string(),
});
const inputExcludeItem339 = z.strictObject({
	custom_field_filters: z.array(inputCustomFieldFiltersItem338),
});
const inputThresholdBalanceSpecifiers340 = z.array(
	z.strictObject({ exclude: z.array(inputExcludeItem339) }),
);
const inputSetPrepaidBalanceThresholdConfiguration341 = z.strictObject({
	is_enabled: z.boolean(),
	threshold_amount: z.number(),
	recharge_to_amount: z.number(),
	custom_credit_type_id: z.uuid().optional(),
	commit: inputCommit337,
	payment_gate_config: inputPaymentGateConfig332,
	discount_configuration: inputDiscountConfiguration334.optional(),
	threshold_balance_specifiers: inputThresholdBalanceSpecifiers340.optional(),
});
const inputSetBillingProviderConfiguration342 = z.strictObject({
	billing_provider_configuration_id: z.uuid().nullable().optional(),
	billing_provider: inputBillingProvider62.optional(),
	delivery_method: z
		.literal(['direct_to_billing_provider', 'aws_sqs', 'aws_sns'])
		.optional(),
});
const inputModifyUsageStatementSchedule343 = z.strictObject({
	billing_anchor_date: z.iso.datetime({ offset: true }).optional(),
});
const inputModifyRecurringCommitsItem344 = z.strictObject({
	anchor_date: z.iso.datetime({ offset: true }),
	template_recurring_commit_id: z.uuid(),
});
const inputModifyRecurringCreditsItem345 = z.strictObject({
	anchor_date: z.iso.datetime({ offset: true }),
	template_recurring_credit_id: z.uuid(),
});
const inputPackageCustomizations346 = z.strictObject({
	modify_subscriptions: z.array(inputModifySubscriptionsItem290).optional(),
	add_overrides: z.array(inputAddOverridesItem297).optional(),
	add_commits: z.array(inputAddCommitsItem308).optional(),
	add_credits: z.array(inputAddCreditsItem309).optional(),
	add_recurring_commits: z.array(inputAddRecurringCommitsItem316).optional(),
	add_recurring_credits: z.array(inputAddRecurringCreditsItem317).optional(),
	add_scheduled_charges: z.array(inputAddScheduledChargesItem318).optional(),
	add_spend_trackers: z.array(inputAddSpendTrackersItem320).optional(),
	add_credit_type_conversion_overrides: z
		.array(inputAddCreditTypeConversionOverridesItem321)
		.optional(),
	add_subscriptions: z.array(inputAddSubscriptionsItem328).optional(),
	set_spend_threshold_configuration:
		inputSetSpendThresholdConfiguration335.optional(),
	set_prepaid_balance_threshold_configuration:
		inputSetPrepaidBalanceThresholdConfiguration341.optional(),
	set_billing_provider_configuration:
		inputSetBillingProviderConfiguration342.optional(),
	modify_usage_statement_schedule:
		inputModifyUsageStatementSchedule343.optional(),
	modify_recurring_commits: z
		.array(inputModifyRecurringCommitsItem344)
		.optional(),
	modify_recurring_credits: z
		.array(inputModifyRecurringCreditsItem345)
		.optional(),
});
const inputSubscriptionConfig347 = z.strictObject({
	allocation: z.literal(['INDIVIDUAL', 'POOLED']).optional(),
	apply_seat_increase_config: z.strictObject({ is_prorated: z.boolean() }),
	access_policy: responseAccessPolicy171.optional(),
	subscription_id: z.string(),
});
const inputRecurringCommitsItem348 = z.strictObject({
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_amount: inputAccessAmount310,
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	netsuite_sales_order_id: z.string().optional(),
	temporary_id: z.string().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	anchor_date: z.iso.datetime({ offset: true }).optional(),
	commit_duration: inputCommitDuration311,
	recurrence_frequency: responseRecurrenceFrequency205.optional(),
	proration: responseProration206.optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
	subscription_config: inputSubscriptionConfig347.optional(),
	invoice_amount: inputInvoiceAmount313.optional(),
	proration_rounding: inputProrationRounding315.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputRecurringCreditsItem349 = z.strictObject({
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_amount: inputAccessAmount310,
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	netsuite_sales_order_id: z.string().optional(),
	temporary_id: z.string().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	anchor_date: z.iso.datetime({ offset: true }).optional(),
	commit_duration: inputCommitDuration311,
	recurrence_frequency: responseRecurrenceFrequency205.optional(),
	proration: responseProration206.optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
	subscription_config: inputSubscriptionConfig347.optional(),
	proration_rounding: z
		.strictObject({ access: inputAccess314.optional() })
		.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputMultiplierOverridePrioritization350 = z.literal([
	'LOWEST_MULTIPLIER',
	'lowest_multiplier',
	'EXPLICIT',
	'explicit',
]);
const inputOverrideSpecifiersItem351 = z.strictObject({
	commit_ids: z.array(z.string()).optional(),
	recurring_commit_ids: z.array(z.string()).optional(),
	any_commit_or_credit_ids: z.array(z.string()).optional(),
	product_id: z.uuid().optional(),
	product_tags: z.array(z.string()).optional(),
	pricing_group_values: z.record(z.string(), z.string()).optional(),
	presentation_group_values: z.record(z.string(), z.string()).optional(),
	billing_frequency: inputBillingFrequency294.optional(),
	exclude: inputExclude295.optional(),
});
const inputOverridesItem352 = z.strictObject({
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	entitled: z.boolean().optional(),
	type: inputType291.optional(),
	multiplier: z.number().optional(),
	priority: z.number().optional(),
	overwrite_rate: inputOverwriteRate292.optional(),
	product_id: z.uuid().optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	tiers: z.array(inputTiersItem293).optional(),
	is_commit_specific: z.boolean().optional(),
	target: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	override_specifiers: z.array(inputOverrideSpecifiersItem351).optional(),
});
const inputProfessionalServicesItem353 = z.strictObject({
	description: z.string().optional(),
	product_id: z.uuid(),
	netsuite_sales_order_id: z.string().optional(),
	unit_price: z.number(),
	quantity: z.number(),
	max_amount: z.number(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputAwsOptions354 = z.strictObject({
	aws_account_number: z.string().optional(),
	aws_payer_reference_id: z.string().optional(),
	aws_offer_id: z.string().optional(),
});
const inputGcpOptions355 = z.strictObject({
	gcp_account_id: z.string().optional(),
	gcp_offer_id: z.string().optional(),
});
const inputResellerRoyaltiesItem356 = z.strictObject({
	reseller_type: z.literal([
		'AWS',
		'AWS_PRO_SERVICE',
		'GCP',
		'GCP_PRO_SERVICE',
	]),
	fraction: z.number(),
	netsuite_reseller_id: z.string(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	reseller_contract_value: z.number().optional(),
	aws_options: inputAwsOptions354.optional(),
	gcp_options: inputGcpOptions355.optional(),
});
const inputFutureInvoiceBehavior357 = z.strictObject({
	trueup: z
		.literal(['remove', 'as_is', 'REMOVE', 'AS_IS'])
		.nullable()
		.optional(),
});
const inputTransition358 = z.strictObject({
	type: z.literal(['RENEWAL', 'renewal']),
	from_contract_id: z.uuid(),
	future_invoice_behavior: inputFutureInvoiceBehavior357.optional(),
});
const inputUsageFilter359 = z.strictObject({
	group_key: z.string(),
	group_values: z.array(z.string()),
	starting_at: z.iso.datetime({ offset: true }).optional(),
});
const inputDay360 = z.literal([
	'FIRST_OF_MONTH',
	'first_of_month',
	'CONTRACT_START',
	'contract_start',
	'CUSTOM_DATE',
	'custom_date',
]);
const inputUsageStatementSchedule361 = z.strictObject({
	frequency: responseFrequency228,
	day: inputDay360.optional(),
	billing_anchor_date: z.iso.datetime({ offset: true }).optional(),
	invoice_generation_starting_at: z.iso.datetime({ offset: true }).optional(),
});
const inputBillingProviderConfiguration362 = z.strictObject({
	billing_provider_configuration_id: z.uuid().optional(),
	billing_provider: inputBillingProvider62.optional(),
	delivery_method: z
		.literal(['direct_to_billing_provider', 'aws_sqs', 'aws_sns'])
		.optional(),
});
const inputRevenueSystemConfiguration363 = z.strictObject({
	revenue_system_configuration_id: z.uuid().optional(),
	provider: z.literal(['netsuite']).optional(),
	delivery_method: z.literal(['direct_to_billing_provider']).optional(),
});
const inputParentBehavior364 = z.strictObject({
	invoice_consolidation_type: z
		.literal(['CONCATENATE', 'NONE', 'concatenate', 'none'])
		.optional(),
});
const inputHierarchyConfiguration365 = z.strictObject({
	parent: z
		.strictObject({ contract_id: z.uuid(), customer_id: z.uuid() })
		.optional(),
	payer: z.literal(['SELF', 'PARENT', 'self', 'parent']).optional(),
	usage_statement_behavior: z
		.literal(['CONSOLIDATE', 'SEPARATE', 'consolidate', 'separate'])
		.optional(),
	parent_behavior: inputParentBehavior364.optional(),
});
const inputCreateContractV1Body366 = z.strictObject({
	customer_id: z.uuid(),
	package_id: z.uuid().optional(),
	package_alias: z.string().optional(),
	package_customizations: inputPackageCustomizations346.optional(),
	name: z.string().optional(),
	uniqueness_key: z.string().min(1).max(128).optional(),
	netsuite_sales_order_id: z.string().optional(),
	salesforce_opportunity_id: z.string().optional(),
	net_payment_terms_days: z.number().optional(),
	rate_card_id: z.uuid().optional(),
	rate_card_alias: z.string().optional(),
	total_contract_value: z.number().optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	allow_subhour_alignment: z.boolean().optional(),
	commits: z.array(inputAddCommitsItem308).optional(),
	credits: z.array(inputAddCreditsItem309).optional(),
	recurring_commits: z.array(inputRecurringCommitsItem348).optional(),
	recurring_credits: z.array(inputRecurringCreditsItem349).optional(),
	multiplier_override_prioritization:
		inputMultiplierOverridePrioritization350.optional(),
	overrides: z.array(inputOverridesItem352).optional(),
	discounts: z.array(inputAddScheduledChargesItem318).optional(),
	professional_services: z.array(inputProfessionalServicesItem353).optional(),
	reseller_royalties: z.array(inputResellerRoyaltiesItem356).optional(),
	scheduled_charges: z.array(inputAddScheduledChargesItem318).optional(),
	scheduled_charges_on_usage_invoices: z.literal(['ALL']).optional(),
	transition: inputTransition358.optional(),
	usage_filter: inputUsageFilter359.optional(),
	usage_statement_schedule: inputUsageStatementSchedule361.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
	billing_provider_configuration:
		inputBillingProviderConfiguration362.optional(),
	revenue_system_configuration: inputRevenueSystemConfiguration363.optional(),
	spend_threshold_configuration:
		inputSetSpendThresholdConfiguration335.optional(),
	prepaid_balance_threshold_configuration:
		inputSetPrepaidBalanceThresholdConfiguration341.optional(),
	spend_trackers: z.array(inputAddSpendTrackersItem320).optional(),
	credit_type_conversion_overrides: z
		.array(inputAddCreditTypeConversionOverridesItem321)
		.optional(),
	subscriptions: z.array(inputAddSubscriptionsItem328).optional(),
	hierarchy_configuration: inputHierarchyConfiguration365.optional(),
	stripe_metadata: z.strictObject({ subscription_id: z.string() }).optional(),
});
const responseUsageFilterItem367 = responseObject({
	group_key: z.string(),
	group_values: z.array(z.string()),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
});
const responseSegmentsItem368 = responseObject({
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	fiat_per_custom_credit: z.number().nullable(),
});
const responseCreditTypeConversionSchedulesItem369 = responseObject({
	custom_credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}),
	segments: z.array(responseSegmentsItem368),
});
const responseContract370 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	created_at: z.string(),
	created_by: z.string(),
	name: z.string().nullish(),
	package_id: z.string().nullish(),
	uniqueness_key: z.string().nullish(),
	rate_card_id: z.string().nullish(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	net_payment_terms_days: z.number().nullish(),
	multiplier_override_prioritization:
		inputMultiplierOverridePrioritization350.nullish(),
	scheduled_charges_on_usage_invoices: z.literal(['ALL']).nullish(),
	usage_statement_schedule: responseUsageStatementSchedule229,
	usage_filter: z.array(responseUsageFilterItem367),
	commits: z.array(responseCommitsItem192),
	credits: z.array(responseCreditsItem202).nullish(),
	has_more: responseObject({
		commits: z.boolean(),
		credits: z.boolean(),
	}).nullish(),
	recurring_commits: z.array(responseRecurringCommitsItem212).nullish(),
	recurring_credits: z.array(responseRecurringCreditsItem214).nullish(),
	overrides: z.array(responseOverridesItem218),
	scheduled_charges: z.array(responseScheduledChargesItem221),
	transitions: z.array(responseTransitionsItem222),
	subscriptions: z.array(responseSubscriptionsItem269).nullish(),
	customer_billing_provider_configuration: responseDataItem104.nullish(),
	spend_threshold_configuration:
		responseSpendThresholdConfiguration235.nullish(),
	prepaid_balance_threshold_configuration:
		responsePrepaidBalanceThresholdConfiguration240.nullish(),
	credit_type_conversion_schedules: z
		.array(responseCreditTypeConversionSchedulesItem369)
		.nullish(),
	hierarchy_configuration: responseHierarchyConfiguration248.nullish(),
});
const responseData371 = responseObject({
	id: z.string().min(1),
	contract: responseContract370.nullish(),
});
const args71 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateContractV1Body366.optional(),
});
const result71 = responseObject({ data: responseData371 });
const inputResellerRoyaltiesItem372 = z.strictObject({
	reseller_type: z.literal([
		'AWS',
		'AWS_PRO_SERVICE',
		'GCP',
		'GCP_PRO_SERVICE',
	]),
	fraction: z.number().optional(),
	netsuite_reseller_id: z.string().optional(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	ending_before: z.iso.datetime({ offset: true }).nullable().optional(),
	reseller_contract_value: z.number().optional(),
	aws_options: inputAwsOptions354.optional(),
	gcp_options: inputGcpOptions355.optional(),
});
const inputAmendContractV1Body373 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	netsuite_sales_order_id: z.string().optional(),
	salesforce_opportunity_id: z.string().optional(),
	total_contract_value: z.number().optional(),
	starting_at: z.iso.datetime({ offset: true }),
	commits: z.array(inputAddCommitsItem308).optional(),
	credits: z.array(inputAddCreditsItem309).optional(),
	overrides: z.array(inputOverridesItem352).optional(),
	discounts: z.array(inputAddScheduledChargesItem318).optional(),
	professional_services: z.array(inputProfessionalServicesItem353).optional(),
	reseller_royalties: z.array(inputResellerRoyaltiesItem372).optional(),
	scheduled_charges: z.array(inputAddScheduledChargesItem318).optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const args72 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputAmendContractV1Body373.optional(),
});
const inputArchiveContractV1Body374 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	void_invoices: z.boolean(),
});
const args73 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputArchiveContractV1Body374.optional(),
});
const inputActivateDraftContractV1Body375 = z.strictObject({
	customer_id: z.uuid(),
	draft_contract_id: z.uuid(),
});
const args74 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputActivateDraftContractV1Body375.optional(),
});
const inputSetUsageFilterV1Body376 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	group_key: z.string(),
	group_values: z.array(z.string()),
	starting_at: z.iso.datetime({ offset: true }),
});
const args75 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSetUsageFilterV1Body376.optional(),
});
const inputAddManualBalanceLedgerEntryV1Body377 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid().optional(),
	id: z.uuid(),
	segment_id: z.uuid(),
	amount: z.number(),
	per_group_amounts: z.record(z.string(), z.number()).optional(),
	reason: z.string(),
	timestamp: z.iso.datetime({ offset: true }).optional(),
	uniqueness_key: z.string().min(1).max(128).optional(),
});
const args76 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputAddManualBalanceLedgerEntryV1Body377.optional(),
});
const inputUpdateInvoiceIssueDateV1Body378 = z.strictObject({
	invoice_id: z.uuid(),
	issue_date: z.iso.datetime({ offset: true }),
});
const args77 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateInvoiceIssueDateV1Body378.optional(),
});
const inputUpdateContractEndDateV1Body379 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	allow_ending_before_finalized_invoice: z.boolean().optional(),
	allow_subhour_alignment: z.boolean().optional(),
});
const args78 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateContractEndDateV1Body379.optional(),
});
const inputGetContractRateScheduleV1Body380 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	at: z.iso.datetime({ offset: true }).optional(),
	selectors: z.array(inputSelectorsItem146).optional(),
});
const responseDataItem381 = responseObject({
	rate_card_id: z.string(),
	product_id: z.string(),
	product_name: z.string(),
	product_tags: z.array(z.string()),
	product_custom_fields: z.record(z.string(), z.string()),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	entitled: z.boolean(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	list_rate: responseListPrice73,
	override_rate: responseListPrice73.nullish(),
	commit_rate: responseCommitRate142.nullish(),
	billing_frequency: responseBillingFrequency143.nullish(),
});
const responseGetContractRateScheduleV1Result382 = responseObject({
	next_page: z.string().nullable().nullish(),
	data: z.array(responseDataItem381),
});
const args79 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetContractRateScheduleV1Body380.optional(),
});
const inputGetSubscriptionQuantityHistoryV1Body383 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	subscription_id: z.uuid(),
});
const responseDataItem384 = responseObject({
	quantity: z.number(),
	total: z.number(),
	unit_price: z.number(),
});
const responseHistoryItem385 = responseObject({
	starting_at: z.string(),
	data: z.array(responseDataItem384),
});
const responseData386 = responseObject({
	subscription_id: z.string().nullish(),
	fiat_credit_type_id: z.string().nullish(),
	custom_credit_type_id: z.string().nullish(),
	history: z.array(responseHistoryItem385).nullish(),
});
const args80 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetSubscriptionQuantityHistoryV1Body383.optional(),
});
const result80 = responseObject({ data: responseData386 });
const inputGetSubscriptionSeatsHistoryV1Body387 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	subscription_id: z.uuid(),
	limit: z.int().nullable().optional(),
	cursor: z.string().nullable().optional(),
	covering_date: z.iso.datetime({ offset: true }).nullable().optional(),
	starting_at: z.iso.datetime({ offset: true }).nullable().optional(),
	ending_before: z.iso.datetime({ offset: true }).nullable().optional(),
});
const responseDataItem388 = responseObject({
	starting_at: z.string(),
	ending_before: z.string().nullable(),
	total_quantity: z.int(),
	assigned_seat_ids: z.array(z.string()),
});
const responseGetSubscriptionSeatsHistoryV1Result389 = responseObject({
	data: z.array(responseDataItem388),
	next_page: z.string().nullable(),
});
const args81 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetSubscriptionSeatsHistoryV1Body387.optional(),
});
const responseExternalInvoice390 = responseObject({
	invoice_id: z.string().nullish(),
	external_status: responseExternalStatus79,
	billing_provider_error: z.string().nullish(),
}).nullable();
const responseLatestCycleInvoice391 = responseObject({
	id: z.string().min(1),
	start_timestamp: z.string(),
	end_timestamp: z.string(),
	quantity: z.number(),
	external_invoice: responseExternalInvoice390,
}).nullable();
const responseOpenInvoicesItem392 = responseObject({
	id: z.string().min(1),
	start_timestamp: z.string(),
	end_timestamp: z.string(),
	quantity: z.number(),
	reason: z.literal(['subscription_cycle', 'subscription_quantity_update']),
	external_invoice: responseExternalInvoice390,
});
const responseData393 = responseObject({
	id: z.string().min(1),
	status: responseStatus267,
	paid_quantity: z.number(),
	latest_cycle_invoice: responseLatestCycleInvoice391,
	open_invoices: z.array(responseOpenInvoicesItem392),
});
const args82 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetSubscriptionQuantityHistoryV1Body383,
});
const result82 = responseObject({ data: responseData393 });
const inputListCustomerCommitsV1Body394 = z.strictObject({
	customer_id: z.uuid(),
	commit_id: z.uuid().optional(),
	access_type: z.literal(['SPEND', 'spend', 'QUANTITY', 'quantity']).optional(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	effective_before: z.iso.datetime({ offset: true }).optional(),
	include_contract_commits: z.boolean().optional(),
	include_archived: z.boolean().optional(),
	include_ledgers: z.boolean().optional(),
	include_balance: z.boolean().optional(),
	next_page: z.string().optional(),
	limit: z.int().min(1).max(25).optional(),
});
const responseListCustomerCommitsV1Result395 = responseObject({
	data: z.array(responseCommitsItem192),
	next_page: z.string().nullable(),
});
const args83 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListCustomerCommitsV1Body394.optional(),
});
const inputCreateCustomerCommitV1Body396 = z.strictObject({
	customer_id: z.uuid(),
	type: z.literal(['PREPAID', 'prepaid', 'POSTPAID', 'postpaid']),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	name: z.string().min(1).optional(),
	description: z.string().optional(),
	priority: z.number(),
	product_id: z.uuid(),
	access_schedule: inputAccessSchedule299,
	invoice_schedule: inputInvoiceSchedule304.optional(),
	invoice_contract_id: z.uuid().optional(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	applicable_contract_ids: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	netsuite_sales_order_id: z.string().optional(),
	salesforce_opportunity_id: z.string().optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
	uniqueness_key: z.string().min(1).max(128).optional(),
});
const args84 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCustomerCommitV1Body396.optional(),
});
const inputUpdateCommitEndDateV1Body397 = z.strictObject({
	customer_id: z.uuid(),
	commit_id: z.uuid(),
	access_ending_before: z.iso.datetime({ offset: true }).optional(),
	invoices_ending_before: z.iso.datetime({ offset: true }).optional(),
});
const args85 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateCommitEndDateV1Body397.optional(),
});
const inputReleaseExternalPaymentGateThresholdCommitV1Body398 = z.strictObject({
	workflow_id: z.uuid(),
	outcome: z.literal(['paid', 'PAID', 'failed', 'FAILED']),
});
const args86 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputReleaseExternalPaymentGateThresholdCommitV1Body398.optional(),
});
const inputDisableCommitTrueupV1Body399 = z.strictObject({
	customer_id: z.uuid(),
	commit_id: z.uuid(),
	contract_id: z.uuid(),
	amendment_id: z.uuid().optional(),
});
const args87 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputDisableCommitTrueupV1Body399.optional(),
});
const inputListCustomerCreditsV1Body400 = z.strictObject({
	customer_id: z.uuid(),
	credit_id: z.uuid().optional(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	effective_before: z.iso.datetime({ offset: true }).optional(),
	include_contract_credits: z.boolean().optional(),
	include_archived: z.boolean().optional(),
	include_ledgers: z.boolean().optional(),
	include_balance: z.boolean().optional(),
	next_page: z.string().optional(),
	limit: z.int().min(1).max(25).optional(),
});
const responseListCustomerCreditsV1Result401 = responseObject({
	data: z.array(responseCreditsItem202),
	next_page: z.string().nullable(),
});
const args88 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListCustomerCreditsV1Body400.optional(),
});
const inputCreateCustomerCreditV1Body402 = z.strictObject({
	customer_id: z.uuid(),
	name: z.string().min(1).optional(),
	description: z.string().optional(),
	priority: z.number(),
	product_id: z.uuid(),
	access_schedule: inputAccessSchedule299,
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	applicable_contract_ids: z.array(z.string()).optional(),
	netsuite_sales_order_id: z.string().optional(),
	salesforce_opportunity_id: z.string().optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	uniqueness_key: z.string().min(1).max(128).optional(),
});
const args89 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCustomerCreditV1Body402.optional(),
});
const inputUpdateCreditEndDateV1Body403 = z.strictObject({
	customer_id: z.uuid(),
	credit_id: z.uuid(),
	access_ending_before: z.iso.datetime({ offset: true }),
});
const args90 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateCreditEndDateV1Body403.optional(),
});
const inputListHistoricalBalancesV1Body404 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid().optional(),
	id: z.uuid().optional(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	effective_before: z.iso.datetime({ offset: true }).optional(),
	moved_to_history_after: z.iso.datetime({ offset: true }).optional(),
	moved_to_history_before: z.iso.datetime({ offset: true }).optional(),
	include_ledgers: z.boolean().optional(),
	next_page: z.string().optional(),
	limit: z.int().min(1).max(25).optional(),
});
const responseDataItem405 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	type: z.literal(['PREPAID', 'POSTPAID']),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	cost_basis: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	invoice_schedule: responseInvoiceSchedule170.nullish(),
	invoice_contract: responseObject({ id: z.string().min(1) }).nullish(),
	recurring_commit_id: z.string().nullish(),
	subscription_config: responseSubscriptionConfig172.nullish(),
	rolled_over_from: responseObject({
		commit_id: z.string(),
		contract_id: z.string(),
	}).nullish(),
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	applicable_contract_ids: z.array(z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	amount: z.number().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	ledger: z.array(responseLedgerItem189).nullish(),
	balance: z.number(),
	uniqueness_key: z.string().nullish(),
	archived_at: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	spend_tracker_attributes: responseObject({
		counts_as_discounted: z.boolean(),
	}).nullish(),
	created_at: z.string(),
	created_by: z.string().nullish(),
	moved_to_history_at: z.string(),
});
const responseDataItem406 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	type: z.literal(['CREDIT']),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	description: z.string().nullish(),
	recurring_credit_id: z.string().nullish(),
	subscription_config: responseSubscriptionConfig172.nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	applicable_contract_ids: z.array(z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	ledger: z.array(responseLedgerItem201).nullish(),
	balance: z.number(),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	uniqueness_key: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	rolled_over_from: responseObject({
		credit_id: z.string(),
		contract_id: z.string(),
	}).nullish(),
	created_at: z.string().nullish(),
	created_by: z.string().nullish(),
	moved_to_history_at: z.string(),
});
const responseListHistoricalBalancesV1Result407 = responseObject({
	data: z.array(z.union([responseDataItem405, responseDataItem406])),
	next_page: z.string().nullable(),
});
const args91 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListHistoricalBalancesV1Body404.optional(),
});
const inputListCustomerBalancesV1Body408 = z.strictObject({
	customer_id: z.uuid(),
	id: z.uuid().optional(),
	access_type: z.literal(['SPEND', 'spend', 'QUANTITY', 'quantity']).optional(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	effective_before: z.iso.datetime({ offset: true }).optional(),
	include_contract_balances: z.boolean().optional(),
	include_archived: z.boolean().optional(),
	include_ledgers: z.boolean().optional(),
	include_balance: z.boolean().optional(),
	next_page: z.string().optional(),
	limit: z.int().min(1).max(25).optional(),
	exclude_zero_balances: z.boolean().optional(),
	webhook_notification_id: z.string().optional(),
});
const responseData409 = z.array(
	z.union([responseCommitsItem192, responseCreditsItem202]),
);
const responseListCustomerBalancesV1Result410 = responseObject({
	data: responseData409,
	next_page: z.string().nullable(),
});
const args92 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListCustomerBalancesV1Body408.optional(),
});
const inputBalanceTypes411 = z.array(
	z.literal(['PREPAID_COMMIT', 'POSTPAID_COMMIT', 'CREDIT']),
);
const inputFiltersItem412 = z.strictObject({
	balance_types: inputBalanceTypes411.optional(),
	ids: z.array(z.uuid()).optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputGetNetBalanceV1Body413 = z.strictObject({
	customer_id: z.uuid(),
	credit_type_id: z.uuid().optional(),
	access_type: z.literal(['SPEND', 'spend', 'QUANTITY', 'quantity']).optional(),
	filters: z.array(inputFiltersItem412).optional(),
	invoice_inclusion_mode: z
		.literal(['FINALIZED', 'FINALIZED_AND_DRAFT'])
		.optional(),
});
const responseGetNetBalanceV1Result414 = responseObject({
	data: responseObject({ balance: z.number(), credit_type_id: z.string() }),
});
const args93 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetNetBalanceV1Body413.optional(),
});
const inputListSeatBalancesV1Body415 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	subscription_ids: z.array(z.uuid()).optional(),
	seat_ids: z.array(z.string()).optional(),
	skip_missing_seat_ids: z.boolean().optional(),
	include_credits_and_commits: z.boolean().optional(),
	include_ledgers: z.boolean().optional(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	effective_before: z.iso.datetime({ offset: true }).optional(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
	limit: z.int().optional(),
	cursor: z.string().optional(),
});
const responseBalancesItem416 = responseObject({
	access_type: z.literal(['SPEND', 'QUANTITY']).nullish(),
	credit_type_id: z.string(),
	balance: z.number(),
	starting_balance: z.number(),
});
const responseType417 = z.literal([
	'PREPAID_COMMIT_SEGMENT_START',
	'PREPAID_COMMIT_AUTOMATED_INVOICE_DEDUCTION',
	'PREPAID_COMMIT_ROLLOVER',
	'PREPAID_COMMIT_EXPIRATION',
	'PREPAID_COMMIT_CANCELED',
	'PREPAID_COMMIT_CREDITED',
	'PREPAID_COMMIT_MANUAL',
	'PREPAID_COMMIT_SEAT_BASED_ADJUSTMENT',
]);
const responseLedgerEntriesItem418 = responseObject({
	type: responseType417,
	amount: z.number(),
	timestamp: z.string(),
});
const responseCommitsItem419 = responseObject({
	id: z.string().min(1),
	access_type: z.literal(['SPEND', 'QUANTITY']).nullish(),
	credit_type_id: z.string().nullish(),
	balance: z.number(),
	start_date: z.string(),
	end_date: z.string().nullable().nullish(),
	ledger_entries: z.array(responseLedgerEntriesItem418).nullish(),
});
const responseType420 = z.literal([
	'CREDIT_SEGMENT_START',
	'CREDIT_AUTOMATED_INVOICE_DEDUCTION',
	'CREDIT_EXPIRATION',
	'CREDIT_CANCELED',
	'CREDIT_CREDITED',
	'CREDIT_MANUAL',
	'CREDIT_SEAT_BASED_ADJUSTMENT',
	'CREDIT_ROLLOVER',
]);
const responseLedgerEntriesItem421 = responseObject({
	type: responseType420,
	amount: z.number(),
	timestamp: z.string(),
});
const responseCreditsItem422 = responseObject({
	id: z.string().min(1),
	access_type: z.literal(['SPEND', 'QUANTITY']).nullish(),
	credit_type_id: z.string().nullish(),
	balance: z.number(),
	start_date: z.string(),
	end_date: z.string().nullable().nullish(),
	ledger_entries: z.array(responseLedgerEntriesItem421).nullish(),
});
const responseDataItem423 = responseObject({
	seat_id: z.string(),
	balances: z.array(responseBalancesItem416),
	commits: z.array(responseCommitsItem419).nullable().nullish(),
	credits: z.array(responseCreditsItem422).nullish(),
});
const responsePagination424 = responseObject({
	seats_included: z.number(),
	seats_available_for_next_page: z.number(),
	next_page: z.string().nullable().nullish(),
});
const responseListSeatBalancesV1Result425 = responseObject({
	data: z.array(responseDataItem423),
	pagination: responsePagination424,
});
const args94 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListSeatBalancesV1Body415.optional(),
});
const inputLineItemsItem426 = z.strictObject({
	professional_service_id: z.uuid(),
	amendment_id: z.uuid().optional(),
	unit_price: z.number().optional(),
	quantity: z.number().optional(),
	amount: z.number().optional(),
	netsuite_invoice_billing_start: z.iso.datetime({ offset: true }).optional(),
	netsuite_invoice_billing_end: z.iso.datetime({ offset: true }).optional(),
	metadata: z.string().optional(),
});
const inputScheduleProServicesInvoiceV1Body427 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	issued_at: z.iso.datetime({ offset: true }),
	netsuite_invoice_header_start: z.iso.datetime({ offset: true }).optional(),
	netsuite_invoice_header_end: z.iso.datetime({ offset: true }).optional(),
	line_items: z.array(inputLineItemsItem426),
});
const args95 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputScheduleProServicesInvoiceV1Body427.optional(),
});
const inputSubtotalsWithQuantityItem428 = z.strictObject({
	inclusive_start_date: z.iso.datetime({ offset: true }),
	exclusive_end_date: z.iso.datetime({ offset: true }),
	quantity: z.number(),
});
const inputUsageLineItemsItem429 = z.strictObject({
	product_id: z.uuid(),
	inclusive_start_date: z.iso.datetime({ offset: true }),
	exclusive_end_date: z.iso.datetime({ offset: true }),
	quantity: z.number().optional(),
	pricing_group_values: z.record(z.string(), z.string()).optional(),
	presentation_group_values: z.record(z.string(), z.string()).optional(),
	subtotals_with_quantity: z
		.array(inputSubtotalsWithQuantityItem428)
		.optional(),
});
const inputInvoicesItem430 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	credit_type_id: z.uuid(),
	inclusive_start_date: z.iso.datetime({ offset: true }),
	exclusive_end_date: z.iso.datetime({ offset: true }),
	issue_date: z.iso.datetime({ offset: true }),
	breakdown_granularity: z
		.literal(['hour', 'day', 'HOUR', 'DAY', 'Hour', 'Day'])
		.optional(),
	usage_line_items: z.array(inputUsageLineItemsItem429),
	billable_status: z.literal(['billable', 'unbillable']).optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputCreateHistoricalContractUsageInvoicesV1Body431 = z.strictObject({
	invoices: z.array(inputInvoicesItem430),
	preview: z.boolean(),
});
const args96 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateHistoricalContractUsageInvoicesV1Body431.optional(),
});
const inputCustomer432 = z.strictObject({
	ingest_aliases: z.array(z.string().min(1).max(128)).max(2000).optional(),
	name: z.string(),
	customer_billing_provider_configurations: z
		.array(inputCustomerBillingProviderConfigurationsItem64)
		.optional(),
	customer_revenue_system_configurations: z
		.array(inputCustomerRevenueSystemConfigurationsItem65)
		.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputContract433 = z.strictObject({
	name: z.string().optional(),
	uniqueness_key: z.string().min(1).max(128).optional(),
	netsuite_sales_order_id: z.string().optional(),
	salesforce_opportunity_id: z.string().optional(),
	net_payment_terms_days: z.number().optional(),
	rate_card_id: z.uuid().optional(),
	rate_card_alias: z.string().optional(),
	total_contract_value: z.number().optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	commits: z.array(inputAddCommitsItem308).optional(),
	credits: z.array(inputAddCreditsItem309).optional(),
	recurring_commits: z.array(inputRecurringCommitsItem348).optional(),
	recurring_credits: z.array(inputRecurringCreditsItem349).optional(),
	multiplier_override_prioritization:
		inputMultiplierOverridePrioritization350.optional(),
	overrides: z.array(inputOverridesItem352).optional(),
	discounts: z.array(inputAddScheduledChargesItem318).optional(),
	reseller_royalties: z.array(inputResellerRoyaltiesItem356).optional(),
	professional_services: z.array(inputProfessionalServicesItem353).optional(),
	scheduled_charges: z.array(inputAddScheduledChargesItem318).optional(),
	scheduled_charges_on_usage_invoices: z.literal(['ALL']).optional(),
	usage_filter: inputUsageFilter359.optional(),
	usage_statement_schedule: inputUsageStatementSchedule361.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
	billing_provider_configuration:
		inputBillingProviderConfiguration362.optional(),
	revenue_system_configuration: inputRevenueSystemConfiguration363.optional(),
	spend_threshold_configuration:
		inputSetSpendThresholdConfiguration335.optional(),
	prepaid_balance_threshold_configuration:
		inputSetPrepaidBalanceThresholdConfiguration341.optional(),
	spend_trackers: z.array(inputAddSpendTrackersItem320).optional(),
	credit_type_conversion_overrides: z
		.array(inputAddCreditTypeConversionOverridesItem321)
		.optional(),
	subscriptions: z.array(inputAddSubscriptionsItem328).optional(),
	hierarchy_configuration: inputHierarchyConfiguration365.optional(),
});
const inputCreateCustomerWithContractV1Body434 = z.strictObject({
	customer: inputCustomer432,
	contract: inputContract433,
});
const responseData435 = responseObject({
	customer_id: z.string(),
	ingest_aliases: z.array(z.string()),
	customer_name: z.string(),
	contract_id: z.string(),
});
const args97 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCustomerWithContractV1Body434.optional(),
});
const result97 = responseObject({ data: responseData435 });
const inputGetCustomerNamedScheduleV1Body436 = z.strictObject({
	customer_id: z.uuid(),
	schedule_name: z.string(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
});
const responseDataItem437 = responseObject({
	value: z.json(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
});
const args98 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetCustomerNamedScheduleV1Body436.optional(),
});
const result98 = responseObject({ data: z.array(responseDataItem437) });
const inputUpdateCustomerNamedScheduleV1Body438 = z.strictObject({
	customer_id: z.uuid(),
	schedule_name: z.string(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	value: z.json(),
});
const args99 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateCustomerNamedScheduleV1Body438.optional(),
});
const inputGetContractNamedScheduleV1Body439 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	schedule_name: z.string(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
	properties: z.record(z.string(), z.string()).optional(),
});
const args100 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetContractNamedScheduleV1Body439.optional(),
});
const inputListContractsNamedSchedulesV1Body440 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid().optional(),
	schedule_name: z.string().optional(),
	properties: z.record(z.string(), z.string()).optional(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
	limit: z.int().optional(),
	next_page: z.string().optional(),
});
const responseDataItem441 = responseObject({
	contract_id: z.string(),
	schedule_name: z.string(),
	properties: z.record(z.string(), z.string()).nullish(),
	segments: z.array(responseDataItem437),
});
const responseListContractsNamedSchedulesV1Result442 = responseObject({
	data: z.array(responseDataItem441),
	next_page: z.string().nullable(),
});
const args101 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListContractsNamedSchedulesV1Body440.optional(),
});
const inputUpdateContractNamedScheduleV1Body443 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	schedule_name: z.string(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	value: z.json(),
	properties: z.record(z.string(), z.string()).optional(),
});
const args102 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateContractNamedScheduleV1Body443.optional(),
});
const inputGetRateCardNamedScheduleV1Body444 = z.strictObject({
	rate_card_id: z.uuid(),
	schedule_name: z.string(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
});
const args103 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetRateCardNamedScheduleV1Body444.optional(),
});
const inputUpdateRateCardNamedScheduleV1Body445 = z.strictObject({
	rate_card_id: z.uuid(),
	schedule_name: z.string(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	value: z.json(),
});
const args104 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateRateCardNamedScheduleV1Body445.optional(),
});
const inputScheduleItemsItem446 = z.strictObject({
	amount: z.number(),
	starting_at_offset: inputDuration336,
	duration: inputDuration336,
});
const inputAccessSchedule447 = z.strictObject({
	access_type: z.literal(['SPEND', 'spend', 'QUANTITY', 'quantity']).optional(),
	credit_type_id: z.uuid().optional(),
	schedule_items: z.array(inputScheduleItemsItem446),
});
const inputScheduleItemsItem448 = z.strictObject({
	unit_price: z.number().optional(),
	quantity: z.number().optional(),
	date_offset: inputDuration336,
});
const inputInvoiceSchedule449 = z.strictObject({
	quantity_to_fiat_conversion_rate: z.number().optional(),
	credit_type_id: z.uuid().optional(),
	schedule_items: z.array(inputScheduleItemsItem448),
	do_not_invoice: z.boolean().optional(),
});
const inputCommitsItem450 = z.strictObject({
	type: z.literal(['PREPAID', 'prepaid', 'POSTPAID', 'postpaid']),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_schedule: inputAccessSchedule447,
	invoice_schedule: inputInvoiceSchedule449.optional(),
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number().optional(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	temporary_id: z.string().optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputCreditsItem451 = z.strictObject({
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_schedule: inputAccessSchedule447,
	description: z.string().optional(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	priority: z.number().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputAnchorDate452 = z.literal([
	'SUBSCRIPTION_START',
	'FIRST_OF_MONTH',
	'USAGE_STATEMENT_ANCHOR',
	'CUSTOM_DATE',
	'subscription_start',
	'first_of_month',
	'usage_statement_anchor',
	'custom_date',
]);
const inputRecurringCommitsItem453 = z.strictObject({
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_amount: inputAccessAmount310,
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	temporary_id: z.string().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	starting_at_offset: inputDuration336,
	duration: inputDuration336.optional(),
	commit_duration: inputCommitDuration311,
	recurrence_frequency: responseRecurrenceFrequency205.optional(),
	proration: responseProration206.optional(),
	anchor_date: inputAnchorDate452.optional(),
	subscription_config: inputSubscriptionConfig347.optional(),
	invoice_amount: inputInvoiceAmount313.optional(),
	proration_rounding: inputProrationRounding315.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputRecurringCreditsItem454 = z.strictObject({
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_amount: inputAccessAmount310,
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	temporary_id: z.string().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	starting_at_offset: inputDuration336,
	duration: inputDuration336.optional(),
	commit_duration: inputCommitDuration311,
	recurrence_frequency: responseRecurrenceFrequency205.optional(),
	proration: responseProration206.optional(),
	anchor_date: inputAnchorDate452.optional(),
	subscription_config: inputSubscriptionConfig347.optional(),
	proration_rounding: z
		.strictObject({ access: inputAccess314.optional() })
		.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputOverridesItem455 = z.strictObject({
	starting_at_offset: inputDuration336,
	duration: inputDuration336.optional(),
	entitled: z.boolean().optional(),
	type: inputType291.optional(),
	multiplier: z.number().optional(),
	priority: z.number().optional(),
	overwrite_rate: inputOverwriteRate292.optional(),
	override_specifiers: z.array(inputOverrideSpecifiersItem351),
	tiers: z.array(inputTiersItem293).optional(),
	is_commit_specific: z.boolean().optional(),
	target: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
});
const inputSchedule456 = z.strictObject({
	quantity_to_fiat_conversion_rate: z.number().optional(),
	credit_type_id: z.uuid().optional(),
	schedule_items: z.array(inputScheduleItemsItem448),
});
const inputScheduledChargesItem457 = z.strictObject({
	product_id: z.uuid(),
	name: z.string().min(1).optional(),
	schedule: inputSchedule456,
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputUsageStatementSchedule458 = z.strictObject({
	frequency: responseFrequency228,
	day: inputDay360.optional(),
	invoice_generation_starting_at_offset: inputDuration336.optional(),
});
const inputCreditTypeConversionOverridesItem459 = z.strictObject({
	custom_credit_type_id: z.uuid(),
	fiat_per_custom_credit: z.number().min(0).nullable(),
	starting_at_offset: inputDuration336,
	duration: inputDuration336.optional(),
});
const inputSeatConfig460 = z.strictObject({
	seat_group_key: z.string(),
	initial_unassigned_seats: z.number().optional(),
	add_seat_policy: responseAddSeatPolicy264.optional(),
});
const inputBillingCycleAnchor461 = z.literal([
	'SUBSCRIPTION_START',
	'FIRST_OF_MONTH',
	'CUSTOM_DATE',
	'USAGE_STATEMENT_ANCHOR',
	'subscription_start',
	'first_of_month',
	'custom_date',
	'usage_statement_anchor',
]);
const inputBillingCycleConfig462 = z.strictObject({
	invoice_placement: inputInvoicePlacement325.optional(),
	billing_cycle_anchor: inputBillingCycleAnchor461.optional(),
});
const inputSubscriptionsItem463 = z.strictObject({
	subscription_rate: inputSubscriptionRate322,
	name: z.string().optional(),
	description: z.string().optional(),
	subscription_alias: z.string().optional(),
	collection_schedule: z.literal(['ADVANCE', 'ARREARS', 'advance', 'arrears']),
	proration: inputProration323,
	initial_quantity: z.number().optional(),
	starting_at_offset: inputDuration336.optional(),
	duration: inputDuration336.optional(),
	temporary_id: z.string().optional(),
	quantity_management_mode: responseQuantityManagementMode263.optional(),
	seat_config: inputSeatConfig460.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
	billing_cycle_config: inputBillingCycleConfig462.optional(),
	payment_gate_config: inputPaymentGateConfig327.optional(),
});
const inputCreatePackageV1Body464 = z.strictObject({
	name: z.string(),
	contract_name: z.string().optional(),
	uniqueness_key: z.string().min(1).max(128).optional(),
	net_payment_terms_days: z.number().optional(),
	rate_card_id: z.uuid().optional(),
	rate_card_alias: z.string().optional(),
	aliases: z.array(inputAliasesItem153).optional(),
	duration: inputDuration336.optional(),
	commits: z.array(inputCommitsItem450).optional(),
	credits: z.array(inputCreditsItem451).optional(),
	recurring_commits: z.array(inputRecurringCommitsItem453).optional(),
	recurring_credits: z.array(inputRecurringCreditsItem454).optional(),
	multiplier_override_prioritization:
		inputMultiplierOverridePrioritization350.optional(),
	overrides: z.array(inputOverridesItem455).optional(),
	scheduled_charges: z.array(inputScheduledChargesItem457).optional(),
	scheduled_charges_on_usage_invoices: z.literal(['ALL']).optional(),
	usage_statement_schedule: inputUsageStatementSchedule458.optional(),
	billing_provider: inputBillingProvider62.optional(),
	delivery_method: z
		.literal(['direct_to_billing_provider', 'aws_sqs', 'aws_sns'])
		.optional(),
	spend_threshold_configuration:
		inputSetSpendThresholdConfiguration335.optional(),
	prepaid_balance_threshold_configuration:
		inputSetPrepaidBalanceThresholdConfiguration341.optional(),
	spend_trackers: z.array(inputAddSpendTrackersItem320).optional(),
	credit_type_conversion_overrides: z
		.array(inputCreditTypeConversionOverridesItem459)
		.optional(),
	subscriptions: z.array(inputSubscriptionsItem463).optional(),
});
const args105 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreatePackageV1Body464.optional(),
});
const responseScheduleItemsItem465 = responseObject({
	id: z.string().min(1),
	starting_at_offset: responseDuration236,
	duration: responseDuration236,
	amount: z.number(),
});
const responseAccessSchedule466 = responseObject({
	access_type: z.literal(['SPEND', 'QUANTITY']).nullish(),
	credit_type: responseObject({ name: z.string(), id: z.string().min(1) }),
	schedule_items: z.array(responseScheduleItemsItem465),
});
const responseScheduleItemsItem467 = responseObject({
	id: z.string().min(1),
	unit_price: z.number(),
	quantity: z.number(),
	date_offset: responseDuration236,
});
const responseInvoiceSchedule468 = responseObject({
	quantity_to_fiat_conversion_rate: z.number().nullish(),
	credit_type: responseObject({ name: z.string(), id: z.string().min(1) }),
	schedule_items: z.array(responseScheduleItemsItem467),
	do_not_invoice: z.boolean(),
});
const responseCommitsItem469 = responseObject({
	id: z.string().min(1),
	type: z.literal(['PREPAID', 'POSTPAID']),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule466.nullish(),
	invoice_schedule: responseInvoiceSchedule468.nullish(),
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
});
const responseCreditsItem470 = responseObject({
	id: z.string().min(1),
	name: z.string().nullish(),
	description: z.string().nullish(),
	priority: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	access_schedule: responseAccessSchedule466.nullish(),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
});
const responseOverrideSpecifiersItem471 = responseObject({
	product_id: z.string().nullish(),
	product_tags: z.array(z.string()).nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	presentation_group_values: z
		.record(z.string(), z.string().nullable())
		.nullish(),
	commit_template_ids: z.array(z.string()).nullish(),
	recurring_commit_template_ids: z.array(z.string()).nullish(),
	any_commit_or_credit_template_ids: z.array(z.string()).nullish(),
	billing_frequency: responseBillingFrequency143.nullish(),
	exclude: z.array(responseExcludeItem173).nullish(),
});
const responseOverridesItem472 = responseObject({
	id: z.string().min(1),
	product: responseObject({
		id: z.string().min(1),
		name: z.string(),
	}).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	override_specifiers: z.array(responseOverrideSpecifiersItem471),
	starting_at_offset: responseDuration236,
	duration: responseDuration236.nullish(),
	entitled: z.boolean().nullish(),
	type: z.literal(['OVERWRITE', 'MULTIPLIER', 'TIERED']).nullish(),
	priority: z.number().nullish(),
	multiplier: z.number().nullish(),
	overwrite_rate: responseOverwriteRate216.nullish(),
	override_tiers: responseOverrideTiers217.nullish(),
	is_commit_specific: z.boolean().nullish(),
	target: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
});
const responseSchedule473 = responseObject({
	quantity_to_fiat_conversion_rate: z.number().nullish(),
	credit_type: responseObject({ name: z.string(), id: z.string().min(1) }),
	schedule_items: z.array(responseScheduleItemsItem467),
});
const responseScheduledChargesItem474 = responseObject({
	id: z.string().min(1),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	schedule: responseSchedule473,
	name: z.string().nullish(),
	description: z.string().nullish(),
});
const responseUsageStatementSchedule475 = responseObject({
	frequency: responseBillingFrequency143,
	day: z.literal(['FIRST_OF_MONTH', 'CONTRACT_START', 'CUSTOM_DATE']).nullish(),
});
const responseCommitDuration476 = responseObject({
	value: z.number(),
	unit: z.literal(['PERIODS']).nullish(),
});
const responseRecurrenceFrequency477 = z.literal([
	'MONTHLY',
	'QUARTERLY',
	'SEMI_ANNUAL',
	'ANNUAL',
	'WEEKLY',
	'DAILY',
]);
const responseAnchorDate478 = z.literal([
	'SUBSCRIPTION_START',
	'FIRST_OF_MONTH',
	'USAGE_STATEMENT_ANCHOR',
	'CUSTOM_DATE',
]);
const responseSubscriptionConfig479 = responseObject({
	allocation: z.literal(['INDIVIDUAL', 'POOLED']),
	apply_seat_increase_config: responseObject({ is_prorated: z.boolean() }),
	subscription_template_id: z.string(),
	access_policy: responseAccessPolicy171.nullish(),
});
const responseRecurringCommitsItem480 = responseObject({
	id: z.string().min(1),
	name: z.string().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_amount: responseAccessAmount203,
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	priority: z.number(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']),
	starting_at_offset: responseDuration236,
	duration: responseDuration236.nullish(),
	commit_duration: responseCommitDuration476,
	recurrence_frequency: responseRecurrenceFrequency477.nullish(),
	proration: z.literal(['NONE', 'FIRST', 'LAST', 'FIRST_AND_LAST']).nullish(),
	anchor_date: responseAnchorDate478.nullish(),
	subscription_config: responseSubscriptionConfig479.nullish(),
	invoice_amount: responseInvoiceAmount208.nullish(),
	proration_rounding: responseProrationRounding211.nullish(),
});
const responseRecurringCreditsItem481 = responseObject({
	id: z.string().min(1),
	name: z.string().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_amount: responseAccessAmount203,
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	priority: z.number(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']),
	starting_at_offset: responseDuration236,
	duration: responseDuration236.nullish(),
	commit_duration: responseCommitDuration476,
	recurrence_frequency: responseRecurrenceFrequency477.nullish(),
	proration: z.literal(['NONE', 'FIRST', 'LAST', 'FIRST_AND_LAST']).nullish(),
	anchor_date: responseAnchorDate478.nullish(),
	subscription_config: responseSubscriptionConfig479.nullish(),
	proration_rounding: responseProrationRounding213.nullish(),
});
const responseSpendTrackersItem482 = responseObject({
	alias: z.string(),
	credit_type_id: z.string(),
	reset_frequency: z.literal(['BILLING_PERIOD']),
	applicable_spend_specifiers: z.array(
		responseApplicableSpendSpecifiersItem241,
	),
});
const responseCreditTypeConversionOverridesItem483 = responseObject({
	id: z.string().min(1),
	custom_credit_type_id: z.string(),
	fiat_per_custom_credit: z.number().nullable(),
	starting_at_offset: responseDuration236,
	duration: responseDuration236.nullish(),
});
const responseBillingCycleAnchor484 = z.literal([
	'SUBSCRIPTION_START',
	'FIRST_OF_MONTH',
	'CUSTOM_DATE',
	'USAGE_STATEMENT_ANCHOR',
]);
const responseBillingCycleConfig485 = responseObject({
	invoice_placement: z
		.literal(['ON_SCHEDULED_INVOICE', 'ON_USAGE_INVOICE'])
		.nullish(),
	billing_cycle_anchor: responseBillingCycleAnchor484.nullish(),
});
const responseSubscriptionsItem486 = responseObject({
	id: z.string().min(1).nullish(),
	subscription_rate: responseSubscriptionRate258,
	name: z.string().nullish(),
	description: z.string().nullish(),
	subscription_alias: z.string().nullish(),
	collection_schedule: z.literal(['ADVANCE', 'ARREARS', 'advance', 'arrears']),
	proration: responseProration260,
	initial_quantity: z.number().nullish(),
	quantity_management_mode: responseQuantityManagementMode263.nullish(),
	seat_config: responseSeatConfig265.nullish(),
	starting_at_offset: responseDuration236.nullish(),
	duration: responseDuration236.nullish(),
	fiat_credit_type_id: z.string().nullish(),
	custom_credit_type_id: z.string().nullish(),
	billing_cycle_config: responseBillingCycleConfig485.nullish(),
	payment_gate_config: responsePaymentGateConfig268.nullish(),
});
const responseData487 = responseObject({
	id: z.string().min(1),
	uniqueness_key: z.string().nullish(),
	name: z.string().nullish(),
	rate_card_id: z.string().nullish(),
	aliases: z.array(responseAliasesItem149).nullish(),
	duration: responseDuration236.nullish(),
	commits: z.array(responseCommitsItem469),
	credits: z.array(responseCreditsItem470).nullish(),
	overrides: z.array(responseOverridesItem472),
	scheduled_charges: z.array(responseScheduledChargesItem474),
	scheduled_charges_on_usage_invoices: z.literal(['ALL']).nullish(),
	created_at: z.string(),
	created_by: z.string(),
	net_payment_terms_days: z.number().nullish(),
	usage_statement_schedule: responseUsageStatementSchedule475,
	multiplier_override_prioritization: z
		.literal(['LOWEST_MULTIPLIER', 'EXPLICIT'])
		.nullish(),
	billing_provider: responseBillingProviderType78.nullish(),
	delivery_method: z
		.literal(['direct_to_billing_provider', 'aws_sqs', 'aws_sns'])
		.nullish(),
	recurring_commits: z.array(responseRecurringCommitsItem480).nullish(),
	recurring_credits: z.array(responseRecurringCreditsItem481).nullish(),
	spend_threshold_configuration:
		responseSpendThresholdConfiguration235.nullish(),
	prepaid_balance_threshold_configuration:
		responsePrepaidBalanceThresholdConfiguration240.nullish(),
	spend_trackers: z.array(responseSpendTrackersItem482).nullish(),
	credit_type_conversion_overrides: z
		.array(responseCreditTypeConversionOverridesItem483)
		.nullish(),
	subscriptions: z.array(responseSubscriptionsItem486).nullish(),
	contract_name: z.string().nullish(),
	archived_at: z.string().nullish(),
});
const args106 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ package_id: z.uuid() }).optional(),
});
const result106 = responseObject({ data: responseData487 });
const inputArchiveFilter488 = z.literal([
	'ARCHIVED',
	'NOT_ARCHIVED',
	'ALL',
	'archived',
	'not_archived',
	'all',
]);
const inputListPackagesV1Body489 = z.strictObject({
	archive_filter: inputArchiveFilter488.optional(),
});
const responseListPackagesV1Result490 = responseObject({
	data: z.array(responseData487),
	next_page: z.string().nullable(),
});
const args107 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListPackagesV1Body489.optional(),
});
const inputListContractsOnPackageV1Body491 = z.strictObject({
	package_id: z.uuid(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
	include_archived: z.boolean().optional(),
});
const responseDataItem492 = responseObject({
	customer_id: z.string(),
	contract_id: z.string(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	archived_at: z.string().nullish(),
});
const responseListContractsOnPackageV1Result493 = responseObject({
	data: z.array(responseDataItem492),
	next_page: z.string().nullable().nullish(),
});
const args109 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	next_page: z.string().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListContractsOnPackageV1Body491.optional(),
});
const inputFilters494 = z.strictObject({
	customer_ids: z.array(z.uuid()).optional(),
	notification_types: z.array(z.string()).optional(),
	notification_ids: z.array(z.string()).optional(),
});
const inputListWebhookDeliveriesV1Body495 = z.strictObject({
	start_date: z.iso.datetime({ offset: true }),
	end_date: z.iso.datetime({ offset: true }).optional(),
	filters: inputFilters494.optional(),
	limit: z.number().min(1).max(100).optional(),
	next_page: z.string().optional(),
});
const responseDataItem496 = responseObject({
	id: z.string().min(1),
	webhook_id: z.string(),
	customer_id: z.string().nullable(),
	notification_id: z.string().nullable(),
	notification_type: z.string(),
	first_attempted_at: z.string(),
	last_attempted_at: z.string(),
	last_response_status_code: z.number(),
	num_attempts: z.number(),
});
const responseListWebhookDeliveriesV1Result497 = responseObject({
	data: z.array(responseDataItem496),
	next_page: z.string().nullable().nullish(),
});
const args110 = z.strictObject({
	webhook_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListWebhookDeliveriesV1Body495,
});
const responseAttemptsItem498 = responseObject({
	attempted_at: z.string(),
	response_status_code: z.number(),
});
const responseData499 = responseObject({
	id: z.string().min(1),
	webhook_id: z.string(),
	customer_id: z.string().nullable(),
	notification_id: z.string().nullable(),
	notification_type: z.string(),
	notification_payload: z.string(),
	attempts: z.array(responseAttemptsItem498),
});
const args111 = z.strictObject({
	webhook_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	triggered_notification_id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const result111 = responseObject({ data: responseData499 });
const inputGetContractV2Body500 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	include_ledgers: z.boolean().optional(),
	as_of_date: z.iso.datetime({ offset: true }).optional(),
	include_balance: z.boolean().optional(),
	webhook_notification_id: z.string().optional(),
});
const responseCommitsItem501 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	type: z.literal(['PREPAID', 'POSTPAID']),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	cost_basis: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	invoice_schedule: responseInvoiceSchedule170.nullish(),
	invoice_contract: responseObject({ id: z.string().min(1) }).nullish(),
	rolled_over_from: responseObject({
		commit_id: z.string(),
		contract_id: z.string(),
	}).nullish(),
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	applicable_contract_ids: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	ledger: z.array(responseLedgerItem189).nullish(),
	balance: z.number().nullish(),
	archived_at: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	spend_tracker_attributes: responseObject({
		counts_as_discounted: z.boolean(),
	}).nullish(),
	created_at: z.string(),
	created_by: z.string().nullish(),
	recurring_commit_id: z.string().nullish(),
	subscription_config: responseSubscriptionConfig207.nullish(),
});
const responseCreditsItem502 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	type: z.literal(['CREDIT']),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	description: z.string().nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	applicable_contract_ids: z.array(z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	ledger: z.array(responseLedgerItem201).nullish(),
	balance: z.number().nullish(),
	archived_at: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	rolled_over_from: responseObject({
		credit_id: z.string(),
		contract_id: z.string(),
	}).nullish(),
	created_at: z.string().nullish(),
	created_by: z.string().nullish(),
	recurring_credit_id: z.string().nullish(),
	subscription_config: responseSubscriptionConfig207.nullish(),
});
const responseOverrideSpecifiersItem503 = responseObject({
	commit_ids: z.array(z.string()).nullish(),
	recurring_commit_ids: z.array(z.string()).nullish(),
	any_commit_or_credit_ids: z.array(z.string()).nullish(),
	product_id: z.string().nullish(),
	product_tags: z.array(z.string()).nullish(),
	pricing_group_values: z.record(z.string(), z.string()).nullish(),
	presentation_group_values: z
		.record(z.string(), z.string().nullable())
		.nullish(),
	billing_frequency: responseBillingFrequency143.nullish(),
	exclude: z.array(responseExcludeItem173).nullish(),
});
const responseOverridesItem504 = responseObject({
	id: z.string().min(1),
	created_at: z.string(),
	product: responseObject({
		id: z.string().min(1),
		name: z.string(),
	}).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	override_specifiers: z.array(responseOverrideSpecifiersItem503).nullish(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	entitled: z.boolean().nullish(),
	type: z.literal(['OVERWRITE', 'MULTIPLIER', 'TIERED']).nullish(),
	priority: z.number().nullish(),
	multiplier: z.number().nullish(),
	overwrite_rate: responseOverwriteRate216.nullish(),
	override_tiers: responseOverrideTiers217.nullish(),
	is_commit_specific: z.boolean().nullish(),
	target: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
});
const responseResellerRoyaltiesItem505 = responseObject({
	reseller_type: z.literal([
		'AWS',
		'AWS_PRO_SERVICE',
		'GCP',
		'GCP_PRO_SERVICE',
	]),
	segments: z.array(responseResellerRoyaltiesItem223),
});
const responseBillingProviderConfiguration506 = responseObject({
	id: z.string().min(1),
	billing_provider: responseBillingProviderType78,
	customer_id: z.string(),
	configuration: z.record(z.string(), z.json()),
	delivery_method_id: z.string(),
	delivery_method: z.literal([
		'direct_to_billing_provider',
		'aws_sqs',
		'aws_sns',
	]),
	delivery_method_configuration: z.record(z.string(), z.json()),
	archived_at: z.string().nullable(),
	unbillable_invoices_configuration: z
		.array(responseUnbillableInvoicesConfigurationItem103)
		.nullish(),
}).nullable();
const responseBillingProviderConfigurationScheduleItem507 = responseObject({
	billing_provider_configuration: responseBillingProviderConfiguration506,
	effective_at: z.string(),
	effective_until: z.string().nullish(),
});
const responseRevenueSystemConfiguration508 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	delivery_method_id: z.string(),
	provider: z.literal(['netsuite']),
	configuration: z.record(z.string(), z.json()),
	delivery_method: z
		.literal(['direct_to_billing_provider', 'aws_sqs', 'aws_sns'])
		.nullish(),
	delivery_method_configuration: z.record(z.string(), z.json()).nullish(),
	archived_at: z.string().nullable().nullish(),
}).nullable();
const responseRevenueSystemConfigurationScheduleItem509 = responseObject({
	revenue_system_configuration: responseRevenueSystemConfiguration508,
	effective_at: z.string(),
	effective_until: z.string().nullish(),
});
const responseRecurringCommitsItem510 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	name: z.string().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_amount: responseAccessAmount203,
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	priority: z.number(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	rate_type: z.literal([
		'COMMIT_RATE',
		'commit_rate',
		'LIST_RATE',
		'list_rate',
	]),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	commit_duration: responseCommitDuration204,
	recurrence_frequency: responseRecurrenceFrequency205.nullish(),
	anchor_date: z.string(),
	proration: responseProration206.nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	subscription_config: responseSubscriptionConfig207.nullish(),
	invoice_amount: responseInvoiceAmount208.nullish(),
	proration_rounding: responseProrationRounding211.nullish(),
});
const responseRecurringCreditsItem511 = responseObject({
	id: z.string().min(1),
	contract: responseObject({ id: z.string().min(1) }).nullish(),
	name: z.string().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_amount: responseAccessAmount203,
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	priority: z.number(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	rate_type: z.literal([
		'COMMIT_RATE',
		'commit_rate',
		'LIST_RATE',
		'list_rate',
	]),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
	commit_duration: responseCommitDuration204,
	recurrence_frequency: responseRecurrenceFrequency205.nullish(),
	anchor_date: z.string(),
	proration: responseProration206.nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	subscription_config: responseSubscriptionConfig207.nullish(),
	proration_rounding: responseProrationRounding213.nullish(),
});
const responseCommit512 = responseObject({
	product_id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	priority: z.number().nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	duration: responseDuration236.nullish(),
	rollover_fraction: z.number().nullish(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.nullish(),
});
const responsePrepaidBalanceThresholdConfiguration513 = responseObject({
	is_enabled: z.boolean(),
	threshold_amount: z.number(),
	recharge_to_amount: z.number(),
	custom_credit_type_id: z.string().nullish(),
	commit: responseCommit512,
	payment_gate_config: responsePaymentGateConfig233,
	discount_configuration: responseDiscountConfiguration234.nullish(),
	threshold_balance_specifiers: z
		.array(responseObject({ exclude: z.array(responseExcludeItem239) }))
		.nullish(),
});
const responseStripeMetadata514 = responseObject({
	subscription_id: z.string().nullish(),
});
const responseData515 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	package_id: z.string().nullish(),
	uniqueness_key: z.string().nullish(),
	name: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	rate_card_id: z.string().nullish(),
	starting_at: z.string(),
	commits: z.array(responseCommitsItem501),
	credits: z.array(responseCreditsItem502).nullish(),
	has_more: responseObject({
		commits: z.boolean(),
		credits: z.boolean(),
	}).nullish(),
	overrides: z.array(responseOverridesItem504),
	discounts: z.array(responseDiscountsItem219).nullish(),
	professional_services: z.array(responseProfessionalServicesItem220).nullish(),
	scheduled_charges: z.array(responseScheduledChargesItem221),
	scheduled_charges_on_usage_invoices: z.literal(['ALL']).nullish(),
	transitions: z.array(responseTransitionsItem222),
	reseller_royalties: z.array(responseResellerRoyaltiesItem505).nullish(),
	created_at: z.string(),
	created_by: z.string(),
	netsuite_sales_order_id: z.string().nullish(),
	net_payment_terms_days: z.number().nullish(),
	ending_before: z.string().nullish(),
	archived_at: z.string().nullish(),
	total_contract_value: z.number().nullish(),
	usage_filter: z.array(responseUsageFilterItem367),
	usage_statement_schedule: responseUsageStatementSchedule229,
	multiplier_override_prioritization:
		inputMultiplierOverridePrioritization350.nullish(),
	customer_billing_provider_configuration: responseDataItem104.nullish(),
	billing_provider_configuration_schedule: z
		.array(responseBillingProviderConfigurationScheduleItem507)
		.nullish(),
	revenue_system_configuration_schedule: z
		.array(responseRevenueSystemConfigurationScheduleItem509)
		.nullish(),
	recurring_commits: z.array(responseRecurringCommitsItem510).nullish(),
	recurring_credits: z.array(responseRecurringCreditsItem511).nullish(),
	spend_threshold_configuration:
		responseSpendThresholdConfiguration235.nullish(),
	prepaid_balance_threshold_configuration:
		responsePrepaidBalanceThresholdConfiguration513.nullish(),
	spend_trackers: z.array(responseSpendTrackersItem243).nullish(),
	credit_type_conversion_schedules: z
		.array(responseCreditTypeConversionSchedulesItem369)
		.nullish(),
	subscriptions: z.array(responseSubscriptionsItem269).nullish(),
	hierarchy_configuration: responseHierarchyConfiguration248.nullish(),
	priority: z.number().nullish(),
	stripe_metadata: responseStripeMetadata514.nullish(),
});
const args112 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGetContractV2Body500.optional(),
});
const result112 = responseObject({ data: responseData515 });
const responseAddCreditTypeConversionOverridesItem516 = responseObject({
	custom_credit_type_id: z.string(),
	fiat_per_custom_credit: z.number().nullable(),
	starting_at: z.string(),
	ending_before: z.string().nullish(),
});
const responseAddResellerRoyaltiesItem517 = responseObject({
	reseller_type: z.literal([
		'AWS',
		'AWS_PRO_SERVICE',
		'GCP',
		'GCP_PRO_SERVICE',
	]),
	fraction: z.number().nullish(),
	netsuite_reseller_id: z.string().nullish(),
	starting_at: z.string().nullish(),
	ending_before: z.string().nullable().nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	reseller_contract_value: z.number().nullish(),
	aws_account_number: z.string().nullish(),
	aws_payer_reference_id: z.string().nullish(),
	aws_offer_id: z.string().nullish(),
	gcp_account_id: z.string().nullish(),
	gcp_offer_id: z.string().nullish(),
});
const responseScheduleItemsItem518 = responseObject({
	id: z.string().min(1),
	invoice_id: z.string().nullable().nullish(),
	amount: z.number().nullish(),
	unit_price: z.number().nullish(),
	quantity: z.number().nullish(),
	timestamp: z.string(),
});
const responseInvoiceSchedule519 = responseObject({
	quantity_to_fiat_conversion_rate: z.number().nullish(),
	credit_type: responseObject({
		name: z.string(),
		id: z.string().min(1),
	}).nullish(),
	schedule_items: z.array(responseScheduleItemsItem518).nullish(),
	do_not_invoice: z.boolean().nullish(),
});
const responseStripeConfig520 = responseObject({
	payment_type: z.literal(['INVOICE', 'PAYMENT_INTENT']),
	invoice_metadata: z.record(z.string(), z.string()).nullish(),
	on_session_payment: z.boolean().nullish(),
});
const responsePaymentGateConfig521 = responseObject({
	payment_gate_type: z.literal(['NONE', 'STRIPE', 'EXTERNAL']),
	tax_type: z.literal(['NONE', 'STRIPE', 'ANROK', 'PRECALCULATED']).nullish(),
	stripe_config: responseStripeConfig520.nullish(),
	precalculated_tax_config: responsePrecalculatedTaxConfig232.nullish(),
});
const responseAddCommitsItem522 = responseObject({
	id: z.string().min(1),
	type: z.literal(['PREPAID', 'POSTPAID']),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	invoice_schedule: responseInvoiceSchedule519.nullish(),
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	payment_gate_config: responsePaymentGateConfig521.nullish(),
});
const responseAddCreditsItem523 = responseObject({
	id: z.string().min(1),
	type: z.literal(['CREDIT']),
	name: z.string().nullish(),
	priority: z.number().nullish(),
	product: responseObject({ id: z.string().min(1), name: z.string() }),
	access_schedule: responseAccessSchedule168.nullish(),
	description: z.string().nullish(),
	rollover_fraction: z.number().nullish(),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
	applicable_product_ids: z.array(z.string()).nullish(),
	applicable_product_tags: z.array(z.string()).nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	salesforce_opportunity_id: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
});
const responseScheduleItemsItem524 = responseObject({
	unit_price: z.number().nullish(),
	quantity: z.number().nullish(),
	amount: z.number().nullish(),
	timestamp: z.string(),
});
const responseRecurringSchedule525 = responseObject({
	starting_at: z.string(),
	ending_before: z.string(),
	frequency: responseFrequency228,
	unit_price: z.number().nullish(),
	quantity: z.number().nullish(),
	amount: z.number().nullish(),
	amount_distribution: inputAmountDistribution302,
});
const responseSchedule526 = responseObject({
	quantity_to_fiat_conversion_rate: z.number().nullish(),
	credit_type_id: z.string().nullish(),
	schedule_items: z.array(responseScheduleItemsItem524).nullish(),
	recurring_schedule: responseRecurringSchedule525.nullish(),
	do_not_invoice: z.boolean().nullish(),
});
const responseUpdateDiscountsItem527 = responseObject({
	id: z.string().min(1),
	name: z.string().nullish(),
	netsuite_sales_order_id: z.string().nullish(),
	schedule: responseSchedule526.nullish(),
});
const responseAddScheduleItemsItem528 = responseObject({
	timestamp: z.string(),
	amount: z.number().nullish(),
	quantity: z.number().nullish(),
	unit_price: z.number().nullish(),
});
const responseUpdateScheduleItemsItem529 = responseObject({
	id: z.string().min(1),
	timestamp: z.string().nullish(),
	amount: z.number().nullish(),
	quantity: z.number().nullish(),
	unit_price: z.number().nullish(),
});
const responseInvoiceSchedule530 = responseObject({
	quantity_to_fiat_conversion_rate: z.number().nullish(),
	add_schedule_items: z.array(responseAddScheduleItemsItem528).nullish(),
	update_schedule_items: z.array(responseUpdateScheduleItemsItem529).nullish(),
	remove_schedule_items: z
		.array(responseObject({ id: z.string().min(1) }))
		.nullish(),
});
const responseUpdateScheduledChargesItem531 = responseObject({
	id: z.string().min(1),
	name: z.string().nullish(),
	netsuite_sales_order_id: z.string().nullable().nullish(),
	invoice_schedule: responseInvoiceSchedule530.nullish(),
});
const responseAddScheduleItemsItem532 = responseObject({
	amount: z.number(),
	starting_at: z.string(),
	ending_before: z.string(),
});
const responseUpdateScheduleItemsItem533 = responseObject({
	id: z.string().min(1),
	amount: z.number().nullish(),
	starting_at: z.string().nullish(),
	ending_before: z.string().nullish(),
});
const responseAccessSchedule534 = responseObject({
	add_schedule_items: z.array(responseAddScheduleItemsItem532).nullish(),
	update_schedule_items: z.array(responseUpdateScheduleItemsItem533).nullish(),
	remove_schedule_items: z
		.array(responseObject({ id: z.string().min(1) }))
		.nullish(),
});
const responseUpdateCommitsItem535 = responseObject({
	id: z.string().min(1),
	name: z.string().nullish(),
	description: z.string().nullish(),
	access_schedule: responseAccessSchedule534.nullish(),
	netsuite_sales_order_id: z.string().nullable().nullish(),
	rollover_fraction: z.number().nullable().nullish(),
	invoice_schedule: responseInvoiceSchedule530.nullish(),
	applicable_product_ids: z.array(z.string()).nullable().nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullable().nullish(),
	applicable_product_tags: z.array(z.string()).nullable().nullish(),
	product_id: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	priority: z.number().nullable().nullish(),
	rate_type: z.literal(['COMMIT_RATE', 'LIST_RATE']).nullish(),
});
const responseUpdateCreditsItem536 = responseObject({
	id: z.string().min(1),
	name: z.string().nullish(),
	description: z.string().nullish(),
	access_schedule: responseAccessSchedule534.nullish(),
	netsuite_sales_order_id: z.string().nullable().nullish(),
	rollover_fraction: z.number().nullable().nullish(),
	applicable_product_ids: z.array(z.string()).nullable().nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullable().nullish(),
	applicable_product_tags: z.array(z.string()).nullable().nullish(),
	product_id: z.string().nullish(),
	hierarchy_configuration: responseObject({
		child_access: responseChildAccess191,
	}).nullish(),
	priority: z.number().nullable().nullish(),
	rate_type: z.literal(['LIST_RATE', 'COMMIT_RATE']).nullish(),
});
const responseAccessAmount537 = responseObject({
	unit_price: z.number().nullish(),
	quantity: z.number().nullish(),
});
const responseUpdateRecurringCommitsItem538 = responseObject({
	id: z.string().min(1),
	ending_before: z.string().nullish(),
	access_amount: responseAccessAmount537.nullish(),
	rate_type: z
		.literal(['LIST_RATE', 'list_rate', 'COMMIT_RATE', 'commit_rate'])
		.nullish(),
	invoice_amount: responseAccessAmount537.nullish(),
	proration_rounding: responseProrationRounding211.nullish(),
});
const responseUpdateRecurringCreditsItem539 = responseObject({
	id: z.string().min(1),
	ending_before: z.string().nullish(),
	access_amount: responseAccessAmount537.nullish(),
	rate_type: z
		.literal(['LIST_RATE', 'list_rate', 'COMMIT_RATE', 'commit_rate'])
		.nullish(),
	proration_rounding: responseProrationRounding213.nullish(),
});
const responseQuantityUpdatesItem540 = responseObject({
	quantity: z.number().nullish(),
	quantity_delta: z.number().nullish(),
	starting_at: z.string(),
});
const responseAddSeatIdsItem541 = responseObject({
	seat_ids: z.array(z.string()),
	starting_at: z.string(),
});
const responseAddUnassignedSeats542 = z.array(
	responseObject({ quantity: z.number(), starting_at: z.string() }),
);
const responseSeatUpdates543 = responseObject({
	add_seat_ids: z.array(responseAddSeatIdsItem541).nullish(),
	remove_seat_ids: z.array(responseAddSeatIdsItem541).nullish(),
	add_unassigned_seats: responseAddUnassignedSeats542.nullish(),
	remove_unassigned_seats: responseAddUnassignedSeats542.nullish(),
});
const responseUpdateSubscriptionsItem544 = responseObject({
	id: z.string().min(1),
	name: z.string().nullish(),
	ending_before: z.string().nullish(),
	quantity_updates: z.array(responseQuantityUpdatesItem540).nullish(),
	seat_updates: responseSeatUpdates543.nullish(),
});
const responseDuration545 = responseObject({
	value: z.int(),
	unit: z.literal(['DAYS', 'WEEKS', 'MONTHS', 'YEARS']),
}).nullable();
const responseRateType546 = z
	.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
	.nullable();
const responseCommit547 = responseObject({
	product_id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	priority: z.number().nullable().nullish(),
	applicable_product_ids: z.array(z.string()).nullable().nullish(),
	applicable_product_tags: z.array(z.string()).nullable().nullish(),
	specifiers: z.array(responseSpecifiersItem174).nullable().nullish(),
	duration: responseDuration545.nullish(),
	rollover_fraction: z.number().nullable().nullish(),
	rate_type: responseRateType546.nullish(),
});
const responseCap548 = responseObject({
	spend_tracker_alias: z.string(),
	amount: z.number(),
}).nullable();
const responseDiscountConfiguration549 = responseObject({
	payment_fraction: z.number().nullable().nullish(),
	cap: responseCap548.nullish(),
}).nullable();
const responseThresholdBalanceSpecifiers550 = z
	.array(responseObject({ exclude: z.array(responseExcludeItem239) }))
	.nullable();
const responseUpdatePrepaidBalanceThresholdConfiguration551 = responseObject({
	is_enabled: z.boolean().nullish(),
	threshold_amount: z.number().nullish(),
	recharge_to_amount: z.number().nullish(),
	custom_credit_type_id: z.string().nullable().nullish(),
	commit: responseCommit547.nullish(),
	payment_gate_config: responsePaymentGateConfig233.nullish(),
	discount_configuration: responseDiscountConfiguration549.nullish(),
	threshold_balance_specifiers: responseThresholdBalanceSpecifiers550.nullish(),
});
const responseCommit552 = responseObject({
	product_id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	priority: z.number().nullable().nullish(),
});
const responseUpdateSpendThresholdConfiguration553 = responseObject({
	is_enabled: z.boolean().nullish(),
	threshold_amount: z.number().nullish(),
	commit: responseCommit552.nullish(),
	payment_gate_config: responsePaymentGateConfig233.nullish(),
	discount_configuration: responseDiscountConfiguration549.nullish(),
});
const responseUpdateStripeMetadata554 = responseObject({
	subscription_id: z.string().nullable().nullish(),
});
const responseDataItem555 = responseObject({
	id: z.string().min(1),
	timestamp: z.string().nullish(),
	uniqueness_key: z.string().nullish(),
	add_overrides: z.array(responseOverridesItem504).nullish(),
	add_credit_type_conversion_overrides: z
		.array(responseAddCreditTypeConversionOverridesItem516)
		.nullish(),
	add_pro_services: z.array(responseProfessionalServicesItem220).nullish(),
	add_reseller_royalties: z
		.array(responseAddResellerRoyaltiesItem517)
		.nullish(),
	add_discounts: z.array(responseDiscountsItem219).nullish(),
	add_scheduled_charges: z.array(responseDiscountsItem219).nullish(),
	add_commits: z.array(responseAddCommitsItem522).nullish(),
	add_credits: z.array(responseAddCreditsItem523).nullish(),
	add_recurring_commits: z.array(responseRecurringCommitsItem510).nullish(),
	add_recurring_credits: z.array(responseRecurringCreditsItem511).nullish(),
	add_usage_filters: z.array(responseUsageFilterItem367).nullish(),
	add_subscriptions: z.array(responseSubscriptionsItem269).nullish(),
	add_prepaid_balance_threshold_configuration:
		responsePrepaidBalanceThresholdConfiguration513.nullish(),
	add_spend_threshold_configuration:
		responseSpendThresholdConfiguration235.nullish(),
	update_contract_name: z.string().nullable().nullish(),
	update_discounts: z.array(responseUpdateDiscountsItem527).nullish(),
	update_scheduled_charges: z
		.array(responseUpdateScheduledChargesItem531)
		.nullish(),
	update_commits: z.array(responseUpdateCommitsItem535).nullish(),
	update_credits: z.array(responseUpdateCreditsItem536).nullish(),
	update_recurring_commits: z
		.array(responseUpdateRecurringCommitsItem538)
		.nullish(),
	update_recurring_credits: z
		.array(responseUpdateRecurringCreditsItem539)
		.nullish(),
	update_contract_end_date: z.string().nullish(),
	update_refund_invoices: z
		.array(responseObject({ invoice_id: z.string(), date: z.string() }))
		.nullish(),
	update_subscriptions: z.array(responseUpdateSubscriptionsItem544).nullish(),
	update_prepaid_balance_threshold_configuration:
		responseUpdatePrepaidBalanceThresholdConfiguration551.nullish(),
	update_spend_threshold_configuration:
		responseUpdateSpendThresholdConfiguration553.nullish(),
	archive_commits: z.array(responseObject({ id: z.string().min(1) })).nullish(),
	archive_credits: z.array(responseObject({ id: z.string().min(1) })).nullish(),
	archive_scheduled_charges: z
		.array(responseObject({ id: z.string().min(1) }))
		.nullish(),
	remove_overrides: z
		.array(responseObject({ id: z.string().min(1) }))
		.nullish(),
	add_stripe_metadata: responseStripeMetadata514.nullish(),
	update_stripe_metadata: responseUpdateStripeMetadata554.nullish(),
});
const args113 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z
		.strictObject({ customer_id: z.uuid(), contract_id: z.uuid() })
		.optional(),
});
const result113 = responseObject({ data: z.array(responseDataItem555) });
const inputListContractsV2Body556 = z.strictObject({
	customer_id: z.uuid(),
	include_ledgers: z.boolean().optional(),
	include_archived: z.boolean().optional(),
	include_balance: z.boolean().optional(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	covering_date: z.iso.datetime({ offset: true }).optional(),
	limit: z.number().min(1).optional(),
	cursor: z.string().optional(),
});
const responseListContractsV2Result557 = responseObject({
	data: z.array(responseData515),
	cursor: z.string().nullable().nullish(),
});
const args114 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListContractsV2Body556.optional(),
});
const inputRecurringSchedule558 = z.strictObject({
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }),
	frequency: responseFrequency228,
	unit_price: z.number().optional(),
	quantity: z.number().optional(),
	amount: z.number().optional(),
	amount_distribution: inputAmountDistribution302,
});
const inputInvoiceSchedule559 = z.strictObject({
	quantity_to_fiat_conversion_rate: z.number().optional(),
	credit_type_id: z.uuid().optional(),
	schedule_items: z.array(inputScheduleItemsItem300).optional(),
	recurring_schedule: inputRecurringSchedule558.optional(),
	do_not_invoice: z.boolean().optional(),
});
const inputStripeConfig560 = z.strictObject({
	payment_type: z.literal(['INVOICE', 'PAYMENT_INTENT']),
	invoice_metadata: z.record(z.string(), z.string()).optional(),
	on_session_payment: z.boolean().optional(),
});
const inputPaymentGateConfig561 = z.strictObject({
	payment_gate_type: z.literal(['NONE', 'STRIPE', 'EXTERNAL']),
	tax_type: z.literal(['NONE', 'STRIPE', 'ANROK', 'PRECALCULATED']).optional(),
	stripe_config: inputStripeConfig560.optional(),
	precalculated_tax_config: inputPrecalculatedTaxConfig331.optional(),
});
const inputAddCommitsItem562 = z.strictObject({
	type: z.literal(['PREPAID', 'prepaid', 'POSTPAID', 'postpaid']),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_schedule: inputAccessSchedule299.optional(),
	invoice_schedule: inputInvoiceSchedule559.optional(),
	amount: z.number().optional(),
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number().optional(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	netsuite_sales_order_id: z.string().optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
	temporary_id: z.string().optional(),
	payment_gate_config: inputPaymentGateConfig561.optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
	spend_tracker_attributes: z
		.strictObject({ counts_as_discounted: z.boolean() })
		.optional(),
});
const inputSubscriptionConfig563 = z.strictObject({
	allocation: z.literal(['POOLED', 'INDIVIDUAL']).optional(),
	apply_seat_increase_config: z.strictObject({ is_prorated: z.boolean() }),
	subscription_id: z.string(),
	access_policy: responseAccessPolicy171.optional(),
});
const inputAddRecurringCommitsItem564 = z.strictObject({
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_amount: inputAccessAmount310,
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	netsuite_sales_order_id: z.string().optional(),
	temporary_id: z.string().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	anchor_date: z.iso.datetime({ offset: true }).optional(),
	commit_duration: inputCommitDuration311,
	recurrence_frequency: responseRecurrenceFrequency205.optional(),
	proration: responseProration206.optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
	subscription_config: inputSubscriptionConfig563.optional(),
	invoice_amount: inputInvoiceAmount313.optional(),
	proration_rounding: inputProrationRounding315.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputAddRecurringCreditsItem565 = z.strictObject({
	name: z.string().min(1).optional(),
	product_id: z.uuid(),
	access_amount: inputAccessAmount310,
	description: z.string().optional(),
	rollover_fraction: z.number().optional(),
	priority: z.number(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	netsuite_sales_order_id: z.string().optional(),
	temporary_id: z.string().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	anchor_date: z.iso.datetime({ offset: true }).optional(),
	commit_duration: inputCommitDuration311,
	recurrence_frequency: responseRecurrenceFrequency205.optional(),
	proration: responseProration206.optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
	subscription_config: inputSubscriptionConfig563.optional(),
	proration_rounding: z
		.strictObject({ access: inputAccess314.optional() })
		.optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputAddDiscountsItem566 = z.strictObject({
	product_id: z.uuid(),
	name: z.string().min(1).optional(),
	schedule: inputInvoiceSchedule559,
	netsuite_sales_order_id: z.string().optional(),
	custom_fields: z.record(z.string(), z.string()).optional(),
});
const inputOverrideSpecifiersItem567 = z.strictObject({
	commit_ids: z.array(z.string()).optional(),
	recurring_commit_ids: z.array(z.string()).optional(),
	any_commit_or_credit_ids: z.array(z.string()).optional(),
	product_id: z.uuid().optional(),
	product_tags: z.array(z.string()).optional(),
	pricing_group_values: z.record(z.string(), z.string()).optional(),
	presentation_group_values: z.record(z.string(), z.string()).optional(),
	billing_frequency: inputBillingFrequency156.optional(),
	exclude: inputExclude295.optional(),
});
const inputAddOverridesItem568 = z.strictObject({
	starting_at: z.iso.datetime({ offset: true }),
	ending_before: z.iso.datetime({ offset: true }).optional(),
	entitled: z.boolean().optional(),
	type: inputType291.optional(),
	multiplier: z.number().optional(),
	priority: z.number().optional(),
	overwrite_rate: inputOverwriteRate292.optional(),
	product_id: z.uuid().optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	override_specifiers: z.array(inputOverrideSpecifiersItem567).optional(),
	tiers: z.array(inputTiersItem293).optional(),
	is_commit_specific: z.boolean().optional(),
	target: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
});
const inputCommit569 = z.strictObject({
	product_id: z.string(),
	name: z.string().optional(),
	description: z.string().optional(),
	priority: z.number().optional(),
	applicable_product_ids: z.array(z.uuid()).optional(),
	applicable_product_tags: z.array(z.string()).optional(),
	specifiers: z.array(inputSpecifiersItem305).optional(),
	duration: inputDuration336.optional(),
	rollover_fraction: z.number().optional(),
	rate_type: z
		.literal(['COMMIT_RATE', 'commit_rate', 'LIST_RATE', 'list_rate'])
		.optional(),
});
const inputAddPrepaidBalanceThresholdConfiguration570 = z.strictObject({
	is_enabled: z.boolean(),
	threshold_amount: z.number(),
	recharge_to_amount: z.number(),
	custom_credit_type_id: z.uuid().optional(),
	commit: inputCommit569,
	payment_gate_config: inputPaymentGateConfig332,
	discount_configuration: inputDiscountConfiguration334.optional(),
	threshold_balance_specifiers: inputThresholdBalanceSpecifiers340.optional(),
});
const inputBillingProviderConfiguration571 = z.strictObject({
	billing_provider_configuration_id: z.uuid().nullable().optional(),
	billing_provider: responseBillingProviderType78.optional(),
	delivery_method: z
		.literal(['direct_to_billing_provider', 'aws_sqs', 'aws_sns'])
		.optional(),
});
const inputEffectiveAt572 = z.literal([
	'START_OF_CURRENT_PERIOD',
	'START_OF_NEXT_PERIOD',
	'TODAY',
]);
const inputAddBillingProviderConfigurationUpdate573 = z.strictObject({
	billing_provider_configuration: inputBillingProviderConfiguration571,
	schedule: z.strictObject({ effective_at: inputEffectiveAt572 }),
});
const inputRevenueSystemConfiguration574 = z.strictObject({
	revenue_system_configuration_id: z.uuid().nullable().optional(),
	provider: z.literal(['netsuite']).optional(),
	delivery_method: z
		.literal(['direct_to_billing_provider', 'aws_sqs', 'aws_sns'])
		.optional(),
});
const inputSchedule575 = z.strictObject({
	effective_at: z.literal(['START_OF_CURRENT_PERIOD', 'START_OF_NEXT_PERIOD']),
});
const inputAddRevenueSystemConfigurationUpdate576 = z.strictObject({
	revenue_system_configuration: inputRevenueSystemConfiguration574,
	schedule: inputSchedule575,
});
const inputAddScheduleItemsItem577 = z.strictObject({
	timestamp: z.iso.datetime({ offset: true }),
	amount: z.number().optional(),
	quantity: z.number().optional(),
	unit_price: z.number().optional(),
});
const inputUpdateScheduleItemsItem578 = z.strictObject({
	id: z.uuid(),
	timestamp: z.iso.datetime({ offset: true }).optional(),
	amount: z.number().optional(),
	quantity: z.number().optional(),
	unit_price: z.number().optional(),
});
const inputInvoiceSchedule579 = z.strictObject({
	quantity_to_fiat_conversion_rate: z.number().optional(),
	add_schedule_items: z.array(inputAddScheduleItemsItem577).optional(),
	update_schedule_items: z.array(inputUpdateScheduleItemsItem578).optional(),
	remove_schedule_items: z.array(z.strictObject({ id: z.uuid() })).optional(),
});
const inputUpdateScheduledChargesItem580 = z.strictObject({
	scheduled_charge_id: z.uuid(),
	netsuite_sales_order_id: z.string().nullable().optional(),
	invoice_schedule: inputInvoiceSchedule579.optional(),
});
const inputUpdateScheduleItemsItem581 = z.strictObject({
	id: z.uuid(),
	amount: z.number().optional(),
	starting_at: z.iso.datetime({ offset: true }).optional(),
	ending_before: z.iso.datetime({ offset: true }).optional(),
});
const inputAccessSchedule582 = z.strictObject({
	add_schedule_items: z.array(inputScheduleItemsItem298).optional(),
	update_schedule_items: z.array(inputUpdateScheduleItemsItem581).optional(),
	remove_schedule_items: z.array(z.strictObject({ id: z.uuid() })).optional(),
});
const inputUpdateCommitsItem583 = z.strictObject({
	commit_id: z.uuid(),
	name: z.string().optional(),
	description: z.string().optional(),
	access_schedule: inputAccessSchedule582.optional(),
	netsuite_sales_order_id: z.string().nullable().optional(),
	rollover_fraction: z.number().nullable().optional(),
	invoice_schedule: inputInvoiceSchedule579.optional(),
	applicable_product_ids: z.array(z.uuid()).nullable().optional(),
	applicable_product_tags: z.array(z.string()).nullable().optional(),
	product_id: z.uuid().optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
	priority: z.number().nullable().optional(),
	rate_type: z
		.literal(['LIST_RATE', 'list_rate', 'COMMIT_RATE', 'commit_rate'])
		.optional(),
});
const inputUpdateCreditsItem584 = z.strictObject({
	credit_id: z.uuid(),
	name: z.string().optional(),
	description: z.string().optional(),
	access_schedule: inputAccessSchedule582.optional(),
	rollover_fraction: z.number().nullable().optional(),
	netsuite_sales_order_id: z.string().nullable().optional(),
	applicable_product_ids: z.array(z.uuid()).nullable().optional(),
	applicable_product_tags: z.array(z.string()).nullable().optional(),
	product_id: z.uuid().optional(),
	priority: z.number().nullable().optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
	rate_type: z
		.literal(['LIST_RATE', 'list_rate', 'COMMIT_RATE', 'commit_rate'])
		.optional(),
});
const inputAccessAmount585 = z.strictObject({
	unit_price: z.number().optional(),
	quantity: z.number().optional(),
});
const inputAccess586 = z
	.strictObject({
		rounding_method: responseRoundingMethod209,
		decimal_places: z.number().min(-5).max(5),
	})
	.nullable();
const inputProrationRounding587 = z
	.strictObject({
		access: inputAccess586.optional(),
		invoice: inputAccess586.optional(),
	})
	.nullable();
const inputUpdateRecurringCommitsItem588 = z.strictObject({
	recurring_commit_id: z.uuid(),
	access_amount: inputAccessAmount585.optional(),
	invoice_amount: inputAccessAmount585.optional(),
	ending_before: z.iso.datetime({ offset: true }).nullable().optional(),
	rate_type: z
		.literal(['LIST_RATE', 'list_rate', 'COMMIT_RATE', 'commit_rate'])
		.optional(),
	proration_rounding: inputProrationRounding587.optional(),
});
const inputUpdateRecurringCreditsItem589 = z.strictObject({
	recurring_credit_id: z.uuid(),
	access_amount: inputAccessAmount585.optional(),
	ending_before: z.iso.datetime({ offset: true }).nullable().optional(),
	rate_type: z
		.literal(['LIST_RATE', 'list_rate', 'COMMIT_RATE', 'commit_rate'])
		.optional(),
	proration_rounding: z
		.strictObject({ access: inputAccess586.optional() })
		.nullable()
		.optional(),
});
const inputQuantityManagementModeUpdate590 = z.strictObject({
	quantity_management_mode: z.literal(['SEAT_BASED', 'seat_based']),
	seat_config: z.strictObject({ seat_group_key: z.string() }),
});
const inputQuantityUpdatesItem591 = z.strictObject({
	quantity: z.number().optional(),
	quantity_delta: z.number().optional(),
	starting_at: z.iso.datetime({ offset: true }),
});
const inputAddSeatIdsItem592 = z.strictObject({
	seat_ids: z.array(z.string()),
	starting_at: z.iso.datetime({ offset: true }),
});
const inputAddUnassignedSeatsItem593 = z.strictObject({
	quantity: z.number().min(1),
	starting_at: z.iso.datetime({ offset: true }),
});
const inputSeatUpdates594 = z.strictObject({
	add_seat_ids: z.array(inputAddSeatIdsItem592).optional(),
	remove_seat_ids: z.array(inputAddSeatIdsItem592).optional(),
	add_unassigned_seats: z.array(inputAddUnassignedSeatsItem593).optional(),
	remove_unassigned_seats: z.array(inputAddUnassignedSeatsItem593).optional(),
});
const inputUpdateSubscriptionsItem595 = z.strictObject({
	subscription_id: z.uuid(),
	name: z.string().optional(),
	ending_before: z.iso.datetime({ offset: true }).nullable().optional(),
	quantity_management_mode_update:
		inputQuantityManagementModeUpdate590.optional(),
	quantity_updates: z.array(inputQuantityUpdatesItem591).optional(),
	seat_updates: inputSeatUpdates594.optional(),
	proration_rounding: inputAccess586.optional(),
});
const inputCommit596 = z.strictObject({
	product_id: z.string().optional(),
	name: z.string().optional(),
	description: z.string().optional(),
	priority: z.number().nullable().optional(),
});
const inputCap597 = z
	.strictObject({ spend_tracker_alias: z.string(), amount: z.number() })
	.nullable();
const inputDiscountConfiguration598 = z
	.strictObject({
		payment_fraction: z.number().nullable().optional(),
		cap: inputCap597.optional(),
	})
	.nullable();
const inputUpdateSpendThresholdConfiguration599 = z.strictObject({
	is_enabled: z.boolean().optional(),
	threshold_amount: z.number().optional(),
	commit: inputCommit596.optional(),
	payment_gate_config: inputPaymentGateConfig332.optional(),
	discount_configuration: inputDiscountConfiguration598.optional(),
});
const inputDuration600 = z
	.strictObject({
		value: z.int(),
		unit: z.literal(['DAYS', 'WEEKS', 'MONTHS', 'YEARS']),
	})
	.nullable();
const inputCommit601 = z.strictObject({
	product_id: z.string().optional(),
	name: z.string().optional(),
	description: z.string().optional(),
	priority: z.number().nullable().optional(),
	applicable_product_ids: z.array(z.uuid()).nullable().optional(),
	applicable_product_tags: z.array(z.string()).nullable().optional(),
	specifiers: z.array(inputSpecifiersItem305).nullable().optional(),
	duration: inputDuration600.optional(),
	rollover_fraction: z.number().nullable().optional(),
	rate_type: responseRateType546.optional(),
});
const inputThresholdBalanceSpecifiers602 = z
	.array(z.strictObject({ exclude: z.array(inputExcludeItem339) }))
	.nullable();
const inputUpdatePrepaidBalanceThresholdConfiguration603 = z.strictObject({
	is_enabled: z.boolean().optional(),
	threshold_amount: z.number().optional(),
	recharge_to_amount: z.number().optional(),
	custom_credit_type_id: z.uuid().nullable().optional(),
	commit: inputCommit601.optional(),
	payment_gate_config: inputPaymentGateConfig332.optional(),
	discount_configuration: inputDiscountConfiguration598.optional(),
	threshold_balance_specifiers: inputThresholdBalanceSpecifiers602.optional(),
});
const inputEditContractV2Body604 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	uniqueness_key: z.string().min(1).max(128).optional(),
	add_commits: z.array(inputAddCommitsItem562).optional(),
	add_credits: z.array(inputAddCreditsItem309).optional(),
	add_recurring_commits: z.array(inputAddRecurringCommitsItem564).optional(),
	add_recurring_credits: z.array(inputAddRecurringCreditsItem565).optional(),
	add_discounts: z.array(inputAddDiscountsItem566).optional(),
	add_overrides: z.array(inputAddOverridesItem568).optional(),
	add_scheduled_charges: z.array(inputAddDiscountsItem566).optional(),
	add_professional_services: z
		.array(inputProfessionalServicesItem353)
		.optional(),
	add_reseller_royalties: z.array(inputResellerRoyaltiesItem372).optional(),
	add_subscriptions: z.array(inputAddSubscriptionsItem328).optional(),
	add_spend_threshold_configuration:
		inputSetSpendThresholdConfiguration335.optional(),
	add_prepaid_balance_threshold_configuration:
		inputAddPrepaidBalanceThresholdConfiguration570.optional(),
	add_billing_provider_configuration_update:
		inputAddBillingProviderConfigurationUpdate573.optional(),
	add_revenue_system_configuration_update:
		inputAddRevenueSystemConfigurationUpdate576.optional(),
	add_spend_trackers: z.array(inputAddSpendTrackersItem320).optional(),
	add_credit_type_conversion_overrides: z
		.array(inputAddCreditTypeConversionOverridesItem321)
		.optional(),
	update_contract_name: z.string().nullable().optional(),
	update_scheduled_charges: z
		.array(inputUpdateScheduledChargesItem580)
		.optional(),
	update_commits: z.array(inputUpdateCommitsItem583).optional(),
	update_credits: z.array(inputUpdateCreditsItem584).optional(),
	update_recurring_commits: z
		.array(inputUpdateRecurringCommitsItem588)
		.optional(),
	update_recurring_credits: z
		.array(inputUpdateRecurringCreditsItem589)
		.optional(),
	update_subscriptions: z.array(inputUpdateSubscriptionsItem595).optional(),
	update_spend_threshold_configuration:
		inputUpdateSpendThresholdConfiguration599.optional(),
	update_prepaid_balance_threshold_configuration:
		inputUpdatePrepaidBalanceThresholdConfiguration603.optional(),
	update_contract_end_date: z.iso
		.datetime({ offset: true })
		.nullable()
		.optional(),
	update_net_payment_terms_days: z.number().nullable().optional(),
	allow_contract_ending_before_finalized_invoice: z.boolean().optional(),
	allow_subhour_alignment: z.boolean().optional(),
	archive_commits: z.array(z.strictObject({ id: z.uuid() })).optional(),
	archive_credits: z.array(z.strictObject({ id: z.uuid() })).optional(),
	archive_scheduled_charges: z
		.array(z.strictObject({ id: z.uuid() }))
		.optional(),
	archive_spend_trackers: z.array(z.string()).optional(),
	remove_overrides: z.array(z.strictObject({ id: z.uuid() })).optional(),
	add_stripe_metadata: z
		.strictObject({ subscription_id: z.string() })
		.optional(),
	update_stripe_metadata: z
		.strictObject({ subscription_id: z.string().nullable() })
		.optional(),
});
const responseData605 = responseObject({
	id: z.string().min(1),
	edit: responseDataItem555.nullish(),
});
const args115 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputEditContractV2Body604.optional(),
});
const result115 = responseObject({ data: responseData605 });
const inputEditCommitV2Body606 = z.strictObject({
	customer_id: z.uuid(),
	commit_id: z.uuid(),
	name: z.string().optional(),
	description: z.string().optional(),
	access_schedule: inputAccessSchedule582.optional(),
	invoice_schedule: inputInvoiceSchedule579.optional(),
	invoice_contract_id: z.uuid().optional(),
	applicable_product_ids: z.array(z.uuid()).nullable().optional(),
	applicable_product_tags: z.array(z.string()).nullable().optional(),
	applicable_contract_ids: z.array(z.uuid()).nullable().optional(),
	specifiers: z.array(inputSpecifiersItem305).nullable().optional(),
	product_id: z.uuid().optional(),
	priority: z.number().nullable().optional(),
	rate_type: z
		.literal(['LIST_RATE', 'list_rate', 'COMMIT_RATE', 'commit_rate'])
		.optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
});
const args116 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputEditCommitV2Body606.optional(),
});
const inputEditCreditV2Body607 = z.strictObject({
	customer_id: z.uuid(),
	credit_id: z.uuid(),
	name: z.string().optional(),
	description: z.string().optional(),
	access_schedule: inputAccessSchedule582.optional(),
	applicable_product_ids: z.array(z.uuid()).nullable().optional(),
	applicable_product_tags: z.array(z.string()).nullable().optional(),
	applicable_contract_ids: z.array(z.uuid()).nullable().optional(),
	specifiers: z.array(inputSpecifiersItem305).nullable().optional(),
	product_id: z.uuid().optional(),
	priority: z.number().nullable().optional(),
	rate_type: z
		.literal(['LIST_RATE', 'list_rate', 'COMMIT_RATE', 'commit_rate'])
		.optional(),
	hierarchy_configuration: z
		.strictObject({ child_access: inputChildAccess307 })
		.optional(),
});
const args117 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputEditCreditV2Body607.optional(),
});
const args118 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z
		.strictObject({ customer_id: z.uuid(), commit_id: z.uuid() })
		.optional(),
});
const args119 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z
		.strictObject({ customer_id: z.uuid(), credit_id: z.uuid() })
		.optional(),
});
const inputMoveToHistoryV2Body608 = z.strictObject({
	customer_id: z.uuid(),
	contract_id: z.uuid(),
	commit_ids: z.array(z.uuid()).optional(),
	credit_ids: z.array(z.uuid()).optional(),
	dry_run: z.boolean().optional(),
});
const responseData609 = responseObject({
	historical_count: z.number(),
	historical_commit_ids: z.array(z.string()),
	historical_credit_ids: z.array(z.string()),
	skipped_commit_reasons: z.array(
		responseObject({ commit_id: z.string(), reason: z.string() }),
	),
	skipped_credit_reasons: z.array(
		responseObject({ credit_id: z.string(), reason: z.string() }),
	),
	skipped_count: z.number(),
});
const args120 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputMoveToHistoryV2Body608.optional(),
});
const result120 = responseObject({ data: responseData609 });
const inputCreateNotificationConfigV2Body610 = z.strictObject({
	name: z.string(),
	policy: z.strictObject({ type: z.string(), offset: z.string() }),
	uniqueness_key: z.string().min(1).max(128).optional(),
});
const responseData611 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	type: z.string(),
	policy: responseObject({ type: z.string(), offset: z.string() }),
	environment_type: z.string(),
	created_at: z.string(),
	created_by: z.string(),
	archived_at: z.string().nullable(),
});
const args121 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateNotificationConfigV2Body610.optional(),
});
const result121 = responseObject({ data: responseData611 });
const inputListOffsetNotificationConfigsV2Body612 = z.strictObject({
	limit: z.number().optional(),
	cursor: z.string().optional(),
	archive_filter: z.literal(['ARCHIVED', 'NOT_ARCHIVED', 'ALL']).optional(),
});
const responseListOffsetNotificationConfigsV2Result613 = responseObject({
	data: z.array(responseData611),
	cursor: z.string().nullable().nullish(),
});
const args123 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputListOffsetNotificationConfigsV2Body612.optional(),
});
const responseDataItem614 = responseObject({
	type: z.string(),
	is_enabled: z.boolean().nullish(),
	policy: responseObject({ type: z.string() }),
});
const responseListSystemNotificationConfigsV2Result615 = responseObject({
	data: z.array(responseDataItem614),
	cursor: z.string().nullable().nullish(),
});
const args124 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputPolicy616 = z.union([
	z.strictObject({ type: z.string(), offset: z.string() }),
	z.strictObject({ type: z.string() }),
]);
const inputEditNotificationConfigV2Body617 = z.strictObject({
	id: z.uuid().optional(),
	is_enabled: z.boolean().optional(),
	policy: inputPolicy616,
});
const responseEditNotificationConfigV2Result618 = responseObject({
	data: z.union([responseDataItem614, responseData611]),
});
const args125 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputEditNotificationConfigV2Body617.optional(),
});
const operations: {
	'approvalRequests.submitApprovalRequestsV1': ReturnType<
		typeof operation<typeof args0, typeof result0>
	>;
	'approvalRequests.listApprovalRequestsV1': ReturnType<
		typeof operation<typeof args1, typeof responseListApprovalRequestsV1Result5>
	>;
	'approvalRequests.getApprovalRequestV1': ReturnType<
		typeof operation<typeof args2, typeof result0>
	>;
	'approvalRequests.approveApprovalRequestV1': ReturnType<
		typeof operation<typeof args3, typeof result0>
	>;
	'approvalRequests.denyApprovalRequestV1': ReturnType<
		typeof operation<typeof args3, typeof result0>
	>;
	'alerts.archiveAlertV1': ReturnType<
		typeof operation<typeof args5, typeof result5>
	>;
	'alerts.createAlertV1': ReturnType<
		typeof operation<typeof args6, typeof result5>
	>;
	'billableMetrics.createBillableMetricV1V1': ReturnType<
		typeof operation<typeof args7, typeof result5>
	>;
	'billableMetrics.archiveBillableMetricV1': ReturnType<
		typeof operation<typeof args8, typeof result5>
	>;
	'alerts.getCustomerAlertV1': ReturnType<
		typeof operation<typeof args9, typeof result9>
	>;
	'alerts.listCustomerAlertsV1': ReturnType<
		typeof operation<typeof args10, typeof responseListCustomerAlertsV1Result34>
	>;
	'alerts.resetCustomerAlertsV1': ReturnType<
		typeof operation<typeof args11, typeof result11>
	>;
	'settings.listCreditTypesV1': ReturnType<
		typeof operation<typeof args12, typeof responseListCreditTypesV1Result36>
	>;
	'settings.createCreditTypeV1': ReturnType<
		typeof operation<typeof args13, typeof result5>
	>;
	'settings.archiveCreditTypeV1': ReturnType<
		typeof operation<typeof args8, typeof result5>
	>;
	'usage.ingestV1': ReturnType<
		typeof operation<typeof args15, typeof result11>
	>;
	'usage.getPagedUsageV1': ReturnType<
		typeof operation<typeof args16, typeof responseGetPagedUsageV1Result42>
	>;
	'usage.getUsageBatchV1': ReturnType<
		typeof operation<typeof args17, typeof responseGetUsageBatchV1Result47>
	>;
	'usage.searchEventsV1': ReturnType<
		typeof operation<typeof args18, typeof result18>
	>;
	'billableMetrics.getBillableMetricV1': ReturnType<
		typeof operation<typeof args19, typeof result19>
	>;
	'billableMetrics.updateBillableMetricV1': ReturnType<
		typeof operation<typeof args20, typeof result5>
	>;
	'billableMetrics.listAllBillableMetricsV1': ReturnType<
		typeof operation<
			typeof args21,
			typeof responseListAllBillableMetricsV1Result54
		>
	>;
	'customers.setCustomerBillableStatusV1': ReturnType<
		typeof operation<typeof args22, typeof result22>
	>;
	'customers.archiveCustomerV1': ReturnType<
		typeof operation<typeof args8, typeof result5>
	>;
	'customers.getCustomerV1': ReturnType<
		typeof operation<typeof args24, typeof result24>
	>;
	'billableMetrics.listBillableMetricsV1': ReturnType<
		typeof operation<
			typeof args25,
			typeof responseListBillableMetricsV1Result60
		>
	>;
	'customers.listCustomersV1': ReturnType<
		typeof operation<typeof args26, typeof responseListCustomersV1Result61>
	>;
	'customers.createCustomerV1': ReturnType<
		typeof operation<typeof args27, typeof result27>
	>;
	'customers.setIngestAliasesV1': ReturnType<
		typeof operation<typeof args28, typeof result11>
	>;
	'customers.setCustomerNameV1': ReturnType<
		typeof operation<typeof args29, typeof result27>
	>;
	'customers.updateCustomerConfigV1': ReturnType<
		typeof operation<typeof args30, typeof result11>
	>;
	'invoices.chargeSeatsV1': ReturnType<
		typeof operation<typeof args31, typeof responseChargeSeatsV1Result89>
	>;
	'invoices.listInvoicesV1': ReturnType<
		typeof operation<typeof args32, typeof responseListInvoicesV1Result90>
	>;
	'invoices.listBreakdownInvoicesV1': ReturnType<
		typeof operation<
			typeof args33,
			typeof responseListBreakdownInvoicesV1Result92
		>
	>;
	'invoices.getInvoiceV1': ReturnType<
		typeof operation<typeof args34, typeof result34>
	>;
	'invoices.listSpendBreakdownInvoicesV1': ReturnType<
		typeof operation<
			typeof args35,
			typeof responseListSpendBreakdownInvoicesV1Result96
		>
	>;
	'invoices.voidInvoiceV1': ReturnType<
		typeof operation<typeof args8, typeof responseVoidInvoiceV1Result97>
	>;
	'invoices.regenerateInvoiceV1': ReturnType<
		typeof operation<typeof args8, typeof responseVoidInvoiceV1Result97>
	>;
	'invoices.previewCustomerEventsV1': ReturnType<
		typeof operation<typeof args38, typeof result38>
	>;
	'settings.listConfiguredBillingProvidersV1': ReturnType<
		typeof operation<
			typeof args39,
			typeof responseListConfiguredBillingProvidersV1Result101
		>
	>;
	'customers.getCustomerBillingProviderConfigurationsV1': ReturnType<
		typeof operation<typeof args40, typeof result40>
	>;
	'customers.getCustomerRevenueSystemConfigurationsV1': ReturnType<
		typeof operation<typeof args41, typeof result41>
	>;
	'customers.setCustomerBillingProviderConfigurationsV1': ReturnType<
		typeof operation<typeof args42, typeof result42>
	>;
	'customers.archiveCustomerBillingProviderConfigurationsV1': ReturnType<
		typeof operation<typeof args43, typeof result43>
	>;
	'customers.setCustomerRevenueSystemConfigurationsV1': ReturnType<
		typeof operation<typeof args44, typeof result41>
	>;
	'customers.archiveCustomerRevenueSystemConfigurationsV1': ReturnType<
		typeof operation<typeof args45, typeof result45>
	>;
	'security.getAuditLogsV1': ReturnType<
		typeof operation<typeof args46, typeof responseGetAuditLogsV1Result116>
	>;
	'security.getServicesV1': ReturnType<
		typeof operation<typeof args47, typeof result47>
	>;
	'customFields.addCustomFieldKeyV1': ReturnType<
		typeof operation<typeof args48, typeof result11>
	>;
	'customFields.disableCustomFieldKeyV1': ReturnType<
		typeof operation<typeof args49, typeof result11>
	>;
	'customFields.setCustomFieldsV1': ReturnType<
		typeof operation<typeof args50, typeof result11>
	>;
	'customFields.deleteCustomFieldsV1': ReturnType<
		typeof operation<typeof args51, typeof result11>
	>;
	'customFields.listCustomFieldKeysV1': ReturnType<
		typeof operation<
			typeof args52,
			typeof responseListCustomFieldKeysV1Result123
		>
	>;
	'products.getProductV1': ReturnType<
		typeof operation<typeof args8, typeof result53>
	>;
	'products.listProductsV1': ReturnType<
		typeof operation<typeof args54, typeof responseListProductsV1Result132>
	>;
	'products.createProductV1': ReturnType<
		typeof operation<typeof args55, typeof result5>
	>;
	'products.updateProductV1': ReturnType<
		typeof operation<typeof args56, typeof result5>
	>;
	'products.archiveProductListItemV1': ReturnType<
		typeof operation<typeof args57, typeof result5>
	>;
	'rateCards.getRateScheduleV1': ReturnType<
		typeof operation<typeof args58, typeof responseGetRateScheduleV1Result145>
	>;
	'rateCards.getRatesV1': ReturnType<
		typeof operation<typeof args59, typeof responseGetRateScheduleV1Result145>
	>;
	'rateCards.getRateCardV1': ReturnType<
		typeof operation<typeof args8, typeof result60>
	>;
	'rateCards.listRateCardsV1': ReturnType<
		typeof operation<typeof args61, typeof responseListRateCardsV1Result151>
	>;
	'rateCards.createRateCardV1': ReturnType<
		typeof operation<typeof args62, typeof result5>
	>;
	'rateCards.updateRateCardV1': ReturnType<
		typeof operation<typeof args63, typeof result5>
	>;
	'rateCards.archiveRateCardV1': ReturnType<
		typeof operation<typeof args8, typeof result5>
	>;
	'rateCards.addRateV1': ReturnType<
		typeof operation<typeof args65, typeof result65>
	>;
	'rateCards.addRatesV1': ReturnType<
		typeof operation<typeof args66, typeof result5>
	>;
	'rateCards.setRateCardProductsOrderV1': ReturnType<
		typeof operation<typeof args67, typeof result5>
	>;
	'rateCards.moveRateCardProductsV1': ReturnType<
		typeof operation<typeof args68, typeof result5>
	>;
	'contracts.getContractV1': ReturnType<
		typeof operation<typeof args69, typeof result69>
	>;
	'contracts.listContractsV1': ReturnType<
		typeof operation<typeof args70, typeof responseListContractsV1Result289>
	>;
	'contracts.createContractV1': ReturnType<
		typeof operation<typeof args71, typeof result71>
	>;
	'contracts.amendContractV1': ReturnType<
		typeof operation<typeof args72, typeof result5>
	>;
	'contracts.archiveContractV1': ReturnType<
		typeof operation<typeof args73, typeof result5>
	>;
	'contracts.activateDraftContractV1': ReturnType<
		typeof operation<typeof args74, typeof result71>
	>;
	'contracts.setUsageFilterV1': ReturnType<
		typeof operation<typeof args75, typeof result11>
	>;
	'creditsAndCommits.addManualBalanceLedgerEntryV1': ReturnType<
		typeof operation<typeof args76, typeof result11>
	>;
	'contracts.updateInvoiceIssueDateV1': ReturnType<
		typeof operation<typeof args77, typeof result5>
	>;
	'contracts.updateContractEndDateV1': ReturnType<
		typeof operation<typeof args78, typeof result5>
	>;
	'contracts.getContractRateScheduleV1': ReturnType<
		typeof operation<
			typeof args79,
			typeof responseGetContractRateScheduleV1Result382
		>
	>;
	'contracts.getSubscriptionQuantityHistoryV1': ReturnType<
		typeof operation<typeof args80, typeof result80>
	>;
	'contracts.getSubscriptionSeatsHistoryV1': ReturnType<
		typeof operation<
			typeof args81,
			typeof responseGetSubscriptionSeatsHistoryV1Result389
		>
	>;
	'contracts.getSubscriptionStatusV1': ReturnType<
		typeof operation<typeof args82, typeof result82>
	>;
	'creditsAndCommits.listCustomerCommitsV1': ReturnType<
		typeof operation<
			typeof args83,
			typeof responseListCustomerCommitsV1Result395
		>
	>;
	'creditsAndCommits.createCustomerCommitV1': ReturnType<
		typeof operation<typeof args84, typeof result5>
	>;
	'creditsAndCommits.updateCommitEndDateV1': ReturnType<
		typeof operation<typeof args85, typeof result5>
	>;
	'creditsAndCommits.releaseExternalPaymentGateThresholdCommitV1': ReturnType<
		typeof operation<typeof args86, typeof result11>
	>;
	'creditsAndCommits.disableCommitTrueupV1': ReturnType<
		typeof operation<typeof args87, typeof result5>
	>;
	'creditsAndCommits.listCustomerCreditsV1': ReturnType<
		typeof operation<
			typeof args88,
			typeof responseListCustomerCreditsV1Result401
		>
	>;
	'creditsAndCommits.createCustomerCreditV1': ReturnType<
		typeof operation<typeof args89, typeof result5>
	>;
	'creditsAndCommits.updateCreditEndDateV1': ReturnType<
		typeof operation<typeof args90, typeof result5>
	>;
	'creditsAndCommits.listHistoricalBalancesV1': ReturnType<
		typeof operation<
			typeof args91,
			typeof responseListHistoricalBalancesV1Result407
		>
	>;
	'creditsAndCommits.listCustomerBalancesV1': ReturnType<
		typeof operation<
			typeof args92,
			typeof responseListCustomerBalancesV1Result410
		>
	>;
	'creditsAndCommits.getNetBalanceV1': ReturnType<
		typeof operation<typeof args93, typeof responseGetNetBalanceV1Result414>
	>;
	'creditsAndCommits.listSeatBalancesV1': ReturnType<
		typeof operation<typeof args94, typeof responseListSeatBalancesV1Result425>
	>;
	'contracts.scheduleProServicesInvoiceV1': ReturnType<
		typeof operation<typeof args95, typeof result38>
	>;
	'contracts.createHistoricalContractUsageInvoicesV1': ReturnType<
		typeof operation<typeof args96, typeof result38>
	>;
	'contracts.createCustomerWithContractV1': ReturnType<
		typeof operation<typeof args97, typeof result97>
	>;
	'namedSchedules.getCustomerNamedScheduleV1': ReturnType<
		typeof operation<typeof args98, typeof result98>
	>;
	'namedSchedules.updateCustomerNamedScheduleV1': ReturnType<
		typeof operation<typeof args99, typeof result11>
	>;
	'namedSchedules.getContractNamedScheduleV1': ReturnType<
		typeof operation<typeof args100, typeof result98>
	>;
	'namedSchedules.listContractsNamedSchedulesV1': ReturnType<
		typeof operation<
			typeof args101,
			typeof responseListContractsNamedSchedulesV1Result442
		>
	>;
	'namedSchedules.updateContractNamedScheduleV1': ReturnType<
		typeof operation<typeof args102, typeof result11>
	>;
	'namedSchedules.getRateCardNamedScheduleV1': ReturnType<
		typeof operation<typeof args103, typeof result98>
	>;
	'namedSchedules.updateRateCardNamedScheduleV1': ReturnType<
		typeof operation<typeof args104, typeof result11>
	>;
	'contracts.createPackageV1': ReturnType<
		typeof operation<typeof args105, typeof result5>
	>;
	'packages.getPackageV1': ReturnType<
		typeof operation<typeof args106, typeof result106>
	>;
	'packages.listPackagesV1': ReturnType<
		typeof operation<typeof args107, typeof responseListPackagesV1Result490>
	>;
	'packages.archivePackageV1': ReturnType<
		typeof operation<typeof args106, typeof result5>
	>;
	'contracts.listContractsOnPackageV1': ReturnType<
		typeof operation<
			typeof args109,
			typeof responseListContractsOnPackageV1Result493
		>
	>;
	'webhooks.listWebhookDeliveriesV1': ReturnType<
		typeof operation<
			typeof args110,
			typeof responseListWebhookDeliveriesV1Result497
		>
	>;
	'webhooks.getWebhookDeliveryV1': ReturnType<
		typeof operation<typeof args111, typeof result111>
	>;
	'contracts.getContractV2': ReturnType<
		typeof operation<typeof args112, typeof result112>
	>;
	'contracts.getContractEditHistoryV2': ReturnType<
		typeof operation<typeof args113, typeof result113>
	>;
	'contracts.listContractsV2': ReturnType<
		typeof operation<typeof args114, typeof responseListContractsV2Result557>
	>;
	'contracts.editContractV2': ReturnType<
		typeof operation<typeof args115, typeof result115>
	>;
	'creditsAndCommits.editCommitV2': ReturnType<
		typeof operation<typeof args116, typeof result5>
	>;
	'creditsAndCommits.editCreditV2': ReturnType<
		typeof operation<typeof args117, typeof result5>
	>;
	'creditsAndCommits.archiveCommitV2': ReturnType<
		typeof operation<typeof args118, typeof result5>
	>;
	'creditsAndCommits.archiveCreditV2': ReturnType<
		typeof operation<typeof args119, typeof result5>
	>;
	'creditsAndCommits.moveToHistoryV2': ReturnType<
		typeof operation<typeof args120, typeof result120>
	>;
	'notifications.createNotificationConfigV2': ReturnType<
		typeof operation<typeof args121, typeof result121>
	>;
	'notifications.getNotificationConfigV2': ReturnType<
		typeof operation<typeof args8, typeof result121>
	>;
	'notifications.listOffsetNotificationConfigsV2': ReturnType<
		typeof operation<
			typeof args123,
			typeof responseListOffsetNotificationConfigsV2Result613
		>
	>;
	'notifications.listSystemNotificationConfigsV2': ReturnType<
		typeof operation<
			typeof args124,
			typeof responseListSystemNotificationConfigsV2Result615
		>
	>;
	'notifications.editNotificationConfigV2': ReturnType<
		typeof operation<
			typeof args125,
			typeof responseEditNotificationConfigV2Result618
		>
	>;
	'notifications.archiveNotificationConfigV2': ReturnType<
		typeof operation<typeof args8, typeof result121>
	>;
} = {
	'approvalRequests.submitApprovalRequestsV1': operation(
		'approvalRequests.submitApprovalRequestsV1',
		'destructive',
		'Submit a write operation for human approval',
		args0,
		result0,
		{
			path: '/v1/approval_requests',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'approvalRequests.listApprovalRequestsV1': operation(
		'approvalRequests.listApprovalRequestsV1',
		'read',
		'List approval requests',
		args1,
		responseListApprovalRequestsV1Result5,
		{
			path: '/v1/approval_requests',
			method: 'GET',
			fields: {
				status: ['query', 'status'],
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				created_before: ['query', 'created_before'],
				created_after: ['query', 'created_after'],
			},
		},
	),
	'approvalRequests.getApprovalRequestV1': operation(
		'approvalRequests.getApprovalRequestV1',
		'read',
		'Get an approval request',
		args2,
		result0,
		{
			path: '/v1/approval_requests/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'approvalRequests.approveApprovalRequestV1': operation(
		'approvalRequests.approveApprovalRequestV1',
		'destructive',
		'Approve a pending approval request',
		args3,
		result0,
		{
			path: '/v1/approval_requests/{id}/approve',
			method: 'POST',
			fields: {
				id: ['path', 'id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'approvalRequests.denyApprovalRequestV1': operation(
		'approvalRequests.denyApprovalRequestV1',
		'destructive',
		'Deny a pending approval request',
		args3,
		result0,
		{
			path: '/v1/approval_requests/{id}/deny',
			method: 'POST',
			fields: {
				id: ['path', 'id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'alerts.archiveAlertV1': operation(
		'alerts.archiveAlertV1',
		'destructive',
		'Archive a threshold notification',
		args5,
		result5,
		{
			path: '/v1/alerts/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'alerts.createAlertV1': operation(
		'alerts.createAlertV1',
		'destructive',
		'Create a threshold notification',
		args6,
		result5,
		{
			path: '/v1/alerts/create',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'billableMetrics.createBillableMetricV1V1': operation(
		'billableMetrics.createBillableMetricV1V1',
		'write',
		'Create a billable metric',
		args7,
		result5,
		{
			path: '/v1/billable-metrics/create',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'billableMetrics.archiveBillableMetricV1': operation(
		'billableMetrics.archiveBillableMetricV1',
		'destructive',
		'Archive a billable metric',
		args8,
		result5,
		{
			path: '/v1/billable-metrics/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'alerts.getCustomerAlertV1': operation(
		'alerts.getCustomerAlertV1',
		'read',
		'Get a threshold notification',
		args9,
		result9,
		{
			path: '/v1/customer-alerts/get',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'alerts.listCustomerAlertsV1': operation(
		'alerts.listCustomerAlertsV1',
		'read',
		'Get all threshold notifications',
		args10,
		responseListCustomerAlertsV1Result34,
		{
			path: '/v1/customer-alerts/list',
			method: 'POST',
			fields: {
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'alerts.resetCustomerAlertsV1': operation(
		'alerts.resetCustomerAlertsV1',
		'destructive',
		'Reset a threshold notification',
		args11,
		result11,
		{
			path: '/v1/customer-alerts/reset',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'settings.listCreditTypesV1': operation(
		'settings.listCreditTypesV1',
		'read',
		'List pricing units',
		args12,
		responseListCreditTypesV1Result36,
		{
			path: '/v1/credit-types/list',
			method: 'GET',
			fields: { limit: ['query', 'limit'], next_page: ['query', 'next_page'] },
		},
	),
	'settings.createCreditTypeV1': operation(
		'settings.createCreditTypeV1',
		'write',
		'Create a pricing unit',
		args13,
		result5,
		{
			path: '/v1/credit-types/create',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'settings.archiveCreditTypeV1': operation(
		'settings.archiveCreditTypeV1',
		'destructive',
		'Archive a pricing unit',
		args8,
		result5,
		{
			path: '/v1/credit-types/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'usage.ingestV1': operation(
		'usage.ingestV1',
		'destructive',
		'Ingest events',
		args15,
		result11,
		{
			path: '/v1/ingest',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'usage.getPagedUsageV1': operation(
		'usage.getPagedUsageV1',
		'read',
		'Get usage data with paginated groupings',
		args16,
		responseGetPagedUsageV1Result42,
		{
			path: '/v1/usage/groups',
			method: 'POST',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'usage.getUsageBatchV1': operation(
		'usage.getUsageBatchV1',
		'read',
		'Get batched usage data',
		args17,
		responseGetUsageBatchV1Result47,
		{
			path: '/v1/usage',
			method: 'POST',
			fields: {
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'usage.searchEventsV1': operation(
		'usage.searchEventsV1',
		'read',
		'Search events',
		args18,
		result18,
		{
			path: '/v1/events/search',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'billableMetrics.getBillableMetricV1': operation(
		'billableMetrics.getBillableMetricV1',
		'read',
		'Get a billable metric',
		args19,
		result19,
		{
			path: '/v1/billable-metrics/{billable_metric_id}',
			method: 'GET',
			fields: { billable_metric_id: ['path', 'billable_metric_id'] },
		},
	),
	'billableMetrics.updateBillableMetricV1': operation(
		'billableMetrics.updateBillableMetricV1',
		'destructive',
		'Update a billable metric',
		args20,
		result5,
		{
			path: '/v1/billable-metrics/{billable_metric_id}',
			method: 'PUT',
			fields: { billable_metric_id: ['path', 'billable_metric_id'] },
		},
	),
	'billableMetrics.listAllBillableMetricsV1': operation(
		'billableMetrics.listAllBillableMetricsV1',
		'read',
		'List all billable metrics',
		args21,
		responseListAllBillableMetricsV1Result54,
		{
			path: '/v1/billable-metrics',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				include_archived: ['query', 'include_archived'],
			},
		},
	),
	'customers.setCustomerBillableStatusV1': operation(
		'customers.setCustomerBillableStatusV1',
		'destructive',
		'Set customer billable status',
		args22,
		result22,
		{
			path: '/v1/customers/setBillableStatus',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customers.archiveCustomerV1': operation(
		'customers.archiveCustomerV1',
		'destructive',
		'Archive a customer',
		args8,
		result5,
		{
			path: '/v1/customers/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customers.getCustomerV1': operation(
		'customers.getCustomerV1',
		'read',
		'Get a customer',
		args24,
		result24,
		{
			path: '/v1/customers/{customer_id}',
			method: 'GET',
			fields: { customer_id: ['path', 'customer_id'] },
		},
	),
	'billableMetrics.listBillableMetricsV1': operation(
		'billableMetrics.listBillableMetricsV1',
		'read',
		'Get billable metrics for a customer',
		args25,
		responseListBillableMetricsV1Result60,
		{
			path: '/v1/customers/{customer_id}/billable-metrics',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				on_current_plan: ['query', 'on_current_plan'],
				include_archived: ['query', 'include_archived'],
			},
		},
	),
	'customers.listCustomersV1': operation(
		'customers.listCustomersV1',
		'read',
		'List customers',
		args26,
		responseListCustomersV1Result61,
		{
			path: '/v1/customers',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				ingest_alias: ['query', 'ingest_alias'],
				customer_ids: ['query', 'customer_ids'],
				only_archived: ['query', 'only_archived'],
				salesforce_account_ids: ['query', 'salesforce_account_ids'],
				stripe_customer_id: ['query', 'stripe_customer_id'],
			},
		},
	),
	'customers.createCustomerV1': operation(
		'customers.createCustomerV1',
		'write',
		'Create a customer',
		args27,
		result27,
		{
			path: '/v1/customers',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customers.setIngestAliasesV1': operation(
		'customers.setIngestAliasesV1',
		'destructive',
		'Create or update customer ingest aliases',
		args28,
		result11,
		{
			path: '/v1/customers/{customer_id}/setIngestAliases',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 200,
		},
	),
	'customers.setCustomerNameV1': operation(
		'customers.setCustomerNameV1',
		'write',
		'Update a customer name',
		args29,
		result27,
		{
			path: '/v1/customers/{customer_id}/setName',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'customers.updateCustomerConfigV1': operation(
		'customers.updateCustomerConfigV1',
		'destructive',
		'Update a customer configuration',
		args30,
		result11,
		{
			path: '/v1/customers/{customer_id}/updateConfig',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 200,
		},
	),
	'invoices.chargeSeatsV1': operation(
		'invoices.chargeSeatsV1',
		'destructive',
		'Invoice seats',
		args31,
		responseChargeSeatsV1Result89,
		{
			path: '/v1/customers/{customer_id}/invoices/invoice_seats',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoices.listInvoicesV1': operation(
		'invoices.listInvoicesV1',
		'read',
		'List invoices',
		args32,
		responseListInvoicesV1Result90,
		{
			path: '/v1/customers/{customer_id}/invoices',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				status: ['query', 'status'],
				type: ['query', 'type'],
				skip_zero_qty_line_items: ['query', 'skip_zero_qty_line_items'],
				sort: ['query', 'sort'],
				credit_type_id: ['query', 'credit_type_id'],
				contract_id: ['query', 'contract_id'],
				starting_on: ['query', 'starting_on'],
				ending_before: ['query', 'ending_before'],
				webhook_notification_id: ['query', 'webhook_notification_id'],
				include_historical_commit_invoices: [
					'query',
					'include_historical_commit_invoices',
				],
			},
		},
	),
	'invoices.listBreakdownInvoicesV1': operation(
		'invoices.listBreakdownInvoicesV1',
		'read',
		'List invoice breakdowns',
		args33,
		responseListBreakdownInvoicesV1Result92,
		{
			path: '/v1/customers/{customer_id}/invoices/breakdowns',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				next_page: ['query', 'next_page'],
				status: ['query', 'status'],
				skip_zero_qty_line_items: ['query', 'skip_zero_qty_line_items'],
				limit: ['query', 'limit'],
				window_size: ['query', 'window_size'],
				sort: ['query', 'sort'],
				credit_type_id: ['query', 'credit_type_id'],
				starting_on: ['query', 'starting_on'],
				ending_before: ['query', 'ending_before'],
			},
		},
	),
	'invoices.getInvoiceV1': operation(
		'invoices.getInvoiceV1',
		'read',
		'Get an invoice',
		args34,
		result34,
		{
			path: '/v1/customers/{customer_id}/invoices/{invoice_id}',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				invoice_id: ['path', 'invoice_id'],
				skip_zero_qty_line_items: ['query', 'skip_zero_qty_line_items'],
			},
		},
	),
	'invoices.listSpendBreakdownInvoicesV1': operation(
		'invoices.listSpendBreakdownInvoicesV1',
		'read',
		'List spend invoice breakdowns',
		args35,
		responseListSpendBreakdownInvoicesV1Result96,
		{
			path: '/v1/customers/{customer_id}/invoices/spend-breakdowns',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				include_list_prices: ['query', 'include_list_prices'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoices.voidInvoiceV1': operation(
		'invoices.voidInvoiceV1',
		'destructive',
		'Void an invoice',
		args8,
		responseVoidInvoiceV1Result97,
		{
			path: '/v1/invoices/void',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'invoices.regenerateInvoiceV1': operation(
		'invoices.regenerateInvoiceV1',
		'destructive',
		'Regenerate an invoice',
		args8,
		responseVoidInvoiceV1Result97,
		{
			path: '/v1/invoices/regenerate',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'invoices.previewCustomerEventsV1': operation(
		'invoices.previewCustomerEventsV1',
		'read',
		'Preview events',
		args38,
		result38,
		{
			path: '/v1/customers/{customer_id}/previewEvents',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'settings.listConfiguredBillingProvidersV1': operation(
		'settings.listConfiguredBillingProvidersV1',
		'read',
		'List account-level billing providers',
		args39,
		responseListConfiguredBillingProvidersV1Result101,
		{
			path: '/v1/listConfiguredBillingProviders',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customers.getCustomerBillingProviderConfigurationsV1': operation(
		'customers.getCustomerBillingProviderConfigurationsV1',
		'read',
		'Fetch billing provider configurations for a customer',
		args40,
		result40,
		{
			path: '/v1/getCustomerBillingProviderConfigurations',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customers.getCustomerRevenueSystemConfigurationsV1': operation(
		'customers.getCustomerRevenueSystemConfigurationsV1',
		'read',
		'Fetch revenue system configurations for a customer',
		args41,
		result41,
		{
			path: '/v1/getCustomerRevenueSystemConfigurations',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customers.setCustomerBillingProviderConfigurationsV1': operation(
		'customers.setCustomerBillingProviderConfigurationsV1',
		'destructive',
		'Set billing provider configurations for a customer',
		args42,
		result42,
		{
			path: '/v1/setCustomerBillingProviderConfigurations',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customers.archiveCustomerBillingProviderConfigurationsV1': operation(
		'customers.archiveCustomerBillingProviderConfigurationsV1',
		'destructive',
		'Archive billing provider configurations for a customer',
		args43,
		result43,
		{
			path: '/v1/archiveCustomerBillingProviderConfigurations',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customers.setCustomerRevenueSystemConfigurationsV1': operation(
		'customers.setCustomerRevenueSystemConfigurationsV1',
		'destructive',
		'Set revenue system configurations for a customer',
		args44,
		result41,
		{
			path: '/v1/setCustomerRevenueSystemConfigurations',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customers.archiveCustomerRevenueSystemConfigurationsV1': operation(
		'customers.archiveCustomerRevenueSystemConfigurationsV1',
		'destructive',
		'Archive revenue system configurations for a customer',
		args45,
		result45,
		{
			path: '/v1/archiveCustomerRevenueSystemConfigurations',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'security.getAuditLogsV1': operation(
		'security.getAuditLogsV1',
		'read',
		'Get audit logs',
		args46,
		responseGetAuditLogsV1Result116,
		{
			path: '/v1/auditLogs',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				starting_on: ['query', 'starting_on'],
				ending_before: ['query', 'ending_before'],
				sort: ['query', 'sort'],
				resource_id: ['query', 'resource_id'],
				resource_type: ['query', 'resource_type'],
			},
		},
	),
	'security.getServicesV1': operation(
		'security.getServicesV1',
		'read',
		'Get services',
		args47,
		result47,
		{ path: '/v1/services', method: 'GET', fields: {} },
	),
	'customFields.addCustomFieldKeyV1': operation(
		'customFields.addCustomFieldKeyV1',
		'write',
		'Create a custom field key',
		args48,
		result11,
		{
			path: '/v1/customFields/addKey',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'customFields.disableCustomFieldKeyV1': operation(
		'customFields.disableCustomFieldKeyV1',
		'destructive',
		'Delete a custom field key',
		args49,
		result11,
		{
			path: '/v1/customFields/removeKey',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'customFields.setCustomFieldsV1': operation(
		'customFields.setCustomFieldsV1',
		'write',
		'Set custom field values',
		args50,
		result11,
		{
			path: '/v1/customFields/setValues',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'customFields.deleteCustomFieldsV1': operation(
		'customFields.deleteCustomFieldsV1',
		'destructive',
		'Delete custom fields',
		args51,
		result11,
		{
			path: '/v1/customFields/deleteValues',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'customFields.listCustomFieldKeysV1': operation(
		'customFields.listCustomFieldKeysV1',
		'read',
		'List custom field keys',
		args52,
		responseListCustomFieldKeysV1Result123,
		{
			path: '/v1/customFields/listKeys',
			method: 'POST',
			fields: {
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'products.getProductV1': operation(
		'products.getProductV1',
		'read',
		'Get a product',
		args8,
		result53,
		{
			path: '/v1/contract-pricing/products/get',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'products.listProductsV1': operation(
		'products.listProductsV1',
		'read',
		'List products',
		args54,
		responseListProductsV1Result132,
		{
			path: '/v1/contract-pricing/products/list',
			method: 'POST',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'products.createProductV1': operation(
		'products.createProductV1',
		'write',
		'Create a product',
		args55,
		result5,
		{
			path: '/v1/contract-pricing/products/create',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'products.updateProductV1': operation(
		'products.updateProductV1',
		'destructive',
		'Update a product',
		args56,
		result5,
		{
			path: '/v1/contract-pricing/products/update',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'products.archiveProductListItemV1': operation(
		'products.archiveProductListItemV1',
		'destructive',
		'Archive a product',
		args57,
		result5,
		{
			path: '/v1/contract-pricing/products/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'rateCards.getRateScheduleV1': operation(
		'rateCards.getRateScheduleV1',
		'read',
		'Get a rate schedule',
		args58,
		responseGetRateScheduleV1Result145,
		{
			path: '/v1/contract-pricing/rate-cards/getRateSchedule',
			method: 'POST',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'rateCards.getRatesV1': operation(
		'rateCards.getRatesV1',
		'read',
		'Get rates',
		args59,
		responseGetRateScheduleV1Result145,
		{
			path: '/v1/contract-pricing/rate-cards/getRates',
			method: 'POST',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'rateCards.getRateCardV1': operation(
		'rateCards.getRateCardV1',
		'read',
		'Get a rate card',
		args8,
		result60,
		{
			path: '/v1/contract-pricing/rate-cards/get',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'rateCards.listRateCardsV1': operation(
		'rateCards.listRateCardsV1',
		'read',
		'List rate cards',
		args61,
		responseListRateCardsV1Result151,
		{
			path: '/v1/contract-pricing/rate-cards/list',
			method: 'POST',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'rateCards.createRateCardV1': operation(
		'rateCards.createRateCardV1',
		'write',
		'Create a rate card',
		args62,
		result5,
		{
			path: '/v1/contract-pricing/rate-cards/create',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'rateCards.updateRateCardV1': operation(
		'rateCards.updateRateCardV1',
		'destructive',
		'Update a rate card',
		args63,
		result5,
		{
			path: '/v1/contract-pricing/rate-cards/update',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'rateCards.archiveRateCardV1': operation(
		'rateCards.archiveRateCardV1',
		'destructive',
		'Archive a rate card',
		args8,
		result5,
		{
			path: '/v1/contract-pricing/rate-cards/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'rateCards.addRateV1': operation(
		'rateCards.addRateV1',
		'destructive',
		'Add a rate',
		args65,
		result65,
		{
			path: '/v1/contract-pricing/rate-cards/addRate',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'rateCards.addRatesV1': operation(
		'rateCards.addRatesV1',
		'destructive',
		'Add rates',
		args66,
		result5,
		{
			path: '/v1/contract-pricing/rate-cards/addRates',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'rateCards.setRateCardProductsOrderV1': operation(
		'rateCards.setRateCardProductsOrderV1',
		'write',
		'Set the rate card products order',
		args67,
		result5,
		{
			path: '/v1/contract-pricing/rate-cards/setRateCardProductsOrder',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'rateCards.moveRateCardProductsV1': operation(
		'rateCards.moveRateCardProductsV1',
		'destructive',
		'Update the rate card products order',
		args68,
		result5,
		{
			path: '/v1/contract-pricing/rate-cards/moveRateCardProducts',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.getContractV1': operation(
		'contracts.getContractV1',
		'read',
		'Get a contract (v1)',
		args69,
		result69,
		{
			path: '/v1/contracts/get',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.listContractsV1': operation(
		'contracts.listContractsV1',
		'read',
		'List customer contracts (v1)',
		args70,
		responseListContractsV1Result289,
		{
			path: '/v1/contracts/list',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.createContractV1': operation(
		'contracts.createContractV1',
		'destructive',
		'Create a contract',
		args71,
		result71,
		{
			path: '/v1/contracts/create',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.amendContractV1': operation(
		'contracts.amendContractV1',
		'destructive',
		'Amend a contract',
		args72,
		result5,
		{
			path: '/v1/contracts/amend',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.archiveContractV1': operation(
		'contracts.archiveContractV1',
		'destructive',
		'Archive a contract',
		args73,
		result5,
		{
			path: '/v1/contracts/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.activateDraftContractV1': operation(
		'contracts.activateDraftContractV1',
		'destructive',
		'Activate a draft contract',
		args74,
		result71,
		{
			path: '/v1/contracts/activateDraft',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.setUsageFilterV1': operation(
		'contracts.setUsageFilterV1',
		'destructive',
		'Set a contract usage filter',
		args75,
		result11,
		{
			path: '/v1/contracts/setUsageFilter',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'creditsAndCommits.addManualBalanceLedgerEntryV1': operation(
		'creditsAndCommits.addManualBalanceLedgerEntryV1',
		'destructive',
		'Add a manual balance entry',
		args76,
		result11,
		{
			path: '/v1/contracts/addManualBalanceLedgerEntry',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'contracts.updateInvoiceIssueDateV1': operation(
		'contracts.updateInvoiceIssueDateV1',
		'destructive',
		'Update invoice issue date',
		args77,
		result5,
		{
			path: '/v1/contracts/updateInvoiceIssueDate',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.updateContractEndDateV1': operation(
		'contracts.updateContractEndDateV1',
		'destructive',
		'Update the contract end date',
		args78,
		result5,
		{
			path: '/v1/contracts/updateEndDate',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.getContractRateScheduleV1': operation(
		'contracts.getContractRateScheduleV1',
		'read',
		'Get the rate schedule for a contract',
		args79,
		responseGetContractRateScheduleV1Result382,
		{
			path: '/v1/contracts/getContractRateSchedule',
			method: 'POST',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'contracts.getSubscriptionQuantityHistoryV1': operation(
		'contracts.getSubscriptionQuantityHistoryV1',
		'read',
		'Get subscription quantity history',
		args80,
		result80,
		{
			path: '/v1/contracts/getSubscriptionQuantityHistory',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.getSubscriptionSeatsHistoryV1': operation(
		'contracts.getSubscriptionSeatsHistoryV1',
		'read',
		'Get subscription seats history',
		args81,
		responseGetSubscriptionSeatsHistoryV1Result389,
		{
			path: '/v1/contracts/getSubscriptionSeatsHistory',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.getSubscriptionStatusV1': operation(
		'contracts.getSubscriptionStatusV1',
		'read',
		'Get payment-gated subscription status',
		args82,
		result82,
		{
			path: '/v1/subscriptions/getStatus',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.listCustomerCommitsV1': operation(
		'creditsAndCommits.listCustomerCommitsV1',
		'read',
		'List commits',
		args83,
		responseListCustomerCommitsV1Result395,
		{
			path: '/v1/contracts/customerCommits/list',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.createCustomerCommitV1': operation(
		'creditsAndCommits.createCustomerCommitV1',
		'destructive',
		'Create a commit',
		args84,
		result5,
		{
			path: '/v1/contracts/customerCommits/create',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.updateCommitEndDateV1': operation(
		'creditsAndCommits.updateCommitEndDateV1',
		'destructive',
		'Update the commit end date',
		args85,
		result5,
		{
			path: '/v1/contracts/customerCommits/updateEndDate',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.releaseExternalPaymentGateThresholdCommitV1': operation(
		'creditsAndCommits.releaseExternalPaymentGateThresholdCommitV1',
		'destructive',
		'Release external payment gate threshold commit',
		args86,
		result11,
		{
			path: '/v1/contracts/commits/threshold-billing/release',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'creditsAndCommits.disableCommitTrueupV1': operation(
		'creditsAndCommits.disableCommitTrueupV1',
		'destructive',
		'Disable trueup for commit',
		args87,
		result5,
		{
			path: '/v1/contracts/commits/disableTrueup',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.listCustomerCreditsV1': operation(
		'creditsAndCommits.listCustomerCreditsV1',
		'read',
		'List credits',
		args88,
		responseListCustomerCreditsV1Result401,
		{
			path: '/v1/contracts/customerCredits/list',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.createCustomerCreditV1': operation(
		'creditsAndCommits.createCustomerCreditV1',
		'destructive',
		'Create a credit',
		args89,
		result5,
		{
			path: '/v1/contracts/customerCredits/create',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.updateCreditEndDateV1': operation(
		'creditsAndCommits.updateCreditEndDateV1',
		'destructive',
		'Update the credit end date',
		args90,
		result5,
		{
			path: '/v1/contracts/customerCredits/updateEndDate',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.listHistoricalBalancesV1': operation(
		'creditsAndCommits.listHistoricalBalancesV1',
		'read',
		'List historical balances',
		args91,
		responseListHistoricalBalancesV1Result407,
		{
			path: '/v1/contracts/historicalBalances/list',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.listCustomerBalancesV1': operation(
		'creditsAndCommits.listCustomerBalancesV1',
		'read',
		'List balances',
		args92,
		responseListCustomerBalancesV1Result410,
		{
			path: '/v1/contracts/customerBalances/list',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.getNetBalanceV1': operation(
		'creditsAndCommits.getNetBalanceV1',
		'read',
		'Get the net balance of a customer',
		args93,
		responseGetNetBalanceV1Result414,
		{
			path: '/v1/contracts/customerBalances/getNetBalance',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.listSeatBalancesV1': operation(
		'creditsAndCommits.listSeatBalancesV1',
		'read',
		'List seat balances',
		args94,
		responseListSeatBalancesV1Result425,
		{
			path: '/v1/contracts/seatBalances/list',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.scheduleProServicesInvoiceV1': operation(
		'contracts.scheduleProServicesInvoiceV1',
		'destructive',
		'Schedule ProService invoice',
		args95,
		result38,
		{
			path: '/v1/contracts/scheduleProServicesInvoice',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.createHistoricalContractUsageInvoicesV1': operation(
		'contracts.createHistoricalContractUsageInvoicesV1',
		'destructive',
		'Create historical invoices',
		args96,
		result38,
		{
			path: '/v1/contracts/createHistoricalInvoices',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.createCustomerWithContractV1': operation(
		'contracts.createCustomerWithContractV1',
		'destructive',
		'Create a customer and provision a contract.',
		args97,
		result97,
		{
			path: '/v1/composite/createCustomerWithContract',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'namedSchedules.getCustomerNamedScheduleV1': operation(
		'namedSchedules.getCustomerNamedScheduleV1',
		'read',
		"Get a customer's named schedule",
		args98,
		result98,
		{
			path: '/v1/customers/getNamedSchedule',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'namedSchedules.updateCustomerNamedScheduleV1': operation(
		'namedSchedules.updateCustomerNamedScheduleV1',
		'destructive',
		"Update a customer's named schedule",
		args99,
		result11,
		{
			path: '/v1/customers/updateNamedSchedule',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'namedSchedules.getContractNamedScheduleV1': operation(
		'namedSchedules.getContractNamedScheduleV1',
		'read',
		"Get a contract's named schedule",
		args100,
		result98,
		{
			path: '/v1/contracts/getNamedSchedule',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'namedSchedules.listContractsNamedSchedulesV1': operation(
		'namedSchedules.listContractsNamedSchedulesV1',
		'read',
		'List contract named schedules',
		args101,
		responseListContractsNamedSchedulesV1Result442,
		{
			path: '/v1/contracts/listNamedSchedules',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'namedSchedules.updateContractNamedScheduleV1': operation(
		'namedSchedules.updateContractNamedScheduleV1',
		'destructive',
		"Update a contract's named schedule",
		args102,
		result11,
		{
			path: '/v1/contracts/updateNamedSchedule',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'namedSchedules.getRateCardNamedScheduleV1': operation(
		'namedSchedules.getRateCardNamedScheduleV1',
		'read',
		"Get a rate card's named schedule",
		args103,
		result98,
		{
			path: '/v1/contract-pricing/rate-cards/getNamedSchedule',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'namedSchedules.updateRateCardNamedScheduleV1': operation(
		'namedSchedules.updateRateCardNamedScheduleV1',
		'destructive',
		"Update a rate card's named schedule",
		args104,
		result11,
		{
			path: '/v1/contract-pricing/rate-cards/updateNamedSchedule',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
			empty: 200,
		},
	),
	'contracts.createPackageV1': operation(
		'contracts.createPackageV1',
		'write',
		'Create a package',
		args105,
		result5,
		{
			path: '/v1/packages/create',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'packages.getPackageV1': operation(
		'packages.getPackageV1',
		'read',
		'Get a package',
		args106,
		result106,
		{
			path: '/v1/packages/get',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'packages.listPackagesV1': operation(
		'packages.listPackagesV1',
		'read',
		'List all packages',
		args107,
		responseListPackagesV1Result490,
		{
			path: '/v1/packages/list',
			method: 'POST',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'packages.archivePackageV1': operation(
		'packages.archivePackageV1',
		'destructive',
		'Archive a package',
		args106,
		result5,
		{
			path: '/v1/packages/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.listContractsOnPackageV1': operation(
		'contracts.listContractsOnPackageV1',
		'read',
		'List contracts associated with a package',
		args109,
		responseListContractsOnPackageV1Result493,
		{
			path: '/v1/packages/listContractsOnPackage',
			method: 'POST',
			fields: {
				limit: ['query', 'limit'],
				next_page: ['query', 'next_page'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'webhooks.listWebhookDeliveriesV1': operation(
		'webhooks.listWebhookDeliveriesV1',
		'read',
		'List triggered notifications by webhook',
		args110,
		responseListWebhookDeliveriesV1Result497,
		{
			path: '/v1/webhooks/{webhook_id}/triggered_notifications',
			method: 'POST',
			fields: {
				webhook_id: ['path', 'webhook_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'webhooks.getWebhookDeliveryV1': operation(
		'webhooks.getWebhookDeliveryV1',
		'read',
		'Get Triggered Notification and Delivery Attempts',
		args111,
		result111,
		{
			path: '/v1/webhooks/{webhook_id}/triggered_notifications/{triggered_notification_id}',
			method: 'GET',
			fields: {
				webhook_id: ['path', 'webhook_id'],
				triggered_notification_id: ['path', 'triggered_notification_id'],
			},
		},
	),
	'contracts.getContractV2': operation(
		'contracts.getContractV2',
		'read',
		'Get a contract (v2)',
		args112,
		result112,
		{
			path: '/v2/contracts/get',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.getContractEditHistoryV2': operation(
		'contracts.getContractEditHistoryV2',
		'read',
		'Get contract edit history',
		args113,
		result113,
		{
			path: '/v2/contracts/getEditHistory',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.listContractsV2': operation(
		'contracts.listContractsV2',
		'read',
		'List customer contracts (v2)',
		args114,
		responseListContractsV2Result557,
		{
			path: '/v2/contracts/list',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'contracts.editContractV2': operation(
		'contracts.editContractV2',
		'destructive',
		'Edit a contract',
		args115,
		result115,
		{
			path: '/v2/contracts/edit',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.editCommitV2': operation(
		'creditsAndCommits.editCommitV2',
		'destructive',
		'Edit a commit',
		args116,
		result5,
		{
			path: '/v2/contracts/commits/edit',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.editCreditV2': operation(
		'creditsAndCommits.editCreditV2',
		'destructive',
		'Edit a credit',
		args117,
		result5,
		{
			path: '/v2/contracts/credits/edit',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.archiveCommitV2': operation(
		'creditsAndCommits.archiveCommitV2',
		'destructive',
		'Archive a commit',
		args118,
		result5,
		{
			path: '/v2/contracts/commits/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.archiveCreditV2': operation(
		'creditsAndCommits.archiveCreditV2',
		'destructive',
		'Archive a credit',
		args119,
		result5,
		{
			path: '/v2/contracts/credits/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditsAndCommits.moveToHistoryV2': operation(
		'creditsAndCommits.moveToHistoryV2',
		'destructive',
		'Move commits and credits to historical',
		args120,
		result120,
		{
			path: '/v2/contracts/commits/moveToHistory',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'notifications.createNotificationConfigV2': operation(
		'notifications.createNotificationConfigV2',
		'destructive',
		'Create an offset lifecycle event notification configuration',
		args121,
		result121,
		{
			path: '/v2/notifications/create',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'notifications.getNotificationConfigV2': operation(
		'notifications.getNotificationConfigV2',
		'read',
		'Get an offset lifecycle event notification configuration',
		args8,
		result121,
		{
			path: '/v2/notifications/get',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'notifications.listOffsetNotificationConfigsV2': operation(
		'notifications.listOffsetNotificationConfigsV2',
		'read',
		'List offset lifecycle event notification configurations',
		args123,
		responseListOffsetNotificationConfigsV2Result613,
		{
			path: '/v2/notifications/offset/list',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'notifications.listSystemNotificationConfigsV2': operation(
		'notifications.listSystemNotificationConfigsV2',
		'read',
		'List system notification types',
		args124,
		responseListSystemNotificationConfigsV2Result615,
		{
			path: '/v2/notifications/system/list',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'notifications.editNotificationConfigV2': operation(
		'notifications.editNotificationConfigV2',
		'destructive',
		'Edit an offset or system notification',
		args125,
		responseEditNotificationConfigV2Result618,
		{
			path: '/v2/notifications/edit',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'notifications.archiveNotificationConfigV2': operation(
		'notifications.archiveNotificationConfigV2',
		'destructive',
		'Archive an offset lifecycle event notification configuration',
		args8,
		result121,
		{
			path: '/v2/notifications/archive',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
} as const;
export const metronomeEndpoints: {
	approvalRequests: {
		submitApprovalRequestsV1: Operations['approvalRequests.submitApprovalRequestsV1']['endpoint'];
		listApprovalRequestsV1: Operations['approvalRequests.listApprovalRequestsV1']['endpoint'];
		getApprovalRequestV1: Operations['approvalRequests.getApprovalRequestV1']['endpoint'];
		approveApprovalRequestV1: Operations['approvalRequests.approveApprovalRequestV1']['endpoint'];
		denyApprovalRequestV1: Operations['approvalRequests.denyApprovalRequestV1']['endpoint'];
	};
	alerts: {
		archiveAlertV1: Operations['alerts.archiveAlertV1']['endpoint'];
		createAlertV1: Operations['alerts.createAlertV1']['endpoint'];
		getCustomerAlertV1: Operations['alerts.getCustomerAlertV1']['endpoint'];
		listCustomerAlertsV1: Operations['alerts.listCustomerAlertsV1']['endpoint'];
		resetCustomerAlertsV1: Operations['alerts.resetCustomerAlertsV1']['endpoint'];
	};
	billableMetrics: {
		createBillableMetricV1V1: Operations['billableMetrics.createBillableMetricV1V1']['endpoint'];
		archiveBillableMetricV1: Operations['billableMetrics.archiveBillableMetricV1']['endpoint'];
		getBillableMetricV1: Operations['billableMetrics.getBillableMetricV1']['endpoint'];
		updateBillableMetricV1: Operations['billableMetrics.updateBillableMetricV1']['endpoint'];
		listAllBillableMetricsV1: Operations['billableMetrics.listAllBillableMetricsV1']['endpoint'];
		listBillableMetricsV1: Operations['billableMetrics.listBillableMetricsV1']['endpoint'];
	};
	settings: {
		listCreditTypesV1: Operations['settings.listCreditTypesV1']['endpoint'];
		createCreditTypeV1: Operations['settings.createCreditTypeV1']['endpoint'];
		archiveCreditTypeV1: Operations['settings.archiveCreditTypeV1']['endpoint'];
		listConfiguredBillingProvidersV1: Operations['settings.listConfiguredBillingProvidersV1']['endpoint'];
	};
	usage: {
		ingestV1: Operations['usage.ingestV1']['endpoint'];
		getPagedUsageV1: Operations['usage.getPagedUsageV1']['endpoint'];
		getUsageBatchV1: Operations['usage.getUsageBatchV1']['endpoint'];
		searchEventsV1: Operations['usage.searchEventsV1']['endpoint'];
	};
	customers: {
		setCustomerBillableStatusV1: Operations['customers.setCustomerBillableStatusV1']['endpoint'];
		archiveCustomerV1: Operations['customers.archiveCustomerV1']['endpoint'];
		getCustomerV1: Operations['customers.getCustomerV1']['endpoint'];
		listCustomersV1: Operations['customers.listCustomersV1']['endpoint'];
		createCustomerV1: Operations['customers.createCustomerV1']['endpoint'];
		setIngestAliasesV1: Operations['customers.setIngestAliasesV1']['endpoint'];
		setCustomerNameV1: Operations['customers.setCustomerNameV1']['endpoint'];
		updateCustomerConfigV1: Operations['customers.updateCustomerConfigV1']['endpoint'];
		getCustomerBillingProviderConfigurationsV1: Operations['customers.getCustomerBillingProviderConfigurationsV1']['endpoint'];
		getCustomerRevenueSystemConfigurationsV1: Operations['customers.getCustomerRevenueSystemConfigurationsV1']['endpoint'];
		setCustomerBillingProviderConfigurationsV1: Operations['customers.setCustomerBillingProviderConfigurationsV1']['endpoint'];
		archiveCustomerBillingProviderConfigurationsV1: Operations['customers.archiveCustomerBillingProviderConfigurationsV1']['endpoint'];
		setCustomerRevenueSystemConfigurationsV1: Operations['customers.setCustomerRevenueSystemConfigurationsV1']['endpoint'];
		archiveCustomerRevenueSystemConfigurationsV1: Operations['customers.archiveCustomerRevenueSystemConfigurationsV1']['endpoint'];
	};
	invoices: {
		chargeSeatsV1: Operations['invoices.chargeSeatsV1']['endpoint'];
		listInvoicesV1: Operations['invoices.listInvoicesV1']['endpoint'];
		listBreakdownInvoicesV1: Operations['invoices.listBreakdownInvoicesV1']['endpoint'];
		getInvoiceV1: Operations['invoices.getInvoiceV1']['endpoint'];
		listSpendBreakdownInvoicesV1: Operations['invoices.listSpendBreakdownInvoicesV1']['endpoint'];
		voidInvoiceV1: Operations['invoices.voidInvoiceV1']['endpoint'];
		regenerateInvoiceV1: Operations['invoices.regenerateInvoiceV1']['endpoint'];
		previewCustomerEventsV1: Operations['invoices.previewCustomerEventsV1']['endpoint'];
	};
	security: {
		getAuditLogsV1: Operations['security.getAuditLogsV1']['endpoint'];
		getServicesV1: Operations['security.getServicesV1']['endpoint'];
	};
	customFields: {
		addCustomFieldKeyV1: Operations['customFields.addCustomFieldKeyV1']['endpoint'];
		disableCustomFieldKeyV1: Operations['customFields.disableCustomFieldKeyV1']['endpoint'];
		setCustomFieldsV1: Operations['customFields.setCustomFieldsV1']['endpoint'];
		deleteCustomFieldsV1: Operations['customFields.deleteCustomFieldsV1']['endpoint'];
		listCustomFieldKeysV1: Operations['customFields.listCustomFieldKeysV1']['endpoint'];
	};
	products: {
		getProductV1: Operations['products.getProductV1']['endpoint'];
		listProductsV1: Operations['products.listProductsV1']['endpoint'];
		createProductV1: Operations['products.createProductV1']['endpoint'];
		updateProductV1: Operations['products.updateProductV1']['endpoint'];
		archiveProductListItemV1: Operations['products.archiveProductListItemV1']['endpoint'];
	};
	rateCards: {
		getRateScheduleV1: Operations['rateCards.getRateScheduleV1']['endpoint'];
		getRatesV1: Operations['rateCards.getRatesV1']['endpoint'];
		getRateCardV1: Operations['rateCards.getRateCardV1']['endpoint'];
		listRateCardsV1: Operations['rateCards.listRateCardsV1']['endpoint'];
		createRateCardV1: Operations['rateCards.createRateCardV1']['endpoint'];
		updateRateCardV1: Operations['rateCards.updateRateCardV1']['endpoint'];
		archiveRateCardV1: Operations['rateCards.archiveRateCardV1']['endpoint'];
		addRateV1: Operations['rateCards.addRateV1']['endpoint'];
		addRatesV1: Operations['rateCards.addRatesV1']['endpoint'];
		setRateCardProductsOrderV1: Operations['rateCards.setRateCardProductsOrderV1']['endpoint'];
		moveRateCardProductsV1: Operations['rateCards.moveRateCardProductsV1']['endpoint'];
	};
	contracts: {
		getContractV1: Operations['contracts.getContractV1']['endpoint'];
		listContractsV1: Operations['contracts.listContractsV1']['endpoint'];
		createContractV1: Operations['contracts.createContractV1']['endpoint'];
		amendContractV1: Operations['contracts.amendContractV1']['endpoint'];
		archiveContractV1: Operations['contracts.archiveContractV1']['endpoint'];
		activateDraftContractV1: Operations['contracts.activateDraftContractV1']['endpoint'];
		setUsageFilterV1: Operations['contracts.setUsageFilterV1']['endpoint'];
		updateInvoiceIssueDateV1: Operations['contracts.updateInvoiceIssueDateV1']['endpoint'];
		updateContractEndDateV1: Operations['contracts.updateContractEndDateV1']['endpoint'];
		getContractRateScheduleV1: Operations['contracts.getContractRateScheduleV1']['endpoint'];
		getSubscriptionQuantityHistoryV1: Operations['contracts.getSubscriptionQuantityHistoryV1']['endpoint'];
		getSubscriptionSeatsHistoryV1: Operations['contracts.getSubscriptionSeatsHistoryV1']['endpoint'];
		getSubscriptionStatusV1: Operations['contracts.getSubscriptionStatusV1']['endpoint'];
		scheduleProServicesInvoiceV1: Operations['contracts.scheduleProServicesInvoiceV1']['endpoint'];
		createHistoricalContractUsageInvoicesV1: Operations['contracts.createHistoricalContractUsageInvoicesV1']['endpoint'];
		createCustomerWithContractV1: Operations['contracts.createCustomerWithContractV1']['endpoint'];
		createPackageV1: Operations['contracts.createPackageV1']['endpoint'];
		listContractsOnPackageV1: Operations['contracts.listContractsOnPackageV1']['endpoint'];
		getContractV2: Operations['contracts.getContractV2']['endpoint'];
		getContractEditHistoryV2: Operations['contracts.getContractEditHistoryV2']['endpoint'];
		listContractsV2: Operations['contracts.listContractsV2']['endpoint'];
		editContractV2: Operations['contracts.editContractV2']['endpoint'];
	};
	creditsAndCommits: {
		addManualBalanceLedgerEntryV1: Operations['creditsAndCommits.addManualBalanceLedgerEntryV1']['endpoint'];
		listCustomerCommitsV1: Operations['creditsAndCommits.listCustomerCommitsV1']['endpoint'];
		createCustomerCommitV1: Operations['creditsAndCommits.createCustomerCommitV1']['endpoint'];
		updateCommitEndDateV1: Operations['creditsAndCommits.updateCommitEndDateV1']['endpoint'];
		releaseExternalPaymentGateThresholdCommitV1: Operations['creditsAndCommits.releaseExternalPaymentGateThresholdCommitV1']['endpoint'];
		disableCommitTrueupV1: Operations['creditsAndCommits.disableCommitTrueupV1']['endpoint'];
		listCustomerCreditsV1: Operations['creditsAndCommits.listCustomerCreditsV1']['endpoint'];
		createCustomerCreditV1: Operations['creditsAndCommits.createCustomerCreditV1']['endpoint'];
		updateCreditEndDateV1: Operations['creditsAndCommits.updateCreditEndDateV1']['endpoint'];
		listHistoricalBalancesV1: Operations['creditsAndCommits.listHistoricalBalancesV1']['endpoint'];
		listCustomerBalancesV1: Operations['creditsAndCommits.listCustomerBalancesV1']['endpoint'];
		getNetBalanceV1: Operations['creditsAndCommits.getNetBalanceV1']['endpoint'];
		listSeatBalancesV1: Operations['creditsAndCommits.listSeatBalancesV1']['endpoint'];
		editCommitV2: Operations['creditsAndCommits.editCommitV2']['endpoint'];
		editCreditV2: Operations['creditsAndCommits.editCreditV2']['endpoint'];
		archiveCommitV2: Operations['creditsAndCommits.archiveCommitV2']['endpoint'];
		archiveCreditV2: Operations['creditsAndCommits.archiveCreditV2']['endpoint'];
		moveToHistoryV2: Operations['creditsAndCommits.moveToHistoryV2']['endpoint'];
	};
	namedSchedules: {
		getCustomerNamedScheduleV1: Operations['namedSchedules.getCustomerNamedScheduleV1']['endpoint'];
		updateCustomerNamedScheduleV1: Operations['namedSchedules.updateCustomerNamedScheduleV1']['endpoint'];
		getContractNamedScheduleV1: Operations['namedSchedules.getContractNamedScheduleV1']['endpoint'];
		listContractsNamedSchedulesV1: Operations['namedSchedules.listContractsNamedSchedulesV1']['endpoint'];
		updateContractNamedScheduleV1: Operations['namedSchedules.updateContractNamedScheduleV1']['endpoint'];
		getRateCardNamedScheduleV1: Operations['namedSchedules.getRateCardNamedScheduleV1']['endpoint'];
		updateRateCardNamedScheduleV1: Operations['namedSchedules.updateRateCardNamedScheduleV1']['endpoint'];
	};
	packages: {
		getPackageV1: Operations['packages.getPackageV1']['endpoint'];
		listPackagesV1: Operations['packages.listPackagesV1']['endpoint'];
		archivePackageV1: Operations['packages.archivePackageV1']['endpoint'];
	};
	webhooks: {
		listWebhookDeliveriesV1: Operations['webhooks.listWebhookDeliveriesV1']['endpoint'];
		getWebhookDeliveryV1: Operations['webhooks.getWebhookDeliveryV1']['endpoint'];
	};
	notifications: {
		createNotificationConfigV2: Operations['notifications.createNotificationConfigV2']['endpoint'];
		getNotificationConfigV2: Operations['notifications.getNotificationConfigV2']['endpoint'];
		listOffsetNotificationConfigsV2: Operations['notifications.listOffsetNotificationConfigsV2']['endpoint'];
		listSystemNotificationConfigsV2: Operations['notifications.listSystemNotificationConfigsV2']['endpoint'];
		editNotificationConfigV2: Operations['notifications.editNotificationConfigV2']['endpoint'];
		archiveNotificationConfigV2: Operations['notifications.archiveNotificationConfigV2']['endpoint'];
	};
} = {
	approvalRequests: {
		submitApprovalRequestsV1:
			operations['approvalRequests.submitApprovalRequestsV1'].endpoint,
		listApprovalRequestsV1:
			operations['approvalRequests.listApprovalRequestsV1'].endpoint,
		getApprovalRequestV1:
			operations['approvalRequests.getApprovalRequestV1'].endpoint,
		approveApprovalRequestV1:
			operations['approvalRequests.approveApprovalRequestV1'].endpoint,
		denyApprovalRequestV1:
			operations['approvalRequests.denyApprovalRequestV1'].endpoint,
	},
	alerts: {
		archiveAlertV1: operations['alerts.archiveAlertV1'].endpoint,
		createAlertV1: operations['alerts.createAlertV1'].endpoint,
		getCustomerAlertV1: operations['alerts.getCustomerAlertV1'].endpoint,
		listCustomerAlertsV1: operations['alerts.listCustomerAlertsV1'].endpoint,
		resetCustomerAlertsV1: operations['alerts.resetCustomerAlertsV1'].endpoint,
	},
	billableMetrics: {
		createBillableMetricV1V1:
			operations['billableMetrics.createBillableMetricV1V1'].endpoint,
		archiveBillableMetricV1:
			operations['billableMetrics.archiveBillableMetricV1'].endpoint,
		getBillableMetricV1:
			operations['billableMetrics.getBillableMetricV1'].endpoint,
		updateBillableMetricV1:
			operations['billableMetrics.updateBillableMetricV1'].endpoint,
		listAllBillableMetricsV1:
			operations['billableMetrics.listAllBillableMetricsV1'].endpoint,
		listBillableMetricsV1:
			operations['billableMetrics.listBillableMetricsV1'].endpoint,
	},
	settings: {
		listCreditTypesV1: operations['settings.listCreditTypesV1'].endpoint,
		createCreditTypeV1: operations['settings.createCreditTypeV1'].endpoint,
		archiveCreditTypeV1: operations['settings.archiveCreditTypeV1'].endpoint,
		listConfiguredBillingProvidersV1:
			operations['settings.listConfiguredBillingProvidersV1'].endpoint,
	},
	usage: {
		ingestV1: operations['usage.ingestV1'].endpoint,
		getPagedUsageV1: operations['usage.getPagedUsageV1'].endpoint,
		getUsageBatchV1: operations['usage.getUsageBatchV1'].endpoint,
		searchEventsV1: operations['usage.searchEventsV1'].endpoint,
	},
	customers: {
		setCustomerBillableStatusV1:
			operations['customers.setCustomerBillableStatusV1'].endpoint,
		archiveCustomerV1: operations['customers.archiveCustomerV1'].endpoint,
		getCustomerV1: operations['customers.getCustomerV1'].endpoint,
		listCustomersV1: operations['customers.listCustomersV1'].endpoint,
		createCustomerV1: operations['customers.createCustomerV1'].endpoint,
		setIngestAliasesV1: operations['customers.setIngestAliasesV1'].endpoint,
		setCustomerNameV1: operations['customers.setCustomerNameV1'].endpoint,
		updateCustomerConfigV1:
			operations['customers.updateCustomerConfigV1'].endpoint,
		getCustomerBillingProviderConfigurationsV1:
			operations['customers.getCustomerBillingProviderConfigurationsV1']
				.endpoint,
		getCustomerRevenueSystemConfigurationsV1:
			operations['customers.getCustomerRevenueSystemConfigurationsV1'].endpoint,
		setCustomerBillingProviderConfigurationsV1:
			operations['customers.setCustomerBillingProviderConfigurationsV1']
				.endpoint,
		archiveCustomerBillingProviderConfigurationsV1:
			operations['customers.archiveCustomerBillingProviderConfigurationsV1']
				.endpoint,
		setCustomerRevenueSystemConfigurationsV1:
			operations['customers.setCustomerRevenueSystemConfigurationsV1'].endpoint,
		archiveCustomerRevenueSystemConfigurationsV1:
			operations['customers.archiveCustomerRevenueSystemConfigurationsV1']
				.endpoint,
	},
	invoices: {
		chargeSeatsV1: operations['invoices.chargeSeatsV1'].endpoint,
		listInvoicesV1: operations['invoices.listInvoicesV1'].endpoint,
		listBreakdownInvoicesV1:
			operations['invoices.listBreakdownInvoicesV1'].endpoint,
		getInvoiceV1: operations['invoices.getInvoiceV1'].endpoint,
		listSpendBreakdownInvoicesV1:
			operations['invoices.listSpendBreakdownInvoicesV1'].endpoint,
		voidInvoiceV1: operations['invoices.voidInvoiceV1'].endpoint,
		regenerateInvoiceV1: operations['invoices.regenerateInvoiceV1'].endpoint,
		previewCustomerEventsV1:
			operations['invoices.previewCustomerEventsV1'].endpoint,
	},
	security: {
		getAuditLogsV1: operations['security.getAuditLogsV1'].endpoint,
		getServicesV1: operations['security.getServicesV1'].endpoint,
	},
	customFields: {
		addCustomFieldKeyV1:
			operations['customFields.addCustomFieldKeyV1'].endpoint,
		disableCustomFieldKeyV1:
			operations['customFields.disableCustomFieldKeyV1'].endpoint,
		setCustomFieldsV1: operations['customFields.setCustomFieldsV1'].endpoint,
		deleteCustomFieldsV1:
			operations['customFields.deleteCustomFieldsV1'].endpoint,
		listCustomFieldKeysV1:
			operations['customFields.listCustomFieldKeysV1'].endpoint,
	},
	products: {
		getProductV1: operations['products.getProductV1'].endpoint,
		listProductsV1: operations['products.listProductsV1'].endpoint,
		createProductV1: operations['products.createProductV1'].endpoint,
		updateProductV1: operations['products.updateProductV1'].endpoint,
		archiveProductListItemV1:
			operations['products.archiveProductListItemV1'].endpoint,
	},
	rateCards: {
		getRateScheduleV1: operations['rateCards.getRateScheduleV1'].endpoint,
		getRatesV1: operations['rateCards.getRatesV1'].endpoint,
		getRateCardV1: operations['rateCards.getRateCardV1'].endpoint,
		listRateCardsV1: operations['rateCards.listRateCardsV1'].endpoint,
		createRateCardV1: operations['rateCards.createRateCardV1'].endpoint,
		updateRateCardV1: operations['rateCards.updateRateCardV1'].endpoint,
		archiveRateCardV1: operations['rateCards.archiveRateCardV1'].endpoint,
		addRateV1: operations['rateCards.addRateV1'].endpoint,
		addRatesV1: operations['rateCards.addRatesV1'].endpoint,
		setRateCardProductsOrderV1:
			operations['rateCards.setRateCardProductsOrderV1'].endpoint,
		moveRateCardProductsV1:
			operations['rateCards.moveRateCardProductsV1'].endpoint,
	},
	contracts: {
		getContractV1: operations['contracts.getContractV1'].endpoint,
		listContractsV1: operations['contracts.listContractsV1'].endpoint,
		createContractV1: operations['contracts.createContractV1'].endpoint,
		amendContractV1: operations['contracts.amendContractV1'].endpoint,
		archiveContractV1: operations['contracts.archiveContractV1'].endpoint,
		activateDraftContractV1:
			operations['contracts.activateDraftContractV1'].endpoint,
		setUsageFilterV1: operations['contracts.setUsageFilterV1'].endpoint,
		updateInvoiceIssueDateV1:
			operations['contracts.updateInvoiceIssueDateV1'].endpoint,
		updateContractEndDateV1:
			operations['contracts.updateContractEndDateV1'].endpoint,
		getContractRateScheduleV1:
			operations['contracts.getContractRateScheduleV1'].endpoint,
		getSubscriptionQuantityHistoryV1:
			operations['contracts.getSubscriptionQuantityHistoryV1'].endpoint,
		getSubscriptionSeatsHistoryV1:
			operations['contracts.getSubscriptionSeatsHistoryV1'].endpoint,
		getSubscriptionStatusV1:
			operations['contracts.getSubscriptionStatusV1'].endpoint,
		scheduleProServicesInvoiceV1:
			operations['contracts.scheduleProServicesInvoiceV1'].endpoint,
		createHistoricalContractUsageInvoicesV1:
			operations['contracts.createHistoricalContractUsageInvoicesV1'].endpoint,
		createCustomerWithContractV1:
			operations['contracts.createCustomerWithContractV1'].endpoint,
		createPackageV1: operations['contracts.createPackageV1'].endpoint,
		listContractsOnPackageV1:
			operations['contracts.listContractsOnPackageV1'].endpoint,
		getContractV2: operations['contracts.getContractV2'].endpoint,
		getContractEditHistoryV2:
			operations['contracts.getContractEditHistoryV2'].endpoint,
		listContractsV2: operations['contracts.listContractsV2'].endpoint,
		editContractV2: operations['contracts.editContractV2'].endpoint,
	},
	creditsAndCommits: {
		addManualBalanceLedgerEntryV1:
			operations['creditsAndCommits.addManualBalanceLedgerEntryV1'].endpoint,
		listCustomerCommitsV1:
			operations['creditsAndCommits.listCustomerCommitsV1'].endpoint,
		createCustomerCommitV1:
			operations['creditsAndCommits.createCustomerCommitV1'].endpoint,
		updateCommitEndDateV1:
			operations['creditsAndCommits.updateCommitEndDateV1'].endpoint,
		releaseExternalPaymentGateThresholdCommitV1:
			operations[
				'creditsAndCommits.releaseExternalPaymentGateThresholdCommitV1'
			].endpoint,
		disableCommitTrueupV1:
			operations['creditsAndCommits.disableCommitTrueupV1'].endpoint,
		listCustomerCreditsV1:
			operations['creditsAndCommits.listCustomerCreditsV1'].endpoint,
		createCustomerCreditV1:
			operations['creditsAndCommits.createCustomerCreditV1'].endpoint,
		updateCreditEndDateV1:
			operations['creditsAndCommits.updateCreditEndDateV1'].endpoint,
		listHistoricalBalancesV1:
			operations['creditsAndCommits.listHistoricalBalancesV1'].endpoint,
		listCustomerBalancesV1:
			operations['creditsAndCommits.listCustomerBalancesV1'].endpoint,
		getNetBalanceV1: operations['creditsAndCommits.getNetBalanceV1'].endpoint,
		listSeatBalancesV1:
			operations['creditsAndCommits.listSeatBalancesV1'].endpoint,
		editCommitV2: operations['creditsAndCommits.editCommitV2'].endpoint,
		editCreditV2: operations['creditsAndCommits.editCreditV2'].endpoint,
		archiveCommitV2: operations['creditsAndCommits.archiveCommitV2'].endpoint,
		archiveCreditV2: operations['creditsAndCommits.archiveCreditV2'].endpoint,
		moveToHistoryV2: operations['creditsAndCommits.moveToHistoryV2'].endpoint,
	},
	namedSchedules: {
		getCustomerNamedScheduleV1:
			operations['namedSchedules.getCustomerNamedScheduleV1'].endpoint,
		updateCustomerNamedScheduleV1:
			operations['namedSchedules.updateCustomerNamedScheduleV1'].endpoint,
		getContractNamedScheduleV1:
			operations['namedSchedules.getContractNamedScheduleV1'].endpoint,
		listContractsNamedSchedulesV1:
			operations['namedSchedules.listContractsNamedSchedulesV1'].endpoint,
		updateContractNamedScheduleV1:
			operations['namedSchedules.updateContractNamedScheduleV1'].endpoint,
		getRateCardNamedScheduleV1:
			operations['namedSchedules.getRateCardNamedScheduleV1'].endpoint,
		updateRateCardNamedScheduleV1:
			operations['namedSchedules.updateRateCardNamedScheduleV1'].endpoint,
	},
	packages: {
		getPackageV1: operations['packages.getPackageV1'].endpoint,
		listPackagesV1: operations['packages.listPackagesV1'].endpoint,
		archivePackageV1: operations['packages.archivePackageV1'].endpoint,
	},
	webhooks: {
		listWebhookDeliveriesV1:
			operations['webhooks.listWebhookDeliveriesV1'].endpoint,
		getWebhookDeliveryV1: operations['webhooks.getWebhookDeliveryV1'].endpoint,
	},
	notifications: {
		createNotificationConfigV2:
			operations['notifications.createNotificationConfigV2'].endpoint,
		getNotificationConfigV2:
			operations['notifications.getNotificationConfigV2'].endpoint,
		listOffsetNotificationConfigsV2:
			operations['notifications.listOffsetNotificationConfigsV2'].endpoint,
		listSystemNotificationConfigsV2:
			operations['notifications.listSystemNotificationConfigsV2'].endpoint,
		editNotificationConfigV2:
			operations['notifications.editNotificationConfigV2'].endpoint,
		archiveNotificationConfigV2:
			operations['notifications.archiveNotificationConfigV2'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(
			operations as Record<
				string,
				{
					input: z.ZodType;
					output: z.ZodType;
					description: string;
					riskLevel: string;
					endpoint: unknown;
				}
			>,
		).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const metronomeEndpointSchemas = Object.fromEntries(
	Object.entries(
		operations as Record<
			string,
			{
				input: z.ZodType;
				output: z.ZodType;
				description: string;
				riskLevel: string;
				endpoint: unknown;
			}
		>,
	).map(([name, { input, output }]) => [name, { input, output }]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const metronomeEndpointMeta = Object.fromEntries(
	Object.entries(
		operations as Record<
			string,
			{
				input: z.ZodType;
				output: z.ZodType;
				description: string;
				riskLevel: string;
				endpoint: unknown;
			}
		>,
	).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const metronomeEndpointInputSchemas: {
	[Id in OperationId]: Operations[Id]['input'];
} = project('input');
export const metronomeEndpointOutputSchemas: {
	[Id in OperationId]: Operations[Id]['output'];
} = project('output');
