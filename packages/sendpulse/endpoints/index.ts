import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { SendPulseContext } from '../index';

function operation<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Parameters<typeof send>[1],
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	emptyStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		SendPulseContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid SendPulse ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'root'),
			);
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			emptyStatus,
		);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error('Invalid SendPulse ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const outputA360MainTriggerGroupStatData = z
	.object({
		flow_id: z.number().refine(Number.isInteger).optional(),
		executed: z.number().refine(Number.isInteger).optional(),
		expects: z.number().refine(Number.isInteger).optional(),
		deleted: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360MainTriggerGroupStatResponse = z
	.object({ data: outputA360MainTriggerGroupStatData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360MainTriggerGroupStatFilteredData = z
	.object({
		executed: z.string().nullable().optional(),
		deleted: z.string().optional(),
		end_count: z.string().optional(),
		stopped: z.string().optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360MainTriggerGroupStatFilteredResponse = z
	.object({ data: outputA360MainTriggerGroupStatFilteredData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ExternalData = z.union([
	z.object({
		deal_id: z.string(),
		deal_name: z.string(),
		deal_url: z.string(),
	}),
	z.object({
		contact_id: z.string(),
		contact_name: z.string(),
		contact_url: z.string(),
	}),
	z.object({
		task_id: z.string(),
		task_name: z.string(),
		task_url: z.string(),
	}),
	z.null(),
]);
const outputA360TriggerItem = z
	.object({
		email: z.string().nullable().optional(),
		email_b64: z.string().nullable().optional(),
		phone: z.number().refine(Number.isInteger).nullable().optional(),
		event_id: z.string().optional(),
		flow_id: z.number().refine(Number.isInteger).optional(),
		execution_date: z.string().optional(),
		external_data: outputA360ExternalData.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PaginatedTriggerList = z
	.object({
		data: z.array(outputA360TriggerItem).optional(),
		is_next: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360EmailTaskData = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		address_book_id: z.number().refine(Number.isInteger).optional(),
		message_title: z.string().optional(),
		sender_mail_address: z.string().optional(),
		sender_mail_name: z.string().optional(),
		created: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360EmailGroupStatData = z
	.object({
		flow_id: z.number().refine(Number.isInteger).optional(),
		task: z.union([outputA360EmailTaskData, z.null()]).optional(),
		sent: z.number().refine(Number.isInteger).optional(),
		delivered: z.number().refine(Number.isInteger).optional(),
		opened: z.number().refine(Number.isInteger).optional(),
		clicked: z.number().refine(Number.isInteger).optional(),
		errors: z.number().refine(Number.isInteger).optional(),
		unsubscribed: z.number().refine(Number.isInteger).optional(),
		marked_as_spam: z.number().refine(Number.isInteger).optional(),
		expects: z.number().refine(Number.isInteger).optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360EmailGroupStatResponse = z
	.object({ data: outputA360EmailGroupStatData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360EmailGroupStatFilteredData = z
	.object({
		sent: z.string().nullable().optional(),
		delivered: z.string().nullable().optional(),
		opened: z.string().nullable().optional(),
		clicked: z.string().nullable().optional(),
		errors: z.string().nullable().optional(),
		unsubscribed: z.string().nullable().optional(),
		marked_as_spam: z.string().nullable().optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360EmailGroupStatFilteredResponse = z
	.object({ data: outputA360EmailGroupStatFilteredData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360EmailStatItem = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		email_b64: z.string().optional(),
		event_id: z.string().optional(),
		delivered_status: z.number().refine(Number.isInteger).nullable().optional(),
		is_spam: z.number().refine(Number.isInteger).optional(),
		is_unsubscribe: z.number().refine(Number.isInteger).optional(),
		phone: z.number().refine(Number.isInteger).nullable().optional(),
		sent_date: z.string().nullable().optional(),
		delivered_date: z.string().nullable().optional(),
		open_date: z.string().nullable().optional(),
		redirect_date: z.string().nullable().optional(),
		updated: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PaginatedEmailStatList = z
	.object({
		data: z.array(outputA360EmailStatItem).optional(),
		is_next: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360SmsGroupStatData = z
	.object({
		flow_id: z.number().refine(Number.isInteger).optional(),
		executed: z.number().refine(Number.isInteger).optional(),
		sent: z.number().refine(Number.isInteger).optional(),
		delivered: z.number().refine(Number.isInteger).optional(),
		errors: z.number().refine(Number.isInteger).optional(),
		expects: z.number().refine(Number.isInteger).optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360SmsGroupStatResponse = z
	.object({ data: outputA360SmsGroupStatData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360SmsGroupStatFilteredData = z
	.object({
		executed: z.string().nullable().optional(),
		sent: z.string().nullable().optional(),
		delivered: z.string().nullable().optional(),
		errors: z.string().nullable().optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360SmsGroupStatFilteredResponse = z
	.object({ data: outputA360SmsGroupStatFilteredData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360SmsStatItem = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		phone: z.number().refine(Number.isInteger).nullable().optional(),
		status: z.number().refine(Number.isInteger).nullable().optional(),
		event_id: z.string().optional(),
		sender: z.string().nullable().optional(),
		send_id: z.number().refine(Number.isInteger).nullable().optional(),
		body: z.string().optional(),
		price: z.record(z.string(), z.string()).nullable().optional(),
		cur: z.string().optional(),
		email: z.string().nullable().optional(),
		sent_date: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PaginatedSmsStatList = z
	.object({
		data: z.array(outputA360SmsStatItem).optional(),
		is_next: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PushGroupStatData = z
	.object({
		flow_id: z.number().refine(Number.isInteger).optional(),
		sent: z.number().refine(Number.isInteger).optional(),
		delivered: z.number().refine(Number.isInteger).optional(),
		clicked: z.number().refine(Number.isInteger).optional(),
		errors: z.number().refine(Number.isInteger).optional(),
		expects: z.number().refine(Number.isInteger).optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PushGroupStatResponse = z
	.object({ data: outputA360PushGroupStatData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PushGroupStatFilteredData = z
	.object({
		sent: z.string().nullable().optional(),
		delivered: z.string().nullable().optional(),
		clicked: z.string().nullable().optional(),
		errors: z.string().nullable().optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PushGroupStatFilteredResponse = z
	.object({ data: outputA360PushGroupStatFilteredData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PushStatItem = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().nullable().optional(),
		email_b64: z.string().optional(),
		event_id: z.string().optional(),
		phone: z.number().refine(Number.isInteger).nullable().optional(),
		status: z.number().refine(Number.isInteger).nullable().optional(),
		is_sent: z.number().refine(Number.isInteger).optional(),
		is_delivered: z.number().refine(Number.isInteger).optional(),
		is_redirected: z.number().refine(Number.isInteger).optional(),
		sent_date: z.string().optional(),
		external_data: outputA360ExternalData.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PaginatedPushStatList = z
	.object({
		data: z.array(outputA360PushStatItem).optional(),
		is_next: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360MessengerGroupStatData = z
	.object({
		flow_id: z.number().refine(Number.isInteger).optional(),
		executed: z.number().refine(Number.isInteger).optional(),
		sent: z.number().refine(Number.isInteger).optional(),
		expects: z.number().refine(Number.isInteger).optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360MessengerGroupStatResponse = z
	.object({ data: outputA360MessengerGroupStatData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360MessengerGroupStatFilteredData = z
	.object({
		executed: z.string().nullable().optional(),
		sent: z.string().nullable().optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360MessengerGroupStatFilteredResponse = z
	.object({ data: outputA360MessengerGroupStatFilteredData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360MessengerStatItem = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		phone: z.number().refine(Number.isInteger).nullable().optional(),
		email: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		event_id: z.string().optional(),
		bot_type: z.string().optional(),
		bot_id: z.string().optional(),
		chain_id: z.string().nullable().optional(),
		sent_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PaginatedMessengerStatList = z
	.object({
		data: z.array(outputA360MessengerStatItem).optional(),
		is_next: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ViberGroupStatData = z
	.object({
		flow_id: z.number().refine(Number.isInteger).optional(),
		executed: z.number().refine(Number.isInteger).optional(),
		sent: z.number().refine(Number.isInteger).optional(),
		opened: z.number().refine(Number.isInteger).optional(),
		delivered: z.number().refine(Number.isInteger).optional(),
		clicked: z.number().refine(Number.isInteger).optional(),
		errors: z.number().refine(Number.isInteger).optional(),
		expects: z.number().refine(Number.isInteger).optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ViberGroupStatResponse = z
	.object({ data: outputA360ViberGroupStatData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ViberGroupStatFilteredData = z
	.object({
		flow_id: z.number().refine(Number.isInteger).optional(),
		executed: z.number().refine(Number.isInteger).optional(),
		sent: z.number().refine(Number.isInteger).optional(),
		opened: z.number().refine(Number.isInteger).optional(),
		delivered: z.number().refine(Number.isInteger).optional(),
		clicked: z.number().refine(Number.isInteger).optional(),
		errors: z.number().refine(Number.isInteger).optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ViberGroupStatFilteredResponse = z
	.object({ data: outputA360ViberGroupStatFilteredData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ViberStatItem = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		phone: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		price: z.record(z.string(), z.number()).nullable().optional(),
		cur: z.string().optional(),
		event_id: z.string().optional(),
		sent_date: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PaginatedViberStatList = z
	.object({
		data: z.array(outputA360ViberStatItem).optional(),
		is_next: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360FilterGroupStatData = z
	.object({
		flow_id: z.number().refine(Number.isInteger).optional(),
		executed: z.number().refine(Number.isInteger).optional(),
		positive: z.number().refine(Number.isInteger).optional(),
		negative: z.number().refine(Number.isInteger).optional(),
		stopped: z.number().refine(Number.isInteger).optional(),
		expects: z.number().refine(Number.isInteger).optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360FilterGroupStatResponse = z
	.object({ data: outputA360FilterGroupStatData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360FilterGroupStatFilteredData = z
	.object({
		executed: z.string().nullable().optional(),
		positive: z.string().nullable().optional(),
		negative: z.string().nullable().optional(),
		stopped: z.string().nullable().optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360FilterGroupStatFilteredResponse = z
	.object({ data: outputA360FilterGroupStatFilteredData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ConditionGroupStatData = z
	.object({
		flow_id: z.number().refine(Number.isInteger).optional(),
		executed: z.number().refine(Number.isInteger).optional(),
		positive: z.number().refine(Number.isInteger).optional(),
		negative: z.number().refine(Number.isInteger).optional(),
		expects: z.number().refine(Number.isInteger).optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ConditionGroupStatResponse = z
	.object({ data: outputA360ConditionGroupStatData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ConditionGroupStatFilteredData = z
	.object({
		executed: z.string().optional(),
		positive: z.string().optional(),
		negative: z.string().optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ConditionGroupStatFilteredResponse = z
	.object({ data: outputA360ConditionGroupStatFilteredData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360SimpleOperatorGroupStatData = z
	.object({
		flow_id: z.number().refine(Number.isInteger).optional(),
		executed: z.number().refine(Number.isInteger).optional(),
		expects: z.number().refine(Number.isInteger).optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360SimpleOperatorGroupStatResponse = z
	.object({ data: outputA360SimpleOperatorGroupStatData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360SimpleOperatorGroupStatFilteredData = z
	.object({
		executed: z.string().nullable().optional(),
		last_send: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360SimpleOperatorGroupStatFilteredResponse = z
	.object({ data: outputA360SimpleOperatorGroupStatFilteredData.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PauseAddressItem = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().nullable().optional(),
		email_b64: z.string().optional(),
		phone: z.string().nullable().optional(),
		event_id: z.string().optional(),
		has_error: z.number().refine(Number.isInteger).optional(),
		execution_date: z.string().nullable().optional(),
		external_data: outputA360ExternalData.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PaginatedPauseAddressList = z
	.object({
		data: z.array(outputA360PauseAddressItem).optional(),
		is_next: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360FlowOperatorAddressItem = z
	.object({
		event_id: z.string().optional(),
		email: z.string().nullable().optional(),
		email_b64: z.string().nullable().optional(),
		phone: z.number().refine(Number.isInteger).nullable().optional(),
		execution_date: z.string().nullable().optional(),
		external_data: outputA360ExternalData.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360PaginatedFlowOperatorList = z
	.object({
		data: z.array(outputA360FlowOperatorAddressItem).optional(),
		is_next: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360AutoresponderMainData = z
	.object({
		automation_name: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		real_id: z.number().refine(Number.isInteger).optional(),
		address_book_id: z
			.union([z.number().refine(Number.isInteger), z.string()])
			.optional(),
		start_var_id: z.number().refine(Number.isInteger).optional(),
		new_variables_info: z.record(z.string(), z.json()).nullable().optional(),
		sender_email_id: z
			.union([z.number().refine(Number.isInteger), z.string()])
			.optional(),
		sender_email_address: z.string().optional(),
		sender_email_name: z.string().optional(),
		push_site: z
			.union([z.number().refine(Number.isInteger), z.string()])
			.optional(),
		push_site_url: z.string().optional(),
		sent_time_hour: z.string().optional(),
		sent_time_min: z.string().optional(),
		aWeekDays: z.array(z.number().refine(Number.isInteger)).optional(),
		external_stat: z.number().refine(Number.isInteger).optional(),
		utm_medium: z.string().optional(),
		utm_source: z.string().optional(),
		utm_campaign: z.string().optional(),
		utm_term: z.string().optional(),
		utm_content: z.string().optional(),
		unsubscribe_link_lang: z.string().optional(),
		unsubscribe_page_id: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		unsubscribe_category_id: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		utm_campaign_uniq: z.number().refine(Number.isInteger).optional(),
		check_open_email: z.number().refine(Number.isInteger).optional(),
		check_redirect_link: z.number().refine(Number.isInteger).optional(),
		start_event_id: z.number().refine(Number.isInteger).optional(),
		sub_abook_id: z.number().refine(Number.isInteger).optional(),
		stop_events_ids: z.array(z.number().refine(Number.isInteger)).optional(),
		template_lang: z.string().nullable().optional(),
		template_segment: z.string().nullable().optional(),
		template_description: z.string().nullable().optional(),
		push_filters: z.array(z.record(z.string(), z.json())).optional(),
		date_created: z.string().optional(),
		template_preview: z.string().optional(),
		summ_sent: z.number().refine(Number.isInteger).optional(),
		summ_sent_email: z.number().refine(Number.isInteger).optional(),
		summ_sent_sms: z.number().refine(Number.isInteger).optional(),
		summ_sent_push: z.number().refine(Number.isInteger).optional(),
		summ_stat_email: z.number().refine(Number.isInteger).optional(),
		summ_stat_push: z.number().refine(Number.isInteger).optional(),
		cnt_op_email: z.number().refine(Number.isInteger).optional(),
		cnt_op_sms: z.number().refine(Number.isInteger).optional(),
		cnt_op_push: z.number().refine(Number.isInteger).optional(),
		cnt_op_messenger: z.number().refine(Number.isInteger).optional(),
		cnt_op_viber: z.number().refine(Number.isInteger).optional(),
		queue: z.number().refine(Number.isInteger).optional(),
		completed: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputA360AutoresponderListItem = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		created: z.string().optional(),
		changed: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		main_data: outputA360AutoresponderMainData.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360AutorespondersListResponse = z
	.object({ data: z.array(outputA360AutoresponderListItem).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360AutoresponderItem = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		created: z.string().optional(),
		changed: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360AutoFlowItem = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		main_id: z.number().refine(Number.isInteger).optional(),
		af_type: z
			.enum([
				'maintrigger',
				'email',
				'trigger',
				'action',
				'sms',
				'filter',
				'push',
				'goal',
				'viber',
				'pause',
				'messenger',
			])
			.optional(),
		created: z.string().optional(),
		last_send: z.string().nullable().optional(),
		task: z.record(z.string(), z.json()).nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360AutoresponderOverview = z
	.object({
		autoresponder: outputA360AutoresponderItem.optional(),
		flows: z.array(outputA360AutoFlowItem).optional(),
		starts: z.number().refine(Number.isInteger).optional(),
		in_queue: z.number().refine(Number.isInteger).optional(),
		end_count: z.number().refine(Number.isInteger).optional(),
		send_messages: z.number().refine(Number.isInteger).optional(),
		conversions: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360AutoresponderTotalStats = z
	.object({
		autoresponder: outputA360AutoresponderItem.optional(),
		flows: z.array(z.record(z.string(), z.json())).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ConversionMaintriggerStat = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		main_id: z.number().refine(Number.isInteger).optional(),
		af_type: z.string().optional(),
		created: z.string().optional(),
		last_send: z.string().nullable().optional(),
		task: z.record(z.string(), z.json()).nullable().optional(),
		conversions: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ConversionGoalStat = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().nullable().optional(),
		main_id: z.number().refine(Number.isInteger).optional(),
		af_type: z.string().optional(),
		created: z.string().optional(),
		conversions: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360AutoresponderConversionStat = z
	.object({
		total_conversions: z.number().refine(Number.isInteger).optional(),
		maintrigger_conversions: z.number().refine(Number.isInteger).optional(),
		goal_conversions: z.number().refine(Number.isInteger).optional(),
		maintrigger: outputA360ConversionMaintriggerStat.optional(),
		goals: z.array(outputA360ConversionGoalStat).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360AutoresponderConversionsResponse = z
	.object({ data: outputA360AutoresponderConversionStat.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360AutoresponderConversionStatFiltered = z
	.object({
		total_conversions: z.number().refine(Number.isInteger).optional(),
		maintrigger_conversions: z.number().refine(Number.isInteger).optional(),
		goal_conversions: z.number().refine(Number.isInteger).optional(),
		maintrigger: z
			.union([outputA360ConversionMaintriggerStat, z.null()])
			.optional(),
		goals: z.array(outputA360ConversionGoalStat).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360AutoresponderConversionsFilteredResponse = z
	.object({ data: outputA360AutoresponderConversionStatFiltered.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ConversionItem = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		conversion_type: z.string().optional(),
		flow_id: z.number().refine(Number.isInteger).optional(),
		email: z.string().nullable().optional(),
		phone: z.number().refine(Number.isInteger).nullable().optional(),
		conversion_date: z.string().nullable().optional(),
		start_date: z.string().nullable().optional(),
		external_data: outputA360ExternalData.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360ConversionList = z
	.object({
		total: z.number().refine(Number.isInteger).optional(),
		items: z.array(outputA360ConversionItem).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputA360SuccessBody = z
	.object({ result: z.boolean().optional(), message: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeContactOperator = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		username: z.string().optional(),
		email: z.string().optional(),
		avatar: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputBridgeContact = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		service: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		channel_data: z
			.object({
				id: z.string().optional(),
				first_name: z.string().nullable().optional(),
				last_name: z.string().nullable().optional(),
				full_name: z.string().nullable().optional(),
				username: z.string().nullable().optional(),
				phone: z.number().refine(Number.isInteger).nullable().optional(),
				email: z.string().nullable().optional(),
				picture: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		meta_data: z.record(z.string(), z.json()).nullable().optional(),
		tags: z.array(z.string()).optional(),
		variables: z.record(z.string(), z.string()).optional(),
		is_chat_opened: z.boolean().optional(),
		is_banned: z.boolean().optional(),
		last_activity_at: z.string().nullable().optional(),
		unsubscribed_at: z.string().nullable().optional(),
		automation_paused_until: z.string().nullable().optional(),
		ai_agent_disclosure_sent_at: z.string().nullable().optional(),
		operator: outputBridgeContactOperator.optional(),
		operator_group: z
			.object({ id: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		referral_source: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgePaginationLinks = z
	.object({ next: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgePaginationMeta = z.object({
	total: z.number().refine(Number.isInteger),
	limit: z.number().refine(Number.isInteger),
});
const outputBridgeContactPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputBridgeContact),
	links: outputBridgePaginationLinks.optional(),
	meta: outputBridgePaginationMeta,
});
const outputBridgeContactResponse = z.object({
	success: z.boolean(),
	data: outputBridgeContact,
});
const inputBridgeCommonButton = z.strictObject({
	type: z.enum(['web_url', 'postback']),
	text: z.string(),
	url: z.string().optional(),
	to_chain_id: z.string().optional(),
});
const inputBridgeCommonButtonRows = z.array(z.array(inputBridgeCommonButton));
const inputBridgeCommonMessageFile = z.strictObject({
	path: z.string(),
	filename: z.string().nullable().optional(),
});
const inputBridgeCommonFileMessage = z.strictObject({
	file: inputBridgeCommonMessageFile,
	caption: z.string().nullable().optional(),
	buttons: inputBridgeCommonButtonRows.optional(),
});
const inputBridgeCommonVideoMessage = z.strictObject({
	file: inputBridgeCommonMessageFile,
	caption: z.string().nullable().optional(),
});
const inputBridgeCommonAudioMessage = z.strictObject({
	file: inputBridgeCommonMessageFile,
});
const inputBridgeCommonMessage = z.strictObject({
	type: z.enum(['text', 'image', 'video', 'audio', 'document']),
	text: z
		.strictObject({
			text: z.string(),
			buttons: inputBridgeCommonButtonRows.optional(),
		})
		.optional(),
	image: inputBridgeCommonFileMessage.optional(),
	video: inputBridgeCommonVideoMessage.optional(),
	audio: inputBridgeCommonAudioMessage.optional(),
	document: inputBridgeCommonFileMessage.optional(),
	reply_to: z.strictObject({ message_id: z.string() }).nullable().optional(),
});
const outputBridgeMessageTypeValue = z.enum([
	'text',
	'image',
	'video',
	'audio',
	'document',
	'typing',
	'user_input',
	'email',
	'service_payment',
	'operator',
	'operator_note',
	'operator_group_assigned',
	'pixel_start_flow',
]);
const outputBridgeMessageStatusValue = z.number().refine(Number.isInteger);
const outputBridgeMessageChannelValue = z.string().nullable();
const outputBridgeMessageCampaignRef = z
	.object({
		id: z.string().optional(),
		size: z.number().refine(Number.isInteger).optional(),
		message_num: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputBridgeMessageChainRef = z
	.object({ id: z.string().optional(), block_id: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputBridgeMessageSender = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		firstname: z.string().nullable().optional(),
		lastname: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputBridgeMessageAttachment = z
	.object({
		filepath: z.string().optional(),
		size: z.number().refine(Number.isInteger).optional(),
		original_name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeMessageDocument = z
	.object({
		_id: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		contact_id: z.string().optional(),
		bot_id: z.string().optional(),
		type: outputBridgeMessageTypeValue.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		status: outputBridgeMessageStatusValue.optional(),
		channel: outputBridgeMessageChannelValue.optional(),
		service: z.number().refine(Number.isInteger).optional(),
		text: z.string().nullable().optional(),
		channel_data: z
			.object({
				id: z.string().nullable().optional(),
				reply_to_message_id: z.string().nullable().optional(),
				tread_id: z.string().nullable().optional(),
				tread_title: z.string().nullable().optional(),
				outbound: z.record(z.string(), z.json()).nullable().optional(),
				inbound: z.record(z.string(), z.json()).nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		reply_to_message_id: z.string().nullable().optional(),
		campaign: outputBridgeMessageCampaignRef.optional(),
		chain: outputBridgeMessageChainRef.optional(),
		sent_by: outputBridgeMessageSender.optional(),
		edited_by: outputBridgeMessageSender.optional(),
		reject_reason: z.string().nullable().optional(),
		attachments: z.array(outputBridgeMessageAttachment).nullable().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeMessageDocumentResponse = z.object({
	success: z.boolean(),
	data: outputBridgeMessageDocument,
});
const inputBridgeVariableValue = z.string();
const inputBridgeContactVariableInput = z.strictObject({
	variable_id: z.string().optional(),
	variable_name: z.string().min(1).max(255).optional(),
	variable_value: inputBridgeVariableValue,
});
const outputBridgeBooleanResponse = z.object({
	success: z.boolean(),
	data: z.boolean(),
});
const outputBridgeIntegerResponse = z.object({
	success: z.boolean(),
	data: z.number().refine(Number.isInteger),
});
const outputBridgeNullableDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string().nullable(),
});
const outputBridgeDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string(),
});
const outputBridgeOperatorNoteList = z
	.object({ list: z.array(outputBridgeMessageDocument).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeOperatorNoteListResponse = z.object({
	success: z.boolean(),
	data: outputBridgeOperatorNoteList,
});
const outputBridgeOperatorNoteResponse = z.object({
	success: z.boolean(),
	data: outputBridgeMessageDocument,
});
const outputBridgeMessageCount = z
	.object({ count: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeMessageCountResponse = z.object({
	success: z.boolean(),
	data: outputBridgeMessageCount,
});
const outputBridgeFlow = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		triggers: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						type: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		is_public: z.boolean().optional(),
		folder_id: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeFlowListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputBridgeFlow),
});
const inputBridgeExternalData = z.record(z.string(), z.json());
const outputBridgeTriggerExecution = z
	.object({
		type: z
			.enum([
				'seconds',
				'minutes',
				'hours',
				'days',
				'days_time',
				'date',
				'time',
				'days_of_week',
				'$variable',
			])
			.optional(),
		value: z.number().refine(Number.isInteger).optional(),
		interval: z.number().refine(Number.isInteger).optional(),
		units: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeTrigger = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		flow_id: z.string().nullable().optional(),
		name: z.string().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		keywords: z.array(z.string()).optional(),
		keywords_search_type: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		media_ids: z.array(z.string()).optional(),
		execution: outputBridgeTriggerExecution.optional(),
		a360_event: z
			.object({ uuid: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		pixel: z
			.object({
				project_id: z.string().optional(),
				event_id: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		crm_subscription: z
			.object({
				crm_plan_id: z.number().refine(Number.isInteger).optional(),
				event_type: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeTriggerListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputBridgeTrigger),
});
const outputBridgeBot = z
	.object({
		_id: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		service: z.number().refine(Number.isInteger).optional(),
		channel: z.string().optional(),
		internal_id: z.string().optional(),
		app_id: z.string().nullable().optional(),
		api_url: z.string().optional(),
		avatar: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		owner_id: z.null().optional(),
		inbox: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				unread: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		variables: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						value_type: z.number().refine(Number.isInteger).optional(),
						value: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		contact_variables: z.array(z.record(z.string(), z.json())).optional(),
		unavailable_elements: z
			.array(
				z.enum([
					'buttons',
					'quick_replies',
					'generic_template',
					'image',
					'document',
					'typing',
				]),
			)
			.optional(),
		integrations: z.record(z.string(), z.json()).optional(),
		webhooks: z
			.object({
				status: z.number().refine(Number.isInteger).optional(),
				url: z.string().optional(),
				events: z.array(z.string()).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		settings: z
			.object({
				service_links: z.boolean().optional(),
				open_chat_notification: z.boolean().optional(),
				disable_trigger_hints: z.boolean().optional(),
				create_contacts_in_crm: z.boolean().optional(),
				save_incoming_attachments_to_storage: z.boolean().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		version: z.string().optional(),
		delete_at: z.string().nullable().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeBotList = z
	.object({ list: z.array(outputBridgeBot).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeBotListResponse = z.object({
	success: z.boolean(),
	data: outputBridgeBotList,
});
const outputBridgeChatCount = z
	.object({ count: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeChatCountResponse = z.object({
	success: z.boolean(),
	data: outputBridgeChatCount,
});
const outputBridgeBotResponse = z.object({
	success: z.boolean(),
	data: outputBridgeBot,
});
const inputBridgeTestBotInput = z.strictObject({
	internal_id: z.string().min(3).max(256),
	name: z.string().min(3).max(128),
	api_url: z.url(),
	avatar: z.string().nullable().optional(),
});
const inputBridgeTestBotUpdateInput = z.strictObject({
	bot_id: z.string(),
	internal_id: z.string().min(3).max(256),
	name: z.string().min(3).max(128),
	api_url: z.url(),
	avatar: z.string().nullable().optional(),
});
const outputBridgeMessage = z
	.object({
		id: z.string().optional(),
		contact_id: z.string().optional(),
		bot_id: z.string().optional(),
		data: z
			.object({ message_id: z.string().nullable().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		type: outputBridgeMessageTypeValue.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		status: outputBridgeMessageStatusValue.optional(),
		channel: outputBridgeMessageChannelValue.optional(),
		service: z.number().refine(Number.isInteger).optional(),
		reply_to_message_id: z.string().nullable().optional(),
		campaign: outputBridgeMessageCampaignRef.optional(),
		chain: outputBridgeMessageChainRef.optional(),
		sent_by: outputBridgeMessageSender.optional(),
		edited_by: outputBridgeMessageSender.optional(),
		reject_reason: z.string().nullable().optional(),
		attachments: z.array(outputBridgeMessageAttachment).nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeChat = z
	.object({
		contact: outputBridgeContact.optional(),
		inbox_last_message: z.union([outputBridgeMessage, z.null()]).optional(),
		inbox_unread: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeChatPage = z.object({
	success: z.boolean(),
	data: z.array(outputBridgeChat),
	links: outputBridgePaginationLinks.optional(),
	meta: outputBridgePaginationMeta,
});
const outputBridgeChatsResponse = z.object({
	success: z.boolean(),
	data: outputBridgeChatPage,
});
const outputBridgeMessageDocumentPage = z
	.object({
		list: z.array(outputBridgeMessageDocument).optional(),
		sort: z.record(z.string(), z.enum(['asc', 'desc'])).optional(),
		total: z.number().refine(Number.isInteger).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		skip: z.number().refine(Number.isInteger).optional(),
		page: z.number().refine(Number.isInteger).optional(),
		last_page: z.number().refine(Number.isInteger).optional(),
		search_after: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeMessageDocumentPageResponse = z.object({
	success: z.boolean(),
	data: outputBridgeMessageDocumentPage,
});
const outputBridgeVariable = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		value_type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		mapping: z
			.object({
				crm: z
					.object({
						attribute_id: z.number().refine(Number.isInteger).optional(),
						is_attribute_required: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeVariableListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputBridgeVariable),
});
const outputBridgeCampaignButtonStats = z
	.object({
		id: z.string().optional(),
		title: z.string().optional(),
		clicks: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeCampaignRecipient = z
	.object({
		_id: z.string().optional(),
		contact: z
			.object({
				id: z.string().optional(),
				name: z.string().nullable().optional(),
				photo: z.null().optional(),
				user_name: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		campaign_id: z.string().optional(),
		sent: z.boolean().optional(),
		activity: z.boolean().optional(),
		clicked: z.boolean().optional(),
		delivered: z.boolean().optional(),
		opened: z.boolean().optional(),
		buttons: z.array(outputBridgeCampaignButtonStats).optional(),
		partial_rejected: z.boolean().optional(),
		rejected: z.boolean().optional(),
		errors: z.array(z.record(z.string(), z.json())).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeCampaignRecipientsPage = z
	.object({
		list: z.array(outputBridgeCampaignRecipient).optional(),
		sort: z.record(z.string(), z.enum(['asc', 'desc'])).optional(),
		total: z.number().refine(Number.isInteger).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		skip: z.number().refine(Number.isInteger).optional(),
		page: z.number().refine(Number.isInteger).optional(),
		last_page: z.number().refine(Number.isInteger).optional(),
		search_after: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeCampaignRecipientsResponse = z.object({
	success: z.boolean(),
	data: outputBridgeCampaignRecipientsPage,
});
const outputBridgeCommonButton = z.object({
	type: z.enum(['web_url', 'postback']),
	text: z.string(),
	url: z.string().optional(),
	to_chain_id: z.string().optional(),
});
const outputBridgeCommonButtonRows = z.array(z.array(outputBridgeCommonButton));
const outputBridgeCommonMessageFile = z.object({
	path: z.string(),
	filename: z.string().nullable().optional(),
});
const outputBridgeCommonFileMessage = z.object({
	file: outputBridgeCommonMessageFile,
	caption: z.string().nullable().optional(),
	buttons: outputBridgeCommonButtonRows.optional(),
});
const outputBridgeCommonVideoMessage = z.object({
	file: outputBridgeCommonMessageFile,
	caption: z.string().nullable().optional(),
});
const outputBridgeCommonAudioMessage = z.object({
	file: outputBridgeCommonMessageFile,
});
const outputBridgeCommonMessage = z.object({
	type: z.enum(['text', 'image', 'video', 'audio', 'document']),
	text: z
		.object({
			text: z.string(),
			buttons: outputBridgeCommonButtonRows.optional(),
		})
		.optional(),
	image: outputBridgeCommonFileMessage.optional(),
	video: outputBridgeCommonVideoMessage.optional(),
	audio: outputBridgeCommonAudioMessage.optional(),
	document: outputBridgeCommonFileMessage.optional(),
	reply_to: z.object({ message_id: z.string() }).nullable().optional(),
});
const outputBridgeCampaignReport = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		stats: z
			.object({
				messages: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				recipients: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						partial_rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
						activity: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				buttons: z.array(outputBridgeCampaignButtonStats).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		messages: z.array(outputBridgeCommonMessage).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeCampaignReportResponse = z.object({
	success: z.boolean(),
	data: outputBridgeCampaignReport,
});
const inputBridgeCampaignFilterCondition = z.strictObject({
	operator: z.string().optional(),
	field: z.string().optional(),
	value: z.string().optional(),
});
const inputBridgeCampaignFilterGroup = z.strictObject({
	type: z.string().optional(),
	expressions: z.array(inputBridgeCampaignFilterCondition).optional(),
});
const inputBridgeCampaignFilter = z
	.strictObject({
		type: z.string().optional(),
		expressions: z.array(inputBridgeCampaignFilterGroup).optional(),
	})
	.nullable();
const outputBridgeCampaignFilterCondition = z
	.object({
		operator: z.string().optional(),
		field: z.string().optional(),
		value: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeCampaignFilterGroup = z
	.object({
		type: z.string().optional(),
		expressions: z.array(outputBridgeCampaignFilterCondition).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeCampaignFilter = z
	.object({
		type: z.string().optional(),
		expressions: z.array(outputBridgeCampaignFilterGroup).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputBridgeCampaign = z
	.object({
		_id: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		bot_id: z.string().optional(),
		title: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		channel: z.string().optional(),
		messages: z.array(outputBridgeCommonMessage).optional(),
		filter: outputBridgeCampaignFilter.optional(),
		stats: z.record(z.string(), z.json()).optional(),
		send_at: z.string().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeCampaignResponse = z.object({
	success: z.boolean(),
	data: outputBridgeCampaign,
});
const outputBridgeAccountTariff = z
	.object({
		code: z.string().optional(),
		branding: z.boolean().optional(),
		max_bots: z.number().refine(Number.isInteger).optional(),
		max_contacts: z.number().refine(Number.isInteger).optional(),
		max_messages: z.number().refine(Number.isInteger).optional(),
		max_tags: z.number().refine(Number.isInteger).optional(),
		max_variables: z.number().refine(Number.isInteger).optional(),
		max_rss: z.number().refine(Number.isInteger).optional(),
		max_ai_tokens: z.number().refine(Number.isInteger).optional(),
		max_crm_operators: z.number().refine(Number.isInteger).optional(),
		max_ai_agents: z.number().refine(Number.isInteger).optional(),
		max_storage_size: z.number().refine(Number.isInteger).optional(),
		is_exceeded: z.boolean().optional(),
		is_expired: z.boolean().optional(),
		expired_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeAccountStatistics = z
	.object({
		messages: z.number().refine(Number.isInteger).optional(),
		bots: z.number().refine(Number.isInteger).optional(),
		contacts: z.number().refine(Number.isInteger).optional(),
		variables: z.number().refine(Number.isInteger).optional(),
		active_count_by_last_month: z.number().refine(Number.isInteger).optional(),
		active_count_by_current_tariff_period: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeAccount = z
	.object({
		tariff: outputBridgeAccountTariff.optional(),
		statistics: outputBridgeAccountStatistics.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeAccountResponse = z.object({
	success: z.boolean(),
	data: outputBridgeAccount,
});
const outputBridgeTag = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		count: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBridgeTagListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputBridgeTag),
});
const outputBulkemailMailingList = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		all_email_qty: z.number().refine(Number.isInteger).optional(),
		active_email_qty: z.number().refine(Number.isInteger).optional(),
		inactive_email_qty: z.number().refine(Number.isInteger).optional(),
		creationdate: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		status_explain: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailResultTrue = z
	.object({ result: z.boolean().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailVariableDefinition = z
	.object({
		name: z.string().optional(),
		type: z.enum(['string', 'number', 'date']).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailEmailContact = z
	.object({
		email: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		status_explain: z.string().optional(),
		variables: z.record(z.string(), z.json()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputBulkemailAddEmailsSingleOptIn = z.strictObject({
	emails: z.array(z.json()).optional(),
});
const inputBulkemailAddEmailsDoubleOptIn = z.strictObject({
	emails: z.array(z.json()).optional(),
	confirmation: z.string().optional(),
});
const outputBulkemailEmailContactBasic = z
	.object({
		email: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		status_explain: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailCampaignCost = z
	.object({
		cur: z.string().optional(),
		sent_emails_qty: z.number().refine(Number.isInteger).optional(),
		overdraftAllEmailsPrice: z.number().optional(),
		result: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputBulkemailCampaignCreateRequest = z.strictObject({
	sender_name: z.string(),
	sender_email: z.string(),
	subject: z.string(),
	body: z.string().optional(),
	template_id: z.union([z.int(), z.string()]).optional(),
	list_id: z.union([z.int(), z.array(z.int()).max(10)]).optional(),
	segment_id: z.int().optional(),
	is_test: z.boolean().optional(),
	send_date: z.string().optional(),
	name: z.string().optional(),
	use_dynamic_list: z.boolean().optional(),
	attachments: z.record(z.string(), z.string()).optional(),
	attachments_binary: z.record(z.string(), z.string()).optional(),
	type: z.enum(['draft']).optional(),
	body_amp: z.string().optional(),
	stats: z
		.strictObject({
			clicks: z.boolean().optional(),
			opens: z.boolean().optional(),
			utm_campaign: z.string().optional(),
		})
		.optional(),
});
const outputBulkemailCampaignCreateResponse = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		count: z.number().refine(Number.isInteger).optional(),
		tariff_email_qty: z.number().refine(Number.isInteger).optional(),
		overdraft_price: z.string().optional(),
		ovedraft_currency: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailCampaignSummary = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailCampaignDetails = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputBulkemailCampaignUpdateRequest = z.strictObject({
	name: z.string().optional(),
	subject: z.string().optional(),
});
const outputBulkemailResultTrueWithId = z
	.object({
		result: z.boolean().optional(),
		id: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailReferralStat = z
	.object({
		link: z.string().optional(),
		count: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailCampaignByListSummary = z
	.object({ task_id: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailTemplateDetails = z
	.object({ id: z.string().optional(), name: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailTemplateSummary = z
	.object({ id: z.string().optional(), name: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailSender = z
	.object({ email: z.string().optional(), name: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailSenderActivationResponse = z
	.object({ result: z.boolean().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailEmailAcrossBooks = z
	.object({
		book_id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailEmailDetails = z
	.object({ list_name: z.string().optional(), source: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailEmailInfoShort = z
	.object({ book_id: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailSubscriberStats = z
	.object({ statistic: z.record(z.string(), z.json()).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailTag = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		color: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailTagListResponse = z
	.object({
		tags: z.array(outputBulkemailTag).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		version: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputBulkemailTagCreateRequest = z.strictObject({
	name: z.string(),
	color: z.string(),
});
const outputBulkemailTagQueueResponse = z
	.object({
		code: z.string().optional(),
		description: z.string().optional(),
		failure: z.boolean().optional(),
		http_code: z.number().refine(Number.isInteger).optional(),
		queue_id: z.string().optional(),
		success: z.boolean().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		version: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputBulkemailTagUpdateRequest = z.strictObject({
	name: z.string(),
	color: z.string(),
});
const inputBulkemailTagPinUnpinEmailRequest = z.strictObject({
	email: z.string(),
	tags: z.array(z.int()),
});
const inputBulkemailTagPinUnpinPhoneRequest = z.strictObject({
	phone: z.string(),
	tags: z.array(z.int()),
});
const inputBulkemailBlacklistAddRequest = z.strictObject({
	emails: z.string(),
	comment: z.string().optional(),
});
const inputBulkemailBlacklistDeleteRequest = z.strictObject({
	emails: z.string(),
});
const outputBulkemailBalanceResponse = z
	.object({
		currency: z.string().optional(),
		balance_currency: z.number().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBulkemailDetailedBalanceResponse = z
	.object({
		balance: z
			.object({
				main: z.string().optional(),
				bonus: z.string().optional(),
				currency: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		email: z
			.object({
				tariff_name: z.string().optional(),
				finished_time: z.string().optional(),
				emails_left: z.number().refine(Number.isInteger).optional(),
				maximum_subscribers: z.number().refine(Number.isInteger).optional(),
				current_subscribers: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		smtp: z
			.object({
				tariff_name: z.string().optional(),
				end_date: z.string().optional(),
				auto_renew: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		push: z
			.object({
				tariff_name: z.string().optional(),
				end_date: z.string().optional(),
				auto_renew: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsDialogContact = z.object({
	id: z.string(),
	full_name: z.string(),
	profile_pic: z.string().nullable(),
	tg_business_connection: z
		.object({
			id: z.string().nullable().optional(),
			username: z.string().nullable().optional(),
			first_name: z.string().nullable().optional(),
			last_name: z.string().nullable().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable()
		.optional(),
});
const outputChatbotsDialogOperator = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		username: z.string().optional(),
		avatar: z.string().nullable().optional(),
		email: z.string().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputChatbotsDialogOperatorGroup = z
	.object({ id: z.string().optional(), name: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputChatbotsDialog = z.object({
	_id: z.string().optional(),
	user_id: z.number().refine(Number.isInteger),
	bot_id: z.string(),
	contact: outputChatbotsDialogContact,
	operator: outputChatbotsDialogOperator,
	operator_group: outputChatbotsDialogOperatorGroup.optional(),
	last_inbox_message: z
		.object({
			id: z.string().nullable().optional(),
			text: z.string().nullable().optional(),
			date: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable()
		.optional(),
	last_outbox_message: z
		.object({
			text: z.string().nullable().optional(),
			date: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable()
		.optional(),
	service: z.number().refine(Number.isInteger).optional(),
	inbox_unread_count: z.number().refine(Number.isInteger).optional(),
	is_chat_opened: z.boolean(),
	is_trashed: z.boolean().optional(),
	label_ids: z.array(z.string()).optional(),
	created_at: z.string(),
	updated_at: z.string().nullable(),
});
const outputChatbotsPageSort = z.record(z.string(), z.enum(['asc', 'desc']));
const outputChatbotsDialogPage = z
	.object({
		list: z.array(outputChatbotsDialog).optional(),
		sort: outputChatbotsPageSort.optional(),
		total: z.number().refine(Number.isInteger).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		skip: z.number().refine(Number.isInteger).optional(),
		page: z.number().refine(Number.isInteger).optional(),
		last_page: z.number().refine(Number.isInteger).optional(),
		search_after: z.array(z.string().nullable()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsDialogPageResponse = z.object({
	success: z.boolean(),
	data: outputChatbotsDialogPage,
});
const inputChatbotsDialogFilterCondition = z.strictObject({
	operator: z.string().optional(),
	field: z.string().optional(),
	value: z.array(z.string()).optional(),
});
const inputChatbotsDialogFilterGroup = z.strictObject({
	type: z.enum(['and', 'or']).optional(),
	expressions: z.array(inputChatbotsDialogFilterCondition).optional(),
});
const inputChatbotsDialogFilter = z.strictObject({
	type: z.enum(['and', 'or']).optional(),
	expressions: z.array(inputChatbotsDialogFilterGroup).optional(),
});
const outputChatbotsAccountTariff = z
	.object({
		code: z.string().optional(),
		branding: z.boolean().optional(),
		max_bots: z.number().refine(Number.isInteger).optional(),
		max_contacts: z.number().refine(Number.isInteger).optional(),
		max_messages: z.number().refine(Number.isInteger).optional(),
		max_tags: z.number().refine(Number.isInteger).optional(),
		max_variables: z.number().refine(Number.isInteger).optional(),
		max_rss: z.number().refine(Number.isInteger).optional(),
		max_ai_tokens: z.number().refine(Number.isInteger).optional(),
		max_crm_operators: z.number().refine(Number.isInteger).optional(),
		max_ai_agents: z.number().refine(Number.isInteger).optional(),
		max_storage_size: z.number().refine(Number.isInteger).optional(),
		is_exceeded: z.boolean().optional(),
		is_expired: z.boolean().optional(),
		expired_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsAccountStatistics = z
	.object({
		messages: z.number().refine(Number.isInteger).optional(),
		bots: z.number().refine(Number.isInteger).optional(),
		contacts: z.number().refine(Number.isInteger).optional(),
		variables: z.number().refine(Number.isInteger).optional(),
		active_count_by_last_month: z.number().refine(Number.isInteger).optional(),
		active_count_by_current_tariff_period: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsAccount = z
	.object({
		tariff: outputChatbotsAccountTariff.optional(),
		statistics: outputChatbotsAccountStatistics.optional(),
		services: z.array(z.number().refine(Number.isInteger)).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsAccountResponse = z.object({
	success: z.boolean(),
	data: outputChatbotsAccount,
});
const outputChatbotsBot = z
	.object({
		id: z.string().optional(),
		channel: z.string().optional(),
		channel_data: z.record(z.string(), z.json()).optional(),
		inbox: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				unread: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		settings: z.record(z.string(), z.json()).optional(),
		statistics: z.record(z.string(), z.json()).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsBotListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputChatbotsBot),
});
const outputChatbotsOperator = z
	.object({
		parent_id: z.number().refine(Number.isInteger).nullable().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		username: z.string().optional(),
		email: z.string().optional(),
		avatar: z.string().nullable().optional(),
		online: z.boolean().nullable().optional(),
		status: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsOperatorListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputChatbotsOperator),
});
const outputChatbotsOperatorCurrentStatistics = z
	.object({
		operator_id: z.number().refine(Number.isInteger).optional(),
		active_dialogs: z.number().refine(Number.isInteger).optional(),
		unanswered_dialogs: z.number().refine(Number.isInteger).optional(),
		assigned_dialogs_closed: z.number().refine(Number.isInteger).optional(),
		assigned_dialogs_total: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsOperatorCurrentStatisticsResponse = z.object({
	success: z.boolean(),
	data: outputChatbotsOperatorCurrentStatistics,
});
const outputChatbotsOperatorPeriodStatistics = z
	.object({
		operator_id: z.number().refine(Number.isInteger).optional(),
		from: z.string().optional(),
		to: z.string().optional(),
		opened_dialogs: z.number().refine(Number.isInteger).optional(),
		opened_events: z.number().refine(Number.isInteger).optional(),
		assigned_events: z.number().refine(Number.isInteger).optional(),
		closed_dialogs: z.number().refine(Number.isInteger).optional(),
		closed_events: z.number().refine(Number.isInteger).optional(),
		average_response_time_sec: z.number().optional(),
		duration_online_sec: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsOperatorPeriodStatisticsResponse = z.object({
	success: z.boolean(),
	data: outputChatbotsOperatorPeriodStatistics,
});
const outputChatbotsOperatorGroup = z
	.object({
		_id: z.string().optional(),
		name: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsOperatorGroupPage = z
	.object({
		list: z.array(outputChatbotsOperatorGroup).optional(),
		sort: outputChatbotsPageSort.optional(),
		total: z.number().refine(Number.isInteger).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		skip: z.number().refine(Number.isInteger).optional(),
		page: z.number().refine(Number.isInteger).optional(),
		last_page: z.number().refine(Number.isInteger).optional(),
		search_after: z.array(z.string().nullable()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsOperatorGroupPageResponse = z.object({
	success: z.boolean(),
	data: outputChatbotsOperatorGroupPage,
});
const inputChatbotsOperatorGroupInput = z.strictObject({
	name: z.string().max(255),
});
const outputChatbotsOperatorGroupResponse = z.object({
	success: z.boolean(),
	data: outputChatbotsOperatorGroup,
});
const outputChatbotsBooleanResponse = z.object({
	success: z.boolean(),
	data: z.boolean(),
});
const outputChatbotsOperatorGroupMember = z
	.object({
		member_id: z.string().optional(),
		operator_id: z.number().refine(Number.isInteger).optional(),
		auto_distribution_enabled: z.boolean().optional(),
		auto_distribution_limit: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		username: z.string().nullable().optional(),
		email: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsOperatorGroupMemberListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputChatbotsOperatorGroupMember),
});
const outputChatbotsDialogLabel = z
	.object({
		id: z.string().optional(),
		emoji: z.string().optional(),
		name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsDialogLabelList = z
	.object({ list: z.array(outputChatbotsDialogLabel).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChatbotsDialogLabelListResponse = z.object({
	success: z.boolean(),
	data: outputChatbotsDialogLabelList,
});
const inputChatbotsDialogLabelInput = z.strictObject({
	emoji: z.string(),
	name: z.string().min(1).max(24),
});
const outputChatbotsDialogLabelResponse = z.object({
	success: z.boolean(),
	data: outputChatbotsDialogLabel,
});
const outputCrmUser = z.object({
	id: z.number().refine(Number.isInteger),
	firstname: z.string(),
	lastname: z.string(),
	email: z.string(),
	phone: z.string(),
	avatar: z.string(),
	lang: z.string(),
	locale: z.string().nullable(),
	currency: z.string().nullable(),
	country: z.string().nullable(),
	status: z.number().refine(Number.isInteger),
});
const inputCrmPipelineSetting = z.strictObject({
	name: z.enum([
		'currency',
		'color',
		'responsible',
		'stepForNewPaymentDeal',
		'stepForSuccessfulPaymentDeal',
		'stepForFailedPaymentDeal',
		'stepsForDisableAutomation',
		'paymentAutomation',
		'expenses',
		'timeToFail',
		'singleDealPerPaymentLink',
	]),
	value: z.string().nullable(),
});
const inputCrmCreatePipelineRequest = z.strictObject({
	name: z.string().min(1).max(45).nullable().optional(),
	settings: z.array(inputCrmPipelineSetting).optional(),
});
const outputCrmPipelineStep = z.object({
	id: z.number().refine(Number.isInteger),
	pipelineId: z.number().refine(Number.isInteger),
	name: z.string(),
	order: z.number().refine(Number.isInteger),
	color: z.string(),
	addEndHours: z.number().refine(Number.isInteger).nullable(),
	notifyIn: z.string().nullable(),
	description: z.string().nullable(),
	productRequired: z.boolean(),
	productSumMatchesDealSum: z.boolean(),
});
const outputCrmPipelineSetting = z.object({
	name: z.enum([
		'currency',
		'color',
		'responsible',
		'stepForNewPaymentDeal',
		'stepForSuccessfulPaymentDeal',
		'stepForFailedPaymentDeal',
		'stepsForDisableAutomation',
		'paymentAutomation',
		'expenses',
		'timeToFail',
		'singleDealPerPaymentLink',
	]),
	value: z.string().nullable(),
});
const outputCrmPipeline = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	name: z.string(),
	order: z.number().refine(Number.isInteger),
	steps: z.array(outputCrmPipelineStep),
	settings: z.array(outputCrmPipelineSetting),
});
const inputCrmUpdatePipelineRequest = z.strictObject({
	name: z.string().min(1).max(45),
	order: z.int().min(0),
	settings: z.array(inputCrmPipelineSetting).optional(),
});
const inputCrmSavePipelineStepRequest = z.strictObject({
	name: z.string().min(1).max(45),
	order: z.int().min(1).max(255),
	color: z.string().min(1).max(16),
	addEndHours: z.int().min(0).max(9600).nullable().optional(),
	notifyIn: z.string().nullable().optional(),
	description: z.string().max(500).nullable().optional(),
	productRequired: z.boolean().nullable().optional(),
	productSumMatchesDealSum: z.boolean().nullable().optional(),
});
const inputCrmDealFieldFilter = z.strictObject({
	name: z.enum([
		'id',
		'pipelineId',
		'status',
		'stepId',
		'name',
		'responsibleId',
		'number',
		'price',
		'currency',
		'sourceType',
		'sourceId',
		'order',
		'createdAt',
		'updatedAt',
	]),
	expression: z.enum(['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'like']),
	value: z.string(),
});
const inputCrmAttributeFilter = z.strictObject({
	id: z.int(),
	expression: z.enum([
		'eq',
		'neq',
		'gt',
		'gte',
		'lt',
		'lte',
		'like',
		'in',
		'between',
		'empty',
		'notEmpty',
	]),
	value: z.string().max(255).optional(),
	from: z.number().optional(),
	to: z.number().optional(),
});
const inputCrmNumericFilterOperator = z.enum([
	'eq',
	'neq',
	'gt',
	'gte',
	'lt',
	'lte',
	'between',
]);
const inputCrmProductQuantityFilter = z.strictObject({
	operator: inputCrmNumericFilterOperator.optional(),
	value: z.int().min(1).max(1000000).nullable().optional(),
	from: z.int().min(1).max(1000000).nullable().optional(),
	to: z.int().min(1).max(1000000).nullable().optional(),
});
const inputCrmDealProductPriceFilter = z.strictObject({
	operator: inputCrmNumericFilterOperator.optional(),
	value: z.number().min(0.01).max(1000000).nullable().optional(),
	from: z.number().min(0.01).max(1000000).nullable().optional(),
	to: z.number().min(0.01).max(1000000).nullable().optional(),
	currency: z.string().min(3).max(3).nullable().optional(),
});
const inputCrmNullableNumericFilterOperator = z.enum([
	'eq',
	'neq',
	'gt',
	'gte',
	'lt',
	'lte',
	'between',
	'empty',
	'notEmpty',
]);
const inputCrmDealAmountFilter = z.strictObject({
	operator: inputCrmNullableNumericFilterOperator.optional(),
	value: z.number().nullable().optional(),
	from: z.number().nullable().optional(),
	to: z.number().nullable().optional(),
	currency: z.string().min(3).max(3).nullable().optional(),
});
const inputCrmDealSearchRequest = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	offset: z.int().min(0).nullable().optional(),
	pipelineIds: z.array(z.int()).optional(),
	filter: z.array(inputCrmDealFieldFilter).optional(),
	attributes: z.array(inputCrmAttributeFilter).max(50).optional(),
	sortBy: z
		.strictObject({
			fieldName: z.string().nullable().optional(),
			attributeId: z.int().nullable().optional(),
			direction: z.enum(['asc', 'desc']).optional(),
		})
		.nullable()
		.optional(),
	name: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().optional(),
	firstName: z.string().optional(),
	lastName: z.string().optional(),
	messengerExternalContactId: z.string().optional(),
	failReasonIds: z.array(z.int()).optional(),
	completionDateFrom: z.string().optional(),
	completionDateTo: z.string().optional(),
	from: z.string().optional(),
	to: z.string().optional(),
	expiration: z.int().optional(),
	productName: z.string().optional(),
	productVendorCode: z.string().optional(),
	productQuantity: inputCrmProductQuantityFilter.optional(),
	productPrice: inputCrmDealProductPriceFilter.optional(),
	productSumPrice: inputCrmDealProductPriceFilter.optional(),
	price: inputCrmDealAmountFilter.optional(),
	profit: inputCrmDealAmountFilter.optional(),
});
const outputCrmDealStatus = z.number().refine(Number.isInteger);
const outputCrmSourceType = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
});
const outputCrmEntityAttributeStatus = z.number().refine(Number.isInteger);
const outputCrmEntityAttributeFieldType = z.number().refine(Number.isInteger);
const outputCrmEntityAttributeValue = z.object({
	value: z.string().nullable(),
});
const outputCrmEntityAttributeWithValue = z.object({
	id: z.number().refine(Number.isInteger),
	pipelineId: z.number().refine(Number.isInteger).optional(),
	name: z.string(),
	status: outputCrmEntityAttributeStatus,
	type: outputCrmEntityAttributeFieldType,
	order: z.number().refine(Number.isInteger),
	options: z.array(z.string().nullable()).nullable(),
	mandatory: z.boolean(),
	default: z.boolean(),
	contactCardShow: z.boolean(),
	value: outputCrmEntityAttributeValue,
});
const outputCrmIntegrationInfo = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	status: z.number().refine(Number.isInteger),
	groupKey: z.string(),
});
const outputCrmDealExpiration = z.object({
	dateTime: z.string(),
	notificationEnabled: z.boolean(),
	notifyIn: z.enum([
		'0',
		'15min',
		'30min',
		'1h',
		'2h',
		'3h',
		'6h',
		'12h',
		'24h',
		'2d',
		'3d',
		'4d',
		'5d',
		'6d',
		'7d',
	]),
	expired: z.boolean(),
	expires_within_day: z.boolean(),
});
const outputCrmAttachment = z.object({
	id: z.number().refine(Number.isInteger),
	link: z.string(),
	entityId: z.number().refine(Number.isInteger),
	entityType: z.enum(['task', 'deal', 'contact', 'company', 'comment']),
	createdAt: z.string(),
	updatedAt: z.string(),
});
const outputCrmDeal = z.object({
	id: z.number().refine(Number.isInteger),
	pipelineId: z.number().refine(Number.isInteger),
	status: outputCrmDealStatus,
	stepId: z.number().refine(Number.isInteger),
	name: z.string(),
	responsibleId: z.number().refine(Number.isInteger).nullable(),
	number: z.number().refine(Number.isInteger),
	price: z.number().nullable(),
	currency: z.string().nullable(),
	sourceType: z.union([outputCrmSourceType, z.null()]),
	sourceId: z.number().refine(Number.isInteger).nullable(),
	order: z.number().refine(Number.isInteger),
	createdAt: z.string(),
	updatedAt: z.string(),
	commentsCount: z.number().refine(Number.isInteger).nullable(),
	attributes: z.array(outputCrmEntityAttributeWithValue).optional(),
	integration: z.union([outputCrmIntegrationInfo, z.null()]),
	expiration: z.union([outputCrmDealExpiration, z.null()]).optional(),
	tasks: z.array(z.number().refine(Number.isInteger)).optional(),
	attachments: z.array(outputCrmAttachment).optional(),
	isAutoUpdatePrice: z.boolean(),
	hasExpense: z.boolean(),
	profit: z.number().nullable(),
});
const outputCrmListMeta = z.object({
	total: z.number().refine(Number.isInteger),
});
const inputCrmDealAttributeInput = z.strictObject({
	attributeId: z.int().optional(),
	name: z.string().max(255).optional(),
	type: z.int().optional(),
	value: z.string().max(5500),
});
const inputCrmCreateDealRequest = z.strictObject({
	pipelineId: z.int(),
	stepId: z.int(),
	name: z.string().max(255).nullable().optional(),
	responsibleId: z.int().nullable().optional(),
	price: z.number().min(0).max(99999999999999).nullable().optional(),
	currency: z.string().nullable().optional(),
	sourceId: z.int().min(1).max(2147483647).nullable().optional(),
	externalDealId: z.string().max(128).nullable().optional(),
	attributes: z.array(inputCrmDealAttributeInput).nullable().optional(),
	contact: z.array(z.int()).max(5).nullable().optional(),
	tasks: z.array(z.int()).nullable().optional(),
	attachments: z.array(z.string().max(255)).optional(),
	utm: z.string().max(5000).nullable().optional(),
	originalDealId: z.int().nullable().optional(),
});
const inputCrmDealStatus = z.int();
const inputCrmUpdateDealRequest = z.strictObject({
	pipelineId: z.int(),
	stepId: z.int(),
	status: inputCrmDealStatus,
	name: z.string().max(255),
	responsibleId: z.int().nullable().optional(),
	price: z.number().min(0).max(99999999999999),
	currency: z.string(),
	sourceId: z.int().min(1).max(2147483647).nullable().optional(),
	order: z.number().min(-2).max(4284967295).nullable().optional(),
	tasks: z.array(z.int()).nullable().optional(),
	failReasonId: z.int().nullable().optional(),
	failReasonComment: z.string().max(1000).nullable().optional(),
});
const inputCrmChangeDealPipelineRequest = z.strictObject({
	pipelineId: z.int(),
	stepId: z.int(),
	attributes: z
		.array(
			z.strictObject({
				attributeId: z.int().min(1),
				value: z.string().max(5500),
			}),
		)
		.nullable()
		.optional(),
});
const outputCrmEmptySuccessResponse = z.object({
	success: z.boolean(),
	data: z.null(),
});
const outputCrmComment = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	eventData: z.object({ text: z.string().nullable() }),
	eventTime: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	attachments: z.array(outputCrmAttachment),
	parentId: z.number().refine(Number.isInteger).nullable(),
	childCount: z.number().refine(Number.isInteger),
	childUsers: z.array(z.number().refine(Number.isInteger)),
});
const outputCrmCommentList = z.object({
	data: z.array(outputCrmComment),
	meta: outputCrmListMeta,
});
const inputCrmCreateCommentRequest = z.strictObject({
	message: z.string().max(5000).nullable().optional(),
	text: z.string().max(5000).optional(),
	parentId: z.int().min(1).nullable().optional(),
	attachments: z.array(z.string().max(255)).optional(),
});
const inputCrmUpdateCommentRequest = z.strictObject({
	message: z.string().max(5000).nullable().optional(),
});
const outputCrmTag = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	colorBackground: z.string().nullable(),
	colorText: z.string().nullable(),
	contactCount: z.number().refine(Number.isInteger),
	taskCount: z.number().refine(Number.isInteger),
});
const outputCrmContactPhone = z.object({
	id: z.number().refine(Number.isInteger),
	phone: z.string(),
	isMain: z.boolean(),
});
const outputCrmContactEmail = z.object({
	id: z.number().refine(Number.isInteger),
	email: z.string(),
	isMain: z.boolean(),
});
const outputCrmMessengerTypeProperty = z.number().refine(Number.isInteger);
const outputCrmContactMessenger = z.object({
	id: z.number().refine(Number.isInteger),
	typeId: outputCrmMessengerTypeProperty,
	login: z.string().nullable(),
	botId: z.string().nullable(),
	contactId: z.string().nullable(),
	chatbotUrl: z.string().nullable(),
	isMainChatbot: z.boolean(),
});
const outputCrmEntityAttributeItem = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	status: outputCrmEntityAttributeStatus,
	order: z.number().refine(Number.isInteger),
	options: z.array(z.string().nullable()).nullable(),
	type: outputCrmEntityAttributeFieldType,
	mandatory: z.boolean(),
	default: z.boolean(),
	value: outputCrmEntityAttributeValue.optional(),
});
const outputCrmContactSource = z.object({
	sourceType: outputCrmSourceType,
	externalContactId: z.string().nullable(),
});
const outputCrmContactPopupData = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		contact_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		widget_id: z.string().nullable().optional(),
		popup_id: z.string().nullable().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		client_id: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
		city: z.string().nullable().optional(),
		gender: z.number().refine(Number.isInteger).nullable().optional(),
		popups_were_closed: z.record(z.string(), z.json()).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputCrmContactNps = z.object({
	id: z.number().refine(Number.isInteger),
	contactId: z.number().refine(Number.isInteger),
	externalId: z.string(),
	externalParentId: z.string().nullable(),
	sourceType: z.number().refine(Number.isInteger),
	value: z.string(),
	comment: z.string().nullable(),
	label: z.string().nullable(),
	createdAt: z.string(),
	updatedAt: z.string(),
});
const outputCrmContactLocation = z
	.object({
		organization: z.string().nullable().optional(),
		region: z.string().nullable().optional(),
		asn: z.string().nullable().optional(),
		ip: z.string().nullable().optional(),
		timezone: z.string().nullable().optional(),
		longitude: z.string().nullable().optional(),
		latitude: z.string().nullable().optional(),
		postalCode: z.string().nullable().optional(),
		continentCode: z.string().nullable().optional(),
		country: z.string().nullable().optional(),
		regionCode: z.string().nullable().optional(),
		countryCode: z.string().nullable().optional(),
		city: z.string().nullable().optional(),
		googleMapsUrl: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputCrmCompanyShortRef = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
});
const outputCrmContact = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	responsibleId: z.number().refine(Number.isInteger),
	firstName: z.string(),
	lastName: z.string(),
	tags: z.array(outputCrmTag),
	phones: z.array(outputCrmContactPhone),
	emails: z.array(outputCrmContactEmail),
	messengers: z.array(outputCrmContactMessenger),
	attributes: z.array(outputCrmEntityAttributeItem),
	contactSource: z.array(outputCrmContactSource),
	dealsQty: z.number().refine(Number.isInteger),
	createdAt: z.string(),
	updatedAt: z.string(),
	integration: z.union([outputCrmIntegrationInfo, z.null()]),
	contactPopupSettings: z.array(outputCrmContactPopupData),
	attachments: z.array(outputCrmAttachment),
	tasks: z.array(z.number().refine(Number.isInteger)),
	nps: z.array(outputCrmContactNps),
	location: z.array(outputCrmContactLocation).nullable(),
	companies: z.array(outputCrmCompanyShortRef).nullable(),
});
const outputCrmEntityAttribute = z.object({
	id: z.number().refine(Number.isInteger),
	pipelineId: z.number().refine(Number.isInteger).optional(),
	name: z.string(),
	status: outputCrmEntityAttributeStatus,
	type: outputCrmEntityAttributeFieldType,
	order: z.number().refine(Number.isInteger),
	options: z.array(z.string().nullable()).nullable(),
	mandatory: z.boolean(),
	default: z.boolean(),
	contactCardShow: z.boolean(),
});
const inputCrmEntityAttributeFieldType = z.int();
const inputCrmCreateEntityAttributeRequest = z.strictObject({
	name: z.string().max(255),
	type: inputCrmEntityAttributeFieldType,
	status: z.int().nullable().optional(),
	options: z.array(z.string().nullable()).nullable().optional(),
	mandatory: z.boolean().optional(),
	contactCardShow: z.boolean().optional(),
});
const inputCrmEntityAttributeStatus = z.int();
const inputCrmUpdateEntityAttributeRequest = z.strictObject({
	name: z.string().max(255),
	type: z.int(),
	status: inputCrmEntityAttributeStatus,
	order: z.int(),
	options: z.array(z.string().nullable()).nullable().optional(),
	mandatory: z.boolean().optional(),
	contactCardShow: z.boolean().optional(),
});
const outputCrmFailReason = z.object({
	id: z.number().refine(Number.isInteger),
	pipelineId: z.number().refine(Number.isInteger),
	name: z.string(),
	isEnabled: z.boolean(),
	order: z.number().refine(Number.isInteger),
	createdAt: z.string(),
	updatedAt: z.string(),
});
const inputCrmCreateFailReasonRequest = z.strictObject({
	name: z.string().max(255),
});
const inputCrmUpdateFailReasonRequest = z.strictObject({
	name: z.string().max(255).optional(),
	isEnabled: z.boolean().optional(),
	order: z.int().min(1).max(10000).optional(),
});
const outputCrmFailReasonEntry = z.object({
	id: z.number().refine(Number.isInteger),
	dealId: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	failReasonId: z.number().refine(Number.isInteger),
	failReasonName: z.string().nullable(),
	comment: z.string().nullable(),
	eventTime: z.string(),
});
const inputCrmSetAttributeValueRequest = z.strictObject({
	attributeId: z.int(),
	value: z.string().max(5500),
	initCreation: z.boolean().nullable().optional(),
});
const inputCrmUpdateAttributeValueRequest = z.strictObject({
	value: z.string().max(5500),
	initCreation: z.boolean().nullable().optional(),
});
const outputCrmMessengerType = z.object({
	id: outputCrmMessengerTypeProperty,
	name: z.string(),
});
const outputCrmOrderStatus = z.number().refine(Number.isInteger);
const outputCrmPaymentPrice = z.object({
	amount: z.number(),
	currency: z.string(),
});
const outputCrmPaymentMethodName = z.enum([
	'YooMoney',
	'PayPal',
	'Fondy',
	'YooKassa',
	'ROBOKASSA',
	'Stripe',
	'MERCADOPAGO',
	'LiqPay',
	'Wayforpay',
	'Flutterwave',
	'Monobank',
	'Cryptomus',
	'Whitepay',
	'TELEGRAM',
	'Klarna',
	'StripeConnect',
	'RozetkaPay',
	'Novapay',
	'ManualPayment',
]);
const outputCrmPaymentListItem = z.object({
	id: z.number().refine(Number.isInteger),
	orderId: z.string().nullable(),
	userId: z.number().refine(Number.isInteger),
	contactId: z.number().refine(Number.isInteger).nullable(),
	dealId: z.number().refine(Number.isInteger).nullable(),
	dealName: z.string().nullable(),
	dealResponsibleId: z.number().refine(Number.isInteger).nullable(),
	dealPipelineId: z.number().refine(Number.isInteger).nullable(),
	dealStepId: z.number().refine(Number.isInteger).nullable(),
	dealStatus: z.number().refine(Number.isInteger).nullable(),
	status: outputCrmOrderStatus,
	firstName: z.string().nullable(),
	lastName: z.string().nullable(),
	price: outputCrmPaymentPrice,
	description: z.string().nullable(),
	merchantName: z.string().nullable(),
	paymentMethod: z.union([outputCrmPaymentMethodName, z.null()]),
	promoCode: z.string().nullable(),
	promoCodeDiscount: z.number().refine(Number.isInteger).nullable(),
	promoCodeType: z.string().nullable(),
	createdAt: z.string(),
	additionalData: z.record(z.string(), z.json()).nullable(),
});
const outputCrmPaymentItem = z.object({
	id: z.number().refine(Number.isInteger),
	paymentId: z.number().refine(Number.isInteger),
	name: z.string().nullable(),
	type: z.number().refine(Number.isInteger),
	productId: z.number().refine(Number.isInteger).nullable(),
	quantity: z.number().refine(Number.isInteger).nullable(),
	amount: z.number().nullable(),
	balanceType: z.number().refine(Number.isInteger).nullable(),
	internalProductType: z.number().refine(Number.isInteger).nullable(),
});
const outputCrmPayment = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string().nullable(),
	price: outputCrmPaymentPrice,
	status: outputCrmOrderStatus,
	paymentMethod: z.union([outputCrmPaymentMethodName, z.null()]),
	merchantUuid: z.string().nullable(),
	merchantName: z.string().nullable(),
	paymentDescription: z.string().nullable(),
	orderId: z.string().nullable(),
	createdAt: z.string(),
	promoCode: z.string().nullable(),
	promoCodeDiscount: z.number().nullable(),
	promoCodeType: z.string().nullable(),
	additionalData: z.record(z.string(), z.json()).nullable(),
	originalService: z.string().nullable(),
	items: z.array(outputCrmPaymentItem),
	contactId: z.number().refine(Number.isInteger).nullable(),
	dealId: z.number().refine(Number.isInteger).nullable(),
	userId: z.number().refine(Number.isInteger),
});
const outputCrmPaymentList = z.object({
	list: z.array(outputCrmPayment),
	total: z.number().refine(Number.isInteger),
});
const inputCrmMessengerTypeProperty = z.int();
const inputCrmContactSearchRequest = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	offset: z.int().min(0).nullable().optional(),
	ids: z.array(z.int()).min(1).optional(),
	firstName: z.string().nullable().optional(),
	lastName: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	isEmailFullSearch: z.boolean().optional(),
	phone: z.string().nullable().optional(),
	messengerLogin: z.string().nullable().optional(),
	messengerTypeIds: z
		.array(inputCrmMessengerTypeProperty)
		.nullable()
		.optional(),
	responsibleIds: z.array(z.int()).nullable().optional(),
	tagIds: z.array(z.int()).nullable().optional(),
	tagMatch: z.string().nullable().optional(),
	sourceTypes: z.array(z.int()).nullable().optional(),
	from: z.string().nullable().optional(),
	to: z.string().nullable().optional(),
	updateFrom: z.string().nullable().optional(),
	updateTo: z.string().nullable().optional(),
	contactMergeHistoryId: z.int().nullable().optional(),
	pipelineIds: z.array(z.int()).nullable().optional(),
	withoutDeals: z.boolean().optional(),
	attributes: z.array(inputCrmAttributeFilter).max(50).optional(),
	attributeIds: z.array(z.int()).min(1).max(50).optional(),
	fieldValueConditions: z
		.array(
			z.strictObject({
				field: z.enum([
					'attributes',
					'lastName',
					'phones',
					'emails',
					'messengers',
					'contactSource',
					'location',
					'tags',
				]),
				expression: z.enum(['withoutData', 'anyData']),
				value: z.int().nullable().optional(),
			}),
		)
		.optional(),
	contactPopupSettings: z
		.strictObject({
			widgetId: z.string().optional(),
			popupId: z.string().optional(),
			type: z.int().optional(),
			clientId: z.string().optional(),
			city: z.string().optional(),
			gender: z.int().optional(),
		})
		.optional(),
	location: z.string().optional(),
	nps: z
		.strictObject({
			externalId: z.string().optional(),
			externalParentId: z.string().optional(),
			value: z.string().optional(),
			label: z.string().optional(),
		})
		.optional(),
	products: z
		.strictObject({
			name: z.string().optional(),
			vendorCode: z.string().optional(),
			quantity: inputCrmProductQuantityFilter.optional(),
			price: inputCrmDealProductPriceFilter.optional(),
			sumPrice: inputCrmDealProductPriceFilter.optional(),
		})
		.optional(),
	sortBy: z
		.strictObject({
			fieldName: z.string().nullable().optional(),
			attributeId: z.int().nullable().optional(),
			direction: z.enum(['asc', 'desc']).optional(),
		})
		.nullable()
		.optional(),
});
const outputCrmContactSearchResult = z.object({
	list: z.array(outputCrmContact),
	total: z.number().refine(Number.isInteger),
	searchRequest: z.string().nullable(),
});
const inputCrmCreateContactWithDetailsRequest = z.strictObject({
	firstName: z.string().max(128).nullable().optional(),
	lastName: z.string().max(128).nullable().optional(),
	responsibleId: z.int().min(0).nullable().optional(),
	externalContactId: z.string().nullable().optional(),
	phones: z.array(z.string()).nullable().optional(),
	emails: z.array(z.email()).nullable().optional(),
	tags: z.array(z.int()).nullable().optional(),
	messengers: z
		.array(
			z.strictObject({
				typeId: inputCrmMessengerTypeProperty,
				login: z.string().max(255).nullable().optional(),
				botId: z.string().max(255).nullable().optional(),
				contactId: z.string().max(255).nullable().optional(),
			}),
		)
		.nullable()
		.optional(),
	attributes: z
		.array(
			z.strictObject({
				attributeId: z.int().optional(),
				name: z.string().max(255).optional(),
				type: z.int().optional(),
				value: z.string().max(5500),
			}),
		)
		.nullable()
		.optional(),
});
const inputCrmCreateContactRequest = z.strictObject({
	firstName: z.string().max(128).nullable().optional(),
	lastName: z.string().max(128).nullable().optional(),
	responsibleId: z.int().min(1).nullable().optional(),
	externalContactId: z.string().nullable().optional(),
});
const inputCrmUpdateContactRequest = z.strictObject({
	firstName: z.string().max(128).nullable().optional(),
	lastName: z.string().max(128).nullable().optional(),
	responsibleId: z.int().min(0).nullable().optional(),
});
const inputCrmSaveContactMessengerRequest = z.strictObject({
	typeId: inputCrmMessengerTypeProperty,
	login: z.string().max(255),
	botId: z.string().max(255).nullable().optional(),
	contactId: z.string().max(255).nullable().optional(),
	isMainChatbot: z.boolean().nullable().optional(),
});
const inputCrmCreateTagRequest = z.strictObject({
	name: z.string().min(1).max(64),
	colorBackground: z.string().max(8).nullable().optional(),
	colorText: z.string().max(8).nullable().optional(),
});
const inputCrmUpdateTagRequest = z.strictObject({
	name: z.string().min(1).max(64).optional(),
	colorBackground: z.string().max(8).nullable().optional(),
	colorText: z.string().max(8).nullable().optional(),
});
const inputCrmBatchSetAttributeValuesRequest = z.strictObject({
	attributesValues: z.array(
		z.strictObject({ attributeId: z.int(), value: z.string().max(5500) }),
	),
});
const outputCrmAttributeValueBatchItem = z.object({
	attributeId: z.number().refine(Number.isInteger),
	value: z.string().nullable(),
});
const outputCrmBoardStep = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	color: z.string(),
	order: z.number().refine(Number.isInteger),
	boardId: z.number().refine(Number.isInteger),
	addEndHours: z.number().refine(Number.isInteger).nullable(),
	notifyIn: z.string().nullable(),
	description: z.string().nullable(),
});
const outputCrmBoardAttributeType = z.number().refine(Number.isInteger);
const outputCrmBoardAttribute = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	type: outputCrmBoardAttributeType,
	mandatory: z.boolean(),
	options: z.array(z.string().nullable()).nullable(),
	status: z.number().refine(Number.isInteger).nullable(),
	order: z.number().refine(Number.isInteger),
});
const outputCrmBoardSetting = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.enum(['responsibleUser', 'color']),
	value: z.number().refine(Number.isInteger),
	boardId: z.number().refine(Number.isInteger),
});
const outputCrmBoard = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	userId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
	steps: z.array(outputCrmBoardStep),
	attributes: z.array(outputCrmBoardAttribute),
	settings: z.array(outputCrmBoardSetting),
});
const outputCrmBoardList = z.object({ data: z.array(outputCrmBoard) });
const inputCrmBoardSettingInput = z.strictObject({
	name: z.enum(['responsibleUser', 'color']),
	value: z.int(),
});
const inputCrmCreateBoardRequest = z.strictObject({
	name: z.string().min(1).max(45),
	settings: z.array(inputCrmBoardSettingInput).optional(),
});
const inputCrmUpdateBoardRequest = z.strictObject({
	name: z.string().min(1).max(45).optional(),
	settings: z.array(inputCrmBoardSettingInput).optional(),
});
const inputCrmBoardAttributeType = z.int();
const inputCrmCreateBoardAttributeRequest = z.strictObject({
	name: z.string().max(250),
	type: inputCrmBoardAttributeType,
	mandatory: z.boolean(),
	options: z.array(z.string()).optional(),
});
const inputCrmUpdateBoardAttributeRequest = z.strictObject({
	name: z.string().max(250).optional(),
	type: inputCrmBoardAttributeType.optional(),
	mandatory: z.boolean().optional(),
	options: z.array(z.string()).optional(),
	order: z.int().min(0).optional(),
	status: z.int().optional(),
});
const inputCrmSaveBoardStepRequest = z.strictObject({
	name: z.string(),
	color: z.string().min(1).max(12),
	order: z.int().min(1).optional(),
	addEndHours: z.number().min(0).max(9600).nullable().optional(),
	description: z.string().max(500).nullable().optional(),
});
const inputCrmUpdateBoardStepRequest = z.strictObject({
	name: z.string().optional(),
	color: z.string().min(1).max(12).optional(),
	order: z.int().min(1).optional(),
	addEndHours: z.number().min(0).max(9600).nullable().optional(),
	description: z.string().max(500).nullable().optional(),
});
const inputCrmTaskPriority = z.int();
const inputCrmTaskSearchRequest = z.strictObject({
	boardId: z.int(),
	limit: z.number().max(50).optional(),
	offset: z.number().min(0).optional(),
	name: z.string().max(200).optional(),
	stepId: z.array(z.int()).optional(),
	parentId: z.array(z.int()).optional(),
	responsibleId: z.array(z.int()).min(1).optional(),
	observers: z.array(z.int()).optional(),
	priority: z.array(inputCrmTaskPriority).optional(),
	type: z.int().optional(),
	status: z.int().nullable().optional(),
	tags: z.array(z.int()).optional(),
	tagMatch: z.string().nullable().optional(),
	dealName: z.string().optional(),
	contacts: z.string().optional(),
	startAtFrom: z.string().optional(),
	startAtTo: z.string().optional(),
	finishAtFrom: z.string().optional(),
	finishAtTo: z.string().optional(),
	createdAtFrom: z.string().optional(),
	createdAtTo: z.string().optional(),
	updatedAtFrom: z.string().optional(),
	updatedAtTo: z.string().optional(),
	endedAtFrom: z.string().optional(),
	endedAtTo: z.string().optional(),
	from: z.string().optional(),
	to: z.string().optional(),
	startOrEndRange: z.array(z.string()).min(2).max(2).optional(),
	attributes: z
		.array(
			z.strictObject({
				id: z.int(),
				expression: z.string().nullable().optional(),
				type: inputCrmBoardAttributeType.optional(),
				value: z.string().max(255).optional(),
				from: z.number().optional(),
				to: z.number().optional(),
			}),
		)
		.optional(),
	sort: z
		.strictObject({
			field: z
				.enum([
					'boardName',
					'name',
					'priority',
					'startAt',
					'stepName',
					'createdAt',
					'order',
					'endedAt',
					'taskId',
				])
				.optional(),
			direction: z.enum(['asc', 'desc']).optional(),
		})
		.optional(),
});
const outputCrmTaskPriority = z.number().refine(Number.isInteger);
const outputCrmTaskTagRef = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	colorText: z.string().nullable(),
	colorBackground: z.string().nullable(),
});
const outputCrmTaskStatus = z.number().refine(Number.isInteger);
const outputCrmTaskListItem = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	responsibleId: z.number().refine(Number.isInteger).nullable(),
	boardId: z.number().refine(Number.isInteger),
	stepId: z.number().refine(Number.isInteger),
	priority: outputCrmTaskPriority,
	order: z.number().refine(Number.isInteger),
	hasDescription: z.boolean(),
	createdAt: z.string(),
	updatedAt: z.string(),
	endedAt: z.string().nullable(),
	startAt: z.string().nullable(),
	finishAt: z.string().nullable(),
	observers: z.array(z.number().refine(Number.isInteger)).nullable(),
	tags: z.array(outputCrmTaskTagRef),
	subTasks: z.array(z.number().refine(Number.isInteger)),
	sourceType: z.union([outputCrmSourceType, z.null()]),
	status: outputCrmTaskStatus,
	attributeValues: z.array(
		z.object({
			attributeableType: z.string(),
			attributeableId: z.number().refine(Number.isInteger),
			value: z.string().nullable(),
			attributeId: z.number().refine(Number.isInteger),
		}),
	),
});
const outputCrmSearchMeta = z.object({
	total: z.number().refine(Number.isInteger),
	searchRequest: z.string(),
});
const inputCrmTaskConnectionsInput = z.strictObject({
	dealIds: z.array(z.int()).optional(),
	contactIds: z.array(z.int()).optional(),
	taskIds: z.array(z.int()).optional(),
	subTasksIds: z.array(z.int()).optional(),
});
const inputCrmCreateTaskRequest = z.strictObject({
	boardId: z.int(),
	stepId: z.int(),
	priority: inputCrmTaskPriority,
	name: z.string().max(250).nullable().optional(),
	description: z.string().nullable().optional(),
	responsibleId: z.int().optional(),
	observers: z.array(z.int()).optional(),
	parentId: z.int().nullable().optional(),
	startAt: z.string().nullable().optional(),
	finishAt: z.string().nullable().optional(),
	alert: z.string().nullable().optional(),
	tags: z.array(z.int()).optional(),
	attributes: z
		.array(z.strictObject({ attributeId: z.int(), value: z.string() }))
		.optional(),
	checklists: z
		.array(
			z.strictObject({
				name: z.string().max(250).nullable().optional(),
				items: z
					.array(
						z.strictObject({
							name: z.string().max(250).optional(),
							isDone: z.int().optional(),
							responsibleId: z.int().nullable().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
	connections: inputCrmTaskConnectionsInput.optional(),
	attachments: z.array(z.string().max(255)).optional(),
	originalTaskId: z.int().nullable().optional(),
});
const outputCrmChecklistItem = z.object({
	id: z.number().refine(Number.isInteger),
	responsibleId: z.number().refine(Number.isInteger).nullable(),
	name: z.string(),
	order: z.number().refine(Number.isInteger),
	isDone: z.boolean(),
});
const outputCrmTaskChecklist = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string().nullable(),
	taskId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
	isDone: z.boolean(),
	items: z.array(outputCrmChecklistItem),
});
const outputCrmBoardAttributeWithValues = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	type: outputCrmBoardAttributeType,
	mandatory: z.boolean(),
	options: z.array(z.string().nullable()).nullable(),
	status: z.number().refine(Number.isInteger).nullable(),
	order: z.number().refine(Number.isInteger),
	values: z.array(
		z.object({
			id: z.number().refine(Number.isInteger),
			value: z.string().nullable(),
		}),
	),
});
const outputCrmTaskRepeatSetting = z.object({
	id: z.number().refine(Number.isInteger),
	taskId: z.number().refine(Number.isInteger),
	type: z.number().refine(Number.isInteger),
	startDate: z.string(),
	endSetting: z.record(z.string(), z.json()).nullable(),
	setting: z.record(z.string(), z.json()).nullable(),
});
const outputCrmTask = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	responsibleId: z.number().refine(Number.isInteger).nullable(),
	parentId: z.number().refine(Number.isInteger).nullable(),
	boardId: z.number().refine(Number.isInteger),
	stepId: z.number().refine(Number.isInteger),
	priority: outputCrmTaskPriority,
	sourceType: z.union([outputCrmSourceType, z.null()]),
	order: z.number().refine(Number.isInteger),
	description: z.string().nullable().optional(),
	alert: z.string(),
	type: z.number().refine(Number.isInteger),
	startAt: z.string().nullable(),
	finishAt: z.string().nullable(),
	repeat: z.number().refine(Number.isInteger),
	observers: z.array(z.number().refine(Number.isInteger)).nullable(),
	checklists: z.object({
		option: z.string().nullable(),
		data: z.array(outputCrmTaskChecklist),
	}),
	attachments: z.array(outputCrmAttachment),
	attributes: z.array(outputCrmBoardAttributeWithValues).optional(),
	repeatSetting: z.union([outputCrmTaskRepeatSetting, z.null()]).optional(),
	tags: z.array(outputCrmTaskTagRef),
	deals: z.array(z.number().refine(Number.isInteger)),
	tasks: z.array(z.number().refine(Number.isInteger)),
	subTasks: z.array(z.number().refine(Number.isInteger)),
	contacts: z.array(z.number().refine(Number.isInteger)),
	createdAt: z.string(),
	updatedAt: z.string(),
	endedAt: z.string().nullable(),
	createdDaysAt: z.number().optional(),
	updatedDaysAt: z.number().optional(),
	status: outputCrmTaskStatus,
});
const inputCrmUpdateTaskRequest = z.strictObject({
	boardId: z.int(),
	stepId: z.int(),
	priority: inputCrmTaskPriority.optional(),
	name: z.string().max(250).nullable().optional(),
	description: z.string().nullable().optional(),
	responsibleId: z.int().optional(),
	observers: z.array(z.int()).optional(),
	parentId: z.int().nullable().optional(),
	startAt: z.string().nullable().optional(),
	finishAt: z.string().nullable().optional(),
	alert: z.string().nullable().optional(),
	tags: z.array(z.int()).optional(),
});
const outputCrmTaskOrder = z.object({
	order: z.number().refine(Number.isInteger),
});
const outputCrmTaskShortRef = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	status: outputCrmTaskStatus,
	responsibleId: z.number().refine(Number.isInteger).nullable(),
	boardId: z.number().refine(Number.isInteger),
	stepId: z.number().refine(Number.isInteger),
	observers: z.array(z.number().refine(Number.isInteger)).nullable(),
});
const outputCrmTaskConnections = z.object({
	tasks: z.array(outputCrmTaskShortRef),
	deals: z.array(
		z.object({
			id: z.number().refine(Number.isInteger),
			name: z.string(),
			responsibleId: z.number().refine(Number.isInteger).nullable(),
			stepId: z.number().refine(Number.isInteger),
			pipelineId: z.number().refine(Number.isInteger),
			status: outputCrmDealStatus,
		}),
	),
	contacts: z.array(
		z.object({
			id: z.number().refine(Number.isInteger),
			firstName: z.string(),
			lastName: z.string(),
			email: z.string().nullable(),
			phone: z.string().nullable(),
		}),
	),
	subTasks: z.array(outputCrmTaskShortRef),
});
const outputCrmTaskChecklistShort = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string().nullable(),
	taskId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
});
const inputCrmChecklistInput = z.strictObject({
	name: z.string().max(250).nullable().optional(),
	items: z
		.array(
			z.strictObject({
				name: z.string().max(250),
				isDone: z.int().optional(),
				responsibleId: z.int().nullable().optional(),
			}),
		)
		.optional(),
});
const inputCrmChecklistUpdateInput = z.strictObject({
	id: z.int(),
	name: z.string().max(250).nullable().optional(),
	items: z
		.array(
			z.strictObject({
				id: z.int(),
				name: z.string().max(250).optional(),
				isDone: z.int().optional(),
				responsibleId: z.int().nullable().optional(),
			}),
		)
		.optional(),
});
const outputCrmTaskAttributeValueRecord = z.object({
	id: z.number().refine(Number.isInteger),
	attributeable_type: z.string(),
	attributeable_id: z.number().refine(Number.isInteger),
	attribute_id: z.number().refine(Number.isInteger),
	value: z.string().nullable(),
	user_id: z.number().refine(Number.isInteger),
});
const inputCrmCallSearchRequest = z.strictObject({
	from: z.string().nullable().optional(),
	to: z.string().nullable().optional(),
	responsibleIds: z.array(z.int()).max(100).optional(),
	callType: z.int().optional(),
	state: z.int().optional(),
	integrationGroupId: z.int().optional(),
	contactFirstName: z.string().max(255).optional(),
	contactLastName: z.string().max(255).optional(),
	contactEmail: z.string().max(255).optional(),
	contactPhone: z.string().max(255).optional(),
	limit: z.int().min(1).max(100).optional(),
	offset: z.int().min(0).nullable().optional(),
});
const outputCrmTelephonyCall = z.object({
	id: z.number().refine(Number.isInteger),
	integrationId: z.number().refine(Number.isInteger),
	integrationGroupId: z.number().refine(Number.isInteger),
	responsibleId: z.number().refine(Number.isInteger),
	externalCallId: z.string().nullable(),
	phone: z.string(),
	callDuration: z.number().refine(Number.isInteger).nullable(),
	callType: z.number().refine(Number.isInteger),
	state: z.number().refine(Number.isInteger),
	callRecordLink: z.string().nullable(),
	createdAt: z.string(),
	contact: z
		.object({
			id: z.number().refine(Number.isInteger),
			firstName: z.string(),
			lastName: z.string(),
		})
		.nullable(),
	deal: z
		.object({
			id: z.number().refine(Number.isInteger),
			name: z.string(),
			sourceType: outputCrmSourceType,
		})
		.nullable(),
});
const outputCrmCallList = z.object({
	total: z.number().refine(Number.isInteger),
	list: z.array(outputCrmTelephonyCall),
});
const inputCrmCallFilter = z.strictObject({
	from: z.string().nullable().optional(),
	to: z.string().nullable().optional(),
	responsibleIds: z.array(z.int()).max(100).optional(),
	callType: z.int().optional(),
	state: z.int().optional(),
	integrationGroupId: z.int().optional(),
	contactFirstName: z.string().max(255).optional(),
	contactLastName: z.string().max(255).optional(),
	contactEmail: z.string().max(255).optional(),
	contactPhone: z.string().max(255).optional(),
});
const outputCrmCallsByDate = z.object({
	date: z.string(),
	calls: z.array(outputCrmTelephonyCall),
});
const inputCrmSetDealExpirationRequest = z.strictObject({
	date: z.string(),
	notifyIn: z.string().nullable().optional(),
	dealAction: z.int().nullable().optional(),
});
const outputCrmEduPayment = z.object({
	courseId: z.number().refine(Number.isInteger),
	courseTariffId: z.number().refine(Number.isInteger).nullable(),
	name: z.string(),
	price: z.object({ currency: z.string(), amount: z.string() }),
	status: z.enum(['new', 'succeed', 'failed']),
	paymentMethod: z.enum([
		'YooMoney',
		'PayPal',
		'Fondy',
		'YooKassa',
		'ROBOKASSA',
		'Stripe',
		'MERCADOPAGO',
		'LiqPay',
		'Wayforpay',
		'Flutterwave',
		'Monobank',
		'Cryptomus',
		'Whitepay',
		'TELEGRAM',
		'Klarna',
		'StripeConnect',
		'RozetkaPay',
		'Novapay',
	]),
	merchantUuid: z.string().nullable(),
	merchantName: z.string().nullable(),
	orderId: z.string(),
	createdAt: z.string(),
	promoCode: z.string().nullable(),
	promoCodeDiscount: z
		.object({
			value: z.string().nullable().optional(),
			type: z.string().optional(),
			currency: z.string().nullable().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable(),
});
const outputCrmEduPaymentList = z.object({
	list: z.array(outputCrmEduPayment),
	total: z.number().refine(Number.isInteger),
});
const outputCrmEduStudentMetadata = z.object({
	ip: z.string(),
	countryCode: z.string().nullable(),
	country: z.string().nullable(),
	platformFamily: z.string().nullable(),
	platformVersion: z.string().nullable(),
	appVersion: z.string().nullable(),
	browserFamily: z.string().nullable(),
	createdAt: z.string().nullable(),
});
const outputCrmEduFeedback = z.object({
	rate: z.number().refine(Number.isInteger).nullable(),
	message: z.string().nullable(),
	date: z.string().nullable(),
});
const outputCrmEduStatisticsLesson = z.object({
	id: z.json(),
	name: z.json(),
	order: z.json(),
	statusStudentOnLesson: z.json(),
	feedback: z.json(),
	status: z.json(),
});
const outputCrmEduStatisticsCertificate = z.object({
	id: z.json(),
	name: z.json(),
	sectionId: z.json(),
	order: z.json(),
	dateReceived: z.json(),
	status: z.json(),
	haveCertificate: z.json(),
	isImported: z.json(),
	certificateId: z.json(),
});
const outputCrmEduStatisticsForm = z.object({
	id: z.json(),
	name: z.json(),
	order: z.json(),
	status: z.json(),
	sectionId: z.json(),
	questionsCount: z.json(),
	answeredQuestionsCount: z.json(),
	studentStatus: z.json(),
});
const outputCrmEduStatisticsSection = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	order: z.number().refine(Number.isInteger),
	status: z.enum(['closed', 'opened', 'planned', 'hidden']),
	lessons: z.array(outputCrmEduStatisticsLesson),
	certificateSections: z.array(outputCrmEduStatisticsCertificate),
	forms: z.array(outputCrmEduStatisticsForm),
});
const outputCrmEduStatisticsTest = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	studentStatus: z.string().nullable(),
	score: z.object({
		userScore: z.number().refine(Number.isInteger),
		minScore: z.number().refine(Number.isInteger),
		maxScore: z.number().refine(Number.isInteger),
	}),
	relatedEntityType: z.string().nullable(),
	relatedEntityId: z.number().refine(Number.isInteger).nullable(),
	order: z.number().refine(Number.isInteger),
	feedback: outputCrmEduFeedback,
	status: z.enum(['active', 'inactive', 'planned', 'hidden']),
});
const outputCrmEduStatisticsHomework = z.object({
	lessonId: z.number().refine(Number.isInteger),
	name: z.string(),
	status: z.string().nullable(),
	rate: z.number().refine(Number.isInteger).nullable(),
	maxRate: z.number().refine(Number.isInteger).nullable(),
});
const outputCrmEduStudentTariff = z.object({
	id: z.number().refine(Number.isInteger).nullable(),
	courseId: z.number().refine(Number.isInteger),
	name: z.string(),
	isMain: z.boolean(),
	isPaid: z.boolean(),
	pricingType: z.number().refine(Number.isInteger).nullable(),
	studentTariffStatus: z.enum(['unPaid', 'paid']),
	courseTariffSetting: z
		.object({
			courseTariffId: z.number().refine(Number.isInteger).optional(),
			startDate: z.string().nullable().optional(),
			endDate: z.string().nullable().optional(),
			timezone: z.string().nullable().optional(),
			contentShow: z.boolean().optional(),
			quota: z.number().refine(Number.isInteger).nullable().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable(),
});
const outputCrmEduStatisticsCourse = z.object({
	id: z.number().refine(Number.isInteger),
	status: z.enum(['inProgress', 'inactive', 'planned']),
	name: z.string(),
	statusStudentOnCourse: z.enum([
		'registered',
		'inProgress',
		'success',
		'failed',
		'certificated',
		'deletedFromCourse',
	]),
	studentDateRegistrationOnCourse: z.string().nullable(),
	studentEmail: z.string(),
	studentLastEntry: z.string().nullable(),
	courseAvailableDate: z.string().nullable(),
	studentMetadata: z.array(outputCrmEduStudentMetadata).nullable(),
	landingUrl: z.string(),
	feedback: outputCrmEduFeedback,
	sections: z.array(outputCrmEduStatisticsSection),
	tests: z.array(outputCrmEduStatisticsTest),
	homeworks: z.array(outputCrmEduStatisticsHomework),
	hideOrder: z.boolean(),
	promoCode: z.string().nullable(),
	promoCodeDiscount: z
		.object({
			value: z.string().nullable().optional(),
			type: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable(),
	studentTariff: z.union([outputCrmEduStudentTariff, z.null()]),
	subscriptionStatus: z.number().refine(Number.isInteger).nullable(),
	gamificationData: z
		.object({
			score: z.number().refine(Number.isInteger).optional(),
			rating: z.number().refine(Number.isInteger).nullable().optional(),
			ratingSize: z.number().refine(Number.isInteger).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable(),
});
const outputCrmEduStatisticsSchool = z.object({
	schoolName: z.string().nullable(),
	isLms: z.boolean(),
	schoolId: z.number().refine(Number.isInteger).nullable(),
	externalContactId: z.string(),
	marketingOptIn: z.boolean().nullable(),
	courses: z.array(outputCrmEduStatisticsCourse),
});
const outputCrmEduStatisticsGroup = z.object({
	groupId: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	groupName: z.string(),
	groupColor: z.string().nullable(),
	responsibleUserId: z.number().refine(Number.isInteger).nullable(),
});
const outputCrmEduStatisticsResponsible = z.object({
	courseId: z.number().refine(Number.isInteger),
	responsibleUserId: z.number().refine(Number.isInteger),
});
const outputCrmEduStatistics = z.object({
	schools: z.array(outputCrmEduStatisticsSchool),
	groups: z.array(outputCrmEduStatisticsGroup),
	responsible: z.array(outputCrmEduStatisticsResponsible),
});
const inputCrmCreateAttachmentRequest = z.strictObject({
	link: z.string().max(255),
	entityType: z.enum(['task', 'deal', 'contact', 'company', 'comment']),
	entityId: z.int(),
});
const outputCrmAttachmentRecord = z.object({
	id: z.number().refine(Number.isInteger),
	attachmentable_id: z.number().refine(Number.isInteger),
	attachmentable_type: z.enum([
		'task',
		'deal',
		'contact',
		'company',
		'comment',
	]),
	link: z.string(),
	user_id: z.number().refine(Number.isInteger),
	created_at: z.string(),
	updated_at: z.string(),
});
const inputCrmCompanySearchRequest = z.strictObject({
	companyName: z.string().min(1).max(100).nullable().optional(),
	companyIds: z.array(z.int()).nullable().optional(),
	dateFrom: z.string().nullable().optional(),
	dateTo: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	phone: z.string().nullable().optional(),
	messengerLogin: z.string().nullable().optional(),
	messengerTypeIds: z
		.array(inputCrmMessengerTypeProperty)
		.nullable()
		.optional(),
	responsibleIds: z.array(z.int()).nullable().optional(),
	withoutContacts: z.boolean().nullable().optional(),
	attributes: z.array(inputCrmAttributeFilter).max(50).optional(),
	sortBy: z
		.strictObject({
			fieldName: z.string().nullable().optional(),
			attributeId: z.int().nullable().optional(),
			direction: z.string().nullable().optional(),
		})
		.optional(),
});
const outputCrmCompanyShort = z.object({
	id: z.number().refine(Number.isInteger),
	companyName: z.string(),
	responsibleId: z.number().refine(Number.isInteger),
	address: z.string().nullable(),
	annualBusinessVolume: z.number().refine(Number.isInteger).nullable(),
	currency: z.string().nullable(),
});
const outputCrmCompanyMessenger = z.object({
	id: z.number().refine(Number.isInteger),
	typeId: outputCrmMessengerTypeProperty,
	login: z.string(),
	botId: z.string().nullable(),
});
const outputCrmCompanyPhone = z.object({
	id: z.number().refine(Number.isInteger),
	phone: z.number().refine(Number.isInteger),
	isMain: z.boolean(),
});
const outputCrmCompanyEmail = z.object({
	id: z.number().refine(Number.isInteger),
	email: z.string(),
	isMain: z.boolean(),
});
const outputCrmCompany = z.object({
	id: z.number().refine(Number.isInteger),
	companyName: z.string(),
	responsibleId: z.number().refine(Number.isInteger),
	address: z.string().nullable(),
	annualBusinessVolume: z.number().refine(Number.isInteger).nullable(),
	currency: z.string().nullable(),
	messengers: z.array(outputCrmCompanyMessenger),
	phones: z.array(outputCrmCompanyPhone),
	emails: z.array(outputCrmCompanyEmail),
	attributes: z.array(outputCrmEntityAttributeItem),
	contacts: z.array(z.number().refine(Number.isInteger)),
	attachments: z.array(outputCrmAttachment),
	createdAt: z.string(),
	updatedAt: z.string(),
});
const inputCrmCreateCompanyRequest = z.strictObject({
	companyName: z.string().min(1).max(100),
	responsibleId: z.int().min(1).nullable().optional(),
	address: z.string().max(255).nullable().optional(),
	annualBusinessVolume: z
		.int()
		.min(0)
		.max(99999999999999)
		.nullable()
		.optional(),
	currency: z.string().nullable().optional(),
});
const inputCrmUpdateCompanyRequest = z.strictObject({
	companyName: z.string().min(1).max(255),
	responsibleId: z.int().min(1),
	address: z.string().max(255).nullable().optional(),
	annualBusinessVolume: z
		.int()
		.min(0)
		.max(99999999999999)
		.nullable()
		.optional(),
	currency: z.string().nullable().optional(),
});
const outputCrmCompanyHistorySubject = z.object({
	subjectsName: z.string(),
	subjectsId: z.number().refine(Number.isInteger),
});
const outputCrmCompanyHistoryFieldChange = z.object({
	fieldName: z.enum([
		'name',
		'responsibleId',
		'address',
		'annualBusinessVolume',
		'currency',
	]),
	modifiedFrom: z.string().nullable(),
	modifiedTo: z.string().nullable(),
});
const outputCrmCompanyHistoryEvent = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger).nullable(),
	eventType: z.enum([
		'company_create',
		'company_update',
		'company_attach_contact',
		'company_detach_contact',
		'company_attach_deal',
		'company_detach_deal',
		'company_attach_task',
		'company_detach_task',
		'company_attribute_field_added',
		'company_attribute_field_updated',
		'company_attribute_field_deleted',
		'company_email_added',
		'company_email_updated',
		'company_email_deleted',
		'company_phone_added',
		'company_phone_updated',
		'company_phone_deleted',
		'company_messenger_added',
		'company_messenger_updated',
		'company_messenger_deleted',
	]),
	eventData: z.union([
		z.array(
			z.union([
				outputCrmCompanyHistorySubject,
				z.array(outputCrmCompanyHistoryFieldChange),
			]),
		),
		z.record(z.string(), z.json()),
	]),
	eventTime: z.string(),
	currentData: z.null(),
});
const outputCrmDealHistoryEvent = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger).nullable(),
	dealId: z.number().refine(Number.isInteger),
	eventType: z.string(),
	eventData: z.record(z.string(), z.json()),
	eventTime: z.string(),
	currentData: z
		.object({
			contactFirstName: z.string().optional(),
			contactLastName: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable(),
});
const outputCrmContactHistoryEvent = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger).nullable(),
	contactId: z.number().refine(Number.isInteger),
	eventType: z.string(),
	eventData: z.record(z.string(), z.json()),
	eventTime: z.string(),
	currentData: z
		.object({ dealName: z.string().nullable().optional() })
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable(),
});
const outputCrmTaskHistoryEvent = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger).nullable(),
	taskId: z.number().refine(Number.isInteger),
	eventType: z.string(),
	eventData: z.record(z.string(), z.json()),
	eventTime: z.string(),
});
const inputCrmProductKind = z.int();
const inputCrmProductSearchRequest = z.strictObject({
	limit: z.int().min(1).max(300),
	offset: z.int().min(0),
	orderBy: z.strictObject({
		fieldName: z
			.enum(['id', 'name', 'balance', 'price', 'createdAt'])
			.optional(),
		direction: z.enum(['asc', 'desc']).optional(),
	}),
	search: z.string().nullable().optional(),
	categoryId: z.int().nullable().optional(),
	categoryIds: z.array(z.int()).nullable().optional(),
	ids: z.array(z.int()).nullable().optional(),
	type: z.union([inputCrmProductKind, z.null()]).optional(),
	typeProduct: z.int().nullable().optional(),
	visible: z.int().nullable().optional(),
	dateFrom: z.string().nullable().optional(),
	dateTo: z.string().nullable().optional(),
	fromUpdatedAt: z.string().nullable().optional(),
	balance: z
		.strictObject({
			operator: inputCrmNullableNumericFilterOperator.optional(),
			expression: z.enum(['=', '>=', '<=']).optional(),
			type: z.int(),
			value: z.number().nullable().optional(),
			from: z.number().nullable().optional(),
			to: z.number().nullable().optional(),
		})
		.nullable()
		.optional(),
	purchases: z
		.strictObject({
			operator: inputCrmNullableNumericFilterOperator.optional(),
			expression: z.enum(['=', '>=', '<=']).optional(),
			value: z.number().nullable().optional(),
			from: z.number().nullable().optional(),
			to: z.number().nullable().optional(),
		})
		.nullable()
		.optional(),
	price: z
		.strictObject({
			operator: inputCrmNumericFilterOperator.optional(),
			expression: z.enum(['=', '>=', '<=']).optional(),
			currency: z.string().nullable().optional(),
			value: z.number().nullable().optional(),
			from: z.number().nullable().optional(),
			to: z.number().nullable().optional(),
		})
		.nullable()
		.optional(),
	priceFrom: z.number().min(0).nullable().optional(),
	priceTo: z.number().min(0).nullable().optional(),
	sections: z
		.array(z.strictObject({ key: z.string(), value: z.string() }))
		.nullable()
		.optional(),
	subscriptions: z
		.strictObject({
			type: z.int(),
			recurringMode: z.string().nullable().optional(),
		})
		.nullable()
		.optional(),
});
const outputCrmProductKind = z.number().refine(Number.isInteger);
const outputCrmProductListItem = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	slug: z.string().nullable().optional(),
	images: z.array(z.string()),
	vendorCode: z.string().nullable().optional(),
	type: outputCrmProductKind,
	categoryId: z.number().refine(Number.isInteger),
	visible: z.boolean(),
	balance: z
		.object({
			type: z.number().refine(Number.isInteger).nullable().optional(),
			value: z.number().nullable().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
	description: z.string().nullable().optional(),
	userId: z.number().refine(Number.isInteger),
	price: z
		.object({
			id: z.number().refine(Number.isInteger).nullable().optional(),
			currency: z.string().nullable().optional(),
			value: z.number().nullable().optional(),
			oldValue: z.number().nullable().optional(),
			discount: z
				.object({
					type: z.string().nullable().optional(),
					value: z.number().nullable().optional(),
					discountedPrice: z.number().nullable().optional(),
					startAt: z.string().nullable().optional(),
					endAt: z.string().nullable().optional(),
					isActive: z.boolean().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
	countSales: z.number().refine(Number.isInteger),
	createdAt: z.string(),
	typeProduct: z.number().refine(Number.isInteger),
});
const outputCrmProductCategoryNode = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	parent_id: z.number().refine(Number.isInteger).nullable(),
	depth: z.number().refine(Number.isInteger),
	path: z.string(),
	children: z.array(z.json()),
});
const outputCrmProductCategoryTree = z.object({
	tree: z.array(outputCrmProductCategoryNode),
	count: z.number().refine(Number.isInteger),
});
const inputCrmCreateProductCategoryRequest = z.strictObject({
	name: z.string().max(255),
	parentId: z.int().min(1).nullable().optional(),
	sections: z
		.array(
			z.strictObject({
				name: z.string().max(255).nullable().optional(),
				status: z.int().nullable().optional(),
				values: z.array(
					z.strictObject({
						key: z.string().max(255).nullable().optional(),
						value: z.string().max(2000).nullable().optional(),
					}),
				),
			}),
		)
		.nullable()
		.optional(),
});
const outputCrmCategorySection = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string().nullable(),
	categoryId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
	status: z.number().refine(Number.isInteger),
	values: z.array(
		z.object({
			id: z.number().refine(Number.isInteger),
			sectionId: z.number().refine(Number.isInteger),
			key: z.string().nullable(),
			value: z.string().nullable(),
			status: z.number().refine(Number.isInteger),
		}),
	),
});
const outputCrmProductCategory = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	name: z.string(),
	parentId: z.number().refine(Number.isInteger).nullable(),
	sections: z.array(outputCrmCategorySection),
});
const inputCrmUpdateProductCategoryRequest = z.strictObject({
	name: z.string().max(255),
	parentId: z.int().min(1).nullable().optional(),
});
const outputCrmProductPrice = z.object({
	id: z.number().refine(Number.isInteger),
	currency: z.string(),
	value: z.number(),
	oldValue: z.number().nullable(),
	isDefault: z.boolean(),
	productId: z.number().refine(Number.isInteger),
	discountType: z.string().nullable(),
	discountValue: z.number().nullable(),
	discountStartAt: z.string().nullable(),
	discountEndAt: z.string().nullable(),
	discountTimezone: z.string().nullable(),
	discountedPrice: z.number().nullable().optional(),
	isDiscountActive: z.boolean().optional(),
});
const outputCrmProductSection = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string().nullable(),
	productId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
	status: z.number().refine(Number.isInteger),
	values: z.array(
		z.object({
			id: z.number().refine(Number.isInteger),
			sectionId: z.number().refine(Number.isInteger),
			key: z.string().nullable(),
			value: z.string().nullable(),
			status: z.number().refine(Number.isInteger),
		}),
	),
});
const outputCrmProductVariantAttributeValue = z.object({
	id: z.number().refine(Number.isInteger),
	value: z.string(),
	images: z.array(z.string()).nullable(),
	order: z.number().refine(Number.isInteger),
});
const outputCrmProductVariantAttribute = z.object({
	id: z.number().refine(Number.isInteger),
	sectionValueId: z.number().refine(Number.isInteger),
	name: z.string().nullable(),
	isVisual: z.boolean(),
	order: z.number().refine(Number.isInteger),
	values: z.array(outputCrmProductVariantAttributeValue),
});
const outputCrmProductVariantPrice = z.object({
	id: z.number().refine(Number.isInteger),
	currency: z.string(),
	value: z.number(),
	oldValue: z.number().nullable(),
	isDefault: z.boolean(),
	variantId: z.number().refine(Number.isInteger),
	discountType: z.string().nullable(),
	discountValue: z.number().nullable(),
	discountStartAt: z.string().nullable(),
	discountEndAt: z.string().nullable(),
	discountTimezone: z.string().nullable(),
	discountedPrice: z.number().nullable().optional(),
	isDiscountActive: z.boolean().optional(),
});
const outputCrmProductVariant = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	vendorCode: z.string().nullable(),
	balanceValue: z.number().refine(Number.isInteger).nullable(),
	weightValue: z.string().nullable(),
	length: z.string().nullable(),
	width: z.string().nullable(),
	height: z.string().nullable(),
	visible: z.boolean(),
	prices: z.array(outputCrmProductVariantPrice),
	attributeValueIds: z.array(z.number().refine(Number.isInteger)),
});
const outputCrmProduct = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	description: z.string().nullable(),
	shortDescription: z.string().nullable(),
	images: z.array(z.string()),
	vendorCode: z.string().nullable(),
	type: outputCrmProductKind,
	categoryId: z.number().refine(Number.isInteger),
	categoryName: z.string(),
	balance: z.object({
		type: z.number().refine(Number.isInteger).nullable(),
		value: z.number().nullable(),
	}),
	availability: z.number().refine(Number.isInteger),
	visible: z.boolean(),
	userId: z.number().refine(Number.isInteger),
	authorId: z.number().refine(Number.isInteger).nullable().optional(),
	editAuthorId: z.number().refine(Number.isInteger).nullable().optional(),
	seo: z.object({
		name: z.string().nullable(),
		description: z.string().nullable(),
		keys: z.string().nullable(),
	}),
	prices: z.array(outputCrmProductPrice),
	sections: z.array(outputCrmProductSection),
	categorySections: z.array(outputCrmCategorySection),
	productType: z.number().refine(Number.isInteger),
	digitalInfo: z.object({
		productLink: z.string().nullable(),
		productLinkPreview: z.string().nullable(),
		isProductLinkExternal: z.boolean(),
		isProductLinkPreviewExternal: z.boolean(),
	}),
	dimensions: z
		.object({
			weight: z
				.object({
					value: z.string().nullable().optional(),
					unit: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			length: z.string().nullable().optional(),
			width: z.string().nullable().optional(),
			height: z.string().nullable().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable(),
	hasVariants: z.boolean().optional(),
	variantAttributes: z.array(outputCrmProductVariantAttribute).optional(),
	variants: z.array(outputCrmProductVariant).optional(),
	attributes: z.array(outputCrmBoardAttributeWithValues),
	createdAt: z.string(),
	updatedAt: z.string(),
});
const inputCrmAddProductToDealRequest = z.strictObject({
	productId: z.int(),
	dealId: z.int(),
	productPriceISO: z.string().max(3),
	productPriceValue: z.number().min(0),
	quantity: z.number().nullable().optional(),
	allow_out_of_stock: z.boolean().optional(),
	variantId: z.int().nullable().optional(),
});
const outputCrmDealProductDiscount = z
	.object({
		type: z.string().nullable().optional(),
		value: z.number().nullable().optional(),
		amount: z.number().nullable().optional(),
		startAt: z.string().nullable().optional(),
		endAt: z.string().nullable().optional(),
		discountTimezone: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputCrmDealProductExtra = z.object({
	quantity: z.number().nullable(),
	amount: z.string().nullable(),
	currency: z.string().nullable(),
	totalAmount: z.number().nullable(),
	discount: outputCrmDealProductDiscount,
	hasDiscount: z.boolean(),
	outOfStock: z.boolean(),
});
const outputCrmDealProductItem = z.object({
	headId: z.number().refine(Number.isInteger),
	id: z.number().refine(Number.isInteger),
	name: z.string().nullable(),
	variantId: z.number().refine(Number.isInteger).nullable().optional(),
	variantName: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	shortDescription: z.string().nullable().optional(),
	images: z.array(z.string()),
	vendorCode: z.string().nullable().optional(),
	categoryId: z.number().refine(Number.isInteger).nullable().optional(),
	productType: z.number().refine(Number.isInteger).nullable(),
	balance: z
		.object({
			type: z.number().refine(Number.isInteger).nullable().optional(),
			value: z.number().nullable().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.optional(),
	extra: outputCrmDealProductExtra,
});
const outputCrmDealProducts = z.object({
	totalAmount: z.number(),
	totalDiscountAmount: z.number(),
	currency: z.string().nullable(),
	items: z.array(outputCrmDealProductItem),
});
const inputCrmUpdateDealProductRequest = z.strictObject({
	quantity: z.number().min(1).nullable().optional(),
	amount: z.number().min(0).nullable().optional(),
	taxName: z.string().max(255).nullable().optional(),
	taxValue: z.int().min(0).max(100).nullable().optional(),
	isTaxAddedToAmount: z.boolean().nullable().optional(),
	discountType: z.string().nullable().optional(),
	discountValue: z.number().min(0.01).nullable().optional(),
	discountStartAt: z.string().nullable().optional(),
	discountEndAt: z.string().nullable().optional(),
});
const outputCrmContactDealProducts = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	totalAmount: z.number(),
	totalDiscountAmount: z.number().nullable(),
	currency: z.string().nullable(),
	items: z.array(
		z.object({
			id: z.number().refine(Number.isInteger),
			name: z.string().nullable(),
			variantId: z.number().refine(Number.isInteger).nullable().optional(),
			variantName: z.string().nullable().optional(),
			description: z.string().nullable().optional(),
			shortDescription: z.string().nullable().optional(),
			images: z.array(z.string()),
			vendorCode: z.string().nullable().optional(),
			productType: z.number().refine(Number.isInteger).nullable().optional(),
			extra: outputCrmDealProductExtra,
		}),
	),
});
const inputCrmProductDimensionsInput = z
	.strictObject({
		weight: z
			.strictObject({
				value: z.number().min(0.01).max(99999999.99).nullable().optional(),
				unit: z.string().nullable().optional(),
			})
			.nullable()
			.optional(),
		length: z.number().min(0.01).max(99999999.99).nullable().optional(),
		width: z.number().min(0.01).max(99999999.99).nullable().optional(),
		height: z.number().min(0.01).max(99999999.99).nullable().optional(),
	})
	.nullable();
const inputCrmProductVariantAttributeValueInput = z.strictObject({
	id: z.int().nullable().optional(),
	value: z.string().max(80),
	images: z.array(z.string().max(2048)).max(10).nullable().optional(),
});
const inputCrmProductVariantAttributeInput = z.strictObject({
	id: z.int().nullable().optional(),
	sectionValueId: z.int().nullable().optional(),
	sectionValueKey: z.string().max(255).nullable().optional(),
	isVisual: z.boolean().optional(),
	values: z.array(inputCrmProductVariantAttributeValueInput).min(1).max(100),
});
const inputCrmProductVariantPriceInput = z.strictObject({
	currency: z.string(),
	value: z.number(),
	oldValue: z.number().nullable().optional(),
	isDefault: z.boolean().optional(),
	discountType: z.string().nullable().optional(),
	discountValue: z.number().nullable().optional(),
	discountStartAt: z.string().nullable().optional(),
	discountEndAt: z.string().nullable().optional(),
	discountTimezone: z.string().nullable().optional(),
});
const inputCrmProductVariantInput = z.strictObject({
	id: z.int().nullable().optional(),
	values: z.array(z.string().max(255)).min(1),
	prices: z.array(inputCrmProductVariantPriceInput).min(1).max(10),
	vendorCode: z.string().max(255).nullable().optional(),
	images: z.array(z.string().max(2048)).max(10).nullable().optional(),
	balanceValue: z.int().min(0).nullable().optional(),
	weightValue: z.number().min(0.01).max(99999999.99).nullable().optional(),
	length: z.number().min(0.01).max(99999999.99).nullable().optional(),
	width: z.number().min(0.01).max(99999999.99).nullable().optional(),
	height: z.number().min(0.01).max(99999999.99).nullable().optional(),
	visible: z.boolean().optional(),
});
const inputCrmUpdateProductRequest = z.strictObject({
	name: z.string().max(255).nullable().optional(),
	slug: z.string().max(255).nullable().optional(),
	categoryId: z.int().nullable().optional(),
	availability: z.int().nullable().optional(),
	visible: z.int().nullable().optional(),
	description: z.string().max(10000).nullable().optional(),
	shortDescription: z.string().max(10000).nullable().optional(),
	images: z.array(z.string()).nullable().optional(),
	vendorCode: z.string().max(255).nullable().optional(),
	balance: z
		.strictObject({
			type: z.int().nullable().optional(),
			value: z.number().nullable().optional(),
		})
		.nullable()
		.optional(),
	seo: z
		.strictObject({
			name: z.string().max(255).nullable().optional(),
			description: z.string().max(255).nullable().optional(),
			keys: z.string().max(255).nullable().optional(),
		})
		.nullable()
		.optional(),
	digitalInfo: z
		.strictObject({
			productLink: z.string().max(255).nullable().optional(),
			productLinkPreview: z.string().max(255).nullable().optional(),
			isProductLinkExternal: z.boolean().nullable().optional(),
			isProductLinkPreviewExternal: z.boolean().nullable().optional(),
		})
		.nullable()
		.optional(),
	taxes: z
		.array(
			z.strictObject({
				id: z.int(),
				isAddedToAmount: z.boolean(),
				isDelete: z.boolean().nullable().optional(),
			}),
		)
		.nullable()
		.optional(),
	dimensions: inputCrmProductDimensionsInput.optional(),
	digitalType: z.int().nullable().optional(),
	digitalOptions: z
		.strictObject({ courseId: z.int(), courseTariffId: z.int() })
		.nullable()
		.optional(),
	hasVariants: z.boolean().nullable().optional(),
	variantAttributes: z
		.array(inputCrmProductVariantAttributeInput)
		.max(3)
		.optional(),
	variants: z.array(inputCrmProductVariantInput).min(1).max(100).optional(),
});
const inputCrmUpdateProductPriceInput = z.strictObject({
	id: z.int(),
	currency: z.string(),
	value: z.number().min(0).max(999999999.99),
	oldValue: z.number().min(0).max(999999999.99).nullable().optional(),
	isDefault: z.boolean(),
	discountType: z.string().nullable().optional(),
	discountValue: z.number().min(1).nullable().optional(),
	discountStartAt: z.string().nullable().optional(),
	discountEndAt: z.string().nullable().optional(),
});
const inputCrmProductSectionInput = z.strictObject({
	name: z.string().max(255).nullable().optional(),
	order: z.int().nullable().optional(),
	status: z.int().nullable().optional(),
	values: z.array(
		z.strictObject({
			key: z.string().max(255).nullable().optional(),
			value: z.string().max(4000).nullable().optional(),
			status: z.int().nullable().optional(),
		}),
	),
});
const inputCrmUpdateProductSectionInput = z.strictObject({
	id: z.int(),
	name: z.string().max(255).nullable().optional(),
	order: z.int().nullable().optional(),
	status: z.int().nullable().optional(),
	values: z.array(
		z.strictObject({
			id: z.int().nullable().optional(),
			key: z.string().max(255).nullable().optional(),
			value: z.string().max(4000).nullable().optional(),
			status: z.int().nullable().optional(),
		}),
	),
});
const outputCrmManagerSettingSections = z.object({
	mainSettings: z.literal(1),
	contactImport: z.literal(2),
	contactExport: z.literal(3),
	contactDuplicates: z.literal(4),
	dealExport: z.literal(5),
	dealDuplicates: z.literal(6),
	taskExport: z.literal(7),
	paymentExport: z.literal(8),
	productExport: z.literal(9),
	contactSettings: z.literal(12),
	boardSettings: z.literal(13),
	companySettings: z.literal(14),
	pipelineSettings: z.literal(15),
	productSettings: z.literal(16),
	subscriptionExport: z.literal(17),
});
const outputCrmManagerSectionId = z.number().refine(Number.isInteger);
const outputCrmManagerSetting = z.object({
	id: z.number().refine(Number.isInteger),
	responsibleIds: z.array(z.number().refine(Number.isInteger)),
	sectionId: outputCrmManagerSectionId,
	userId: z.number().refine(Number.isInteger),
});
const inputCrmManagerSectionId = z.int();
const outputCrmCustomTabEntityType = z.number().refine(Number.isInteger);
const outputCrmCustomTab = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	userId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger).nullable(),
	isVisible: z.boolean(),
	isDefault: z.boolean(),
	isProtected: z.boolean(),
	type: z.number().refine(Number.isInteger),
	entityType: outputCrmCustomTabEntityType,
	entityId: z.number().refine(Number.isInteger).nullable(),
	options: z.record(z.string(), z.json()).nullable(),
	attributes: z.array(
		z.object({
			attributeId: z.number().refine(Number.isInteger),
			attributeType: outputCrmCustomTabEntityType,
		}),
	),
	responsibleIds: z.array(z.number().refine(Number.isInteger)),
});
const outputCrmCustomTabsByEntity = z.object({
	contact: z.array(outputCrmCustomTab),
	pipeline: z.array(outputCrmCustomTab),
	board: z.array(outputCrmCustomTab),
	company: z.array(outputCrmCustomTab),
});
const inputCrmCustomTabEntityType = z.int();
const outputCrmCustomTabShort = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	name: z.string(),
	order: z.number().refine(Number.isInteger).nullable(),
	isVisible: z.boolean(),
	isDefault: z.boolean(),
	type: z.number().refine(Number.isInteger),
	entityType: outputCrmCustomTabEntityType,
	entityId: z.number().refine(Number.isInteger).nullable(),
	options: z.record(z.string(), z.json()).nullable().optional(),
	responsibleIds: z
		.array(z.number().refine(Number.isInteger))
		.nullable()
		.optional(),
});
const inputCrmCustomTabRelationRequest = z.strictObject({
	entityType: inputCrmCustomTabEntityType,
	entityId: z.int().nullable().optional(),
	entityIds: z.array(z.int()),
});
const inputCrmProductPriceInput = z.strictObject({
	currency: z.string(),
	value: z.number().min(0).max(999999999.99),
	oldValue: z.number().min(0).max(999999999.99).nullable().optional(),
	isDefault: z.boolean(),
	discountType: z.string().nullable().optional(),
	discountValue: z.number().min(1).nullable().optional(),
	discountStartAt: z.string().nullable().optional(),
	discountEndAt: z.string().nullable().optional(),
});
const inputCrmCreateProductRequest = z.strictObject({
	name: z.string().max(255),
	type: inputCrmProductKind,
	productType: z.int().nullable().optional(),
	categoryId: z.int(),
	availability: z.int(),
	visible: z.int(),
	prices: z.array(inputCrmProductPriceInput).optional(),
	recurringMode: z.string().nullable().optional(),
	sections: z
		.array(
			z.strictObject({
				name: z.string().max(255).nullable().optional(),
				values: z.array(
					z.strictObject({
						key: z.string().max(255).nullable().optional(),
						value: z.string().max(2000).nullable().optional(),
					}),
				),
			}),
		)
		.nullable()
		.optional(),
	description: z.string().max(10000).nullable().optional(),
	shortDescription: z.string().max(10000).nullable().optional(),
	images: z.array(z.string()).nullable().optional(),
	vendorCode: z.string().max(255).nullable().optional(),
	balance: z
		.strictObject({
			type: z.int().nullable().optional(),
			value: z.number().nullable().optional(),
		})
		.nullable()
		.optional(),
	seo: z
		.strictObject({
			name: z.string().max(255).nullable().optional(),
			description: z.string().max(255).nullable().optional(),
			keys: z.string().max(255).nullable().optional(),
		})
		.nullable()
		.optional(),
	digitalInfo: z
		.strictObject({
			productLink: z.string().max(255).nullable().optional(),
			productLinkPreview: z.string().max(255).nullable().optional(),
			isProductLinkExternal: z.boolean().nullable().optional(),
			isProductLinkPreviewExternal: z.boolean().nullable().optional(),
		})
		.nullable()
		.optional(),
	taxes: z
		.array(z.strictObject({ id: z.int(), isAddedToAmount: z.boolean() }))
		.nullable()
		.optional(),
	dimensions: inputCrmProductDimensionsInput.optional(),
	digitalType: z.int().nullable().optional(),
	digitalOptions: z
		.strictObject({ courseId: z.int(), courseTariffId: z.int() })
		.nullable()
		.optional(),
	hasVariants: z.boolean().nullable().optional(),
	variantAttributes: z
		.array(inputCrmProductVariantAttributeInput)
		.max(3)
		.optional(),
	variants: z.array(inputCrmProductVariantInput).min(1).max(100).optional(),
});
const inputCrmCreateManualPaymentRequest = z.strictObject({
	contactId: z.int(),
	dealId: z.int().optional(),
	description: z.string().max(255),
	price: z.number().min(0.1).max(99999999999999),
	currency: z.string(),
});
const outputCrmUserPaymentMethod = z.object({
	paymentId: z.number().refine(Number.isInteger),
	paymentType: z.union([outputCrmPaymentMethodName, z.null()]),
	paymentMethodType: z.number().refine(Number.isInteger).nullable(),
	currency: z.string(),
	name: z.string(),
	merchantId: z.string().nullable(),
	status: z.string(),
});
const inputCrmPaymentMethodName = z.enum([
	'YooMoney',
	'PayPal',
	'Fondy',
	'YooKassa',
	'ROBOKASSA',
	'Stripe',
	'MERCADOPAGO',
	'LiqPay',
	'Wayforpay',
	'Flutterwave',
	'Monobank',
	'Cryptomus',
	'Whitepay',
	'TELEGRAM',
	'Klarna',
	'StripeConnect',
	'RozetkaPay',
	'Novapay',
	'ManualPayment',
]);
const inputCrmGeneratePaymentLinkRequest = z.strictObject({
	paymentCategory: z.int(),
	paymentType: inputCrmPaymentMethodName,
	paymentId: z.string(),
	paymentName: z.string().max(50).nullable().optional(),
	contactId: z.int(),
	dealId: z.int().nullable().optional(),
	pipelineId: z.int(),
	stepId: z.int(),
	price: z.number().min(0.1).max(99999999999999),
	currency: z.string(),
	description: z.string().max(255),
	untilDate: z.string(),
	email: z.email().nullable().optional(),
	courseId: z.int().nullable().optional(),
	courseTariffId: z.int().nullable().optional(),
	productId: z.int().nullable().optional(),
	withDelivery: z.boolean().nullable().optional(),
	rro: z.string().max(256).nullable().optional(),
});
const outputCrmPaymentLink = z.object({ link: z.string() });
const inputCrmCreateDealExpenseRequest = z.strictObject({
	deal_id: z.int(),
	dealExpenseTypeId: z.int().nullable().optional(),
	name: z.string().max(255),
	amount: z.number().min(0).max(999999999.99),
});
const outputCrmDealExpense = z.object({
	id: z.number().refine(Number.isInteger),
	deal_id: z.number().refine(Number.isInteger),
	dealExpenseTypeId: z.number().refine(Number.isInteger).nullable(),
	name: z.string(),
	amount: z.number(),
	currency: z.string(),
});
const inputCrmUpdateDealExpenseRequest = z.strictObject({
	dealExpenseTypeId: z.int().nullable().optional(),
	name: z.string().max(255).optional(),
	amount: z.number().min(0).max(999999999.99).optional(),
});
const outputEduCourseStructureLesson = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	userId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	sectionId: z.number().refine(Number.isInteger),
	startDate: z.string().nullable(),
	timezone: z.string().nullable(),
	intervalDate: z.number().refine(Number.isInteger).nullable(),
	createdAt: z.string().nullable(),
	status: z.enum(['closed', 'opened', 'planned', 'hidden']),
	countStudentsCompletedLesson: z.number().refine(Number.isInteger),
	haveHomeworks: z.boolean(),
	preview: z.string().nullable(),
	isStopLesson: z.boolean(),
	minCompletionTime: z.number().refine(Number.isInteger).nullable(),
	isFavorite: z.boolean(),
	availableOnTariffs: z.array(z.json()),
});
const outputEduCourseStructureSection = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	userId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	description: z.string().nullable(),
	duration: z.number().refine(Number.isInteger),
	status: z.enum(['closed', 'opened', 'planned', 'hidden']),
	startDate: z.string().nullable(),
	timezone: z.string().nullable(),
	preview: z.string().nullable(),
	createdAt: z.string().nullable(),
	availableOnTariffs: z.array(z.json()).nullable(),
	lessons: z.array(outputEduCourseStructureLesson),
});
const outputEduCourse = z.object({
	id: z.number().refine(Number.isInteger),
	schoolId: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	status: z.enum(['inProgress', 'inactive', 'planned']),
	domainId: z.number().refine(Number.isInteger).nullable(),
	landingId: z.number().refine(Number.isInteger).nullable(),
	pageId: z.number().refine(Number.isInteger).nullable(),
	name: z.string(),
	slug: z.string().nullable(),
	landingImage: z.string().nullable(),
	coverImage: z.string().nullable(),
	startDate: z.string().nullable(),
	endDate: z.string().nullable(),
	timezone: z.string().nullable(),
	passingScore: z.number().refine(Number.isInteger).nullable(),
	isLinear: z.boolean(),
	completionCriterion: z.enum([
		'none',
		'lessonsCompleted',
		'testPassed',
		'lessonsCompletedTestPassed',
		'withoutEnding',
	]),
	createdAt: z.string().nullable(),
	wasStarted: z.boolean(),
	needRegeneration: z.boolean(),
	redirectUrl: z.string().nullable(),
	failedRedirectUrl: z.string().nullable(),
	studentCount: z.number().refine(Number.isInteger).nullable(),
	isCourseHasCertifiedStudents: z.boolean(),
	categoriesIds: z.array(z.number().refine(Number.isInteger)),
	isCertificate: z.boolean(),
	hasPaidTariffs: z.boolean(),
	groupId: z.number().refine(Number.isInteger).nullable(),
	sectionsWithLessons: z.array(outputEduCourseStructureSection).optional(),
	userTariffStatus: z.string().nullable().optional(),
	promoCodeExists: z.boolean().optional(),
});
const outputEduCourseList = z.object({ data: z.array(outputEduCourse) });
const inputEduCreateCourseRequest = z.strictObject({
	name: z.string().min(3).max(255),
	schoolId: z.int(),
});
const outputEduCourseSettings = z.object({
	id: z.number().refine(Number.isInteger).nullable(),
	courseId: z.number().refine(Number.isInteger).nullable(),
	theme: z.string(),
	language: z.string().nullable(),
	showFeedbacksInCourse: z.enum([
		'none',
		'showAll',
		'showNotLessThanThree',
		'showNotLessThanFour',
		'showNotLessThanFive',
	]),
	showFeedbacksOnLanding: z.enum([
		'none',
		'showAll',
		'showNotLessThanThree',
		'showNotLessThanFour',
		'showNotLessThanFive',
	]),
	recommendedCourses: z.array(z.number().refine(Number.isInteger)).nullable(),
	isRecommend: z.boolean(),
	recommendInAllCoursePage: z.boolean(),
	isLms: z.boolean(),
	hideOrder: z.boolean(),
	pathToCertificateDirectory: z.string().nullable(),
	collectFeedbacks: z.boolean(),
	unfolded: z.boolean(),
});
const outputEduCourseDetails = z.object({
	id: z.number().refine(Number.isInteger),
	schoolId: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	status: z.enum(['inProgress', 'inactive', 'planned']),
	domainId: z.number().refine(Number.isInteger).nullable(),
	landingId: z.number().refine(Number.isInteger).nullable(),
	pageId: z.number().refine(Number.isInteger).nullable(),
	name: z.string(),
	slug: z.string().nullable(),
	landingImage: z.string().nullable(),
	coverImage: z.string().nullable(),
	startDate: z.string().nullable(),
	endDate: z.string().nullable(),
	timezone: z.string().nullable(),
	passingScore: z.number().refine(Number.isInteger).nullable(),
	isLinear: z.boolean(),
	completionCriterion: z.enum([
		'none',
		'lessonsCompleted',
		'testPassed',
		'lessonsCompletedTestPassed',
		'withoutEnding',
	]),
	createdAt: z.string().nullable(),
	wasStarted: z.boolean(),
	needRegeneration: z.boolean(),
	redirectUrl: z.string().nullable(),
	failedRedirectUrl: z.string().nullable(),
	studentCount: z.number().refine(Number.isInteger).nullable(),
	isCourseHasCertifiedStudents: z.boolean(),
	categoriesIds: z.array(z.number().refine(Number.isInteger)),
	isCertificate: z.boolean(),
	hasPaidTariffs: z.boolean(),
	groupId: z.number().refine(Number.isInteger).nullable(),
	sectionsWithLessons: z.array(outputEduCourseStructureSection).optional(),
	userTariffStatus: z.string().nullable().optional(),
	promoCodeExists: z.boolean().optional(),
	courseSettings: z.union([outputEduCourseSettings, z.array(z.json())]),
});
const outputEduCourseAccessRestriction = z
	.object({
		restrictedDays: z.number().refine(Number.isInteger).optional(),
		restrictedToDate: z.string().optional(),
		timezone: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputEduCourseTariffProduct = z.object({
	id: z.number().refine(Number.isInteger),
	course_tariff_id: z.number().refine(Number.isInteger),
	product_id: z.number().refine(Number.isInteger),
	created_at: z.string().nullable(),
	updated_at: z.string().nullable(),
});
const outputEduPaymentMethod = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	courseTariffId: z.number().refine(Number.isInteger),
	name: z.string(),
	price: z.number(),
	currency: z.string(),
	paymentId: z.string(),
	paymentType: z.enum([
		'YooMoney',
		'PayPal',
		'Fondy',
		'YooKassa',
		'ROBOKASSA',
		'Stripe',
		'MERCADOPAGO',
		'LiqPay',
		'Wayforpay',
		'Flutterwave',
		'Monobank',
		'Cryptomus',
		'Whitepay',
		'TELEGRAM',
		'Klarna',
		'StripeConnect',
		'RozetkaPay',
		'Novapay',
	]),
	rro: z.string().nullable(),
	paymentDescription: z.string().nullable(),
	products: z.array(outputEduCourseTariffProduct),
	recurringMode: z.string().nullable(),
});
const outputEduDealCreation = z.object({
	pipelineId: z.number().refine(Number.isInteger),
	stepId: z.number().refine(Number.isInteger),
	dealName: z.string(),
	createDealOnPayment: z.boolean(),
});
const outputEduStudentBaseStateSetting = z.object({
	id: z.number().refine(Number.isInteger),
	courseTariffId: z.number().refine(Number.isInteger),
	groupId: z.number().refine(Number.isInteger).nullable(),
	responsibleId: z.number().refine(Number.isInteger).nullable(),
	tagIds: z.array(z.number().refine(Number.isInteger)).nullable(),
	dealCreation: z.union([outputEduDealCreation, z.null()]),
});
const outputEduContentAccess = z.object({
	courseTariffId: z.number().refine(Number.isInteger),
	contentType: z.enum(['section', 'lesson', 'test', 'certificate', 'form']),
	entityId: z.number().refine(Number.isInteger),
});
const outputEduFunctionalityAccess = z.object({
	courseTariffId: z.number().refine(Number.isInteger),
	type: z.enum(['chat', 'audioMessage', 'stateVideo', 'homeworkDiscussion']),
});
const outputEduCourseTariffSetting = z.object({
	courseTariffId: z.number().refine(Number.isInteger),
	startDate: z.string().nullable(),
	endDate: z.string().nullable(),
	timezone: z.string().nullable(),
	contentShow: z.boolean(),
	quota: z.number().refine(Number.isInteger).nullable(),
});
const outputEduCostCalculationPolicy = z.object({
	type: z.number().refine(Number.isInteger),
	courseTariffFrom: z.number().refine(Number.isInteger),
	courseTariffTo: z.number().refine(Number.isInteger),
	status: z.number().refine(Number.isInteger),
	state: z.number().nullable(),
});
const outputEduTariffRenewal = z.object({
	id: z.number().refine(Number.isInteger),
	courseTariffId: z.number().refine(Number.isInteger),
	name: z.string(),
	status: z.enum(['active', 'inactive']),
	days: z.number().refine(Number.isInteger),
	amount: z.number().nullable(),
	succeedRedirectUrl: z.string().nullable(),
	failedRedirectUrl: z.string().nullable(),
	dealCreation: z.union([outputEduDealCreation, z.null()]),
});
const outputEduCourseTariffAdvertisingText = z.object({
	courseTariffId: z.number().refine(Number.isInteger),
	text: z.string(),
});
const outputEduCourseTariff = z.object({
	id: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	name: z.string(),
	isMain: z.boolean(),
	isPaid: z.boolean(),
	succeedRedirectUrl: z.string().nullable(),
	failedRedirectUrl: z.string().nullable(),
	status: z.enum(['active', 'inactive']),
	order: z.number().refine(Number.isInteger).nullable(),
	countOfStudents: z.number().refine(Number.isInteger).nullable(),
	accessRestrictionSettingsVO: z.union([
		outputEduCourseAccessRestriction,
		z.array(z.json()),
		z.null(),
	]),
	paymentMethodsCollection: z.array(outputEduPaymentMethod),
	studentBaseStateSettingDTO: z.union([
		outputEduStudentBaseStateSetting,
		z.null(),
	]),
	contentAccesses: z.array(outputEduContentAccess),
	functionalityAccesses: z.array(outputEduFunctionalityAccess),
	courseTariffSettingDTO: z.union([outputEduCourseTariffSetting, z.null()]),
	wasStarted: z.boolean(),
	costCalculationPolicies: z.array(outputEduCostCalculationPolicy),
	tariffRenewals: z.array(outputEduTariffRenewal),
	products: z
		.array(
			z.object({
				id: z.number().refine(Number.isInteger),
				courseTariffId: z.number().refine(Number.isInteger),
				productId: z.number().refine(Number.isInteger),
			}),
		)
		.nullable()
		.optional(),
	advertisingText: z.union([outputEduCourseTariffAdvertisingText, z.null()]),
	pricingType: z.number().refine(Number.isInteger).nullable(),
});
const inputEduUpdateCourseRequest = z.strictObject({
	name: z.string().min(3).max(255),
	status: z.enum(['inProgress', 'inactive', 'planned']),
	startDate: z.string().nullable().optional(),
	endDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	isLinear: z.boolean().nullable().optional(),
	completionCriterion: z.string().nullable().optional(),
	passingScore: z.int().nullable().optional(),
	coverImage: z.string().nullable().optional(),
	redirectUrl: z.url().nullable().optional(),
	failedRedirectUrl: z.url().nullable().optional(),
	categoriesIds: z.array(z.int()).optional(),
	groupId: z.int().nullable().optional(),
});
const inputEduDuplicateCourseRequest = z.strictObject({
	name: z.string().min(3).max(255),
	copyPage: z.boolean(),
	slug: z.string().max(64).nullable().optional(),
});
const inputEduBatchCopySection = z.strictObject({
	id: z.int(),
	lessonsIds: z.array(z.int()).nullable().optional(),
	testsIds: z.array(z.int()).nullable().optional(),
	certificateSectionsIds: z.array(z.int()).nullable().optional(),
	formsIds: z.array(z.int()).nullable().optional(),
});
const inputEduBatchCopyCourseContentRequest = z.strictObject({
	newCourseId: z.int(),
	newSectionId: z.int().nullable().optional(),
	sections: z.array(inputEduBatchCopySection).nullable().optional(),
	lessonsIds: z.array(z.int()).nullable().optional(),
	testsIds: z.array(z.int()).nullable().optional(),
	certificateSectionsIds: z.array(z.int()).nullable().optional(),
	formsIds: z.array(z.int()).nullable().optional(),
});
const inputEduBatchUpdateCourseContentAccessRequest = z.strictObject({
	sections: z
		.strictObject({
			ids: z.array(z.int()).optional(),
			status: z.enum(['closed', 'opened', 'planned', 'hidden']).optional(),
		})
		.nullable()
		.optional(),
	lessons: z
		.strictObject({
			ids: z.array(z.int()).optional(),
			status: z
				.enum(['closed', 'opened', 'deleted', 'planned', 'hidden'])
				.optional(),
		})
		.nullable()
		.optional(),
	tests: z
		.strictObject({
			ids: z.array(z.int()).optional(),
			status: z
				.enum(['blocked', 'active', 'inactive', 'planned', 'hidden'])
				.optional(),
		})
		.nullable()
		.optional(),
	certificateSections: z
		.strictObject({
			ids: z.array(z.int()).optional(),
			status: z.enum(['inactive', 'active', 'planned', 'hidden']).optional(),
		})
		.nullable()
		.optional(),
	forms: z
		.strictObject({
			ids: z.array(z.int()).optional(),
			status: z.enum(['inactive', 'active', 'planned', 'hidden']).optional(),
		})
		.nullable()
		.optional(),
	startDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
});
const inputEduBatchDeleteCourseContentRequest = z.strictObject({
	sectionsIds: z.array(z.int()).nullable().optional(),
	lessonsIds: z.array(z.int()).nullable().optional(),
	testsIds: z.array(z.int()).nullable().optional(),
	certificateSectionIds: z.array(z.int()).nullable().optional(),
	formsIds: z.array(z.int()).nullable().optional(),
});
const inputEduCourseTariffRequest = z.strictObject({
	name: z.string().min(3).max(100),
	isMain: z.boolean(),
	pricingType: z.int(),
	status: z.enum(['active', 'inactive']),
	succeedRedirectUrl: z.url().nullable().optional(),
	failedRedirectUrl: z.url().nullable().optional(),
});
const outputEduShortCourseTariff = z.object({
	id: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	status: z.enum(['active', 'inactive']),
	name: z.string(),
	isPaid: z.boolean(),
	isMain: z.boolean(),
	pricingType: z.number().refine(Number.isInteger).nullable(),
	wasStarted: z.boolean(),
	succeedRedirectUrl: z.string().nullable(),
	failedRedirectUrl: z.string().nullable(),
	order: z.number().refine(Number.isInteger).nullable(),
});
const inputEduReorderCourseTariffsRequest = z.strictObject({
	tariffs: z.array(z.int()),
});
const outputEduTariffAccessRestriction = z.object({
	restrictedDays: z.number().refine(Number.isInteger).nullable(),
	restrictedToDate: z.string().nullable(),
	timezone: z.string().nullable(),
});
const outputEduPaymentMethodProduct = z.object({
	id: z.number().refine(Number.isInteger),
	courseTariffId: z.number().refine(Number.isInteger),
	productId: z.number().refine(Number.isInteger),
});
const outputEduTariffPaymentMethod = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	price: z.number(),
	currency: z.string(),
	paymentId: z.string(),
	paymentType: z.string(),
	recurringMode: z.string().nullable(),
	rro: z.string().nullable(),
	paymentDescription: z.string().nullable(),
	products: z.array(outputEduPaymentMethodProduct),
});
const outputEduTariffStudentBaseStateSetting = z.object({
	group: z.number().refine(Number.isInteger).nullable(),
	responsible: z.number().refine(Number.isInteger).nullable(),
	tags: z.array(z.number().refine(Number.isInteger)).nullable(),
	dealCreation: z.union([outputEduDealCreation, z.null()]),
});
const outputEduTariffContentAccess = z.object({
	contentType: z.enum(['section', 'lesson', 'test', 'certificate', 'form']),
	entityId: z.number().refine(Number.isInteger),
});
const outputEduTariffFunctionality = z.object({
	type: z.enum(['chat', 'audioMessage', 'stateVideo', 'homeworkDiscussion']),
});
const outputEduTariffSettings = z.object({
	startDate: z.string().nullable(),
	endDate: z.string().nullable(),
	timezone: z.string().nullable(),
	contentShow: z.boolean(),
	quota: z.number().refine(Number.isInteger).nullable(),
});
const outputEduTariffCostCalculationPolicy = z.object({
	type: z.number().refine(Number.isInteger),
	courseTariff: z.number().refine(Number.isInteger),
	status: z.number().refine(Number.isInteger),
	state: z.number().nullable(),
});
const outputEduTariffRenewalItem = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	status: z.enum(['active', 'inactive']),
	days: z.number().refine(Number.isInteger),
	amount: z.number().nullable(),
	succeedRedirectUrl: z.string().nullable(),
	failedRedirectUrl: z.string().nullable(),
	dealCreation: z.union([outputEduDealCreation, z.null()]),
});
const outputEduTariffAdvertisingText = z.object({ text: z.string() });
const outputEduCourseTariffDetails = z.object({
	id: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	status: z.enum(['active', 'inactive']),
	name: z.string(),
	isMain: z.boolean(),
	isPaid: z.boolean(),
	pricingType: z.number().refine(Number.isInteger).nullable(),
	wasStarted: z.boolean(),
	order: z.number().refine(Number.isInteger).nullable(),
	succeedRedirectUrl: z.string().nullable(),
	failedRedirectUrl: z.string().nullable(),
	countOfStudents: z.number().refine(Number.isInteger).nullable(),
	courseAccessRestrictionSettings: z.union([
		outputEduTariffAccessRestriction,
		z.null(),
	]),
	paymentMethods: z.array(outputEduTariffPaymentMethod).nullable(),
	studentBaseStateSetting: z.union([
		outputEduTariffStudentBaseStateSetting,
		z.null(),
	]),
	contentAccesses: z.array(outputEduTariffContentAccess),
	functionalityAccesses: z.array(outputEduTariffFunctionality).nullable(),
	courseTariffSetting: z.union([outputEduTariffSettings, z.null()]),
	costCalculationPolicies: z
		.array(outputEduTariffCostCalculationPolicy)
		.nullable(),
	tariffRenewals: z.array(outputEduTariffRenewalItem).nullable(),
	advertisingText: z.union([outputEduTariffAdvertisingText, z.null()]),
});
const outputEduCourseTariffDetailsList = z.object({
	data: z.array(outputEduCourseTariffDetails),
});
const inputEduUpdateTariffFunctionalityAccessRequest = z.strictObject({
	data: z
		.array(
			z.strictObject({
				type: z.enum([
					'chat',
					'audioMessage',
					'stateVideo',
					'homeworkDiscussion',
				]),
			}),
		)
		.nullable()
		.optional(),
});
const inputEduTariffContentAccess = z.strictObject({
	contentType: z.enum(['section', 'lesson', 'test', 'certificate', 'form']),
	entityId: z.int(),
});
const inputEduUpdateTariffContentAccessRequest = z.strictObject({
	data: z.array(inputEduTariffContentAccess).max(500),
});
const inputEduUpdateTariffsEntityAccessRequest = z.strictObject({
	data: z
		.array(
			z.strictObject({
				tariffId: z.int(),
				entities: z
					.array(
						z.strictObject({
							entityId: z.int(),
							entityType: z.enum([
								'section',
								'lesson',
								'test',
								'certificate',
								'form',
							]),
						}),
					)
					.max(500),
			}),
		)
		.max(500),
});
const inputEduDeleteCourseTariffRequest = z.strictObject({
	courseTariffIdTo: z.int().nullable().optional(),
	markPaid: z.boolean().nullable().optional(),
	applyCourseTariffSettings: z.boolean().nullable().optional(),
});
const inputEduUpdateCourseTariffSettingsRequest = z.strictObject({
	startDate: z.string().nullable().optional(),
	endDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	contentShow: z.boolean(),
	quota: z.int().min(0).nullable().optional(),
});
const inputEduDealCreation = z.strictObject({
	pipelineId: z.int(),
	stepId: z.int(),
	dealName: z.string(),
	createDealOnPayment: z.boolean(),
});
const inputEduTariffRenewalRequest = z.strictObject({
	name: z.string().min(1).max(255),
	status: z.enum(['active', 'inactive']),
	days: z.int().min(1),
	amount: z.number().min(0.1).max(9999999).nullable().optional(),
	succeedRedirectUrl: z.url().nullable().optional(),
	failedRedirectUrl: z.url().nullable().optional(),
	dealCreation: z.union([inputEduDealCreation, z.null()]).optional(),
});
const inputEduUpdateTariffAccessRestrictionRequest = z.strictObject({
	restrictedDays: z.int().min(1).max(999).nullable().optional(),
	restrictedToDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
});
const inputEduUpsertTariffAdvertisingTextRequest = z.strictObject({
	text: z.string().max(10000),
});
const inputEduCreatePaymentMethodRequest = z.strictObject({
	paymentId: z.string(),
	price: z.number().min(0.1).max(9999999),
	recurringMode: z
		.enum(['daily', 'weekly', 'monthly', 'quarterly', 'halfyearly', 'yearly'])
		.optional(),
	rro: z.string().nullable().optional(),
	paymentDescription: z.string().nullable().optional(),
	productCategoryId: z.int().nullable().optional(),
});
const inputEduUpdatePaymentMethodRequest = z.strictObject({
	paymentId: z.string(),
	price: z.number().min(0.1).max(9999999).nullable().optional(),
	rro: z.string().nullable().optional(),
	paymentDescription: z.string().nullable().optional(),
});
const outputEduSection = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	userId: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
	description: z.string().nullable(),
	duration: z.number().refine(Number.isInteger),
	status: z.enum(['closed', 'opened', 'deleted', 'planned', 'hidden']),
	startDate: z.string().nullable(),
	timezone: z.string().nullable(),
	intervalDate: z.number().refine(Number.isInteger).nullable(),
	preview: z.string().nullable(),
});
const inputEduCreateSectionRequest = z.strictObject({
	name: z.string().max(255),
	order: z.int().min(1).max(999999),
	description: z.string().nullable().optional(),
	duration: z.int().min(0).max(999999999),
	status: z.string().nullable().optional(),
	startDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	preview: z.string().max(5000).nullable().optional(),
});
const inputEduUpdateSectionRequest = z.strictObject({
	name: z.string().max(255),
	courseId: z.int(),
	order: z.int().min(1).max(999999),
	description: z.string().nullable().optional(),
	duration: z.int().min(0).max(999999999),
	status: z.string().nullable().optional(),
	startDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	preview: z.string().max(5000).nullable().optional(),
});
const inputEduLessonContentBlock = z.record(z.string(), z.json());
const inputEduCreateLessonRequest = z.strictObject({
	name: z.string().max(255),
	sectionId: z.int(),
	order: z.int().min(1).max(999999),
	content: z.array(inputEduLessonContentBlock),
	status: z.string().nullable().optional(),
	startDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	preview: z.string().max(5000).nullable().optional(),
	isStopLesson: z.boolean().nullable().optional(),
	minCompletionTime: z.int().min(1).nullable().optional(),
});
const outputEduLessonContentBlock = z.record(z.string(), z.json());
const outputEduLesson = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	userId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	sectionId: z.number().refine(Number.isInteger),
	content: z.array(outputEduLessonContentBlock),
	startDate: z.string().nullable(),
	timezone: z.string().nullable(),
	status: z.enum(['closed', 'opened', 'deleted', 'planned', 'hidden']),
	preview: z.string().nullable(),
	isStopLesson: z.boolean(),
	minCompletionTime: z.number().refine(Number.isInteger).nullable(),
});
const inputEduUpdateLessonRequest = z.strictObject({
	name: z.string().max(255),
	sectionId: z.int(),
	order: z.int().min(1).max(999999),
	content: z.array(inputEduLessonContentBlock),
	status: z.string().nullable().optional(),
	startDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	preview: z.string().max(5000).nullable().optional(),
	isStopLesson: z.boolean(),
	minCompletionTime: z.int().nullable().optional(),
});
const outputEduLessonContentList = z.object({
	data: z.array(
		z.object({
			id: z.number().refine(Number.isInteger),
			content: z.array(outputEduLessonContentBlock).nullable(),
		}),
	),
});
const inputEduCreateTestRequest = z.strictObject({
	name: z.string().max(64),
	relatedEntityType: z.enum(['course', 'section', 'lesson']),
	relatedEntityId: z.int(),
	order: z.int().min(0).nullable().optional(),
	scorePerQuestion: z.int().min(1),
	tries: z.int().min(0),
	minimumScoreToSuccess: z.int(),
	showAnswers: z.boolean(),
	showExplanations: z.boolean().nullable().optional(),
	showAnswersAfterCompletion: z.boolean().nullable().optional(),
	randomDirection: z.boolean().nullable().optional(),
	randomAnswersDirection: z.boolean().nullable().optional(),
	status: z.enum(['blocked', 'active', 'inactive', 'planned', 'hidden']),
	startDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	description: z.string().max(64535).nullable().optional(),
	questionsLimit: z.int().min(1).max(65535).nullable().optional(),
	preview: z.string().max(5000).nullable().optional(),
	isStopTest: z.boolean().nullable().optional(),
	saveBestResult: z.boolean().nullable().optional(),
});
const outputEduTestAnswerVariant = z.object({
	number: z.number().refine(Number.isInteger),
	contentType: z.enum(['text', 'image', 'video', 'audio']),
	mediaPath: z.string().nullable(),
	mediaRound: z.json(),
	mediaWidth: z.json(),
	mediaPosition: z.json(),
	text: z.string().nullable(),
	isCorrect: z.boolean(),
	explanation: z.string().nullable(),
	explanationFiles: z.array(z.json()).nullable(),
});
const outputEduTestQuestion = z.object({
	id: z.number().refine(Number.isInteger),
	tempId: z.number().refine(Number.isInteger).nullable(),
	tmpId: z.string().nullable(),
	userId: z.number().refine(Number.isInteger),
	testId: z.number().refine(Number.isInteger),
	status: z.enum(['blocked', 'active']),
	content: z.array(z.record(z.string(), z.json())),
	isMultiple: z.boolean(),
	variants: z.array(outputEduTestAnswerVariant),
	order: z.number().refine(Number.isInteger),
});
const outputEduTest = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	status: z.enum(['blocked', 'active', 'inactive', 'planned', 'hidden']),
	name: z.string(),
	courseId: z.number().refine(Number.isInteger),
	relatedEntityType: z.enum(['course', 'section', 'lesson']),
	relatedEntityId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger).nullable(),
	minimumScoreToSuccess: z.number().refine(Number.isInteger).nullable(),
	scorePerQuestion: z.number().refine(Number.isInteger),
	tries: z.number().refine(Number.isInteger),
	showAnswers: z.boolean(),
	showExplanations: z.boolean(),
	showAnswersAfterCompletion: z.boolean(),
	startDate: z.string().nullable(),
	timezone: z.string().nullable(),
	questions: z.array(outputEduTestQuestion),
	createdAt: z.string().nullable(),
	studentTest: z.null().optional(),
	questionCount: z.number().refine(Number.isInteger),
	description: z.string().nullable(),
	intervalDate: z.number().refine(Number.isInteger).nullable(),
	randomDirection: z.boolean(),
	randomAnswersDirection: z.boolean(),
	questionsLimit: z.number().refine(Number.isInteger).nullable(),
	preview: z.string().nullable(),
	isStopTest: z.boolean(),
	saveBestResult: z.boolean(),
	availableOnTariffs: z.array(z.json()).nullable().optional(),
});
const inputEduUpdateTestRequest = z.strictObject({
	name: z.string().max(64),
	relatedEntityType: z.enum(['course', 'section', 'lesson']),
	relatedEntityId: z.int(),
	order: z.int().min(0).nullable().optional(),
	scorePerQuestion: z.int().min(1),
	tries: z.int().min(0),
	minimumScoreToSuccess: z.int(),
	showAnswers: z.boolean(),
	showExplanations: z.boolean().nullable().optional(),
	showAnswersAfterCompletion: z.boolean().nullable().optional(),
	randomDirection: z.boolean().nullable().optional(),
	randomAnswersDirection: z.boolean().nullable().optional(),
	status: z.enum(['blocked', 'active', 'inactive', 'planned', 'hidden']),
	startDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	description: z.string().max(64535).nullable().optional(),
	questionsLimit: z.int().min(1).max(65535).nullable().optional(),
	preview: z.string().max(5000).nullable().optional(),
	isStopTest: z.boolean(),
	saveBestResult: z.boolean().nullable().optional(),
});
const inputEduTestAnswerVariantInput = z.strictObject({
	text: z.string(),
	isCorrect: z.boolean(),
	contentType: z.string().nullable().optional(),
	mediaPath: z.string().nullable().optional(),
	mediaRound: z.json().optional(),
	mediaWidth: z.json().optional(),
	mediaPosition: z.json().optional(),
	explanation: z.string().max(800).nullable().optional(),
	explanationFiles: z.array(z.json()).nullable().optional(),
});
const inputEduTestQuestionInput = z.strictObject({
	id: z.int().nullable().optional(),
	tmpId: z.string().nullable().optional(),
	tempId: z.int().nullable().optional(),
	isMultiple: z.boolean(),
	content: z.array(z.record(z.string(), z.json())),
	variants: z.array(inputEduTestAnswerVariantInput),
});
const inputEduSaveTestQuestionsRequest = z.strictObject({
	questions: z.array(inputEduTestQuestionInput).min(1).optional(),
});
const inputEduSaveFormRequest = z.strictObject({
	sectionId: z.int(),
	order: z.int(),
	status: z.enum(['inactive', 'active', 'planned', 'hidden']),
	isStopForm: z.boolean(),
	showAllQuestions: z.boolean(),
	startDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	name: z.string().max(255),
	description: z.string().max(5000).nullable().optional(),
});
const outputEduFormQuestionVariant = z.object({
	text: z.string(),
	explanation: z.string().nullable().optional(),
	explanationFiles: z.array(z.json()).nullable().optional(),
});
const outputEduFormQuestion = z.object({
	id: z.number().refine(Number.isInteger),
	formId: z.number().refine(Number.isInteger),
	content: z.array(z.record(z.string(), z.json())),
	variants: z.array(outputEduFormQuestionVariant),
	isMultiple: z.boolean(),
	required: z.boolean(),
	order: z.number().refine(Number.isInteger),
	answerType: z.enum(['variant', 'text', 'date', 'file', 'rate']),
	saveToCrm: z.boolean(),
	crmField: z.record(z.string(), z.json()).nullable(),
	hasAnswer: z.boolean(),
});
const outputEduForm = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	sectionId: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
	status: z.enum(['inactive', 'active', 'planned', 'hidden']),
	isStopForm: z.boolean(),
	showAllQuestions: z.boolean(),
	startDate: z.string().nullable(),
	timezone: z.string().nullable(),
	name: z.string().nullable(),
	description: z.string().nullable(),
	questions: z.array(outputEduFormQuestion),
	answer: z.null().optional(),
	availableOnTariffs: z.array(z.json()).nullable().optional(),
});
const outputEduFormResponse = z.object({ data: outputEduForm });
const inputEduFormQuestionVariant = z.strictObject({
	text: z.string(),
	explanation: z.string().max(800).nullable().optional(),
	explanationFiles: z.array(z.json()).nullable().optional(),
});
const inputEduFormQuestionInput = z.strictObject({
	id: z.int().nullable().optional(),
	content: z.array(z.record(z.string(), z.json())),
	required: z.boolean(),
	isMultiple: z.boolean(),
	order: z.int(),
	answerType: z.enum(['variant', 'text', 'date', 'file', 'rate']),
	variants: z.array(inputEduFormQuestionVariant).optional(),
	saveToCrm: z.boolean(),
	crmField: z
		.strictObject({ id: z.int(), name: z.string().max(255) })
		.nullable()
		.optional(),
});
const inputEduSaveFormQuestionsRequest = z.strictObject({
	questions: z.array(inputEduFormQuestionInput).min(1),
});
const outputEduFormQuestionList = z.object({
	questions: z.array(outputEduFormQuestion),
});
const inputEduCreateCertificateSectionRequest = z.strictObject({
	courseId: z.int(),
	sectionId: z.int(),
	certificateId: z.int().nullable().optional(),
	certificatePath: z.string().nullable().optional(),
	order: z.int(),
	name: z.string().max(255),
	content: z.array(z.record(z.string(), z.json())),
	status: z.enum(['inactive', 'active', 'planned', 'hidden']),
	startDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
});
const outputEduCertificateSection = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	sectionId: z.number().refine(Number.isInteger),
	certificateId: z.number().refine(Number.isInteger).nullable(),
	certificatePath: z.string().nullable(),
	order: z.number().refine(Number.isInteger),
	status: z.enum(['inactive', 'active', 'planned', 'hidden']),
	name: z.string(),
	content: z.array(z.record(z.string(), z.json())),
	startDate: z.string().nullable(),
	timezone: z.string().nullable(),
	uuid: z.string().nullable(),
	isAchieved: z.boolean(),
	isFavorite: z.boolean().nullable(),
	availableOnTariffs: z.array(z.json()).nullable(),
});
const outputEduCertificateSectionResponse = z.object({
	data: outputEduCertificateSection,
});
const inputEduUpdateCertificateSectionRequest = z.strictObject({
	courseId: z.int(),
	sectionId: z.int(),
	certificateId: z.int().nullable().optional(),
	certificatePath: z.string().nullable().optional(),
	order: z.int(),
	name: z.string().max(255),
	content: z.array(z.record(z.string(), z.json())),
	status: z.enum(['inactive', 'active', 'planned', 'hidden']),
	startDate: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	id: z.int(),
});
const outputEduCourseGroup = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	schoolId: z.number().refine(Number.isInteger),
});
const outputEduSchool = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	domainId: z.number().refine(Number.isInteger),
	landingId: z.number().refine(Number.isInteger).nullable(),
	pageId: z.number().refine(Number.isInteger).nullable(),
	name: z.string(),
	studentsName: z.string().nullable(),
	isLms: z.boolean(),
	status: z.enum(['inactive', 'active', 'deleted']),
	order: z.number().refine(Number.isInteger).nullable(),
	iconUrl: z.string().nullable(),
	coursesCount: z.number().refine(Number.isInteger).nullable().optional(),
	gamificationEnabled: z.boolean().optional(),
	groups: z.array(outputEduCourseGroup),
});
const inputEduCreateSchoolRequest = z.strictObject({
	name: z.string().min(3).max(255),
	studentsName: z.string().min(3).max(255).nullable().optional(),
	systemDomainId: z.int().min(1),
	domainName: z.string().max(64),
	isLms: z.boolean(),
	templateId: z.int().nullable().optional(),
});
const outputEduSchoolDetails = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	domainId: z.number().refine(Number.isInteger),
	landingId: z.number().refine(Number.isInteger).nullable(),
	pageId: z.number().refine(Number.isInteger).nullable(),
	name: z.string(),
	studentsName: z.string().nullable(),
	isLms: z.boolean(),
	status: z.enum(['inactive', 'active', 'deleted']),
	order: z.number().refine(Number.isInteger).nullable(),
	iconUrl: z.string().nullable(),
	coursesCount: z.number().refine(Number.isInteger).nullable(),
	gamificationEnabled: z.boolean(),
	groups: z.array(outputEduCourseGroup),
});
const inputEduReorderSchoolsRequest = z.strictObject({
	order: z.array(z.strictObject({ id: z.int(), position: z.int() })),
});
const inputEduUpdateSchoolRequest = z.strictObject({
	name: z.string().min(3).max(255),
	studentsName: z.string().min(3).max(255).nullable().optional(),
	isLms: z.boolean().nullable().optional(),
	status: z.string().nullable().optional(),
});
const outputEduDomain = z.object({
	id: z.number().refine(Number.isInteger),
	status: z.enum(['new', 'approved', 'notActive', 'deleted']),
	name: z.string(),
	subdomain: z.string().nullable(),
	systemDomainId: z.number().refine(Number.isInteger).nullable(),
});
const outputEduSystemDomain = z.object({
	systemDomainId: z.number().refine(Number.isInteger),
	name: z.string(),
});
const outputEduSubdomainAvailability = z.object({
	isSubdomainFree: z.boolean(),
});
const inputEduStudentMessenger = z.strictObject({
	typeId: z.int(),
	botId: z.string().max(255),
	contactId: z.string(),
	internalId: z.int().optional(),
	botCredentials: z.string().max(255).optional(),
});
const inputEduCreateStudentRequest = z.strictObject({
	courseId: z.int(),
	email: z.email(),
	firstName: z.string().max(128).nullable().optional(),
	lastName: z.string().max(128).nullable().optional(),
	language: z.string(),
	courseTariffId: z.int().nullable().optional(),
	markPaid: z.boolean().optional(),
	productId: z.int().nullable().optional(),
	tagIds: z.array(z.int()).nullable().optional(),
	marketingOptIn: z.boolean().nullable().optional(),
	messenger: z.array(inputEduStudentMessenger).optional(),
});
const outputEduStudent = z.object({
	id: z.number().refine(Number.isInteger),
	uuid: z.string(),
	firstName: z.string(),
	lastName: z.string(),
	status: z.enum(['active']),
	responsibleId: z.number().refine(Number.isInteger),
	email: z.string(),
	domainId: z.number().refine(Number.isInteger),
	language: z.string(),
	avatar: z.string().nullable(),
	schoolId: z.number().refine(Number.isInteger),
});
const inputEduDateRangeFilter = z
	.strictObject({
		dateFrom: z.string().optional(),
		dateTo: z.string().optional(),
	})
	.nullable();
const inputEduSearchAuditoryRequest = z.strictObject({
	offset: z.int().min(0).optional(),
	limit: z.int().min(0).optional(),
	exportStudentIds: z.array(z.int()).nullable().optional(),
	courseIds: z.array(z.int()).nullable().optional(),
	courseStatus: z
		.array(
			z.enum([
				'registered',
				'inProgress',
				'success',
				'failed',
				'certificated',
				'deletedFromCourse',
			]),
		)
		.optional(),
	firstName: z.string().optional(),
	lastName: z.string().optional(),
	email: z.string().optional(),
	tags: z.array(z.int()).optional(),
	tagsCondition: z.string().nullable().optional(),
	isPaid: z.boolean().optional(),
	marketingOptIn: z.boolean().nullable().optional(),
	dateRegistrationOnCourse: inputEduDateRangeFilter.optional(),
	dateLastEntry: inputEduDateRangeFilter.optional(),
	courseRestrictions: z.string().nullable().optional(),
	paidCoursesCondition: z.string().nullable().optional(),
	paidCoursesValue: z.int().min(1).nullable().optional(),
	promoCodeIds: z.array(z.int()).nullable().optional(),
	usedPromoCode: z.boolean().nullable().optional(),
	subscriptionTerms: z
		.array(
			z.enum([
				'daily',
				'weekly',
				'monthly',
				'quarterly',
				'halfyearly',
				'yearly',
			]),
		)
		.nullable()
		.optional(),
	orderBy: z
		.enum([
			'firstName',
			'studentStatusOnCourse',
			'studentDateRegistrationOnCourse',
			'studentLastEntry',
		])
		.optional(),
	sort: z.enum(['asc', 'desc']).optional(),
});
const outputEduAuditoryStudentCourse = z.object({
	courseId: z.number().refine(Number.isInteger),
	courseName: z.string(),
	coverImage: z.string().nullable(),
	studentStatus: z.enum([
		'registered',
		'inProgress',
		'success',
		'failed',
		'certificated',
	]),
	paymentStatus: z.string().nullable(),
	promoCode: z.string().nullable(),
	discount: z.number().refine(Number.isInteger).nullable(),
	studentDateRegistrationOnCourse: z.string().nullable(),
	studentLastEntry: z.string().nullable(),
	courseAvailableDate: z.string().nullable(),
	hasPaidTariff: z.boolean(),
	courseTariffId: z.number().refine(Number.isInteger).nullable(),
	courseTariffName: z.string().nullable(),
	studentTariffStatus: z.string().nullable(),
	subscriptionStatus: z.number().refine(Number.isInteger).nullable(),
});
const outputEduAuditoryStudent = z.object({
	id: z.number().refine(Number.isInteger),
	uuid: z.string(),
	email: z.string(),
	domainId: z.number().refine(Number.isInteger),
	schoolId: z.number().refine(Number.isInteger),
	firstName: z.string(),
	lastName: z.string(),
	contactFirstName: z.string().nullable(),
	contactLastName: z.string().nullable(),
	status: z.enum(['active']),
	responsibleId: z.number().refine(Number.isInteger),
	tags: z.array(z.number().refine(Number.isInteger)),
	language: z.string(),
	avatar: z.string().nullable(),
	courses: z.array(outputEduAuditoryStudentCourse),
	marketingOptIn: z.boolean().nullable(),
});
const outputEduAuditoryStudentList = z.object({
	data: z.array(outputEduAuditoryStudent),
	meta: z.object({ total: z.number().refine(Number.isInteger) }),
});
const outputEduStudentMetadata = z.object({
	ip: z.string().nullable(),
	countryCode: z.string().nullable(),
	country: z.string().nullable(),
	platformFamily: z.string().nullable(),
	platformVersion: z.string().nullable(),
	appVersion: z.string().nullable(),
	browserFamily: z.string().nullable(),
	createdAt: z.string().nullable(),
});
const outputEduStudentFeedback = z.object({
	rate: z.number().refine(Number.isInteger).nullable(),
	message: z.string().nullable(),
	date: z.string(),
});
const outputEduStatisticsLesson = z.json();
const outputEduStatisticsCertificateSection = z.json();
const outputEduStatisticsForm = z.json();
const outputEduStatisticsSection = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	order: z.number().refine(Number.isInteger),
	status: z.enum(['closed', 'opened', 'planned', 'hidden']),
	lessons: z.array(outputEduStatisticsLesson),
	certificateSections: z.array(outputEduStatisticsCertificateSection),
	forms: z.array(outputEduStatisticsForm),
});
const outputEduTestScore = z.object({
	userScore: z.json(),
	minScore: z.json(),
	maxScore: z.json(),
});
const outputEduStatisticsTest = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	studentStatus: z.string().nullable(),
	score: outputEduTestScore,
	relatedEntityType: z.enum(['course', 'section', 'lesson']),
	relatedEntityId: z.number().refine(Number.isInteger).nullable(),
	order: z.number().refine(Number.isInteger),
	feedback: z.union([outputEduStudentFeedback, z.null()]),
	status: z.enum(['active', 'inactive', 'planned', 'hidden']),
	timeLimit: z.number().refine(Number.isInteger).nullable().optional(),
	spentTime: z.number().refine(Number.isInteger).nullable().optional(),
});
const outputEduStatisticsHomework = z.object({
	lessonId: z.number().refine(Number.isInteger),
	name: z.string(),
	status: z.string().nullable(),
	rate: z.number().refine(Number.isInteger).nullable(),
	maxRate: z.number().refine(Number.isInteger).nullable(),
});
const outputEduPromoCodeDiscount = z.object({
	value: z.string().nullable(),
	type: z.string(),
	currency: z.string().nullable(),
});
const outputEduStudentTariff = z.object({
	id: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	name: z.string(),
	isMain: z.boolean(),
	isPaid: z.boolean(),
	studentTariffStatus: z.enum(['unPaid', 'paid']),
	courseTariffSetting: z.union([outputEduCourseTariffSetting, z.null()]),
	pricingType: z.number().refine(Number.isInteger).nullable(),
});
const outputEduGamificationData = z.object({
	score: z.number().refine(Number.isInteger),
	rating: z.number().refine(Number.isInteger),
	ratingSize: z.number().refine(Number.isInteger),
});
const outputEduStatisticsCourse = z.object({
	id: z.number().refine(Number.isInteger),
	status: z.enum(['inProgress', 'inactive', 'planned']),
	name: z.string(),
	statusStudentOnCourse: z.enum([
		'registered',
		'inProgress',
		'success',
		'failed',
		'certificated',
		'deletedFromCourse',
	]),
	studentDateRegistrationOnCourse: z.string().nullable(),
	studentEmail: z.string(),
	studentLastEntry: z.string().nullable(),
	courseAvailableDate: z.string().nullable(),
	studentMetadata: z.array(outputEduStudentMetadata).nullable(),
	landingUrl: z.string(),
	feedback: z.union([outputEduStudentFeedback, z.null()]),
	sections: z.array(outputEduStatisticsSection),
	tests: z.array(outputEduStatisticsTest),
	homeworks: z.array(outputEduStatisticsHomework),
	hideOrder: z.boolean(),
	promoCode: z.string().nullable(),
	promoCodeDiscount: z.union([outputEduPromoCodeDiscount, z.null()]),
	studentTariff: z.union([outputEduStudentTariff, z.null()]),
	gamificationData: z.union([outputEduGamificationData, z.null()]),
	subscriptionStatus: z.number().refine(Number.isInteger).nullable(),
});
const outputEduStatisticsSchool = z.object({
	schoolName: z.string(),
	isLms: z.boolean(),
	schoolId: z.number().refine(Number.isInteger),
	courses: z.array(outputEduStatisticsCourse),
	externalContactId: z.string(),
	marketingOptIn: z.boolean().nullable(),
});
const outputEduStudentCourseGroup = z.object({
	courseId: z.number().refine(Number.isInteger),
	groupName: z.string(),
	groupColor: z.string().nullable(),
	responsibleUserId: z.number().refine(Number.isInteger).nullable(),
});
const outputEduStudentResponsible = z.object({
	courseId: z.number().refine(Number.isInteger),
	responsibleUserId: z.number().refine(Number.isInteger),
});
const outputEduStudentCourseStatistics = z.object({
	schools: z.array(outputEduStatisticsSchool),
	groups: z.array(outputEduStudentCourseGroup),
	responsible: z.array(outputEduStudentResponsible),
});
const outputEduStudentCourseStatisticsResponse = z.object({
	data: outputEduStudentCourseStatistics,
});
const inputEduStudentProgressFilter = z
	.strictObject({
		lessons: z.array(z.int()).nullable().optional(),
		tests: z.array(z.int()).nullable().optional(),
		forms: z.array(z.int()).nullable().optional(),
		certificates: z.array(z.int()).nullable().optional(),
		condition: z.string().nullable().optional(),
	})
	.nullable();
const inputEduSearchCourseStudentsRequest = z.strictObject({
	offset: z.int().min(0).optional(),
	limit: z.int().min(0).optional(),
	searchString: z.string().optional(),
	firstName: z.string().optional(),
	lastName: z.string().optional(),
	email: z.string().optional(),
	courseStatus: z
		.array(
			z.enum([
				'registered',
				'inProgress',
				'success',
				'failed',
				'certificated',
				'deletedFromCourse',
			]),
		)
		.optional(),
	tags: z.array(z.int()).optional(),
	tagsCondition: z.string().nullable().optional(),
	lessonId: z.int().optional(),
	isPaid: z.boolean().optional(),
	marketingOptIn: z.boolean().nullable().optional(),
	dateRegistrationOnCourse: inputEduDateRangeFilter.optional(),
	dateLastEntry: inputEduDateRangeFilter.optional(),
	responsibleIds: z.array(z.int().nullable()).nullable().optional(),
	groupsIds: z.array(z.int().nullable()).nullable().optional(),
	tariffIds: z.array(z.int()).nullable().optional(),
	withoutTariff: z.boolean().nullable().optional(),
	progress: inputEduStudentProgressFilter.optional(),
	courseRestrictions: z.string().nullable().optional(),
	orderBy: z
		.enum([
			'firstName',
			'studentStatusOnCourse',
			'studentDateRegistrationOnCourse',
			'studentLastEntry',
			'gamificationRating',
		])
		.optional(),
	sort: z.enum(['asc', 'desc']).optional(),
	promoCodeIds: z.array(z.int()).nullable().optional(),
	usedPromoCode: z.boolean().nullable().optional(),
	studentIds: z.array(z.int()).nullable().optional(),
});
const outputEduStudentGroupMembership = z.object({
	groupId: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	groupName: z.string(),
	groupColor: z.string().nullable(),
	responsibleUserId: z.number().refine(Number.isInteger).nullable(),
});
const outputEduCourseStudent = z.object({
	id: z.number().refine(Number.isInteger),
	uuid: z.string(),
	email: z.string(),
	domainId: z.number().refine(Number.isInteger),
	schoolId: z.number().refine(Number.isInteger),
	firstName: z.string(),
	lastName: z.string(),
	contactFirstName: z.string().nullable(),
	contactLastName: z.string().nullable(),
	status: z.enum(['active']),
	responsibleId: z.number().refine(Number.isInteger),
	tags: z.array(z.number().refine(Number.isInteger)),
	language: z.string(),
	avatar: z.string().nullable(),
	studentStatusOnCourse: z.enum([
		'registered',
		'inProgress',
		'success',
		'failed',
		'certificated',
		'deletedFromCourse',
	]),
	courseAvailableDate: z.string().nullable(),
	courseAvailableTimezone: z.string().nullable(),
	studentDateRegistrationOnCourse: z.string(),
	studentLastEntry: z.string().nullable(),
	promoCode: z.string().nullable(),
	promoCodeDiscount: z.union([outputEduPromoCodeDiscount, z.null()]),
	groups: z.array(outputEduStudentGroupMembership),
	responsible: z.array(outputEduStudentResponsible),
	studentTariff: z.union([outputEduStudentTariff, z.null()]),
	marketingOptIn: z.boolean().nullable(),
	gamificationPoints: z.number().refine(Number.isInteger).nullable(),
	gamificationRating: z.number().refine(Number.isInteger).nullable(),
	subscriptionStatus: z.number().refine(Number.isInteger).nullable(),
});
const outputEduCourseStudentList = z.object({
	data: z.array(outputEduCourseStudent),
	meta: z.object({
		searchString: z.string(),
		total: z.number().refine(Number.isInteger),
	}),
});
const inputEduMarkStudentsAsPaidRequest = z.strictObject({
	ids: z.array(z.int()).optional(),
	searchString: z.string().optional(),
});
const inputEduChangeStudentCourseStatusRequest = z.strictObject({
	studentId: z.int(),
	status: z.enum(['registered', 'inProgress', 'success', 'certificated']),
});
const inputEduCourseProgressItems = z.strictObject({
	lessons: z.array(z.int()).optional(),
	tests: z.array(z.int()).optional(),
});
const inputEduChangeStudentCourseProgressRequest = z.strictObject({
	studentId: z.int(),
	passed: z.union([inputEduCourseProgressItems, z.null()]).optional(),
	notPassed: z.union([inputEduCourseProgressItems, z.null()]).optional(),
});
const inputEduUpdateStudentsAvailabilityDateRequest = z.strictObject({
	ids: z.array(z.int()).max(500).optional(),
	searchString: z.string().optional(),
	availabilityDate: z.string().nullable().optional(),
	extendDays: z.int().min(1).max(999).optional(),
	timezone: z.string().optional(),
});
const outputEduStudentGroup = z.object({
	id: z.number().refine(Number.isInteger),
	userId: z.number().refine(Number.isInteger),
	responsibleId: z.number().refine(Number.isInteger).nullable(),
	courseId: z.number().refine(Number.isInteger),
	name: z.string(),
	color: z.string(),
});
const inputEduCreateHomeworkRequest = z.strictObject({
	name: z.string(),
	autoAccept: z.boolean(),
	autoAcceptTime: z.int().optional(),
	courseId: z.int(),
	lessonId: z.int(),
	content: z.array(z.record(z.string(), z.json())),
	filesPaths: z.array(z.string()).optional(),
	attachmentsRequired: z.boolean().nullable().optional(),
	disablePaste: z.boolean().nullable().optional(),
	isOptional: z.boolean().nullable().optional(),
});
const outputEduHomeworkTaskDetails = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	userId: z.number().refine(Number.isInteger),
	autoAccept: z.boolean(),
	autoAcceptTime: z.number().refine(Number.isInteger).nullable(),
	lessonId: z.number().refine(Number.isInteger).nullable(),
	courseId: z.number().refine(Number.isInteger).nullable(),
	schoolId: z.number().refine(Number.isInteger).nullable(),
	content: z.array(z.record(z.string(), z.json())),
	filesPaths: z.array(z.string()).nullable(),
	homeworkStudent: z.null(),
	lessonName: z.string().nullable(),
	attachmentsRequired: z.boolean(),
	disablePaste: z.boolean(),
	isOptional: z.boolean(),
});
const inputEduUpdateHomeworkRequest = z.strictObject({
	name: z.string(),
	autoAccept: z.boolean(),
	autoAcceptTime: z.int().optional(),
	courseId: z.int(),
	content: z.array(z.record(z.string(), z.json())),
	filesPaths: z.array(z.string()).optional(),
	attachmentsRequired: z.boolean().nullable().optional(),
	disablePaste: z.boolean().nullable().optional(),
	isOptional: z.boolean().nullable().optional(),
});
const outputEduStudentHomeworkListItem = z.object({
	studentHomeworkId: z.number().refine(Number.isInteger),
	schoolId: z.number().refine(Number.isInteger),
	courseId: z.number().refine(Number.isInteger),
	homeworkId: z.number().refine(Number.isInteger),
	lessonId: z.number().refine(Number.isInteger),
	lessonName: z.string(),
	studentId: z.number().refine(Number.isInteger),
	studentName: z.string(),
});
const outputEduStudentHomeworkList = z.object({
	data: z.array(outputEduStudentHomeworkListItem),
	meta: z.object({ total: z.number().refine(Number.isInteger) }),
});
const outputEduHomeworkTask = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	lessonId: z.number().refine(Number.isInteger),
	content: z.string(),
	filesPaths: z.array(z.string()).nullable(),
});
const outputEduHomeworkAnswer = z.object({
	message: z.string().nullable(),
	filesPaths: z.array(z.string()),
});
const outputEduStudentHomework = z.object({
	homework: outputEduHomeworkTask,
	answer: outputEduHomeworkAnswer,
});
const outputEduStudentHomeworkResponse = z.object({
	data: outputEduStudentHomework,
});
const inputEduHomeworkTeacherMessage = z.strictObject({
	text: z.string().max(5000),
});
const inputEduRateStudentHomeworkRequest = z.strictObject({
	status: z.enum(['accepted', 'rework']),
	message: z.union([inputEduHomeworkTeacherMessage, z.null()]).optional(),
});
const outputEduTag = z.object({
	id: z.number().refine(Number.isInteger),
	name: z.string(),
	colorBackground: z.string().nullable(),
	colorText: z.string(),
	contactCount: z.number().refine(Number.isInteger),
	taskCount: z.number().refine(Number.isInteger),
});
const outputFacebookContactOperator = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		username: z.string().optional(),
		email: z.string().optional(),
		avatar: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputFacebookContact = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		avatar: z
			.object({ path: z.string().nullable().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		channel_data: z
			.object({
				id: z.string().optional(),
				name: z.string().nullable().optional(),
				first_name: z.string().nullable().optional(),
				middle_name: z.string().nullable().optional(),
				last_name: z.string().nullable().optional(),
				email: z.string().nullable().optional(),
				phone: z.string().nullable().optional(),
				primary_phone: z.string().nullable().optional(),
				gender: z.string().nullable().optional(),
				locale: z.string().nullable().optional(),
				link: z.string().nullable().optional(),
				profile_pic: z.string().nullable().optional(),
				location: z.record(z.string(), z.json()).nullable().optional(),
				hometown: z.record(z.string(), z.json()).nullable().optional(),
				significant_other: z.record(z.string(), z.json()).nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		tags: z.array(z.string()).optional(),
		variables: z.record(z.string(), z.string()).optional(),
		is_chat_opened: z.boolean().optional(),
		is_banned: z.boolean().optional(),
		is_trashed: z.boolean().optional(),
		last_activity_at: z.string().nullable().optional(),
		unsubscribed_at: z.string().nullable().optional(),
		automation_paused_until: z.string().nullable().optional(),
		ai_agent_disclosure_sent_at: z.string().nullable().optional(),
		operator: outputFacebookContactOperator.optional(),
		operator_group: z
			.object({ id: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		referral_source: z.string().nullable().optional(),
		referral_data: z.record(z.string(), z.json()).nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookContactResponse = z.object({
	success: z.boolean(),
	data: outputFacebookContact,
});
const outputFacebookPaginationLinks = z
	.object({ next: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookPaginationMeta = z.object({
	total: z.number().refine(Number.isInteger),
	limit: z.number().refine(Number.isInteger),
});
const outputFacebookContactPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputFacebookContact),
	links: outputFacebookPaginationLinks.optional(),
	meta: outputFacebookPaginationMeta,
});
const outputFacebookMessageSender = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		firstname: z.string().nullable().optional(),
		lastname: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputFacebookMessage = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		contact_id: z.string().optional(),
		campaign_id: z.string().nullable().optional(),
		data: z
			.object({ message_id: z.string().nullable().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		sent_by: outputFacebookMessageSender.optional(),
		delivered_at: z.string().nullable().optional(),
		opened_at: z.string().nullable().optional(),
		redirected_at: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookMessageResponse = z.object({
	success: z.boolean(),
	data: outputFacebookMessage,
});
const inputFacebookMeMessageButton = z.strictObject({
	type: z.enum(['web_url', 'postback']).optional(),
	title: z.string().optional(),
	url: z.string().optional(),
	data: z.strictObject({ chain: z.string().optional() }).optional(),
});
const inputFacebookMeMessageElement = z.strictObject({
	title: z.string().optional(),
	subtitle: z.string().optional(),
	image_url: z.string().optional(),
	buttons: z.array(inputFacebookMeMessageButton).optional(),
	filename: z.string().optional(),
	is_external_attachment: z.boolean().optional(),
});
const inputFacebookMeMessageAttachment = z.strictObject({
	type: z.enum(['template']).optional(),
	payload: z
		.strictObject({
			template_type: z.enum(['generic']).optional(),
			elements: z.array(inputFacebookMeMessageElement).optional(),
		})
		.optional(),
});
const outputFacebookBooleanResponse = z.object({
	success: z.boolean(),
	data: z.boolean(),
});
const inputFacebookVariableValue = z.string();
const inputFacebookContactVariableInput = z.strictObject({
	variable_id: z.string().optional(),
	variable_name: z.string().min(1).max(255).optional(),
	variable_value: inputFacebookVariableValue,
});
const outputFacebookIntegerResponse = z.object({
	success: z.boolean(),
	data: z.number().refine(Number.isInteger),
});
const outputFacebookNullableDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string().nullable(),
});
const outputFacebookDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string(),
});
const outputFacebookOperatorNote = z
	.object({
		id: z.string().optional(),
		_id: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		bot_id: z.string().optional(),
		contact_id: z.string().optional(),
		campaign_id: z.null().optional(),
		messenger: z
			.object({
				sender_id: z.string().optional(),
				recipient_id: z.string().optional(),
				message: z
					.object({ text: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		sent_by: outputFacebookMessageSender.optional(),
		edited_by: outputFacebookMessageSender.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		channel: z.string().nullable().optional(),
		is_bot: z.boolean().optional(),
		sent_at: z.string().optional(),
		delivered_at: z.string().nullable().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookOperatorNoteList = z
	.object({ list: z.array(outputFacebookOperatorNote).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookOperatorNoteListResponse = z.object({
	success: z.boolean(),
	data: outputFacebookOperatorNoteList,
});
const outputFacebookOperatorNoteResponse = z.object({
	success: z.boolean(),
	data: outputFacebookOperatorNote,
});
const outputFacebookMessageCount = z
	.object({ count: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookMessageCountResponse = z.object({
	success: z.boolean(),
	data: outputFacebookMessageCount,
});
const outputFacebookFlow = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		triggers: z
			.array(
				z
					.object({ id: z.string().optional(), name: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		draft: z.record(z.string(), z.json()).nullable().optional(),
		errors: z.array(z.record(z.string(), z.json())).nullable().optional(),
		start_chains: z.array(z.string()).nullable().optional(),
		start_repeat_chains: z.array(z.string()).nullable().optional(),
		facebook_flow_id: z.string().nullable().optional(),
		is_public: z.boolean().optional(),
		is_public_can_copy: z.boolean().optional(),
		folder_id: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookFlowListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputFacebookFlow),
});
const inputFacebookExternalData = z.record(z.string(), z.json());
const outputFacebookTrigger = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		flow_id: z.string().nullable().optional(),
		name: z.string().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		keywords: z.array(z.string()).optional(),
		keywords_search_type: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		post_ids: z.array(z.string()).optional(),
		is_public_reply: z.boolean().optional(),
		replies: z.array(z.string()).optional(),
		execution: z
			.object({
				type: z
					.enum([
						'seconds',
						'minutes',
						'hours',
						'days',
						'days_time',
						'date',
						'time',
						'days_of_week',
						'$variable',
					])
					.optional(),
				value: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		a360_event: z
			.object({ uuid: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		pixel: z
			.object({
				project_id: z.string().optional(),
				event_id: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		crm_subscription: z
			.object({
				crm_plan_id: z.number().refine(Number.isInteger).optional(),
				event_type: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookTriggerListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputFacebookTrigger),
});
const outputFacebookBot = z
	.object({
		id: z.string().optional(),
		_id: z.string().optional(),
		channel: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		is_thread_owner: z.boolean().optional(),
		avatar: z
			.object({ path: z.string().nullable().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		channel_data: z
			.object({
				id: z.string().optional(),
				name: z.string().nullable().optional(),
				photo: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		inbox: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				unread: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		variables: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						value_type: z.number().refine(Number.isInteger).optional(),
						value: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		webhooks: z
			.object({
				status: z.number().refine(Number.isInteger).optional(),
				events: z.array(z.string()).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		settings: z
			.object({
				service_links: z.boolean().optional(),
				open_chat_notification: z.boolean().optional(),
				disable_trigger_hints: z.boolean().optional(),
				create_contacts_in_crm: z.boolean().optional(),
				pause_automation_minutes: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				save_incoming_attachments_to_storage: z.boolean().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		delete_at: z.string().nullable().optional(),
		statistics: z
			.object({
				subscribed: z.number().refine(Number.isInteger).optional(),
				messages_incoming: z.number().refine(Number.isInteger).optional(),
				messages_outgoing: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookBotListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputFacebookBot),
});
const outputFacebookBotStatistics = z
	.object({
		subscribed_total_count: z.number().refine(Number.isInteger).optional(),
		subscribed_active_count: z.number().refine(Number.isInteger).optional(),
		outgoing_messages_total_count: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookBotStatisticsResponse = z.object({
	success: z.boolean(),
	data: outputFacebookBotStatistics,
});
const outputFacebookChat = z
	.object({
		contact: outputFacebookContact.optional(),
		inbox_last_message: z.union([outputFacebookMessage, z.null()]).optional(),
		inbox_unread: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookChatPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputFacebookChat),
	links: outputFacebookPaginationLinks.optional(),
	meta: outputFacebookPaginationMeta,
});
const outputFacebookMessagePageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputFacebookMessage),
	links: outputFacebookPaginationLinks.optional(),
	meta: outputFacebookPaginationMeta,
});
const outputFacebookVariable = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		value_type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		mapping: z
			.object({
				crm: z
					.object({
						attribute_id: z.number().refine(Number.isInteger).optional(),
						is_attribute_required: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookVariableListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputFacebookVariable),
});
const outputFacebookCampaignButtonStats = z
	.object({
		id: z.string().optional(),
		title: z.string().optional(),
		clicks: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookCampaignRecipient = z
	.object({
		_id: z.string().optional(),
		contact: z
			.object({
				id: z.string().optional(),
				fb_id: z.string().optional(),
				name: z.string().nullable().optional(),
				photo: z.string().nullable().optional(),
				email: z.string().nullable().optional(),
				phone: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		campaign_id: z.string().optional(),
		sent: z.boolean().optional(),
		activity: z.boolean().optional(),
		clicked: z.boolean().optional(),
		delivered: z.boolean().optional(),
		opened: z.boolean().optional(),
		buttons: z.array(outputFacebookCampaignButtonStats).optional(),
		partial_rejected: z.boolean().optional(),
		rejected: z.boolean().optional(),
		errors: z.array(z.record(z.string(), z.json())).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookCampaignRecipientsPage = z
	.object({
		list: z.array(outputFacebookCampaignRecipient).optional(),
		sort: z.record(z.string(), z.enum(['asc', 'desc'])).optional(),
		total: z.number().refine(Number.isInteger).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		skip: z.number().refine(Number.isInteger).optional(),
		page: z.number().refine(Number.isInteger).optional(),
		last_page: z.number().refine(Number.isInteger).optional(),
		search_after: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookCampaignRecipientsResponse = z.object({
	success: z.boolean(),
	data: outputFacebookCampaignRecipientsPage,
});
const outputFacebookMeMessageElement = z
	.object({
		title: z.string().optional(),
		subtitle: z.string().optional(),
		image_url: z.string().optional(),
		buttons: z.array(z.json()).optional(),
		filename: z.string().optional(),
		is_external_attachment: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookMeMessageAttachment = z
	.object({
		type: z.enum(['template']).optional(),
		payload: z
			.object({
				template_type: z.enum(['generic']).optional(),
				elements: z.array(outputFacebookMeMessageElement).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookMeCampaignMessages = z.array(
	z
		.object({
			type: z.string().optional(),
			tag: z.string().optional(),
			content_type: z.string().optional(),
			data: z
				.object({
					text: z.string().optional(),
					attachment: outputFacebookMeMessageAttachment.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
);
const outputFacebookCampaignReport = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		stats: z
			.object({
				messages: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				recipients: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						partial_rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
						activity: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				buttons: z.array(outputFacebookCampaignButtonStats).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		messages: outputFacebookMeCampaignMessages.optional(),
		links: z.record(z.string(), z.json()).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookCampaignReportResponse = z.object({
	success: z.boolean(),
	data: outputFacebookCampaignReport,
});
const inputFacebookMeMessageNotificationType = z.enum([
	'REGULAR',
	'SILENT_PUSH',
	'NO_PUSH',
]);
const inputFacebookCampaignFilter = z.strictObject({
	type: z.string().optional(),
	expressions: z
		.array(
			z.strictObject({
				type: z.string().optional(),
				expressions: z
					.array(
						z.strictObject({
							operator: z.string().optional(),
							field: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
});
const inputFacebookMeCampaignMessages = z.array(
	z.strictObject({
		type: z.string().optional(),
		tag: z.string().optional(),
		content_type: z.string().optional(),
		data: z
			.strictObject({
				text: z.string().optional(),
				attachment: inputFacebookMeMessageAttachment.optional(),
			})
			.optional(),
	}),
);
const outputFacebookMeMessageTag = z.enum([
	'TEST',
	'PROMOTIONAL',
	'HUMAN_AGENT',
	'CUSTOMER_FEEDBACK',
]);
const outputFacebookMeMessageNotificationType = z.enum([
	'REGULAR',
	'SILENT_PUSH',
	'NO_PUSH',
]);
const outputFacebookCampaign = z
	.object({
		uuid: z.string().optional(),
		bot_id: z.string().optional(),
		title: z.string().optional(),
		message_tag: outputFacebookMeMessageTag.optional(),
		message_notification_type:
			outputFacebookMeMessageNotificationType.optional(),
		messages: outputFacebookMeCampaignMessages.optional(),
		send_at: z.string().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookCampaignResponse = z.object({
	success: z.boolean(),
	data: outputFacebookCampaign,
});
const outputFacebookAccountTariff = z
	.object({
		code: z.string().optional(),
		branding: z.boolean().optional(),
		max_bots: z.number().refine(Number.isInteger).optional(),
		max_contacts: z.number().refine(Number.isInteger).optional(),
		max_messages: z.number().refine(Number.isInteger).optional(),
		max_tags: z.number().refine(Number.isInteger).optional(),
		max_variables: z.number().refine(Number.isInteger).optional(),
		max_rss: z.number().refine(Number.isInteger).optional(),
		max_ai_tokens: z.number().refine(Number.isInteger).optional(),
		max_crm_operators: z.number().refine(Number.isInteger).optional(),
		max_ai_agents: z.number().refine(Number.isInteger).optional(),
		max_storage_size: z.number().refine(Number.isInteger).optional(),
		is_exceeded: z.boolean().optional(),
		is_expired: z.boolean().optional(),
		expired_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookAccountStatistics = z
	.object({
		messages: z.number().refine(Number.isInteger).optional(),
		bots: z.number().refine(Number.isInteger).optional(),
		contacts: z.number().refine(Number.isInteger).optional(),
		variables: z.number().refine(Number.isInteger).optional(),
		active_count_by_last_month: z.number().refine(Number.isInteger).optional(),
		active_count_by_current_tariff_period: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookAccount = z
	.object({
		tariff: outputFacebookAccountTariff.optional(),
		statistics: outputFacebookAccountStatistics.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookAccountResponse = z.object({
	success: z.boolean(),
	data: outputFacebookAccount,
});
const outputFacebookTemplate = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		language: z.string().optional(),
		category: z.enum(['UTILITY']).optional(),
		status: z
			.enum([
				'APPROVED',
				'IN_APPEAL',
				'PENDING',
				'REJECTED',
				'PENDING_DELETION',
				'DELETED',
				'DISABLED',
				'PAUSED',
				'LIMIT_EXCEEDED',
				'ARCHIVED',
			])
			.optional(),
		components: z.array(z.record(z.string(), z.json())).optional(),
		rejected_reason: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookTemplateListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputFacebookTemplate),
});
const outputFacebookTemplateResponse = z.object({
	success: z.boolean(),
	data: outputFacebookTemplate,
});
const outputFacebookTag = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		count: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputFacebookTagListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputFacebookTag),
});
const outputFilemanagerFileExistsResult = z.object({ result: z.boolean() });
const outputFilemanagerEmptyArray = z.array(z.string());
const outputFilemanagerCreatedDirectory = z.object({
	name: z.string(),
	path: z.string(),
	isFolder: z.boolean(),
	size: z.number().refine(Number.isInteger),
	filesCount: z.number().refine(Number.isInteger),
	children: outputFilemanagerEmptyArray,
});
const outputFilemanagerDirectoryTreeNode = z.object({
	path: z.string(),
	name: z.string(),
	hasFiles: z.boolean().optional(),
	children: z.array(z.json()),
});
const outputFilemanagerStorageStats = z.object({
	fileCount: z.number().refine(Number.isInteger),
	directoryCount: z.number().refine(Number.isInteger),
	usedSpace: z.number().refine(Number.isInteger),
	tariffStorageSpace: z.number().refine(Number.isInteger),
	availableSpace: z.number().refine(Number.isInteger),
});
const outputFilemanagerSearchFolder = z.object({
	path: z.string(),
	name: z.string(),
	isFolder: z.boolean(),
	size: z.number().refine(Number.isInteger),
	filesCount: z.number().refine(Number.isInteger),
});
const outputFilemanagerSearchFile = z.object({
	path: z.string(),
	name: z.string(),
	isFolder: z.boolean(),
	size: z.number().refine(Number.isInteger),
	date: z.number().refine(Number.isInteger),
	extension: z.string().nullable(),
	thumb: z.string().nullable(),
});
const outputFilemanagerDirectoryEntryFolder = z.object({
	path: z.string(),
	name: z.string(),
	isFolder: z.boolean(),
	size: z.number().refine(Number.isInteger),
	filesCount: z.number().refine(Number.isInteger),
	directoriesCount: z.number().refine(Number.isInteger),
});
const outputFilemanagerDirectoryEntryFile = z.object({
	path: z.string(),
	name: z.string(),
	isFolder: z.boolean(),
	size: z.number().refine(Number.isInteger),
	date: z.number().refine(Number.isInteger),
	extension: z.string().nullable(),
	thumb: z.string().nullable(),
	stream: z.string(),
});
const outputFilemanagerFilteredFile = z.object({
	path: z.string(),
	lastModified: z.string(),
});
const outputInstagramContactOperator = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		username: z.string().optional(),
		email: z.string().optional(),
		avatar: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputInstagramContact = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		channel_data: z
			.object({
				id: z.number().refine(Number.isInteger).optional(),
				name: z.string().optional(),
				user_name: z.string().optional(),
				first_name: z.string().nullable().optional(),
				last_name: z.string().nullable().optional(),
				profile_pic: z.string().optional(),
				is_verified_user: z.boolean().nullable().optional(),
				follower_count: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
				is_user_follow_business: z.boolean().nullable().optional(),
				is_business_follow_user: z.boolean().nullable().optional(),
				comments: z
					.array(
						z
							.object({
								id: z.number().refine(Number.isInteger).optional(),
								type: z.enum(['feed', 'live']).optional(),
								created_at: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		tags: z.array(z.string()).optional(),
		variables: z.record(z.string(), z.string()).optional(),
		is_chat_opened: z.boolean().optional(),
		last_activity_at: z.string().nullable().optional(),
		last_comment_at: z.string().nullable().optional(),
		unsubscribed_at: z.string().nullable().optional(),
		automation_paused_until: z.string().nullable().optional(),
		ai_agent_disclosure_sent_at: z.string().nullable().optional(),
		operator: outputInstagramContactOperator.optional(),
		operator_group: z
			.object({ id: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		referral_source: z.string().nullable().optional(),
		referral_data: z
			.object({
				ads: z
					.object({
						ad_id: z.string().nullable().optional(),
						type: z.string().optional(),
						ads_context_data: z
							.record(z.string(), z.json())
							.nullable()
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
				tiktok: z
					.object({ advertiser_ids: z.array(z.string()).optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramContactResponse = z.object({
	success: z.boolean(),
	data: outputInstagramContact,
});
const outputInstagramPaginationLinks = z
	.object({ next: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramPaginationMeta = z.object({
	total: z.number().refine(Number.isInteger),
	limit: z.number().refine(Number.isInteger),
});
const outputInstagramContactPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputInstagramContact),
	links: outputInstagramPaginationLinks.optional(),
	meta: outputInstagramPaginationMeta,
});
const inputInstagramIgButton = z.strictObject({
	type: z.json(),
	title: z.json(),
	url: z.json().optional(),
	payload: z.json().optional(),
	data: z.json().optional(),
});
const inputInstagramIgTemplateElement = z.strictObject({
	title: z.string(),
	subtitle: z.string().nullable().optional(),
	image_url: z.string().nullable().optional(),
	is_external_attachment: z.boolean().nullable().optional(),
	default_action: z
		.strictObject({ type: z.string().optional(), url: z.string().optional() })
		.nullable()
		.optional(),
	buttons: z.array(inputInstagramIgButton).optional(),
});
const inputInstagramIgAttachment = z.strictObject({
	type: z.enum(['image', 'audio', 'video', 'file', 'template']).optional(),
	payload: z
		.strictObject({
			url: z.string().optional(),
			is_external_attachment: z.boolean().optional(),
			elements: z.array(inputInstagramIgTemplateElement).optional(),
			text: z.string().optional(),
			buttons: z.array(inputInstagramIgButton).optional(),
		})
		.optional(),
});
const inputInstagramIgButtonData = z.strictObject({
	to_chain_id: z.string().optional(),
});
const inputInstagramIgQuickReply = z.strictObject({
	content_type: z.enum(['text']).optional(),
	title: z.string(),
	payload: z.string().optional(),
	data: inputInstagramIgButtonData.optional(),
});
const inputInstagramIgMessageContent = z.strictObject({
	text: z.string().optional(),
	attachment: inputInstagramIgAttachment.optional(),
	quick_replies: z.array(inputInstagramIgQuickReply).nullable().optional(),
});
const inputInstagramIgReplyTo = z
	.strictObject({ message_id: z.string() })
	.nullable();
const inputInstagramIgOutgoingMessage = z.strictObject({
	type: z.enum([
		'text',
		'image',
		'video',
		'audio',
		'document',
		'generic_template',
		'text_template',
		'userInput',
		'attachments',
		'unsupported',
		'crm_products',
	]),
	message: inputInstagramIgMessageContent,
	reply_to: inputInstagramIgReplyTo.optional(),
});
const outputInstagramMessageSender = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		firstname: z.string().nullable().optional(),
		lastname: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputInstagramMessageReaction = z
	.object({
		reaction: z.string().nullable().optional(),
		emoji: z.string().nullable().optional(),
		action: z.enum(['react', 'unreact']).optional(),
		mid: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputInstagramMessageAttachment = z
	.object({
		filepath: z.string().optional(),
		size: z.number().refine(Number.isInteger).optional(),
		original_name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramMessage = z
	.object({
		id: z.string().optional(),
		contact_id: z.string().optional(),
		bot_id: z.string().optional(),
		data: z
			.object({ message_id: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		type: z
			.enum([
				'text',
				'image',
				'video',
				'audio',
				'document',
				'generic_template',
				'text_template',
				'userInput',
				'unsupported',
				'echo',
				'postback',
				'quick_reply',
				'reaction',
				'referral',
				'attachments',
				'reply_to',
				'reply_to_message',
				'reply_to_story',
				'delete',
				'edit',
				'live_comment',
				'feed_comment',
				'service_payment',
				'operator',
				'operator_note',
				'manual_start_flow',
				'operator_group_assigned',
				'a360_start_flow',
				'pixel_start_flow',
				'crm_products',
			])
			.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		channel: z.string().nullable().optional(),
		campaign: z
			.object({
				id: z.string().optional(),
				size: z.number().refine(Number.isInteger).optional(),
				message_num: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		chain: z
			.object({ id: z.string().optional(), block_id: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		campaign_id: z.string().nullable().optional(),
		sent_by: outputInstagramMessageSender.optional(),
		edited_by: outputInstagramMessageSender.optional(),
		edited_at: z.string().nullable().optional(),
		reaction: outputInstagramMessageReaction.optional(),
		reject_reason: z.string().nullable().optional(),
		attachments: z
			.array(outputInstagramMessageAttachment)
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramMessageListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputInstagramMessage),
	message: z.string().optional(),
});
const outputInstagramBooleanResponse = z.object({
	success: z.boolean(),
	data: z.boolean(),
});
const inputInstagramVariableValue = z.string();
const inputInstagramContactVariableInput = z.strictObject({
	variable_id: z.string().optional(),
	variable_name: z.string().min(1).max(255).optional(),
	variable_value: inputInstagramVariableValue,
});
const outputInstagramIntegerResponse = z.object({
	success: z.boolean(),
	data: z.number().refine(Number.isInteger),
});
const outputInstagramNullableDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string().nullable(),
});
const outputInstagramDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string(),
});
const outputInstagramOperatorNote = z
	.object({
		_id: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		bot_id: z.string().optional(),
		contact_id: z.string().optional(),
		text: z.string().optional(),
		channel_data: z
			.object({
				message: z
					.object({ text: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		sent_by: outputInstagramMessageSender.optional(),
		edited_by: outputInstagramMessageSender.optional(),
		edited_at: z.string().nullable().optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		type: z.string().optional(),
		channel: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		campaign: z.null().optional(),
		chain: z.null().optional(),
		reaction: outputInstagramMessageReaction.optional(),
		reject_reason: z.string().nullable().optional(),
		attachments: z
			.array(outputInstagramMessageAttachment)
			.nullable()
			.optional(),
		created_at: z.string().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramOperatorNoteList = z
	.object({ list: z.array(outputInstagramOperatorNote).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramOperatorNoteListResponse = z.object({
	success: z.boolean(),
	data: outputInstagramOperatorNoteList,
});
const outputInstagramOperatorNoteResponse = z.object({
	success: z.boolean(),
	data: outputInstagramOperatorNote,
});
const outputInstagramMessageCount = z
	.object({ count: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramMessageCountResponse = z.object({
	success: z.boolean(),
	data: outputInstagramMessageCount,
});
const outputInstagramFlow = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		triggers: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						type: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		errors: z.array(z.record(z.string(), z.json())).nullable().optional(),
		start_repeat_chains: z.array(z.string()).nullable().optional(),
		facebook_flow_id: z.string().nullable().optional(),
		is_public: z.boolean().optional(),
		is_public_can_copy: z.boolean().optional(),
		folder_id: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramFlowListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputInstagramFlow),
});
const inputInstagramExternalData = z.record(z.string(), z.json());
const outputInstagramTriggerExecution = z
	.object({
		type: z
			.enum([
				'seconds',
				'minutes',
				'hours',
				'days',
				'days_time',
				'date',
				'time',
				'days_of_week',
				'$variable',
			])
			.optional(),
		value: z.number().refine(Number.isInteger).optional(),
		interval: z.number().refine(Number.isInteger).optional(),
		units: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramTrigger = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		flow_id: z.string().nullable().optional(),
		name: z.string().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		keywords: z.array(z.string()).optional(),
		keywords_search_type: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		media_ids: z.array(z.string()).optional(),
		is_public_reply: z.boolean().optional(),
		replies: z.array(z.string()).optional(),
		execution: outputInstagramTriggerExecution.optional(),
		a360_event: z
			.object({ uuid: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		pixel: z
			.object({
				project_id: z.string().optional(),
				event_id: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		crm_subscription: z
			.object({
				crm_plan_id: z.number().refine(Number.isInteger).optional(),
				event_type: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramTriggerListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputInstagramTrigger),
});
const outputInstagramIgAccount = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		ig_id: z.number().refine(Number.isInteger).nullable().optional(),
		user_id: z.number().refine(Number.isInteger).nullable().optional(),
		username: z.string().optional(),
		name: z.string().nullable().optional(),
		biography: z.string().nullable().optional(),
		followers_count: z.number().refine(Number.isInteger).nullable().optional(),
		follows_count: z.number().refine(Number.isInteger).nullable().optional(),
		media_count: z.number().refine(Number.isInteger).nullable().optional(),
		profile_picture_url: z.string().nullable().optional(),
		website: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramBot = z
	.object({
		id: z.string().optional(),
		channel: z.string().optional(),
		name: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		login_type: z.number().refine(Number.isInteger).optional(),
		channel_data: z
			.object({
				scopes: z.array(z.string()).optional(),
				fb_user: z
					.object({
						id: z.number().refine(Number.isInteger).optional(),
						first_name: z.string().optional(),
						last_name: z.string().optional(),
						middle_name: z.string().nullable().optional(),
						name: z.string().optional(),
						name_format: z.string().optional(),
						short_name: z.string().optional(),
						picture: z.record(z.string(), z.json()).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
				ig_user: outputInstagramIgAccount.optional(),
				ig_page: z
					.object({
						id: z.number().refine(Number.isInteger).optional(),
						name: z.string().optional(),
						category: z.string().optional(),
						category_list: z.array(z.record(z.string(), z.json())).optional(),
						picture: z.record(z.string(), z.json()).optional(),
						instagram_business_account: outputInstagramIgAccount.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
				is_thread_owner: z.boolean().optional(),
				token_expires_at: z.string().nullable().optional(),
				token_refreshed_at: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		inbox: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				unread: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		variables: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						value_type: z.number().refine(Number.isInteger).optional(),
						value: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		settings: z
			.object({
				service_links: z.boolean().optional(),
				open_chat_notification: z.boolean().optional(),
				disable_trigger_hints: z.boolean().optional(),
				standard_text_settings: z
					.object({
						trigger_autocorrection_request_indicator: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				create_contacts_in_crm: z.boolean().optional(),
				pause_automation_minutes: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				save_incoming_attachments_to_storage: z.boolean().optional(),
				create_contacts_in_crm_settings: z
					.record(z.string(), z.json())
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		persistent_menu: z
			.object({
				enabled: z.boolean().optional(),
				locale: z.string().optional(),
				call_to_actions: z
					.array(
						z
							.object({
								type: z.string().optional(),
								title: z.string().optional(),
								url: z.string().nullable().optional(),
								payload: z.string().nullable().optional(),
								data: z.record(z.string(), z.json()).nullable().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		version: z.string().optional(),
		delete_at: z.string().nullable().optional(),
		statistics: z
			.object({
				total_subscribers: z.number().refine(Number.isInteger).optional(),
				subscribed: z.number().refine(Number.isInteger).optional(),
				messages_incoming: z.number().refine(Number.isInteger).optional(),
				messages_outgoing: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramBotListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputInstagramBot),
});
const outputInstagramBotStatistics = z
	.object({
		subscribed_total_count: z.number().refine(Number.isInteger).optional(),
		subscribed_active_count: z.number().refine(Number.isInteger).optional(),
		outgoing_messages_total_count: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramBotStatisticsResponse = z.object({
	success: z.boolean(),
	data: outputInstagramBotStatistics,
});
const outputInstagramChat = z
	.object({
		contact: outputInstagramContact.optional(),
		inbox_last_message: z.union([outputInstagramMessage, z.null()]).optional(),
		inbox_unread: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramChatPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputInstagramChat),
	links: outputInstagramPaginationLinks.optional(),
	meta: outputInstagramPaginationMeta,
});
const outputInstagramMessagePageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputInstagramMessage),
	links: outputInstagramPaginationLinks.optional(),
	meta: outputInstagramPaginationMeta,
});
const outputInstagramVariable = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		value_type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		mapping: z
			.object({
				crm: z
					.object({
						attribute_id: z.number().refine(Number.isInteger).optional(),
						is_attribute_required: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramVariableListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputInstagramVariable),
});
const outputInstagramCampaignButtonStats = z
	.object({
		id: z.string().optional(),
		title: z.string().optional(),
		clicks: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramCampaignRecipient = z
	.object({
		_id: z.string().optional(),
		contact: z
			.object({
				id: z.string().optional(),
				full_name: z.string().optional(),
				photo: z.string().optional(),
				user_name: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		campaign_id: z.string().optional(),
		sent: z.boolean().optional(),
		activity: z.boolean().optional(),
		clicked: z.boolean().optional(),
		delivered: z.boolean().optional(),
		opened: z.boolean().optional(),
		buttons: z.array(outputInstagramCampaignButtonStats).optional(),
		partial_rejected: z.boolean().optional(),
		rejected: z.boolean().optional(),
		errors: z.array(z.record(z.string(), z.json())).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramCampaignRecipientsPage = z
	.object({
		list: z.array(outputInstagramCampaignRecipient).optional(),
		sort: z.record(z.string(), z.enum(['asc', 'desc'])).optional(),
		total: z.number().refine(Number.isInteger).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		skip: z.number().refine(Number.isInteger).optional(),
		page: z.number().refine(Number.isInteger).optional(),
		last_page: z.number().refine(Number.isInteger).optional(),
		search_after: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramCampaignRecipientsResponse = z.object({
	success: z.boolean(),
	data: outputInstagramCampaignRecipientsPage,
});
const outputInstagramIgTemplateElement = z.object({
	title: z.json(),
	subtitle: z.json().optional(),
	image_url: z.json().optional(),
	is_external_attachment: z.json().optional(),
	default_action: z.json().optional(),
	buttons: z.json().optional(),
});
const outputInstagramIgButton = z.object({
	type: z.json(),
	title: z.json(),
	url: z.json().optional(),
	payload: z.json().optional(),
	data: z.json().optional(),
});
const outputInstagramIgAttachment = z
	.object({
		type: z.enum(['image', 'audio', 'video', 'file', 'template']).optional(),
		payload: z
			.object({
				url: z.string().optional(),
				is_external_attachment: z.boolean().optional(),
				elements: z.array(outputInstagramIgTemplateElement).optional(),
				text: z.string().optional(),
				buttons: z.array(outputInstagramIgButton).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramIgButtonData = z
	.object({ to_chain_id: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramIgQuickReply = z.object({
	content_type: z.enum(['text']).optional(),
	title: z.string(),
	payload: z.string().optional(),
	data: outputInstagramIgButtonData.optional(),
});
const outputInstagramIgMessageContent = z
	.object({
		text: z.string().optional(),
		attachment: outputInstagramIgAttachment.optional(),
		quick_replies: z.array(outputInstagramIgQuickReply).nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramIgReplyTo = z
	.object({ message_id: z.string() })
	.nullable();
const outputInstagramCampaignMessage = z
	.object({
		type: z.string().optional(),
		message: outputInstagramIgMessageContent.optional(),
		reply_to: outputInstagramIgReplyTo.optional(),
		use_in_welcome_message_flow: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramCampaignReport = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		stats: z
			.object({
				messages: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				recipients: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						partial_rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
						activity: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				buttons: z.array(outputInstagramCampaignButtonStats).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		messages: z.array(outputInstagramCampaignMessage).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramCampaignReportResponse = z.object({
	success: z.boolean(),
	data: outputInstagramCampaignReport,
});
const inputInstagramCampaignFilterCondition = z.strictObject({
	operator: z.string().optional(),
	field: z.string().optional(),
	value: z.string().optional(),
});
const inputInstagramCampaignFilterGroup = z.strictObject({
	type: z.string().optional(),
	expressions: z.array(inputInstagramCampaignFilterCondition).optional(),
});
const inputInstagramCampaignFilter = z
	.strictObject({
		type: z.string().optional(),
		expressions: z.array(inputInstagramCampaignFilterGroup).optional(),
	})
	.nullable();
const outputInstagramCampaign = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		messages: z.array(outputInstagramCampaignMessage).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramCampaignResponse = z.object({
	success: z.boolean(),
	data: outputInstagramCampaign,
});
const outputInstagramAccountTariff = z
	.object({
		code: z.string().optional(),
		branding: z.boolean().optional(),
		max_bots: z.number().refine(Number.isInteger).optional(),
		max_contacts: z.number().refine(Number.isInteger).optional(),
		max_messages: z.number().refine(Number.isInteger).optional(),
		max_tags: z.number().refine(Number.isInteger).optional(),
		max_variables: z.number().refine(Number.isInteger).optional(),
		max_rss: z.number().refine(Number.isInteger).optional(),
		max_ai_tokens: z.number().refine(Number.isInteger).optional(),
		max_crm_operators: z.number().refine(Number.isInteger).optional(),
		max_ai_agents: z.number().refine(Number.isInteger).optional(),
		max_storage_size: z.number().refine(Number.isInteger).optional(),
		is_exceeded: z.boolean().optional(),
		is_expired: z.boolean().optional(),
		expired_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramAccountStatistics = z
	.object({
		messages: z.number().refine(Number.isInteger).optional(),
		bots: z.number().refine(Number.isInteger).optional(),
		contacts: z.number().refine(Number.isInteger).optional(),
		variables: z.number().refine(Number.isInteger).optional(),
		active_count_by_last_month: z.number().refine(Number.isInteger).optional(),
		active_count_by_current_tariff_period: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramAccount = z
	.object({
		tariff: outputInstagramAccountTariff.optional(),
		statistics: outputInstagramAccountStatistics.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramAccountResponse = z.object({
	success: z.boolean(),
	data: outputInstagramAccount,
});
const outputInstagramTag = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		count: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInstagramTagListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputInstagramTag),
});
const outputLivechatContactOperator = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		username: z.string().optional(),
		email: z.string().optional(),
		avatar: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputLivechatContact = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		online: z.boolean().optional(),
		channel_data: z
			.object({
				id: z.string().optional(),
				full_name: z.string().nullable().optional(),
				url: z.string().nullable().optional(),
				lang: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		tags: z.array(z.string()).optional(),
		variables: z.record(z.string(), z.string()).optional(),
		is_chat_opened: z.boolean().optional(),
		is_banned: z.boolean().optional(),
		last_activity_at: z.string().nullable().optional(),
		unsubscribed_at: z.string().nullable().optional(),
		automation_paused_until: z.string().nullable().optional(),
		ai_agent_disclosure_sent_at: z.string().nullable().optional(),
		operator: outputLivechatContactOperator.optional(),
		operator_group: z
			.object({ id: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		referral_source: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatContactResponse = z.object({
	success: z.boolean(),
	data: outputLivechatContact,
});
const outputLivechatPaginationLinks = z
	.object({ next: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatPaginationMeta = z.object({
	total: z.number().refine(Number.isInteger),
	limit: z.number().refine(Number.isInteger),
});
const outputLivechatContactPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputLivechatContact),
	links: outputLivechatPaginationLinks.optional(),
	meta: outputLivechatPaginationMeta,
});
const inputLivechatLcButton = z.strictObject({
	type: z.enum(['web_url', 'postback']),
	text: z.string(),
	url: z.string().optional(),
	to_chain_id: z.string().optional(),
});
const inputLivechatLcButtonRows = z.array(z.array(inputLivechatLcButton));
const inputLivechatLcFileMessage = z.strictObject({
	file: z.strictObject({
		path: z.string(),
		filename: z.string().nullable().optional(),
	}),
	caption: z.string().nullable().optional(),
	buttons: inputLivechatLcButtonRows.optional(),
});
const inputLivechatLcOutgoingMessage = z.strictObject({
	type: z.enum(['text', 'image', 'document', 'typing']),
	text: z
		.strictObject({
			text: z.string(),
			buttons: inputLivechatLcButtonRows.optional(),
		})
		.optional(),
	image: inputLivechatLcFileMessage.optional(),
	document: inputLivechatLcFileMessage.optional(),
});
const outputLivechatMessageSender = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		firstname: z.string().nullable().optional(),
		lastname: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputLivechatMessageAttachment = z
	.object({
		filepath: z.string().optional(),
		size: z.number().refine(Number.isInteger).optional(),
		original_name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatMessage = z
	.object({
		id: z.string().optional(),
		contact_id: z.string().optional(),
		bot_id: z.string().optional(),
		data: z
			.object({ subscriber_id: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		type: z
			.enum([
				'text',
				'image',
				'document',
				'typing',
				'user_input',
				'carousel',
				'manual_start_flow',
				'service_payment',
				'operator',
				'operator_note',
				'operator_group_assigned',
				'a360_start_flow',
				'pixel_start_flow',
			])
			.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		channel: z.string().nullable().optional(),
		campaign: z
			.object({
				id: z.string().optional(),
				size: z.number().refine(Number.isInteger).optional(),
				message_num: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		chain: z
			.object({ id: z.string().optional(), block_id: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		campaign_id: z.string().nullable().optional(),
		sent_by: outputLivechatMessageSender.optional(),
		edited_by: outputLivechatMessageSender.optional(),
		reject_reason: z.string().nullable().optional(),
		attachment_url: z.string().nullable().optional(),
		attachments: z.array(outputLivechatMessageAttachment).nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatMessageListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputLivechatMessage),
	message: z.string().optional(),
});
const inputLivechatVariableValue = z.string();
const inputLivechatContactVariableInput = z.strictObject({
	variable_id: z.string().optional(),
	variable_name: z.string().min(1).max(255).optional(),
	variable_value: inputLivechatVariableValue,
});
const outputLivechatBooleanResponse = z.object({
	success: z.boolean(),
	data: z.boolean(),
});
const outputLivechatIntegerResponse = z.object({
	success: z.boolean(),
	data: z.number().refine(Number.isInteger),
});
const outputLivechatNullableDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string().nullable(),
});
const outputLivechatDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string(),
});
const outputLivechatOperatorNote = z
	.object({
		_id: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		bot_id: z.string().optional(),
		contact_id: z.string().optional(),
		text: z.string().optional(),
		channel_data: z
			.object({
				subscriber_id: z.string().optional(),
				message: z
					.object({ text: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		sent_by: outputLivechatMessageSender.optional(),
		edited_by: outputLivechatMessageSender.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		type: z.string().optional(),
		channel: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		campaign: z.null().optional(),
		chain: z.null().optional(),
		reject_reason: z.string().nullable().optional(),
		attachment_url: z.string().nullable().optional(),
		attachments: z.array(outputLivechatMessageAttachment).nullable().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatOperatorNoteList = z
	.object({ list: z.array(outputLivechatOperatorNote).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatOperatorNoteListResponse = z.object({
	success: z.boolean(),
	data: outputLivechatOperatorNoteList,
});
const outputLivechatOperatorNoteResponse = z.object({
	success: z.boolean(),
	data: outputLivechatOperatorNote,
});
const outputLivechatMessageCount = z
	.object({ count: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatMessageCountResponse = z.object({
	success: z.boolean(),
	data: outputLivechatMessageCount,
});
const outputLivechatFlow = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		triggers: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						type: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		errors: z.array(z.record(z.string(), z.json())).nullable().optional(),
		is_public: z.boolean().optional(),
		is_public_can_copy: z.boolean().optional(),
		folder_id: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatFlowListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputLivechatFlow),
});
const inputLivechatExternalData = z.record(z.string(), z.json());
const outputLivechatTriggerExecution = z
	.object({
		type: z
			.enum([
				'seconds',
				'minutes',
				'hours',
				'days',
				'days_time',
				'date',
				'time',
				'days_of_week',
				'$variable',
			])
			.optional(),
		value: z.number().refine(Number.isInteger).optional(),
		interval: z.number().refine(Number.isInteger).optional(),
		units: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatTrigger = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		flow_id: z.string().nullable().optional(),
		name: z.string().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		keywords: z.array(z.string()).optional(),
		keywords_search_type: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		execution: outputLivechatTriggerExecution.optional(),
		a360_event: z
			.object({ uuid: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		pixel: z
			.object({
				project_id: z.string().optional(),
				event_id: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		crm_subscription: z
			.object({
				crm_plan_id: z.number().refine(Number.isInteger).optional(),
				event_type: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatTriggerListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputLivechatTrigger),
});
const outputLivechatBot = z
	.object({
		id: z.string().optional(),
		channel: z.string().optional(),
		name: z.string().optional(),
		avatar: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		inbox: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				unread: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		variables: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						value_type: z.number().refine(Number.isInteger).optional(),
						value: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		settings: z
			.object({
				service_links: z.boolean().optional(),
				open_chat_notification: z.boolean().optional(),
				disable_trigger_hints: z.boolean().optional(),
				standard_text_settings: z
					.object({
						trigger_autocorrection_request_indicator: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				create_contacts_in_crm: z.boolean().optional(),
				pause_automation_minutes: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				save_incoming_attachments_to_storage: z.boolean().optional(),
				create_contacts_in_crm_settings: z
					.record(z.string(), z.json())
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		widget: z
			.object({
				sp_site: z.number().refine(Number.isInteger).nullable().optional(),
				website_url: z.string().optional(),
				website_scheme: z.string().optional(),
				website_domain: z.string().optional(),
				title: z.string().optional(),
				greeting: z.string().nullable().optional(),
				position: z.string().optional(),
				color: z.string().optional(),
				show_greet_on_load: z.boolean().optional(),
				terms: z
					.object({ title: z.string().optional(), link: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
				commands_menu: z
					.object({
						status: z.number().refine(Number.isInteger).optional(),
						commands: z
							.array(
								z
									.object({
										id: z.string().optional(),
										type: z.string().optional(),
										text: z.string().optional(),
										to_chain_id: z.string().nullable().optional(),
										url: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									),
							)
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		version: z.string().optional(),
		delete_at: z.string().nullable().optional(),
		statistics: z
			.object({
				total_subscribers: z.number().refine(Number.isInteger).optional(),
				subscribed: z.number().refine(Number.isInteger).optional(),
				messages_incoming: z.number().refine(Number.isInteger).optional(),
				messages_outgoing: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatBotListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputLivechatBot),
});
const outputLivechatBotStatistics = z
	.object({
		subscribed_total_count: z.number().refine(Number.isInteger).optional(),
		subscribed_active_count: z.number().refine(Number.isInteger).optional(),
		outgoing_messages_total_count: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatBotStatisticsResponse = z.object({
	success: z.boolean(),
	data: outputLivechatBotStatistics,
});
const outputLivechatChat = z
	.object({
		contact: outputLivechatContact.optional(),
		inbox_last_message: z.union([outputLivechatMessage, z.null()]).optional(),
		inbox_unread: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatChatPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputLivechatChat),
	links: outputLivechatPaginationLinks.optional(),
	meta: outputLivechatPaginationMeta,
});
const outputLivechatMessagePageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputLivechatMessage),
	links: outputLivechatPaginationLinks.optional(),
	meta: outputLivechatPaginationMeta,
});
const outputLivechatVariable = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		value_type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		mapping: z
			.object({
				crm: z
					.object({
						attribute_id: z.number().refine(Number.isInteger).optional(),
						is_attribute_required: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatVariableListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputLivechatVariable),
});
const outputLivechatAccountTariff = z
	.object({
		code: z.string().optional(),
		branding: z.boolean().optional(),
		max_bots: z.number().refine(Number.isInteger).optional(),
		max_contacts: z.number().refine(Number.isInteger).optional(),
		max_messages: z.number().refine(Number.isInteger).optional(),
		max_tags: z.number().refine(Number.isInteger).optional(),
		max_variables: z.number().refine(Number.isInteger).optional(),
		max_rss: z.number().refine(Number.isInteger).optional(),
		max_ai_tokens: z.number().refine(Number.isInteger).optional(),
		max_crm_operators: z.number().refine(Number.isInteger).optional(),
		max_ai_agents: z.number().refine(Number.isInteger).optional(),
		max_storage_size: z.number().refine(Number.isInteger).optional(),
		is_exceeded: z.boolean().optional(),
		is_expired: z.boolean().optional(),
		expired_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatAccountStatistics = z
	.object({
		messages: z.number().refine(Number.isInteger).optional(),
		bots: z.number().refine(Number.isInteger).optional(),
		contacts: z.number().refine(Number.isInteger).optional(),
		variables: z.number().refine(Number.isInteger).optional(),
		active_count_by_last_month: z.number().refine(Number.isInteger).optional(),
		active_count_by_current_tariff_period: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatAccount = z
	.object({
		tariff: outputLivechatAccountTariff.optional(),
		statistics: outputLivechatAccountStatistics.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatAccountResponse = z.object({
	success: z.boolean(),
	data: outputLivechatAccount,
});
const outputLivechatTag = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		count: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputLivechatTagListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputLivechatTag),
});
const outputPopupsDateTime = z.string();
const outputPopupsProject = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		urls: z.array(z.string()).optional(),
		domains: z.array(z.string()).optional(),
		integrationCode: z.string().optional(),
		updatedAt: outputPopupsDateTime.optional(),
		createdAt: outputPopupsDateTime.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsPageInfo = z
	.object({
		total: z.number().refine(Number.isInteger).optional(),
		offset: z.number().refine(Number.isInteger).optional(),
		first: z.number().refine(Number.isInteger).optional(),
		arguments: z.record(z.string(), z.json()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputPopupsCreateProjectRequest = z.strictObject({
	name: z.string().max(255),
	url: z.url(),
});
const outputPopupsDisplayCondition = z
	.object({
		groupId: z.number().refine(Number.isInteger).nullable().optional(),
		dataType: z.string().optional(),
		name: z.string().optional(),
		uniq: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsPopupImage = z
	.object({
		url: z.string().optional(),
		position: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsPopupVideo = z
	.object({
		url: z.string().optional(),
		format: z.number().refine(Number.isInteger).optional(),
		playbackType: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsPopupConditionGroup = z
	.object({
		operation: z.string().nullable().optional(),
		value: z.string().nullable().optional(),
		variableName: z.string().nullable().optional(),
		unit: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsPopupCondition = z
	.object({
		name: z.string().optional(),
		type: z.string().optional(),
		groups: z.array(outputPopupsPopupConditionGroup).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsAbTestFinishCondition = z
	.object({
		trigger: z.number().refine(Number.isInteger).optional(),
		value: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsAbTestStatistic = z
	.object({
		peopleReached: z.number().refine(Number.isInteger).optional(),
		subscriptions: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsAbTestParticipant = z
	.object({
		id: z.string().optional(),
		preview: z.string().nullable().optional(),
		statistic: outputPopupsAbTestStatistic.optional(),
		conditions: z.array(outputPopupsPopupCondition).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsAbTest = z
	.object({
		status: z.number().refine(Number.isInteger).optional(),
		finishInitiator: z.number().refine(Number.isInteger).nullable().optional(),
		winnerSign: z.number().refine(Number.isInteger).optional(),
		finishConditions: z.array(outputPopupsAbTestFinishCondition).optional(),
		winner: z.string().nullable().optional(),
		separatedConditions: z.boolean().optional(),
		statistic: outputPopupsAbTestStatistic.optional(),
		participants: z
			.object({
				A: outputPopupsAbTestParticipant.optional(),
				B: outputPopupsAbTestParticipant.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		createdAt: outputPopupsDateTime.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsPopupReference = z
	.object({
		id: z.string().nullable().optional(),
		name: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsPopupStatistic = z
	.object({
		peopleReached: z.number().refine(Number.isInteger).optional(),
		engagements: z.number().refine(Number.isInteger).optional(),
		subscriptions: z.number().refine(Number.isInteger).optional(),
		formEngagements: z.number().refine(Number.isInteger).optional(),
		wereClosed: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsPopup = z
	.object({
		id: z.string().optional(),
		widgetId: z.string().optional(),
		isEnabled: z.boolean().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		style: z.number().refine(Number.isInteger).optional(),
		position: z.number().refine(Number.isInteger).optional(),
		text: z.string().nullable().optional(),
		name: z.string().optional(),
		color: z.string().nullable().optional(),
		image: outputPopupsPopupImage.optional(),
		video: outputPopupsPopupVideo.optional(),
		conditions: z.array(outputPopupsPopupCondition).optional(),
		containsNPS: z.boolean().optional(),
		abtest: outputPopupsAbTest.optional(),
		preview: z.string().nullable().optional(),
		matched: z.string().optional(),
		parent: outputPopupsPopupReference.optional(),
		target: outputPopupsPopupReference.optional(),
		statistic: outputPopupsPopupStatistic.optional(),
		updatedAt: outputPopupsDateTime.optional(),
		createdAt: outputPopupsDateTime.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputPopupsSetPopupStateRequest = z.strictObject({
	is_enabled: z.boolean(),
});
const outputPopupsSuccessResponse = z
	.object({ result: z.boolean().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsProjectStatistic = z
	.object({
		peopleReached: z.number().refine(Number.isInteger).optional(),
		engagements: z.number().refine(Number.isInteger).optional(),
		subscriptions: z.number().refine(Number.isInteger).optional(),
		formEngagements: z.number().refine(Number.isInteger).optional(),
		wereClosed: z.number().refine(Number.isInteger).optional(),
		widget: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsNpsVariant = z
	.object({ title: z.string().optional(), option: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsNpsButton = z
	.object({
		id: z.string().optional(),
		caption: z.string().optional(),
		contactVariableName: z.string().nullable().optional(),
		variants: z.array(outputPopupsNpsVariant).optional(),
		variantsCount: z.number().refine(Number.isInteger).optional(),
		displayType: z.number().refine(Number.isInteger).nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsNpsStatistic = z
	.object({
		button: outputPopupsNpsButton.optional(),
		date: z.string().optional(),
		option: z.string().optional(),
		total: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsAggregatedNpsStatistic = z
	.object({
		average: z.number().refine(Number.isInteger).optional(),
		total: z.number().refine(Number.isInteger).optional(),
		promoter: z.number().refine(Number.isInteger).optional(),
		neutral: z.number().refine(Number.isInteger).optional(),
		critic: z.number().refine(Number.isInteger).optional(),
		promoterPercent: z.number().refine(Number.isInteger).optional(),
		neutralPercent: z.number().refine(Number.isInteger).optional(),
		criticPercent: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsUserPlan = z
	.object({
		planId: z.number().refine(Number.isInteger).optional(),
		expiredAt: z.string().nullable().optional(),
		daysAmount: z.number().refine(Number.isInteger).optional(),
		currentDaysAmount: z.number().refine(Number.isInteger).optional(),
		daysLeft: z.number().refine(Number.isInteger).optional(),
		nextLimitsDrop: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsTariffAmountOption = z
	.object({
		enabled: z.boolean().optional(),
		amount: z.number().refine(Number.isInteger).optional(),
		amountLeft: z.number().refine(Number.isInteger).optional(),
		currentAmount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsTariffBooleanOption = z
	.object({ enabled: z.boolean().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsTariffOptions = z
	.object({
		views: outputPopupsTariffAmountOption.optional(),
		nps: outputPopupsTariffBooleanOption.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsTariffLimits = z
	.object({
		userPlan: outputPopupsUserPlan.optional(),
		options: outputPopupsTariffOptions.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsSubscriberLocation = z
	.object({
		organization: z.string().nullable().optional(),
		region: z.string().nullable().optional(),
		asn: z.string().nullable().optional(),
		ip: z.string().nullable().optional(),
		timezone: z.string().nullable().optional(),
		longitude: z.string().nullable().optional(),
		latitude: z.string().nullable().optional(),
		postalCode: z.string().nullable().optional(),
		city: z.string().nullable().optional(),
		continentCode: z.string().nullable().optional(),
		country: z.string().nullable().optional(),
		regionCode: z.string().nullable().optional(),
		countryCode: z.string().nullable().optional(),
		googleMapsUrl: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsSubscriberVariable = z
	.object({
		name: z.string().optional(),
		type: z.string().optional(),
		value: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsSubscriberSession = z
	.object({
		userAgent: z.string().optional(),
		type: z.string().nullable().optional(),
		content: z.string().nullable().optional(),
		term: z.string().nullable().optional(),
		source: z.string().nullable().optional(),
		referrer: z.string().nullable().optional(),
		client: z.record(z.string(), z.json()).optional(),
		isActive: z.boolean().optional(),
		utmMedium: z.string().nullable().optional(),
		createdAt: outputPopupsDateTime.optional(),
		updatedAt: outputPopupsDateTime.optional(),
		expiredOn: outputPopupsDateTime.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsSubscriberPopup = z
	.object({ id: z.string().optional(), name: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsSubscriberNps = z
	.object({
		popupActionButtonId: z.string().optional(),
		value: z.string().optional(),
		comment: z.string().optional(),
		label: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPopupsSubscriber = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		clientId: z.string().nullable().optional(),
		name: z.string().optional(),
		avatar: z.string().nullable().optional(),
		projectId: z.string().nullable().optional(),
		popupId: z.string().nullable().optional(),
		gender: z.number().refine(Number.isInteger).optional(),
		email: z.string().nullable().optional(),
		city: z.string().nullable().optional(),
		phone: z.string().nullable().optional(),
		location: outputPopupsSubscriberLocation.optional(),
		variables: z.array(outputPopupsSubscriberVariable).optional(),
		lastSession: outputPopupsSubscriberSession.optional(),
		popup: outputPopupsSubscriberPopup.optional(),
		nps: z.array(outputPopupsSubscriberNps).optional(),
		createdAt: outputPopupsDateTime.optional(),
		updatedAt: outputPopupsDateTime.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSmsVariablesUpdateResult = z
	.object({
		result: z.boolean().optional(),
		counters: z
			.object({ updated: z.number().refine(Number.isInteger).optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSmsNumberImportResult = z
	.object({
		result: z.boolean().optional(),
		counters: z.record(z.string(), z.json()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSmsNumberInfoResult = z
	.object({
		result: z.boolean().optional(),
		data: z.record(z.string(), z.json()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSmsBlacklistAddResultItem = z.record(z.string(), z.json());
const outputSmsBlacklistRemoveResultItem = z.record(z.string(), z.json());
const outputSmsCampaignInfoItem = z.record(z.string(), z.json());
const outputSmsSmsSender = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		sender: z.string().optional(),
		country: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		status_explain: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSmtpEmailRecord = z
	.object({
		id: z.string().optional(),
		sender: z.string().optional(),
		total_size: z
			.union([z.number().refine(Number.isInteger), z.string()])
			.optional(),
		sender_ip: z.string().optional(),
		smtp_answer_code: z
			.union([z.number().refine(Number.isInteger), z.string()])
			.optional(),
		smtp_answer_subcode: z.string().optional(),
		smtp_answer_data: z.string().optional(),
		used_ip: z.string().optional(),
		recipient: z.string().nullable().optional(),
		subject: z.string().optional(),
		send_date: z.string().optional(),
		tracking: z
			.object({
				click: z.number().refine(Number.isInteger).optional(),
				open: z.number().refine(Number.isInteger).optional(),
				link: z.array(z.record(z.string(), z.json())).optional(),
				client_info: z.array(z.record(z.string(), z.json())).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSmtpUnsubscribedUser = z
	.object({
		email: z.string().optional(),
		unsubscribe_by_link: z.number().refine(Number.isInteger).optional(),
		unsubscribe_by_user: z.number().refine(Number.isInteger).optional(),
		spam_complaint: z.number().refine(Number.isInteger).optional(),
		date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSmtpDomainRecord = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		service_type: z.number().refine(Number.isInteger).optional(),
		service_value: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		is_default: z.boolean().optional(),
		ssl_type: z.number().refine(Number.isInteger).optional(),
		checks: z
			.object({
				check_dkim: z.boolean().optional(),
				check_spf: z.boolean().optional(),
				check_dmarc: z.boolean().optional(),
				all_checks: z.boolean().optional(),
				spf_txt_needed: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramContactOperator = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		username: z.string().optional(),
		email: z.string().optional(),
		avatar: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputTelegramBusinessConnection = z
	.object({
		id: z.string().optional(),
		first_name: z.string().nullable().optional(),
		last_name: z.string().nullable().optional(),
		username: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputTelegramContact = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		telegram_id: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		channel_data: z
			.object({
				username: z.string().nullable().optional(),
				first_name: z.string().nullable().optional(),
				last_name: z.string().nullable().optional(),
				name: z.string().optional(),
				language_code: z.string().nullable().optional(),
				phone_number: z.string().nullable().optional(),
				vcard: z.string().nullable().optional(),
				photo: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		tags: z.array(z.string()).optional(),
		variables: z.record(z.string(), z.string()).optional(),
		is_chat_opened: z.boolean().optional(),
		is_banned: z.boolean().optional(),
		last_activity_at: z.string().nullable().optional(),
		unsubscribed_at: z.string().nullable().optional(),
		automation_paused_until: z.string().nullable().optional(),
		ai_agent_disclosure_sent_at: z.string().nullable().optional(),
		subscribe_url: z.string().nullable().optional(),
		referral_source: z.string().nullable().optional(),
		quick_replies: z
			.array(
				z
					.object({
						keyword: z.string().optional(),
						chain_id: z.string().optional(),
						block_id: z.string().optional(),
						element_id: z.string().optional(),
						to_block_id: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		operator: outputTelegramContactOperator.optional(),
		operator_group: z
			.object({ id: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		business_connection: outputTelegramBusinessConnection.optional(),
		channel_direct: z
			.object({
				chat_id: z.number().refine(Number.isInteger).optional(),
				topic_id: z.number().refine(Number.isInteger).optional(),
				title: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		external_links: z.array(z.record(z.string(), z.json())).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramContactResponse = z.object({
	success: z.boolean(),
	data: outputTelegramContact,
});
const inputTelegramVariableValue = z.string();
const outputTelegramPaginationLinks = z
	.object({ next: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramPaginationMeta = z.object({
	total: z.number().refine(Number.isInteger),
	limit: z.number().refine(Number.isInteger),
});
const outputTelegramContactPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTelegramContact),
	links: outputTelegramPaginationLinks.optional(),
	meta: outputTelegramPaginationMeta,
});
const inputTelegramInlineKeyboardButton = z.strictObject({
	text: z.string(),
	type: z.enum(['web_url', 'postback']),
	url: z.url().optional(),
	web_app: z.strictObject({ url: z.url().optional() }).optional(),
	data: z.strictObject({ to_chain_id: z.string().optional() }).optional(),
});
const inputTelegramReplyMarkup = z.strictObject({
	inline_keyboard: z
		.array(z.array(inputTelegramInlineKeyboardButton))
		.optional(),
});
const inputTelegramCarouselItem = z.strictObject({
	photo: z.url().optional(),
	text: z.string().optional(),
	title: z.string().optional(),
	description: z.string().optional(),
	parse_mode: z.string().optional(),
	reply_markup: inputTelegramReplyMarkup.optional(),
});
const inputTelegramMessageEffectId = z.union([
	z.literal('5104841245755180586'),
	z.literal('5107584321108051014'),
	z.literal('5104858069142078462'),
	z.literal('5159385139981059251'),
	z.literal('5046509860389126442'),
	z.literal('5046589136895476101'),
]);
const inputTelegramReplyTo = z
	.strictObject({ message_id: z.int().min(1) })
	.nullable();
const inputTelegramOutgoingMessage = z.strictObject({
	type: z.enum([
		'text',
		'photo',
		'audio',
		'video',
		'document',
		'carousel',
		'voice',
		'action',
	]),
	text: z.string().optional(),
	photo: z.url().optional(),
	audio: z.url().optional(),
	voice: z.url().optional(),
	video: z.url().optional(),
	document: z.url().optional(),
	action: z.enum(['typing']).optional(),
	caption: z.string().max(1024).nullable().optional(),
	parse_mode: z.string().optional(),
	reply_markup: inputTelegramReplyMarkup.optional(),
	carousel: z.array(inputTelegramCarouselItem).optional(),
	message_effect_id: inputTelegramMessageEffectId.optional(),
	reply_to: inputTelegramReplyTo.optional(),
});
const outputTelegramMessageSender = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		firstname: z.string().nullable().optional(),
		lastname: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputTelegramMessageReaction = z
	.object({
		type: z.enum(['emoji', 'custom_emoji', 'paid']).optional(),
		emoji: z.string().optional(),
		custom_emoji_id: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputTelegramMessageAttachment = z
	.object({
		filepath: z.string().optional(),
		size: z.number().refine(Number.isInteger).optional(),
		original_name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramMessage = z
	.object({
		id: z.string().optional(),
		contact_id: z.string().optional(),
		bot_id: z.string().optional(),
		campaign_id: z.string().nullable().optional(),
		data: z
			.object({
				message_id: z.number().refine(Number.isInteger).optional(),
				reply_to_message_id: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		channel: z.string().nullable().optional(),
		sent_by: outputTelegramMessageSender.optional(),
		edited_by: outputTelegramMessageSender.optional(),
		edited_at: z.string().nullable().optional(),
		reaction: outputTelegramMessageReaction.optional(),
		attachments: z.array(outputTelegramMessageAttachment).nullable().optional(),
		chain_id: z.string().nullable().optional(),
		block_id: z.string().nullable().optional(),
		send_block_id: z.string().nullable().optional(),
		campaign_message_number: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		reject_reason: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramNullableMessageResponse = z.object({
	success: z.boolean(),
	data: z.union([outputTelegramMessage, z.null()]),
});
const outputTelegramMessageResponse = z.object({
	success: z.boolean(),
	data: outputTelegramMessage,
});
const outputTelegramBooleanResponse = z.object({
	success: z.boolean(),
	data: z.boolean(),
});
const inputTelegramContactVariableInput = z.strictObject({
	variable_id: z.string().optional(),
	variable_name: z.string().min(1).max(255).optional(),
	variable_value: inputTelegramVariableValue,
});
const outputTelegramIntegerResponse = z.object({
	success: z.boolean(),
	data: z.number().refine(Number.isInteger),
});
const outputTelegramNullableDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string().nullable(),
});
const outputTelegramDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string(),
});
const outputTelegramOperatorNote = z
	.object({
		_id: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		bot_id: z.string().optional(),
		contact_id: z.string().optional(),
		campaign_id: z.null().optional(),
		text: z.string().optional(),
		telegram: z
			.object({
				message: z
					.object({ text: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		sent_by: outputTelegramMessageSender.optional(),
		edited_by: outputTelegramMessageSender.optional(),
		edited_at: z.string().nullable().optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		channel: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		reaction: outputTelegramMessageReaction.optional(),
		attachments: z.array(outputTelegramMessageAttachment).nullable().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramOperatorNoteList = z
	.object({ list: z.array(outputTelegramOperatorNote).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramOperatorNoteListResponse = z.object({
	success: z.boolean(),
	data: outputTelegramOperatorNoteList,
});
const outputTelegramOperatorNoteResponse = z.object({
	success: z.boolean(),
	data: outputTelegramOperatorNote,
});
const outputTelegramMessageCount = z
	.object({ count: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramMessageCountResponse = z.object({
	success: z.boolean(),
	data: outputTelegramMessageCount,
});
const outputTelegramFlow = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		triggers: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						type: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		errors: z.array(z.record(z.string(), z.json())).nullable().optional(),
		start_chains: z.array(z.string()).nullable().optional(),
		start_repeat_chains: z.array(z.string()).nullable().optional(),
		is_business: z.boolean().optional(),
		is_public: z.boolean().optional(),
		is_public_can_copy: z.boolean().optional(),
		folder_id: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramFlowListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTelegramFlow),
});
const inputTelegramExternalData = z.record(z.string(), z.json());
const outputTelegramTriggerExecution = z
	.object({
		type: z
			.enum([
				'seconds',
				'minutes',
				'hours',
				'days',
				'days_time',
				'date',
				'time',
				'days_of_week',
				'$variable',
			])
			.optional(),
		value: z.number().refine(Number.isInteger).optional(),
		interval: z.number().refine(Number.isInteger).optional(),
		units: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramTrigger = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		flow_id: z.string().nullable().optional(),
		name: z.string().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		keywords: z.array(z.string()).optional(),
		keywords_search_type: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		execution: outputTelegramTriggerExecution.optional(),
		a360_event: z
			.object({ uuid: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		chat: z
			.object({
				contact_id: z.string().optional(),
				is_auto_approve_join_request: z.boolean().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		business_connection: outputTelegramBusinessConnection.optional(),
		invite_link: z
			.object({
				invite_link: z.string().optional(),
				name: z.string().nullable().optional(),
				creates_join_request: z.boolean().optional(),
				creator: z.record(z.string(), z.json()).optional(),
				is_primary: z.boolean().optional(),
				is_revoked: z.boolean().optional(),
				member_limit: z.number().refine(Number.isInteger).nullable().optional(),
				expire_date: z.number().refine(Number.isInteger).nullable().optional(),
				member_count: z.number().refine(Number.isInteger).nullable().optional(),
				pending_join_request_count: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		pixel: z
			.object({
				project_id: z.string().optional(),
				event_id: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		crm_subscription: z
			.object({
				crm_plan_id: z.number().refine(Number.isInteger).optional(),
				event_type: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramTriggerListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTelegramTrigger),
});
const outputTelegramBot = z
	.object({
		id: z.string().optional(),
		channel: z.string().optional(),
		channel_data: z
			.object({
				id: z.number().refine(Number.isInteger).optional(),
				name: z.string().optional(),
				full_name: z.string().optional(),
				username: z.string().optional(),
				photo: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		inbox: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				unread: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		commands_menu: z
			.object({
				status: z.number().refine(Number.isInteger).optional(),
				commands: z
					.array(
						z
							.object({
								description: z.string().optional(),
								command: z.string().optional(),
								flow_id: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		search_menu: z
			.array(
				z
					.object({
						name: z.string().optional(),
						items: z
							.array(
								z
									.object({
										id: z.string().optional(),
										title: z.string().optional(),
										type: z.string().optional(),
										description: z.string().optional(),
										thumbnail_url: z.string().optional(),
										chain_id: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									),
							)
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.nullable()
			.optional(),
		settings: z
			.object({
				service_links: z.boolean().optional(),
				open_chat_notification: z.boolean().optional(),
				disable_trigger_hints: z.boolean().optional(),
				standard_text_settings: z
					.object({
						trigger_autocorrection_request_indicator: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				create_contacts_in_crm: z.boolean().optional(),
				pause_automation_minutes: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				save_incoming_attachments_to_storage: z.boolean().optional(),
				create_contacts_in_crm_settings: z
					.record(z.string(), z.json())
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		static_keyboard: z
			.object({
				status: z.number().refine(Number.isInteger).optional(),
				rows: z
					.array(
						z
							.object({
								buttons: z
									.array(
										z
											.object({
												name: z.string().optional(),
												chain_id: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		version: z.string().optional(),
		delete_at: z.string().nullable().optional(),
		statistics_status: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		statistics: z
			.object({
				subscribed: z.number().refine(Number.isInteger).optional(),
				messages_incoming: z.number().refine(Number.isInteger).optional(),
				messages_outgoing: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramBotListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTelegramBot),
});
const outputTelegramBotStatistics = z
	.object({
		subscribed_total_count: z.number().refine(Number.isInteger).optional(),
		subscribed_active_count: z.number().refine(Number.isInteger).optional(),
		outgoing_messages_total_count: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramBotStatisticsResponse = z.object({
	success: z.boolean(),
	data: outputTelegramBotStatistics,
});
const outputTelegramChat = z
	.object({
		contact: outputTelegramContact.optional(),
		inbox_last_message: z.union([outputTelegramMessage, z.null()]).optional(),
		inbox_unread: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramChatPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTelegramChat),
	links: outputTelegramPaginationLinks.optional(),
	meta: outputTelegramPaginationMeta,
});
const outputTelegramMessagePageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTelegramMessage),
	links: outputTelegramPaginationLinks.optional(),
	meta: outputTelegramPaginationMeta,
});
const outputTelegramVariable = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		value_type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		mapping: z
			.object({
				crm: z
					.object({
						attribute_id: z.number().refine(Number.isInteger).optional(),
						is_attribute_required: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramVariableListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTelegramVariable),
});
const outputTelegramCampaignButtonStats = z
	.object({
		id: z.string().optional(),
		title: z.string().optional(),
		clicks: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramCampaignRecipient = z
	.object({
		_id: z.string().optional(),
		contact: z
			.object({
				id: z.string().optional(),
				full_name: z.string().optional(),
				profile_pic: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		campaign_id: z.string().optional(),
		sent: z.boolean().optional(),
		activity: z.boolean().optional(),
		clicked: z.boolean().optional(),
		delivered: z.boolean().optional(),
		opened: z.boolean().optional(),
		buttons: z.array(outputTelegramCampaignButtonStats).optional(),
		partial_rejected: z.boolean().optional(),
		rejected: z.boolean().optional(),
		errors: z.array(z.record(z.string(), z.json())).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramCampaignRecipientsPage = z
	.object({
		list: z.array(outputTelegramCampaignRecipient).optional(),
		sort: z.record(z.string(), z.enum(['asc', 'desc'])).optional(),
		total: z.number().refine(Number.isInteger).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		skip: z.number().refine(Number.isInteger).optional(),
		page: z.number().refine(Number.isInteger).optional(),
		last_page: z.number().refine(Number.isInteger).optional(),
		search_after: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramCampaignRecipientsResponse = z.object({
	success: z.boolean(),
	data: outputTelegramCampaignRecipientsPage,
});
const outputTelegramCampaignMessage = z
	.object({
		type: z.string().optional(),
		message: z.record(z.string(), z.json()).optional(),
		is_personalised: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramCampaignReport = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		stats: z
			.object({
				messages: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				recipients: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						partial_rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
						activity: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				buttons: z.array(outputTelegramCampaignButtonStats).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		messages: z.array(outputTelegramCampaignMessage).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramCampaignReportResponse = z.object({
	success: z.boolean(),
	data: outputTelegramCampaignReport,
});
const inputTelegramCampaignMessageContent = z.strictObject({
	text: z.string().optional(),
	photo: z.url().optional(),
	audio: z.url().optional(),
	voice: z.url().optional(),
	video: z.url().optional(),
	document: z.url().optional(),
	caption: z.string().optional(),
	parse_mode: z.string().optional(),
	carousel: z.array(inputTelegramCarouselItem).optional(),
	message_effect_id: z
		.union([
			z.literal('66b08aae10702e7f680c4322'),
			z.literal('66b08aae10702e7f680c4323'),
			z.literal('66b08aae10702e7f680c4324'),
			z.literal('66b08aae10702e7f680c4325'),
			z.literal('66b08aae10702e7f680c4326'),
			z.literal('66b08aae10702e7f680c4327'),
		])
		.optional(),
	reply_to: inputTelegramReplyTo.optional(),
});
const inputTelegramCampaignMessageInput = z.strictObject({
	type: z.string(),
	message: inputTelegramCampaignMessageContent,
});
const inputTelegramCampaignFilterCondition = z.strictObject({
	operator: z.string().optional(),
	field: z.string().optional(),
	value: z.string().optional(),
});
const inputTelegramCampaignFilterGroup = z.strictObject({
	type: z.string().optional(),
	expressions: z.array(inputTelegramCampaignFilterCondition).optional(),
});
const inputTelegramCampaignFilter = z
	.strictObject({
		type: z.string().optional(),
		expressions: z.array(inputTelegramCampaignFilterGroup).optional(),
	})
	.nullable();
const outputTelegramCampaign = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		messages: z.array(outputTelegramCampaignMessage).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramCampaignResponse = z.object({
	success: z.boolean(),
	data: outputTelegramCampaign,
});
const outputTelegramAccountTariff = z
	.object({
		code: z.string().optional(),
		branding: z.boolean().optional(),
		max_bots: z.number().refine(Number.isInteger).optional(),
		max_contacts: z.number().refine(Number.isInteger).optional(),
		max_messages: z.number().refine(Number.isInteger).optional(),
		max_tags: z.number().refine(Number.isInteger).optional(),
		max_variables: z.number().refine(Number.isInteger).optional(),
		max_rss: z.number().refine(Number.isInteger).optional(),
		max_ai_tokens: z.number().refine(Number.isInteger).optional(),
		max_crm_operators: z.number().refine(Number.isInteger).optional(),
		max_ai_agents: z.number().refine(Number.isInteger).optional(),
		max_storage_size: z.number().refine(Number.isInteger).optional(),
		is_exceeded: z.boolean().optional(),
		is_expired: z.boolean().optional(),
		expired_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramAccountStatistics = z
	.object({
		messages: z.number().refine(Number.isInteger).optional(),
		bots: z.number().refine(Number.isInteger).optional(),
		contacts: z.number().refine(Number.isInteger).optional(),
		variables: z.number().refine(Number.isInteger).optional(),
		active_count_by_last_month: z.number().refine(Number.isInteger).optional(),
		active_count_by_current_tariff_period: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramAccount = z
	.object({
		tariff: outputTelegramAccountTariff.optional(),
		statistics: outputTelegramAccountStatistics.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramAccountResponse = z.object({
	success: z.boolean(),
	data: outputTelegramAccount,
});
const outputTelegramTag = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		count: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTelegramTagListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTelegramTag),
});
const outputTiktokContactOperator = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		username: z.string().optional(),
		email: z.string().optional(),
		avatar: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputTiktokContact = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		channel_data: z
			.object({
				id: z.string().optional(),
				display_name: z.string().optional(),
				first_name: z.string().optional(),
				last_name: z.string().nullable().optional(),
				username: z.string().optional(),
				profile_image: z.string().nullable().optional(),
				is_follower: z.boolean().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		tags: z.array(z.string()).optional(),
		variables: z.record(z.string(), z.string()).optional(),
		is_chat_opened: z.boolean().optional(),
		is_banned: z.boolean().optional(),
		last_activity_at: z.string().nullable().optional(),
		unsubscribed_at: z.string().nullable().optional(),
		automation_paused_until: z.string().nullable().optional(),
		ai_agent_disclosure_sent_at: z.string().nullable().optional(),
		operator: outputTiktokContactOperator.optional(),
		operator_group: z
			.object({ id: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		referral_source: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokContactResponse = z.object({
	success: z.boolean(),
	data: outputTiktokContact,
});
const outputTiktokPaginationLinks = z
	.object({ next: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokPaginationMeta = z.object({
	total: z.number().refine(Number.isInteger),
	limit: z.number().refine(Number.isInteger),
});
const outputTiktokContactPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTiktokContact),
	links: outputTiktokPaginationLinks.optional(),
	meta: outputTiktokPaginationMeta,
});
const inputTiktokCommonButton = z.strictObject({
	type: z.enum(['web_url', 'postback']),
	text: z.string(),
	url: z.string().optional(),
	to_chain_id: z.string().optional(),
});
const inputTiktokCommonButtonRows = z.array(z.array(inputTiktokCommonButton));
const inputTiktokTtTextContent = z.strictObject({
	text: z.string(),
	buttons: inputTiktokCommonButtonRows.optional(),
});
const inputTiktokTtSendMessage = z.strictObject({
	type: z.enum(['text']),
	text: inputTiktokTtTextContent,
	reply_to: z.strictObject({ message_id: z.string() }).nullable().optional(),
});
const outputTiktokMessageTypeValue = z.enum([
	'TEXT',
	'IMAGE',
	'SHARE_POST',
	'TEMPLATE',
	'SENDER_ACTION',
	'STICKER',
	'userInput',
	'echo',
	'postback',
	'referral',
	'service_payment',
	'operator',
	'operator_note',
	'operator_group_assigned',
	'manual_start_flow',
]);
const outputTiktokMessageSender = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		firstname: z.string().nullable().optional(),
		lastname: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputTiktokMessageAttachment = z
	.object({
		filepath: z.string().optional(),
		size: z.number().refine(Number.isInteger).optional(),
		original_name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokMessage = z
	.object({
		id: z.string().optional(),
		contact_id: z.string().optional(),
		bot_id: z.string().optional(),
		data: z
			.object({ message_id: z.string().nullable().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		type: outputTiktokMessageTypeValue.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		channel: z.string().nullable().optional(),
		campaign: z
			.object({
				id: z.string().optional(),
				size: z.number().refine(Number.isInteger).optional(),
				message_num: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		chain: z
			.object({ id: z.string().optional(), block_id: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		campaign_id: z.string().nullable().optional(),
		sent_by: outputTiktokMessageSender.optional(),
		edited_by: outputTiktokMessageSender.optional(),
		reject_reason: z.string().nullable().optional(),
		attachment: z.string().nullable().optional(),
		attachments: z.array(outputTiktokMessageAttachment).nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokMessageListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTiktokMessage),
});
const inputTiktokVariableValue = z.string();
const inputTiktokContactVariableInput = z.strictObject({
	variable_id: z.string().optional(),
	variable_name: z.string().min(1).max(255).optional(),
	variable_value: inputTiktokVariableValue,
});
const outputTiktokBooleanResponse = z.object({
	success: z.boolean(),
	data: z.boolean(),
});
const outputTiktokIntegerResponse = z.object({
	success: z.boolean(),
	data: z.number().refine(Number.isInteger),
});
const outputTiktokNullableDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string().nullable(),
});
const outputTiktokDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string(),
});
const outputTiktokOperatorNote = z
	.object({
		_id: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		bot_id: z.string().optional(),
		contact_id: z.string().optional(),
		text: z.string().optional(),
		channel_data: z
			.object({
				message_id: z.string().optional(),
				message: z
					.object({ text: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		sent_by: outputTiktokMessageSender.optional(),
		edited_by: outputTiktokMessageSender.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		type: z.string().optional(),
		channel: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		campaign: z.null().optional(),
		chain: z.null().optional(),
		reject_reason: z.string().nullable().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokOperatorNoteList = z
	.object({ list: z.array(outputTiktokOperatorNote).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokOperatorNoteListResponse = z.object({
	success: z.boolean(),
	data: outputTiktokOperatorNoteList,
});
const outputTiktokOperatorNoteResponse = z.object({
	success: z.boolean(),
	data: outputTiktokOperatorNote,
});
const outputTiktokMessageCount = z
	.object({ count: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokMessageCountResponse = z.object({
	success: z.boolean(),
	data: outputTiktokMessageCount,
});
const outputTiktokFlow = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		triggers: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						type: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		is_public: z.boolean().optional(),
		folder_id: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokFlowListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTiktokFlow),
});
const inputTiktokExternalData = z.record(z.string(), z.json());
const outputTiktokTriggerExecution = z
	.object({
		type: z
			.enum([
				'seconds',
				'minutes',
				'hours',
				'days',
				'days_time',
				'date',
				'time',
				'days_of_week',
				'$variable',
			])
			.optional(),
		value: z.number().refine(Number.isInteger).optional(),
		interval: z.number().refine(Number.isInteger).optional(),
		units: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokTrigger = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		flow_id: z.string().nullable().optional(),
		name: z.string().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		keywords: z.array(z.string()).optional(),
		keywords_search_type: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		media_ids: z.array(z.string()).optional(),
		is_public_reply: z.boolean().optional(),
		replies: z.array(z.string()).optional(),
		execution: outputTiktokTriggerExecution.optional(),
		a360_event: z
			.object({ uuid: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokTriggerListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTiktokTrigger),
});
const outputTiktokBot = z
	.object({
		id: z.string().optional(),
		channel: z.string().optional(),
		name: z.string().optional(),
		picture: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		channel_data: z
			.object({
				business_id: z.string().optional(),
				account: z
					.object({
						display_name: z.string().optional(),
						is_business_account: z.boolean().optional(),
						is_verified: z.boolean().nullable().optional(),
						username: z.string().nullable().optional(),
						bio_description: z.string().nullable().optional(),
						followers_count: z
							.number()
							.refine(Number.isInteger)
							.nullable()
							.optional(),
						total_likes: z
							.number()
							.refine(Number.isInteger)
							.nullable()
							.optional(),
						metrics: z
							.array(z.record(z.string(), z.json()))
							.nullable()
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		inbox: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				unread: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		variables: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						value_type: z.number().refine(Number.isInteger).optional(),
						value: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		settings: z
			.object({
				service_links: z.boolean().optional(),
				open_chat_notification: z.boolean().optional(),
				disable_trigger_hints: z.boolean().optional(),
				create_contacts_in_crm: z.boolean().optional(),
				pause_automation_minutes: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				save_incoming_attachments_to_storage: z.boolean().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		statistics: z
			.object({
				total_subscribers: z.number().refine(Number.isInteger).optional(),
				subscribed: z.number().refine(Number.isInteger).optional(),
				messages_incoming: z.number().refine(Number.isInteger).optional(),
				messages_outgoing: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokBotListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTiktokBot),
});
const outputTiktokBotStatistics = z
	.object({
		subscribed_total_count: z.number().refine(Number.isInteger).optional(),
		subscribed_active_count: z.number().refine(Number.isInteger).optional(),
		outgoing_messages_total_count: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokBotStatisticsResponse = z.object({
	success: z.boolean(),
	data: outputTiktokBotStatistics,
});
const outputTiktokChat = z
	.object({
		contact: outputTiktokContact.optional(),
		inbox_last_message: z.union([outputTiktokMessage, z.null()]).optional(),
		inbox_unread: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokChatPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTiktokChat),
	links: outputTiktokPaginationLinks.optional(),
	meta: outputTiktokPaginationMeta,
});
const outputTiktokMessagePageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTiktokMessage),
	links: outputTiktokPaginationLinks.optional(),
	meta: outputTiktokPaginationMeta,
});
const outputTiktokVariable = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		value_type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		mapping: z
			.object({
				crm: z
					.object({
						attribute_id: z.number().refine(Number.isInteger).optional(),
						is_attribute_required: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokVariableListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTiktokVariable),
});
const outputTiktokCampaignButtonStats = z
	.object({
		id: z.string().optional(),
		title: z.string().optional(),
		clicks: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokCampaignRecipient = z
	.object({
		_id: z.string().optional(),
		contact: z
			.object({
				id: z.string().optional(),
				full_name: z.string().optional(),
				photo: z.string().nullable().optional(),
				user_name: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		campaign_id: z.string().optional(),
		sent: z.boolean().optional(),
		activity: z.boolean().optional(),
		clicked: z.boolean().optional(),
		delivered: z.boolean().optional(),
		opened: z.boolean().optional(),
		buttons: z.array(outputTiktokCampaignButtonStats).optional(),
		partial_rejected: z.boolean().optional(),
		rejected: z.boolean().optional(),
		errors: z.array(z.record(z.string(), z.json())).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokCampaignRecipientsPage = z
	.object({
		list: z.array(outputTiktokCampaignRecipient).optional(),
		sort: z.record(z.string(), z.enum(['asc', 'desc'])).optional(),
		total: z.number().refine(Number.isInteger).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		skip: z.number().refine(Number.isInteger).optional(),
		page: z.number().refine(Number.isInteger).optional(),
		last_page: z.number().refine(Number.isInteger).optional(),
		search_after: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokCampaignRecipientsResponse = z.object({
	success: z.boolean(),
	data: outputTiktokCampaignRecipientsPage,
});
const outputTiktokCommonButton = z.object({
	type: z.enum(['web_url', 'postback']),
	text: z.string(),
	url: z.string().optional(),
	to_chain_id: z.string().optional(),
});
const outputTiktokCommonButtonRows = z.array(z.array(outputTiktokCommonButton));
const outputTiktokTtTextContent = z.object({
	text: z.string(),
	buttons: outputTiktokCommonButtonRows.optional(),
});
const outputTiktokCommonFile = z.object({
	path: z.string(),
	is_path_absolute: z.boolean().optional(),
	filename: z.string().nullable().optional(),
});
const outputTiktokCommonFileMessage = z.object({
	file: outputTiktokCommonFile,
	caption: z.string().nullable().optional(),
	buttons: outputTiktokCommonButtonRows.optional(),
});
const outputTiktokCommonMessage = z.object({
	type: z.enum(['text', 'image', 'typing']),
	text: outputTiktokTtTextContent.optional(),
	image: outputTiktokCommonFileMessage.optional(),
});
const outputTiktokCampaignReport = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		stats: z
			.object({
				messages: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				recipients: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						partial_rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
						activity: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				buttons: z.array(outputTiktokCampaignButtonStats).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		messages: z.array(outputTiktokCommonMessage).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokCampaignReportResponse = z.object({
	success: z.boolean(),
	data: outputTiktokCampaignReport,
});
const inputTiktokCommonFile = z.strictObject({
	path: z.string(),
	is_path_absolute: z.boolean().optional(),
	filename: z.string().nullable().optional(),
});
const inputTiktokCommonFileMessage = z.strictObject({
	file: inputTiktokCommonFile,
	caption: z.string().nullable().optional(),
	buttons: inputTiktokCommonButtonRows.optional(),
});
const inputTiktokCommonMessage = z.strictObject({
	type: z.enum(['text', 'image', 'typing']),
	text: inputTiktokTtTextContent.optional(),
	image: inputTiktokCommonFileMessage.optional(),
});
const inputTiktokCampaignFilterCondition = z.strictObject({
	operator: z.string().optional(),
	field: z.string().optional(),
	value: z.string().optional(),
});
const inputTiktokCampaignFilterGroup = z.strictObject({
	type: z.string().optional(),
	expressions: z.array(inputTiktokCampaignFilterCondition).optional(),
});
const inputTiktokCampaignFilter = z
	.strictObject({
		type: z.string().optional(),
		expressions: z.array(inputTiktokCampaignFilterGroup).optional(),
	})
	.nullable();
const outputTiktokCampaign = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		messages: z.array(outputTiktokCommonMessage).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokCampaignResponse = z.object({
	success: z.boolean(),
	data: outputTiktokCampaign,
});
const outputTiktokAccountTariff = z
	.object({
		code: z.string().optional(),
		branding: z.boolean().optional(),
		max_bots: z.number().refine(Number.isInteger).optional(),
		max_contacts: z.number().refine(Number.isInteger).optional(),
		max_messages: z.number().refine(Number.isInteger).optional(),
		max_tags: z.number().refine(Number.isInteger).optional(),
		max_variables: z.number().refine(Number.isInteger).optional(),
		max_rss: z.number().refine(Number.isInteger).optional(),
		max_ai_tokens: z.number().refine(Number.isInteger).optional(),
		max_crm_operators: z.number().refine(Number.isInteger).optional(),
		max_ai_agents: z.number().refine(Number.isInteger).optional(),
		max_storage_size: z.number().refine(Number.isInteger).optional(),
		is_exceeded: z.boolean().optional(),
		is_expired: z.boolean().optional(),
		expired_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokAccountStatistics = z
	.object({
		messages: z.number().refine(Number.isInteger).optional(),
		bots: z.number().refine(Number.isInteger).optional(),
		contacts: z.number().refine(Number.isInteger).optional(),
		variables: z.number().refine(Number.isInteger).optional(),
		active_count_by_last_month: z.number().refine(Number.isInteger).optional(),
		active_count_by_current_tariff_period: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokAccount = z
	.object({
		tariff: outputTiktokAccountTariff.optional(),
		statistics: outputTiktokAccountStatistics.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokAccountResponse = z.object({
	success: z.boolean(),
	data: outputTiktokAccount,
});
const outputTiktokTag = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		count: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTiktokTagListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputTiktokTag),
});
const outputVerifierResultTrue = z
	.object({ result: z.boolean().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputVerifierEmailAddressVerification = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email_address: z.string().optional(),
		check_date: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		status_text: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputVerifierMailingListVerificationResult = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		address_book_name: z.string().optional(),
		all_emails_quantity: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		check_date: z.string().optional(),
		data: z
			.object({
				'0': z.number().refine(Number.isInteger).optional(),
				'1': z.number().refine(Number.isInteger).optional(),
				'2': z.number().refine(Number.isInteger).optional(),
				'3': z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		is_updated: z.number().refine(Number.isInteger).optional(),
		status_text: z.string().optional(),
		email_addresses: z.array(outputVerifierEmailAddressVerification).optional(),
		email_addresses_total: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputVerifierVerifiedListSummary = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		address_book_name: z.string().optional(),
		all_emails_quantity: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		check_date: z.string().optional(),
		data: z.record(z.string(), z.json()).optional(),
		is_updated: z.number().refine(Number.isInteger).optional(),
		status_text: z.string().optional(),
		is_garbage_in_book: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputVerifierSingleEmailResult = z
	.object({
		email: z.string().optional(),
		checks: z
			.object({
				status: z.number().refine(Number.isInteger).optional(),
				valid_format: z.number().refine(Number.isInteger).optional(),
				disposable: z.number().refine(Number.isInteger).optional(),
				webmail: z.number().refine(Number.isInteger).optional(),
				gibberish: z.number().refine(Number.isInteger).optional(),
				status_text: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotContactOperator = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		username: z.string().optional(),
		email: z.string().optional(),
		avatar: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputViberchatbotContact = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		channel_data: z
			.object({
				id: z.string().optional(),
				name: z.string().optional(),
				avatar: z.string().nullable().optional(),
				country: z.string().optional(),
				language: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		tags: z.array(z.string()).optional(),
		variables: z.record(z.string(), z.string()).optional(),
		is_chat_opened: z.boolean().optional(),
		is_banned: z.boolean().optional(),
		last_activity_at: z.string().nullable().optional(),
		unsubscribed_at: z.string().nullable().optional(),
		automation_paused_until: z.string().nullable().optional(),
		ai_agent_disclosure_sent_at: z.string().nullable().optional(),
		operator: outputViberchatbotContactOperator.optional(),
		operator_group: z
			.object({ id: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		referral_source: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotContactResponse = z.object({
	success: z.boolean(),
	data: outputViberchatbotContact,
});
const outputViberchatbotPaginationLinks = z
	.object({ next: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotPaginationMeta = z.object({
	total: z.number().refine(Number.isInteger),
	limit: z.number().refine(Number.isInteger),
});
const outputViberchatbotContactPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputViberchatbotContact),
	links: outputViberchatbotPaginationLinks.optional(),
	meta: outputViberchatbotPaginationMeta,
});
const inputViberchatbotCommonButton = z.strictObject({
	type: z.enum(['web_url', 'postback']),
	text: z.string(),
	url: z.string().optional(),
	to_chain_id: z.string().optional(),
});
const inputViberchatbotCommonButtonRows = z.array(
	z.array(inputViberchatbotCommonButton),
);
const inputViberchatbotCommonFile = z.strictObject({
	path: z.string(),
	is_path_absolute: z.boolean().optional(),
	filename: z.string().nullable().optional(),
});
const inputViberchatbotCommonFileMessage = z.strictObject({
	file: inputViberchatbotCommonFile,
	caption: z.string().nullable().optional(),
	buttons: inputViberchatbotCommonButtonRows.optional(),
});
const inputViberchatbotCommonMessage = z.strictObject({
	type: z.enum(['text', 'image', 'video', 'document', 'generic_template']),
	text: z
		.strictObject({
			text: z.string(),
			buttons: inputViberchatbotCommonButtonRows.optional(),
		})
		.optional(),
	image: inputViberchatbotCommonFileMessage.optional(),
	video: inputViberchatbotCommonFileMessage.optional(),
	document: inputViberchatbotCommonFileMessage.optional(),
	generic_template: z
		.array(
			z.strictObject({
				title: z.string(),
				subtitle: z.string().nullable().optional(),
				image: inputViberchatbotCommonFile.optional(),
				buttons: inputViberchatbotCommonButtonRows.optional(),
			}),
		)
		.optional(),
});
const outputViberchatbotMessageTypeValue = z.enum([
	'text',
	'typing',
	'user_input',
	'generic_template',
	'image',
	'gif',
	'video',
	'audio',
	'document',
	'payment',
	'operator',
	'operator_note',
	'manual_start_flow',
	'operator_group_assigned',
	'a360_start_flow',
	'pixel_start_flow',
	'crm_products',
]);
const outputViberchatbotMessageSender = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		firstname: z.string().nullable().optional(),
		lastname: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputViberchatbotMessageAttachment = z
	.object({
		filepath: z.string().optional(),
		size: z.number().refine(Number.isInteger).optional(),
		original_name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotMessage = z
	.object({
		id: z.string().optional(),
		contact_id: z.string().optional(),
		bot_id: z.string().optional(),
		data: z
			.object({
				message_id: z.number().refine(Number.isInteger).nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		type: outputViberchatbotMessageTypeValue.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		channel: z.string().nullable().optional(),
		campaign: z
			.object({
				id: z.string().optional(),
				size: z.number().refine(Number.isInteger).optional(),
				message_num: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		chain: z
			.object({ id: z.string().optional(), block_id: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		campaign_id: z.string().nullable().optional(),
		sent_by: outputViberchatbotMessageSender.optional(),
		edited_by: outputViberchatbotMessageSender.optional(),
		reject_reason: z.string().nullable().optional(),
		attachments: z
			.array(outputViberchatbotMessageAttachment)
			.nullable()
			.optional(),
		internal_events: z
			.object({
				a360_event: z.record(z.string(), z.json()).nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotMessageListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputViberchatbotMessage),
});
const inputViberchatbotVariableValue = z.string();
const inputViberchatbotContactVariableInput = z.strictObject({
	variable_id: z.string().optional(),
	variable_name: z.string().min(1).max(255).optional(),
	variable_value: inputViberchatbotVariableValue,
});
const outputViberchatbotBooleanResponse = z.object({
	success: z.boolean(),
	data: z.boolean(),
});
const outputViberchatbotIntegerResponse = z.object({
	success: z.boolean(),
	data: z.number().refine(Number.isInteger),
});
const outputViberchatbotNullableDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string().nullable(),
});
const outputViberchatbotDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string(),
});
const outputViberchatbotOperatorNote = z
	.object({
		_id: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		bot_id: z.string().optional(),
		contact_id: z.string().optional(),
		text: z.string().optional(),
		channel_data: z
			.object({
				message: z.record(z.string(), z.json()).optional(),
				message_id: z.number().refine(Number.isInteger).nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		sent_by: outputViberchatbotMessageSender.optional(),
		edited_by: outputViberchatbotMessageSender.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		type: z.string().optional(),
		channel: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		campaign: z.null().optional(),
		chain: z.null().optional(),
		reject_reason: z.string().nullable().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotOperatorNoteList = z
	.object({ list: z.array(outputViberchatbotOperatorNote).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotOperatorNoteListResponse = z.object({
	success: z.boolean(),
	data: outputViberchatbotOperatorNoteList,
});
const outputViberchatbotOperatorNoteResponse = z.object({
	success: z.boolean(),
	data: outputViberchatbotOperatorNote,
});
const outputViberchatbotMessageCount = z
	.object({ count: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotMessageCountResponse = z.object({
	success: z.boolean(),
	data: outputViberchatbotMessageCount,
});
const outputViberchatbotFlow = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		triggers: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						type: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		errors: z.array(z.record(z.string(), z.json())).nullable().optional(),
		is_public: z.boolean().optional(),
		is_public_can_copy: z.boolean().optional(),
		folder_id: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotFlowListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputViberchatbotFlow),
});
const inputViberchatbotExternalData = z.record(z.string(), z.json());
const outputViberchatbotTriggerExecution = z
	.object({
		type: z
			.enum([
				'seconds',
				'minutes',
				'hours',
				'days',
				'days_time',
				'date',
				'time',
				'days_of_week',
				'$variable',
			])
			.optional(),
		value: z.number().refine(Number.isInteger).optional(),
		interval: z.number().refine(Number.isInteger).optional(),
		units: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotTrigger = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		flow_id: z.string().nullable().optional(),
		name: z.string().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		keywords: z.array(z.string()).optional(),
		keywords_search_type: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		execution: outputViberchatbotTriggerExecution.optional(),
		a360_event: z
			.object({ uuid: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		pixel: z
			.object({
				project_id: z.string().optional(),
				event_id: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		crm_subscription: z
			.object({
				crm_plan_id: z.number().refine(Number.isInteger).optional(),
				event_type: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotTriggerListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputViberchatbotTrigger),
});
const outputViberchatbotBot = z
	.object({
		id: z.string().optional(),
		channel: z.string().optional(),
		name: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		channel_data: z
			.object({
				vb_account_info: z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						uri: z.string().optional(),
						icon: z.string().nullable().optional(),
						category: z.string().optional(),
						subcategory: z.string().optional(),
						location: z.record(z.string(), z.json()).optional(),
						country: z.string().optional(),
						webhook: z.string().nullable().optional(),
						event_types: z.array(z.string()).nullable().optional(),
						subscribers_count: z
							.number()
							.refine(Number.isInteger)
							.nullable()
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		inbox: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				unread: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		variables: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						value_type: z.number().refine(Number.isInteger).optional(),
						value: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		billings: z
			.array(
				z
					.object({
						month: z.string().optional(),
						free_per_month: z.number().refine(Number.isInteger).optional(),
						sessions_non_billable_per_month: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						sessions_for_billable_per_month: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						out_of_sessions_free_messages_non_billable_per_month: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						out_of_sessions_free_messages_for_billable_per_month: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						out_of_sessions_billed_messages_per_month: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						is_free_messages_exceeded: z.boolean().optional(),
						is_no_balance: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		settings: z
			.object({
				service_links: z.boolean().optional(),
				open_chat_notification: z.boolean().optional(),
				disable_trigger_hints: z.boolean().optional(),
				greeting_message: z
					.object({
						enabled: z.boolean().optional(),
						text: z.string().nullable().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
				btn_welcome_text: z.string().nullable().optional(),
				create_contacts_in_crm: z.boolean().optional(),
				pause_automation_minutes: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				save_incoming_attachments_to_storage: z.boolean().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		delete_at: z.string().nullable().optional(),
		statistics: z
			.object({
				total_subscribers: z.number().refine(Number.isInteger).optional(),
				subscribed: z.number().refine(Number.isInteger).optional(),
				messages_incoming: z.number().refine(Number.isInteger).optional(),
				messages_outgoing: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotBotListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputViberchatbotBot),
});
const outputViberchatbotBotStatistics = z
	.object({
		subscribed_total_count: z.number().refine(Number.isInteger).optional(),
		subscribed_active_count: z.number().refine(Number.isInteger).optional(),
		outgoing_messages_total_count: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotBotStatisticsResponse = z.object({
	success: z.boolean(),
	data: outputViberchatbotBotStatistics,
});
const outputViberchatbotChat = z
	.object({
		contact: outputViberchatbotContact.optional(),
		inbox_last_message: z
			.union([outputViberchatbotMessage, z.null()])
			.optional(),
		inbox_unread: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotChatPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputViberchatbotChat),
	links: outputViberchatbotPaginationLinks.optional(),
	meta: outputViberchatbotPaginationMeta,
});
const outputViberchatbotMessagePageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputViberchatbotMessage),
	links: outputViberchatbotPaginationLinks.optional(),
	meta: outputViberchatbotPaginationMeta,
});
const outputViberchatbotVariable = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		value_type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		mapping: z
			.object({
				crm: z
					.object({
						attribute_id: z.number().refine(Number.isInteger).optional(),
						is_attribute_required: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotVariableListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputViberchatbotVariable),
});
const outputViberchatbotCampaignButtonStats = z
	.object({
		id: z.string().optional(),
		title: z.string().optional(),
		clicks: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotCampaignRecipient = z
	.object({
		_id: z.string().optional(),
		contact: z
			.object({
				id: z.string().optional(),
				name: z.string().optional(),
				photo: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		campaign_id: z.string().optional(),
		sent: z.boolean().optional(),
		activity: z.boolean().optional(),
		clicked: z.boolean().optional(),
		delivered: z.boolean().optional(),
		opened: z.boolean().optional(),
		buttons: z.array(outputViberchatbotCampaignButtonStats).optional(),
		partial_rejected: z.boolean().optional(),
		rejected: z.boolean().optional(),
		errors: z.array(z.record(z.string(), z.json())).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotCampaignRecipientsPage = z
	.object({
		list: z.array(outputViberchatbotCampaignRecipient).optional(),
		sort: z.record(z.string(), z.enum(['asc', 'desc'])).optional(),
		total: z.number().refine(Number.isInteger).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		skip: z.number().refine(Number.isInteger).optional(),
		page: z.number().refine(Number.isInteger).optional(),
		last_page: z.number().refine(Number.isInteger).optional(),
		search_after: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotCampaignRecipientsResponse = z.object({
	success: z.boolean(),
	data: outputViberchatbotCampaignRecipientsPage,
});
const outputViberchatbotCommonButton = z.object({
	type: z.enum(['web_url', 'postback']),
	text: z.string(),
	url: z.string().optional(),
	to_chain_id: z.string().optional(),
});
const outputViberchatbotCommonButtonRows = z.array(
	z.array(outputViberchatbotCommonButton),
);
const outputViberchatbotCommonFile = z.object({
	path: z.string(),
	is_path_absolute: z.boolean().optional(),
	filename: z.string().nullable().optional(),
});
const outputViberchatbotCommonFileMessage = z.object({
	file: outputViberchatbotCommonFile,
	caption: z.string().nullable().optional(),
	buttons: outputViberchatbotCommonButtonRows.optional(),
});
const outputViberchatbotCommonMessage = z.object({
	type: z.enum(['text', 'image', 'video', 'document', 'generic_template']),
	text: z
		.object({
			text: z.string(),
			buttons: outputViberchatbotCommonButtonRows.optional(),
		})
		.optional(),
	image: outputViberchatbotCommonFileMessage.optional(),
	video: outputViberchatbotCommonFileMessage.optional(),
	document: outputViberchatbotCommonFileMessage.optional(),
	generic_template: z
		.array(
			z.object({
				title: z.string(),
				subtitle: z.string().nullable().optional(),
				image: outputViberchatbotCommonFile.optional(),
				buttons: outputViberchatbotCommonButtonRows.optional(),
			}),
		)
		.optional(),
});
const outputViberchatbotCampaignReport = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		stats: z
			.object({
				messages: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				recipients: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						partial_rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
						activity: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				buttons: z.array(outputViberchatbotCampaignButtonStats).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		messages: z.array(outputViberchatbotCommonMessage).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotCampaignReportResponse = z.object({
	success: z.boolean(),
	data: outputViberchatbotCampaignReport,
});
const inputViberchatbotCampaignFilterCondition = z.strictObject({
	operator: z.string().optional(),
	field: z.string().optional(),
	value: z.string().optional(),
});
const inputViberchatbotCampaignFilterGroup = z.strictObject({
	type: z.string().optional(),
	expressions: z.array(inputViberchatbotCampaignFilterCondition).optional(),
});
const inputViberchatbotCampaignFilter = z
	.strictObject({
		type: z.string().optional(),
		expressions: z.array(inputViberchatbotCampaignFilterGroup).optional(),
	})
	.nullable();
const outputViberchatbotCampaign = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		messages: z.array(outputViberchatbotCommonMessage).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotCampaignResponse = z.object({
	success: z.boolean(),
	data: outputViberchatbotCampaign,
});
const outputViberchatbotAccountTariff = z
	.object({
		code: z.string().optional(),
		branding: z.boolean().optional(),
		max_bots: z.number().refine(Number.isInteger).optional(),
		max_contacts: z.number().refine(Number.isInteger).optional(),
		max_messages: z.number().refine(Number.isInteger).optional(),
		max_tags: z.number().refine(Number.isInteger).optional(),
		max_variables: z.number().refine(Number.isInteger).optional(),
		max_rss: z.number().refine(Number.isInteger).optional(),
		max_ai_tokens: z.number().refine(Number.isInteger).optional(),
		max_crm_operators: z.number().refine(Number.isInteger).optional(),
		max_ai_agents: z.number().refine(Number.isInteger).optional(),
		max_storage_size: z.number().refine(Number.isInteger).optional(),
		is_exceeded: z.boolean().optional(),
		is_expired: z.boolean().optional(),
		expired_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotAccountStatistics = z
	.object({
		messages: z.number().refine(Number.isInteger).optional(),
		bots: z.number().refine(Number.isInteger).optional(),
		contacts: z.number().refine(Number.isInteger).optional(),
		variables: z.number().refine(Number.isInteger).optional(),
		active_count_by_last_month: z.number().refine(Number.isInteger).optional(),
		active_count_by_current_tariff_period: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotAccount = z
	.object({
		tariff: outputViberchatbotAccountTariff.optional(),
		statistics: outputViberchatbotAccountStatistics.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotAccountResponse = z.object({
	success: z.boolean(),
	data: outputViberchatbotAccount,
});
const outputViberchatbotTag = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		count: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberchatbotTagListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputViberchatbotTag),
});
const outputViberViberCampaignCreateData = z.record(z.string(), z.json());
const outputViberViberCampaign = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		message: z.string().optional(),
		sender_name: z.string().optional(),
		send_date: z.string().optional(),
		status: z.string().optional(),
		created: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberViberSender = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		status: z.string().optional(),
		name: z.string().optional(),
		service_type: z.string().optional(),
		web_site: z.string().optional(),
		description: z.string().optional(),
		country: z.string().optional(),
		traffic_type: z.string().optional(),
		admin_comment: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputViberViberBlacklistData = z.record(z.string(), z.json());
const outputViberViberBlacklistAddResult = z.record(z.string(), z.json());
const outputViberViberBlacklistRemoveResult = z.record(z.string(), z.json());
const outputWebpushWebPushCampaign = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		title: z.string().optional(),
		body: z.string().optional(),
		website_id: z.number().refine(Number.isInteger).optional(),
		from: z.string().optional(),
		to: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWebpushWebPushWebsite = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		url: z.string().optional(),
		add_date: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWebpushWebPushVariable = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		type: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWebpushWebPushSubscriber = z.record(z.string(), z.json());
const outputWhatsappWaSession = z
	.object({
		id: z.string().optional(),
		is_fake: z.boolean().optional(),
		is_expiration_timestamp_autogenerated: z.boolean().optional(),
		origin: z
			.object({ type: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		expiration_timestamp: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputWhatsappContactOperator = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		username: z.string().optional(),
		email: z.string().optional(),
		avatar: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputWhatsappContact = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		type: z.number().refine(Number.isInteger).optional(),
		channel_data: z
			.object({
				user_id: z.string().nullable().optional(),
				phone: z.number().refine(Number.isInteger).nullable().optional(),
				name: z.string().nullable().optional(),
				username: z.string().nullable().optional(),
				photo: z.null().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		tags: z.array(z.string()).optional(),
		variables: z.record(z.string(), z.string()).optional(),
		is_chat_opened: z.boolean().optional(),
		is_banned: z.boolean().optional(),
		last_activity_at: z.string().nullable().optional(),
		last_session: outputWhatsappWaSession.optional(),
		last_sessions: z
			.object({
				authentication: outputWhatsappWaSession.optional(),
				marketing: outputWhatsappWaSession.optional(),
				utility: outputWhatsappWaSession.optional(),
				service: outputWhatsappWaSession.optional(),
				referral_conversion: outputWhatsappWaSession.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		last_referral_at: z.string().nullable().optional(),
		last_referral: z.record(z.string(), z.json()).nullable().optional(),
		referral_source: z.string().nullable().optional(),
		referral_data: z.record(z.string(), z.json()).nullable().optional(),
		call_permissions: z.record(z.string(), z.json()).nullable().optional(),
		original_contact_id: z.string().nullable().optional(),
		automation_paused_until: z.string().nullable().optional(),
		unsubscribed_at: z.string().nullable().optional(),
		ai_agent_disclosure_sent_at: z.string().nullable().optional(),
		operator: outputWhatsappContactOperator.optional(),
		operator_group: z
			.object({ id: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappContactResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappContact,
});
const inputWhatsappVariableValue = z.string();
const outputWhatsappPaginationLinks = z
	.object({ next: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappPaginationMeta = z.object({
	total: z.number().refine(Number.isInteger),
	limit: z.number().refine(Number.isInteger),
});
const outputWhatsappContactPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputWhatsappContact),
	links: outputWhatsappPaginationLinks.optional(),
	meta: outputWhatsappPaginationMeta,
});
const outputWhatsappMessageSender = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		firstname: z.string().nullable().optional(),
		lastname: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputWhatsappMessageReaction = z
	.object({
		message_id: z.string().optional(),
		emoji: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.nullable();
const outputWhatsappMessageAttachment = z
	.object({
		filepath: z.string().optional(),
		size: z.number().refine(Number.isInteger).optional(),
		original_name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappMessage = z
	.object({
		id: z.string().optional(),
		contact_id: z.string().optional(),
		bot_id: z.string().optional(),
		data: z
			.object({ message_id: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		type: z
			.enum([
				'text',
				'template',
				'image',
				'video',
				'document',
				'audio',
				'voice',
				'sticker',
				'userInput',
				'button',
				'interactive',
				'location',
				'contacts',
				'service_payment',
				'order',
				'system',
				'unknown',
				'unsupported',
				'reaction',
				'operator',
				'operator_note',
				'ephemeral',
				'request_welcome',
				'manual_start_flow',
				'operator_group_assigned',
				'typing',
				'call',
				'a360_start_flow',
				'pixel_start_flow',
				'edit',
				'revoke',
			])
			.optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		channel: z.string().nullable().optional(),
		is_paid: z.boolean().optional(),
		price_cbp: z
			.object({
				price: z.number().optional(),
				currency: z.string().optional(),
				origin_type: z.string().optional(),
				is_free_conversation: z.boolean().optional(),
				country_code: z.string().nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		campaign: z
			.object({
				id: z.string().optional(),
				size: z.number().refine(Number.isInteger).optional(),
				message_num: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		chain: z
			.object({ id: z.string().optional(), block_id: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		sent_by: outputWhatsappMessageSender.optional(),
		edited_by: outputWhatsappMessageSender.optional(),
		edited_at: z.string().nullable().optional(),
		reaction: outputWhatsappMessageReaction.optional(),
		reject_reason: z.string().nullable().optional(),
		attachments: z.array(outputWhatsappMessageAttachment).nullable().optional(),
		redirected_from_contact_id: z.string().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappMessageResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappMessage,
});
const inputWhatsappWaImageMessage = z.strictObject({
	link: z.string(),
	caption: z.string().nullable().optional(),
});
const inputWhatsappWaDocumentMessage = z.strictObject({
	link: z.string(),
	caption: z.string().nullable().optional(),
	filename: z.string().nullable().optional(),
});
const inputWhatsappWaAudioMessage = z.strictObject({
	link: z.string(),
	voice: z.boolean().optional(),
});
const inputWhatsappWaInteractiveMessage = z.strictObject({
	type: z.enum(['button', 'carousel']).optional(),
	body: z.strictObject({ text: z.string().optional() }).optional(),
	action: z
		.strictObject({
			buttons: z
				.array(
					z.strictObject({
						type: z.enum(['reply']).optional(),
						to_chain_id: z.string().optional(),
						reply: z.strictObject({ title: z.string().optional() }).optional(),
					}),
				)
				.optional(),
			cards: z
				.array(
					z.strictObject({
						type: z.enum(['cta_url', 'button']).optional(),
						header: z
							.strictObject({
								type: z.enum(['image']).optional(),
								image: z
									.strictObject({ link: z.string().optional() })
									.optional(),
							})
							.optional(),
						body: z.strictObject({ text: z.string().optional() }).optional(),
						action: z.record(z.string(), z.json()).optional(),
					}),
				)
				.optional(),
		})
		.optional(),
});
const inputWhatsappTemplateComponentParameter = z.strictObject({
	type: z.enum([
		'text',
		'image',
		'document',
		'video',
		'payload',
		'action',
		'coupon_code',
	]),
	text: z.string().optional(),
	parameter_name: z.string().optional(),
	image: z.strictObject({ link: z.string() }).optional(),
	document: z
		.strictObject({ link: z.string(), filename: z.string().optional() })
		.optional(),
	video: z.strictObject({ link: z.string() }).optional(),
	payload: z.strictObject({ to_chain_id: z.string().optional() }).optional(),
	action: z.record(z.string(), z.json()).optional(),
	coupon_code: z.string().optional(),
});
const inputWhatsappTemplateComponent = z.strictObject({
	type: z.string(),
	sub_type: z.string().optional(),
	index: z.int().optional(),
	parameters: z.array(inputWhatsappTemplateComponentParameter).optional(),
});
const inputWhatsappWaTemplateInput = z.strictObject({
	name: z.string(),
	language: z.strictObject({ code: z.string() }),
	components: z.array(inputWhatsappTemplateComponent).optional(),
});
const outputWhatsappBooleanResponse = z.object({
	success: z.boolean(),
	data: z.boolean(),
});
const inputWhatsappContactVariableInput = z.strictObject({
	variable_id: z.string().optional(),
	variable_name: z.string().min(1).max(255).optional(),
	variable_value: inputWhatsappVariableValue,
});
const outputWhatsappIntegerResponse = z.object({
	success: z.boolean(),
	data: z.number().refine(Number.isInteger),
});
const outputWhatsappNullableDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string().nullable(),
});
const outputWhatsappDateTimeResponse = z.object({
	success: z.boolean(),
	data: z.string(),
});
const outputWhatsappOperatorNote = z
	.object({
		_id: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		bot_id: z.string().optional(),
		contact_id: z.string().optional(),
		text: z.string().optional(),
		channel_data: z
			.object({
				message: z
					.object({ type: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		sent_by: outputWhatsappMessageSender.optional(),
		edited_by: outputWhatsappMessageSender.optional(),
		edited_at: z.string().nullable().optional(),
		direction: z.number().refine(Number.isInteger).optional(),
		type: z.string().optional(),
		channel: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappOperatorNoteList = z
	.object({ list: z.array(outputWhatsappOperatorNote).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappOperatorNoteListResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappOperatorNoteList,
});
const outputWhatsappOperatorNoteResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappOperatorNote,
});
const outputWhatsappMessageCount = z
	.object({ count: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappMessageCountResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappMessageCount,
});
const outputWhatsappFlow = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		triggers: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						type: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		errors: z.array(z.record(z.string(), z.json())).nullable().optional(),
		start_chains: z.array(z.string()).nullable().optional(),
		start_repeat_chains: z.array(z.string()).nullable().optional(),
		is_public: z.boolean().optional(),
		is_public_can_copy: z.boolean().optional(),
		folder_id: z.string().nullable().optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappFlowListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputWhatsappFlow),
});
const inputWhatsappExternalData = z.record(z.string(), z.json());
const outputWhatsappTriggerExecution = z
	.object({
		type: z
			.enum([
				'seconds',
				'minutes',
				'hours',
				'days',
				'days_time',
				'date',
				'time',
				'days_of_week',
				'$variable',
			])
			.optional(),
		value: z.number().refine(Number.isInteger).optional(),
		interval: z.number().refine(Number.isInteger).optional(),
		units: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappTrigger = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		flow_id: z.string().nullable().optional(),
		name: z.string().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		keywords: z.array(z.string()).optional(),
		keywords_search_type: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		execution: outputWhatsappTriggerExecution.optional(),
		a360_event: z
			.object({ uuid: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		pixel: z
			.object({
				project_id: z.string().optional(),
				event_id: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		crm_subscription: z
			.object({
				crm_plan_id: z.number().refine(Number.isInteger).optional(),
				event_type: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappTriggerListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputWhatsappTrigger),
});
const outputWhatsappBot = z
	.object({
		id: z.string().optional(),
		channel: z.string().optional(),
		name: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		channel_data: z
			.object({
				phone: z.number().refine(Number.isInteger).optional(),
				name: z.string().optional(),
				about: z.string().optional(),
				photo: z.string().optional(),
				business_profile: z
					.object({
						address: z.string().optional(),
						description: z.string().optional(),
						email: z.string().optional(),
						vertical: z.string().optional(),
						websites: z.array(z.string()).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				compliance_info: z.record(z.string(), z.json()).nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		inbox: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				unread: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		variables: z
			.array(
				z
					.object({
						id: z.string().optional(),
						name: z.string().optional(),
						value_type: z.number().refine(Number.isInteger).optional(),
						value: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		settings: z
			.object({
				two_step_verification_enabled: z.boolean().optional(),
				disable_trigger_hints: z.boolean().optional(),
				create_contacts_in_crm: z.boolean().optional(),
				pause_automation_minutes: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				save_incoming_attachments_to_storage: z.boolean().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		mm_lite: z
			.object({
				onboard_status: z.string().optional(),
				api_status: z.string().optional(),
				data: z.record(z.string(), z.json()).nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		statistics: z
			.object({
				total_subscribers: z.number().refine(Number.isInteger).optional(),
				subscribed: z.number().refine(Number.isInteger).optional(),
				messages_incoming: z.number().refine(Number.isInteger).optional(),
				messages_outgoing: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappBotListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputWhatsappBot),
});
const outputWhatsappBotStatistics = z
	.object({
		subscribed_total_count: z.number().refine(Number.isInteger).optional(),
		subscribed_active_count: z.number().refine(Number.isInteger).optional(),
		outgoing_messages_total_count: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappBotStatisticsResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappBotStatistics,
});
const outputWhatsappChat = z
	.object({
		contact: outputWhatsappContact.optional(),
		inbox_last_message: z.union([outputWhatsappMessage, z.null()]).optional(),
		inbox_unread: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappChatPageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputWhatsappChat),
	links: outputWhatsappPaginationLinks.optional(),
	meta: outputWhatsappPaginationMeta,
});
const outputWhatsappMessagePageResponse = z.object({
	success: z.boolean(),
	data: z.array(outputWhatsappMessage),
	links: outputWhatsappPaginationLinks.optional(),
	meta: outputWhatsappPaginationMeta,
});
const outputWhatsappVariable = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		type: z.number().refine(Number.isInteger).optional(),
		value_type: z.number().refine(Number.isInteger).optional(),
		status: z.number().refine(Number.isInteger).optional(),
		mapping: z
			.object({
				crm: z
					.object({
						attribute_id: z.number().refine(Number.isInteger).optional(),
						is_attribute_required: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable()
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappVariableListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputWhatsappVariable),
});
const outputWhatsappCampaignButtonStats = z
	.object({
		id: z.string().optional(),
		title: z.string().optional(),
		clicks: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappCampaignRecipient = z
	.object({
		_id: z.string().optional(),
		contact: z
			.object({
				id: z.string().optional(),
				full_name: z.string().nullable().optional(),
				phone: z.number().refine(Number.isInteger).nullable().optional(),
				photo: z.null().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		campaign_id: z.string().optional(),
		sent: z.boolean().optional(),
		activity: z.boolean().optional(),
		clicked: z.boolean().optional(),
		delivered: z.boolean().optional(),
		opened: z.boolean().optional(),
		buttons: z.array(outputWhatsappCampaignButtonStats).optional(),
		partial_rejected: z.boolean().optional(),
		rejected: z.boolean().optional(),
		errors: z.array(z.record(z.string(), z.json())).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappCampaignRecipientsPage = z
	.object({
		list: z.array(outputWhatsappCampaignRecipient).optional(),
		sort: z.record(z.string(), z.enum(['asc', 'desc'])).optional(),
		total: z.number().refine(Number.isInteger).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		skip: z.number().refine(Number.isInteger).optional(),
		page: z.number().refine(Number.isInteger).optional(),
		last_page: z.number().refine(Number.isInteger).optional(),
		search_after: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappCampaignRecipientsResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappCampaignRecipientsPage,
});
const outputWhatsappCampaignMessage = z
	.object({ type: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappCampaignReport = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		status: z.number().refine(Number.isInteger).optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		stats: z
			.object({
				messages: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				recipients: z
					.object({
						all: z.number().refine(Number.isInteger).optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						partial_rejected: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
						activity: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				buttons: z.array(outputWhatsappCampaignButtonStats).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		messages: z.array(outputWhatsappCampaignMessage).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappCampaignReportResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappCampaignReport,
});
const inputWhatsappCampaignFilter = z.strictObject({
	type: z.string().optional(),
	expressions: z
		.array(
			z.strictObject({
				type: z.string().optional(),
				expressions: z
					.array(
						z.strictObject({
							operator: z.string().optional(),
							field: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
});
const outputWhatsappCampaign = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		title: z.string().optional(),
		send_at: z.string().optional(),
		messages: z.array(outputWhatsappCampaignMessage).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappCampaignResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappCampaign,
});
const outputWhatsappAccountTariff = z
	.object({
		code: z.string().optional(),
		branding: z.boolean().optional(),
		max_bots: z.number().refine(Number.isInteger).optional(),
		max_contacts: z.number().refine(Number.isInteger).optional(),
		max_messages: z.number().refine(Number.isInteger).optional(),
		max_tags: z.number().refine(Number.isInteger).optional(),
		max_variables: z.number().refine(Number.isInteger).optional(),
		max_rss: z.number().refine(Number.isInteger).optional(),
		max_ai_tokens: z.number().refine(Number.isInteger).optional(),
		max_crm_operators: z.number().refine(Number.isInteger).optional(),
		max_ai_agents: z.number().refine(Number.isInteger).optional(),
		max_storage_size: z.number().refine(Number.isInteger).optional(),
		is_exceeded: z.boolean().optional(),
		is_expired: z.boolean().optional(),
		expired_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappAccountStatistics = z
	.object({
		messages: z.number().refine(Number.isInteger).optional(),
		bots: z.number().refine(Number.isInteger).optional(),
		contacts: z.number().refine(Number.isInteger).optional(),
		variables: z.number().refine(Number.isInteger).optional(),
		active_count_by_last_month: z.number().refine(Number.isInteger).optional(),
		active_count_by_current_tariff_period: z
			.number()
			.refine(Number.isInteger)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappAccount = z
	.object({
		tariff: outputWhatsappAccountTariff.optional(),
		statistics: outputWhatsappAccountStatistics.optional(),
		free_conversations: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappAccountResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappAccount,
});
const outputWhatsappTemplate = z
	.object({
		id: z.string().optional(),
		bot_id: z.string().optional(),
		name: z.string().optional(),
		language: z.string().optional(),
		namespace: z.string().optional(),
		content: z.string().nullable().optional(),
		category: z.string().optional(),
		sub_category: z.string().nullable().optional(),
		previous_category: z.string().nullable().optional(),
		correct_category: z.string().nullable().optional(),
		components: z.array(z.record(z.string(), z.json())).optional(),
		status: z.string().optional(),
		rejected_reason: z.string().nullable().optional(),
		message_send_ttl_seconds: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappTemplateListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputWhatsappTemplate),
});
const outputWhatsappTemplateResponse = z.object({
	success: z.boolean(),
	data: outputWhatsappTemplate,
});
const outputWhatsappTag = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		count: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWhatsappTagListResponse = z.object({
	success: z.boolean(),
	data: z.array(outputWhatsappTag),
});
const batch0 = {
	'a360.autorespondersConversions': operation(
		'a360.autorespondersConversions',
		'GET',
		'/a360/autoresponders/{id}/conversions',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360AutoresponderConversionsResponse,
		'Get automation conversion stats',
		'read',
	),
	'a360.autorespondersConversionsAll': operation(
		'a360.autorespondersConversionsAll',
		'GET',
		'/a360/autoresponders/{id}/conversions/list/all',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().min(0).optional(),
		}),
		outputA360ConversionList,
		'List all conversions',
		'read',
	),
	'a360.autorespondersConversionsGoal': operation(
		'a360.autorespondersConversionsGoal',
		'GET',
		'/a360/autoresponders/{id}/conversions/list/goal/{goalId}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			goalId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().min(0).optional(),
		}),
		outputA360ConversionList,
		'List conversions for a specific goal',
		'read',
	),
	'a360.autorespondersConversionsGoals': operation(
		'a360.autorespondersConversionsGoals',
		'GET',
		'/a360/autoresponders/{id}/conversions/list/goal',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().min(0).optional(),
		}),
		outputA360ConversionList,
		'List all goal conversions',
		'read',
	),
	'a360.autorespondersConversionsGroupStatFiltered': operation(
		'a360.autorespondersConversionsGroupStatFiltered',
		'GET',
		'/a360/autoresponders/{id}/conversions/group-stat-filtered',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360AutoresponderConversionsFilteredResponse,
		'Get conversion stats filtered by date range',
		'read',
	),
	'a360.autorespondersConversionsMainTrigger': operation(
		'a360.autorespondersConversionsMainTrigger',
		'GET',
		'/a360/autoresponders/{id}/conversions/list/maintrigger',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().min(0).optional(),
		}),
		outputA360ConversionList,
		'List main trigger conversions',
		'read',
	),
	'a360.autorespondersGroupStatFiltered': operation(
		'a360.autorespondersGroupStatFiltered',
		'GET',
		'/a360/autoresponders/{id}/group-stat-filtered',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360AutoresponderOverview,
		'Get automation stats filtered by date range',
		'read',
	),
	'a360.autorespondersIndex': operation(
		'a360.autorespondersIndex',
		'GET',
		'/a360/autoresponders/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360AutoresponderOverview,
		'Get statistics about an automation flow',
		'read',
	),
	'a360.autorespondersList': operation(
		'a360.autorespondersList',
		'GET',
		'/a360/autoresponders/list',
		z.strictObject({
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		outputA360AutorespondersListResponse,
		'List all automations',
		'read',
	),
	'a360.autorespondersTotalStats': operation(
		'a360.autorespondersTotalStats',
		'GET',
		'/a360/autoresponders/{id}/total-stats',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			flow_type: z
				.enum([
					'maintrigger',
					'email',
					'push',
					'sms',
					'filter',
					'action',
					'goal',
					'trigger',
					'viber',
					'pause',
					'messenger',
				])
				.optional(),
			deleted: z.enum(['1']).optional(),
		}),
		outputA360AutoresponderTotalStats,
		'Get total automation stats',
		'read',
	),
	'a360.conversionsAllGroupStatFiltered': operation(
		'a360.conversionsAllGroupStatFiltered',
		'GET',
		'/a360/autoresponders/{id}/conversions/list/all/group-stat-filtered',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360ConversionList,
		'Get all conversions filtered by date range',
		'read',
	),
	'a360.conversionsGoalGroupStatFiltered': operation(
		'a360.conversionsGoalGroupStatFiltered',
		'GET',
		'/a360/autoresponders/{id}/conversions/list/goal/{goalId}/group-stat-filtered',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			goalId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360ConversionList,
		'Get specific goal conversions filtered by date range',
		'read',
	),
	'a360.conversionsGoalsGroupStatFiltered': operation(
		'a360.conversionsGoalsGroupStatFiltered',
		'GET',
		'/a360/autoresponders/{id}/conversions/list/goals/group-stat-filtered',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360ConversionList,
		'Get all goals conversions filtered by date range',
		'read',
	),
	'a360.conversionsMainTriggerGroupStatFiltered': operation(
		'a360.conversionsMainTriggerGroupStatFiltered',
		'GET',
		'/a360/autoresponders/{id}/conversions/list/maintrigger/group-stat-filtered',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360ConversionList,
		'Get main trigger conversions filtered by date range',
		'read',
	),
	'a360.eventsDeleteLog': operation(
		'a360.eventsDeleteLog',
		'POST',
		'/a360/events/delete-log',
		z.strictObject({
			body: z.strictObject({
				event_id: z.string().optional(),
				email: z.email().optional(),
				phone: z.string().optional(),
				external_id: z.string().optional(),
			}),
		}),
		outputA360SuccessBody,
		'Delete event log entries',
		'destructive',
	),
	'a360.statsActionGroupStat': operation(
		'a360.statsActionGroupStat',
		'GET',
		'/a360/stats/action/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360SimpleOperatorGroupStatResponse,
		'Get action operator summary stats',
		'read',
	),
	'a360.statsActionGroupStatFiltered': operation(
		'a360.statsActionGroupStatFiltered',
		'GET',
		'/a360/stats/action/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360SimpleOperatorGroupStatFilteredResponse,
		'Get action stats filtered by date range',
		'read',
	),
	'a360.statsEmailAddresses': operation(
		'a360.statsEmailAddresses',
		'GET',
		'/a360/stats/email/{elementId}/addresses',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1),
			offset: z.int().min(0),
			sortDirection: z.enum(['asc', 'desc']).optional(),
			sortField: z.string().optional(),
			filter: z.string().optional(),
		}),
		outputA360PaginatedEmailStatList,
		'Get per-email stat records',
		'read',
	),
	'a360.statsEmailGroupStat': operation(
		'a360.statsEmailGroupStat',
		'GET',
		'/a360/stats/email/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			'emails[]': z.array(z.email()).optional(),
			sent_date_from: z.string().optional(),
			sent_date_to: z.string().optional(),
		}),
		outputA360EmailGroupStatResponse,
		'Get email summary stats',
		'read',
	),
	'a360.statsEmailGroupStatFiltered': operation(
		'a360.statsEmailGroupStatFiltered',
		'GET',
		'/a360/stats/email/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360EmailGroupStatFilteredResponse,
		'Get email stats filtered by date range',
		'read',
	),
	'a360.statsFilterGroupStat': operation(
		'a360.statsFilterGroupStat',
		'GET',
		'/a360/stats/filter/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360FilterGroupStatResponse,
		'Get filter operator summary stats',
		'read',
	),
	'a360.statsFilterGroupStatFiltered': operation(
		'a360.statsFilterGroupStatFiltered',
		'GET',
		'/a360/stats/filter/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360FilterGroupStatFilteredResponse,
		'Get filter stats filtered by date range',
		'read',
	),
	'a360.statsFlowOperatorAddresses': operation(
		'a360.statsFlowOperatorAddresses',
		'GET',
		'/a360/stats/flow-operator/{elementId}/addresses',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1),
			offset: z.int().min(0),
			filter: z.string().optional(),
			sortField: z.enum(['event_id', 'execution_date']).optional(),
			sortDirection: z.enum(['asc', 'desc']).optional(),
		}),
		outputA360PaginatedFlowOperatorList,
		'Get per-contact flow operator stat records',
		'read',
	),
	'a360.statsGoalGroupStat': operation(
		'a360.statsGoalGroupStat',
		'GET',
		'/a360/stats/goal/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360SimpleOperatorGroupStatResponse,
		'Get goal operator summary stats',
		'read',
	),
	'a360.statsGoalGroupStatFiltered': operation(
		'a360.statsGoalGroupStatFiltered',
		'GET',
		'/a360/stats/goal/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360SimpleOperatorGroupStatFilteredResponse,
		'Get goal stats filtered by date range',
		'read',
	),
	'a360.statsMainTriggerAddresses': operation(
		'a360.statsMainTriggerAddresses',
		'GET',
		'/a360/stats/main-trigger/{elementId}/addresses',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1),
			offset: z.int().min(0),
			sortDirection: z.enum(['asc', 'desc']).optional(),
			sortField: z.string().optional(),
		}),
		outputA360PaginatedTriggerList,
		'Get subscriber list (paginated)',
		'read',
	),
	'a360.statsMainTriggerGroupStat': operation(
		'a360.statsMainTriggerGroupStat',
		'GET',
		'/a360/stats/main-trigger/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360MainTriggerGroupStatResponse,
		'Get main trigger group stats',
		'read',
	),
	'a360.statsMainTriggerGroupStatFiltered': operation(
		'a360.statsMainTriggerGroupStatFiltered',
		'GET',
		'/a360/stats/main-trigger/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360MainTriggerGroupStatFilteredResponse,
		'Get main trigger group stats (date filtered)',
		'read',
	),
	'a360.statsMessengerAddresses': operation(
		'a360.statsMessengerAddresses',
		'GET',
		'/a360/stats/messenger/{elementId}/addresses',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1),
			offset: z.int().min(0),
			filter: z.string().optional(),
		}),
		outputA360PaginatedMessengerStatList,
		'Get per-contact messenger stat records',
		'read',
	),
	'a360.statsMessengerGroupStat': operation(
		'a360.statsMessengerGroupStat',
		'GET',
		'/a360/stats/messenger/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360MessengerGroupStatResponse,
		'Get messenger summary stats',
		'read',
	),
	'a360.statsMessengerGroupStatFiltered': operation(
		'a360.statsMessengerGroupStatFiltered',
		'GET',
		'/a360/stats/messenger/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360MessengerGroupStatFilteredResponse,
		'Get messenger stats filtered by date range',
		'read',
	),
	'a360.statsPauseAddresses': operation(
		'a360.statsPauseAddresses',
		'GET',
		'/a360/stats/pause/{elementId}/addresses',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).max(101),
			offset: z.int().min(0),
			filter: z.string().optional(),
			sortField: z.enum(['execution_date']).optional(),
			sortDirection: z.enum(['asc', 'desc']).optional(),
		}),
		outputA360PaginatedPauseAddressList,
		'Get contacts that passed the pause',
		'read',
	),
	'a360.statsPauseGroupStat': operation(
		'a360.statsPauseGroupStat',
		'GET',
		'/a360/stats/pause/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360SimpleOperatorGroupStatResponse,
		'Get pause operator summary stats',
		'read',
	),
	'a360.statsPauseGroupStatFiltered': operation(
		'a360.statsPauseGroupStatFiltered',
		'GET',
		'/a360/stats/pause/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360SimpleOperatorGroupStatFilteredResponse,
		'Get pause stats filtered by date range',
		'read',
	),
	'a360.statsPushAddresses': operation(
		'a360.statsPushAddresses',
		'GET',
		'/a360/stats/push/{elementId}/addresses',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1),
			offset: z.int().min(0),
			sortDirection: z.enum(['asc', 'desc']).optional(),
			sortField: z.string().optional(),
		}),
		outputA360PaginatedPushStatList,
		'Get per-contact push stat records',
		'read',
	),
	'a360.statsPushGroupStat': operation(
		'a360.statsPushGroupStat',
		'GET',
		'/a360/stats/push/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360PushGroupStatResponse,
		'Get push summary stats',
		'read',
	),
	'a360.statsPushGroupStatFiltered': operation(
		'a360.statsPushGroupStatFiltered',
		'GET',
		'/a360/stats/push/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360PushGroupStatFilteredResponse,
		'Get push stats filtered by date range',
		'read',
	),
	'a360.statsSmsAddresses': operation(
		'a360.statsSmsAddresses',
		'GET',
		'/a360/stats/sms/{elementId}/addresses',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1),
			offset: z.int().min(0),
			sortDirection: z.enum(['asc', 'desc']).optional(),
			sortField: z.string().optional(),
			filter: z.string().optional(),
		}),
		outputA360PaginatedSmsStatList,
		'Get per-contact SMS stat records',
		'read',
	),
	'a360.statsSmsGroupStat': operation(
		'a360.statsSmsGroupStat',
		'GET',
		'/a360/stats/sms/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360SmsGroupStatResponse,
		'Get SMS summary stats',
		'read',
	),
	'a360.statsSmsGroupStatFiltered': operation(
		'a360.statsSmsGroupStatFiltered',
		'GET',
		'/a360/stats/sms/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360SmsGroupStatFilteredResponse,
		'Get SMS stats filtered by date range',
		'read',
	),
};
const batch40 = {
	'a360.statsTriggerGroupStat': operation(
		'a360.statsTriggerGroupStat',
		'GET',
		'/a360/stats/trigger/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360ConditionGroupStatResponse,
		'Get condition element summary stats',
		'read',
	),
	'a360.statsTriggerGroupStatFiltered': operation(
		'a360.statsTriggerGroupStatFiltered',
		'GET',
		'/a360/stats/trigger/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360ConditionGroupStatFilteredResponse,
		'Get condition element stats filtered by date range',
		'read',
	),
	'a360.statsViberAddresses': operation(
		'a360.statsViberAddresses',
		'GET',
		'/a360/stats/viber/{elementId}/addresses',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1),
			offset: z.int().min(0),
			sortDirection: z.enum(['asc', 'desc']).optional(),
			sortField: z.string().optional(),
		}),
		outputA360PaginatedViberStatList,
		'Get per-contact Viber stat records',
		'read',
	),
	'a360.statsViberGroupStat': operation(
		'a360.statsViberGroupStat',
		'GET',
		'/a360/stats/viber/{elementId}/group-stat',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputA360ViberGroupStatResponse,
		'Get Viber summary stats',
		'read',
	),
	'a360.statsViberGroupStatFiltered': operation(
		'a360.statsViberGroupStatFiltered',
		'GET',
		'/a360/stats/viber/{elementId}/group-stat-filtered',
		z.strictObject({
			elementId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filter: z.string(),
			limit: z.int().min(1),
			offset: z.int().min(0),
		}),
		outputA360ViberGroupStatFilteredResponse,
		'Get Viber stats filtered by date range',
		'read',
	),
	'bridge.assignContactOperator': operation(
		'bridge.assignContactOperator',
		'POST',
		'/bridge/contacts/operators/assign',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				operator_id: z.int().min(1),
			}),
		}),
		outputBridgeBooleanResponse,
		'Assign a responsible operator to the chat.',
		'write',
	),
	'bridge.assignContactOperatorGroup': operation(
		'bridge.assignContactOperatorGroup',
		'POST',
		'/bridge/contacts/operators/assignGroup',
		z.strictObject({
			body: z.strictObject({ contact_id: z.string(), group_id: z.string() }),
		}),
		outputBridgeBooleanResponse,
		'Assign an operator group to the chat.',
		'write',
	),
	'bridge.closeContactChat': operation(
		'bridge.closeContactChat',
		'POST',
		'/bridge/contacts/closeChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputBridgeBooleanResponse,
		'Close chat for a contact',
		'write',
	),
	'bridge.createBot': operation(
		'bridge.createBot',
		'POST',
		'/bridge/bots/create',
		z.strictObject({
			body: z.strictObject({
				internal_id: z.string().min(3).max(256),
				name: z.string().min(3).max(128),
				service: z.int(),
				avatar: z.string().nullable().optional(),
			}),
		}),
		outputBridgeBotResponse,
		'Create the bot',
		'write',
	),
	'bridge.createContactNote': operation(
		'bridge.createContactNote',
		'POST',
		'/bridge/contacts/createNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
			}),
		}),
		outputBridgeOperatorNoteResponse,
		'Send an operator note',
		'write',
	),
	'bridge.createTestBot': operation(
		'bridge.createTestBot',
		'POST',
		'/bridge/bots/create-test',
		z.strictObject({ body: inputBridgeTestBotInput }),
		outputBridgeBotResponse,
		'Create test bot',
		'destructive',
	),
	'bridge.deleteContact': operation(
		'bridge.deleteContact',
		'POST',
		'/bridge/contacts/delete',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputBridgeBooleanResponse,
		'Delete contact',
		'destructive',
	),
	'bridge.deleteContactNote': operation(
		'bridge.deleteContactNote',
		'POST',
		'/bridge/contacts/deleteNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				note_id: z.string(),
			}),
		}),
		outputBridgeOperatorNoteResponse,
		'Delete operator note',
		'destructive',
	),
	'bridge.deleteContactPauseAutomation': operation(
		'bridge.deleteContactPauseAutomation',
		'POST',
		'/bridge/contacts/deletePauseAutomation',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputBridgeBooleanResponse,
		'Resume autoflows for a contact',
		'destructive',
	),
	'bridge.deleteContactTag': operation(
		'bridge.deleteContactTag',
		'POST',
		'/bridge/contacts/deleteTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tag: z.string().min(1).max(32),
			}),
		}),
		outputBridgeIntegerResponse,
		'Remove a tag from a contact',
		'destructive',
	),
	'bridge.deleteContactVariable': operation(
		'bridge.deleteContactVariable',
		'POST',
		'/bridge/contacts/deleteVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variable_ids: z.array(z.string()).max(100).optional(),
				variable_names: z.array(z.string().max(255)).max(100).optional(),
			}),
		}),
		outputBridgeBooleanResponse,
		'Delete a variable from the selected contact',
		'destructive',
	),
	'bridge.disableContact': operation(
		'bridge.disableContact',
		'POST',
		'/bridge/contacts/disable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputBridgeBooleanResponse,
		'Disable contact',
		'write',
	),
	'bridge.enableContact': operation(
		'bridge.enableContact',
		'POST',
		'/bridge/contacts/enable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputBridgeBooleanResponse,
		'Enable contact',
		'write',
	),
	'bridge.getAccount': operation(
		'bridge.getAccount',
		'GET',
		'/bridge/account',
		z.strictObject({}),
		outputBridgeAccountResponse,
		'Get account info',
		'read',
	),
	'bridge.getBots': operation(
		'bridge.getBots',
		'GET',
		'/bridge/bots',
		z.strictObject({
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputBridgeBotListResponse,
		'Get a list of connected bots',
		'read',
	),
	'bridge.getCampaignRecipients': operation(
		'bridge.getCampaignRecipients',
		'GET',
		'/bridge/campaigns/recipients',
		z.strictObject({
			id: z.string(),
			order: z.enum(['asc', 'desc']).optional(),
			search_after: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputBridgeCampaignRecipientsResponse,
		'Get campaign recipients',
		'read',
	),
	'bridge.getCampaignReport': operation(
		'bridge.getCampaignReport',
		'GET',
		'/bridge/campaigns/report',
		z.strictObject({ id: z.string() }),
		outputBridgeCampaignReportResponse,
		'Get campaign report',
		'read',
	),
	'bridge.getChatMessages': operation(
		'bridge.getChatMessages',
		'GET',
		'/bridge/chats/messages',
		z.strictObject({
			contact_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
			search_after: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		outputBridgeMessageDocumentPageResponse,
		'Get a list of messages',
		'read',
	),
	'bridge.getChats': operation(
		'bridge.getChats',
		'GET',
		'/bridge/chats',
		z.strictObject({
			bot_id: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputBridgeChatsResponse,
		'Get a list of chats',
		'read',
	),
	'bridge.getContact': operation(
		'bridge.getContact',
		'GET',
		'/bridge/contacts/get',
		z.strictObject({ id: z.string() }),
		outputBridgeContactResponse,
		'Get contact info via a contact ID',
		'read',
	),
	'bridge.getContactNotes': operation(
		'bridge.getContactNotes',
		'GET',
		'/bridge/contacts/notes',
		z.strictObject({ bot_id: z.string(), contact_id: z.string() }),
		outputBridgeOperatorNoteListResponse,
		"Get a list of contact's operator notes",
		'read',
	),
	'bridge.getContactPauseAutomation': operation(
		'bridge.getContactPauseAutomation',
		'GET',
		'/bridge/contacts/getPauseAutomation',
		z.strictObject({ contact_id: z.string() }),
		outputBridgeNullableDateTimeResponse,
		'Get remaining time for automation pause',
		'read',
	),
	'bridge.getContacts': operation(
		'bridge.getContacts',
		'GET',
		'/bridge/contacts',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputBridgeContactPageResponse,
		'Get a list of contacts',
		'read',
	),
	'bridge.getFlows': operation(
		'bridge.getFlows',
		'GET',
		'/bridge/flows',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputBridgeFlowListResponse,
		'Get a list of flows',
		'read',
	),
	'bridge.getOpenedChatsCount': operation(
		'bridge.getOpenedChatsCount',
		'GET',
		'/bridge/bots/openedChatsCount',
		z.strictObject({}),
		outputBridgeChatCountResponse,
		'Get the number of opened chats',
		'read',
	),
	'bridge.getTags': operation(
		'bridge.getTags',
		'GET',
		'/bridge/tags',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputBridgeTagListResponse,
		'Get a list of tags',
		'read',
	),
	'bridge.getTriggers': operation(
		'bridge.getTriggers',
		'GET',
		'/bridge/triggers',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputBridgeTriggerListResponse,
		'Get a list of triggers',
		'read',
	),
	'bridge.getVariables': operation(
		'bridge.getVariables',
		'GET',
		'/bridge/variables',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputBridgeVariableListResponse,
		'Get a list of variables',
		'read',
	),
	'bridge.markContactMessagesRead': operation(
		'bridge.markContactMessagesRead',
		'PUT',
		'/bridge/contacts/mark-read',
		z.strictObject({ contact_id: z.string() }),
		outputBridgeMessageCountResponse,
		'Mark messages as read',
		'write',
	),
	'bridge.openContactChat': operation(
		'bridge.openContactChat',
		'POST',
		'/bridge/contacts/openChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputBridgeBooleanResponse,
		'Open chat for a contact',
		'write',
	),
	'bridge.runFlow': operation(
		'bridge.runFlow',
		'POST',
		'/bridge/flows/run',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				flow_id: z.string(),
				external_data: inputBridgeExternalData.optional(),
				start_block_id: z.string().nullable().optional(),
			}),
		}),
		outputBridgeBooleanResponse,
		'Run a flow by its ID',
		'destructive',
	),
	'bridge.runFlowByTrigger': operation(
		'bridge.runFlowByTrigger',
		'POST',
		'/bridge/flows/runByTrigger',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				trigger_keyword: z.string().min(1).max(128),
				external_data: inputBridgeExternalData.optional(),
			}),
		}),
		outputBridgeBooleanResponse,
		'Run a flow by trigger keywords',
		'destructive',
	),
	'bridge.sendCampaign': operation(
		'bridge.sendCampaign',
		'POST',
		'/bridge/campaigns/send',
		z.strictObject({
			body: z.strictObject({
				title: z.string().min(1),
				bot_id: z.string(),
				send_at: z.string().optional(),
				messages: z.array(inputBridgeCommonMessage).min(1),
				filter: inputBridgeCampaignFilter.optional(),
			}),
		}),
		outputBridgeCampaignResponse,
		'Send campaign',
		'destructive',
	),
	'bridge.sendMessage': operation(
		'bridge.sendMessage',
		'POST',
		'/bridge/contacts/send',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				message: inputBridgeCommonMessage,
			}),
		}),
		outputBridgeMessageDocumentResponse,
		'Send a message to a contact',
		'destructive',
	),
	'bridge.sendMessageByPhone': operation(
		'bridge.sendMessageByPhone',
		'POST',
		'/bridge/contacts/send-by-phone',
		z.strictObject({
			body: z.strictObject({
				bot_id: z.string(),
				phone: z.string(),
				message: inputBridgeCommonMessage,
			}),
		}),
		outputBridgeMessageDocumentResponse,
		'Send a message to a contact by phone number',
		'destructive',
	),
};
const batch80 = {
	'bridge.sendMessageByUsername': operation(
		'bridge.sendMessageByUsername',
		'POST',
		'/bridge/contacts/send-by-username',
		z.strictObject({
			body: z.strictObject({
				bot_id: z.string(),
				username: z.string().min(3).max(255),
				message: inputBridgeCommonMessage,
			}),
		}),
		outputBridgeMessageDocumentResponse,
		'Send a message to a contact by username',
		'destructive',
	),
	'bridge.setContactPauseAutomation': operation(
		'bridge.setContactPauseAutomation',
		'POST',
		'/bridge/contacts/setPauseAutomation',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				minutes: z.int().min(1).max(120).optional(),
			}),
		}),
		outputBridgeDateTimeResponse,
		'Pause autoflows for a contact',
		'write',
	),
	'bridge.setContactTags': operation(
		'bridge.setContactTags',
		'POST',
		'/bridge/contacts/setTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tags: z.array(z.string().min(1).max(32)).min(1).max(100),
			}),
		}),
		outputBridgeIntegerResponse,
		'Assign a tag to contact',
		'write',
	),
	'bridge.setContactVariable': operation(
		'bridge.setContactVariable',
		'POST',
		'/bridge/contacts/setVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variables: z.array(inputBridgeContactVariableInput).optional(),
			}),
		}),
		outputBridgeBooleanResponse,
		'Assign a variable to contact',
		'write',
	),
	'bridge.unassignContactOperator': operation(
		'bridge.unassignContactOperator',
		'POST',
		'/bridge/contacts/operators/unAssign',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputBridgeBooleanResponse,
		'Unassign responsible operators for the chat.',
		'write',
	),
	'bridge.updateContactNote': operation(
		'bridge.updateContactNote',
		'POST',
		'/bridge/contacts/updateNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
				note_id: z.string(),
			}),
		}),
		outputBridgeOperatorNoteResponse,
		'Update operator note',
		'write',
	),
	'bridge.updateTestBot': operation(
		'bridge.updateTestBot',
		'PUT',
		'/bridge/bots/update-test',
		z.strictObject({ body: inputBridgeTestBotUpdateInput }),
		outputBridgeBotResponse,
		'Update test bot',
		'destructive',
	),
	'bulkEmail.activateSender': operation(
		'bulkEmail.activateSender',
		'POST',
		'/senders/{email}/code',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ code: z.string() }),
		}),
		outputBulkemailSenderActivationResponse,
		'Activate a sender',
		'destructive',
	),
	'bulkEmail.addEmailsToMailingList': operation(
		'bulkEmail.addEmailsToMailingList',
		'POST',
		'/addressbooks/{id}/emails',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.union([
				inputBulkemailAddEmailsSingleOptIn,
				inputBulkemailAddEmailsDoubleOptIn,
			]),
		}),
		outputBulkemailResultTrue,
		'Add emails to a mailing list',
		'destructive',
	),
	'bulkEmail.addSender': operation(
		'bulkEmail.addSender',
		'POST',
		'/senders',
		z.strictObject({
			body: z.strictObject({ email: z.string(), name: z.string() }),
		}),
		outputBulkemailResultTrue,
		'Add a sender',
		'destructive',
	),
	'bulkEmail.addToBlacklist': operation(
		'bulkEmail.addToBlacklist',
		'POST',
		'/blacklist',
		z.strictObject({ body: inputBulkemailBlacklistAddRequest }),
		outputBulkemailResultTrue,
		'Add to blacklist',
		'destructive',
	),
	'bulkEmail.cancelCampaign': operation(
		'bulkEmail.cancelCampaign',
		'DELETE',
		'/campaigns/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputBulkemailResultTrue,
		'Cancel a campaign',
		'destructive',
	),
	'bulkEmail.createCampaign': operation(
		'bulkEmail.createCampaign',
		'POST',
		'/campaigns',
		z.strictObject({ body: inputBulkemailCampaignCreateRequest }),
		outputBulkemailCampaignCreateResponse,
		'Create a campaign',
		'destructive',
	),
	'bulkEmail.createMailingList': operation(
		'bulkEmail.createMailingList',
		'POST',
		'/addressbooks',
		z.strictObject({ body: z.strictObject({ bookName: z.string() }) }),
		z
			.object({ id: z.number().refine(Number.isInteger).optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Create a mailing list',
		'write',
	),
	'bulkEmail.createTag': operation(
		'bulkEmail.createTag',
		'POST',
		'/tags',
		z.strictObject({ body: inputBulkemailTagCreateRequest }),
		outputBulkemailTagQueueResponse,
		'Create a tag',
		'write',
	),
	'bulkEmail.createTemplate': operation(
		'bulkEmail.createTemplate',
		'POST',
		'/template',
		z.strictObject({
			body: z.strictObject({
				name: z.string().optional(),
				body: z.string(),
				lang: z.enum(['en', 'ru', 'ua', 'tr', 'es', 'pt']).optional(),
			}),
		}),
		z
			.object({
				result: z.boolean().optional(),
				real_id: z.number().refine(Number.isInteger).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Create a template',
		'write',
	),
	'bulkEmail.deleteEmailGlobally': operation(
		'bulkEmail.deleteEmailGlobally',
		'DELETE',
		'/emails/{email}',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputBulkemailResultTrue,
		'Delete email globally',
		'destructive',
	),
	'bulkEmail.deleteEmailsFromMailingList': operation(
		'bulkEmail.deleteEmailsFromMailingList',
		'DELETE',
		'/addressbooks/{id}/emails',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ emails: z.array(z.email()).max(100) }),
		}),
		outputBulkemailResultTrue,
		'Delete emails from a mailing list',
		'destructive',
	),
	'bulkEmail.deleteMailingList': operation(
		'bulkEmail.deleteMailingList',
		'DELETE',
		'/addressbooks/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputBulkemailResultTrue,
		'Delete a mailing list',
		'destructive',
	),
	'bulkEmail.deleteSender': operation(
		'bulkEmail.deleteSender',
		'DELETE',
		'/senders',
		z.strictObject({ body: z.strictObject({ email: z.string() }) }),
		outputBulkemailResultTrue,
		'Delete a sender',
		'destructive',
	),
	'bulkEmail.deleteTag': operation(
		'bulkEmail.deleteTag',
		'DELETE',
		'/tags/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputBulkemailTagQueueResponse,
		'Delete a tag',
		'destructive',
	),
	'bulkEmail.getBalance': operation(
		'bulkEmail.getBalance',
		'GET',
		'/balance',
		z.strictObject({}),
		outputBulkemailBalanceResponse,
		'Get balance',
		'read',
	),
	'bulkEmail.getBalanceByCurrency': operation(
		'bulkEmail.getBalanceByCurrency',
		'GET',
		'/balance/{currency}',
		z.strictObject({
			currency: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputBulkemailBalanceResponse,
		'Get balance by currency',
		'read',
	),
	'bulkEmail.getBlacklist': operation(
		'bulkEmail.getBlacklist',
		'GET',
		'/blacklist',
		z.strictObject({}),
		z.array(z.string()),
		'Get blacklist',
		'read',
	),
	'bulkEmail.getCampaignById': operation(
		'bulkEmail.getCampaignById',
		'GET',
		'/campaigns/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputBulkemailCampaignDetails,
		'Get campaign information',
		'read',
	),
	'bulkEmail.getCampaignCostByList': operation(
		'bulkEmail.getCampaignCostByList',
		'GET',
		'/addressbooks/{id}/cost',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputBulkemailCampaignCost,
		'Get campaign cost',
		'read',
	),
	'bulkEmail.getCampaignCountryStats': operation(
		'bulkEmail.getCampaignCountryStats',
		'GET',
		'/campaigns/{id}/countries',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.record(z.string(), z.number().refine(Number.isInteger)),
		'Get country statistics',
		'read',
	),
	'bulkEmail.getCampaignReferralStats': operation(
		'bulkEmail.getCampaignReferralStats',
		'GET',
		'/campaigns/{id}/referrals',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputBulkemailReferralStat),
		'Get referrals statistics',
		'read',
	),
	'bulkEmail.getCampaigns': operation(
		'bulkEmail.getCampaigns',
		'GET',
		'/campaigns',
		z.strictObject({
			limit: z.int().optional(),
			offset: z.int().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			status: z.array(z.int()).optional(),
			planed: z.boolean().optional(),
		}),
		z.array(outputBulkemailCampaignSummary),
		'Get a list of campaigns',
		'read',
	),
	'bulkEmail.getCampaignsByList': operation(
		'bulkEmail.getCampaignsByList',
		'GET',
		'/addressbooks/{id}/campaigns',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.array(outputBulkemailCampaignByListSummary),
		'Get campaigns by mailing list',
		'read',
	),
	'bulkEmail.getContactsByVariable': operation(
		'bulkEmail.getContactsByVariable',
		'GET',
		'/addressbooks/{id}/variables/{variableName}/{searchValue}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			variableName: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			searchValue: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputBulkemailEmailContactBasic),
		'Get contacts by variable',
		'read',
	),
	'bulkEmail.getDetailedBalance': operation(
		'bulkEmail.getDetailedBalance',
		'GET',
		'/user/balance/detail',
		z.strictObject({}),
		outputBulkemailDetailedBalanceResponse,
		'Get detailed balance',
		'read',
	),
	'bulkEmail.getEmailCampaignInfo': operation(
		'bulkEmail.getEmailCampaignInfo',
		'GET',
		'/campaigns/{id}/email/{email}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				sent_date: z.string().optional(),
				global_status: z.number().refine(Number.isInteger).optional(),
				global_status_explain: z.string().optional(),
				detail_status: z.number().refine(Number.isInteger).optional(),
				detail_status_explain: z.string().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get info for an email from a campaign',
		'read',
	),
	'bulkEmail.getEmailCampaignStats': operation(
		'bulkEmail.getEmailCampaignStats',
		'GET',
		'/emails/{email}/campaigns',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputBulkemailSubscriberStats,
		'Get email stats',
		'read',
	),
	'bulkEmail.getEmailDetails': operation(
		'bulkEmail.getEmailDetails',
		'GET',
		'/emails/{email}/details',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputBulkemailEmailDetails),
		'Get detailed info for an email',
		'read',
	),
	'bulkEmail.getEmailFromList': operation(
		'bulkEmail.getEmailFromList',
		'GET',
		'/addressbooks/{id}/emails/{email}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				email: z.string().optional(),
				abook_id: z.string().optional(),
				phone: z.string().optional(),
				status: z.number().refine(Number.isInteger).optional(),
				status_explain: z.string().optional(),
				variables: z
					.array(
						z
							.object({
								name: z.string().optional(),
								type: z.string().optional(),
								value: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get info for an email from a mailing list',
		'read',
	),
	'bulkEmail.getEmailInfo': operation(
		'bulkEmail.getEmailInfo',
		'GET',
		'/emails/{email}',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputBulkemailEmailAcrossBooks),
		'Get general info for an email',
		'read',
	),
	'bulkEmail.getEmailsFromMailingList': operation(
		'bulkEmail.getEmailsFromMailingList',
		'GET',
		'/addressbooks/{id}/emails',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().optional(),
			offset: z.int().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			active: z.boolean().optional(),
			not_active: z.boolean().optional(),
		}),
		z.array(outputBulkemailEmailContact),
		'Get a list of emails from a mailing list',
		'read',
	),
	'bulkEmail.getEmailsTotalCount': operation(
		'bulkEmail.getEmailsTotalCount',
		'GET',
		'/addressbooks/{id}/emails/total',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			active: z.boolean().optional(),
		}),
		z
			.object({ total: z.number().refine(Number.isInteger).optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get the total number of contacts',
		'read',
	),
	'bulkEmail.getMailingListById': operation(
		'bulkEmail.getMailingListById',
		'GET',
		'/addressbooks/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputBulkemailMailingList),
		'Get mailing list information',
		'read',
	),
};
const batch120 = {
	'bulkEmail.getMailingListVariables': operation(
		'bulkEmail.getMailingListVariables',
		'GET',
		'/addressbooks/{id}/variables',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputBulkemailVariableDefinition),
		'Get a list of variables for a mailing list',
		'read',
	),
	'bulkEmail.getMailingLists': operation(
		'bulkEmail.getMailingLists',
		'GET',
		'/addressbooks',
		z.strictObject({
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.array(outputBulkemailMailingList),
		'Get a list of mailing lists',
		'read',
	),
	'bulkEmail.getMultipleEmailsCampaignStats': operation(
		'bulkEmail.getMultipleEmailsCampaignStats',
		'POST',
		'/emails/campaigns',
		z.strictObject({ body: z.strictObject({ emails: z.array(z.string()) }) }),
		z.record(z.string(), outputBulkemailSubscriberStats),
		'Get stats for multiple emails',
		'read',
	),
	'bulkEmail.getMultipleEmailsInfo': operation(
		'bulkEmail.getMultipleEmailsInfo',
		'POST',
		'/emails',
		z.strictObject({ body: z.strictObject({ emails: z.array(z.string()) }) }),
		z.record(z.string(), z.array(outputBulkemailEmailInfoShort)),
		'Get info for multiple emails',
		'read',
	),
	'bulkEmail.getSenders': operation(
		'bulkEmail.getSenders',
		'GET',
		'/senders',
		z.strictObject({}),
		z.array(outputBulkemailSender),
		'Get a list of all senders',
		'read',
	),
	'bulkEmail.getTags': operation(
		'bulkEmail.getTags',
		'GET',
		'/tags',
		z.strictObject({}),
		outputBulkemailTagListResponse,
		'Get a list of tags',
		'read',
	),
	'bulkEmail.getTemplateById': operation(
		'bulkEmail.getTemplateById',
		'GET',
		'/template/{template_id}',
		z.strictObject({
			template_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			owner: z.enum(['me', 'sendpulse']).optional(),
			lang: z.string().optional(),
		}),
		outputBulkemailTemplateDetails,
		'Get information about a template',
		'read',
	),
	'bulkEmail.getTemplateBySlug': operation(
		'bulkEmail.getTemplateBySlug',
		'GET',
		'/template/slug/{name_slug}',
		z.strictObject({
			name_slug: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			owner: z.enum(['me', 'sendpulse']).optional(),
			lang: z.string().optional(),
		}),
		outputBulkemailTemplateDetails,
		'Get a template by name slug',
		'read',
	),
	'bulkEmail.getTemplates': operation(
		'bulkEmail.getTemplates',
		'GET',
		'/templates',
		z.strictObject({
			owner: z.enum(['me', 'sendpulse']).optional(),
			only_active: z.boolean().optional(),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.array(outputBulkemailTemplateSummary),
		'Get a list of templates',
		'read',
	),
	'bulkEmail.pinTagToEmail': operation(
		'bulkEmail.pinTagToEmail',
		'POST',
		'/tags/pin/email',
		z.strictObject({ body: inputBulkemailTagPinUnpinEmailRequest }),
		outputBulkemailTagQueueResponse,
		'Assign tag to email',
		'write',
	),
	'bulkEmail.pinTagToPhone': operation(
		'bulkEmail.pinTagToPhone',
		'POST',
		'/tags/pin/phone',
		z.strictObject({ body: inputBulkemailTagPinUnpinPhoneRequest }),
		outputBulkemailTagQueueResponse,
		'Assign tag to phone',
		'write',
	),
	'bulkEmail.removeFromBlacklist': operation(
		'bulkEmail.removeFromBlacklist',
		'DELETE',
		'/blacklist',
		z.strictObject({ body: inputBulkemailBlacklistDeleteRequest }),
		outputBulkemailResultTrue,
		'Remove from blacklist',
		'destructive',
	),
	'bulkEmail.requestSenderActivationCode': operation(
		'bulkEmail.requestSenderActivationCode',
		'GET',
		'/senders/{email}/code',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputBulkemailSenderActivationResponse,
		'Request activation code',
		'read',
	),
	'bulkEmail.unpinTagFromEmail': operation(
		'bulkEmail.unpinTagFromEmail',
		'POST',
		'/tags/unpin/email',
		z.strictObject({ body: inputBulkemailTagPinUnpinEmailRequest }),
		outputBulkemailTagQueueResponse,
		'Unassign tag from email',
		'write',
	),
	'bulkEmail.unpinTagFromPhone': operation(
		'bulkEmail.unpinTagFromPhone',
		'POST',
		'/tags/unpin/phone',
		z.strictObject({ body: inputBulkemailTagPinUnpinPhoneRequest }),
		outputBulkemailTagQueueResponse,
		'Unassign tag from phone',
		'write',
	),
	'bulkEmail.unsubscribeEmailsFromMailingList': operation(
		'bulkEmail.unsubscribeEmailsFromMailingList',
		'POST',
		'/addressbooks/{id}/emails/unsubscribe',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ emails: z.array(z.email()).max(100) }),
		}),
		outputBulkemailResultTrue,
		'Unsubscribe contacts from a mailing list',
		'destructive',
	),
	'bulkEmail.updateCampaign': operation(
		'bulkEmail.updateCampaign',
		'PATCH',
		'/campaigns/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputBulkemailCampaignUpdateRequest,
		}),
		outputBulkemailResultTrueWithId,
		'Edit scheduled campaign',
		'destructive',
	),
	'bulkEmail.updateContactPhone': operation(
		'bulkEmail.updateContactPhone',
		'PUT',
		'/addressbooks/{id}/phone',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ email: z.email(), phone: z.string() }),
		}),
		outputBulkemailResultTrue,
		'Change a phone number for a contact',
		'write',
	),
	'bulkEmail.updateContactVariables': operation(
		'bulkEmail.updateContactVariables',
		'POST',
		'/addressbooks/{id}/emails/variable',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				email: z.email(),
				variables: z.array(
					z.strictObject({ name: z.string(), value: z.string() }),
				),
			}),
		}),
		outputBulkemailResultTrue,
		'Update variables for a contact in a mailing list',
		'write',
	),
	'bulkEmail.updateMailingList': operation(
		'bulkEmail.updateMailingList',
		'PUT',
		'/addressbooks/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ name: z.string() }),
		}),
		outputBulkemailResultTrue,
		'Edit a mailing list',
		'write',
	),
	'bulkEmail.updateTag': operation(
		'bulkEmail.updateTag',
		'PUT',
		'/tags/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputBulkemailTagUpdateRequest,
		}),
		outputBulkemailTagQueueResponse,
		'Update a tag',
		'write',
	),
	'bulkEmail.updateTemplate': operation(
		'bulkEmail.updateTemplate',
		'POST',
		'/template/edit/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				body: z.string(),
				lang: z.enum(['en', 'ru', 'ua', 'tr', 'es', 'pt']).optional(),
			}),
		}),
		outputBulkemailResultTrue,
		'Edit a template',
		'write',
	),
	'chatbots.addOperatorGroupMembers': operation(
		'chatbots.addOperatorGroupMembers',
		'POST',
		'/chatbots/operator-groups/{operator_group}/members',
		z.strictObject({
			operator_group: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ operator_ids: z.array(z.int()).min(1) }),
		}),
		outputChatbotsBooleanResponse,
		'Add members to an operator group',
		'write',
	),
	'chatbots.assignDialogLabels': operation(
		'chatbots.assignDialogLabels',
		'POST',
		'/chatbots/dialog-labels/assign',
		z.strictObject({
			body: z.strictObject({
				dialog_id: z.string(),
				label_ids: z.array(z.string()).max(16),
			}),
		}),
		outputChatbotsBooleanResponse,
		'Assign labels to dialog',
		'write',
	),
	'chatbots.createDialogLabel': operation(
		'chatbots.createDialogLabel',
		'POST',
		'/chatbots/dialog-labels',
		z.strictObject({ body: inputChatbotsDialogLabelInput }),
		outputChatbotsDialogLabelResponse,
		'Create a dialog label',
		'write',
	),
	'chatbots.createOperatorGroup': operation(
		'chatbots.createOperatorGroup',
		'POST',
		'/chatbots/operator-groups',
		z.strictObject({ body: inputChatbotsOperatorGroupInput }),
		outputChatbotsOperatorGroupResponse,
		'Create an operator group',
		'write',
	),
	'chatbots.deleteDialogLabel': operation(
		'chatbots.deleteDialogLabel',
		'DELETE',
		'/chatbots/dialog-labels/{dialog_label}',
		z.strictObject({
			dialog_label: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputChatbotsBooleanResponse,
		'Delete a dialog label',
		'destructive',
	),
	'chatbots.deleteOperatorGroup': operation(
		'chatbots.deleteOperatorGroup',
		'DELETE',
		'/chatbots/operator-groups/{operator_group}',
		z.strictObject({
			operator_group: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputChatbotsBooleanResponse,
		'Delete an operator group',
		'destructive',
	),
	'chatbots.deleteOperatorGroupMember': operation(
		'chatbots.deleteOperatorGroupMember',
		'DELETE',
		'/chatbots/operator-groups/{operator_group}/members/{operator_group_member}',
		z.strictObject({
			operator_group: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			operator_group_member: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputChatbotsBooleanResponse,
		'Remove a member from an operator group',
		'destructive',
	),
	'chatbots.filterDialogs': operation(
		'chatbots.filterDialogs',
		'POST',
		'/chatbots/dialogs',
		z.strictObject({
			body: z.strictObject({ filter: inputChatbotsDialogFilter.optional() }),
		}),
		outputChatbotsDialogPageResponse,
		'Search dialogs with filter',
		'read',
	),
	'chatbots.getAccount': operation(
		'chatbots.getAccount',
		'GET',
		'/chatbots/account',
		z.strictObject({}),
		outputChatbotsAccountResponse,
		'Get account info',
		'read',
	),
	'chatbots.getBots': operation(
		'chatbots.getBots',
		'GET',
		'/chatbots/bots',
		z.strictObject({}),
		outputChatbotsBotListResponse,
		'Get a list of connected bots',
		'read',
	),
	'chatbots.getDialogLabels': operation(
		'chatbots.getDialogLabels',
		'GET',
		'/chatbots/dialog-labels',
		z.strictObject({}),
		outputChatbotsDialogLabelListResponse,
		'Get all dialog labels for account',
		'read',
	),
	'chatbots.getDialogs': operation(
		'chatbots.getDialogs',
		'GET',
		'/chatbots/dialogs',
		z.strictObject({
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
			search_after: z.string().min(1).max(32).optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		outputChatbotsDialogPageResponse,
		'Get dialogs list info',
		'read',
	),
	'chatbots.getOperatorCurrentStatistics': operation(
		'chatbots.getOperatorCurrentStatistics',
		'POST',
		'/chatbots/operators/{operator}/statistics/current',
		z.strictObject({
			operator: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ bot_ids: z.array(z.string()).min(1).max(1000) }),
		}),
		outputChatbotsOperatorCurrentStatisticsResponse,
		'Get current statistics for an operator',
		'read',
	),
	'chatbots.getOperatorGroupMembers': operation(
		'chatbots.getOperatorGroupMembers',
		'GET',
		'/chatbots/operator-groups/{operator_group}/members',
		z.strictObject({
			operator_group: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputChatbotsOperatorGroupMemberListResponse,
		'Get a list of operator group members',
		'read',
	),
	'chatbots.getOperatorGroups': operation(
		'chatbots.getOperatorGroups',
		'GET',
		'/chatbots/operator-groups',
		z.strictObject({}),
		outputChatbotsOperatorGroupPageResponse,
		'Get a list of operator groups',
		'read',
	),
	'chatbots.getOperatorPeriodStatistics': operation(
		'chatbots.getOperatorPeriodStatistics',
		'GET',
		'/chatbots/operators/{operator}/statistics/period',
		z.strictObject({
			operator: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			from: z.string().optional(),
			to: z.string().optional(),
		}),
		outputChatbotsOperatorPeriodStatisticsResponse,
		'Get period statistics for an operator',
		'read',
	),
	'chatbots.getOperators': operation(
		'chatbots.getOperators',
		'GET',
		'/chatbots/operators',
		z.strictObject({}),
		outputChatbotsOperatorListResponse,
		'Get a list of operators',
		'read',
	),
	'chatbots.updateDialogLabel': operation(
		'chatbots.updateDialogLabel',
		'PUT',
		'/chatbots/dialog-labels/{dialog_label}',
		z.strictObject({
			dialog_label: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputChatbotsDialogLabelInput,
		}),
		outputChatbotsDialogLabelResponse,
		'Update a dialog label',
		'write',
	),
};
const batch160 = {
	'chatbots.updateOperatorGroup': operation(
		'chatbots.updateOperatorGroup',
		'PUT',
		'/chatbots/operator-groups/{operator_group}',
		z.strictObject({
			operator_group: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputChatbotsOperatorGroupInput,
		}),
		outputChatbotsBooleanResponse,
		'Update an operator group',
		'write',
	),
	'crm.addCompanyEmail': operation(
		'crm.addCompanyEmail',
		'POST',
		'/crm/v1/companies/{companyId}/emails',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ email: z.email(), isMain: z.boolean() }),
		}),
		outputCrmCompanyEmail,
		'Add a company email',
		'write',
	),
	'crm.addCompanyMessenger': operation(
		'crm.addCompanyMessenger',
		'POST',
		'/crm/v1/companies/{companyId}/messengers',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				typeId: inputCrmMessengerTypeProperty,
				login: z.string().max(255),
				botId: z.string().max(255).nullable().optional(),
			}),
		}),
		outputCrmCompanyMessenger,
		'Add a company messenger',
		'write',
	),
	'crm.addCompanyPhone': operation(
		'crm.addCompanyPhone',
		'POST',
		'/crm/v1/companies/{companyId}/phones',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ phone: z.string(), isMain: z.boolean() }),
		}),
		outputCrmCompanyPhone,
		'Add a company phone',
		'write',
	),
	'crm.addContactEmails': operation(
		'crm.addContactEmails',
		'POST',
		'/crm/v1/contacts/{contactId}/emails',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				emails: z.array(
					z.strictObject({ email: z.email(), isMain: z.boolean() }),
				),
				initCreation: z.boolean().optional(),
			}),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmContactEmail) }),
		'Add contact emails',
		'write',
	),
	'crm.addContactMessenger': operation(
		'crm.addContactMessenger',
		'POST',
		'/crm/v1/contacts/{contactId}/messengers',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmSaveContactMessengerRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmContactMessenger }),
		'Add a contact messenger',
		'write',
	),
	'crm.addContactPhone': operation(
		'crm.addContactPhone',
		'POST',
		'/crm/v1/contacts/{contactId}/phones',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ phone: z.string() }),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmContactPhone) }),
		'Add a contact phone',
		'write',
	),
	'crm.addCustomTabAttributes': operation(
		'crm.addCustomTabAttributes',
		'POST',
		'/crm/v1/custom-tab/{customTabId}/relation',
		z.strictObject({
			customTabId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCustomTabRelationRequest,
		}),
		z.array(z.number().refine(Number.isInteger)),
		'Add attributes to a custom tab',
		'write',
	),
	'crm.addProductSections': operation(
		'crm.addProductSections',
		'POST',
		'/crm/v1/products/{productId}/sections',
		z.strictObject({
			productId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ sections: z.array(inputCrmProductSectionInput) }),
		}),
		outputCrmEmptySuccessResponse,
		'Add product sections',
		'write',
	),
	'crm.addProductToDeal': operation(
		'crm.addProductToDeal',
		'POST',
		'/crm/v1/products/deals',
		z.strictObject({ body: inputCrmAddProductToDealRequest }),
		z.object({ status: z.enum(['success']), data: z.null() }),
		'Add a product to a deal',
		'write',
	),
	'crm.approvePayment': operation(
		'crm.approvePayment',
		'POST',
		'/crm/v1/payments/{paymentId}/approve',
		z.strictObject({
			paymentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputCrmEmptySuccessResponse,
		'Approve a payment',
		'destructive',
	),
	'crm.attachCallToDeal': operation(
		'crm.attachCallToDeal',
		'POST',
		'/crm/v1/deals/{dealId}/attach-call',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ callId: z.int() }),
		}),
		z.object({ success: z.boolean(), data: outputCrmTelephonyCall }),
		'Link a call to a deal',
		'write',
	),
	'crm.attachContactToCompany': operation(
		'crm.attachContactToCompany',
		'POST',
		'/crm/v1/contacts/{contactId}/relation/{companyId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.string(),
		'Link a contact to a company',
		'write',
	),
	'crm.attachContactToDeal': operation(
		'crm.attachContactToDeal',
		'POST',
		'/crm/v1/deals/{dealId}/contacts/{contactId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputCrmEmptySuccessResponse,
		'Link a contact to a deal',
		'write',
	),
	'crm.attachEntitiesToTask': operation(
		'crm.attachEntitiesToTask',
		'POST',
		'/crm/v1/tasks/{taskId}/entity-attach',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ connections: inputCrmTaskConnectionsInput }),
		}),
		z.object({ success: z.boolean(), data: outputCrmTaskConnections }),
		'Link deals, contacts and tasks to a task',
		'write',
	),
	'crm.attachTagToContact': operation(
		'crm.attachTagToContact',
		'POST',
		'/crm/v1/contact-tags/{tagId}/contact/{contactId}',
		z.strictObject({
			tagId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputCrmEmptySuccessResponse,
		'Add a tag to a contact',
		'write',
	),
	'crm.batchAddCompanyEmails': operation(
		'crm.batchAddCompanyEmails',
		'POST',
		'/crm/v1/companies/{companyId}/emails/batch',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				emails: z.array(
					z.strictObject({ email: z.email(), isMain: z.boolean() }),
				),
			}),
		}),
		z.array(outputCrmCompanyEmail),
		'Add several company emails',
		'destructive',
	),
	'crm.batchAddCompanyMessengers': operation(
		'crm.batchAddCompanyMessengers',
		'POST',
		'/crm/v1/companies/{companyId}/messengers/batch',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				messengers: z.array(
					z.strictObject({
						typeId: inputCrmMessengerTypeProperty,
						login: z.string().max(255),
						botId: z.string().max(255).nullable().optional(),
					}),
				),
			}),
		}),
		z.array(outputCrmCompanyMessenger),
		'Add several company messengers',
		'destructive',
	),
	'crm.batchAddCompanyPhones': operation(
		'crm.batchAddCompanyPhones',
		'POST',
		'/crm/v1/companies/{companyId}/phones/batch',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				phones: z.array(
					z.strictObject({ phone: z.string(), isMain: z.boolean() }),
				),
			}),
		}),
		z.array(outputCrmCompanyPhone),
		'Add several company phones',
		'destructive',
	),
	'crm.batchCreateAttachments': operation(
		'crm.batchCreateAttachments',
		'POST',
		'/crm/v1/attachments/batch',
		z.strictObject({
			body: z.strictObject({
				attachments: z.array(inputCrmCreateAttachmentRequest),
			}),
		}),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmAttachmentRecord),
		}),
		'Create several attachments',
		'destructive',
	),
	'crm.batchDeleteCompanies': operation(
		'crm.batchDeleteCompanies',
		'DELETE',
		'/crm/v1/companies/batch-delete',
		z.strictObject({
			body: z.strictObject({
				companyIds: z.array(z.int().min(0)).nullable().optional(),
				searchRequest: z.string().nullable().optional(),
			}),
		}),
		z.object({ status: z.literal(204) }),
		'Delete several companies',
		'destructive',
		204,
	),
	'crm.batchSetCompanyAttributeValues': operation(
		'crm.batchSetCompanyAttributeValues',
		'POST',
		'/crm/v1/companies/{companyId}/attributes/batch',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmBatchSetAttributeValuesRequest,
		}),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmAttributeValueBatchItem),
		}),
		'Set several company attribute values',
		'destructive',
	),
	'crm.batchSetContactAttributeValues': operation(
		'crm.batchSetContactAttributeValues',
		'POST',
		'/crm/v1/contacts/{contactId}/attributes/batch',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmBatchSetAttributeValuesRequest,
		}),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmAttributeValueBatchItem),
		}),
		'Set several contact attribute values',
		'destructive',
	),
	'crm.cancelPayment': operation(
		'crm.cancelPayment',
		'POST',
		'/crm/v1/payments/{paymentId}/cancel',
		z.strictObject({
			paymentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputCrmEmptySuccessResponse,
		'Cancel a payment',
		'destructive',
	),
	'crm.changeChecklistItemOrder': operation(
		'crm.changeChecklistItemOrder',
		'POST',
		'/crm/v1/checklists/{checklistId}/items/{itemId}',
		z.strictObject({
			checklistId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			itemId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ order: z.number().min(1) }),
		}),
		outputCrmEmptySuccessResponse,
		'Move a checklist item',
		'destructive',
	),
	'crm.changeDealPipeline': operation(
		'crm.changeDealPipeline',
		'POST',
		'/crm/v1/deals/{dealId}/change-pipeline',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmChangeDealPipelineRequest,
		}),
		outputCrmEmptySuccessResponse,
		'Move a deal to another pipeline',
		'write',
	),
	'crm.changeTaskOrder': operation(
		'crm.changeTaskOrder',
		'POST',
		'/crm/v1/tasks/{taskId}/steps/{stepId}/order',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			stepId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				order: z.number().min(0),
				newStepId: z.int().optional(),
			}),
		}),
		z.object({ success: z.boolean(), data: outputCrmTaskOrder }),
		'Move a task within or between steps',
		'destructive',
	),
	'crm.createAttachment': operation(
		'crm.createAttachment',
		'POST',
		'/crm/v1/attachments',
		z.strictObject({ body: inputCrmCreateAttachmentRequest }),
		z.object({ success: z.boolean(), data: outputCrmAttachment }),
		'Create an attachment',
		'write',
	),
	'crm.createBoard': operation(
		'crm.createBoard',
		'POST',
		'/crm/v1/boards',
		z.strictObject({ body: inputCrmCreateBoardRequest }),
		z.object({ success: z.boolean(), data: outputCrmBoard }),
		'Create a board',
		'write',
	),
	'crm.createBoardAttribute': operation(
		'crm.createBoardAttribute',
		'POST',
		'/crm/v1/boards/{boardId}/attributes',
		z.strictObject({
			boardId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCreateBoardAttributeRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmBoardAttribute }),
		'Create a task attribute',
		'write',
	),
	'crm.createBoardStep': operation(
		'crm.createBoardStep',
		'POST',
		'/crm/v1/boards/{boardId}/steps',
		z.strictObject({
			boardId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmSaveBoardStepRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmBoardStep }),
		'Create a board step',
		'write',
	),
	'crm.createChecklistItem': operation(
		'crm.createChecklistItem',
		'POST',
		'/crm/v1/checklists/{checklistId}/items',
		z.strictObject({
			checklistId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ name: z.string().max(250) }),
		}),
		z.object({ success: z.boolean(), data: outputCrmChecklistItem }),
		'Add a checklist item',
		'write',
	),
	'crm.createCompany': operation(
		'crm.createCompany',
		'POST',
		'/crm/v1/companies',
		z.strictObject({ body: inputCrmCreateCompanyRequest }),
		outputCrmCompanyShort,
		'Create a company',
		'write',
	),
	'crm.createCompanyAttribute': operation(
		'crm.createCompanyAttribute',
		'POST',
		'/crm/v1/companies/attributes',
		z.strictObject({ body: inputCrmCreateEntityAttributeRequest }),
		z.object({ success: z.boolean(), data: outputCrmEntityAttribute }),
		'Create a company attribute',
		'write',
	),
	'crm.createCompanyComment': operation(
		'crm.createCompanyComment',
		'POST',
		'/crm/v1/companies/{companyId}/comments',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCreateCommentRequest,
		}),
		outputCrmComment,
		'Create a company comment',
		'write',
	),
	'crm.createContact': operation(
		'crm.createContact',
		'POST',
		'/crm/v1/contacts/create',
		z.strictObject({ body: inputCrmCreateContactRequest }),
		z.object({ success: z.boolean(), data: outputCrmContact }),
		'Create a contact',
		'write',
	),
	'crm.createContactAttribute': operation(
		'crm.createContactAttribute',
		'POST',
		'/crm/v1/contacts/attributes',
		z.strictObject({ body: inputCrmCreateEntityAttributeRequest }),
		z.object({ success: z.boolean(), data: outputCrmEntityAttribute }),
		'Create a contact attribute',
		'write',
	),
	'crm.createContactComment': operation(
		'crm.createContactComment',
		'POST',
		'/crm/v1/contacts/{contactId}/comments',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCreateCommentRequest,
		}),
		outputCrmComment,
		'Create a contact comment',
		'write',
	),
	'crm.createContactLegacy': operation(
		'crm.createContactLegacy',
		'POST',
		'/crm/v1/contacts',
		z.strictObject({ body: inputCrmCreateContactWithDetailsRequest }),
		z.object({ success: z.boolean(), data: outputCrmContact }),
		'Create a contact with details (deprecated)',
		'write',
	),
	'crm.createContactTag': operation(
		'crm.createContactTag',
		'POST',
		'/crm/v1/contact-tags',
		z.strictObject({ body: inputCrmCreateTagRequest }),
		z.object({ success: z.boolean(), data: outputCrmTag }),
		'Create a contact tag',
		'write',
	),
};
const batch200 = {
	'crm.createCustomTab': operation(
		'crm.createCustomTab',
		'POST',
		'/crm/v1/custom-tab',
		z.strictObject({
			body: z.strictObject({
				entityType: inputCrmCustomTabEntityType,
				entityId: z.int().nullable().optional(),
				name: z.string().max(128),
			}),
		}),
		outputCrmCustomTabShort,
		'Create a custom tab',
		'write',
	),
	'crm.createDeal': operation(
		'crm.createDeal',
		'POST',
		'/crm/v1/deals',
		z.strictObject({ body: inputCrmCreateDealRequest }),
		z.object({ success: z.boolean(), data: outputCrmDeal }),
		'Create a deal',
		'write',
	),
	'crm.createDealAttribute': operation(
		'crm.createDealAttribute',
		'POST',
		'/crm/v1/pipelines/{pipelineId}/attributes',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCreateEntityAttributeRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmEntityAttribute }),
		'Create a deal attribute',
		'write',
	),
	'crm.createDealComment': operation(
		'crm.createDealComment',
		'POST',
		'/crm/v1/deals/{dealId}/comments',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCreateCommentRequest,
		}),
		outputCrmComment,
		'Create a deal comment',
		'write',
	),
	'crm.createDealExpense': operation(
		'crm.createDealExpense',
		'POST',
		'/crm/v1/deal-expenses',
		z.strictObject({ body: inputCrmCreateDealExpenseRequest }),
		z.object({ success: z.boolean(), data: outputCrmDealExpense }),
		'Create a deal expense',
		'write',
	),
	'crm.createFailReason': operation(
		'crm.createFailReason',
		'POST',
		'/crm/v1/pipelines/{pipelineId}/fail-reasons',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCreateFailReasonRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmFailReason }),
		'Create a fail reason',
		'write',
	),
	'crm.createManagerSettings': operation(
		'crm.createManagerSettings',
		'POST',
		'/crm/v1/manager-settings',
		z.strictObject({
			body: z.strictObject({
				sectionId: inputCrmManagerSectionId,
				responsibleIds: z.array(z.int()).nullable().optional(),
			}),
		}),
		outputCrmManagerSetting,
		'Create manager settings for a section',
		'write',
	),
	'crm.createPayment': operation(
		'crm.createPayment',
		'POST',
		'/crm/v1/payments',
		z.strictObject({ body: inputCrmCreateManualPaymentRequest }),
		z.object({ success: z.boolean(), data: outputCrmPayment }),
		'Create a manual payment',
		'destructive',
	),
	'crm.createPipeline': operation(
		'crm.createPipeline',
		'POST',
		'/crm/v1/pipelines',
		z.strictObject({ body: inputCrmCreatePipelineRequest }),
		z.object({ success: z.boolean(), data: outputCrmPipeline }),
		'Create a pipeline',
		'write',
	),
	'crm.createPipelineStep': operation(
		'crm.createPipelineStep',
		'POST',
		'/crm/v1/pipelines/{pipelineId}/steps',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmSavePipelineStepRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmPipelineStep }),
		'Create a pipeline step',
		'write',
	),
	'crm.createProduct': operation(
		'crm.createProduct',
		'POST',
		'/crm/v1/products',
		z.strictObject({ body: inputCrmCreateProductRequest }),
		z.object({ status: z.enum(['success']), data: outputCrmProduct }),
		'Create a product',
		'write',
	),
	'crm.createProductCategory': operation(
		'crm.createProductCategory',
		'POST',
		'/crm/v1/products/categories',
		z.strictObject({ body: inputCrmCreateProductCategoryRequest }),
		z.object({ success: z.boolean(), data: outputCrmProductCategory }),
		'Create a product category',
		'write',
	),
	'crm.createTask': operation(
		'crm.createTask',
		'POST',
		'/crm/v1/tasks',
		z.strictObject({ body: inputCrmCreateTaskRequest }),
		z.object({ success: z.boolean(), data: outputCrmTask }),
		'Create a task',
		'write',
	),
	'crm.createTaskChecklist': operation(
		'crm.createTaskChecklist',
		'POST',
		'/crm/v1/tasks/{taskId}/checklists/single',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ name: z.string().max(250) }),
		}),
		z.object({ success: z.boolean(), data: outputCrmTaskChecklistShort }),
		'Create a checklist',
		'write',
	),
	'crm.createTaskChecklists': operation(
		'crm.createTaskChecklists',
		'POST',
		'/crm/v1/tasks/{taskId}/checklists',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ checklists: z.array(inputCrmChecklistInput) }),
		}),
		outputCrmEmptySuccessResponse,
		'Create checklists with items',
		'write',
	),
	'crm.createTaskComment': operation(
		'crm.createTaskComment',
		'POST',
		'/crm/v1/tasks/{taskId}/comments',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCreateCommentRequest,
		}),
		outputCrmComment,
		'Create a task comment',
		'write',
	),
	'crm.createTaskTag': operation(
		'crm.createTaskTag',
		'POST',
		'/crm/v1/task-tags',
		z.strictObject({ body: inputCrmCreateTagRequest }),
		z.object({ success: z.boolean(), data: outputCrmTag }),
		'Create a task tag',
		'write',
	),
	'crm.deleteAttachment': operation(
		'crm.deleteAttachment',
		'DELETE',
		'/crm/v1/attachments/{attachmentId}',
		z.strictObject({
			attachmentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete an attachment',
		'destructive',
		204,
	),
	'crm.deleteChecklistItem': operation(
		'crm.deleteChecklistItem',
		'DELETE',
		'/crm/v1/checklists/{checklistId}/items/{itemId}',
		z.strictObject({
			checklistId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			itemId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a checklist item',
		'destructive',
		204,
	),
	'crm.deleteCompany': operation(
		'crm.deleteCompany',
		'DELETE',
		'/crm/v1/companies/{companyId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a company',
		'destructive',
		204,
	),
	'crm.deleteCompanyAttribute': operation(
		'crm.deleteCompanyAttribute',
		'DELETE',
		'/crm/v1/companies/attributes/{attributeId}',
		z.strictObject({
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a company attribute',
		'destructive',
		204,
	),
	'crm.deleteCompanyAttributeValue': operation(
		'crm.deleteCompanyAttributeValue',
		'DELETE',
		'/crm/v1/companies/{companyId}/attributes/{attributeId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a company attribute value',
		'destructive',
		204,
	),
	'crm.deleteCompanyComment': operation(
		'crm.deleteCompanyComment',
		'DELETE',
		'/crm/v1/companies/{companyId}/comments/{commentId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			commentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a company comment',
		'destructive',
		204,
	),
	'crm.deleteCompanyEmail': operation(
		'crm.deleteCompanyEmail',
		'DELETE',
		'/crm/v1/companies/{companyId}/emails/{emailId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			emailId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a company email',
		'destructive',
		204,
	),
	'crm.deleteCompanyMessenger': operation(
		'crm.deleteCompanyMessenger',
		'DELETE',
		'/crm/v1/companies/{companyId}/messengers/{messengerId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			messengerId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.string(),
		'Delete a company messenger',
		'destructive',
	),
	'crm.deleteCompanyPhone': operation(
		'crm.deleteCompanyPhone',
		'DELETE',
		'/crm/v1/companies/{companyId}/phones/{phoneId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			phoneId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.string(),
		'Delete a company phone',
		'destructive',
	),
	'crm.deleteContact': operation(
		'crm.deleteContact',
		'DELETE',
		'/crm/v1/contacts/{contactId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a contact',
		'destructive',
		204,
	),
	'crm.deleteContactAttribute': operation(
		'crm.deleteContactAttribute',
		'DELETE',
		'/crm/v1/contacts/attributes/{attributeId}',
		z.strictObject({
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a contact attribute',
		'destructive',
		204,
	),
	'crm.deleteContactAttributeValue': operation(
		'crm.deleteContactAttributeValue',
		'DELETE',
		'/crm/v1/contacts/{contactId}/attributes/{attributeId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a contact attribute value',
		'destructive',
		204,
	),
	'crm.deleteContactComment': operation(
		'crm.deleteContactComment',
		'DELETE',
		'/crm/v1/contacts/{contactId}/comments/{commentId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			commentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a contact comment',
		'destructive',
		204,
	),
	'crm.deleteContactEmail': operation(
		'crm.deleteContactEmail',
		'DELETE',
		'/crm/v1/contacts/{contactId}/emails/{emailId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			emailId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a contact email',
		'destructive',
		204,
	),
	'crm.deleteContactMessenger': operation(
		'crm.deleteContactMessenger',
		'DELETE',
		'/crm/v1/contacts/{contactId}/messengers/{messengerId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			messengerId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a contact messenger',
		'destructive',
		204,
	),
	'crm.deleteContactPhone': operation(
		'crm.deleteContactPhone',
		'DELETE',
		'/crm/v1/contacts/{contactId}/phones/{phoneId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			phoneId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a contact phone',
		'destructive',
		204,
	),
	'crm.deleteContactTag': operation(
		'crm.deleteContactTag',
		'DELETE',
		'/crm/v1/contact-tags/{tagId}',
		z.strictObject({
			tagId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a contact tag',
		'destructive',
		204,
	),
	'crm.deleteCustomTab': operation(
		'crm.deleteCustomTab',
		'DELETE',
		'/crm/v1/custom-tab/{customTabId}',
		z.strictObject({
			customTabId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				entityType: inputCrmCustomTabEntityType,
				entityId: z.int().nullable().optional(),
			}),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a custom tab',
		'destructive',
		204,
	),
	'crm.deleteDeal': operation(
		'crm.deleteDeal',
		'DELETE',
		'/crm/v1/deals/{dealId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a deal',
		'destructive',
		204,
	),
	'crm.deleteDealAttribute': operation(
		'crm.deleteDealAttribute',
		'DELETE',
		'/crm/v1/pipelines/{pipelineId}/attributes/{attributeId}',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a deal attribute',
		'destructive',
		204,
	),
	'crm.deleteDealAttributeValue': operation(
		'crm.deleteDealAttributeValue',
		'DELETE',
		'/crm/v1/deals/{dealId}/attributes/{attributeId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a deal attribute value',
		'destructive',
		204,
	),
	'crm.deleteDealComment': operation(
		'crm.deleteDealComment',
		'DELETE',
		'/crm/v1/deals/{dealId}/comments/{commentId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			commentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a deal comment',
		'destructive',
		204,
	),
	'crm.deleteDealExpense': operation(
		'crm.deleteDealExpense',
		'DELETE',
		'/crm/v1/deal-expenses/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a deal expense',
		'destructive',
		204,
	),
};
const batch240 = {
	'crm.deleteDealExpiration': operation(
		'crm.deleteDealExpiration',
		'DELETE',
		'/crm/v1/deals/{dealId}/expiration',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a deal expiration date',
		'destructive',
		204,
	),
	'crm.deleteFailReason': operation(
		'crm.deleteFailReason',
		'DELETE',
		'/crm/v1/pipelines/{pipelineId}/fail-reasons/{reasonId}',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			reasonId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a fail reason',
		'destructive',
		204,
	),
	'crm.deleteManagerSettings': operation(
		'crm.deleteManagerSettings',
		'DELETE',
		'/crm/v1/manager-settings/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete manager settings',
		'destructive',
		204,
	),
	'crm.deletePipelineStep': operation(
		'crm.deletePipelineStep',
		'DELETE',
		'/crm/v1/pipelines/{pipelineId}/steps/{stepId}',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			stepId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a pipeline step',
		'destructive',
		204,
	),
	'crm.deleteProduct': operation(
		'crm.deleteProduct',
		'DELETE',
		'/crm/v1/products/{productId}',
		z.strictObject({
			productId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a product',
		'destructive',
		204,
	),
	'crm.deleteProductCategory': operation(
		'crm.deleteProductCategory',
		'DELETE',
		'/crm/v1/products/categories/{categoryId}',
		z.strictObject({
			categoryId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a product category',
		'destructive',
		204,
	),
	'crm.deleteProductSection': operation(
		'crm.deleteProductSection',
		'DELETE',
		'/crm/v1/products/{productId}/sections/{sectionId}',
		z.strictObject({
			productId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			sectionId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a product section',
		'destructive',
		204,
	),
	'crm.deleteTask': operation(
		'crm.deleteTask',
		'DELETE',
		'/crm/v1/tasks/{taskId}',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a task',
		'destructive',
		204,
	),
	'crm.deleteTaskAttributeValue': operation(
		'crm.deleteTaskAttributeValue',
		'DELETE',
		'/crm/v1/{boardId}/attributes/{attributeId}/values/{valueId}',
		z.strictObject({
			boardId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			valueId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a task attribute value',
		'destructive',
		204,
	),
	'crm.deleteTaskChecklist': operation(
		'crm.deleteTaskChecklist',
		'DELETE',
		'/crm/v1/tasks/{taskId}/checklists/{checklistId}',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			checklistId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a checklist',
		'destructive',
		204,
	),
	'crm.deleteTaskComment': operation(
		'crm.deleteTaskComment',
		'DELETE',
		'/crm/v1/tasks/{taskId}/comments/{commentId}',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			commentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a task comment',
		'destructive',
		204,
	),
	'crm.deleteTaskTag': operation(
		'crm.deleteTaskTag',
		'DELETE',
		'/crm/v1/task-tags/{tagId}',
		z.strictObject({
			tagId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a task tag',
		'destructive',
		204,
	),
	'crm.detachContactFromCompany': operation(
		'crm.detachContactFromCompany',
		'DELETE',
		'/crm/v1/contacts/{contactId}/relation/{companyId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.string(),
		'Unlink a contact from a company',
		'destructive',
	),
	'crm.detachContactFromDeal': operation(
		'crm.detachContactFromDeal',
		'DELETE',
		'/crm/v1/deals/{dealId}/contacts/{contactId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Unlink a contact from a deal',
		'destructive',
		204,
	),
	'crm.detachContactFromTask': operation(
		'crm.detachContactFromTask',
		'DELETE',
		'/crm/v1/task-contacts/{taskId}/contact/{contactId}',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Unlink a contact from a task',
		'destructive',
		204,
	),
	'crm.detachDealFromTask': operation(
		'crm.detachDealFromTask',
		'DELETE',
		'/crm/v1/task-deals/{taskId}/deal/{dealId}',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Unlink a deal from a task',
		'destructive',
		204,
	),
	'crm.detachTagFromContact': operation(
		'crm.detachTagFromContact',
		'DELETE',
		'/crm/v1/contact-tags/{tagId}/contact/{contactId}',
		z.strictObject({
			tagId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Remove a tag from a contact',
		'destructive',
		204,
	),
	'crm.detachTagFromTask': operation(
		'crm.detachTagFromTask',
		'DELETE',
		'/crm/v1/task-tags/{tagId}/task/{taskId}',
		z.strictObject({
			tagId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Remove a tag from a task',
		'destructive',
		204,
	),
	'crm.detachTaskFromTask': operation(
		'crm.detachTaskFromTask',
		'DELETE',
		'/crm/v1/task-to-task/{taskHeadId}/task/{taskId}',
		z.strictObject({
			taskHeadId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Unlink two tasks',
		'destructive',
		204,
	),
	'crm.generateContactPaymentLink': operation(
		'crm.generateContactPaymentLink',
		'POST',
		'/crm/v1/payments/contact-generate-payment-link',
		z.strictObject({ body: inputCrmGeneratePaymentLinkRequest }),
		z.object({ success: z.boolean(), data: outputCrmPaymentLink }),
		'Generate a payment link for a contact',
		'destructive',
	),
	'crm.generateDealPaymentLink': operation(
		'crm.generateDealPaymentLink',
		'POST',
		'/crm/v1/payments/deal-generate-payment-link',
		z.strictObject({ body: inputCrmGeneratePaymentLinkRequest }),
		z.object({ success: z.boolean(), data: outputCrmPaymentLink }),
		'Generate a payment link for a deal',
		'destructive',
	),
	'crm.getBoard': operation(
		'crm.getBoard',
		'GET',
		'/crm/v1/boards/{boardId}',
		z.strictObject({
			boardId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: outputCrmBoard }),
		'Get a board by ID',
		'read',
	),
	'crm.getCategoryProduct': operation(
		'crm.getCategoryProduct',
		'GET',
		'/crm/v1/products/categories/{categoryId}/{productId}',
		z.strictObject({
			categoryId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			productId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.enum(['success']), data: outputCrmProduct }),
		'Get a product by ID (deprecated)',
		'read',
	),
	'crm.getCompany': operation(
		'crm.getCompany',
		'GET',
		'/crm/v1/companies/{companyId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputCrmCompany,
		'Get a company by ID',
		'read',
	),
	'crm.getCompanyHistory': operation(
		'crm.getCompanyHistory',
		'GET',
		'/crm/v1/companies/{companyId}/history',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			dateFrom: z.string().optional(),
			dateTo: z.string().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.object({
			data: z.array(outputCrmCompanyHistoryEvent),
			meta: outputCrmListMeta,
		}),
		'Get company history',
		'read',
	),
	'crm.getContact': operation(
		'crm.getContact',
		'GET',
		'/crm/v1/contacts/{contactId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: outputCrmContact }),
		'Get a contact by ID',
		'read',
	),
	'crm.getContactByExternalId': operation(
		'crm.getContactByExternalId',
		'GET',
		'/crm/v1/contacts/external/{externalContactId}',
		z.strictObject({
			externalContactId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: outputCrmContact }),
		'Get a contact by external ID',
		'read',
	),
	'crm.getContactByMessengerContactId': operation(
		'crm.getContactByMessengerContactId',
		'GET',
		'/crm/v1/contacts/messenger-external/{messengerContactId}',
		z.strictObject({
			messengerContactId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: outputCrmContact }),
		'Get a contact by messenger contact ID',
		'read',
	),
	'crm.getContactEduStatistics': operation(
		'crm.getContactEduStatistics',
		'GET',
		'/crm/v1/contacts/{contactId}/edu-statistic',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: outputCrmEduStatistics }),
		'Get contact statistics in Education',
		'read',
	),
	'crm.getContactHistory': operation(
		'crm.getContactHistory',
		'GET',
		'/crm/v1/contacts/{contactId}/history',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			fromDate: z.string(),
			toDate: z.string(),
		}),
		z.array(outputCrmContactHistoryEvent),
		'Get contact history',
		'read',
	),
	'crm.getDeal': operation(
		'crm.getDeal',
		'GET',
		'/crm/v1/deals/{dealId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: outputCrmDeal }),
		'Get a deal by ID',
		'read',
	),
	'crm.getDealExpense': operation(
		'crm.getDealExpense',
		'GET',
		'/crm/v1/deal-expenses/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: outputCrmDealExpense }),
		'Get a deal expense',
		'read',
	),
	'crm.getDealHistory': operation(
		'crm.getDealHistory',
		'GET',
		'/crm/v1/deals/{dealId}/history',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			fromDate: z.string(),
			toDate: z.string(),
		}),
		z.object({ data: z.array(outputCrmDealHistoryEvent) }),
		'Get deal history',
		'read',
	),
	'crm.getManagerSettingsBySection': operation(
		'crm.getManagerSettingsBySection',
		'GET',
		'/crm/v1/manager-settings/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputCrmManagerSetting),
		'Get manager settings of a section',
		'read',
	),
	'crm.getPipeline': operation(
		'crm.getPipeline',
		'GET',
		'/crm/v1/pipelines/{pipelineId}',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: outputCrmPipeline }),
		'Get a pipeline by ID',
		'read',
	),
	'crm.getProduct': operation(
		'crm.getProduct',
		'GET',
		'/crm/v1/products/{productId}',
		z.strictObject({
			productId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.enum(['success']), data: outputCrmProduct }),
		'Get a product by ID',
		'read',
	),
	'crm.getTask': operation(
		'crm.getTask',
		'GET',
		'/crm/v1/tasks/{taskId}',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: outputCrmTask }),
		'Get a task by ID',
		'read',
	),
	'crm.getTaskHistory': operation(
		'crm.getTaskHistory',
		'GET',
		'/crm/v1/tasks/{taskId}/history',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			fromDate: z.string(),
			toDate: z.string(),
		}),
		z.array(outputCrmTaskHistoryEvent),
		'Get task history',
		'read',
	),
	'crm.listBoardAttributes': operation(
		'crm.listBoardAttributes',
		'GET',
		'/crm/v1/boards/{boardId}/attributes',
		z.strictObject({
			boardId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmBoardAttribute) }),
		'Get task attributes of a board',
		'read',
	),
	'crm.listBoards': operation(
		'crm.listBoards',
		'GET',
		'/crm/v1/boards',
		z.strictObject({}),
		z.object({ success: z.boolean(), data: outputCrmBoardList }),
		'Get a list of boards',
		'read',
	),
};
const batch280 = {
	'crm.listCalls': operation(
		'crm.listCalls',
		'POST',
		'/crm/v1/telephony/calls/get-list',
		z.strictObject({ body: inputCrmCallSearchRequest }),
		z.object({ success: z.boolean(), data: outputCrmCallList }),
		'Search calls',
		'read',
	),
	'crm.listCompanyAttributeValues': operation(
		'crm.listCompanyAttributeValues',
		'GET',
		'/crm/v1/companies/{companyId}/attributes',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmEntityAttributeWithValue),
		}),
		'Get company attribute values',
		'read',
	),
	'crm.listCompanyAttributes': operation(
		'crm.listCompanyAttributes',
		'GET',
		'/crm/v1/companies/attributes',
		z.strictObject({}),
		z.object({ success: z.boolean(), data: z.array(outputCrmEntityAttribute) }),
		'Get company attributes',
		'read',
	),
	'crm.listCompanyComments': operation(
		'crm.listCompanyComments',
		'GET',
		'/crm/v1/companies/{companyId}/comments',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			message: z.string().max(5000).optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		outputCrmCommentList,
		'Get company comments',
		'read',
	),
	'crm.listCompanyEmails': operation(
		'crm.listCompanyEmails',
		'GET',
		'/crm/v1/companies/{companyId}/emails',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			email: z.string().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.object({ data: z.array(outputCrmCompanyEmail), meta: outputCrmListMeta }),
		'Get company emails',
		'read',
	),
	'crm.listCompanyMessengers': operation(
		'crm.listCompanyMessengers',
		'GET',
		'/crm/v1/companies/{companyId}/messengers',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			data: z.array(outputCrmCompanyMessenger),
			meta: outputCrmListMeta,
		}),
		'Get company messengers',
		'read',
	),
	'crm.listCompanyPhones': operation(
		'crm.listCompanyPhones',
		'GET',
		'/crm/v1/companies/{companyId}/phones',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.array(outputCrmCompanyPhone), meta: outputCrmListMeta }),
		'Get company phones',
		'read',
	),
	'crm.listContactAttributeValues': operation(
		'crm.listContactAttributeValues',
		'GET',
		'/crm/v1/contacts/{contactId}/attributes',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmEntityAttributeWithValue),
		}),
		'Get contact attribute values',
		'read',
	),
	'crm.listContactAttributes': operation(
		'crm.listContactAttributes',
		'GET',
		'/crm/v1/contacts/attributes',
		z.strictObject({}),
		z.object({ success: z.boolean(), data: z.array(outputCrmEntityAttribute) }),
		'Get contact attributes',
		'read',
	),
	'crm.listContactCalls': operation(
		'crm.listContactCalls',
		'POST',
		'/crm/v1/contacts/{contactId}/get-calls',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCallFilter,
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmCallsByDate) }),
		'Get contact calls',
		'read',
	),
	'crm.listContactComments': operation(
		'crm.listContactComments',
		'GET',
		'/crm/v1/contacts/{contactId}/comments',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			message: z.string().max(5000).optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		outputCrmCommentList,
		'Get contact comments',
		'read',
	),
	'crm.listContactDealProducts': operation(
		'crm.listContactDealProducts',
		'GET',
		'/crm/v1/products/contacts/{contactId}/deals',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			status: z.enum(['success']),
			data: z.record(z.string(), outputCrmContactDealProducts),
		}),
		'Get products of contact deals',
		'read',
	),
	'crm.listContactDeals': operation(
		'crm.listContactDeals',
		'GET',
		'/crm/v1/contacts/{contactId}/deals',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmDeal) }),
		'Get contact deals',
		'read',
	),
	'crm.listContactEduPayments': operation(
		'crm.listContactEduPayments',
		'GET',
		'/crm/v1/contacts/{contactId}/edu-payments',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: outputCrmEduPaymentList }),
		'Get contact payments in Education',
		'read',
	),
	'crm.listContactPayments': operation(
		'crm.listContactPayments',
		'GET',
		'/crm/v1/payments/contacts/{contactId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: outputCrmPaymentList }),
		'Get contact payments',
		'read',
	),
	'crm.listContactTags': operation(
		'crm.listContactTags',
		'GET',
		'/crm/v1/contact-tags',
		z.strictObject({
			name: z.string().max(64).optional(),
			search: z.string().max(64).optional(),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmTag) }),
		'Get contact tags',
		'read',
	),
	'crm.listCustomTabs': operation(
		'crm.listCustomTabs',
		'GET',
		'/crm/v1/custom-tab',
		z.strictObject({}),
		outputCrmCustomTabsByEntity,
		'Get custom tabs',
		'read',
	),
	'crm.listDealAttributeValues': operation(
		'crm.listDealAttributeValues',
		'GET',
		'/crm/v1/deals/{dealId}/attributes',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmEntityAttributeWithValue),
		}),
		'Get deal attribute values',
		'read',
	),
	'crm.listDealAttributes': operation(
		'crm.listDealAttributes',
		'GET',
		'/crm/v1/pipelines/{pipelineId}/attributes',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmEntityAttribute) }),
		'Get deal attributes of a pipeline',
		'read',
	),
	'crm.listDealAttributesByPipeline': operation(
		'crm.listDealAttributesByPipeline',
		'GET',
		'/crm/v1/deals/attributes/{pipelineId}',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmEntityAttribute) }),
		'Get deal attributes of a pipeline (alternative)',
		'read',
	),
	'crm.listDealCalls': operation(
		'crm.listDealCalls',
		'POST',
		'/crm/v1/deals/{dealId}/get-calls',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCallFilter,
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmCallsByDate) }),
		'Get deal calls',
		'read',
	),
	'crm.listDealComments': operation(
		'crm.listDealComments',
		'GET',
		'/crm/v1/deals/{dealId}/comments',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			message: z.string().max(5000).optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		outputCrmCommentList,
		'Get deal comments',
		'read',
	),
	'crm.listDealContacts': operation(
		'crm.listDealContacts',
		'GET',
		'/crm/v1/deals/{dealId}/contacts',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmContact) }),
		'Get deal contacts',
		'read',
	),
	'crm.listDealExpenses': operation(
		'crm.listDealExpenses',
		'GET',
		'/crm/v1/deal-expenses/deal/{dealId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmDealExpense) }),
		'Get deal expenses',
		'read',
	),
	'crm.listDealFailReasonEntries': operation(
		'crm.listDealFailReasonEntries',
		'GET',
		'/crm/v1/pipelines/{pipelineId}/deals/{dealId}/fail-reasons',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).max(100),
			offset: z.int().min(0),
			fromDate: z.string(),
			toDate: z.string(),
		}),
		z.object({
			data: z.array(outputCrmFailReasonEntry),
			meta: outputCrmListMeta,
		}),
		'Get fail reason entries of a deal',
		'read',
	),
	'crm.listDealPayments': operation(
		'crm.listDealPayments',
		'GET',
		'/crm/v1/payments/deals/{dealId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: outputCrmPaymentList }),
		'Get deal payments',
		'read',
	),
	'crm.listDealProducts': operation(
		'crm.listDealProducts',
		'GET',
		'/crm/v1/products/deals/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.enum(['success']), data: outputCrmDealProducts }),
		'Get deal products',
		'read',
	),
	'crm.listFailReasons': operation(
		'crm.listFailReasons',
		'GET',
		'/crm/v1/pipelines/{pipelineId}/fail-reasons',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmFailReason) }),
		'Get fail reasons of a pipeline',
		'read',
	),
	'crm.listManagerSettingSections': operation(
		'crm.listManagerSettingSections',
		'GET',
		'/crm/v1/manager-settings/sections',
		z.strictObject({}),
		outputCrmManagerSettingSections,
		'Get manager setting sections',
		'read',
	),
	'crm.listManagerSettings': operation(
		'crm.listManagerSettings',
		'GET',
		'/crm/v1/manager-settings/managers',
		z.strictObject({}),
		z.array(outputCrmManagerSetting),
		'Get all manager settings',
		'read',
	),
	'crm.listMessengerTypes': operation(
		'crm.listMessengerTypes',
		'GET',
		'/crm/v1/messenger-types',
		z.strictObject({}),
		z.object({ success: z.boolean(), data: z.array(outputCrmMessengerType) }),
		'Get a list of messenger types',
		'read',
	),
	'crm.listPaymentMethods': operation(
		'crm.listPaymentMethods',
		'GET',
		'/crm/v1/payments/user-payment-methods',
		z.strictObject({}),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmUserPaymentMethod),
		}),
		'Get payment methods',
		'read',
	),
	'crm.listPayments': operation(
		'crm.listPayments',
		'GET',
		'/crm/v1/payments/all',
		z.strictObject({}),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmPaymentListItem),
			total: z.number().refine(Number.isInteger),
		}),
		'Get all payments',
		'read',
	),
	'crm.listPipelineSteps': operation(
		'crm.listPipelineSteps',
		'GET',
		'/crm/v1/pipelines/{pipelineId}/steps',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmPipelineStep) }),
		'Get pipeline steps',
		'read',
	),
	'crm.listPipelines': operation(
		'crm.listPipelines',
		'GET',
		'/crm/v1/pipelines',
		z.strictObject({}),
		z.object({ success: z.boolean(), data: z.array(outputCrmPipeline) }),
		'Get a list of pipelines',
		'read',
	),
	'crm.listProductCategories': operation(
		'crm.listProductCategories',
		'GET',
		'/crm/v1/products/categories',
		z.strictObject({}),
		z.object({ success: z.boolean(), data: outputCrmProductCategoryTree }),
		'Get product categories',
		'read',
	),
	'crm.listTaskChecklists': operation(
		'crm.listTaskChecklists',
		'GET',
		'/crm/v1/tasks/{taskId}/checklists',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmTaskChecklist) }),
		'Get task checklists',
		'read',
	),
	'crm.listTaskComments': operation(
		'crm.listTaskComments',
		'GET',
		'/crm/v1/tasks/{taskId}/comments',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			message: z.string().max(5000).optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		outputCrmCommentList,
		'Get task comments',
		'read',
	),
	'crm.listTaskTags': operation(
		'crm.listTaskTags',
		'GET',
		'/crm/v1/task-tags',
		z.strictObject({
			name: z.string().max(64).optional(),
			search: z.string().max(64).optional(),
		}),
		z.object({ success: z.boolean(), data: z.array(outputCrmTag) }),
		'Get task tags',
		'read',
	),
	'crm.listUsers': operation(
		'crm.listUsers',
		'GET',
		'/crm/v1/users',
		z.strictObject({}),
		z.object({ success: z.boolean(), data: z.array(outputCrmUser) }),
		'Get a list of team members',
		'read',
	),
};
const batch320 = {
	'crm.removeCustomTabAttributes': operation(
		'crm.removeCustomTabAttributes',
		'DELETE',
		'/crm/v1/custom-tab/{customTabId}/relation',
		z.strictObject({
			customTabId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmCustomTabRelationRequest,
		}),
		z.array(z.number().refine(Number.isInteger)),
		'Remove attributes from a custom tab',
		'destructive',
	),
	'crm.removeProductFromDeal': operation(
		'crm.removeProductFromDeal',
		'DELETE',
		'/crm/v1/products/categories/{categoryId}/{productId}/deals/{headId}',
		z.strictObject({
			categoryId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			productId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			headId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Remove a product from a deal',
		'destructive',
		204,
	),
	'crm.searchCompanies': operation(
		'crm.searchCompanies',
		'POST',
		'/crm/v1/companies/list',
		z.strictObject({ body: inputCrmCompanySearchRequest }),
		z.object({
			data: z.array(outputCrmCompany),
			metadata: outputCrmSearchMeta,
		}),
		'Search companies',
		'read',
	),
	'crm.searchCompaniesShort': operation(
		'crm.searchCompaniesShort',
		'POST',
		'/crm/v1/companies/short-data',
		z.strictObject({ body: inputCrmCompanySearchRequest }),
		z.object({
			data: z.array(outputCrmCompanyShort),
			metadata: outputCrmSearchMeta,
		}),
		'Search companies (short data)',
		'read',
	),
	'crm.searchContacts': operation(
		'crm.searchContacts',
		'POST',
		'/crm/v1/contacts/get-list',
		z.strictObject({ body: inputCrmContactSearchRequest }),
		z.object({ success: z.boolean(), data: outputCrmContactSearchResult }),
		'Search contacts',
		'read',
	),
	'crm.searchContactsByEmail': operation(
		'crm.searchContactsByEmail',
		'POST',
		'/crm/v1/contacts/get-list-by-email',
		z.strictObject({
			body: z.strictObject({
				email: z.email(),
				isEmailFullSearch: z.boolean().nullable().optional(),
			}),
		}),
		z.object({ success: z.boolean(), data: outputCrmContactSearchResult }),
		'Search contacts by email',
		'read',
	),
	'crm.searchDeals': operation(
		'crm.searchDeals',
		'POST',
		'/crm/v1/deals/get-list',
		z.strictObject({ body: inputCrmDealSearchRequest }),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmDeal),
			meta: outputCrmListMeta,
		}),
		'Search deals',
		'read',
	),
	'crm.searchProducts': operation(
		'crm.searchProducts',
		'POST',
		'/crm/v1/products/all',
		z.strictObject({ body: inputCrmProductSearchRequest }),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmProductListItem),
			total: z.number().refine(Number.isInteger),
			totalSubscription: z.number().refine(Number.isInteger),
		}),
		'Search products',
		'read',
	),
	'crm.searchTasks': operation(
		'crm.searchTasks',
		'POST',
		'/crm/v1/tasks/list',
		z.strictObject({ body: inputCrmTaskSearchRequest }),
		z.object({
			data: z.array(outputCrmTaskListItem),
			meta: outputCrmSearchMeta,
		}),
		'Search tasks',
		'read',
	),
	'crm.setCompanyAttributeValue': operation(
		'crm.setCompanyAttributeValue',
		'POST',
		'/crm/v1/companies/{companyId}/attributes',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmSetAttributeValueRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmEntityAttributeValue }),
		'Set a company attribute value',
		'write',
	),
	'crm.setContactAttributeValue': operation(
		'crm.setContactAttributeValue',
		'POST',
		'/crm/v1/contacts/{contactId}/attributes',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmSetAttributeValueRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmEntityAttributeValue }),
		'Set a contact attribute value',
		'write',
	),
	'crm.setDealAttributeValue': operation(
		'crm.setDealAttributeValue',
		'POST',
		'/crm/v1/deals/{dealId}/attributes',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmSetAttributeValueRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmEntityAttributeValue }),
		'Set a deal attribute value',
		'write',
	),
	'crm.setDealExpiration': operation(
		'crm.setDealExpiration',
		'PUT',
		'/crm/v1/deals/{dealId}/expiration',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmSetDealExpirationRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmDealExpiration }),
		'Set a deal expiration date',
		'write',
	),
	'crm.setTaskAttributeValue': operation(
		'crm.setTaskAttributeValue',
		'POST',
		'/crm/v1/tasks/{taskId}/attributes',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ attributeId: z.int(), value: z.string() }),
		}),
		z.object({
			success: z.boolean(),
			data: z.array(outputCrmTaskAttributeValueRecord),
		}),
		'Set a task attribute value',
		'write',
	),
	'crm.setTaskParent': operation(
		'crm.setTaskParent',
		'POST',
		'/crm/v1/tasks/{taskId}/parent',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ parentId: z.int().nullable() }),
		}),
		outputCrmEmptySuccessResponse,
		'Set a parent task',
		'write',
	),
	'crm.updateAttachment': operation(
		'crm.updateAttachment',
		'PUT',
		'/crm/v1/attachments/{attachmentId}',
		z.strictObject({
			attachmentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ link: z.string().max(255) }),
		}),
		z.object({ success: z.boolean(), data: outputCrmAttachment }),
		'Update an attachment',
		'write',
	),
	'crm.updateBoard': operation(
		'crm.updateBoard',
		'PUT',
		'/crm/v1/boards/{boardId}',
		z.strictObject({
			boardId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateBoardRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmBoard }),
		'Update a board',
		'write',
	),
	'crm.updateBoardAttribute': operation(
		'crm.updateBoardAttribute',
		'PUT',
		'/crm/v1/boards/{boardId}/attributes/{attributeId}',
		z.strictObject({
			boardId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateBoardAttributeRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmBoardAttribute }),
		'Update a task attribute',
		'write',
	),
	'crm.updateBoardStep': operation(
		'crm.updateBoardStep',
		'PUT',
		'/crm/v1/boards/{boardId}/steps/{stepId}',
		z.strictObject({
			boardId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			stepId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateBoardStepRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmBoardStep }),
		'Update a board step',
		'write',
	),
	'crm.updateChecklistItem': operation(
		'crm.updateChecklistItem',
		'PUT',
		'/crm/v1/checklists/{checklistId}/items/{itemId}',
		z.strictObject({
			checklistId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			itemId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().max(250).optional(),
				isDone: z.int().optional(),
			}),
		}),
		z.object({ success: z.boolean(), data: outputCrmChecklistItem }),
		'Update a checklist item',
		'write',
	),
	'crm.updateCompany': operation(
		'crm.updateCompany',
		'PUT',
		'/crm/v1/companies/{companyId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateCompanyRequest,
		}),
		outputCrmCompanyShort,
		'Update a company',
		'write',
	),
	'crm.updateCompanyAttribute': operation(
		'crm.updateCompanyAttribute',
		'PUT',
		'/crm/v1/companies/attributes/{attributeId}',
		z.strictObject({
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateEntityAttributeRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmEntityAttribute }),
		'Update a company attribute',
		'write',
	),
	'crm.updateCompanyAttributeValue': operation(
		'crm.updateCompanyAttributeValue',
		'PUT',
		'/crm/v1/companies/{companyId}/attributes/{attributeId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateAttributeValueRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmEntityAttributeValue }),
		'Update a company attribute value',
		'write',
	),
	'crm.updateCompanyComment': operation(
		'crm.updateCompanyComment',
		'PUT',
		'/crm/v1/companies/{companyId}/comments/{commentId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			commentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateCommentRequest,
		}),
		outputCrmComment,
		'Update a company comment',
		'write',
	),
	'crm.updateCompanyEmail': operation(
		'crm.updateCompanyEmail',
		'PUT',
		'/crm/v1/companies/{companyId}/emails/{emailId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			emailId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ email: z.email(), isMain: z.boolean() }),
		}),
		outputCrmCompanyEmail,
		'Update a company email',
		'write',
	),
	'crm.updateCompanyMessenger': operation(
		'crm.updateCompanyMessenger',
		'PUT',
		'/crm/v1/companies/{companyId}/messengers/{messengerId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			messengerId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ login: z.string().max(255) }),
		}),
		z.object({ status: z.literal(204) }),
		'Update a company messenger',
		'write',
		204,
	),
	'crm.updateCompanyPhone': operation(
		'crm.updateCompanyPhone',
		'PUT',
		'/crm/v1/companies/{companyId}/phones/{phoneId}',
		z.strictObject({
			companyId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			phoneId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ phone: z.string(), isMain: z.boolean() }),
		}),
		outputCrmCompanyPhone,
		'Update a company phone',
		'write',
	),
	'crm.updateContact': operation(
		'crm.updateContact',
		'PUT',
		'/crm/v1/contacts/{contactId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateContactRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmContact }),
		'Update a contact',
		'write',
	),
	'crm.updateContactAttribute': operation(
		'crm.updateContactAttribute',
		'PUT',
		'/crm/v1/contacts/attributes/{attributeId}',
		z.strictObject({
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateEntityAttributeRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmEntityAttribute }),
		'Update a contact attribute',
		'write',
	),
	'crm.updateContactAttributeValue': operation(
		'crm.updateContactAttributeValue',
		'PUT',
		'/crm/v1/contacts/{contactId}/attributes/{attributeId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateAttributeValueRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmEntityAttributeValue }),
		'Update a contact attribute value',
		'write',
	),
	'crm.updateContactComment': operation(
		'crm.updateContactComment',
		'PUT',
		'/crm/v1/contacts/{contactId}/comments/{commentId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			commentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateCommentRequest,
		}),
		outputCrmComment,
		'Update a contact comment',
		'write',
	),
	'crm.updateContactEmail': operation(
		'crm.updateContactEmail',
		'PUT',
		'/crm/v1/contacts/{contactId}/emails/{emailId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			emailId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				email: z.string().min(1).max(128),
				isMain: z.boolean().nullable().optional(),
			}),
		}),
		z.object({ success: z.boolean(), data: outputCrmContactEmail }),
		'Update a contact email',
		'write',
	),
	'crm.updateContactMessenger': operation(
		'crm.updateContactMessenger',
		'PUT',
		'/crm/v1/contacts/{contactId}/messengers/{messengerId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			messengerId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmSaveContactMessengerRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmContactMessenger }),
		'Update a contact messenger',
		'write',
	),
	'crm.updateContactPhone': operation(
		'crm.updateContactPhone',
		'PUT',
		'/crm/v1/contacts/{contactId}/phones/{phoneId}',
		z.strictObject({
			contactId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			phoneId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				phone: z.string(),
				isMain: z.boolean().nullable().optional(),
			}),
		}),
		z.object({ success: z.boolean(), data: outputCrmContactPhone }),
		'Update a contact phone',
		'write',
	),
	'crm.updateContactTag': operation(
		'crm.updateContactTag',
		'PUT',
		'/crm/v1/contact-tags/{tagId}',
		z.strictObject({
			tagId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateTagRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmTag }),
		'Update a contact tag',
		'write',
	),
	'crm.updateCustomTab': operation(
		'crm.updateCustomTab',
		'PUT',
		'/crm/v1/custom-tab/{customTabId}',
		z.strictObject({
			customTabId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				entityType: inputCrmCustomTabEntityType,
				entityId: z.int().nullable().optional(),
				name: z.string().max(128).optional(),
				order: z.int().min(1).optional(),
				isVisible: z.boolean().optional(),
			}),
		}),
		outputCrmCustomTabShort,
		'Update a custom tab',
		'write',
	),
	'crm.updateDeal': operation(
		'crm.updateDeal',
		'PUT',
		'/crm/v1/deals/{dealId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateDealRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmDeal }),
		'Update a deal',
		'write',
	),
	'crm.updateDealAttribute': operation(
		'crm.updateDealAttribute',
		'PUT',
		'/crm/v1/pipelines/{pipelineId}/attributes/{attributeId}',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateEntityAttributeRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmEntityAttribute }),
		'Update a deal attribute',
		'write',
	),
	'crm.updateDealAttributeValue': operation(
		'crm.updateDealAttributeValue',
		'PUT',
		'/crm/v1/deals/{dealId}/attributes/{attributeId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateAttributeValueRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmEntityAttributeValue }),
		'Update a deal attribute value',
		'write',
	),
	'crm.updateDealComment': operation(
		'crm.updateDealComment',
		'PUT',
		'/crm/v1/deals/{dealId}/comments/{commentId}',
		z.strictObject({
			dealId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			commentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateCommentRequest,
		}),
		outputCrmComment,
		'Update a deal comment',
		'write',
	),
};
const batch360 = {
	'crm.updateDealExpense': operation(
		'crm.updateDealExpense',
		'PUT',
		'/crm/v1/deal-expenses/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateDealExpenseRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmDealExpense }),
		'Update a deal expense',
		'write',
	),
	'crm.updateDealProduct': operation(
		'crm.updateDealProduct',
		'PUT',
		'/crm/v1/products/deals/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateDealProductRequest,
		}),
		outputCrmEmptySuccessResponse,
		'Update a product in a deal',
		'write',
	),
	'crm.updateFailReason': operation(
		'crm.updateFailReason',
		'PUT',
		'/crm/v1/pipelines/{pipelineId}/fail-reasons/{reasonId}',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			reasonId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateFailReasonRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmFailReason }),
		'Update a fail reason',
		'write',
	),
	'crm.updateManagerSettings': operation(
		'crm.updateManagerSettings',
		'PUT',
		'/crm/v1/manager-settings/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				responsibleIds: z.array(z.int()).nullable().optional(),
			}),
		}),
		outputCrmManagerSetting,
		'Update manager settings',
		'write',
	),
	'crm.updatePipeline': operation(
		'crm.updatePipeline',
		'PUT',
		'/crm/v1/pipelines/{pipelineId}',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdatePipelineRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmPipeline }),
		'Update a pipeline',
		'write',
	),
	'crm.updatePipelineStep': operation(
		'crm.updatePipelineStep',
		'PUT',
		'/crm/v1/pipelines/{pipelineId}/steps/{stepId}',
		z.strictObject({
			pipelineId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			stepId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmSavePipelineStepRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmPipelineStep }),
		'Update a pipeline step',
		'write',
	),
	'crm.updateProduct': operation(
		'crm.updateProduct',
		'PUT',
		'/crm/v1/products/{productId}',
		z.strictObject({
			productId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateProductRequest,
		}),
		z.object({ status: z.enum(['success']), data: outputCrmProduct }),
		'Update a product',
		'write',
	),
	'crm.updateProductCategory': operation(
		'crm.updateProductCategory',
		'PUT',
		'/crm/v1/products/categories/{categoryId}',
		z.strictObject({
			categoryId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateProductCategoryRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmProductCategory }),
		'Update a product category',
		'write',
	),
	'crm.updateProductPrices': operation(
		'crm.updateProductPrices',
		'PUT',
		'/crm/v1/products/{productId}/prices',
		z.strictObject({
			productId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				prices: z.array(inputCrmUpdateProductPriceInput),
			}),
		}),
		outputCrmEmptySuccessResponse,
		'Update product prices',
		'write',
	),
	'crm.updateProductSections': operation(
		'crm.updateProductSections',
		'PUT',
		'/crm/v1/products/{productId}/sections',
		z.strictObject({
			productId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				sections: z.array(inputCrmUpdateProductSectionInput),
			}),
		}),
		outputCrmEmptySuccessResponse,
		'Update product sections',
		'write',
	),
	'crm.updateTask': operation(
		'crm.updateTask',
		'PUT',
		'/crm/v1/tasks/{taskId}',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateTaskRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmTask }),
		'Update a task',
		'write',
	),
	'crm.updateTaskAttributeValue': operation(
		'crm.updateTaskAttributeValue',
		'PUT',
		'/crm/v1/{boardId}/attributes/{attributeId}/values/{valueId}',
		z.strictObject({
			boardId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attributeId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			valueId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ value: z.string() }),
		}),
		outputCrmEmptySuccessResponse,
		'Update a task attribute value',
		'write',
	),
	'crm.updateTaskChecklist': operation(
		'crm.updateTaskChecklist',
		'PUT',
		'/crm/v1/tasks/{taskId}/checklists/{checklistId}/single',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			checklistId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ name: z.string().max(250) }),
		}),
		z.object({ success: z.boolean(), data: outputCrmTaskChecklistShort }),
		'Rename a checklist',
		'write',
	),
	'crm.updateTaskChecklists': operation(
		'crm.updateTaskChecklists',
		'PUT',
		'/crm/v1/tasks/{taskId}/checklists',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				checklists: z.array(inputCrmChecklistUpdateInput),
			}),
		}),
		outputCrmEmptySuccessResponse,
		'Update checklists with items',
		'write',
	),
	'crm.updateTaskComment': operation(
		'crm.updateTaskComment',
		'PUT',
		'/crm/v1/tasks/{taskId}/comments/{commentId}',
		z.strictObject({
			taskId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			commentId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateCommentRequest,
		}),
		outputCrmComment,
		'Update a task comment',
		'write',
	),
	'crm.updateTaskTag': operation(
		'crm.updateTaskTag',
		'PUT',
		'/crm/v1/task-tags/{tagId}',
		z.strictObject({
			tagId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCrmUpdateTagRequest,
		}),
		z.object({ success: z.boolean(), data: outputCrmTag }),
		'Update a task tag',
		'write',
	),
	'edu.batchCopyCourseContent': operation(
		'edu.batchCopyCourseContent',
		'POST',
		'/edu/public/v1/courses/{courseId}/batch/copy',
		z.strictObject({
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduBatchCopyCourseContentRequest,
		}),
		z.array(z.json()),
		'Copy course content to another course',
		'destructive',
	),
	'edu.batchDeleteCourseContent': operation(
		'edu.batchDeleteCourseContent',
		'DELETE',
		'/edu/public/v1/courses/{courseId}/batch/delete',
		z.strictObject({
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduBatchDeleteCourseContentRequest,
		}),
		z.array(z.json()),
		'Delete course content in bulk',
		'destructive',
	),
	'edu.batchUpdateCourseContentAccess': operation(
		'edu.batchUpdateCourseContentAccess',
		'POST',
		'/edu/public/v1/courses/{courseId}/batch/access',
		z.strictObject({
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduBatchUpdateCourseContentAccessRequest,
		}),
		z.array(z.json()),
		'Change status of course content in bulk',
		'destructive',
	),
	'edu.changeStudentCourseProgress': operation(
		'edu.changeStudentCourseProgress',
		'POST',
		'/edu/public/v1/students/{courseId}/change-progress',
		z.strictObject({
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduChangeStudentCourseProgressRequest,
		}),
		z.object({ status: z.literal(204) }),
		'Change student progress on lessons and tests',
		'write',
		204,
	),
	'edu.changeStudentCourseStatus': operation(
		'edu.changeStudentCourseStatus',
		'POST',
		'/edu/public/v1/students/{courseId}/change-status',
		z.strictObject({
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduChangeStudentCourseStatusRequest,
		}),
		z.object({ status: z.literal(204) }),
		'Change student course completion status',
		'write',
		204,
	),
	'edu.checkSubdomainName': operation(
		'edu.checkSubdomainName',
		'GET',
		'/edu/public/v1/domains/{name}/{systemDomainId}/check',
		z.strictObject({
			name: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			systemDomainId: z
				.int()
				.min(0)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputEduSubdomainAvailability,
		'Check that a subdomain is free',
		'read',
	),
	'edu.createCertificateSection': operation(
		'edu.createCertificateSection',
		'POST',
		'/edu/public/v1/{schoolId}/{courseId}/certificate-section',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduCreateCertificateSectionRequest,
		}),
		outputEduCertificateSectionResponse,
		'Create certificate section',
		'write',
	),
	'edu.createCourse': operation(
		'edu.createCourse',
		'POST',
		'/edu/public/v1/courses',
		z.strictObject({ body: inputEduCreateCourseRequest }),
		outputEduCourseDetails,
		'Create course',
		'write',
	),
	'edu.createCourseTariff': operation(
		'edu.createCourseTariff',
		'POST',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduCourseTariffRequest,
		}),
		outputEduShortCourseTariff,
		'Create course tariff',
		'write',
	),
	'edu.createForm': operation(
		'edu.createForm',
		'POST',
		'/edu/public/v1/{schoolId}/{courseId}/form',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduSaveFormRequest,
		}),
		outputEduFormResponse,
		'Create form',
		'write',
	),
	'edu.createHomework': operation(
		'edu.createHomework',
		'POST',
		'/edu/public/v1/homework/{schoolId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduCreateHomeworkRequest,
		}),
		outputEduHomeworkTaskDetails,
		'Create homework task',
		'write',
	),
	'edu.createLesson': operation(
		'edu.createLesson',
		'POST',
		'/edu/public/v1/courses/{schoolId}/{courseId}/lesson',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduCreateLessonRequest,
		}),
		outputEduLesson,
		'Create lesson',
		'write',
	),
	'edu.createPaymentMethod': operation(
		'edu.createPaymentMethod',
		'POST',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/payment-method',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduCreatePaymentMethodRequest,
		}),
		outputEduTariffPaymentMethod,
		'Add payment method to a tariff',
		'destructive',
	),
	'edu.createSchool': operation(
		'edu.createSchool',
		'POST',
		'/edu/public/v1/schools',
		z.strictObject({ body: inputEduCreateSchoolRequest }),
		outputEduSchoolDetails,
		'Create school',
		'write',
	),
	'edu.createSection': operation(
		'edu.createSection',
		'POST',
		'/edu/public/v1/courses/{schoolId}/{courseId}/section',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduCreateSectionRequest,
		}),
		outputEduSection,
		'Create section',
		'write',
	),
	'edu.createStudent': operation(
		'edu.createStudent',
		'POST',
		'/edu/public/v1/students',
		z.strictObject({ body: inputEduCreateStudentRequest }),
		outputEduStudent,
		'Create student',
		'destructive',
	),
	'edu.createTariffRenewal': operation(
		'edu.createTariffRenewal',
		'POST',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/tariff-renewal',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduTariffRenewalRequest,
		}),
		outputEduTariffRenewalItem,
		'Create tariff renewal',
		'write',
	),
	'edu.createTest': operation(
		'edu.createTest',
		'POST',
		'/edu/public/v1/{schoolId}/{courseId}/tests',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduCreateTestRequest,
		}),
		outputEduTest,
		'Create test',
		'destructive',
	),
	'edu.deleteCertificateSection': operation(
		'edu.deleteCertificateSection',
		'DELETE',
		'/edu/public/v1/{schoolId}/{courseId}/certificate-section/{certificateSectionId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			certificateSectionId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete certificate section',
		'destructive',
		204,
	),
	'edu.deleteCourse': operation(
		'edu.deleteCourse',
		'DELETE',
		'/edu/public/v1/courses/{schoolId}/{courseId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete course',
		'destructive',
		204,
	),
	'edu.deleteCourseTariff': operation(
		'edu.deleteCourseTariff',
		'DELETE',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduDeleteCourseTariffRequest,
		}),
		z.object({ status: z.literal(204) }),
		'Delete course tariff',
		'destructive',
		204,
	),
	'edu.deleteForm': operation(
		'edu.deleteForm',
		'DELETE',
		'/edu/public/v1/{schoolId}/{courseId}/form/{formId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			formId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete form',
		'destructive',
		204,
	),
	'edu.deleteHomework': operation(
		'edu.deleteHomework',
		'DELETE',
		'/edu/public/v1/homework/{schoolId}/{courseId}/{homeworkId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			homeworkId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete homework task',
		'destructive',
		204,
	),
	'edu.deleteLesson': operation(
		'edu.deleteLesson',
		'DELETE',
		'/edu/public/v1/courses/{schoolId}/{courseId}/lesson/{lessonId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			lessonId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete lesson',
		'destructive',
		204,
	),
};
const batch400 = {
	'edu.deletePaymentMethod': operation(
		'edu.deletePaymentMethod',
		'DELETE',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/payment-method/{paymentId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			paymentId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete payment method',
		'destructive',
		204,
	),
	'edu.deleteSchool': operation(
		'edu.deleteSchool',
		'DELETE',
		'/edu/public/v1/schools/{schoolId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete school',
		'destructive',
		204,
	),
	'edu.deleteSection': operation(
		'edu.deleteSection',
		'DELETE',
		'/edu/public/v1/courses/{schoolId}/{courseId}/section/{sectionId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			sectionId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete section',
		'destructive',
		204,
	),
	'edu.deleteStudent': operation(
		'edu.deleteStudent',
		'DELETE',
		'/edu/public/v1/students/{studentId}',
		z.strictObject({
			studentId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete student from school',
		'destructive',
		204,
	),
	'edu.deleteTariffAdvertisingText': operation(
		'edu.deleteTariffAdvertisingText',
		'DELETE',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/advertising-text',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete tariff advertising text',
		'destructive',
		204,
	),
	'edu.deleteTariffRenewal': operation(
		'edu.deleteTariffRenewal',
		'DELETE',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/tariff-renewal/{id}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			id: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete tariff renewal',
		'destructive',
		204,
	),
	'edu.deleteTest': operation(
		'edu.deleteTest',
		'DELETE',
		'/edu/public/v1/{schoolId}/{courseId}/tests/{testId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			testId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete test',
		'destructive',
		204,
	),
	'edu.duplicateCourse': operation(
		'edu.duplicateCourse',
		'POST',
		'/edu/public/v1/courses/{schoolId}/{courseId}/duplicate',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduDuplicateCourseRequest,
		}),
		outputEduCourseDetails,
		'Duplicate course',
		'write',
	),
	'edu.duplicateCourseTariff': operation(
		'edu.duplicateCourseTariff',
		'POST',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/duplicate',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputEduShortCourseTariff,
		'Duplicate course tariff',
		'write',
	),
	'edu.getStudentCourseStatistics': operation(
		'edu.getStudentCourseStatistics',
		'GET',
		'/edu/public/v1/students/course-statistics/{studentId}',
		z.strictObject({
			studentId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputEduStudentCourseStatisticsResponse,
		'Get student course statistics',
		'read',
	),
	'edu.getStudentHomework': operation(
		'edu.getStudentHomework',
		'GET',
		'/edu/public/v1/homeworks/{studentHomeworkId}',
		z.strictObject({
			studentHomeworkId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputEduStudentHomeworkResponse,
		'Get student homework',
		'read',
	),
	'edu.listCourseGroups': operation(
		'edu.listCourseGroups',
		'GET',
		'/edu/public/v1/groups/{courseId}',
		z.strictObject({
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputEduStudentGroup),
		'List students groups by course',
		'read',
	),
	'edu.listCourseLessonsContent': operation(
		'edu.listCourseLessonsContent',
		'GET',
		'/edu/public/v1/courses/{schoolId}/{courseId}/lessons/content',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputEduLessonContentList,
		'Get content of all course lessons',
		'read',
	),
	'edu.listCourseSectionsWithLessons': operation(
		'edu.listCourseSectionsWithLessons',
		'GET',
		'/edu/public/v1/courses/{schoolId}/{courseId}/lessons',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			dateFrom: z.string().optional(),
			dateTo: z.string().optional(),
			rating: z.int().min(1).max(5).optional(),
			access: z.enum(['closed', 'opened', 'planned', 'hidden']).optional(),
			module: z.enum(['section', 'lesson', 'test']).optional(),
		}),
		z.array(outputEduCourseStructureSection),
		'Get course structure',
		'read',
	),
	'edu.listCourseTariffs': operation(
		'edu.listCourseTariffs',
		'GET',
		'/edu/public/v1/courses/{courseId}/tariffs',
		z.strictObject({
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			'ids[]': z.array(z.int()).optional(),
			'excludeIds[]': z.array(z.int()).optional(),
			status: z.int().optional(),
		}),
		z.array(outputEduCourseTariff),
		'Get course tariffs',
		'read',
	),
	'edu.listCourses': operation(
		'edu.listCourses',
		'GET',
		'/edu/public/v1/courses',
		z.strictObject({}),
		outputEduCourseList,
		'Get all courses for user',
		'read',
	),
	'edu.listDomains': operation(
		'edu.listDomains',
		'GET',
		'/edu/public/v1/domains',
		z.strictObject({}),
		z.array(outputEduDomain),
		'Get domains of the user',
		'read',
	),
	'edu.listHomeworksForChecking': operation(
		'edu.listHomeworksForChecking',
		'GET',
		'/edu/public/v1/homeworks/list/checking',
		z.strictObject({
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0),
			status: z
				.enum([
					'checking',
					'accepted',
					'declined',
					'autoAccepted',
					'rework',
					'acceptedWithoutAnswer',
					'messageFromStudent',
					'acceptWithRate',
				])
				.optional(),
			courseId: z.int().optional(),
			schoolId: z.int().optional(),
		}),
		outputEduStudentHomeworkList,
		'List student homeworks by review status',
		'read',
	),
	'edu.listSchools': operation(
		'edu.listSchools',
		'GET',
		'/edu/public/v1/schools',
		z.strictObject({}),
		z.array(outputEduSchool),
		'Get list of schools',
		'read',
	),
	'edu.listSections': operation(
		'edu.listSections',
		'GET',
		'/edu/public/v1/courses/{schoolId}/{courseId}/section',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputEduSection),
		'List sections',
		'read',
	),
	'edu.listSystemDomains': operation(
		'edu.listSystemDomains',
		'GET',
		'/edu/public/v1/domains/available',
		z.strictObject({}),
		z.array(outputEduSystemDomain),
		'Get system domains',
		'read',
	),
	'edu.listTags': operation(
		'edu.listTags',
		'GET',
		'/edu/public/v1/tags',
		z.strictObject({}),
		z.array(outputEduTag),
		'Get list of tags',
		'read',
	),
	'edu.markStudentsAsPaid': operation(
		'edu.markStudentsAsPaid',
		'POST',
		'/edu/public/v1/students/{courseId}/mark-as-paid',
		z.strictObject({
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduMarkStudentsAsPaidRequest,
		}),
		z.object({ status: z.literal(204) }),
		'Mark students as paid',
		'write',
		204,
	),
	'edu.rateStudentHomework': operation(
		'edu.rateStudentHomework',
		'POST',
		'/edu/public/v1/homeworks/{studentHomeworkId}/rate',
		z.strictObject({
			studentHomeworkId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduRateStudentHomeworkRequest,
		}),
		z.object({ status: z.literal(204) }),
		'Accept a student homework or send it for rework',
		'destructive',
		204,
	),
	'edu.removeStudentFromCourse': operation(
		'edu.removeStudentFromCourse',
		'DELETE',
		'/edu/public/v1/students/{studentId}/{courseId}',
		z.strictObject({
			studentId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete student from course',
		'destructive',
		204,
	),
	'edu.reorderCourseTariffs': operation(
		'edu.reorderCourseTariffs',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/order',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduReorderCourseTariffsRequest,
		}),
		outputEduCourseTariffDetailsList,
		'Set order of course tariffs',
		'destructive',
	),
	'edu.reorderSchools': operation(
		'edu.reorderSchools',
		'PUT',
		'/edu/public/v1/schools/order',
		z.strictObject({ body: inputEduReorderSchoolsRequest }),
		z.array(outputEduSchool),
		'Set order of schools',
		'destructive',
	),
	'edu.saveFormQuestions': operation(
		'edu.saveFormQuestions',
		'POST',
		'/edu/public/v1/{schoolId}/{courseId}/form/{formId}/questions',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			formId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduSaveFormQuestionsRequest,
		}),
		outputEduFormQuestionList,
		'Save form questions',
		'write',
	),
	'edu.saveTestQuestions': operation(
		'edu.saveTestQuestions',
		'POST',
		'/edu/public/v1/{schoolId}/{courseId}/tests/{testId}/questions',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			testId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduSaveTestQuestionsRequest,
		}),
		z.array(outputEduTestQuestion),
		'Save test questions',
		'destructive',
	),
	'edu.searchAuditory': operation(
		'edu.searchAuditory',
		'POST',
		'/edu/public/v1/students/auditory',
		z.strictObject({ body: inputEduSearchAuditoryRequest }),
		outputEduAuditoryStudentList,
		'Search students across all courses',
		'read',
	),
	'edu.searchCourseStudents': operation(
		'edu.searchCourseStudents',
		'POST',
		'/edu/public/v1/students/by-course/{courseId}',
		z.strictObject({
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduSearchCourseStudentsRequest,
		}),
		outputEduCourseStudentList,
		'Search students of a course',
		'read',
	),
	'edu.updateCertificateSection': operation(
		'edu.updateCertificateSection',
		'PUT',
		'/edu/public/v1/{schoolId}/{courseId}/certificate-section',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateCertificateSectionRequest,
		}),
		outputEduCertificateSectionResponse,
		'Update certificate section',
		'write',
	),
	'edu.updateCourse': operation(
		'edu.updateCourse',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateCourseRequest,
		}),
		outputEduCourseDetails,
		'Update course',
		'write',
	),
	'edu.updateCourseTariff': operation(
		'edu.updateCourseTariff',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduCourseTariffRequest,
		}),
		outputEduShortCourseTariff,
		'Update course tariff',
		'write',
	),
	'edu.updateCourseTariffSettings': operation(
		'edu.updateCourseTariffSettings',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/settings',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateCourseTariffSettingsRequest,
		}),
		outputEduTariffSettings,
		'Update tariff availability settings',
		'write',
	),
	'edu.updateForm': operation(
		'edu.updateForm',
		'PUT',
		'/edu/public/v1/{schoolId}/{courseId}/form/{formId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			formId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduSaveFormRequest,
		}),
		outputEduFormResponse,
		'Update form',
		'write',
	),
	'edu.updateHomework': operation(
		'edu.updateHomework',
		'PUT',
		'/edu/public/v1/homework/{schoolId}/{homeworkId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			homeworkId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateHomeworkRequest,
		}),
		outputEduHomeworkTaskDetails,
		'Update homework task',
		'write',
	),
	'edu.updateLesson': operation(
		'edu.updateLesson',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/lesson/{lessonId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			lessonId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateLessonRequest,
		}),
		outputEduLesson,
		'Update lesson',
		'write',
	),
	'edu.updatePaymentMethod': operation(
		'edu.updatePaymentMethod',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/payment-method/{paymentId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			paymentId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdatePaymentMethodRequest,
		}),
		outputEduTariffPaymentMethod,
		'Update payment method',
		'destructive',
	),
	'edu.updateSchool': operation(
		'edu.updateSchool',
		'PUT',
		'/edu/public/v1/schools/{schoolId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateSchoolRequest,
		}),
		outputEduSchoolDetails,
		'Update school',
		'write',
	),
};
const batch440 = {
	'edu.updateSection': operation(
		'edu.updateSection',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/section/{sectionId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			sectionId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateSectionRequest,
		}),
		outputEduSection,
		'Update section',
		'write',
	),
	'edu.updateStudentsAvailabilityDate': operation(
		'edu.updateStudentsAvailabilityDate',
		'POST',
		'/edu/public/v1/students/{courseId}/update-availability-date',
		z.strictObject({
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateStudentsAvailabilityDateRequest,
		}),
		z.object({ status: z.literal(204) }),
		"Set or extend students' course access date",
		'destructive',
		204,
	),
	'edu.updateTariffAccessRestriction': operation(
		'edu.updateTariffAccessRestriction',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/access-restriction-settings',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateTariffAccessRestrictionRequest,
		}),
		outputEduTariffAccessRestriction,
		'Set course access duration for a tariff',
		'write',
	),
	'edu.updateTariffContentAccess': operation(
		'edu.updateTariffContentAccess',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/accesses/contents/{courseTariffId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateTariffContentAccessRequest,
		}),
		z.array(outputEduTariffContentAccess),
		'Set course content available on a tariff',
		'write',
	),
	'edu.updateTariffFunctionalityAccess': operation(
		'edu.updateTariffFunctionalityAccess',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/accesses/functionality/{courseTariffId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateTariffFunctionalityAccessRequest,
		}),
		z.array(outputEduTariffFunctionality),
		'Set functionality available on a tariff',
		'write',
	),
	'edu.updateTariffRenewal': operation(
		'edu.updateTariffRenewal',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/tariff-renewal/{id}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			id: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduTariffRenewalRequest,
		}),
		outputEduTariffRenewalItem,
		'Update tariff renewal',
		'write',
	),
	'edu.updateTariffsEntityAccess': operation(
		'edu.updateTariffsEntityAccess',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/accesses/entities',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateTariffsEntityAccessRequest,
		}),
		z.array(z.array(outputEduTariffContentAccess)),
		'Set course content available on several tariffs',
		'write',
	),
	'edu.updateTest': operation(
		'edu.updateTest',
		'PUT',
		'/edu/public/v1/{schoolId}/{courseId}/tests/{testId}',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			testId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpdateTestRequest,
		}),
		outputEduTest,
		'Update test',
		'destructive',
	),
	'edu.upsertTariffAdvertisingText': operation(
		'edu.upsertTariffAdvertisingText',
		'PUT',
		'/edu/public/v1/courses/{schoolId}/{courseId}/tariffs/{courseTariffId}/advertising-text',
		z.strictObject({
			schoolId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseId: z
				.int()
				.min(1)
				.max(9999999999)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			courseTariffId: z
				.int()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEduUpsertTariffAdvertisingTextRequest,
		}),
		outputEduTariffAdvertisingText,
		'Set tariff advertising text',
		'write',
	),
	'facebook.assignContactOperator': operation(
		'facebook.assignContactOperator',
		'POST',
		'/messenger/contacts/operators/assign',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				operator_id: z.int().min(1),
			}),
		}),
		outputFacebookBooleanResponse,
		'Assign a responsible operator to the chat.',
		'write',
	),
	'facebook.assignContactOperatorGroup': operation(
		'facebook.assignContactOperatorGroup',
		'POST',
		'/messenger/contacts/operators/assignGroup',
		z.strictObject({
			body: z.strictObject({ contact_id: z.string(), group_id: z.string() }),
		}),
		outputFacebookBooleanResponse,
		'Assign an operator group to the chat.',
		'write',
	),
	'facebook.closeContactChat': operation(
		'facebook.closeContactChat',
		'POST',
		'/messenger/contacts/closeChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputFacebookBooleanResponse,
		'Close chat for a contact',
		'write',
	),
	'facebook.createContactNote': operation(
		'facebook.createContactNote',
		'POST',
		'/messenger/contacts/createNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
			}),
		}),
		outputFacebookOperatorNoteResponse,
		'Send an operator note',
		'write',
	),
	'facebook.createTemplate': operation(
		'facebook.createTemplate',
		'POST',
		'/messenger/templates',
		z.strictObject({
			body: z.strictObject({
				bot_id: z.string(),
				category: z.enum(['UTILITY']).optional(),
				name: z.string(),
				language: z.string(),
				components: z.array(z.record(z.string(), z.json())),
			}),
		}),
		outputFacebookTemplateResponse,
		'Create a template',
		'write',
	),
	'facebook.deleteContact': operation(
		'facebook.deleteContact',
		'POST',
		'/messenger/contacts/delete',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputFacebookBooleanResponse,
		'Delete contact',
		'destructive',
	),
	'facebook.deleteContactNote': operation(
		'facebook.deleteContactNote',
		'POST',
		'/messenger/contacts/deleteNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				note_id: z.string(),
			}),
		}),
		outputFacebookOperatorNoteResponse,
		'Delete operator note',
		'destructive',
	),
	'facebook.deleteContactPauseAutomation': operation(
		'facebook.deleteContactPauseAutomation',
		'POST',
		'/messenger/contacts/deletePauseAutomation',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputFacebookBooleanResponse,
		'Resume autoflows for a contact',
		'destructive',
	),
	'facebook.deleteContactTag': operation(
		'facebook.deleteContactTag',
		'POST',
		'/messenger/contacts/deleteTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tag: z.string().min(1).max(32),
			}),
		}),
		outputFacebookIntegerResponse,
		'Remove a tag from a contact',
		'destructive',
	),
	'facebook.deleteContactVariable': operation(
		'facebook.deleteContactVariable',
		'POST',
		'/messenger/contacts/deleteVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variable_ids: z.array(z.string()).max(100).optional(),
				variable_names: z.array(z.string().max(255)).max(100).optional(),
			}),
		}),
		outputFacebookBooleanResponse,
		'Delete a variable from the selected contact',
		'destructive',
	),
	'facebook.deleteTemplate': operation(
		'facebook.deleteTemplate',
		'DELETE',
		'/messenger/templates/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			bot_id: z.string(),
		}),
		outputFacebookBooleanResponse,
		'Delete a template',
		'destructive',
	),
	'facebook.disableContact': operation(
		'facebook.disableContact',
		'POST',
		'/messenger/contacts/disable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputFacebookBooleanResponse,
		'Disable contact',
		'write',
	),
	'facebook.enableContact': operation(
		'facebook.enableContact',
		'POST',
		'/messenger/contacts/enable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputFacebookBooleanResponse,
		'Enable contact',
		'write',
	),
	'facebook.getAccount': operation(
		'facebook.getAccount',
		'GET',
		'/messenger/account',
		z.strictObject({}),
		outputFacebookAccountResponse,
		'Get account info',
		'read',
	),
	'facebook.getBotStatistics': operation(
		'facebook.getBotStatistics',
		'GET',
		'/messenger/bots/statistics',
		z.strictObject({ bot_id: z.string() }),
		outputFacebookBotStatisticsResponse,
		'Get general statistics info by bot',
		'read',
	),
	'facebook.getBots': operation(
		'facebook.getBots',
		'GET',
		'/messenger/bots',
		z.strictObject({
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputFacebookBotListResponse,
		'Get a list of connected bots',
		'read',
	),
	'facebook.getCampaignRecipients': operation(
		'facebook.getCampaignRecipients',
		'GET',
		'/messenger/campaigns/recipients',
		z.strictObject({
			id: z.string(),
			order: z.enum(['asc', 'desc']).optional(),
			search_after: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputFacebookCampaignRecipientsResponse,
		'Get campaign recipients',
		'read',
	),
	'facebook.getCampaignReport': operation(
		'facebook.getCampaignReport',
		'GET',
		'/messenger/campaigns/report',
		z.strictObject({ id: z.string() }),
		outputFacebookCampaignReportResponse,
		'Get campaign report',
		'read',
	),
	'facebook.getChatMessages': operation(
		'facebook.getChatMessages',
		'GET',
		'/messenger/chats/messages',
		z.strictObject({
			contact_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		outputFacebookMessagePageResponse,
		'Get a list of messages',
		'read',
	),
	'facebook.getChats': operation(
		'facebook.getChats',
		'GET',
		'/messenger/chats',
		z.strictObject({
			bot_id: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputFacebookChatPageResponse,
		'Get a list of chats',
		'read',
	),
	'facebook.getContact': operation(
		'facebook.getContact',
		'GET',
		'/messenger/contacts/get',
		z.strictObject({ id: z.string() }),
		outputFacebookContactResponse,
		'Get contact info via a contact ID',
		'read',
	),
	'facebook.getContactNotes': operation(
		'facebook.getContactNotes',
		'GET',
		'/messenger/contacts/notes',
		z.strictObject({ bot_id: z.string(), contact_id: z.string() }),
		outputFacebookOperatorNoteListResponse,
		"Get a list of contact's operator notes",
		'read',
	),
	'facebook.getContactPauseAutomation': operation(
		'facebook.getContactPauseAutomation',
		'GET',
		'/messenger/contacts/getPauseAutomation',
		z.strictObject({ contact_id: z.string() }),
		outputFacebookNullableDateTimeResponse,
		'Get remaining time for automation pause',
		'read',
	),
	'facebook.getContactsByTag': operation(
		'facebook.getContactsByTag',
		'GET',
		'/messenger/contacts/getByTag',
		z.strictObject({
			tag: z.string().min(1).max(32),
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputFacebookContactPageResponse,
		'Get a list of contacts by tag',
		'read',
	),
	'facebook.getContactsByVariable': operation(
		'facebook.getContactsByVariable',
		'GET',
		'/messenger/contacts/getByVariable',
		z.strictObject({
			variable_id: z.string().optional(),
			variable_name: z.string().min(1).max(255).optional(),
			bot_id: z.string().optional(),
			variable_value: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputFacebookContactPageResponse,
		'Get contacts by variable',
		'read',
	),
	'facebook.getFlows': operation(
		'facebook.getFlows',
		'GET',
		'/messenger/flows',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputFacebookFlowListResponse,
		'Get a list of flows',
		'read',
	),
	'facebook.getTags': operation(
		'facebook.getTags',
		'GET',
		'/messenger/tags',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputFacebookTagListResponse,
		'Get a list of tags',
		'read',
	),
	'facebook.getTemplates': operation(
		'facebook.getTemplates',
		'GET',
		'/messenger/templates',
		z.strictObject({
			bot_id: z.string(),
			name: z.string().max(512).optional(),
			locale: z
				.enum([
					'af',
					'sq',
					'ar',
					'az',
					'bn',
					'bg',
					'ca',
					'zh_CN',
					'zh_HK',
					'zh_TW',
					'hr',
					'cs',
					'da',
					'nl',
					'en',
					'en_GB',
					'en_US',
					'et',
					'fil',
					'fi',
					'fr',
					'de',
					'el',
					'gu',
					'ha',
					'he',
					'hi',
					'hu',
					'id',
					'ga',
					'it',
					'ja',
					'kn',
					'kk',
					'ko',
					'lo',
					'lv',
					'lt',
					'mk',
					'ms',
					'ml',
					'mr',
					'nb',
					'fa',
					'pl',
					'pt_BR',
					'pt_PT',
					'pa',
					'ro',
					'ru',
					'sr',
					'sk',
					'sl',
					'es',
					'es_AR',
					'es_ES',
					'es_MX',
					'sw',
					'sv',
					'ta',
					'te',
					'th',
					'tr',
					'uk',
					'ur',
					'uz',
					'vi',
					'zu',
				])
				.optional(),
			status: z
				.enum([
					'APPROVED',
					'IN_APPEAL',
					'PENDING',
					'REJECTED',
					'PENDING_DELETION',
					'DELETED',
					'DISABLED',
					'PAUSED',
					'LIMIT_EXCEEDED',
					'ARCHIVED',
				])
				.optional(),
		}),
		outputFacebookTemplateListResponse,
		'Get a template list',
		'read',
	),
	'facebook.getTriggers': operation(
		'facebook.getTriggers',
		'GET',
		'/messenger/triggers',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputFacebookTriggerListResponse,
		'Get a list of triggers',
		'read',
	),
	'facebook.getVariables': operation(
		'facebook.getVariables',
		'GET',
		'/messenger/variables',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputFacebookVariableListResponse,
		'Get a list of variables',
		'read',
	),
	'facebook.markContactMessagesRead': operation(
		'facebook.markContactMessagesRead',
		'PUT',
		'/messenger/contacts/mark-read',
		z.strictObject({ contact_id: z.string() }),
		outputFacebookMessageCountResponse,
		'Mark messages as read',
		'write',
	),
};
const batch480 = {
	'facebook.markContactMessagesUnread': operation(
		'facebook.markContactMessagesUnread',
		'PUT',
		'/messenger/contacts/mark-unread',
		z.strictObject({ contact_id: z.string() }),
		outputFacebookMessageCountResponse,
		'Mark a chat with the contact as unread',
		'write',
	),
	'facebook.openContactChat': operation(
		'facebook.openContactChat',
		'POST',
		'/messenger/contacts/openChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputFacebookBooleanResponse,
		'Open chat for a contact',
		'write',
	),
	'facebook.reactToMessage': operation(
		'facebook.reactToMessage',
		'POST',
		'/messenger/contacts/react',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				message_id: z.string(),
				reaction: z
					.strictObject({
						emoji: z.enum(['😊', '😠', '😢', '😮', '❤️', '👍', '👎', '😆']),
					})
					.nullable()
					.optional(),
			}),
		}),
		outputFacebookBooleanResponse,
		'React to a message',
		'destructive',
	),
	'facebook.runFlow': operation(
		'facebook.runFlow',
		'POST',
		'/messenger/flows/run',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				flow_id: z.string(),
				external_data: inputFacebookExternalData.optional(),
				start_block_id: z.string().nullable().optional(),
			}),
		}),
		outputFacebookBooleanResponse,
		'Run a flow by its ID',
		'destructive',
	),
	'facebook.runFlowByTrigger': operation(
		'facebook.runFlowByTrigger',
		'POST',
		'/messenger/flows/runByTrigger',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				trigger_keyword: z.string().min(1).max(128),
				external_data: inputFacebookExternalData.optional(),
			}),
		}),
		outputFacebookBooleanResponse,
		'Run a flow by trigger keywords',
		'destructive',
	),
	'facebook.sendCampaign': operation(
		'facebook.sendCampaign',
		'POST',
		'/messenger/campaigns/send',
		z.strictObject({
			body: z.strictObject({
				title: z.string(),
				bot_id: z.string(),
				message_tag: z.enum(['HUMAN_AGENT']).optional(),
				message_notification_type:
					inputFacebookMeMessageNotificationType.optional(),
				send_at: z.string().optional(),
				filter: inputFacebookCampaignFilter.optional(),
				messages: inputFacebookMeCampaignMessages,
			}),
		}),
		outputFacebookCampaignResponse,
		'Send campaign',
		'destructive',
	),
	'facebook.sendMessage': operation(
		'facebook.sendMessage',
		'POST',
		'/messenger/contacts/send',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				message: z.strictObject({
					type: z.enum(['RESPONSE', 'UPDATE', 'MESSAGE_TAG']),
					tag: z.enum(['HUMAN_AGENT']).optional(),
					content_type: z.enum([
						'message',
						'media_img',
						'media_file',
						'template',
					]),
					text: z.string().optional(),
					img: z.string().optional(),
					file: z.string().optional(),
					reply_to: z.strictObject({ message_id: z.string() }).optional(),
					data: z
						.strictObject({
							attachment: inputFacebookMeMessageAttachment.optional(),
						})
						.optional(),
				}),
			}),
		}),
		outputFacebookMessageResponse,
		'Send a message to a contact',
		'destructive',
	),
	'facebook.sendTextMessage': operation(
		'facebook.sendTextMessage',
		'POST',
		'/messenger/contacts/sendText',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				message_type: z.enum(['MESSAGE_TAG', 'RESPONSE']),
				message_tag: z.enum(['HUMAN_AGENT']).optional(),
				text: z.string(),
				reply_to: z.strictObject({ message_id: z.string() }).optional(),
			}),
		}),
		outputFacebookMessageResponse,
		'Sends a text message to the specified contact',
		'destructive',
	),
	'facebook.sendTyping': operation(
		'facebook.sendTyping',
		'POST',
		'/messenger/contacts/sendTyping',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputFacebookBooleanResponse,
		'Show the typing indicator',
		'destructive',
	),
	'facebook.setContactPauseAutomation': operation(
		'facebook.setContactPauseAutomation',
		'POST',
		'/messenger/contacts/setPauseAutomation',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				minutes: z.int().min(1).max(120).optional(),
			}),
		}),
		outputFacebookDateTimeResponse,
		'Pause autoflows for a contact',
		'write',
	),
	'facebook.setContactTags': operation(
		'facebook.setContactTags',
		'POST',
		'/messenger/contacts/setTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tags: z.array(z.string().min(1).max(32)).min(1).max(100),
			}),
		}),
		outputFacebookIntegerResponse,
		'Assign a tag to contact',
		'write',
	),
	'facebook.setContactVariable': operation(
		'facebook.setContactVariable',
		'POST',
		'/messenger/contacts/setVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variables: z.array(inputFacebookContactVariableInput).optional(),
			}),
		}),
		outputFacebookBooleanResponse,
		'Assign a variable to contact',
		'write',
	),
	'facebook.unassignContactOperator': operation(
		'facebook.unassignContactOperator',
		'POST',
		'/messenger/contacts/operators/unAssign',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputFacebookBooleanResponse,
		'Unassign responsible operators for the chat.',
		'write',
	),
	'facebook.updateContactNote': operation(
		'facebook.updateContactNote',
		'POST',
		'/messenger/contacts/updateNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
				note_id: z.string(),
			}),
		}),
		outputFacebookOperatorNoteResponse,
		'Update operator note',
		'write',
	),
	'fileManager.checkFileExists': operation(
		'fileManager.checkFileExists',
		'POST',
		'/fm/public/v1/file/exist',
		z.strictObject({ body: z.strictObject({ path: z.string() }) }),
		outputFilemanagerFileExistsResult,
		'Check if file exists',
		'write',
	),
	'fileManager.createDirectory': operation(
		'fileManager.createDirectory',
		'POST',
		'/fm/public/v1/directory',
		z.strictObject({
			body: z.strictObject({
				pathToStore: z.string().max(1024),
				name: z.string().max(255),
			}),
		}),
		outputFilemanagerCreatedDirectory,
		'Create directory',
		'write',
	),
	'fileManager.deleteFile': operation(
		'fileManager.deleteFile',
		'DELETE',
		'/fm/public/v1/file',
		z.strictObject({ body: z.strictObject({ path: z.string() }) }),
		z.object({ status: z.literal(204) }),
		'Delete file from storage',
		'destructive',
		204,
	),
	'fileManager.filterFiles': operation(
		'fileManager.filterFiles',
		'POST',
		'/fm/public/v1/file/filter',
		z.strictObject({
			body: z.strictObject({
				path: z.string(),
				fromDate: z.string().nullable().optional(),
				toDate: z.string().nullable().optional(),
				sort: z.enum(['asc', 'desc']).optional(),
			}),
		}),
		z.array(outputFilemanagerFilteredFile),
		'Filter files',
		'read',
	),
	'fileManager.getDirectoryContents': operation(
		'fileManager.getDirectoryContents',
		'GET',
		'/fm/public/v1/directory/{path}',
		z.strictObject({
			path: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(
			z.union([
				outputFilemanagerDirectoryEntryFolder,
				outputFilemanagerDirectoryEntryFile,
			]),
		),
		'Get directory contents',
		'read',
	),
	'fileManager.getDirectoryTree': operation(
		'fileManager.getDirectoryTree',
		'GET',
		'/fm/public/v1/directory',
		z.strictObject({}),
		z.array(outputFilemanagerDirectoryTreeNode).min(1),
		'Get directory tree',
		'read',
	),
	'fileManager.getStorageStats': operation(
		'fileManager.getStorageStats',
		'GET',
		'/fm/public/v1/directory/size',
		z.strictObject({}),
		outputFilemanagerStorageStats,
		'Get storage statistics',
		'read',
	),
	'fileManager.searchFiles': operation(
		'fileManager.searchFiles',
		'GET',
		'/fm/public/v1/directory/find',
		z.strictObject({ search: z.string(), path: z.string() }),
		z.array(
			z.union([outputFilemanagerSearchFolder, outputFilemanagerSearchFile]),
		),
		'Search files and directories',
		'read',
	),
	'instagram.assignContactOperator': operation(
		'instagram.assignContactOperator',
		'POST',
		'/instagram/contacts/operators/assign',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				operator_id: z.int().min(1),
			}),
		}),
		outputInstagramBooleanResponse,
		'Assign a responsible operator to the chat.',
		'write',
	),
	'instagram.assignContactOperatorGroup': operation(
		'instagram.assignContactOperatorGroup',
		'POST',
		'/instagram/contacts/operators/assignGroup',
		z.strictObject({
			body: z.strictObject({ contact_id: z.string(), group_id: z.string() }),
		}),
		outputInstagramBooleanResponse,
		'Assign an operator group to the chat.',
		'write',
	),
	'instagram.closeContactChat': operation(
		'instagram.closeContactChat',
		'POST',
		'/instagram/contacts/closeChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputInstagramBooleanResponse,
		'Close chat for a contact',
		'write',
	),
	'instagram.createContactNote': operation(
		'instagram.createContactNote',
		'POST',
		'/instagram/contacts/createNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
			}),
		}),
		outputInstagramOperatorNoteResponse,
		'Send an operator note',
		'write',
	),
	'instagram.deleteContact': operation(
		'instagram.deleteContact',
		'POST',
		'/instagram/contacts/delete',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputInstagramBooleanResponse,
		'Delete contact',
		'destructive',
	),
	'instagram.deleteContactNote': operation(
		'instagram.deleteContactNote',
		'POST',
		'/instagram/contacts/deleteNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				note_id: z.string(),
			}),
		}),
		outputInstagramOperatorNoteResponse,
		'Delete operator note',
		'destructive',
	),
	'instagram.deleteContactPauseAutomation': operation(
		'instagram.deleteContactPauseAutomation',
		'POST',
		'/instagram/contacts/deletePauseAutomation',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputInstagramBooleanResponse,
		'Resume autoflows for a contact',
		'destructive',
	),
	'instagram.deleteContactTag': operation(
		'instagram.deleteContactTag',
		'POST',
		'/instagram/contacts/deleteTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tag: z.string().min(1).max(32),
			}),
		}),
		outputInstagramIntegerResponse,
		'Remove a tag from a contact',
		'destructive',
	),
	'instagram.deleteContactVariable': operation(
		'instagram.deleteContactVariable',
		'POST',
		'/instagram/contacts/deleteVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variable_ids: z.array(z.string()).max(100).optional(),
				variable_names: z.array(z.string().max(255)).max(100).optional(),
			}),
		}),
		outputInstagramBooleanResponse,
		'Delete a variable from the selected contact',
		'destructive',
	),
	'instagram.disableContact': operation(
		'instagram.disableContact',
		'POST',
		'/instagram/contacts/disable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputInstagramBooleanResponse,
		'Disable contact',
		'write',
	),
	'instagram.enableContact': operation(
		'instagram.enableContact',
		'POST',
		'/instagram/contacts/enable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputInstagramBooleanResponse,
		'Enable contact',
		'write',
	),
	'instagram.getAccount': operation(
		'instagram.getAccount',
		'GET',
		'/instagram/account',
		z.strictObject({}),
		outputInstagramAccountResponse,
		'Get account info',
		'read',
	),
	'instagram.getBotStatistics': operation(
		'instagram.getBotStatistics',
		'GET',
		'/instagram/bots/statistics',
		z.strictObject({ bot_id: z.string() }),
		outputInstagramBotStatisticsResponse,
		'Get general statistics info by bot',
		'read',
	),
	'instagram.getBots': operation(
		'instagram.getBots',
		'GET',
		'/instagram/bots',
		z.strictObject({
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputInstagramBotListResponse,
		'Get a list of connected bots',
		'read',
	),
	'instagram.getCampaignRecipients': operation(
		'instagram.getCampaignRecipients',
		'GET',
		'/instagram/campaigns/recipients',
		z.strictObject({
			id: z.string(),
			order: z.enum(['asc', 'desc']).optional(),
			search_after: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputInstagramCampaignRecipientsResponse,
		'Get campaign recipients',
		'read',
	),
	'instagram.getCampaignReport': operation(
		'instagram.getCampaignReport',
		'GET',
		'/instagram/campaigns/report',
		z.strictObject({ id: z.string() }),
		outputInstagramCampaignReportResponse,
		'Get campaign report',
		'read',
	),
	'instagram.getChatMessages': operation(
		'instagram.getChatMessages',
		'GET',
		'/instagram/chats/messages',
		z.strictObject({
			contact_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
			search_after: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		outputInstagramMessagePageResponse,
		'Get a list of messages',
		'read',
	),
	'instagram.getChats': operation(
		'instagram.getChats',
		'GET',
		'/instagram/chats',
		z.strictObject({
			bot_id: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputInstagramChatPageResponse,
		'Get a list of chats',
		'read',
	),
};
const batch520 = {
	'instagram.getContact': operation(
		'instagram.getContact',
		'GET',
		'/instagram/contacts/get',
		z.strictObject({ id: z.string() }),
		outputInstagramContactResponse,
		'Get contact info via a contact ID',
		'read',
	),
	'instagram.getContactNotes': operation(
		'instagram.getContactNotes',
		'GET',
		'/instagram/contacts/notes',
		z.strictObject({ bot_id: z.string(), contact_id: z.string() }),
		outputInstagramOperatorNoteListResponse,
		"Get a list of contact's operator notes",
		'read',
	),
	'instagram.getContactPauseAutomation': operation(
		'instagram.getContactPauseAutomation',
		'GET',
		'/instagram/contacts/getPauseAutomation',
		z.strictObject({ contact_id: z.string() }),
		outputInstagramNullableDateTimeResponse,
		'Get remaining time for automation pause',
		'read',
	),
	'instagram.getContactsByTag': operation(
		'instagram.getContactsByTag',
		'GET',
		'/instagram/contacts/getByTag',
		z.strictObject({
			tag: z.string().min(1).max(32),
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputInstagramContactPageResponse,
		'Get a list of contacts by tag',
		'read',
	),
	'instagram.getContactsByVariable': operation(
		'instagram.getContactsByVariable',
		'GET',
		'/instagram/contacts/getByVariable',
		z.strictObject({
			variable_id: z.string().optional(),
			variable_name: z.string().min(1).max(255).optional(),
			bot_id: z.string().optional(),
			variable_value: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputInstagramContactPageResponse,
		'Get contacts by variable',
		'read',
	),
	'instagram.getFlows': operation(
		'instagram.getFlows',
		'GET',
		'/instagram/flows',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputInstagramFlowListResponse,
		'Get a list of flows',
		'read',
	),
	'instagram.getTags': operation(
		'instagram.getTags',
		'GET',
		'/instagram/tags',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputInstagramTagListResponse,
		'Get a list of tags',
		'read',
	),
	'instagram.getTriggers': operation(
		'instagram.getTriggers',
		'GET',
		'/instagram/triggers',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputInstagramTriggerListResponse,
		'Get a list of triggers',
		'read',
	),
	'instagram.getVariables': operation(
		'instagram.getVariables',
		'GET',
		'/instagram/variables',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputInstagramVariableListResponse,
		'Get a list of variables',
		'read',
	),
	'instagram.markContactMessagesRead': operation(
		'instagram.markContactMessagesRead',
		'PUT',
		'/instagram/contacts/mark-read',
		z.strictObject({ contact_id: z.string() }),
		outputInstagramMessageCountResponse,
		'Mark messages as read',
		'write',
	),
	'instagram.markContactMessagesUnread': operation(
		'instagram.markContactMessagesUnread',
		'PUT',
		'/instagram/contacts/mark-unread',
		z.strictObject({ contact_id: z.string() }),
		outputInstagramMessageCountResponse,
		'Mark a chat with the contact as unread',
		'write',
	),
	'instagram.openContactChat': operation(
		'instagram.openContactChat',
		'POST',
		'/instagram/contacts/openChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputInstagramBooleanResponse,
		'Open chat for a contact',
		'write',
	),
	'instagram.reactToMessage': operation(
		'instagram.reactToMessage',
		'POST',
		'/instagram/contacts/react',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				message_id: z.string(),
				reaction: z
					.strictObject({ emoji: z.enum(['❤️']) })
					.nullable()
					.optional(),
			}),
		}),
		outputInstagramBooleanResponse,
		'React to a message',
		'destructive',
	),
	'instagram.runFlow': operation(
		'instagram.runFlow',
		'POST',
		'/instagram/flows/run',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				flow_id: z.string(),
				external_data: inputInstagramExternalData.optional(),
				start_block_id: z.string().nullable().optional(),
			}),
		}),
		outputInstagramBooleanResponse,
		'Run a flow by its ID',
		'destructive',
	),
	'instagram.runFlowByTrigger': operation(
		'instagram.runFlowByTrigger',
		'POST',
		'/instagram/flows/runByTrigger',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				trigger_keyword: z.string().min(1).max(128),
				external_data: inputInstagramExternalData.optional(),
			}),
		}),
		outputInstagramBooleanResponse,
		'Run a flow by trigger keywords',
		'destructive',
	),
	'instagram.sendCampaign': operation(
		'instagram.sendCampaign',
		'POST',
		'/instagram/campaigns/send',
		z.strictObject({
			body: z.strictObject({
				title: z.string().min(1).max(256),
				bot_id: z.string(),
				send_at: z.string().optional(),
				messages: z.array(inputInstagramIgOutgoingMessage).min(1).max(20),
				filter: inputInstagramCampaignFilter.optional(),
			}),
		}),
		outputInstagramCampaignResponse,
		'Send campaign',
		'destructive',
	),
	'instagram.sendMessages': operation(
		'instagram.sendMessages',
		'POST',
		'/instagram/contacts/send',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				messages: z.array(inputInstagramIgOutgoingMessage).min(1).max(20),
			}),
		}),
		outputInstagramMessageListResponse,
		'Send a message to a contact',
		'destructive',
	),
	'instagram.setContactPauseAutomation': operation(
		'instagram.setContactPauseAutomation',
		'POST',
		'/instagram/contacts/setPauseAutomation',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				minutes: z.int().min(1).max(120).optional(),
			}),
		}),
		outputInstagramDateTimeResponse,
		'Pause autoflows for a contact',
		'write',
	),
	'instagram.setContactTags': operation(
		'instagram.setContactTags',
		'POST',
		'/instagram/contacts/setTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tags: z.array(z.string().min(1).max(32)).min(1).max(100),
			}),
		}),
		outputInstagramIntegerResponse,
		'Assign a tag to contact',
		'write',
	),
	'instagram.setContactVariable': operation(
		'instagram.setContactVariable',
		'POST',
		'/instagram/contacts/setVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variables: z.array(inputInstagramContactVariableInput).optional(),
			}),
		}),
		outputInstagramBooleanResponse,
		'Assign a variable to contact',
		'write',
	),
	'instagram.unassignContactOperator': operation(
		'instagram.unassignContactOperator',
		'POST',
		'/instagram/contacts/operators/unAssign',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputInstagramBooleanResponse,
		'Unassign responsible operators for the chat.',
		'write',
	),
	'instagram.updateContactNote': operation(
		'instagram.updateContactNote',
		'POST',
		'/instagram/contacts/updateNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
				note_id: z.string(),
			}),
		}),
		outputInstagramOperatorNoteResponse,
		'Update operator note',
		'write',
	),
	'liveChat.assignContactOperator': operation(
		'liveChat.assignContactOperator',
		'POST',
		'/live-chat/contacts/operators/assign',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				operator_id: z.int().min(1),
			}),
		}),
		outputLivechatBooleanResponse,
		'Assign a responsible operator to the chat.',
		'write',
	),
	'liveChat.assignContactOperatorGroup': operation(
		'liveChat.assignContactOperatorGroup',
		'POST',
		'/live-chat/contacts/operators/assignGroup',
		z.strictObject({
			body: z.strictObject({ contact_id: z.string(), group_id: z.string() }),
		}),
		outputLivechatBooleanResponse,
		'Assign an operator group to the chat.',
		'write',
	),
	'liveChat.closeContactChat': operation(
		'liveChat.closeContactChat',
		'POST',
		'/live-chat/contacts/closeChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputLivechatBooleanResponse,
		'Close chat for a contact',
		'write',
	),
	'liveChat.createContactNote': operation(
		'liveChat.createContactNote',
		'POST',
		'/live-chat/contacts/createNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
			}),
		}),
		outputLivechatOperatorNoteResponse,
		'Send an operator note',
		'write',
	),
	'liveChat.deleteContact': operation(
		'liveChat.deleteContact',
		'POST',
		'/live-chat/contacts/delete',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputLivechatBooleanResponse,
		'Delete contact',
		'destructive',
	),
	'liveChat.deleteContactNote': operation(
		'liveChat.deleteContactNote',
		'POST',
		'/live-chat/contacts/deleteNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				note_id: z.string(),
			}),
		}),
		outputLivechatOperatorNoteResponse,
		'Delete operator note',
		'destructive',
	),
	'liveChat.deleteContactPauseAutomation': operation(
		'liveChat.deleteContactPauseAutomation',
		'POST',
		'/live-chat/contacts/deletePauseAutomation',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputLivechatBooleanResponse,
		'Resume autoflows for a contact',
		'destructive',
	),
	'liveChat.deleteContactTag': operation(
		'liveChat.deleteContactTag',
		'POST',
		'/live-chat/contacts/deleteTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tag: z.string().min(1).max(32),
			}),
		}),
		outputLivechatIntegerResponse,
		'Remove a tag from a contact',
		'destructive',
	),
	'liveChat.deleteContactVariable': operation(
		'liveChat.deleteContactVariable',
		'POST',
		'/live-chat/contacts/deleteVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variable_ids: z.array(z.string()).max(100).optional(),
				variable_names: z.array(z.string().max(255)).max(100).optional(),
			}),
		}),
		outputLivechatBooleanResponse,
		'Delete a variable from the selected contact',
		'destructive',
	),
	'liveChat.disableContact': operation(
		'liveChat.disableContact',
		'POST',
		'/live-chat/contacts/disable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputLivechatBooleanResponse,
		'Disable contact',
		'write',
	),
	'liveChat.enableContact': operation(
		'liveChat.enableContact',
		'POST',
		'/live-chat/contacts/enable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputLivechatBooleanResponse,
		'Enable contact',
		'write',
	),
	'liveChat.getAccount': operation(
		'liveChat.getAccount',
		'GET',
		'/live-chat/account',
		z.strictObject({}),
		outputLivechatAccountResponse,
		'Get account info',
		'read',
	),
	'liveChat.getBotStatistics': operation(
		'liveChat.getBotStatistics',
		'GET',
		'/live-chat/bots/statistics',
		z.strictObject({ bot_id: z.string() }),
		outputLivechatBotStatisticsResponse,
		'Get general statistics info by bot',
		'read',
	),
	'liveChat.getBots': operation(
		'liveChat.getBots',
		'GET',
		'/live-chat/bots',
		z.strictObject({
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputLivechatBotListResponse,
		'Get a list of connected bots',
		'read',
	),
	'liveChat.getChatMessages': operation(
		'liveChat.getChatMessages',
		'GET',
		'/live-chat/chats/messages',
		z.strictObject({
			contact_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
			search_after: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		outputLivechatMessagePageResponse,
		'Get a list of messages',
		'read',
	),
	'liveChat.getChats': operation(
		'liveChat.getChats',
		'GET',
		'/live-chat/chats',
		z.strictObject({
			bot_id: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputLivechatChatPageResponse,
		'Get a list of chats',
		'read',
	),
	'liveChat.getContact': operation(
		'liveChat.getContact',
		'GET',
		'/live-chat/contacts/get',
		z.strictObject({ id: z.string() }),
		outputLivechatContactResponse,
		'Get contact info via a contact ID',
		'read',
	),
	'liveChat.getContactNotes': operation(
		'liveChat.getContactNotes',
		'GET',
		'/live-chat/contacts/notes',
		z.strictObject({ bot_id: z.string(), contact_id: z.string() }),
		outputLivechatOperatorNoteListResponse,
		"Get a list of contact's operator notes",
		'read',
	),
};
const batch560 = {
	'liveChat.getContactPauseAutomation': operation(
		'liveChat.getContactPauseAutomation',
		'GET',
		'/live-chat/contacts/getPauseAutomation',
		z.strictObject({ contact_id: z.string() }),
		outputLivechatNullableDateTimeResponse,
		'Get remaining time for automation pause',
		'read',
	),
	'liveChat.getContactsByTag': operation(
		'liveChat.getContactsByTag',
		'GET',
		'/live-chat/contacts/getByTag',
		z.strictObject({
			tag: z.string().min(1).max(32),
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputLivechatContactPageResponse,
		'Get a list of contacts by tag',
		'read',
	),
	'liveChat.getContactsByVariable': operation(
		'liveChat.getContactsByVariable',
		'GET',
		'/live-chat/contacts/getByVariable',
		z.strictObject({
			variable_id: z.string().optional(),
			variable_name: z.string().min(1).max(255).optional(),
			bot_id: z.string().optional(),
			variable_value: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputLivechatContactPageResponse,
		'Get contacts by variable',
		'read',
	),
	'liveChat.getFlows': operation(
		'liveChat.getFlows',
		'GET',
		'/live-chat/flows',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputLivechatFlowListResponse,
		'Get a list of flows',
		'read',
	),
	'liveChat.getTags': operation(
		'liveChat.getTags',
		'GET',
		'/live-chat/tags',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputLivechatTagListResponse,
		'Get a list of tags',
		'read',
	),
	'liveChat.getTriggers': operation(
		'liveChat.getTriggers',
		'GET',
		'/live-chat/triggers',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputLivechatTriggerListResponse,
		'Get a list of triggers',
		'read',
	),
	'liveChat.getVariables': operation(
		'liveChat.getVariables',
		'GET',
		'/live-chat/variables',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputLivechatVariableListResponse,
		'Get a list of variables',
		'read',
	),
	'liveChat.markContactMessagesRead': operation(
		'liveChat.markContactMessagesRead',
		'PUT',
		'/live-chat/contacts/mark-read',
		z.strictObject({ contact_id: z.string() }),
		outputLivechatMessageCountResponse,
		'Mark messages as read',
		'write',
	),
	'liveChat.markContactMessagesUnread': operation(
		'liveChat.markContactMessagesUnread',
		'PUT',
		'/live-chat/contacts/mark-unread',
		z.strictObject({ contact_id: z.string() }),
		outputLivechatMessageCountResponse,
		'Mark a chat with the contact as unread',
		'write',
	),
	'liveChat.openContactChat': operation(
		'liveChat.openContactChat',
		'POST',
		'/live-chat/contacts/openChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputLivechatBooleanResponse,
		'Open chat for a contact',
		'write',
	),
	'liveChat.runFlow': operation(
		'liveChat.runFlow',
		'POST',
		'/live-chat/flows/run',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				flow_id: z.string(),
				external_data: inputLivechatExternalData.optional(),
				start_block_id: z.string().nullable().optional(),
			}),
		}),
		outputLivechatBooleanResponse,
		'Run a flow by its ID',
		'destructive',
	),
	'liveChat.runFlowByTrigger': operation(
		'liveChat.runFlowByTrigger',
		'POST',
		'/live-chat/flows/runByTrigger',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				trigger_keyword: z.string().min(1).max(128),
				external_data: inputLivechatExternalData.optional(),
			}),
		}),
		outputLivechatBooleanResponse,
		'Run a flow by trigger keywords',
		'destructive',
	),
	'liveChat.sendMessages': operation(
		'liveChat.sendMessages',
		'POST',
		'/live-chat/contacts/send',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				messages: z.array(inputLivechatLcOutgoingMessage).min(1).max(20),
			}),
		}),
		outputLivechatMessageListResponse,
		'Send a message to a contact',
		'destructive',
	),
	'liveChat.setContactName': operation(
		'liveChat.setContactName',
		'POST',
		'/live-chat/contacts/setName',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				name: z.string().max(64),
			}),
		}),
		outputLivechatBooleanResponse,
		'Set a contact name',
		'write',
	),
	'liveChat.setContactPauseAutomation': operation(
		'liveChat.setContactPauseAutomation',
		'POST',
		'/live-chat/contacts/setPauseAutomation',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				minutes: z.int().min(1).max(120).optional(),
			}),
		}),
		outputLivechatDateTimeResponse,
		'Pause autoflows for a contact',
		'write',
	),
	'liveChat.setContactTags': operation(
		'liveChat.setContactTags',
		'POST',
		'/live-chat/contacts/setTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tags: z.array(z.string().min(1).max(32)).min(1).max(100),
			}),
		}),
		outputLivechatIntegerResponse,
		'Assign a tag to contact',
		'write',
	),
	'liveChat.setContactVariable': operation(
		'liveChat.setContactVariable',
		'POST',
		'/live-chat/contacts/setVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variables: z.array(inputLivechatContactVariableInput).optional(),
			}),
		}),
		outputLivechatBooleanResponse,
		'Assign a variable to contact',
		'write',
	),
	'liveChat.unassignContactOperator': operation(
		'liveChat.unassignContactOperator',
		'POST',
		'/live-chat/contacts/operators/unAssign',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputLivechatBooleanResponse,
		'Unassign responsible operators for the chat.',
		'write',
	),
	'liveChat.updateContactNote': operation(
		'liveChat.updateContactNote',
		'POST',
		'/live-chat/contacts/updateNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
				note_id: z.string(),
			}),
		}),
		outputLivechatOperatorNoteResponse,
		'Update operator note',
		'write',
	),
	'popups.createProject': operation(
		'popups.createProject',
		'POST',
		'/v2/pop-ups/widgets',
		z.strictObject({ body: inputPopupsCreateProjectRequest }),
		z
			.object({
				result: z.boolean().optional(),
				data: outputPopupsProject.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Create a project',
		'write',
	),
	'popups.deletePopup': operation(
		'popups.deletePopup',
		'DELETE',
		'/v2/pop-ups/popups/{popupId}',
		z.strictObject({
			popupId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputPopupsSuccessResponse,
		'Delete a pop-up',
		'destructive',
	),
	'popups.getAggregatedNpsStatistics': operation(
		'popups.getAggregatedNpsStatistics',
		'GET',
		'/v2/pop-ups/statistics/nps/{popupId}/aggregated',
		z.strictObject({
			popupId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			start: z.int().optional(),
			end: z.int().optional(),
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: outputPopupsAggregatedNpsStatistic.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get aggregated NPS statistics',
		'read',
	),
	'popups.getNpsStatistics': operation(
		'popups.getNpsStatistics',
		'GET',
		'/v2/pop-ups/statistics/nps/{popupId}',
		z.strictObject({
			popupId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			start: z.int().optional(),
			end: z.int().optional(),
			first: z.int().optional(),
			offset: z.int().optional(),
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: z.array(outputPopupsNpsStatistic).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get NPS statistics by variants',
		'read',
	),
	'popups.getPopupStatistics': operation(
		'popups.getPopupStatistics',
		'GET',
		'/v2/pop-ups/statistics/popup/{popupId}',
		z.strictObject({
			popupId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			start: z.int().optional(),
			end: z.int().optional(),
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: outputPopupsPopupStatistic.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get pop-up statistics',
		'read',
	),
	'popups.getProjectStatistics': operation(
		'popups.getProjectStatistics',
		'GET',
		'/v2/pop-ups/statistics/widget/{projectId}',
		z.strictObject({
			projectId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			start: z.int().optional(),
			end: z.int().optional(),
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: outputPopupsProjectStatistic.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get project statistics',
		'read',
	),
	'popups.getSubscriber': operation(
		'popups.getSubscriber',
		'GET',
		'/v2/pop-ups/subscribers/get/{subscriberId}',
		z.strictObject({
			subscriberId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: outputPopupsSubscriber.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a subscriber',
		'read',
	),
	'popups.getTariffLimits': operation(
		'popups.getTariffLimits',
		'GET',
		'/v2/pop-ups/tariff/limits',
		z.strictObject({}),
		z
			.object({
				result: z.boolean().optional(),
				data: outputPopupsTariffLimits.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get tariff plan limits',
		'read',
	),
	'popups.listPopupConditions': operation(
		'popups.listPopupConditions',
		'GET',
		'/v2/pop-ups/popups/conditions',
		z.strictObject({}),
		z
			.object({
				result: z.boolean().optional(),
				data: z.array(outputPopupsDisplayCondition).optional(),
				pageInfo: outputPopupsPageInfo.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a list of available display conditions for pop-ups',
		'read',
	),
	'popups.listPopups': operation(
		'popups.listPopups',
		'GET',
		'/v2/pop-ups/popups/list/{projectId}',
		z.strictObject({
			projectId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			first: z.int().optional(),
			offset: z.int().optional(),
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: z.array(outputPopupsPopup).optional(),
				pageInfo: outputPopupsPageInfo.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a list of pop-ups by project ID',
		'read',
	),
	'popups.listProjects': operation(
		'popups.listProjects',
		'GET',
		'/v2/pop-ups/widgets/list',
		z.strictObject({ first: z.int().optional(), offset: z.int().optional() }),
		z
			.object({
				result: z.boolean().optional(),
				data: z.array(outputPopupsProject).optional(),
				pageInfo: outputPopupsPageInfo.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a list of projects',
		'read',
	),
	'popups.listQuizPopups': operation(
		'popups.listQuizPopups',
		'GET',
		'/v2/pop-ups/popups/list/quiz/{projectId}',
		z.strictObject({
			projectId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			first: z.int().optional(),
			offset: z.int().optional(),
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: z.array(outputPopupsPopup).optional(),
				pageInfo: outputPopupsPageInfo.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a list of quiz pop-ups by project ID',
		'read',
	),
	'popups.listSubscribersByPopup': operation(
		'popups.listSubscribersByPopup',
		'GET',
		'/v2/pop-ups/subscribers/by-popup/{popupId}',
		z.strictObject({
			popupId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			first: z.int().optional(),
			offset: z.int().optional(),
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: z.array(outputPopupsSubscriber).optional(),
				pageInfo: outputPopupsPageInfo.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get subscribers by pop-up',
		'read',
	),
	'popups.listSubscribersByProject': operation(
		'popups.listSubscribersByProject',
		'GET',
		'/v2/pop-ups/subscribers/by-project/{projectId}',
		z.strictObject({
			projectId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			first: z.int().optional(),
			offset: z.int().optional(),
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: z.array(outputPopupsSubscriber).optional(),
				pageInfo: outputPopupsPageInfo.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get subscribers by project',
		'read',
	),
	'popups.setPopupState': operation(
		'popups.setPopupState',
		'POST',
		'/v2/pop-ups/popups/{popupId}/set-state',
		z.strictObject({
			popupId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputPopupsSetPopupStateRequest,
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: outputPopupsPopup.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Set a pop-up state',
		'write',
	),
	'sms.addSmsBlacklist': operation(
		'sms.addSmsBlacklist',
		'POST',
		'/sms/black_list',
		z.strictObject({
			body: z.strictObject({
				phones: z.array(z.string()),
				description: z.string(),
			}),
		}),
		z.array(outputSmsBlacklistAddResultItem),
		'Add phone numbers to the blacklist',
		'destructive',
	),
	'sms.addSmsNumbers': operation(
		'sms.addSmsNumbers',
		'POST',
		'/sms/numbers',
		z.strictObject({
			body: z.strictObject({
				addressBookId: z.int(),
				phones: z.array(z.string()),
			}),
		}),
		z
			.object({
				result: z.boolean().optional(),
				counters: z
					.object({
						added: z.number().refine(Number.isInteger).optional(),
						exceptions: z.number().refine(Number.isInteger).optional(),
						exists: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Add phone numbers to a mailing list',
		'destructive',
	),
	'sms.addSmsNumbersWithVariables': operation(
		'sms.addSmsNumbersWithVariables',
		'POST',
		'/sms/numbers/variables',
		z.strictObject({
			body: z.strictObject({
				addressBookId: z.int(),
				phones: z.record(
					z.string(),
					z.array(
						z.array(
							z.strictObject({
								name: z.string(),
								type: z.string(),
								value: z.string(),
							}),
						),
					),
				),
			}),
		}),
		z.array(outputSmsNumberImportResult),
		'Add phone numbers with complex variables',
		'destructive',
	),
	'sms.cancelSmsCampaign': operation(
		'sms.cancelSmsCampaign',
		'PUT',
		'/sms/campaigns/cancel/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ result: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Cancel a campaign before sending has started',
		'destructive',
	),
	'sms.createSmsCampaign': operation(
		'sms.createSmsCampaign',
		'POST',
		'/sms/campaigns',
		z.strictObject({
			body: z.strictObject({
				sender: z.string().max(11),
				addressBookId: z.int(),
				body: z.string(),
				route: z.record(z.string(), z.json()).optional(),
				date: z.string().optional(),
				emulate: z.boolean().optional(),
				use_dynamic_list: z.boolean().optional(),
				stat_link_tracking: z.boolean().optional(),
				stat_link_need_protocol: z.boolean().optional(),
			}),
		}),
		z
			.object({
				result: z.boolean().optional(),
				campaign_id: z.number().refine(Number.isInteger).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Create a campaign for a mailing list',
		'destructive',
	),
	'sms.deleteSmsCampaign': operation(
		'sms.deleteSmsCampaign',
		'DELETE',
		'/sms/campaigns',
		z.strictObject({ body: z.strictObject({ id: z.int() }) }),
		z
			.object({ result: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete a campaign',
		'destructive',
	),
};
const batch600 = {
	'sms.getSmsBlacklist': operation(
		'sms.getSmsBlacklist',
		'GET',
		'/sms/black_list',
		z.strictObject({}),
		z
			.object({
				result: z.boolean().optional(),
				data: z.array(z.record(z.string(), z.json())).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a list of contacts in the blacklist',
		'read',
	),
	'sms.getSmsCampaignInfo': operation(
		'sms.getSmsCampaignInfo',
		'GET',
		'/sms/campaigns/info/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputSmsCampaignInfoItem),
		'Get campaign information',
		'read',
	),
	'sms.getSmsCampaigns': operation(
		'sms.getSmsCampaigns',
		'GET',
		'/sms/campaigns/list',
		z.strictObject({
			dateFrom: z.string().optional(),
			dateTo: z.string().optional(),
		}),
		z
			.object({
				result: z.boolean().optional(),
				data: z.array(z.record(z.string(), z.json())).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a list of campaigns by date',
		'read',
	),
	'sms.getSmsNumberInfo': operation(
		'sms.getSmsNumberInfo',
		'GET',
		'/sms/numbers/info/{addressBookId}/{phoneNumber}',
		z.strictObject({
			addressBookId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			phoneNumber: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputSmsNumberInfoResult),
		'Get information for a specific phone number',
		'read',
	),
	'sms.getSmsSenders': operation(
		'sms.getSmsSenders',
		'GET',
		'/sms/senders',
		z.strictObject({}),
		z.array(outputSmsSmsSender),
		'Get list of sender IDs',
		'read',
	),
	'sms.removeSmsBlacklist': operation(
		'sms.removeSmsBlacklist',
		'DELETE',
		'/sms/black_list',
		z.strictObject({ body: z.strictObject({ phones: z.array(z.string()) }) }),
		z.array(outputSmsBlacklistRemoveResultItem),
		'Remove a phone number from the blacklist',
		'destructive',
	),
	'sms.removeSmsNumbers': operation(
		'sms.removeSmsNumbers',
		'DELETE',
		'/sms/numbers',
		z.strictObject({
			body: z.strictObject({
				addressBookId: z.int(),
				phones: z.array(z.string()),
			}),
		}),
		z
			.object({
				result: z.boolean().optional(),
				counters: z
					.object({ deleted: z.number().refine(Number.isInteger).optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Remove phone numbers from a mailing list',
		'destructive',
	),
	'sms.sendSmsToNumbers': operation(
		'sms.sendSmsToNumbers',
		'POST',
		'/sms/send',
		z.strictObject({
			body: z.strictObject({
				sender: z.string(),
				phones: z.array(z.string()),
				body: z.string(),
				date: z.string().optional(),
				route: z.record(z.string(), z.json()).optional(),
				emulate: z.boolean().optional(),
				stat_link_tracking: z.boolean().optional(),
				stat_link_need_protocol: z.boolean().optional(),
			}),
		}),
		z
			.object({
				result: z.boolean().optional(),
				campaign_id: z.number().refine(Number.isInteger).optional(),
				counters: z.record(z.string(), z.json()).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Create a campaign for a list of phone numbers',
		'destructive',
	),
	'sms.updateContactPhone': operation(
		'sms.updateContactPhone',
		'PUT',
		'/addressbooks/{id}/phone',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ email: z.string(), phone: z.string() }),
		}),
		z
			.object({ result: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Change a phone number for a contact',
		'write',
	),
	'sms.updateSmsVariablesBatch': operation(
		'sms.updateSmsVariablesBatch',
		'PUT',
		'/sms/numbers',
		z.strictObject({
			body: z.strictObject({
				addressBookId: z.int(),
				phones: z.array(z.string()),
				variables: z.array(
					z.strictObject({
						name: z.string(),
						type: z.enum(['string', 'number', 'date']),
						value: z.union([z.string(), z.number()]),
					}),
				),
			}),
		}),
		z.array(outputSmsVariablesUpdateResult),
		'Update variables for multiple phone numbers',
		'destructive',
	),
	'sms.updateSmsVariablesSingle': operation(
		'sms.updateSmsVariablesSingle',
		'POST',
		'/addressbooks/{id}/phones/variable',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				phone: z.string(),
				variables: z.array(
					z.strictObject({
						name: z.string(),
						value: z.union([z.string(), z.number()]),
					}),
				),
			}),
		}),
		z
			.object({ result: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Change variables for a single phone contact',
		'write',
	),
	'smtp.addSmtpDomain': operation(
		'smtp.addSmtpDomain',
		'POST',
		'/v2/email-service/smtp/sender_domains/{domain}',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				data: z
					.object({ result: z.boolean().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Add a domain',
		'write',
	),
	'smtp.addSmtpSender': operation(
		'smtp.addSmtpSender',
		'POST',
		'/senders',
		z.strictObject({
			body: z.strictObject({ email: z.string(), name: z.string() }),
		}),
		z
			.object({ result: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Add a sender email',
		'destructive',
	),
	'smtp.getSmtpAllowedDomains': operation(
		'smtp.getSmtpAllowedDomains',
		'GET',
		'/v2/email-service/smtp/sender_domains',
		z.strictObject({}),
		z
			.object({
				data: z
					.object({
						result: z.boolean().optional(),
						data: z.array(outputSmtpDomainRecord).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a list of allowed domains',
		'read',
	),
	'smtp.getSmtpBouncesDay': operation(
		'smtp.getSmtpBouncesDay',
		'GET',
		'/smtp/bounces/day',
		z.strictObject({
			date: z.string().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				emails: z
					.array(
						z
							.object({
								email_to: z.string().optional(),
								sender: z.string().optional(),
								send_date: z.string().optional(),
								subject: z.string().optional(),
								smtp_answer_code: z
									.number()
									.refine(Number.isInteger)
									.optional(),
								smtp_answer_subcode: z.string().optional(),
								smtp_answer_data: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.optional(),
				request_limit: z.number().refine(Number.isInteger).optional(),
				found: z.number().refine(Number.isInteger).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get information about bounces for a 24-hour period',
		'read',
	),
	'smtp.getSmtpBouncesTotal': operation(
		'smtp.getSmtpBouncesTotal',
		'GET',
		'/smtp/bounces/day/total',
		z.strictObject({}),
		z
			.object({ total: z.number().refine(Number.isInteger).optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get total number of bounces',
		'read',
	),
	'smtp.getSmtpEmailInfo': operation(
		'smtp.getSmtpEmailInfo',
		'GET',
		'/smtp/emails/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputSmtpEmailRecord,
		'Get information about a specific email',
		'read',
	),
	'smtp.getSmtpEmails': operation(
		'smtp.getSmtpEmails',
		'GET',
		'/smtp/emails',
		z.strictObject({
			limit: z.int().optional(),
			offset: z.int().optional(),
			from: z.string().optional(),
			to: z.string().optional(),
			sender: z.string().optional(),
			recipient: z.string().optional(),
			country: z.string().optional(),
		}),
		z.array(outputSmtpEmailRecord),
		'Get a list of emails',
		'read',
	),
	'smtp.getSmtpEmailsBatchInfo': operation(
		'smtp.getSmtpEmailsBatchInfo',
		'POST',
		'/smtp/emails/info',
		z.strictObject({
			body: z.strictObject({ emails: z.array(z.string()).max(500) }),
		}),
		z.array(outputSmtpEmailRecord),
		'Get information for a list of emails',
		'read',
	),
	'smtp.getSmtpEmailsTotal': operation(
		'smtp.getSmtpEmailsTotal',
		'GET',
		'/smtp/emails/total',
		z.strictObject({}),
		z
			.object({ total: z.number().refine(Number.isInteger).optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get total amount of sent emails',
		'read',
	),
	'smtp.getSmtpIps': operation(
		'smtp.getSmtpIps',
		'GET',
		'/smtp/ips',
		z.strictObject({}),
		z.array(z.string()),
		'Get a list of sender’s IP addresses',
		'read',
	),
	'smtp.getSmtpSenders': operation(
		'smtp.getSmtpSenders',
		'GET',
		'/smtp/senders',
		z.strictObject({}),
		z.array(z.string()),
		'Get a list of sender’s email addresses',
		'read',
	),
	'smtp.getSmtpUnsubscribed': operation(
		'smtp.getSmtpUnsubscribed',
		'GET',
		'/smtp/unsubscribe',
		z.strictObject({
			date: z.string().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.array(outputSmtpUnsubscribedUser),
		'Get a list of unsubscribed users',
		'read',
	),
	'smtp.removeSmtpUnsubscribe': operation(
		'smtp.removeSmtpUnsubscribe',
		'DELETE',
		'/smtp/unsubscribe',
		z.strictObject({ body: z.array(z.string()) }),
		z
			.object({ result: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Remove an email from the unsubscribed list',
		'destructive',
	),
	'smtp.resubscribeSmtpRecipient': operation(
		'smtp.resubscribeSmtpRecipient',
		'POST',
		'/smtp/resubscribe',
		z.strictObject({
			body: z.strictObject({
				email: z.string(),
				sender: z.string(),
				lang: z.enum(['ru', 'en', 'ua', 'tr', 'es', 'pt']).optional(),
			}),
		}),
		z
			.object({ result: z.boolean().optional(), id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Resubscribe a recipient',
		'write',
	),
	'smtp.searchSmtpUnsubscribe': operation(
		'smtp.searchSmtpUnsubscribe',
		'GET',
		'/smtp/unsubscribe/search',
		z.strictObject({ email: z.string() }),
		z
			.object({ result: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		"Get information about a contact's subscription status",
		'read',
	),
	'smtp.sendSmtpEmail': operation(
		'smtp.sendSmtpEmail',
		'POST',
		'/smtp/emails',
		z
			.strictObject({
				body: z.strictObject({
					email: z.strictObject({
						html: z.string().optional(),
						text: z.string().optional(),
						template: z
							.strictObject({
								id: z.union([z.string(), z.int()]),
								variables: z.record(z.string(), z.json()),
							})
							.optional(),
						auto_plain_text: z.boolean().optional(),
						subject: z.string(),
						from: z.strictObject({ name: z.string(), email: z.string() }),
						to: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									email: z.string(),
								}),
							)
							.min(1),
						reply_to: z
							.strictObject({
								name: z.string().optional(),
								email: z.string().optional(),
							})
							.optional(),
						cc: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									email: z.string().optional(),
								}),
							)
							.optional(),
						bcc: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									email: z.string().optional(),
								}),
							)
							.optional(),
						attachments: z.record(z.string(), z.json()).optional(),
						attachments_binary: z.record(z.string(), z.json()).optional(),
					}),
				}),
			})
			.refine(
				(v) =>
					v.body.email.template || (v.body.email.html && v.body.email.text),
				'Provide template or HTML and text',
			),
		z
			.object({ result: z.boolean().optional(), id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Send an email',
		'destructive',
	),
	'smtp.unsubscribeSmtpRecipients': operation(
		'smtp.unsubscribeSmtpRecipients',
		'POST',
		'/smtp/unsubscribe',
		z.strictObject({
			body: z.array(
				z.strictObject({ email: z.string(), comment: z.string().optional() }),
			),
		}),
		z
			.object({ result: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Unsubscribe a recipient',
		'destructive',
	),
	'telegram.assignContactOperator': operation(
		'telegram.assignContactOperator',
		'POST',
		'/telegram/contacts/operators/assign',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				operator_id: z.int().min(1),
			}),
		}),
		outputTelegramBooleanResponse,
		'Assign a responsible operator to the chat.',
		'write',
	),
	'telegram.assignContactOperatorGroup': operation(
		'telegram.assignContactOperatorGroup',
		'POST',
		'/telegram/contacts/operators/assignGroup',
		z.strictObject({
			body: z.strictObject({ contact_id: z.string(), group_id: z.string() }),
		}),
		outputTelegramBooleanResponse,
		'Assign an operator group to the chat.',
		'write',
	),
	'telegram.closeContactChat': operation(
		'telegram.closeContactChat',
		'POST',
		'/telegram/contacts/closeChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTelegramBooleanResponse,
		'Close chat for a contact',
		'write',
	),
	'telegram.createContact': operation(
		'telegram.createContact',
		'POST',
		'/telegram/contacts',
		z.strictObject({
			body: z.strictObject({
				telegram_id: z.int(),
				bot_id: z.string(),
				name: z.string().nullable().optional(),
				tags: z.array(z.string().min(1).max(32)).max(100).optional(),
				variables: z
					.array(
						z.strictObject({
							name: z.string(),
							value: inputTelegramVariableValue,
						}),
					)
					.max(100)
					.optional(),
			}),
		}),
		outputTelegramContact,
		'Create a contact',
		'write',
	),
	'telegram.createContactNote': operation(
		'telegram.createContactNote',
		'POST',
		'/telegram/contacts/createNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
			}),
		}),
		outputTelegramOperatorNoteResponse,
		'Send an operator note',
		'write',
	),
	'telegram.deleteContact': operation(
		'telegram.deleteContact',
		'POST',
		'/telegram/contacts/delete',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTelegramBooleanResponse,
		'Delete contact',
		'destructive',
	),
	'telegram.deleteContactNote': operation(
		'telegram.deleteContactNote',
		'POST',
		'/telegram/contacts/deleteNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				note_id: z.string(),
			}),
		}),
		outputTelegramOperatorNoteResponse,
		'Delete operator note',
		'destructive',
	),
	'telegram.deleteContactPauseAutomation': operation(
		'telegram.deleteContactPauseAutomation',
		'POST',
		'/telegram/contacts/deletePauseAutomation',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTelegramBooleanResponse,
		'Resume autoflows for a contact',
		'destructive',
	),
	'telegram.deleteContactTag': operation(
		'telegram.deleteContactTag',
		'POST',
		'/telegram/contacts/deleteTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tag: z.string().min(1).max(32),
			}),
		}),
		outputTelegramIntegerResponse,
		'Remove a tag from a contact',
		'destructive',
	),
	'telegram.deleteContactVariable': operation(
		'telegram.deleteContactVariable',
		'POST',
		'/telegram/contacts/deleteVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variable_ids: z.array(z.string()).max(100).optional(),
				variable_names: z.array(z.string().max(255)).max(100).optional(),
			}),
		}),
		outputTelegramBooleanResponse,
		'Delete a variable from the selected contact',
		'destructive',
	),
	'telegram.disableContact': operation(
		'telegram.disableContact',
		'POST',
		'/telegram/contacts/disable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTelegramBooleanResponse,
		'Disable contact',
		'write',
	),
	'telegram.enableContact': operation(
		'telegram.enableContact',
		'POST',
		'/telegram/contacts/enable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTelegramBooleanResponse,
		'Enable contact',
		'write',
	),
};
const batch640 = {
	'telegram.getAccount': operation(
		'telegram.getAccount',
		'GET',
		'/telegram/account',
		z.strictObject({}),
		outputTelegramAccountResponse,
		'Get account info',
		'read',
	),
	'telegram.getBotStatistics': operation(
		'telegram.getBotStatistics',
		'GET',
		'/telegram/bots/statistics',
		z.strictObject({ bot_id: z.string() }),
		outputTelegramBotStatisticsResponse,
		'Get general statistics info by bot',
		'read',
	),
	'telegram.getBots': operation(
		'telegram.getBots',
		'GET',
		'/telegram/bots',
		z.strictObject({
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTelegramBotListResponse,
		'Get a list of connected bots',
		'read',
	),
	'telegram.getCampaignRecipients': operation(
		'telegram.getCampaignRecipients',
		'GET',
		'/telegram/campaigns/recipients',
		z.strictObject({
			id: z.string(),
			order: z.enum(['asc', 'desc']).optional(),
			search_after: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTelegramCampaignRecipientsResponse,
		'Get campaign recipients',
		'read',
	),
	'telegram.getCampaignReport': operation(
		'telegram.getCampaignReport',
		'GET',
		'/telegram/campaigns/report',
		z.strictObject({ id: z.string() }),
		outputTelegramCampaignReportResponse,
		'Get campaign report',
		'read',
	),
	'telegram.getChatMessages': operation(
		'telegram.getChatMessages',
		'GET',
		'/telegram/chats/messages',
		z.strictObject({
			contact_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
			search_after: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		outputTelegramMessagePageResponse,
		'Get a list of messages',
		'read',
	),
	'telegram.getChats': operation(
		'telegram.getChats',
		'GET',
		'/telegram/chats',
		z.strictObject({
			bot_id: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTelegramChatPageResponse,
		'Get a list of chats',
		'read',
	),
	'telegram.getContact': operation(
		'telegram.getContact',
		'GET',
		'/telegram/contacts/get',
		z.strictObject({ id: z.string() }),
		outputTelegramContactResponse,
		'Get contact info via a contact ID',
		'read',
	),
	'telegram.getContactByTelegramId': operation(
		'telegram.getContactByTelegramId',
		'GET',
		'/telegram/contacts/getByTelegramId',
		z.strictObject({
			bot_id: z.string(),
			telegram_id: z.int(),
			business_connection_id: z.string().optional(),
		}),
		outputTelegramContactResponse,
		'Get contact by Telegram ID',
		'read',
	),
	'telegram.getContactNotes': operation(
		'telegram.getContactNotes',
		'GET',
		'/telegram/contacts/notes',
		z.strictObject({ bot_id: z.string(), contact_id: z.string() }),
		outputTelegramOperatorNoteListResponse,
		"Get a list of contact's operator notes",
		'read',
	),
	'telegram.getContactPauseAutomation': operation(
		'telegram.getContactPauseAutomation',
		'GET',
		'/telegram/contacts/getPauseAutomation',
		z.strictObject({ contact_id: z.string() }),
		outputTelegramNullableDateTimeResponse,
		'Get remaining time for automation pause',
		'read',
	),
	'telegram.getContactsByTag': operation(
		'telegram.getContactsByTag',
		'GET',
		'/telegram/contacts/getByTag',
		z.strictObject({
			tag: z.string().min(1).max(32),
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTelegramContactPageResponse,
		'Get a list of contacts by tag',
		'read',
	),
	'telegram.getContactsByVariable': operation(
		'telegram.getContactsByVariable',
		'GET',
		'/telegram/contacts/getByVariable',
		z.strictObject({
			variable_id: z.string().optional(),
			variable_name: z.string().min(1).max(255).optional(),
			bot_id: z.string().optional(),
			variable_value: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTelegramContactPageResponse,
		'Get contacts by variable',
		'read',
	),
	'telegram.getFlows': operation(
		'telegram.getFlows',
		'GET',
		'/telegram/flows',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTelegramFlowListResponse,
		'Get a list of flows',
		'read',
	),
	'telegram.getTags': operation(
		'telegram.getTags',
		'GET',
		'/telegram/tags',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTelegramTagListResponse,
		'Get a list of tags',
		'read',
	),
	'telegram.getTriggers': operation(
		'telegram.getTriggers',
		'GET',
		'/telegram/triggers',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTelegramTriggerListResponse,
		'Get a list of triggers',
		'read',
	),
	'telegram.getVariables': operation(
		'telegram.getVariables',
		'GET',
		'/telegram/variables',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTelegramVariableListResponse,
		'Get a list of variables',
		'read',
	),
	'telegram.markContactMessagesRead': operation(
		'telegram.markContactMessagesRead',
		'PUT',
		'/telegram/contacts/mark-read',
		z.strictObject({ contact_id: z.string() }),
		outputTelegramMessageCountResponse,
		'Mark messages as read',
		'write',
	),
	'telegram.markContactMessagesUnread': operation(
		'telegram.markContactMessagesUnread',
		'PUT',
		'/telegram/contacts/mark-unread',
		z.strictObject({ contact_id: z.string() }),
		outputTelegramMessageCountResponse,
		'Mark a chat with the contact as unread',
		'write',
	),
	'telegram.openContactChat': operation(
		'telegram.openContactChat',
		'POST',
		'/telegram/contacts/openChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTelegramBooleanResponse,
		'Open chat for a contact',
		'write',
	),
	'telegram.reactToMessage': operation(
		'telegram.reactToMessage',
		'POST',
		'/telegram/contacts/react',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				message_id: z.string(),
				reaction: z
					.strictObject({
						type: z.enum(['emoji']),
						emoji: z.string().optional(),
					})
					.nullable()
					.optional(),
			}),
		}),
		outputTelegramBooleanResponse,
		'React to a message',
		'destructive',
	),
	'telegram.runFlow': operation(
		'telegram.runFlow',
		'POST',
		'/telegram/flows/run',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				flow_id: z.string(),
				external_data: inputTelegramExternalData.optional(),
				start_block_id: z.string().nullable().optional(),
			}),
		}),
		outputTelegramBooleanResponse,
		'Run a flow by its ID',
		'destructive',
	),
	'telegram.runFlowByTrigger': operation(
		'telegram.runFlowByTrigger',
		'POST',
		'/telegram/flows/runByTrigger',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				trigger_keyword: z.string().min(1).max(128),
				external_data: inputTelegramExternalData.optional(),
			}),
		}),
		outputTelegramBooleanResponse,
		'Run a flow by trigger keywords',
		'destructive',
	),
	'telegram.sendCampaign': operation(
		'telegram.sendCampaign',
		'POST',
		'/telegram/campaigns/send',
		z.strictObject({
			body: z.strictObject({
				title: z.string().min(1).max(256),
				bot_id: z.string(),
				send_at: z.string().optional(),
				messages: z.array(inputTelegramCampaignMessageInput).min(1).max(20),
				filter: inputTelegramCampaignFilter.optional(),
			}),
		}),
		outputTelegramCampaignResponse,
		'Send campaign',
		'destructive',
	),
	'telegram.sendMessage': operation(
		'telegram.sendMessage',
		'POST',
		'/telegram/contacts/send',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				message: inputTelegramOutgoingMessage,
			}),
		}),
		outputTelegramNullableMessageResponse,
		'Send a message to a contact',
		'destructive',
	),
	'telegram.sendTextMessage': operation(
		'telegram.sendTextMessage',
		'POST',
		'/telegram/contacts/sendText',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				text: z.string().min(1).max(4096),
				reply_to: inputTelegramReplyTo.optional(),
			}),
		}),
		outputTelegramMessageResponse,
		'Sends a text message to the specified contact',
		'destructive',
	),
	'telegram.setContactPauseAutomation': operation(
		'telegram.setContactPauseAutomation',
		'POST',
		'/telegram/contacts/setPauseAutomation',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				minutes: z.int().min(1).max(120).optional(),
			}),
		}),
		outputTelegramDateTimeResponse,
		'Pause autoflows for a contact',
		'write',
	),
	'telegram.setContactTags': operation(
		'telegram.setContactTags',
		'POST',
		'/telegram/contacts/setTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tags: z.array(z.string().min(1).max(32)).min(1).max(100),
			}),
		}),
		outputTelegramIntegerResponse,
		'Assign a tag to contact',
		'write',
	),
	'telegram.setContactVariable': operation(
		'telegram.setContactVariable',
		'POST',
		'/telegram/contacts/setVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variables: z.array(inputTelegramContactVariableInput).optional(),
			}),
		}),
		outputTelegramBooleanResponse,
		'Assign a variable to contact',
		'write',
	),
	'telegram.unassignContactOperator': operation(
		'telegram.unassignContactOperator',
		'POST',
		'/telegram/contacts/operators/unAssign',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTelegramBooleanResponse,
		'Unassign responsible operators for the chat.',
		'write',
	),
	'telegram.updateContactNote': operation(
		'telegram.updateContactNote',
		'POST',
		'/telegram/contacts/updateNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
				note_id: z.string(),
			}),
		}),
		outputTelegramOperatorNoteResponse,
		'Update operator note',
		'write',
	),
	'tiktok.assignContactOperator': operation(
		'tiktok.assignContactOperator',
		'POST',
		'/tiktok/contacts/operators/assign',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				operator_id: z.int().min(1),
			}),
		}),
		outputTiktokBooleanResponse,
		'Assign a responsible operator to the chat.',
		'write',
	),
	'tiktok.assignContactOperatorGroup': operation(
		'tiktok.assignContactOperatorGroup',
		'POST',
		'/tiktok/contacts/operators/assignGroup',
		z.strictObject({
			body: z.strictObject({ contact_id: z.string(), group_id: z.string() }),
		}),
		outputTiktokBooleanResponse,
		'Assign an operator group to the chat.',
		'write',
	),
	'tiktok.closeContactChat': operation(
		'tiktok.closeContactChat',
		'POST',
		'/tiktok/contacts/closeChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTiktokBooleanResponse,
		'Close chat for a contact',
		'write',
	),
	'tiktok.createContactNote': operation(
		'tiktok.createContactNote',
		'POST',
		'/tiktok/contacts/createNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
			}),
		}),
		outputTiktokOperatorNoteResponse,
		'Send an operator note',
		'write',
	),
	'tiktok.deleteContact': operation(
		'tiktok.deleteContact',
		'POST',
		'/tiktok/contacts/delete',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTiktokBooleanResponse,
		'Delete contact',
		'destructive',
	),
	'tiktok.deleteContactNote': operation(
		'tiktok.deleteContactNote',
		'POST',
		'/tiktok/contacts/deleteNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				note_id: z.string(),
			}),
		}),
		outputTiktokOperatorNoteResponse,
		'Delete operator note',
		'destructive',
	),
	'tiktok.deleteContactPauseAutomation': operation(
		'tiktok.deleteContactPauseAutomation',
		'POST',
		'/tiktok/contacts/deletePauseAutomation',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTiktokBooleanResponse,
		'Resume autoflows for a contact',
		'destructive',
	),
	'tiktok.deleteContactTag': operation(
		'tiktok.deleteContactTag',
		'POST',
		'/tiktok/contacts/deleteTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tag: z.string().min(1).max(32),
			}),
		}),
		outputTiktokIntegerResponse,
		'Remove a tag from a contact',
		'destructive',
	),
	'tiktok.deleteContactVariable': operation(
		'tiktok.deleteContactVariable',
		'POST',
		'/tiktok/contacts/deleteVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variable_ids: z.array(z.string()).max(100).optional(),
				variable_names: z.array(z.string().max(255)).max(100).optional(),
			}),
		}),
		outputTiktokBooleanResponse,
		'Delete a variable from the selected contact',
		'destructive',
	),
};
const batch680 = {
	'tiktok.disableContact': operation(
		'tiktok.disableContact',
		'POST',
		'/tiktok/contacts/disable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTiktokBooleanResponse,
		'Disable contact',
		'write',
	),
	'tiktok.enableContact': operation(
		'tiktok.enableContact',
		'POST',
		'/tiktok/contacts/enable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTiktokBooleanResponse,
		'Enable contact',
		'write',
	),
	'tiktok.getAccount': operation(
		'tiktok.getAccount',
		'GET',
		'/tiktok/account',
		z.strictObject({}),
		outputTiktokAccountResponse,
		'Get account info',
		'read',
	),
	'tiktok.getBotStatistics': operation(
		'tiktok.getBotStatistics',
		'GET',
		'/tiktok/bots/statistics',
		z.strictObject({ bot_id: z.string() }),
		outputTiktokBotStatisticsResponse,
		'Get general statistics info by bot',
		'read',
	),
	'tiktok.getBots': operation(
		'tiktok.getBots',
		'GET',
		'/tiktok/bots',
		z.strictObject({
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTiktokBotListResponse,
		'Get a list of connected bots',
		'read',
	),
	'tiktok.getCampaignRecipients': operation(
		'tiktok.getCampaignRecipients',
		'GET',
		'/tiktok/campaigns/recipients',
		z.strictObject({
			id: z.string(),
			order: z.enum(['asc', 'desc']).optional(),
			search_after: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTiktokCampaignRecipientsResponse,
		'Get campaign recipients',
		'read',
	),
	'tiktok.getCampaignReport': operation(
		'tiktok.getCampaignReport',
		'GET',
		'/tiktok/campaigns/report',
		z.strictObject({ id: z.string() }),
		outputTiktokCampaignReportResponse,
		'Get campaign report',
		'read',
	),
	'tiktok.getChatMessages': operation(
		'tiktok.getChatMessages',
		'GET',
		'/tiktok/chats/messages',
		z.strictObject({
			contact_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
			search_after: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		outputTiktokMessagePageResponse,
		'Get a list of messages',
		'read',
	),
	'tiktok.getChats': operation(
		'tiktok.getChats',
		'GET',
		'/tiktok/chats',
		z.strictObject({
			bot_id: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTiktokChatPageResponse,
		'Get a list of chats',
		'read',
	),
	'tiktok.getContact': operation(
		'tiktok.getContact',
		'GET',
		'/tiktok/contacts/get',
		z.strictObject({ id: z.string() }),
		outputTiktokContactResponse,
		'Get contact info via a contact ID',
		'read',
	),
	'tiktok.getContactNotes': operation(
		'tiktok.getContactNotes',
		'GET',
		'/tiktok/contacts/notes',
		z.strictObject({ bot_id: z.string(), contact_id: z.string() }),
		outputTiktokOperatorNoteListResponse,
		"Get a list of contact's operator notes",
		'read',
	),
	'tiktok.getContactPauseAutomation': operation(
		'tiktok.getContactPauseAutomation',
		'GET',
		'/tiktok/contacts/getPauseAutomation',
		z.strictObject({ contact_id: z.string() }),
		outputTiktokNullableDateTimeResponse,
		'Get remaining time for automation pause',
		'read',
	),
	'tiktok.getContactsByTag': operation(
		'tiktok.getContactsByTag',
		'GET',
		'/tiktok/contacts/getByTag',
		z.strictObject({
			tag: z.string().min(1).max(32),
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTiktokContactPageResponse,
		'Get a list of contacts by tag',
		'read',
	),
	'tiktok.getContactsByVariable': operation(
		'tiktok.getContactsByVariable',
		'GET',
		'/tiktok/contacts/getByVariable',
		z.strictObject({
			variable_id: z.string().optional(),
			variable_name: z.string().min(1).max(255).optional(),
			bot_id: z.string().optional(),
			variable_value: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTiktokContactPageResponse,
		'Get contacts by variable',
		'read',
	),
	'tiktok.getFlows': operation(
		'tiktok.getFlows',
		'GET',
		'/tiktok/flows',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTiktokFlowListResponse,
		'Get a list of flows',
		'read',
	),
	'tiktok.getTags': operation(
		'tiktok.getTags',
		'GET',
		'/tiktok/tags',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTiktokTagListResponse,
		'Get a list of tags',
		'read',
	),
	'tiktok.getTriggers': operation(
		'tiktok.getTriggers',
		'GET',
		'/tiktok/triggers',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTiktokTriggerListResponse,
		'Get a list of triggers',
		'read',
	),
	'tiktok.getVariables': operation(
		'tiktok.getVariables',
		'GET',
		'/tiktok/variables',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputTiktokVariableListResponse,
		'Get a list of variables',
		'read',
	),
	'tiktok.markContactMessagesRead': operation(
		'tiktok.markContactMessagesRead',
		'PUT',
		'/tiktok/contacts/mark-read',
		z.strictObject({ contact_id: z.string() }),
		outputTiktokMessageCountResponse,
		'Mark messages as read',
		'write',
	),
	'tiktok.markContactMessagesUnread': operation(
		'tiktok.markContactMessagesUnread',
		'PUT',
		'/tiktok/contacts/mark-unread',
		z.strictObject({ contact_id: z.string() }),
		outputTiktokMessageCountResponse,
		'Mark a chat with the contact as unread',
		'write',
	),
	'tiktok.openContactChat': operation(
		'tiktok.openContactChat',
		'POST',
		'/tiktok/contacts/openChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTiktokBooleanResponse,
		'Open chat for a contact',
		'write',
	),
	'tiktok.runFlow': operation(
		'tiktok.runFlow',
		'POST',
		'/tiktok/flows/run',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				flow_id: z.string(),
				external_data: inputTiktokExternalData.optional(),
				start_block_id: z.string().nullable().optional(),
			}),
		}),
		outputTiktokBooleanResponse,
		'Run a flow by its ID',
		'destructive',
	),
	'tiktok.runFlowByTrigger': operation(
		'tiktok.runFlowByTrigger',
		'POST',
		'/tiktok/flows/runByTrigger',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				trigger_keyword: z.string().min(1).max(128),
				external_data: inputTiktokExternalData.optional(),
			}),
		}),
		outputTiktokBooleanResponse,
		'Run a flow by trigger keywords',
		'destructive',
	),
	'tiktok.sendCampaign': operation(
		'tiktok.sendCampaign',
		'POST',
		'/tiktok/campaigns/send',
		z.strictObject({
			body: z.strictObject({
				title: z.string().min(1),
				bot_id: z.string(),
				send_at: z.string().optional(),
				messages: z.array(inputTiktokCommonMessage).min(1),
				filter: inputTiktokCampaignFilter.optional(),
			}),
		}),
		outputTiktokCampaignResponse,
		'Send campaign',
		'destructive',
	),
	'tiktok.sendMessages': operation(
		'tiktok.sendMessages',
		'POST',
		'/tiktok/contacts/send',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				messages: z.array(inputTiktokTtSendMessage).min(1).max(5),
			}),
		}),
		outputTiktokMessageListResponse,
		'Send a message to a contact',
		'destructive',
	),
	'tiktok.setContactPauseAutomation': operation(
		'tiktok.setContactPauseAutomation',
		'POST',
		'/tiktok/contacts/setPauseAutomation',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				minutes: z.int().min(1).max(120).optional(),
			}),
		}),
		outputTiktokDateTimeResponse,
		'Pause autoflows for a contact',
		'write',
	),
	'tiktok.setContactTags': operation(
		'tiktok.setContactTags',
		'POST',
		'/tiktok/contacts/setTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tags: z.array(z.string().min(1).max(32)).min(1).max(100),
			}),
		}),
		outputTiktokIntegerResponse,
		'Assign a tag to contact',
		'write',
	),
	'tiktok.setContactVariable': operation(
		'tiktok.setContactVariable',
		'POST',
		'/tiktok/contacts/setVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variables: z.array(inputTiktokContactVariableInput).optional(),
			}),
		}),
		outputTiktokBooleanResponse,
		'Assign a variable to contact',
		'write',
	),
	'tiktok.unassignContactOperator': operation(
		'tiktok.unassignContactOperator',
		'POST',
		'/tiktok/contacts/operators/unAssign',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputTiktokBooleanResponse,
		'Unassign responsible operators for the chat.',
		'write',
	),
	'tiktok.updateContactNote': operation(
		'tiktok.updateContactNote',
		'POST',
		'/tiktok/contacts/updateNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
				note_id: z.string(),
			}),
		}),
		outputTiktokOperatorNoteResponse,
		'Update operator note',
		'write',
	),
	'verifier.createVerificationReport': operation(
		'verifier.createVerificationReport',
		'POST',
		'/verifier-service/make-report',
		z.strictObject({
			body: z.strictObject({
				id: z.int(),
				format: z.int().optional(),
				status: z.array(z.int()).optional(),
				lang: z.string().optional(),
			}),
		}),
		outputVerifierResultTrue,
		'Create a mailing list verification report',
		'write',
	),
	'verifier.downloadVerificationReport': operation(
		'verifier.downloadVerificationReport',
		'GET',
		'/verifier-service/get-report',
		z.strictObject({ id: z.int(), format: z.int().optional() }),
		z.string(),
		'Download mailing list verification report',
		'read',
	),
	'verifier.getSingleVerificationResult': operation(
		'verifier.getSingleVerificationResult',
		'GET',
		'/verifier-service/get-single-result',
		z.strictObject({ email: z.email() }),
		z
			.object({
				result: z.boolean().optional(),
				data: outputVerifierSingleEmailResult.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get email address verification results',
		'read',
	),
	'verifier.getVerificationProgress': operation(
		'verifier.getVerificationProgress',
		'GET',
		'/verifier-service/get-progress',
		z.strictObject({ id: z.int() }),
		z
			.object({
				result: z.boolean().optional(),
				data: z
					.object({
						total: z.number().refine(Number.isInteger).optional(),
						processed: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get mailing list verification progress',
		'read',
	),
	'verifier.getVerificationResults': operation(
		'verifier.getVerificationResults',
		'GET',
		'/verifier-service/check',
		z.strictObject({
			id: z.int(),
			start: z.int().optional(),
			count: z.int().optional(),
		}),
		outputVerifierMailingListVerificationResult,
		'Get mailing list verification results',
		'read',
	),
	'verifier.getVerifiedLists': operation(
		'verifier.getVerifiedLists',
		'GET',
		'/verifier-service/check-list',
		z.strictObject({ start: z.int().optional(), count: z.int().optional() }),
		z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				list: z.array(outputVerifierVerifiedListSummary).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a list of verified mailing lists',
		'read',
	),
	'verifier.verifyMailingList': operation(
		'verifier.verifyMailingList',
		'POST',
		'/verifier-service/send-list-to-verify',
		z.strictObject({ body: z.strictObject({ id: z.int() }) }),
		outputVerifierResultTrue,
		'Verify mailing list',
		'destructive',
	),
	'verifier.verifySingleEmail': operation(
		'verifier.verifySingleEmail',
		'POST',
		'/verifier-service/send-single-to-verify',
		z.strictObject({ body: z.strictObject({ email: z.email() }) }),
		outputVerifierResultTrue,
		'Verify a single email address',
		'destructive',
	),
	'verifier.viewVerificationReport': operation(
		'verifier.viewVerificationReport',
		'GET',
		'/verifier-service/check-report',
		z.strictObject({ id: z.int(), format: z.int().optional() }),
		outputVerifierMailingListVerificationResult,
		'View a mailing list verification report',
		'read',
	),
	'viber.addViberBlacklist': operation(
		'viber.addViberBlacklist',
		'POST',
		'/v2/viber-service/phone-exception',
		z.strictObject({
			body: z.strictObject({
				phones: z.array(z.string()),
				description: z.string().optional(),
			}),
		}),
		outputViberViberBlacklistAddResult,
		'Add phone number to the blacklist',
		'destructive',
	),
};
const batch720 = {
	'viber.createViberCampaign': operation(
		'viber.createViberCampaign',
		'POST',
		'/viber',
		z.strictObject({ body: z.json() }),
		z
			.object({
				result: z.boolean().optional(),
				data: outputViberViberCampaignCreateData.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Create a Viber campaign',
		'destructive',
	),
	'viber.getViberBlacklist': operation(
		'viber.getViberBlacklist',
		'GET',
		'/v2/viber-service/phone-exception',
		z.strictObject({ limit: z.int().optional(), offset: z.int().optional() }),
		z
			.object({ data: outputViberViberBlacklistData.optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a list of contacts in the blacklist',
		'read',
	),
	'viber.getViberCampaignStats': operation(
		'viber.getViberCampaignStats',
		'GET',
		'/viber/task/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				id: z.number().refine(Number.isInteger).optional(),
				statistic: z
					.object({
						sent: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						read: z.number().refine(Number.isInteger).optional(),
						redirected: z.number().refine(Number.isInteger).optional(),
						undelivered: z.number().refine(Number.isInteger).optional(),
						errors: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get statistics on a campaign',
		'read',
	),
	'viber.getViberCampaigns': operation(
		'viber.getViberCampaigns',
		'GET',
		'/viber/task',
		z.strictObject({ limit: z.int().optional(), offset: z.int().optional() }),
		z.array(outputViberViberCampaign),
		'Get a list of campaigns',
		'read',
	),
	'viber.getViberRecipients': operation(
		'viber.getViberRecipients',
		'GET',
		'/viber/task/{id}/recipients',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				task_id: z.number().refine(Number.isInteger).optional(),
				recipients: z.array(z.record(z.string(), z.json())).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a list of Viber campaign recipients',
		'read',
	),
	'viber.getViberSenderProfile': operation(
		'viber.getViberSenderProfile',
		'GET',
		'/viber/senders/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputViberViberSender,
		'Get a sender name profile',
		'read',
	),
	'viber.getViberSenders': operation(
		'viber.getViberSenders',
		'GET',
		'/viber/senders',
		z.strictObject({}),
		z.array(outputViberViberSender),
		'Get a list of sender names',
		'read',
	),
	'viber.removeViberBlacklist': operation(
		'viber.removeViberBlacklist',
		'DELETE',
		'/v2/viber-service/phone-exception',
		z.strictObject({ body: z.strictObject({ phones: z.array(z.string()) }) }),
		outputViberViberBlacklistRemoveResult,
		'Remove a phone number from the blacklist',
		'destructive',
	),
	'viberChatbot.assignContactOperator': operation(
		'viberChatbot.assignContactOperator',
		'POST',
		'/viber/chatbots/contacts/operators/assign',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				operator_id: z.int().min(1),
			}),
		}),
		outputViberchatbotBooleanResponse,
		'Assign a responsible operator to the chat.',
		'write',
	),
	'viberChatbot.assignContactOperatorGroup': operation(
		'viberChatbot.assignContactOperatorGroup',
		'POST',
		'/viber/chatbots/contacts/operators/assignGroup',
		z.strictObject({
			body: z.strictObject({ contact_id: z.string(), group_id: z.string() }),
		}),
		outputViberchatbotBooleanResponse,
		'Assign an operator group to the chat.',
		'write',
	),
	'viberChatbot.closeContactChat': operation(
		'viberChatbot.closeContactChat',
		'POST',
		'/viber/chatbots/contacts/closeChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputViberchatbotBooleanResponse,
		'Close chat for a contact',
		'write',
	),
	'viberChatbot.createContactNote': operation(
		'viberChatbot.createContactNote',
		'POST',
		'/viber/chatbots/contacts/createNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
			}),
		}),
		outputViberchatbotOperatorNoteResponse,
		'Send an operator note',
		'write',
	),
	'viberChatbot.deleteContact': operation(
		'viberChatbot.deleteContact',
		'POST',
		'/viber/chatbots/contacts/delete',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputViberchatbotBooleanResponse,
		'Delete contact',
		'destructive',
	),
	'viberChatbot.deleteContactNote': operation(
		'viberChatbot.deleteContactNote',
		'POST',
		'/viber/chatbots/contacts/deleteNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				note_id: z.string(),
			}),
		}),
		outputViberchatbotOperatorNoteResponse,
		'Delete operator note',
		'destructive',
	),
	'viberChatbot.deleteContactPauseAutomation': operation(
		'viberChatbot.deleteContactPauseAutomation',
		'POST',
		'/viber/chatbots/contacts/deletePauseAutomation',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputViberchatbotBooleanResponse,
		'Resume autoflows for a contact',
		'destructive',
	),
	'viberChatbot.deleteContactTag': operation(
		'viberChatbot.deleteContactTag',
		'POST',
		'/viber/chatbots/contacts/deleteTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tag: z.string().min(1).max(32),
			}),
		}),
		outputViberchatbotIntegerResponse,
		'Remove a tag from a contact',
		'destructive',
	),
	'viberChatbot.deleteContactVariable': operation(
		'viberChatbot.deleteContactVariable',
		'POST',
		'/viber/chatbots/contacts/deleteVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variable_ids: z.array(z.string()).max(100).optional(),
				variable_names: z.array(z.string().max(255)).max(100).optional(),
			}),
		}),
		outputViberchatbotBooleanResponse,
		'Delete a variable from the selected contact',
		'destructive',
	),
	'viberChatbot.disableContact': operation(
		'viberChatbot.disableContact',
		'POST',
		'/viber/chatbots/contacts/disable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputViberchatbotBooleanResponse,
		'Disable contact',
		'write',
	),
	'viberChatbot.enableContact': operation(
		'viberChatbot.enableContact',
		'POST',
		'/viber/chatbots/contacts/enable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputViberchatbotBooleanResponse,
		'Enable contact',
		'write',
	),
	'viberChatbot.getAccount': operation(
		'viberChatbot.getAccount',
		'GET',
		'/viber/chatbots/account',
		z.strictObject({}),
		outputViberchatbotAccountResponse,
		'Get account info',
		'read',
	),
	'viberChatbot.getBotStatistics': operation(
		'viberChatbot.getBotStatistics',
		'GET',
		'/viber/chatbots/bots/statistics',
		z.strictObject({ bot_id: z.string() }),
		outputViberchatbotBotStatisticsResponse,
		'Get general statistics info by bot',
		'read',
	),
	'viberChatbot.getBots': operation(
		'viberChatbot.getBots',
		'GET',
		'/viber/chatbots/bots',
		z.strictObject({
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputViberchatbotBotListResponse,
		'Get a list of connected bots',
		'read',
	),
	'viberChatbot.getCampaignRecipients': operation(
		'viberChatbot.getCampaignRecipients',
		'GET',
		'/viber/chatbots/campaigns/recipients',
		z.strictObject({
			id: z.string(),
			order: z.enum(['asc', 'desc']).optional(),
			search_after: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputViberchatbotCampaignRecipientsResponse,
		'Get campaign recipients',
		'read',
	),
	'viberChatbot.getCampaignReport': operation(
		'viberChatbot.getCampaignReport',
		'GET',
		'/viber/chatbots/campaigns/report',
		z.strictObject({ id: z.string() }),
		outputViberchatbotCampaignReportResponse,
		'Get campaign report',
		'read',
	),
	'viberChatbot.getChatMessages': operation(
		'viberChatbot.getChatMessages',
		'GET',
		'/viber/chatbots/chats/messages',
		z.strictObject({
			contact_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
			search_after: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		outputViberchatbotMessagePageResponse,
		'Get a list of messages',
		'read',
	),
	'viberChatbot.getChats': operation(
		'viberChatbot.getChats',
		'GET',
		'/viber/chatbots/chats',
		z.strictObject({
			bot_id: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputViberchatbotChatPageResponse,
		'Get a list of chats',
		'read',
	),
	'viberChatbot.getContact': operation(
		'viberChatbot.getContact',
		'GET',
		'/viber/chatbots/contacts/get',
		z.strictObject({ id: z.string() }),
		outputViberchatbotContactResponse,
		'Get contact info via a contact ID',
		'read',
	),
	'viberChatbot.getContactNotes': operation(
		'viberChatbot.getContactNotes',
		'GET',
		'/viber/chatbots/contacts/notes',
		z.strictObject({ bot_id: z.string(), contact_id: z.string() }),
		outputViberchatbotOperatorNoteListResponse,
		"Get a list of contact's operator notes",
		'read',
	),
	'viberChatbot.getContactPauseAutomation': operation(
		'viberChatbot.getContactPauseAutomation',
		'GET',
		'/viber/chatbots/contacts/getPauseAutomation',
		z.strictObject({ contact_id: z.string() }),
		outputViberchatbotNullableDateTimeResponse,
		'Get remaining time for automation pause',
		'read',
	),
	'viberChatbot.getContactsByTag': operation(
		'viberChatbot.getContactsByTag',
		'GET',
		'/viber/chatbots/contacts/getByTag',
		z.strictObject({
			tag: z.string().min(1).max(32),
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputViberchatbotContactPageResponse,
		'Get a list of contacts by tag',
		'read',
	),
	'viberChatbot.getContactsByVariable': operation(
		'viberChatbot.getContactsByVariable',
		'GET',
		'/viber/chatbots/contacts/getByVariable',
		z.strictObject({
			variable_id: z.string().optional(),
			variable_name: z.string().min(1).max(255).optional(),
			bot_id: z.string().optional(),
			variable_value: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputViberchatbotContactPageResponse,
		'Get contacts by variable',
		'read',
	),
	'viberChatbot.getFlows': operation(
		'viberChatbot.getFlows',
		'GET',
		'/viber/chatbots/flows',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputViberchatbotFlowListResponse,
		'Get a list of flows',
		'read',
	),
	'viberChatbot.getTags': operation(
		'viberChatbot.getTags',
		'GET',
		'/viber/chatbots/tags',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputViberchatbotTagListResponse,
		'Get a list of tags',
		'read',
	),
	'viberChatbot.getTriggers': operation(
		'viberChatbot.getTriggers',
		'GET',
		'/viber/chatbots/triggers',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputViberchatbotTriggerListResponse,
		'Get a list of triggers',
		'read',
	),
	'viberChatbot.getVariables': operation(
		'viberChatbot.getVariables',
		'GET',
		'/viber/chatbots/variables',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputViberchatbotVariableListResponse,
		'Get a list of variables',
		'read',
	),
	'viberChatbot.markContactMessagesRead': operation(
		'viberChatbot.markContactMessagesRead',
		'PUT',
		'/viber/chatbots/contacts/mark-read',
		z.strictObject({ contact_id: z.string() }),
		outputViberchatbotMessageCountResponse,
		'Mark messages as read',
		'write',
	),
	'viberChatbot.markContactMessagesUnread': operation(
		'viberChatbot.markContactMessagesUnread',
		'PUT',
		'/viber/chatbots/contacts/mark-unread',
		z.strictObject({ contact_id: z.string() }),
		outputViberchatbotMessageCountResponse,
		'Mark a chat with the contact as unread',
		'write',
	),
	'viberChatbot.openContactChat': operation(
		'viberChatbot.openContactChat',
		'POST',
		'/viber/chatbots/contacts/openChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputViberchatbotBooleanResponse,
		'Open chat for a contact',
		'write',
	),
	'viberChatbot.runFlow': operation(
		'viberChatbot.runFlow',
		'POST',
		'/viber/chatbots/flows/run',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				flow_id: z.string(),
				external_data: inputViberchatbotExternalData.optional(),
				start_block_id: z.string().nullable().optional(),
			}),
		}),
		outputViberchatbotBooleanResponse,
		'Run a flow by its ID',
		'destructive',
	),
	'viberChatbot.runFlowByTrigger': operation(
		'viberChatbot.runFlowByTrigger',
		'POST',
		'/viber/chatbots/flows/runByTrigger',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				trigger_keyword: z.string().min(1).max(128),
				external_data: inputViberchatbotExternalData.optional(),
			}),
		}),
		outputViberchatbotBooleanResponse,
		'Run a flow by trigger keywords',
		'destructive',
	),
};
const batch760 = {
	'viberChatbot.sendCampaign': operation(
		'viberChatbot.sendCampaign',
		'POST',
		'/viber/chatbots/campaigns/send',
		z.strictObject({
			body: z.strictObject({
				title: z.string().min(1),
				bot_id: z.string(),
				send_at: z.string().optional(),
				messages: z.array(inputViberchatbotCommonMessage).min(1),
				filter: inputViberchatbotCampaignFilter.optional(),
			}),
		}),
		outputViberchatbotCampaignResponse,
		'Send campaign',
		'destructive',
	),
	'viberChatbot.sendMessages': operation(
		'viberChatbot.sendMessages',
		'POST',
		'/viber/chatbots/contacts/send',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				messages: z.array(inputViberchatbotCommonMessage).min(1).max(20),
			}),
		}),
		outputViberchatbotMessageListResponse,
		'Send a message to a contact',
		'destructive',
	),
	'viberChatbot.setContactPauseAutomation': operation(
		'viberChatbot.setContactPauseAutomation',
		'POST',
		'/viber/chatbots/contacts/setPauseAutomation',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				minutes: z.int().min(1).max(120).optional(),
			}),
		}),
		outputViberchatbotDateTimeResponse,
		'Pause autoflows for a contact',
		'write',
	),
	'viberChatbot.setContactTags': operation(
		'viberChatbot.setContactTags',
		'POST',
		'/viber/chatbots/contacts/setTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tags: z.array(z.string().min(1).max(32)).min(1).max(100),
			}),
		}),
		outputViberchatbotIntegerResponse,
		'Assign a tag to contact',
		'write',
	),
	'viberChatbot.setContactVariable': operation(
		'viberChatbot.setContactVariable',
		'POST',
		'/viber/chatbots/contacts/setVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variables: z.array(inputViberchatbotContactVariableInput).optional(),
			}),
		}),
		outputViberchatbotBooleanResponse,
		'Assign a variable to contact',
		'write',
	),
	'viberChatbot.unassignContactOperator': operation(
		'viberChatbot.unassignContactOperator',
		'POST',
		'/viber/chatbots/contacts/operators/unAssign',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputViberchatbotBooleanResponse,
		'Unassign responsible operators for the chat.',
		'write',
	),
	'viberChatbot.updateContactNote': operation(
		'viberChatbot.updateContactNote',
		'POST',
		'/viber/chatbots/contacts/updateNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
				note_id: z.string(),
			}),
		}),
		outputViberchatbotOperatorNoteResponse,
		'Update operator note',
		'write',
	),
	'webPush.createWebPushCampaign': operation(
		'webPush.createWebPushCampaign',
		'POST',
		'/push/tasks',
		z.strictObject({
			body: z.strictObject({
				title: z.string(),
				website_id: z.int(),
				body: z.string(),
				ttl: z.int().max(86400),
				link: z.string().optional(),
				filter_lang: z.string().optional(),
				filter_browser: z.string().optional(),
				filter_region: z.string().optional(),
				filter_url: z.string().optional(),
				filter_subscription_date_from: z.string().optional(),
				filter_subscription_date_to: z.string().optional(),
				filter: z.record(z.string(), z.json()).optional(),
				stretch_time: z.int().optional(),
				send_date: z.string().optional(),
				buttons: z.string().optional(),
				image: z.string().optional(),
				icon: z.string().optional(),
			}),
		}),
		z
			.object({
				result: z.boolean().optional(),
				id: z.number().refine(Number.isInteger).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Create a new web push campaign',
		'destructive',
	),
	'webPush.getWebPushCampaignStats': operation(
		'webPush.getWebPushCampaignStats',
		'GET',
		'/push/tasks/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				id: z.number().refine(Number.isInteger).optional(),
				message: z.record(z.string(), z.json()).optional(),
				website: z.string().optional(),
				status: z.number().refine(Number.isInteger).optional(),
				send: z.string().optional(),
				delivered: z.number().refine(Number.isInteger).optional(),
				redirect: z.number().refine(Number.isInteger).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get statistics on sent campaigns',
		'read',
	),
	'webPush.getWebPushCampaigns': operation(
		'webPush.getWebPushCampaigns',
		'GET',
		'/push/tasks',
		z.strictObject({
			limit: z.int().optional(),
			offset: z.int().optional(),
			from: z.string().optional(),
			to: z.string().optional(),
			website_id: z.int().optional(),
		}),
		z.array(outputWebpushWebPushCampaign),
		'Get a list of sent web push campaigns',
		'read',
	),
	'webPush.getWebPushCode': operation(
		'webPush.getWebPushCode',
		'GET',
		'/push/websites/{id}/code',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				script_url: z.string().optional(),
				script_code: z.string().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get JS code for a website',
		'read',
	),
	'webPush.getWebPushSubscribersTotal': operation(
		'webPush.getWebPushSubscribersTotal',
		'GET',
		'/push/websites/{id}/subscriptions/total',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ total: z.number().refine(Number.isInteger).optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get a total number of website subscribers',
		'read',
	),
	'webPush.getWebPushSubscriptions': operation(
		'webPush.getWebPushSubscriptions',
		'GET',
		'/push/websites/{id}/subscriptions',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().optional(),
			offset: z.int().optional(),
			subscription_date_from: z.string().optional(),
			subscription_date_to: z.string().optional(),
		}),
		z.array(outputWebpushWebPushSubscriber),
		'Get a list of website subscribers',
		'read',
	),
	'webPush.getWebPushVariables': operation(
		'webPush.getWebPushVariables',
		'GET',
		'/push/websites/{id}/variables',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputWebpushWebPushVariable),
		'Get a list of variables for a website',
		'read',
	),
	'webPush.getWebPushWebsiteInfo': operation(
		'webPush.getWebPushWebsiteInfo',
		'GET',
		'/push/websites/info/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				id: z.number().refine(Number.isInteger).optional(),
				url: z.string().optional(),
				status: z.string().optional(),
				total_subscribers: z.number().refine(Number.isInteger).optional(),
				active_subscribers: z.number().refine(Number.isInteger).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get information about a website',
		'read',
	),
	'webPush.getWebPushWebsites': operation(
		'webPush.getWebPushWebsites',
		'GET',
		'/push/websites',
		z.strictObject({ limit: z.int().optional(), offset: z.int().optional() }),
		z.array(outputWebpushWebPushWebsite),
		'Get a list of websites',
		'read',
	),
	'webPush.getWebPushWebsitesTotal': operation(
		'webPush.getWebPushWebsitesTotal',
		'GET',
		'/push/websites/total',
		z.strictObject({}),
		z
			.object({ total: z.number().refine(Number.isInteger).optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get total number of websites',
		'read',
	),
	'webPush.setWebPushSubscriberState': operation(
		'webPush.setWebPushSubscriberState',
		'POST',
		'/push/subscriptions/state',
		z.strictObject({ body: z.strictObject({ id: z.int(), state: z.int() }) }),
		z
			.object({ result: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Activate/deactivate a subscriber',
		'write',
	),
	'whatsapp.assignContactOperator': operation(
		'whatsapp.assignContactOperator',
		'POST',
		'/whatsapp/contacts/operators/assign',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				operator_id: z.int().min(1),
			}),
		}),
		outputWhatsappBooleanResponse,
		'Assign a responsible operator to the chat.',
		'write',
	),
	'whatsapp.assignContactOperatorGroup': operation(
		'whatsapp.assignContactOperatorGroup',
		'POST',
		'/whatsapp/contacts/operators/assignGroup',
		z.strictObject({
			body: z.strictObject({ contact_id: z.string(), group_id: z.string() }),
		}),
		outputWhatsappBooleanResponse,
		'Assign an operator group to the chat.',
		'write',
	),
	'whatsapp.closeContactChat': operation(
		'whatsapp.closeContactChat',
		'POST',
		'/whatsapp/contacts/closeChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputWhatsappBooleanResponse,
		'Close chat for a contact',
		'write',
	),
	'whatsapp.createContact': operation(
		'whatsapp.createContact',
		'POST',
		'/whatsapp/contacts',
		z.strictObject({
			body: z.strictObject({
				phone: z.string(),
				bot_id: z.string(),
				name: z.string().nullable().optional(),
				tags: z.array(z.string().min(1).max(32)).max(100).optional(),
				variables: z
					.array(
						z.strictObject({
							name: z.string(),
							value: inputWhatsappVariableValue,
						}),
					)
					.max(100)
					.optional(),
			}),
		}),
		outputWhatsappContact,
		'Create a contact',
		'write',
	),
	'whatsapp.createContactNote': operation(
		'whatsapp.createContactNote',
		'POST',
		'/whatsapp/contacts/createNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
			}),
		}),
		outputWhatsappOperatorNoteResponse,
		'Send an operator note',
		'write',
	),
	'whatsapp.createTemplate': operation(
		'whatsapp.createTemplate',
		'POST',
		'/whatsapp/templates',
		z.strictObject({
			body: z.strictObject({
				bot_id: z.string(),
				category: z.enum(['AUTHENTICATION', 'MARKETING', 'UTILITY']),
				name: z.string(),
				language: z.string(),
				components: z.array(z.record(z.string(), z.json())),
				parameter_format: z.enum(['positional', 'named']).optional(),
			}),
		}),
		outputWhatsappTemplateResponse,
		'Create a template',
		'write',
	),
	'whatsapp.deleteContact': operation(
		'whatsapp.deleteContact',
		'POST',
		'/whatsapp/contacts/delete',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputWhatsappBooleanResponse,
		'Delete contact',
		'destructive',
	),
	'whatsapp.deleteContactNote': operation(
		'whatsapp.deleteContactNote',
		'POST',
		'/whatsapp/contacts/deleteNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				note_id: z.string(),
			}),
		}),
		outputWhatsappOperatorNoteResponse,
		'Delete operator note',
		'destructive',
	),
	'whatsapp.deleteContactPauseAutomation': operation(
		'whatsapp.deleteContactPauseAutomation',
		'POST',
		'/whatsapp/contacts/deletePauseAutomation',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputWhatsappBooleanResponse,
		'Resume autoflows for a contact',
		'destructive',
	),
	'whatsapp.deleteContactTag': operation(
		'whatsapp.deleteContactTag',
		'POST',
		'/whatsapp/contacts/deleteTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tag: z.string().min(1).max(32),
			}),
		}),
		outputWhatsappIntegerResponse,
		'Remove a tag from a contact',
		'destructive',
	),
	'whatsapp.deleteContactVariable': operation(
		'whatsapp.deleteContactVariable',
		'POST',
		'/whatsapp/contacts/deleteVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variable_ids: z.array(z.string()).max(100).optional(),
				variable_names: z.array(z.string().max(255)).max(100).optional(),
			}),
		}),
		outputWhatsappBooleanResponse,
		'Delete a variable from the selected contact',
		'destructive',
	),
	'whatsapp.deleteTemplate': operation(
		'whatsapp.deleteTemplate',
		'DELETE',
		'/whatsapp/templates/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			bot_id: z.string(),
		}),
		outputWhatsappBooleanResponse,
		'Delete a template',
		'destructive',
	),
	'whatsapp.disableContact': operation(
		'whatsapp.disableContact',
		'POST',
		'/whatsapp/contacts/disable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputWhatsappBooleanResponse,
		'Disable contact',
		'write',
	),
	'whatsapp.enableContact': operation(
		'whatsapp.enableContact',
		'POST',
		'/whatsapp/contacts/enable',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputWhatsappBooleanResponse,
		'Enable contact',
		'write',
	),
	'whatsapp.getAccount': operation(
		'whatsapp.getAccount',
		'GET',
		'/whatsapp/account',
		z.strictObject({}),
		outputWhatsappAccountResponse,
		'Get account info',
		'read',
	),
	'whatsapp.getBotStatistics': operation(
		'whatsapp.getBotStatistics',
		'GET',
		'/whatsapp/bots/statistics',
		z.strictObject({ bot_id: z.string() }),
		outputWhatsappBotStatisticsResponse,
		'Get general statistics info by bot',
		'read',
	),
	'whatsapp.getBots': operation(
		'whatsapp.getBots',
		'GET',
		'/whatsapp/bots',
		z.strictObject({
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputWhatsappBotListResponse,
		'Get a list of connected bots',
		'read',
	),
	'whatsapp.getCampaignRecipients': operation(
		'whatsapp.getCampaignRecipients',
		'GET',
		'/whatsapp/campaigns/recipients',
		z.strictObject({
			id: z.string(),
			order: z.enum(['asc', 'desc']).optional(),
			search_after: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputWhatsappCampaignRecipientsResponse,
		'Get campaign recipients',
		'read',
	),
	'whatsapp.getCampaignReport': operation(
		'whatsapp.getCampaignReport',
		'GET',
		'/whatsapp/campaigns/report',
		z.strictObject({ id: z.string() }),
		outputWhatsappCampaignReportResponse,
		'Get campaign report',
		'read',
	),
	'whatsapp.getChatMessages': operation(
		'whatsapp.getChatMessages',
		'GET',
		'/whatsapp/chats/messages',
		z.strictObject({
			contact_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
			search_after: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		outputWhatsappMessagePageResponse,
		'Get a list of messages',
		'read',
	),
	'whatsapp.getChats': operation(
		'whatsapp.getChats',
		'GET',
		'/whatsapp/chats',
		z.strictObject({
			bot_id: z.string().optional(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputWhatsappChatPageResponse,
		'Get a list of chats',
		'read',
	),
	'whatsapp.getContact': operation(
		'whatsapp.getContact',
		'GET',
		'/whatsapp/contacts/get',
		z.strictObject({ id: z.string() }),
		outputWhatsappContactResponse,
		'Get contact info via a contact ID',
		'read',
	),
};
const batch800 = {
	'whatsapp.getContactByPhone': operation(
		'whatsapp.getContactByPhone',
		'GET',
		'/whatsapp/contacts/getByPhone',
		z.strictObject({ phone: z.string(), bot_id: z.string() }),
		outputWhatsappContactResponse,
		'Get contact info by phone number',
		'read',
	),
	'whatsapp.getContactNotes': operation(
		'whatsapp.getContactNotes',
		'GET',
		'/whatsapp/contacts/notes',
		z.strictObject({ bot_id: z.string(), contact_id: z.string() }),
		outputWhatsappOperatorNoteListResponse,
		"Get a list of contact's operator notes",
		'read',
	),
	'whatsapp.getContactPauseAutomation': operation(
		'whatsapp.getContactPauseAutomation',
		'GET',
		'/whatsapp/contacts/getPauseAutomation',
		z.strictObject({ contact_id: z.string() }),
		outputWhatsappNullableDateTimeResponse,
		'Get remaining time for automation pause',
		'read',
	),
	'whatsapp.getContactsByTag': operation(
		'whatsapp.getContactsByTag',
		'GET',
		'/whatsapp/contacts/getByTag',
		z.strictObject({
			tag: z.string().min(1).max(32),
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputWhatsappContactPageResponse,
		'Get a list of contacts by tag',
		'read',
	),
	'whatsapp.getContactsByVariable': operation(
		'whatsapp.getContactsByVariable',
		'GET',
		'/whatsapp/contacts/getByVariable',
		z.strictObject({
			variable_id: z.string().optional(),
			variable_name: z.string().min(1).max(255).optional(),
			bot_id: z.string().optional(),
			variable_value: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputWhatsappContactPageResponse,
		'Get contacts by variable',
		'read',
	),
	'whatsapp.getFlows': operation(
		'whatsapp.getFlows',
		'GET',
		'/whatsapp/flows',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputWhatsappFlowListResponse,
		'Get a list of flows',
		'read',
	),
	'whatsapp.getTags': operation(
		'whatsapp.getTags',
		'GET',
		'/whatsapp/tags',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputWhatsappTagListResponse,
		'Get a list of tags',
		'read',
	),
	'whatsapp.getTemplates': operation(
		'whatsapp.getTemplates',
		'GET',
		'/whatsapp/templates',
		z.strictObject({
			bot_id: z.string(),
			name: z.string().max(512).optional(),
			locale: z
				.enum([
					'af',
					'sq',
					'ar',
					'az',
					'bn',
					'bg',
					'ca',
					'zh_CN',
					'zh_HK',
					'zh_TW',
					'hr',
					'cs',
					'da',
					'nl',
					'en',
					'en_GB',
					'en_US',
					'et',
					'fil',
					'fi',
					'fr',
					'de',
					'el',
					'gu',
					'ha',
					'he',
					'hi',
					'hu',
					'id',
					'ga',
					'it',
					'ja',
					'kn',
					'kk',
					'ko',
					'lo',
					'lv',
					'lt',
					'mk',
					'ms',
					'ml',
					'mr',
					'nb',
					'fa',
					'pl',
					'pt_BR',
					'pt_PT',
					'pa',
					'ro',
					'ru',
					'sr',
					'sk',
					'sl',
					'es',
					'es_AR',
					'es_ES',
					'es_MX',
					'sw',
					'sv',
					'ta',
					'te',
					'th',
					'tr',
					'uk',
					'ur',
					'uz',
					'vi',
					'zu',
				])
				.optional(),
			status: z
				.enum([
					'APPROVED',
					'IN_APPEAL',
					'PENDING',
					'REJECTED',
					'PENDING_DELETION',
					'DELETED',
					'DISABLED',
					'PAUSED',
				])
				.optional(),
			category: z.enum(['AUTHENTICATION', 'MARKETING', 'UTILITY']).optional(),
		}),
		outputWhatsappTemplateListResponse,
		'Get a template list',
		'read',
	),
	'whatsapp.getTriggers': operation(
		'whatsapp.getTriggers',
		'GET',
		'/whatsapp/triggers',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputWhatsappTriggerListResponse,
		'Get a list of triggers',
		'read',
	),
	'whatsapp.getVariables': operation(
		'whatsapp.getVariables',
		'GET',
		'/whatsapp/variables',
		z.strictObject({
			bot_id: z.string(),
			size: z.int().min(1).max(1000).optional(),
			skip: z.int().min(0).optional(),
		}),
		outputWhatsappVariableListResponse,
		'Get a list of variables',
		'read',
	),
	'whatsapp.markContactMessagesRead': operation(
		'whatsapp.markContactMessagesRead',
		'PUT',
		'/whatsapp/contacts/mark-read',
		z.strictObject({ contact_id: z.string() }),
		outputWhatsappMessageCountResponse,
		'Mark messages as read',
		'write',
	),
	'whatsapp.markContactMessagesUnread': operation(
		'whatsapp.markContactMessagesUnread',
		'PUT',
		'/whatsapp/contacts/mark-unread',
		z.strictObject({ contact_id: z.string() }),
		outputWhatsappMessageCountResponse,
		'Mark a chat with the contact as unread',
		'write',
	),
	'whatsapp.openContactChat': operation(
		'whatsapp.openContactChat',
		'POST',
		'/whatsapp/contacts/openChat',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputWhatsappBooleanResponse,
		'Open chat for a contact',
		'write',
	),
	'whatsapp.reactToMessage': operation(
		'whatsapp.reactToMessage',
		'POST',
		'/whatsapp/contacts/react',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				message_id: z.string(),
				reaction: z.strictObject({ emoji: z.string() }).nullable().optional(),
			}),
		}),
		outputWhatsappBooleanResponse,
		'React to a message',
		'destructive',
	),
	'whatsapp.runFlow': operation(
		'whatsapp.runFlow',
		'POST',
		'/whatsapp/flows/run',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				flow_id: z.string(),
				external_data: inputWhatsappExternalData.optional(),
				start_block_id: z.string().nullable().optional(),
			}),
		}),
		outputWhatsappBooleanResponse,
		'Run a flow by its ID',
		'destructive',
	),
	'whatsapp.runFlowByTrigger': operation(
		'whatsapp.runFlowByTrigger',
		'POST',
		'/whatsapp/flows/runByTrigger',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				trigger_keyword: z.string().min(1).max(128),
				external_data: inputWhatsappExternalData.optional(),
			}),
		}),
		outputWhatsappBooleanResponse,
		'Run a flow by trigger keywords',
		'destructive',
	),
	'whatsapp.sendCampaign': operation(
		'whatsapp.sendCampaign',
		'POST',
		'/whatsapp/campaigns/send',
		z.strictObject({
			body: z.strictObject({
				title: z.string(),
				bot_id: z.string(),
				send_at: z.string().optional(),
				filter: inputWhatsappCampaignFilter.optional(),
				messages: z.array(
					z.strictObject({
						type: z.enum(['text', 'image', 'document']),
						text: z.strictObject({ body: z.string() }).optional(),
						reply_to: z.strictObject({ message_id: z.string() }).optional(),
						image: z
							.strictObject({
								link: z.string(),
								caption: z.string().nullable().optional(),
							})
							.optional(),
						document: z
							.strictObject({
								link: z.string(),
								caption: z.string().nullable().optional(),
								filename: z.string().nullable().optional(),
							})
							.optional(),
					}),
				),
			}),
		}),
		outputWhatsappCampaignResponse,
		'Send campaign',
		'destructive',
	),
	'whatsapp.sendMessage': operation(
		'whatsapp.sendMessage',
		'POST',
		'/whatsapp/contacts/send',
		z.strictObject({ body: z.json() }),
		outputWhatsappMessageResponse,
		'Send a message to a contact',
		'destructive',
	),
	'whatsapp.sendMessageByPhone': operation(
		'whatsapp.sendMessageByPhone',
		'POST',
		'/whatsapp/contacts/sendByPhone',
		z.strictObject({
			body: z.strictObject({
				bot_id: z.string(),
				phone: z.string(),
				message: z.strictObject({
					type: z.enum(['text', 'image', 'document', 'audio', 'interactive']),
					text: z.strictObject({ body: z.string() }).optional(),
					image: inputWhatsappWaImageMessage.optional(),
					document: inputWhatsappWaDocumentMessage.optional(),
					audio: inputWhatsappWaAudioMessage.optional(),
					interactive: inputWhatsappWaInteractiveMessage.optional(),
					reply_to: z.strictObject({ message_id: z.string() }).optional(),
				}),
			}),
		}),
		outputWhatsappMessageResponse,
		'Send a free message to a contact by phone number',
		'destructive',
	),
	'whatsapp.sendTemplateCampaign': operation(
		'whatsapp.sendTemplateCampaign',
		'POST',
		'/whatsapp/campaigns/sendTemplate',
		z.strictObject({
			body: z.strictObject({
				title: z.string(),
				bot_id: z.string(),
				send_at: z.string().optional(),
				template: z.strictObject({
					name: z.string(),
					language: z.strictObject({ code: z.string() }),
					components: z.array(inputWhatsappTemplateComponent).optional(),
				}),
				filter: inputWhatsappCampaignFilter.optional(),
			}),
		}),
		outputWhatsappCampaignResponse,
		'Send a campaign by template',
		'destructive',
	),
	'whatsapp.sendTemplateMessage': operation(
		'whatsapp.sendTemplateMessage',
		'POST',
		'/whatsapp/contacts/sendTemplate',
		z.strictObject({ body: z.json() }),
		outputWhatsappMessageResponse,
		'Send a template message to the specified contact',
		'destructive',
	),
	'whatsapp.sendTemplateMessageByPhone': operation(
		'whatsapp.sendTemplateMessageByPhone',
		'POST',
		'/whatsapp/contacts/sendTemplateByPhone',
		z.strictObject({
			body: z.strictObject({
				bot_id: z.string(),
				phone: z.string(),
				template: inputWhatsappWaTemplateInput,
			}),
		}),
		outputWhatsappMessageResponse,
		'Send a template message to a contact by phone number',
		'destructive',
	),
	'whatsapp.sendTyping': operation(
		'whatsapp.sendTyping',
		'POST',
		'/whatsapp/contacts/sendTyping',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputWhatsappBooleanResponse,
		'Show the typing indicator',
		'destructive',
	),
	'whatsapp.setContactName': operation(
		'whatsapp.setContactName',
		'POST',
		'/whatsapp/contacts/setName',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				name: z.string().max(64),
			}),
		}),
		outputWhatsappBooleanResponse,
		'Set a contact name',
		'write',
	),
	'whatsapp.setContactPauseAutomation': operation(
		'whatsapp.setContactPauseAutomation',
		'POST',
		'/whatsapp/contacts/setPauseAutomation',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				minutes: z.int().min(1).max(120).optional(),
			}),
		}),
		outputWhatsappDateTimeResponse,
		'Pause autoflows for a contact',
		'write',
	),
	'whatsapp.setContactTags': operation(
		'whatsapp.setContactTags',
		'POST',
		'/whatsapp/contacts/setTag',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				tags: z.array(z.string().min(1).max(32)).min(1).max(100),
			}),
		}),
		outputWhatsappIntegerResponse,
		'Assign a tag to contact',
		'write',
	),
	'whatsapp.setContactVariable': operation(
		'whatsapp.setContactVariable',
		'POST',
		'/whatsapp/contacts/setVariable',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				variables: z.array(inputWhatsappContactVariableInput).optional(),
			}),
		}),
		outputWhatsappBooleanResponse,
		'Assign a variable to contact',
		'write',
	),
	'whatsapp.unassignContactOperator': operation(
		'whatsapp.unassignContactOperator',
		'POST',
		'/whatsapp/contacts/operators/unAssign',
		z.strictObject({ body: z.strictObject({ contact_id: z.string() }) }),
		outputWhatsappBooleanResponse,
		'Unassign responsible operators for the chat.',
		'write',
	),
	'whatsapp.updateContactNote': operation(
		'whatsapp.updateContactNote',
		'POST',
		'/whatsapp/contacts/updateNote',
		z.strictObject({
			body: z.strictObject({
				contact_id: z.string(),
				bot_id: z.string(),
				text: z.string().min(1).max(2000),
				note_id: z.string(),
			}),
		}),
		outputWhatsappOperatorNoteResponse,
		'Update operator note',
		'write',
	),
};
const operations: typeof batch0 &
	typeof batch40 &
	typeof batch80 &
	typeof batch120 &
	typeof batch160 &
	typeof batch200 &
	typeof batch240 &
	typeof batch280 &
	typeof batch320 &
	typeof batch360 &
	typeof batch400 &
	typeof batch440 &
	typeof batch480 &
	typeof batch520 &
	typeof batch560 &
	typeof batch600 &
	typeof batch640 &
	typeof batch680 &
	typeof batch720 &
	typeof batch760 &
	typeof batch800 = {
	...batch0,
	...batch40,
	...batch80,
	...batch120,
	...batch160,
	...batch200,
	...batch240,
	...batch280,
	...batch320,
	...batch360,
	...batch400,
	...batch440,
	...batch480,
	...batch520,
	...batch560,
	...batch600,
	...batch640,
	...batch680,
	...batch720,
	...batch760,
	...batch800,
};
export const sendpulseEndpoints = {
	a360: {
		autorespondersConversions:
			operations['a360.autorespondersConversions'].endpoint,
		autorespondersConversionsAll:
			operations['a360.autorespondersConversionsAll'].endpoint,
		autorespondersConversionsGoal:
			operations['a360.autorespondersConversionsGoal'].endpoint,
		autorespondersConversionsGoals:
			operations['a360.autorespondersConversionsGoals'].endpoint,
		autorespondersConversionsGroupStatFiltered:
			operations['a360.autorespondersConversionsGroupStatFiltered'].endpoint,
		autorespondersConversionsMainTrigger:
			operations['a360.autorespondersConversionsMainTrigger'].endpoint,
		autorespondersGroupStatFiltered:
			operations['a360.autorespondersGroupStatFiltered'].endpoint,
		autorespondersIndex: operations['a360.autorespondersIndex'].endpoint,
		autorespondersList: operations['a360.autorespondersList'].endpoint,
		autorespondersTotalStats:
			operations['a360.autorespondersTotalStats'].endpoint,
		conversionsAllGroupStatFiltered:
			operations['a360.conversionsAllGroupStatFiltered'].endpoint,
		conversionsGoalGroupStatFiltered:
			operations['a360.conversionsGoalGroupStatFiltered'].endpoint,
		conversionsGoalsGroupStatFiltered:
			operations['a360.conversionsGoalsGroupStatFiltered'].endpoint,
		conversionsMainTriggerGroupStatFiltered:
			operations['a360.conversionsMainTriggerGroupStatFiltered'].endpoint,
		eventsDeleteLog: operations['a360.eventsDeleteLog'].endpoint,
		statsActionGroupStat: operations['a360.statsActionGroupStat'].endpoint,
		statsActionGroupStatFiltered:
			operations['a360.statsActionGroupStatFiltered'].endpoint,
		statsEmailAddresses: operations['a360.statsEmailAddresses'].endpoint,
		statsEmailGroupStat: operations['a360.statsEmailGroupStat'].endpoint,
		statsEmailGroupStatFiltered:
			operations['a360.statsEmailGroupStatFiltered'].endpoint,
		statsFilterGroupStat: operations['a360.statsFilterGroupStat'].endpoint,
		statsFilterGroupStatFiltered:
			operations['a360.statsFilterGroupStatFiltered'].endpoint,
		statsFlowOperatorAddresses:
			operations['a360.statsFlowOperatorAddresses'].endpoint,
		statsGoalGroupStat: operations['a360.statsGoalGroupStat'].endpoint,
		statsGoalGroupStatFiltered:
			operations['a360.statsGoalGroupStatFiltered'].endpoint,
		statsMainTriggerAddresses:
			operations['a360.statsMainTriggerAddresses'].endpoint,
		statsMainTriggerGroupStat:
			operations['a360.statsMainTriggerGroupStat'].endpoint,
		statsMainTriggerGroupStatFiltered:
			operations['a360.statsMainTriggerGroupStatFiltered'].endpoint,
		statsMessengerAddresses:
			operations['a360.statsMessengerAddresses'].endpoint,
		statsMessengerGroupStat:
			operations['a360.statsMessengerGroupStat'].endpoint,
		statsMessengerGroupStatFiltered:
			operations['a360.statsMessengerGroupStatFiltered'].endpoint,
		statsPauseAddresses: operations['a360.statsPauseAddresses'].endpoint,
		statsPauseGroupStat: operations['a360.statsPauseGroupStat'].endpoint,
		statsPauseGroupStatFiltered:
			operations['a360.statsPauseGroupStatFiltered'].endpoint,
		statsPushAddresses: operations['a360.statsPushAddresses'].endpoint,
		statsPushGroupStat: operations['a360.statsPushGroupStat'].endpoint,
		statsPushGroupStatFiltered:
			operations['a360.statsPushGroupStatFiltered'].endpoint,
		statsSmsAddresses: operations['a360.statsSmsAddresses'].endpoint,
		statsSmsGroupStat: operations['a360.statsSmsGroupStat'].endpoint,
		statsSmsGroupStatFiltered:
			operations['a360.statsSmsGroupStatFiltered'].endpoint,
		statsTriggerGroupStat: operations['a360.statsTriggerGroupStat'].endpoint,
		statsTriggerGroupStatFiltered:
			operations['a360.statsTriggerGroupStatFiltered'].endpoint,
		statsViberAddresses: operations['a360.statsViberAddresses'].endpoint,
		statsViberGroupStat: operations['a360.statsViberGroupStat'].endpoint,
		statsViberGroupStatFiltered:
			operations['a360.statsViberGroupStatFiltered'].endpoint,
	},
	bridge: {
		assignContactOperator: operations['bridge.assignContactOperator'].endpoint,
		assignContactOperatorGroup:
			operations['bridge.assignContactOperatorGroup'].endpoint,
		closeContactChat: operations['bridge.closeContactChat'].endpoint,
		createBot: operations['bridge.createBot'].endpoint,
		createContactNote: operations['bridge.createContactNote'].endpoint,
		createTestBot: operations['bridge.createTestBot'].endpoint,
		deleteContact: operations['bridge.deleteContact'].endpoint,
		deleteContactNote: operations['bridge.deleteContactNote'].endpoint,
		deleteContactPauseAutomation:
			operations['bridge.deleteContactPauseAutomation'].endpoint,
		deleteContactTag: operations['bridge.deleteContactTag'].endpoint,
		deleteContactVariable: operations['bridge.deleteContactVariable'].endpoint,
		disableContact: operations['bridge.disableContact'].endpoint,
		enableContact: operations['bridge.enableContact'].endpoint,
		getAccount: operations['bridge.getAccount'].endpoint,
		getBots: operations['bridge.getBots'].endpoint,
		getCampaignRecipients: operations['bridge.getCampaignRecipients'].endpoint,
		getCampaignReport: operations['bridge.getCampaignReport'].endpoint,
		getChatMessages: operations['bridge.getChatMessages'].endpoint,
		getChats: operations['bridge.getChats'].endpoint,
		getContact: operations['bridge.getContact'].endpoint,
		getContactNotes: operations['bridge.getContactNotes'].endpoint,
		getContactPauseAutomation:
			operations['bridge.getContactPauseAutomation'].endpoint,
		getContacts: operations['bridge.getContacts'].endpoint,
		getFlows: operations['bridge.getFlows'].endpoint,
		getOpenedChatsCount: operations['bridge.getOpenedChatsCount'].endpoint,
		getTags: operations['bridge.getTags'].endpoint,
		getTriggers: operations['bridge.getTriggers'].endpoint,
		getVariables: operations['bridge.getVariables'].endpoint,
		markContactMessagesRead:
			operations['bridge.markContactMessagesRead'].endpoint,
		openContactChat: operations['bridge.openContactChat'].endpoint,
		runFlow: operations['bridge.runFlow'].endpoint,
		runFlowByTrigger: operations['bridge.runFlowByTrigger'].endpoint,
		sendCampaign: operations['bridge.sendCampaign'].endpoint,
		sendMessage: operations['bridge.sendMessage'].endpoint,
		sendMessageByPhone: operations['bridge.sendMessageByPhone'].endpoint,
		sendMessageByUsername: operations['bridge.sendMessageByUsername'].endpoint,
		setContactPauseAutomation:
			operations['bridge.setContactPauseAutomation'].endpoint,
		setContactTags: operations['bridge.setContactTags'].endpoint,
		setContactVariable: operations['bridge.setContactVariable'].endpoint,
		unassignContactOperator:
			operations['bridge.unassignContactOperator'].endpoint,
		updateContactNote: operations['bridge.updateContactNote'].endpoint,
		updateTestBot: operations['bridge.updateTestBot'].endpoint,
	},
	bulkEmail: {
		activateSender: operations['bulkEmail.activateSender'].endpoint,
		addEmailsToMailingList:
			operations['bulkEmail.addEmailsToMailingList'].endpoint,
		addSender: operations['bulkEmail.addSender'].endpoint,
		addToBlacklist: operations['bulkEmail.addToBlacklist'].endpoint,
		cancelCampaign: operations['bulkEmail.cancelCampaign'].endpoint,
		createCampaign: operations['bulkEmail.createCampaign'].endpoint,
		createMailingList: operations['bulkEmail.createMailingList'].endpoint,
		createTag: operations['bulkEmail.createTag'].endpoint,
		createTemplate: operations['bulkEmail.createTemplate'].endpoint,
		deleteEmailGlobally: operations['bulkEmail.deleteEmailGlobally'].endpoint,
		deleteEmailsFromMailingList:
			operations['bulkEmail.deleteEmailsFromMailingList'].endpoint,
		deleteMailingList: operations['bulkEmail.deleteMailingList'].endpoint,
		deleteSender: operations['bulkEmail.deleteSender'].endpoint,
		deleteTag: operations['bulkEmail.deleteTag'].endpoint,
		getBalance: operations['bulkEmail.getBalance'].endpoint,
		getBalanceByCurrency: operations['bulkEmail.getBalanceByCurrency'].endpoint,
		getBlacklist: operations['bulkEmail.getBlacklist'].endpoint,
		getCampaignById: operations['bulkEmail.getCampaignById'].endpoint,
		getCampaignCostByList:
			operations['bulkEmail.getCampaignCostByList'].endpoint,
		getCampaignCountryStats:
			operations['bulkEmail.getCampaignCountryStats'].endpoint,
		getCampaignReferralStats:
			operations['bulkEmail.getCampaignReferralStats'].endpoint,
		getCampaigns: operations['bulkEmail.getCampaigns'].endpoint,
		getCampaignsByList: operations['bulkEmail.getCampaignsByList'].endpoint,
		getContactsByVariable:
			operations['bulkEmail.getContactsByVariable'].endpoint,
		getDetailedBalance: operations['bulkEmail.getDetailedBalance'].endpoint,
		getEmailCampaignInfo: operations['bulkEmail.getEmailCampaignInfo'].endpoint,
		getEmailCampaignStats:
			operations['bulkEmail.getEmailCampaignStats'].endpoint,
		getEmailDetails: operations['bulkEmail.getEmailDetails'].endpoint,
		getEmailFromList: operations['bulkEmail.getEmailFromList'].endpoint,
		getEmailInfo: operations['bulkEmail.getEmailInfo'].endpoint,
		getEmailsFromMailingList:
			operations['bulkEmail.getEmailsFromMailingList'].endpoint,
		getEmailsTotalCount: operations['bulkEmail.getEmailsTotalCount'].endpoint,
		getMailingListById: operations['bulkEmail.getMailingListById'].endpoint,
		getMailingListVariables:
			operations['bulkEmail.getMailingListVariables'].endpoint,
		getMailingLists: operations['bulkEmail.getMailingLists'].endpoint,
		getMultipleEmailsCampaignStats:
			operations['bulkEmail.getMultipleEmailsCampaignStats'].endpoint,
		getMultipleEmailsInfo:
			operations['bulkEmail.getMultipleEmailsInfo'].endpoint,
		getSenders: operations['bulkEmail.getSenders'].endpoint,
		getTags: operations['bulkEmail.getTags'].endpoint,
		getTemplateById: operations['bulkEmail.getTemplateById'].endpoint,
		getTemplateBySlug: operations['bulkEmail.getTemplateBySlug'].endpoint,
		getTemplates: operations['bulkEmail.getTemplates'].endpoint,
		pinTagToEmail: operations['bulkEmail.pinTagToEmail'].endpoint,
		pinTagToPhone: operations['bulkEmail.pinTagToPhone'].endpoint,
		removeFromBlacklist: operations['bulkEmail.removeFromBlacklist'].endpoint,
		requestSenderActivationCode:
			operations['bulkEmail.requestSenderActivationCode'].endpoint,
		unpinTagFromEmail: operations['bulkEmail.unpinTagFromEmail'].endpoint,
		unpinTagFromPhone: operations['bulkEmail.unpinTagFromPhone'].endpoint,
		unsubscribeEmailsFromMailingList:
			operations['bulkEmail.unsubscribeEmailsFromMailingList'].endpoint,
		updateCampaign: operations['bulkEmail.updateCampaign'].endpoint,
		updateContactPhone: operations['bulkEmail.updateContactPhone'].endpoint,
		updateContactVariables:
			operations['bulkEmail.updateContactVariables'].endpoint,
		updateMailingList: operations['bulkEmail.updateMailingList'].endpoint,
		updateTag: operations['bulkEmail.updateTag'].endpoint,
		updateTemplate: operations['bulkEmail.updateTemplate'].endpoint,
	},
	chatbots: {
		addOperatorGroupMembers:
			operations['chatbots.addOperatorGroupMembers'].endpoint,
		assignDialogLabels: operations['chatbots.assignDialogLabels'].endpoint,
		createDialogLabel: operations['chatbots.createDialogLabel'].endpoint,
		createOperatorGroup: operations['chatbots.createOperatorGroup'].endpoint,
		deleteDialogLabel: operations['chatbots.deleteDialogLabel'].endpoint,
		deleteOperatorGroup: operations['chatbots.deleteOperatorGroup'].endpoint,
		deleteOperatorGroupMember:
			operations['chatbots.deleteOperatorGroupMember'].endpoint,
		filterDialogs: operations['chatbots.filterDialogs'].endpoint,
		getAccount: operations['chatbots.getAccount'].endpoint,
		getBots: operations['chatbots.getBots'].endpoint,
		getDialogLabels: operations['chatbots.getDialogLabels'].endpoint,
		getDialogs: operations['chatbots.getDialogs'].endpoint,
		getOperatorCurrentStatistics:
			operations['chatbots.getOperatorCurrentStatistics'].endpoint,
		getOperatorGroupMembers:
			operations['chatbots.getOperatorGroupMembers'].endpoint,
		getOperatorGroups: operations['chatbots.getOperatorGroups'].endpoint,
		getOperatorPeriodStatistics:
			operations['chatbots.getOperatorPeriodStatistics'].endpoint,
		getOperators: operations['chatbots.getOperators'].endpoint,
		updateDialogLabel: operations['chatbots.updateDialogLabel'].endpoint,
		updateOperatorGroup: operations['chatbots.updateOperatorGroup'].endpoint,
	},
	crm: {
		addCompanyEmail: operations['crm.addCompanyEmail'].endpoint,
		addCompanyMessenger: operations['crm.addCompanyMessenger'].endpoint,
		addCompanyPhone: operations['crm.addCompanyPhone'].endpoint,
		addContactEmails: operations['crm.addContactEmails'].endpoint,
		addContactMessenger: operations['crm.addContactMessenger'].endpoint,
		addContactPhone: operations['crm.addContactPhone'].endpoint,
		addCustomTabAttributes: operations['crm.addCustomTabAttributes'].endpoint,
		addProductSections: operations['crm.addProductSections'].endpoint,
		addProductToDeal: operations['crm.addProductToDeal'].endpoint,
		approvePayment: operations['crm.approvePayment'].endpoint,
		attachCallToDeal: operations['crm.attachCallToDeal'].endpoint,
		attachContactToCompany: operations['crm.attachContactToCompany'].endpoint,
		attachContactToDeal: operations['crm.attachContactToDeal'].endpoint,
		attachEntitiesToTask: operations['crm.attachEntitiesToTask'].endpoint,
		attachTagToContact: operations['crm.attachTagToContact'].endpoint,
		batchAddCompanyEmails: operations['crm.batchAddCompanyEmails'].endpoint,
		batchAddCompanyMessengers:
			operations['crm.batchAddCompanyMessengers'].endpoint,
		batchAddCompanyPhones: operations['crm.batchAddCompanyPhones'].endpoint,
		batchCreateAttachments: operations['crm.batchCreateAttachments'].endpoint,
		batchDeleteCompanies: operations['crm.batchDeleteCompanies'].endpoint,
		batchSetCompanyAttributeValues:
			operations['crm.batchSetCompanyAttributeValues'].endpoint,
		batchSetContactAttributeValues:
			operations['crm.batchSetContactAttributeValues'].endpoint,
		cancelPayment: operations['crm.cancelPayment'].endpoint,
		changeChecklistItemOrder:
			operations['crm.changeChecklistItemOrder'].endpoint,
		changeDealPipeline: operations['crm.changeDealPipeline'].endpoint,
		changeTaskOrder: operations['crm.changeTaskOrder'].endpoint,
		createAttachment: operations['crm.createAttachment'].endpoint,
		createBoard: operations['crm.createBoard'].endpoint,
		createBoardAttribute: operations['crm.createBoardAttribute'].endpoint,
		createBoardStep: operations['crm.createBoardStep'].endpoint,
		createChecklistItem: operations['crm.createChecklistItem'].endpoint,
		createCompany: operations['crm.createCompany'].endpoint,
		createCompanyAttribute: operations['crm.createCompanyAttribute'].endpoint,
		createCompanyComment: operations['crm.createCompanyComment'].endpoint,
		createContact: operations['crm.createContact'].endpoint,
		createContactAttribute: operations['crm.createContactAttribute'].endpoint,
		createContactComment: operations['crm.createContactComment'].endpoint,
		createContactLegacy: operations['crm.createContactLegacy'].endpoint,
		createContactTag: operations['crm.createContactTag'].endpoint,
		createCustomTab: operations['crm.createCustomTab'].endpoint,
		createDeal: operations['crm.createDeal'].endpoint,
		createDealAttribute: operations['crm.createDealAttribute'].endpoint,
		createDealComment: operations['crm.createDealComment'].endpoint,
		createDealExpense: operations['crm.createDealExpense'].endpoint,
		createFailReason: operations['crm.createFailReason'].endpoint,
		createManagerSettings: operations['crm.createManagerSettings'].endpoint,
		createPayment: operations['crm.createPayment'].endpoint,
		createPipeline: operations['crm.createPipeline'].endpoint,
		createPipelineStep: operations['crm.createPipelineStep'].endpoint,
		createProduct: operations['crm.createProduct'].endpoint,
		createProductCategory: operations['crm.createProductCategory'].endpoint,
		createTask: operations['crm.createTask'].endpoint,
		createTaskChecklist: operations['crm.createTaskChecklist'].endpoint,
		createTaskChecklists: operations['crm.createTaskChecklists'].endpoint,
		createTaskComment: operations['crm.createTaskComment'].endpoint,
		createTaskTag: operations['crm.createTaskTag'].endpoint,
		deleteAttachment: operations['crm.deleteAttachment'].endpoint,
		deleteChecklistItem: operations['crm.deleteChecklistItem'].endpoint,
		deleteCompany: operations['crm.deleteCompany'].endpoint,
		deleteCompanyAttribute: operations['crm.deleteCompanyAttribute'].endpoint,
		deleteCompanyAttributeValue:
			operations['crm.deleteCompanyAttributeValue'].endpoint,
		deleteCompanyComment: operations['crm.deleteCompanyComment'].endpoint,
		deleteCompanyEmail: operations['crm.deleteCompanyEmail'].endpoint,
		deleteCompanyMessenger: operations['crm.deleteCompanyMessenger'].endpoint,
		deleteCompanyPhone: operations['crm.deleteCompanyPhone'].endpoint,
		deleteContact: operations['crm.deleteContact'].endpoint,
		deleteContactAttribute: operations['crm.deleteContactAttribute'].endpoint,
		deleteContactAttributeValue:
			operations['crm.deleteContactAttributeValue'].endpoint,
		deleteContactComment: operations['crm.deleteContactComment'].endpoint,
		deleteContactEmail: operations['crm.deleteContactEmail'].endpoint,
		deleteContactMessenger: operations['crm.deleteContactMessenger'].endpoint,
		deleteContactPhone: operations['crm.deleteContactPhone'].endpoint,
		deleteContactTag: operations['crm.deleteContactTag'].endpoint,
		deleteCustomTab: operations['crm.deleteCustomTab'].endpoint,
		deleteDeal: operations['crm.deleteDeal'].endpoint,
		deleteDealAttribute: operations['crm.deleteDealAttribute'].endpoint,
		deleteDealAttributeValue:
			operations['crm.deleteDealAttributeValue'].endpoint,
		deleteDealComment: operations['crm.deleteDealComment'].endpoint,
		deleteDealExpense: operations['crm.deleteDealExpense'].endpoint,
		deleteDealExpiration: operations['crm.deleteDealExpiration'].endpoint,
		deleteFailReason: operations['crm.deleteFailReason'].endpoint,
		deleteManagerSettings: operations['crm.deleteManagerSettings'].endpoint,
		deletePipelineStep: operations['crm.deletePipelineStep'].endpoint,
		deleteProduct: operations['crm.deleteProduct'].endpoint,
		deleteProductCategory: operations['crm.deleteProductCategory'].endpoint,
		deleteProductSection: operations['crm.deleteProductSection'].endpoint,
		deleteTask: operations['crm.deleteTask'].endpoint,
		deleteTaskAttributeValue:
			operations['crm.deleteTaskAttributeValue'].endpoint,
		deleteTaskChecklist: operations['crm.deleteTaskChecklist'].endpoint,
		deleteTaskComment: operations['crm.deleteTaskComment'].endpoint,
		deleteTaskTag: operations['crm.deleteTaskTag'].endpoint,
		detachContactFromCompany:
			operations['crm.detachContactFromCompany'].endpoint,
		detachContactFromDeal: operations['crm.detachContactFromDeal'].endpoint,
		detachContactFromTask: operations['crm.detachContactFromTask'].endpoint,
		detachDealFromTask: operations['crm.detachDealFromTask'].endpoint,
		detachTagFromContact: operations['crm.detachTagFromContact'].endpoint,
		detachTagFromTask: operations['crm.detachTagFromTask'].endpoint,
		detachTaskFromTask: operations['crm.detachTaskFromTask'].endpoint,
		generateContactPaymentLink:
			operations['crm.generateContactPaymentLink'].endpoint,
		generateDealPaymentLink: operations['crm.generateDealPaymentLink'].endpoint,
		getBoard: operations['crm.getBoard'].endpoint,
		getCategoryProduct: operations['crm.getCategoryProduct'].endpoint,
		getCompany: operations['crm.getCompany'].endpoint,
		getCompanyHistory: operations['crm.getCompanyHistory'].endpoint,
		getContact: operations['crm.getContact'].endpoint,
		getContactByExternalId: operations['crm.getContactByExternalId'].endpoint,
		getContactByMessengerContactId:
			operations['crm.getContactByMessengerContactId'].endpoint,
		getContactEduStatistics: operations['crm.getContactEduStatistics'].endpoint,
		getContactHistory: operations['crm.getContactHistory'].endpoint,
		getDeal: operations['crm.getDeal'].endpoint,
		getDealExpense: operations['crm.getDealExpense'].endpoint,
		getDealHistory: operations['crm.getDealHistory'].endpoint,
		getManagerSettingsBySection:
			operations['crm.getManagerSettingsBySection'].endpoint,
		getPipeline: operations['crm.getPipeline'].endpoint,
		getProduct: operations['crm.getProduct'].endpoint,
		getTask: operations['crm.getTask'].endpoint,
		getTaskHistory: operations['crm.getTaskHistory'].endpoint,
		listBoardAttributes: operations['crm.listBoardAttributes'].endpoint,
		listBoards: operations['crm.listBoards'].endpoint,
		listCalls: operations['crm.listCalls'].endpoint,
		listCompanyAttributeValues:
			operations['crm.listCompanyAttributeValues'].endpoint,
		listCompanyAttributes: operations['crm.listCompanyAttributes'].endpoint,
		listCompanyComments: operations['crm.listCompanyComments'].endpoint,
		listCompanyEmails: operations['crm.listCompanyEmails'].endpoint,
		listCompanyMessengers: operations['crm.listCompanyMessengers'].endpoint,
		listCompanyPhones: operations['crm.listCompanyPhones'].endpoint,
		listContactAttributeValues:
			operations['crm.listContactAttributeValues'].endpoint,
		listContactAttributes: operations['crm.listContactAttributes'].endpoint,
		listContactCalls: operations['crm.listContactCalls'].endpoint,
		listContactComments: operations['crm.listContactComments'].endpoint,
		listContactDealProducts: operations['crm.listContactDealProducts'].endpoint,
		listContactDeals: operations['crm.listContactDeals'].endpoint,
		listContactEduPayments: operations['crm.listContactEduPayments'].endpoint,
		listContactPayments: operations['crm.listContactPayments'].endpoint,
		listContactTags: operations['crm.listContactTags'].endpoint,
		listCustomTabs: operations['crm.listCustomTabs'].endpoint,
		listDealAttributeValues: operations['crm.listDealAttributeValues'].endpoint,
		listDealAttributes: operations['crm.listDealAttributes'].endpoint,
		listDealAttributesByPipeline:
			operations['crm.listDealAttributesByPipeline'].endpoint,
		listDealCalls: operations['crm.listDealCalls'].endpoint,
		listDealComments: operations['crm.listDealComments'].endpoint,
		listDealContacts: operations['crm.listDealContacts'].endpoint,
		listDealExpenses: operations['crm.listDealExpenses'].endpoint,
		listDealFailReasonEntries:
			operations['crm.listDealFailReasonEntries'].endpoint,
		listDealPayments: operations['crm.listDealPayments'].endpoint,
		listDealProducts: operations['crm.listDealProducts'].endpoint,
		listFailReasons: operations['crm.listFailReasons'].endpoint,
		listManagerSettingSections:
			operations['crm.listManagerSettingSections'].endpoint,
		listManagerSettings: operations['crm.listManagerSettings'].endpoint,
		listMessengerTypes: operations['crm.listMessengerTypes'].endpoint,
		listPaymentMethods: operations['crm.listPaymentMethods'].endpoint,
		listPayments: operations['crm.listPayments'].endpoint,
		listPipelineSteps: operations['crm.listPipelineSteps'].endpoint,
		listPipelines: operations['crm.listPipelines'].endpoint,
		listProductCategories: operations['crm.listProductCategories'].endpoint,
		listTaskChecklists: operations['crm.listTaskChecklists'].endpoint,
		listTaskComments: operations['crm.listTaskComments'].endpoint,
		listTaskTags: operations['crm.listTaskTags'].endpoint,
		listUsers: operations['crm.listUsers'].endpoint,
		removeCustomTabAttributes:
			operations['crm.removeCustomTabAttributes'].endpoint,
		removeProductFromDeal: operations['crm.removeProductFromDeal'].endpoint,
		searchCompanies: operations['crm.searchCompanies'].endpoint,
		searchCompaniesShort: operations['crm.searchCompaniesShort'].endpoint,
		searchContacts: operations['crm.searchContacts'].endpoint,
		searchContactsByEmail: operations['crm.searchContactsByEmail'].endpoint,
		searchDeals: operations['crm.searchDeals'].endpoint,
		searchProducts: operations['crm.searchProducts'].endpoint,
		searchTasks: operations['crm.searchTasks'].endpoint,
		setCompanyAttributeValue:
			operations['crm.setCompanyAttributeValue'].endpoint,
		setContactAttributeValue:
			operations['crm.setContactAttributeValue'].endpoint,
		setDealAttributeValue: operations['crm.setDealAttributeValue'].endpoint,
		setDealExpiration: operations['crm.setDealExpiration'].endpoint,
		setTaskAttributeValue: operations['crm.setTaskAttributeValue'].endpoint,
		setTaskParent: operations['crm.setTaskParent'].endpoint,
		updateAttachment: operations['crm.updateAttachment'].endpoint,
		updateBoard: operations['crm.updateBoard'].endpoint,
		updateBoardAttribute: operations['crm.updateBoardAttribute'].endpoint,
		updateBoardStep: operations['crm.updateBoardStep'].endpoint,
		updateChecklistItem: operations['crm.updateChecklistItem'].endpoint,
		updateCompany: operations['crm.updateCompany'].endpoint,
		updateCompanyAttribute: operations['crm.updateCompanyAttribute'].endpoint,
		updateCompanyAttributeValue:
			operations['crm.updateCompanyAttributeValue'].endpoint,
		updateCompanyComment: operations['crm.updateCompanyComment'].endpoint,
		updateCompanyEmail: operations['crm.updateCompanyEmail'].endpoint,
		updateCompanyMessenger: operations['crm.updateCompanyMessenger'].endpoint,
		updateCompanyPhone: operations['crm.updateCompanyPhone'].endpoint,
		updateContact: operations['crm.updateContact'].endpoint,
		updateContactAttribute: operations['crm.updateContactAttribute'].endpoint,
		updateContactAttributeValue:
			operations['crm.updateContactAttributeValue'].endpoint,
		updateContactComment: operations['crm.updateContactComment'].endpoint,
		updateContactEmail: operations['crm.updateContactEmail'].endpoint,
		updateContactMessenger: operations['crm.updateContactMessenger'].endpoint,
		updateContactPhone: operations['crm.updateContactPhone'].endpoint,
		updateContactTag: operations['crm.updateContactTag'].endpoint,
		updateCustomTab: operations['crm.updateCustomTab'].endpoint,
		updateDeal: operations['crm.updateDeal'].endpoint,
		updateDealAttribute: operations['crm.updateDealAttribute'].endpoint,
		updateDealAttributeValue:
			operations['crm.updateDealAttributeValue'].endpoint,
		updateDealComment: operations['crm.updateDealComment'].endpoint,
		updateDealExpense: operations['crm.updateDealExpense'].endpoint,
		updateDealProduct: operations['crm.updateDealProduct'].endpoint,
		updateFailReason: operations['crm.updateFailReason'].endpoint,
		updateManagerSettings: operations['crm.updateManagerSettings'].endpoint,
		updatePipeline: operations['crm.updatePipeline'].endpoint,
		updatePipelineStep: operations['crm.updatePipelineStep'].endpoint,
		updateProduct: operations['crm.updateProduct'].endpoint,
		updateProductCategory: operations['crm.updateProductCategory'].endpoint,
		updateProductPrices: operations['crm.updateProductPrices'].endpoint,
		updateProductSections: operations['crm.updateProductSections'].endpoint,
		updateTask: operations['crm.updateTask'].endpoint,
		updateTaskAttributeValue:
			operations['crm.updateTaskAttributeValue'].endpoint,
		updateTaskChecklist: operations['crm.updateTaskChecklist'].endpoint,
		updateTaskChecklists: operations['crm.updateTaskChecklists'].endpoint,
		updateTaskComment: operations['crm.updateTaskComment'].endpoint,
		updateTaskTag: operations['crm.updateTaskTag'].endpoint,
	},
	edu: {
		batchCopyCourseContent: operations['edu.batchCopyCourseContent'].endpoint,
		batchDeleteCourseContent:
			operations['edu.batchDeleteCourseContent'].endpoint,
		batchUpdateCourseContentAccess:
			operations['edu.batchUpdateCourseContentAccess'].endpoint,
		changeStudentCourseProgress:
			operations['edu.changeStudentCourseProgress'].endpoint,
		changeStudentCourseStatus:
			operations['edu.changeStudentCourseStatus'].endpoint,
		checkSubdomainName: operations['edu.checkSubdomainName'].endpoint,
		createCertificateSection:
			operations['edu.createCertificateSection'].endpoint,
		createCourse: operations['edu.createCourse'].endpoint,
		createCourseTariff: operations['edu.createCourseTariff'].endpoint,
		createForm: operations['edu.createForm'].endpoint,
		createHomework: operations['edu.createHomework'].endpoint,
		createLesson: operations['edu.createLesson'].endpoint,
		createPaymentMethod: operations['edu.createPaymentMethod'].endpoint,
		createSchool: operations['edu.createSchool'].endpoint,
		createSection: operations['edu.createSection'].endpoint,
		createStudent: operations['edu.createStudent'].endpoint,
		createTariffRenewal: operations['edu.createTariffRenewal'].endpoint,
		createTest: operations['edu.createTest'].endpoint,
		deleteCertificateSection:
			operations['edu.deleteCertificateSection'].endpoint,
		deleteCourse: operations['edu.deleteCourse'].endpoint,
		deleteCourseTariff: operations['edu.deleteCourseTariff'].endpoint,
		deleteForm: operations['edu.deleteForm'].endpoint,
		deleteHomework: operations['edu.deleteHomework'].endpoint,
		deleteLesson: operations['edu.deleteLesson'].endpoint,
		deletePaymentMethod: operations['edu.deletePaymentMethod'].endpoint,
		deleteSchool: operations['edu.deleteSchool'].endpoint,
		deleteSection: operations['edu.deleteSection'].endpoint,
		deleteStudent: operations['edu.deleteStudent'].endpoint,
		deleteTariffAdvertisingText:
			operations['edu.deleteTariffAdvertisingText'].endpoint,
		deleteTariffRenewal: operations['edu.deleteTariffRenewal'].endpoint,
		deleteTest: operations['edu.deleteTest'].endpoint,
		duplicateCourse: operations['edu.duplicateCourse'].endpoint,
		duplicateCourseTariff: operations['edu.duplicateCourseTariff'].endpoint,
		getStudentCourseStatistics:
			operations['edu.getStudentCourseStatistics'].endpoint,
		getStudentHomework: operations['edu.getStudentHomework'].endpoint,
		listCourseGroups: operations['edu.listCourseGroups'].endpoint,
		listCourseLessonsContent:
			operations['edu.listCourseLessonsContent'].endpoint,
		listCourseSectionsWithLessons:
			operations['edu.listCourseSectionsWithLessons'].endpoint,
		listCourseTariffs: operations['edu.listCourseTariffs'].endpoint,
		listCourses: operations['edu.listCourses'].endpoint,
		listDomains: operations['edu.listDomains'].endpoint,
		listHomeworksForChecking:
			operations['edu.listHomeworksForChecking'].endpoint,
		listSchools: operations['edu.listSchools'].endpoint,
		listSections: operations['edu.listSections'].endpoint,
		listSystemDomains: operations['edu.listSystemDomains'].endpoint,
		listTags: operations['edu.listTags'].endpoint,
		markStudentsAsPaid: operations['edu.markStudentsAsPaid'].endpoint,
		rateStudentHomework: operations['edu.rateStudentHomework'].endpoint,
		removeStudentFromCourse: operations['edu.removeStudentFromCourse'].endpoint,
		reorderCourseTariffs: operations['edu.reorderCourseTariffs'].endpoint,
		reorderSchools: operations['edu.reorderSchools'].endpoint,
		saveFormQuestions: operations['edu.saveFormQuestions'].endpoint,
		saveTestQuestions: operations['edu.saveTestQuestions'].endpoint,
		searchAuditory: operations['edu.searchAuditory'].endpoint,
		searchCourseStudents: operations['edu.searchCourseStudents'].endpoint,
		updateCertificateSection:
			operations['edu.updateCertificateSection'].endpoint,
		updateCourse: operations['edu.updateCourse'].endpoint,
		updateCourseTariff: operations['edu.updateCourseTariff'].endpoint,
		updateCourseTariffSettings:
			operations['edu.updateCourseTariffSettings'].endpoint,
		updateForm: operations['edu.updateForm'].endpoint,
		updateHomework: operations['edu.updateHomework'].endpoint,
		updateLesson: operations['edu.updateLesson'].endpoint,
		updatePaymentMethod: operations['edu.updatePaymentMethod'].endpoint,
		updateSchool: operations['edu.updateSchool'].endpoint,
		updateSection: operations['edu.updateSection'].endpoint,
		updateStudentsAvailabilityDate:
			operations['edu.updateStudentsAvailabilityDate'].endpoint,
		updateTariffAccessRestriction:
			operations['edu.updateTariffAccessRestriction'].endpoint,
		updateTariffContentAccess:
			operations['edu.updateTariffContentAccess'].endpoint,
		updateTariffFunctionalityAccess:
			operations['edu.updateTariffFunctionalityAccess'].endpoint,
		updateTariffRenewal: operations['edu.updateTariffRenewal'].endpoint,
		updateTariffsEntityAccess:
			operations['edu.updateTariffsEntityAccess'].endpoint,
		updateTest: operations['edu.updateTest'].endpoint,
		upsertTariffAdvertisingText:
			operations['edu.upsertTariffAdvertisingText'].endpoint,
	},
	facebook: {
		assignContactOperator:
			operations['facebook.assignContactOperator'].endpoint,
		assignContactOperatorGroup:
			operations['facebook.assignContactOperatorGroup'].endpoint,
		closeContactChat: operations['facebook.closeContactChat'].endpoint,
		createContactNote: operations['facebook.createContactNote'].endpoint,
		createTemplate: operations['facebook.createTemplate'].endpoint,
		deleteContact: operations['facebook.deleteContact'].endpoint,
		deleteContactNote: operations['facebook.deleteContactNote'].endpoint,
		deleteContactPauseAutomation:
			operations['facebook.deleteContactPauseAutomation'].endpoint,
		deleteContactTag: operations['facebook.deleteContactTag'].endpoint,
		deleteContactVariable:
			operations['facebook.deleteContactVariable'].endpoint,
		deleteTemplate: operations['facebook.deleteTemplate'].endpoint,
		disableContact: operations['facebook.disableContact'].endpoint,
		enableContact: operations['facebook.enableContact'].endpoint,
		getAccount: operations['facebook.getAccount'].endpoint,
		getBotStatistics: operations['facebook.getBotStatistics'].endpoint,
		getBots: operations['facebook.getBots'].endpoint,
		getCampaignRecipients:
			operations['facebook.getCampaignRecipients'].endpoint,
		getCampaignReport: operations['facebook.getCampaignReport'].endpoint,
		getChatMessages: operations['facebook.getChatMessages'].endpoint,
		getChats: operations['facebook.getChats'].endpoint,
		getContact: operations['facebook.getContact'].endpoint,
		getContactNotes: operations['facebook.getContactNotes'].endpoint,
		getContactPauseAutomation:
			operations['facebook.getContactPauseAutomation'].endpoint,
		getContactsByTag: operations['facebook.getContactsByTag'].endpoint,
		getContactsByVariable:
			operations['facebook.getContactsByVariable'].endpoint,
		getFlows: operations['facebook.getFlows'].endpoint,
		getTags: operations['facebook.getTags'].endpoint,
		getTemplates: operations['facebook.getTemplates'].endpoint,
		getTriggers: operations['facebook.getTriggers'].endpoint,
		getVariables: operations['facebook.getVariables'].endpoint,
		markContactMessagesRead:
			operations['facebook.markContactMessagesRead'].endpoint,
		markContactMessagesUnread:
			operations['facebook.markContactMessagesUnread'].endpoint,
		openContactChat: operations['facebook.openContactChat'].endpoint,
		reactToMessage: operations['facebook.reactToMessage'].endpoint,
		runFlow: operations['facebook.runFlow'].endpoint,
		runFlowByTrigger: operations['facebook.runFlowByTrigger'].endpoint,
		sendCampaign: operations['facebook.sendCampaign'].endpoint,
		sendMessage: operations['facebook.sendMessage'].endpoint,
		sendTextMessage: operations['facebook.sendTextMessage'].endpoint,
		sendTyping: operations['facebook.sendTyping'].endpoint,
		setContactPauseAutomation:
			operations['facebook.setContactPauseAutomation'].endpoint,
		setContactTags: operations['facebook.setContactTags'].endpoint,
		setContactVariable: operations['facebook.setContactVariable'].endpoint,
		unassignContactOperator:
			operations['facebook.unassignContactOperator'].endpoint,
		updateContactNote: operations['facebook.updateContactNote'].endpoint,
	},
	fileManager: {
		checkFileExists: operations['fileManager.checkFileExists'].endpoint,
		createDirectory: operations['fileManager.createDirectory'].endpoint,
		deleteFile: operations['fileManager.deleteFile'].endpoint,
		filterFiles: operations['fileManager.filterFiles'].endpoint,
		getDirectoryContents:
			operations['fileManager.getDirectoryContents'].endpoint,
		getDirectoryTree: operations['fileManager.getDirectoryTree'].endpoint,
		getStorageStats: operations['fileManager.getStorageStats'].endpoint,
		searchFiles: operations['fileManager.searchFiles'].endpoint,
	},
	instagram: {
		assignContactOperator:
			operations['instagram.assignContactOperator'].endpoint,
		assignContactOperatorGroup:
			operations['instagram.assignContactOperatorGroup'].endpoint,
		closeContactChat: operations['instagram.closeContactChat'].endpoint,
		createContactNote: operations['instagram.createContactNote'].endpoint,
		deleteContact: operations['instagram.deleteContact'].endpoint,
		deleteContactNote: operations['instagram.deleteContactNote'].endpoint,
		deleteContactPauseAutomation:
			operations['instagram.deleteContactPauseAutomation'].endpoint,
		deleteContactTag: operations['instagram.deleteContactTag'].endpoint,
		deleteContactVariable:
			operations['instagram.deleteContactVariable'].endpoint,
		disableContact: operations['instagram.disableContact'].endpoint,
		enableContact: operations['instagram.enableContact'].endpoint,
		getAccount: operations['instagram.getAccount'].endpoint,
		getBotStatistics: operations['instagram.getBotStatistics'].endpoint,
		getBots: operations['instagram.getBots'].endpoint,
		getCampaignRecipients:
			operations['instagram.getCampaignRecipients'].endpoint,
		getCampaignReport: operations['instagram.getCampaignReport'].endpoint,
		getChatMessages: operations['instagram.getChatMessages'].endpoint,
		getChats: operations['instagram.getChats'].endpoint,
		getContact: operations['instagram.getContact'].endpoint,
		getContactNotes: operations['instagram.getContactNotes'].endpoint,
		getContactPauseAutomation:
			operations['instagram.getContactPauseAutomation'].endpoint,
		getContactsByTag: operations['instagram.getContactsByTag'].endpoint,
		getContactsByVariable:
			operations['instagram.getContactsByVariable'].endpoint,
		getFlows: operations['instagram.getFlows'].endpoint,
		getTags: operations['instagram.getTags'].endpoint,
		getTriggers: operations['instagram.getTriggers'].endpoint,
		getVariables: operations['instagram.getVariables'].endpoint,
		markContactMessagesRead:
			operations['instagram.markContactMessagesRead'].endpoint,
		markContactMessagesUnread:
			operations['instagram.markContactMessagesUnread'].endpoint,
		openContactChat: operations['instagram.openContactChat'].endpoint,
		reactToMessage: operations['instagram.reactToMessage'].endpoint,
		runFlow: operations['instagram.runFlow'].endpoint,
		runFlowByTrigger: operations['instagram.runFlowByTrigger'].endpoint,
		sendCampaign: operations['instagram.sendCampaign'].endpoint,
		sendMessages: operations['instagram.sendMessages'].endpoint,
		setContactPauseAutomation:
			operations['instagram.setContactPauseAutomation'].endpoint,
		setContactTags: operations['instagram.setContactTags'].endpoint,
		setContactVariable: operations['instagram.setContactVariable'].endpoint,
		unassignContactOperator:
			operations['instagram.unassignContactOperator'].endpoint,
		updateContactNote: operations['instagram.updateContactNote'].endpoint,
	},
	liveChat: {
		assignContactOperator:
			operations['liveChat.assignContactOperator'].endpoint,
		assignContactOperatorGroup:
			operations['liveChat.assignContactOperatorGroup'].endpoint,
		closeContactChat: operations['liveChat.closeContactChat'].endpoint,
		createContactNote: operations['liveChat.createContactNote'].endpoint,
		deleteContact: operations['liveChat.deleteContact'].endpoint,
		deleteContactNote: operations['liveChat.deleteContactNote'].endpoint,
		deleteContactPauseAutomation:
			operations['liveChat.deleteContactPauseAutomation'].endpoint,
		deleteContactTag: operations['liveChat.deleteContactTag'].endpoint,
		deleteContactVariable:
			operations['liveChat.deleteContactVariable'].endpoint,
		disableContact: operations['liveChat.disableContact'].endpoint,
		enableContact: operations['liveChat.enableContact'].endpoint,
		getAccount: operations['liveChat.getAccount'].endpoint,
		getBotStatistics: operations['liveChat.getBotStatistics'].endpoint,
		getBots: operations['liveChat.getBots'].endpoint,
		getChatMessages: operations['liveChat.getChatMessages'].endpoint,
		getChats: operations['liveChat.getChats'].endpoint,
		getContact: operations['liveChat.getContact'].endpoint,
		getContactNotes: operations['liveChat.getContactNotes'].endpoint,
		getContactPauseAutomation:
			operations['liveChat.getContactPauseAutomation'].endpoint,
		getContactsByTag: operations['liveChat.getContactsByTag'].endpoint,
		getContactsByVariable:
			operations['liveChat.getContactsByVariable'].endpoint,
		getFlows: operations['liveChat.getFlows'].endpoint,
		getTags: operations['liveChat.getTags'].endpoint,
		getTriggers: operations['liveChat.getTriggers'].endpoint,
		getVariables: operations['liveChat.getVariables'].endpoint,
		markContactMessagesRead:
			operations['liveChat.markContactMessagesRead'].endpoint,
		markContactMessagesUnread:
			operations['liveChat.markContactMessagesUnread'].endpoint,
		openContactChat: operations['liveChat.openContactChat'].endpoint,
		runFlow: operations['liveChat.runFlow'].endpoint,
		runFlowByTrigger: operations['liveChat.runFlowByTrigger'].endpoint,
		sendMessages: operations['liveChat.sendMessages'].endpoint,
		setContactName: operations['liveChat.setContactName'].endpoint,
		setContactPauseAutomation:
			operations['liveChat.setContactPauseAutomation'].endpoint,
		setContactTags: operations['liveChat.setContactTags'].endpoint,
		setContactVariable: operations['liveChat.setContactVariable'].endpoint,
		unassignContactOperator:
			operations['liveChat.unassignContactOperator'].endpoint,
		updateContactNote: operations['liveChat.updateContactNote'].endpoint,
	},
	popups: {
		createProject: operations['popups.createProject'].endpoint,
		deletePopup: operations['popups.deletePopup'].endpoint,
		getAggregatedNpsStatistics:
			operations['popups.getAggregatedNpsStatistics'].endpoint,
		getNpsStatistics: operations['popups.getNpsStatistics'].endpoint,
		getPopupStatistics: operations['popups.getPopupStatistics'].endpoint,
		getProjectStatistics: operations['popups.getProjectStatistics'].endpoint,
		getSubscriber: operations['popups.getSubscriber'].endpoint,
		getTariffLimits: operations['popups.getTariffLimits'].endpoint,
		listPopupConditions: operations['popups.listPopupConditions'].endpoint,
		listPopups: operations['popups.listPopups'].endpoint,
		listProjects: operations['popups.listProjects'].endpoint,
		listQuizPopups: operations['popups.listQuizPopups'].endpoint,
		listSubscribersByPopup:
			operations['popups.listSubscribersByPopup'].endpoint,
		listSubscribersByProject:
			operations['popups.listSubscribersByProject'].endpoint,
		setPopupState: operations['popups.setPopupState'].endpoint,
	},
	sms: {
		addSmsBlacklist: operations['sms.addSmsBlacklist'].endpoint,
		addSmsNumbers: operations['sms.addSmsNumbers'].endpoint,
		addSmsNumbersWithVariables:
			operations['sms.addSmsNumbersWithVariables'].endpoint,
		cancelSmsCampaign: operations['sms.cancelSmsCampaign'].endpoint,
		createSmsCampaign: operations['sms.createSmsCampaign'].endpoint,
		deleteSmsCampaign: operations['sms.deleteSmsCampaign'].endpoint,
		getSmsBlacklist: operations['sms.getSmsBlacklist'].endpoint,
		getSmsCampaignInfo: operations['sms.getSmsCampaignInfo'].endpoint,
		getSmsCampaigns: operations['sms.getSmsCampaigns'].endpoint,
		getSmsNumberInfo: operations['sms.getSmsNumberInfo'].endpoint,
		getSmsSenders: operations['sms.getSmsSenders'].endpoint,
		removeSmsBlacklist: operations['sms.removeSmsBlacklist'].endpoint,
		removeSmsNumbers: operations['sms.removeSmsNumbers'].endpoint,
		sendSmsToNumbers: operations['sms.sendSmsToNumbers'].endpoint,
		updateContactPhone: operations['sms.updateContactPhone'].endpoint,
		updateSmsVariablesBatch: operations['sms.updateSmsVariablesBatch'].endpoint,
		updateSmsVariablesSingle:
			operations['sms.updateSmsVariablesSingle'].endpoint,
	},
	smtp: {
		addSmtpDomain: operations['smtp.addSmtpDomain'].endpoint,
		addSmtpSender: operations['smtp.addSmtpSender'].endpoint,
		getSmtpAllowedDomains: operations['smtp.getSmtpAllowedDomains'].endpoint,
		getSmtpBouncesDay: operations['smtp.getSmtpBouncesDay'].endpoint,
		getSmtpBouncesTotal: operations['smtp.getSmtpBouncesTotal'].endpoint,
		getSmtpEmailInfo: operations['smtp.getSmtpEmailInfo'].endpoint,
		getSmtpEmails: operations['smtp.getSmtpEmails'].endpoint,
		getSmtpEmailsBatchInfo: operations['smtp.getSmtpEmailsBatchInfo'].endpoint,
		getSmtpEmailsTotal: operations['smtp.getSmtpEmailsTotal'].endpoint,
		getSmtpIps: operations['smtp.getSmtpIps'].endpoint,
		getSmtpSenders: operations['smtp.getSmtpSenders'].endpoint,
		getSmtpUnsubscribed: operations['smtp.getSmtpUnsubscribed'].endpoint,
		removeSmtpUnsubscribe: operations['smtp.removeSmtpUnsubscribe'].endpoint,
		resubscribeSmtpRecipient:
			operations['smtp.resubscribeSmtpRecipient'].endpoint,
		searchSmtpUnsubscribe: operations['smtp.searchSmtpUnsubscribe'].endpoint,
		sendSmtpEmail: operations['smtp.sendSmtpEmail'].endpoint,
		unsubscribeSmtpRecipients:
			operations['smtp.unsubscribeSmtpRecipients'].endpoint,
	},
	telegram: {
		assignContactOperator:
			operations['telegram.assignContactOperator'].endpoint,
		assignContactOperatorGroup:
			operations['telegram.assignContactOperatorGroup'].endpoint,
		closeContactChat: operations['telegram.closeContactChat'].endpoint,
		createContact: operations['telegram.createContact'].endpoint,
		createContactNote: operations['telegram.createContactNote'].endpoint,
		deleteContact: operations['telegram.deleteContact'].endpoint,
		deleteContactNote: operations['telegram.deleteContactNote'].endpoint,
		deleteContactPauseAutomation:
			operations['telegram.deleteContactPauseAutomation'].endpoint,
		deleteContactTag: operations['telegram.deleteContactTag'].endpoint,
		deleteContactVariable:
			operations['telegram.deleteContactVariable'].endpoint,
		disableContact: operations['telegram.disableContact'].endpoint,
		enableContact: operations['telegram.enableContact'].endpoint,
		getAccount: operations['telegram.getAccount'].endpoint,
		getBotStatistics: operations['telegram.getBotStatistics'].endpoint,
		getBots: operations['telegram.getBots'].endpoint,
		getCampaignRecipients:
			operations['telegram.getCampaignRecipients'].endpoint,
		getCampaignReport: operations['telegram.getCampaignReport'].endpoint,
		getChatMessages: operations['telegram.getChatMessages'].endpoint,
		getChats: operations['telegram.getChats'].endpoint,
		getContact: operations['telegram.getContact'].endpoint,
		getContactByTelegramId:
			operations['telegram.getContactByTelegramId'].endpoint,
		getContactNotes: operations['telegram.getContactNotes'].endpoint,
		getContactPauseAutomation:
			operations['telegram.getContactPauseAutomation'].endpoint,
		getContactsByTag: operations['telegram.getContactsByTag'].endpoint,
		getContactsByVariable:
			operations['telegram.getContactsByVariable'].endpoint,
		getFlows: operations['telegram.getFlows'].endpoint,
		getTags: operations['telegram.getTags'].endpoint,
		getTriggers: operations['telegram.getTriggers'].endpoint,
		getVariables: operations['telegram.getVariables'].endpoint,
		markContactMessagesRead:
			operations['telegram.markContactMessagesRead'].endpoint,
		markContactMessagesUnread:
			operations['telegram.markContactMessagesUnread'].endpoint,
		openContactChat: operations['telegram.openContactChat'].endpoint,
		reactToMessage: operations['telegram.reactToMessage'].endpoint,
		runFlow: operations['telegram.runFlow'].endpoint,
		runFlowByTrigger: operations['telegram.runFlowByTrigger'].endpoint,
		sendCampaign: operations['telegram.sendCampaign'].endpoint,
		sendMessage: operations['telegram.sendMessage'].endpoint,
		sendTextMessage: operations['telegram.sendTextMessage'].endpoint,
		setContactPauseAutomation:
			operations['telegram.setContactPauseAutomation'].endpoint,
		setContactTags: operations['telegram.setContactTags'].endpoint,
		setContactVariable: operations['telegram.setContactVariable'].endpoint,
		unassignContactOperator:
			operations['telegram.unassignContactOperator'].endpoint,
		updateContactNote: operations['telegram.updateContactNote'].endpoint,
	},
	tiktok: {
		assignContactOperator: operations['tiktok.assignContactOperator'].endpoint,
		assignContactOperatorGroup:
			operations['tiktok.assignContactOperatorGroup'].endpoint,
		closeContactChat: operations['tiktok.closeContactChat'].endpoint,
		createContactNote: operations['tiktok.createContactNote'].endpoint,
		deleteContact: operations['tiktok.deleteContact'].endpoint,
		deleteContactNote: operations['tiktok.deleteContactNote'].endpoint,
		deleteContactPauseAutomation:
			operations['tiktok.deleteContactPauseAutomation'].endpoint,
		deleteContactTag: operations['tiktok.deleteContactTag'].endpoint,
		deleteContactVariable: operations['tiktok.deleteContactVariable'].endpoint,
		disableContact: operations['tiktok.disableContact'].endpoint,
		enableContact: operations['tiktok.enableContact'].endpoint,
		getAccount: operations['tiktok.getAccount'].endpoint,
		getBotStatistics: operations['tiktok.getBotStatistics'].endpoint,
		getBots: operations['tiktok.getBots'].endpoint,
		getCampaignRecipients: operations['tiktok.getCampaignRecipients'].endpoint,
		getCampaignReport: operations['tiktok.getCampaignReport'].endpoint,
		getChatMessages: operations['tiktok.getChatMessages'].endpoint,
		getChats: operations['tiktok.getChats'].endpoint,
		getContact: operations['tiktok.getContact'].endpoint,
		getContactNotes: operations['tiktok.getContactNotes'].endpoint,
		getContactPauseAutomation:
			operations['tiktok.getContactPauseAutomation'].endpoint,
		getContactsByTag: operations['tiktok.getContactsByTag'].endpoint,
		getContactsByVariable: operations['tiktok.getContactsByVariable'].endpoint,
		getFlows: operations['tiktok.getFlows'].endpoint,
		getTags: operations['tiktok.getTags'].endpoint,
		getTriggers: operations['tiktok.getTriggers'].endpoint,
		getVariables: operations['tiktok.getVariables'].endpoint,
		markContactMessagesRead:
			operations['tiktok.markContactMessagesRead'].endpoint,
		markContactMessagesUnread:
			operations['tiktok.markContactMessagesUnread'].endpoint,
		openContactChat: operations['tiktok.openContactChat'].endpoint,
		runFlow: operations['tiktok.runFlow'].endpoint,
		runFlowByTrigger: operations['tiktok.runFlowByTrigger'].endpoint,
		sendCampaign: operations['tiktok.sendCampaign'].endpoint,
		sendMessages: operations['tiktok.sendMessages'].endpoint,
		setContactPauseAutomation:
			operations['tiktok.setContactPauseAutomation'].endpoint,
		setContactTags: operations['tiktok.setContactTags'].endpoint,
		setContactVariable: operations['tiktok.setContactVariable'].endpoint,
		unassignContactOperator:
			operations['tiktok.unassignContactOperator'].endpoint,
		updateContactNote: operations['tiktok.updateContactNote'].endpoint,
	},
	verifier: {
		createVerificationReport:
			operations['verifier.createVerificationReport'].endpoint,
		downloadVerificationReport:
			operations['verifier.downloadVerificationReport'].endpoint,
		getSingleVerificationResult:
			operations['verifier.getSingleVerificationResult'].endpoint,
		getVerificationProgress:
			operations['verifier.getVerificationProgress'].endpoint,
		getVerificationResults:
			operations['verifier.getVerificationResults'].endpoint,
		getVerifiedLists: operations['verifier.getVerifiedLists'].endpoint,
		verifyMailingList: operations['verifier.verifyMailingList'].endpoint,
		verifySingleEmail: operations['verifier.verifySingleEmail'].endpoint,
		viewVerificationReport:
			operations['verifier.viewVerificationReport'].endpoint,
	},
	viber: {
		addViberBlacklist: operations['viber.addViberBlacklist'].endpoint,
		createViberCampaign: operations['viber.createViberCampaign'].endpoint,
		getViberBlacklist: operations['viber.getViberBlacklist'].endpoint,
		getViberCampaignStats: operations['viber.getViberCampaignStats'].endpoint,
		getViberCampaigns: operations['viber.getViberCampaigns'].endpoint,
		getViberRecipients: operations['viber.getViberRecipients'].endpoint,
		getViberSenderProfile: operations['viber.getViberSenderProfile'].endpoint,
		getViberSenders: operations['viber.getViberSenders'].endpoint,
		removeViberBlacklist: operations['viber.removeViberBlacklist'].endpoint,
	},
	viberChatbot: {
		assignContactOperator:
			operations['viberChatbot.assignContactOperator'].endpoint,
		assignContactOperatorGroup:
			operations['viberChatbot.assignContactOperatorGroup'].endpoint,
		closeContactChat: operations['viberChatbot.closeContactChat'].endpoint,
		createContactNote: operations['viberChatbot.createContactNote'].endpoint,
		deleteContact: operations['viberChatbot.deleteContact'].endpoint,
		deleteContactNote: operations['viberChatbot.deleteContactNote'].endpoint,
		deleteContactPauseAutomation:
			operations['viberChatbot.deleteContactPauseAutomation'].endpoint,
		deleteContactTag: operations['viberChatbot.deleteContactTag'].endpoint,
		deleteContactVariable:
			operations['viberChatbot.deleteContactVariable'].endpoint,
		disableContact: operations['viberChatbot.disableContact'].endpoint,
		enableContact: operations['viberChatbot.enableContact'].endpoint,
		getAccount: operations['viberChatbot.getAccount'].endpoint,
		getBotStatistics: operations['viberChatbot.getBotStatistics'].endpoint,
		getBots: operations['viberChatbot.getBots'].endpoint,
		getCampaignRecipients:
			operations['viberChatbot.getCampaignRecipients'].endpoint,
		getCampaignReport: operations['viberChatbot.getCampaignReport'].endpoint,
		getChatMessages: operations['viberChatbot.getChatMessages'].endpoint,
		getChats: operations['viberChatbot.getChats'].endpoint,
		getContact: operations['viberChatbot.getContact'].endpoint,
		getContactNotes: operations['viberChatbot.getContactNotes'].endpoint,
		getContactPauseAutomation:
			operations['viberChatbot.getContactPauseAutomation'].endpoint,
		getContactsByTag: operations['viberChatbot.getContactsByTag'].endpoint,
		getContactsByVariable:
			operations['viberChatbot.getContactsByVariable'].endpoint,
		getFlows: operations['viberChatbot.getFlows'].endpoint,
		getTags: operations['viberChatbot.getTags'].endpoint,
		getTriggers: operations['viberChatbot.getTriggers'].endpoint,
		getVariables: operations['viberChatbot.getVariables'].endpoint,
		markContactMessagesRead:
			operations['viberChatbot.markContactMessagesRead'].endpoint,
		markContactMessagesUnread:
			operations['viberChatbot.markContactMessagesUnread'].endpoint,
		openContactChat: operations['viberChatbot.openContactChat'].endpoint,
		runFlow: operations['viberChatbot.runFlow'].endpoint,
		runFlowByTrigger: operations['viberChatbot.runFlowByTrigger'].endpoint,
		sendCampaign: operations['viberChatbot.sendCampaign'].endpoint,
		sendMessages: operations['viberChatbot.sendMessages'].endpoint,
		setContactPauseAutomation:
			operations['viberChatbot.setContactPauseAutomation'].endpoint,
		setContactTags: operations['viberChatbot.setContactTags'].endpoint,
		setContactVariable: operations['viberChatbot.setContactVariable'].endpoint,
		unassignContactOperator:
			operations['viberChatbot.unassignContactOperator'].endpoint,
		updateContactNote: operations['viberChatbot.updateContactNote'].endpoint,
	},
	webPush: {
		createWebPushCampaign: operations['webPush.createWebPushCampaign'].endpoint,
		getWebPushCampaignStats:
			operations['webPush.getWebPushCampaignStats'].endpoint,
		getWebPushCampaigns: operations['webPush.getWebPushCampaigns'].endpoint,
		getWebPushCode: operations['webPush.getWebPushCode'].endpoint,
		getWebPushSubscribersTotal:
			operations['webPush.getWebPushSubscribersTotal'].endpoint,
		getWebPushSubscriptions:
			operations['webPush.getWebPushSubscriptions'].endpoint,
		getWebPushVariables: operations['webPush.getWebPushVariables'].endpoint,
		getWebPushWebsiteInfo: operations['webPush.getWebPushWebsiteInfo'].endpoint,
		getWebPushWebsites: operations['webPush.getWebPushWebsites'].endpoint,
		getWebPushWebsitesTotal:
			operations['webPush.getWebPushWebsitesTotal'].endpoint,
		setWebPushSubscriberState:
			operations['webPush.setWebPushSubscriberState'].endpoint,
	},
	whatsapp: {
		assignContactOperator:
			operations['whatsapp.assignContactOperator'].endpoint,
		assignContactOperatorGroup:
			operations['whatsapp.assignContactOperatorGroup'].endpoint,
		closeContactChat: operations['whatsapp.closeContactChat'].endpoint,
		createContact: operations['whatsapp.createContact'].endpoint,
		createContactNote: operations['whatsapp.createContactNote'].endpoint,
		createTemplate: operations['whatsapp.createTemplate'].endpoint,
		deleteContact: operations['whatsapp.deleteContact'].endpoint,
		deleteContactNote: operations['whatsapp.deleteContactNote'].endpoint,
		deleteContactPauseAutomation:
			operations['whatsapp.deleteContactPauseAutomation'].endpoint,
		deleteContactTag: operations['whatsapp.deleteContactTag'].endpoint,
		deleteContactVariable:
			operations['whatsapp.deleteContactVariable'].endpoint,
		deleteTemplate: operations['whatsapp.deleteTemplate'].endpoint,
		disableContact: operations['whatsapp.disableContact'].endpoint,
		enableContact: operations['whatsapp.enableContact'].endpoint,
		getAccount: operations['whatsapp.getAccount'].endpoint,
		getBotStatistics: operations['whatsapp.getBotStatistics'].endpoint,
		getBots: operations['whatsapp.getBots'].endpoint,
		getCampaignRecipients:
			operations['whatsapp.getCampaignRecipients'].endpoint,
		getCampaignReport: operations['whatsapp.getCampaignReport'].endpoint,
		getChatMessages: operations['whatsapp.getChatMessages'].endpoint,
		getChats: operations['whatsapp.getChats'].endpoint,
		getContact: operations['whatsapp.getContact'].endpoint,
		getContactByPhone: operations['whatsapp.getContactByPhone'].endpoint,
		getContactNotes: operations['whatsapp.getContactNotes'].endpoint,
		getContactPauseAutomation:
			operations['whatsapp.getContactPauseAutomation'].endpoint,
		getContactsByTag: operations['whatsapp.getContactsByTag'].endpoint,
		getContactsByVariable:
			operations['whatsapp.getContactsByVariable'].endpoint,
		getFlows: operations['whatsapp.getFlows'].endpoint,
		getTags: operations['whatsapp.getTags'].endpoint,
		getTemplates: operations['whatsapp.getTemplates'].endpoint,
		getTriggers: operations['whatsapp.getTriggers'].endpoint,
		getVariables: operations['whatsapp.getVariables'].endpoint,
		markContactMessagesRead:
			operations['whatsapp.markContactMessagesRead'].endpoint,
		markContactMessagesUnread:
			operations['whatsapp.markContactMessagesUnread'].endpoint,
		openContactChat: operations['whatsapp.openContactChat'].endpoint,
		reactToMessage: operations['whatsapp.reactToMessage'].endpoint,
		runFlow: operations['whatsapp.runFlow'].endpoint,
		runFlowByTrigger: operations['whatsapp.runFlowByTrigger'].endpoint,
		sendCampaign: operations['whatsapp.sendCampaign'].endpoint,
		sendMessage: operations['whatsapp.sendMessage'].endpoint,
		sendMessageByPhone: operations['whatsapp.sendMessageByPhone'].endpoint,
		sendTemplateCampaign: operations['whatsapp.sendTemplateCampaign'].endpoint,
		sendTemplateMessage: operations['whatsapp.sendTemplateMessage'].endpoint,
		sendTemplateMessageByPhone:
			operations['whatsapp.sendTemplateMessageByPhone'].endpoint,
		sendTyping: operations['whatsapp.sendTyping'].endpoint,
		setContactName: operations['whatsapp.setContactName'].endpoint,
		setContactPauseAutomation:
			operations['whatsapp.setContactPauseAutomation'].endpoint,
		setContactTags: operations['whatsapp.setContactTags'].endpoint,
		setContactVariable: operations['whatsapp.setContactVariable'].endpoint,
		unassignContactOperator:
			operations['whatsapp.unassignContactOperator'].endpoint,
		updateContactNote: operations['whatsapp.updateContactNote'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const sendpulseEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const sendpulseEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const sendpulseEndpointInputSchemas = project('input');
export const sendpulseEndpointOutputSchemas = project('output');
